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
command -v ui_print >/dev/null 2>&1 || ui_print() { echo "$1"; }
command -v abort    >/dev/null 2>&1 || abort()    { echo "$1" >&2; exit 1; }

vd_sha256_gate() {
	_d="${1:-$MODPATH}"
	[ -n "$_d" ] && [ -d "$_d" ] || { ui_print "  ! sha256 gate: no payload dir, skipping"; return 0; }
	# capability probe: does this environment's sha256sum support -c ?
	_p="$_d/.vdprobe"; rm -rf "$_p"; mkdir -p "$_p" 2>/dev/null; echo vd >"$_p/f" 2>/dev/null
	if ! ( cd "$_p" && sha256sum f >f.sha256 2>/dev/null && sha256sum -c f.sha256 >/dev/null 2>&1 ); then
		rm -rf "$_p"; ui_print "  ! sha256sum -c unavailable; skipping .sha256 integrity gate"; return 0
	fi
	rm -rf "$_p"
	# verify every companion; a flag file lets the pipe-subshell signal the parent
	_bad="$_d/.vdbad"; rm -f "$_bad"
	find "$_d" -type f -name '*.sha256' | while IFS= read -r _s; do
		( cd "${_s%/*}" && sha256sum -c "${_s##*/}" >/dev/null 2>&1 ) || { ui_print "  ! sha256 mismatch: ${_s#$_d/}"; : >"$_bad"; }
	done
	if [ -f "$_bad" ]; then rm -f "$_bad"; abort "! Integrity check failed (.sha256 mismatch). Flash aborted - re-download the zip."; fi
	rm -f "$_bad"
	ui_print "  - integrity verified (.sha256)"
}

vd_sha256_gate "$MODPATH"
