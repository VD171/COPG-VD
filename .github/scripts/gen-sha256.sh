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
# Run at build, after assembling the module payload and BEFORE zipping.
# Run it on the FINAL per-variant tree (after any ABI pruning) so each companion matches the files
# that variant actually ships.
# The .sha256 companions are ALWAYS gitignored, zip-only, and NEVER committed to the source: they are
# regenerated fresh at build/CI and ride only inside the flashable zip. The old "committed companions"
# variant was RETIRED. vdlu-pack skips *.sha256, so companions never enter the VDLU feed or baseline.json
# (and this tool skips *.sha256, so no recursion).
# Each companion holds `sha256sum <basename>` output, so `sha256sum -c <basename>.sha256` verifies it.
# Redundant with the VDLU baseline.json by design: an extra, human-checkable fail-safe.
# The flash gate is MANDATORY and ABORTS: customize.sh sources the module's .vd/sha256-gate.sh, which runs this
# tool's --check on-device and aborts the flash on any mismatch (a corrupted or truncated zip). Note:
# in-zip hashes catch accidental corruption, not tampering (an attacker edits the file AND its .sha256)
#, signed integrity stays the VDLU manifest's job.
# Usage: gen-sha256.sh [--check] <payload-dir> [...]
#   (no flag) generate/refresh companions ; --check verify them. Idempotent.
#   --check fails on a mismatch, on a file without a companion and on a tree without any.
#        gen-sha256.sh --self-test
set -eu

if [ "${1:-}" = "--self-test" ]; then
	command -v sha256sum >/dev/null 2>&1 || { echo "SELF-TEST SKIP: sha256sum unavailable"; exit 0; }
	st=$(mktemp -d); wrong=""
	want() { sh "$0" --check "$st/$1" >/dev/null 2>&1 && _r=0 || _r=$?; [ "$_r" = "$2" ] || wrong="$wrong $1=$_r($2)"; }
	mkdir -p "$st/ok/a b"; echo x > "$st/ok/f"; echo y > "$st/ok/a b/g h"
	cp -r "$st/ok" "$st/none"
	sh "$0" "$st/ok" >/dev/null
	cp -r "$st/ok" "$st/tampered"; echo z > "$st/tampered/f"
	cp -r "$st/ok" "$st/uncovered"; echo new > "$st/uncovered/a b/n"
	cp -r "$st/ok" "$st/orphan"; rm -f "$st/orphan/f"
	want ok 0; want none 1; want tampered 1; want uncovered 1; want orphan 1
	# generating again: an orphan companion is removed, a name that starts with a dash is hashed
	mkdir "$st/again"; echo x > "$st/again/keep"; echo y > "$st/again/gone"; echo z > "$st/again/-dash"; sh "$0" "$st/again" >/dev/null 2>&1 || wrong="$wrong gen"
	rm -f "$st/again/gone"; sh "$0" "$st/again" >/dev/null 2>&1; [ -e "$st/again/gone.sha256" ] && wrong="$wrong orphan-kept"
	[ -s "$st/again/-dash.sha256" ] || wrong="$wrong dash"; want again 0
	# a file that cannot be read fails the run, wherever it falls in the batch, and leaves no empty companion
	if [ "$(id -u)" != 0 ]; then
		mkdir "$st/unread"; for n in a b c d e; do echo "$n" > "$st/unread/$n"; done; chmod 000 "$st/unread/c"
		sh "$0" "$st/unread" >/dev/null 2>&1 && wrong="$wrong unreadable-rc"; [ -e "$st/unread/c.sha256" ] && wrong="$wrong unreadable-empty"
		chmod 600 "$st/unread/c"
	fi
	mkdir "$st/odd"; echo x > "$st/odd/a\\b"; sh "$0" "$st/odd" >/dev/null 2>&1 && wrong="$wrong backslash"
	rm -rf "$st"
	[ -z "$wrong" ] && { echo "SELF-TEST OK: a covered tree verifies; no companions, a mismatch, an uncovered file and an orphan each fail; generating removes orphans, hashes a dash name, and fails on an unreadable file or a name the device cannot check"; exit 0; }
	echo "SELF-TEST FAIL: wrong:$wrong"; exit 1
fi

mode=gen
[ "${1:-}" = "--check" ] && { mode=check; shift; }
[ "$#" -ge 1 ] || { echo "usage: gen-sha256.sh [--check] <payload-dir> [...]" >&2; exit 2; }
command -v sha256sum >/dev/null 2>&1 || { echo "gen-sha256: sha256sum required" >&2; exit 2; }

rc=0
for dir; do
	[ -d "$dir" ] || { echo "gen-sha256: not a directory: $dir" >&2; rc=2; continue; }
	if [ "$mode" = gen ]; then
		# a companion whose file is gone would abort the flash on the device: it goes first
		find "$dir" -type f -name '*.sha256' | while IFS= read -r s; do [ -f "${s%.sha256}" ] || rm -f "$s"; done
		# The checksum tools of the device do not read the escaped form GNU writes for these names.
		odd=$(find "$dir" -type f ! -name '*.sha256' \( -name '*\\*' -o -name '*
*' \) | head -n 3)
		[ -z "$odd" ] || { echo "gen-sha256: a backslash or newline in a file name cannot be checked on the device: $odd" >&2; rc=1; continue; }
		# every file is answered for: one that cannot be hashed fails the run and leaves no empty companion behind
		find "$dir" -type f ! -name '*.sha256' -exec sh -c '
			r=0
			for f; do b=$(basename "$f"); ( cd "$(dirname "$f")" && sha256sum -- "$b" >"$b.sha256" ) || { rm -f "$f.sha256"; echo "gen-sha256: cannot hash $f" >&2; r=1; }; done
			exit $r
		' _ {} + || { rc=1; continue; }
		echo "gen-sha256: $dir -> $(find "$dir" -type f -name '*.sha256' | wc -l | tr -d ' ') companions"
	else
		find "$dir" -type f -name '*.sha256' -exec sh -c '
			for s; do ( cd "$(dirname "$s")" && sha256sum -c "./$(basename "$s")" >/dev/null ) || { echo "MISMATCH: $s" >&2; exit 1; }; done
		' _ {} + || { rc=1; continue; }
		n=$(find "$dir" -type f -name '*.sha256' | wc -l | tr -d ' ')
		bare=$(find "$dir" -type f ! -name '*.sha256' | while IFS= read -r f; do [ -f "$f.sha256" ] || printf '%s\n' "$f"; done)
		if [ "$n" = 0 ]; then
			echo "gen-sha256: $dir -> no .sha256 companion at all, nothing was verified" >&2; rc=1
		elif [ -n "$bare" ]; then
			printf '%s\n' "$bare" | sed 's/^/NO COMPANION: /' >&2; rc=1
		else
			echo "gen-sha256: $dir -> all $n companions verified"
		fi
	fi
done
exit "$rc"
