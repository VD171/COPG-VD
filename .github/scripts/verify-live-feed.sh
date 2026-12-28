#!/bin/sh
# ======================================================================
#  COPG-VD  ::  global device spoofer
#  Spoof your device fingerprint and build: Zygisk, KernelSU/APatch/Magisk.
#
#  Copyright (C) 2026  AlirezaParsi & VD171
#  SPDX-License-Identifier: AGPL-3.0-or-later
#  Fork by VD171.
#
#  Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
#  modified version, even as a service, and you MUST offer its source.
#
#  Site           : https://vd171.ru
#  Site           : https://vd.priv8.ru
#  Site           : https://vd171.github.io/VD-Modules/
#  Source         : https://github.com/VD171/COPG-VD
#  GitHub         : @VD171 https://github.com/VD171
#  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
#  XDA thread     : https://xdaforums.com/t/COPG-VD.4807698/
#  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
#  Channel        : @Priv8_VD https://t.me/Priv8_VD
#  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
#  E-mail         : vd.priv8@pm.me
# ======================================================================
#
# verify-live-feed <feed-name> <expected_versionCode>, run at the END of a VDLU release ritual, AFTER
# publishing the feed: a 0 exit is the only proof the feed actually moved. Running the publish command is
# NOT enough: a ritual that "published" but left the GitHub Pages feed head on the previous versionCode
# makes every device DOWNGRADE on boot (the live manifest.json is older than the installed build). This
# gate catches that, in CI or in the ritual, before the release is declared done.
#
# TRAP: <feed-name> is the DIRECTORY NAME under VD-Modules (vd171.github.io/VD-Modules/<feed-name>/), which
# is the REPO name, NOT the module id. They diverge across the fleet: id=vddropbear feeds VD-dropbear,
# id=vdinstaller feeds VD-Installer, id=vdbackup feeds VD-Backup; only COPG-VD matches. Pass the feed dir.
#
# Usage: verify-live-feed.sh <feed-name> <expected_versionCode>
# Checks BOTH the GitHub Pages manifest head AND every raw per-variant update feed the repo ships
# (module/update*.json, cross-checked against the live raw.githubusercontent head), fail-closed.
# Exit: 0 Pages head AND every raw per-variant feed == released code; 1 any feed STALE/unpublished;
#       2 usage / Pages feed unreachable or malformed.
#
# MANUAL-RITUAL gate (by design): the Pages/VDLU feed is packed+signed OFF-CI and pushed by the release
# ritual, NOT by CI (the signing key never touches CI). So this cannot meaningfully run inside a CI
# auto-publish (e.g. bin-refresh): the Pages head would still be stale at CI time. A CI auto-publish that
# changes the shipped version therefore needs a FOLLOW-UP manual feed ritual (pack+sign off-CI, push,
# run_sync=Yes, then this verify). A "raw-only" CI mode is deliberately NOT offered: passing on the raw
# per-ABI feeds while the Pages head is stale would be false confidence, a loosening of the gate.
set -eu

if [ "${1:-}" = "--self-test" ]; then
	# Stub curl so the check runs OFFLINE (emits a manifest whose version is $VLF_HEAD); assert head==code
	# passes, a stale head FAILs, and a non-numeric code is a usage error. Run from a clean non-git dir so
	# the per-variant feed loop (git root / module/update*.json) finds nothing and only the Pages head runs.
	self=$(cd "$(dirname "$0")" && pwd)/$(basename "$0")
	st=$(mktemp -d); mkdir -p "$st/bin"
	cat > "$st/bin/curl" <<'EOS'
