#!/system/bin/sh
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
#  Vendored BYTE-IDENTICAL into each module (keeps this shared banner; see the vendor-parity
#  guard). Source it from customize.sh AFTER the payload is
#  unpacked at $MODPATH:
#      . "$MODPATH/.vd/sha256-gate.sh"
#  ABORT the flash if any shipped file does not match
#  its <file>.sha256 companion (a corrupted or truncated zip). If the flash
#  environment has no `sha256sum -c`, the gate SKIPS (a missing tool is not a
#  mismatch) so a legitimate install is never blocked. For the same reason a file
#  with no companion does not abort, but it is counted and announced: the gate never
#  says "verified" about something it did not check. Companions are produced at build
#  by tooling/gen-sha256.sh.
# ======================================================================
command -v ui_print >/dev/null 2>&1 || ui_print() { echo "$1"; }
command -v abort    >/dev/null 2>&1 || abort()    { echo "$1" >&2; exit 1; }

vd_sha256_gate() {
	_d="${1:-$MODPATH}"
	[ -n "$_d" ] && [ -d "$_d" ] || { ui_print "  ! sha256 gate: no payload dir, skipping"; return 0; }
	# A payload dir that cannot be written to (storage full, read-only) is the very condition that cuts files short
	# while they are unpacked: that is a failed install, not a missing tool, and it must not be skipped.
	_p="$_d/.vdprobe"; rm -rf "$_p"
	if ! { mkdir -p "$_p" 2>/dev/null && echo vd >"$_p/f" 2>/dev/null && [ -s "$_p/f" ]; }; then
		rm -rf "$_p"; abort "! Cannot write to the install dir (storage full or read-only?). Flash aborted."
	fi
	# capability probe: does this environment's sha256sum support -c ?
	if ! ( cd "$_p" && sha256sum f >f.sha256 2>/dev/null && sha256sum -c f.sha256 >/dev/null 2>&1 ); then
		rm -rf "$_p"; ui_print "  ! sha256sum -c unavailable; skipping .sha256 integrity gate"; return 0
	fi
	rm -rf "$_p"
	# verify every companion. The failures travel in the output of the loop, not in a flag file: a file that
	# could not be created would turn a mismatch into "verified".
	_fails=$(find "$_d" -type f -name '*.sha256' | while IFS= read -r _s; do
		( cd "${_s%/*}" && sha256sum -c "./${_s##*/}" >/dev/null 2>&1 ) || printf '%s\n' "${_s#"$_d"/}"
	done)
	if [ -n "$_fails" ]; then
		printf '%s\n' "$_fails" | while IFS= read -r _s; do ui_print "  ! sha256 mismatch: $_s"; done
		abort "! Integrity check failed (.sha256 mismatch). Flash aborted, re-download the zip."
	fi
	_c=$(find "$_d" -type f -name '*.sha256' | wc -l | tr -d ' ')
	_u=$(find "$_d" -type f ! -name '*.sha256' | while IFS= read -r _s; do [ -f "$_s.sha256" ] || echo x; done | wc -l | tr -d ' ')
	if [ "$_c" = 0 ]; then
		ui_print "  ! no .sha256 companions in this zip; integrity was NOT checked"
	elif [ "$_u" != 0 ]; then
		ui_print "  ! $_c file(s) match their .sha256, $_u file(s) have none and were NOT checked"
	else
		ui_print "  - integrity verified (.sha256, $_c files)"
	fi
}

# --self-test: prove the gate verifies a matching .sha256 AND aborts a mismatch. A gate that
# cannot fail proves nothing. Runs each case in a subshell so the abort's exit stays contained.
if [ "${1:-}" = "--self-test" ]; then
	command -v sha256sum >/dev/null 2>&1 || { echo "SELF-TEST SKIP: sha256sum unavailable"; exit 0; }
	_st=$(mktemp -d)
	printf 'payload\n' > "$_st/f"; ( cd "$_st" && sha256sum f > f.sha256 )
	( vd_sha256_gate "$_st" ) >/dev/null 2>&1; _ok=$?
	printf 'tampered\n' > "$_st/f"   # file now mismatches its .sha256 companion
	( vd_sha256_gate "$_st" ) >/dev/null 2>&1; _bad=$?
	# "verified" is said only when every file was checked; the other two cases still install
	_more=""
	printf 'payload\n' > "$_st/f"
	case "$( ( vd_sha256_gate "$_st" ) 2>&1 )" in *"integrity verified"*) ;; *) _more="$_more full" ;; esac
	printf 'extra\n' > "$_st/g h"
	_o=$( ( vd_sha256_gate "$_st" ) 2>&1 ) || _more="$_more partial-rc"
	case "$_o" in *"integrity verified"*) _more="$_more partial" ;; *"1 file(s) have none"*) ;; *) _more="$_more partial-text" ;; esac
	rm -f "$_st/f.sha256"
	_o=$( ( vd_sha256_gate "$_st" ) 2>&1 ) || _more="$_more none-rc"
	case "$_o" in *"integrity verified"*) _more="$_more none" ;; *"NOT checked"*) ;; *) _more="$_more none-text" ;; esac
	# a payload dir that cannot be written to aborts, it is not "sha256sum unavailable" (root writes anywhere: skipped)
	if [ "$(id -u)" != 0 ]; then
		printf 'payload\n' > "$_st/f"; ( cd "$_st" && sha256sum f > f.sha256 ); printf 'tampered\n' > "$_st/f"; rm -f "$_st/g h"; chmod 555 "$_st"
		( vd_sha256_gate "$_st" ) >/dev/null 2>&1 && _more="$_more readonly"
		chmod 755 "$_st"
	fi
	rm -rf "$_st"
	if [ "$_ok" = 0 ] && [ "$_bad" != 0 ] && [ -z "$_more" ]; then
		echo "SELF-TEST OK: matching .sha256 verifies (rc 0), a mismatch aborts (rc $_bad), missing companions are announced and never called verified"; exit 0
	fi
	echo "SELF-TEST FAIL: match rc=$_ok (want 0), mismatch rc=$_bad (want non-zero), wrong:${_more:- none}"; exit 1
fi

vd_sha256_gate "$MODPATH"