#!/bin/sh
printf '{"schema":1,"module":"Fixture","version":%s,"files":[]}\n' "${VLF_HEAD:-0}"
EOS
	chmod +x "$st/bin/curl"
	( cd "$st" && VLF_HEAD=11600 PATH="$st/bin:$PATH" "$self" Fixture 11600 ) >/dev/null 2>&1 && _ok=0 || _ok=$?
	( cd "$st" && VLF_HEAD=11400 PATH="$st/bin:$PATH" "$self" Fixture 11600 ) >/dev/null 2>&1 && _stale=0 || _stale=$?
	( cd "$st" && PATH="$st/bin:$PATH" "$self" Fixture notanumber ) >/dev/null 2>&1 && _use=0 || _use=$?
	rm -rf "$st"
	if [ "${_ok:-9}" = 0 ] && [ "${_stale:-9}" = 1 ] && [ "${_use:-9}" = 2 ]; then
		echo "SELF-TEST OK: head==code passes, stale feed FAILs, non-numeric code is a usage error"; exit 0
	fi
	echo "SELF-TEST FAIL: ok=$_ok(0) stale=$_stale(1) usage=$_use(2)"; exit 1
fi

mod="${1:?usage: verify-live-feed.sh <module> <expected_versionCode>}"
want="${2:?usage: verify-live-feed.sh <module> <expected_versionCode>}"
case "$want" in ''|*[!0-9]*) echo "verify-live-feed: versionCode must be numeric: $want" >&2; exit 2 ;; esac
rc=0

# 1. The device-facing VDLU feed head on GitHub Pages (manifest.json).
url="https://vd171.github.io/VD-Modules/$mod/manifest.json"
got="$(curl -fsSL -H 'Cache-Control: no-cache' "$url?cb=$(date +%s)" 2>/dev/null \
  | grep -oE '"version"[[:space:]]*:[[:space:]]*[0-9]+' | head -n1 | grep -oE '[0-9]+')" || true   # || true: a failed curl/grep must NOT abort under set -e (the case handles empty/unreachable)
case "$got" in
  "$want")        echo "OK: live Pages feed $mod head = $got (matches released versionCode)" ;;
  ''|*[!0-9]*)    echo "FAIL: could not read a numeric version from $url (feed unreachable or malformed)" >&2; rc=2 ;;
  *)              echo "FAIL: live Pages feed $mod head = $got, expected $want, the feed is STALE; devices will downgrade." >&2; rc=1 ;;
esac

# 2. The raw per-variant update feeds served to the in-app updater
# (raw.githubusercontent.com/VD171/<repo>/main/module/update*.json). The CI regenerates and commits these
# every release with `git commit ... || true`, which swallows a failure and can leave a per-variant feed
# stale or unpushed, freezing that variant's updater with no visible error. The variant list is DERIVED
# from the repo's OWN module/update*.json (each module cross-checks exactly the feeds it ships, no hardcoded
# fleet list); a feed present in the repo but 404/stale live is the exact swallowed-commit bug, so it FAILs
# (fail-closed). A module with no variant feeds has nothing here and is skipped.
root="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
raw="https://raw.githubusercontent.com/VD171/$mod/main/module"
for lf in "$root"/module/update*.json; do
  [ -e "$lf" ] || continue
  feed="${lf##*/}"
  body="$(curl -fsSL -H 'Cache-Control: no-cache' "$raw/$feed?cb=$(date +%s)" 2>/dev/null)" || {
    echo "FAIL: raw $feed is present in the repo but 404 live (feed never published; the CI commit was swallowed)" >&2; rc=1; continue; }
  vc="$(printf '%s' "$body" | grep -oE '"versionCode"[[:space:]]*:[[:space:]]*[0-9]+' | head -n1 | grep -oE '[0-9]+')" || true   # || true: a no-match grep must not abort under set -e
  case "$vc" in
    "$want")        echo "OK: raw $feed head = $vc" ;;
    ''|*[!0-9]*)    echo "WARN: raw $feed present live but no numeric versionCode" >&2 ;;
    *)              echo "FAIL: raw $feed head = $vc, expected $want, the feed is STALE" >&2; rc=1 ;;
  esac
done

exit "$rc"
