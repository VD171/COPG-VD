#!/system/bin/sh
# ======================================================================
#  COPG-VD  ::  Android version policy (one rule, one decision per boot)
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
# This file is the module's own, not a copy of the build tool of the same name (vendor-parity: standalone).
# Sourced by the boot scripts and by the updater. Run on its own it answers the WebUI:
#   version.sh preview [never|rom|force]   what that choice would do with the current config
#   version.sh choose  <never|rom|force>   store the consent for Force and re-arm the guard
# The rule itself is vp_resolve. zygisk/version_rule.hpp is the same rule for the library, and
# tests/version-rule-test.sh compares the two.
#
# The numeric SDK is never raised above the real one, whatever the policy: apps would call APIs that do not
# exist and the phone would softloop. The real version comes from build.prop, never from getprop, which is
# what this module changes.

VP_DIR=${VP_DIR:-/data/adb/COPG-VD}
VP_PROP=${VP_PROP:-/system/build.prop}
VP_CONFIG="$VP_DIR/COPG-VD.json"
VP_CONSENT="$VP_DIR/.force"          # Force needs this too, so a restored backup cannot bring it back
VP_STATE="$VP_DIR/version.state"     # the decision of this boot, read by the library and by the scripts
VP_TRIAL="$VP_DIR/version.trial"     # present while a start with a changed version has not proved itself
VP_TRIPPED="$VP_DIR/version.tripped" # that start failed: off until the user chooses again

vp_rom() { grep -m 1 "^ro.build.version.$1=" "$VP_PROP" 2>/dev/null | cut -d= -f2- | sed 's/^[[:space:]]*//; s/[[:space:]]*$//'; }

vp_load_rom() {
	R_REL=$(vp_rom release); R_SDK=$(vp_rom sdk); R_COD=$(vp_rom codename); R_FULL=$(vp_rom sdk_full)
	[ -n "$R_COD" ] || R_COD=REL
	[ -n "$R_FULL" ] || R_FULL="$R_SDK.0"
}

# A number as Android writes it: digits only, no leading zero, four at most.
vp_is_num() { case "$1" in ''|*[!0-9]*|0?*) return 1 ;; esac; [ "${#1}" -le 4 ]; }

# <sdk> -> the Android version that has it. Past releases do not change; anything newer than this list and
# older than the ROM is counted back from the ROM itself, so the list never has to grow.
vp_release_of() {
	[ "$1" = "$R_SDK" ] && { echo "$R_REL"; return; }
	case "$1" in
		21) echo 5.0 ;; 22) echo 5.1 ;; 23) echo 6.0 ;; 24) echo 7.0 ;; 25) echo 7.1 ;; 26) echo 8.0 ;;
		27) echo 8.1 ;; 28) echo 9 ;; 29) echo 10 ;; 30) echo 11 ;; 31|32) echo 12 ;; 33) echo 13 ;;
		34) echo 14 ;; 35) echo 15 ;; 36) echo 16 ;;
		*) vp_is_num "$1" && vp_is_num "$R_REL" && [ "$1" -gt 36 ] && [ "$1" -lt "$R_SDK" ] && echo $((R_REL - R_SDK + $1)) ;;
	esac
}

# <release> <the release of an SDK> -> 0 when they are the same version: 8 and 8.0.0 are both 8.0
vp_same_release() { case "$1" in "$2"|"$2".*) return 0 ;; esac; [ "$1.0" = "$2" ]; }

# <release> -> its SDK, or nothing
vp_sdk_of() {
	vp_same_release "$1" "$R_REL" && { echo "$R_SDK"; return; }
	_i=21
	while [ "$_i" -lt "$R_SDK" ]; do
		_r=$(vp_release_of "$_i"); [ -n "$_r" ] && vp_same_release "$1" "$_r" && { echo "$_i"; return; }
		_i=$((_i + 1))
	done
}

vp_clean() { case "$1" in *[!A-Za-z0-9._-]*) return 1 ;; esac; [ "${#1}" -le 32 ]; }

# <policy> <release> <sdk> <sdk_full> <codename>
# -> V_REL V_SDK V_FULL V_COD, empty where the real value stays, and V_WHY:
#    off, none (nothing asked), same (it is the real version already), ok, kept (ok, but the SDK asked for is
#    above the real one and stays), above (newer than this ROM), mismatch (the values do not belong together)
# A lowered SDK always takes its sdk_full along, so the two never tell different versions.
vp_resolve() {
	V_REL=''; V_SDK=''; V_FULL=''; V_COD=''; V_WHY=off
	_p=$1 _rel=$2 _sdk=$3 _full=$4 _cod=$5
	case "$_p" in rom|force) : ;; *) return 0 ;; esac
	V_WHY=none; [ -n "$_rel$_sdk$_full$_cod" ] || return 0
	V_WHY=mismatch
	vp_is_num "$R_SDK" && vp_clean "$_rel" && vp_clean "$_cod" || return 0
	[ -z "$_sdk" ] || { vp_is_num "$_sdk" && [ "$_sdk" -gt 0 ]; } || return 0
	_fmaj=${_full%%.*}; case "$_full" in *.*) _fmin=${_full#*.} ;; *) _fmin=0 ;; esac
	[ -z "$_full" ] || { vp_is_num "$_fmaj" && [ "$_fmaj" -gt 0 ] && vp_is_num "$_fmin"; } || return 0
	case "$R_FULL" in *.*) _rmin=${R_FULL#*.} ;; *) _rmin=0 ;; esac; vp_is_num "$_rmin" || _rmin=0

	if [ "$_p" = force ]; then
		V_WHY=ok; V_REL=$_rel; V_COD=$_cod
		if [ -n "$_sdk" ]; then if [ "$_sdk" -le "$R_SDK" ]; then V_SDK=$_sdk; else V_WHY=kept; fi; fi
		if [ -n "$_full" ]; then
			if [ "$_fmaj" -gt "$R_SDK" ] || { [ "$_fmaj" -eq "$R_SDK" ] && [ "$_fmin" -gt "$_rmin" ]; }; then V_WHY=kept
			elif [ "$_fmaj" -eq "${V_SDK:-$R_SDK}" ]; then V_FULL="$_fmaj.$_fmin"; fi
		fi
		[ -z "$V_SDK" ] || [ "$V_SDK" -eq "$R_SDK" ] || [ -n "$V_FULL" ] || V_FULL="$V_SDK.0"
		[ -n "$V_REL$V_SDK$V_FULL$V_COD" ] || { [ "$V_WHY" = kept ] && V_WHY=above || V_WHY=mismatch; }
		return 0
	fi

	[ -n "$_sdk" ] || _sdk=$_fmaj
	if [ -z "$_sdk" ] && [ -n "$_rel" ]; then
		_sdk=$(vp_sdk_of "$_rel")
		if [ -z "$_sdk" ]; then
			_a=${_rel%%.*}; _b=${R_REL%%.*}
			vp_is_num "$_a" && vp_is_num "$_b" && [ "$_a" -gt "$_b" ] && V_WHY=above
			return 0
		fi
	fi
	[ -n "$_sdk" ] || _sdk=$R_SDK
	[ "$_sdk" -le "$R_SDK" ] || { V_WHY=above; return 0; }
	_want=$(vp_release_of "$_sdk"); [ -n "$_want" ] || return 0
	if [ -n "$_rel" ]; then
		vp_same_release "$_rel" "$_want" || return 0
		[ "$_rel.0" = "$_want" ] || _want=$_rel
	fi
	if [ -n "$_full" ]; then
		[ "$_fmaj" -eq "$_sdk" ] || return 0
		[ "$_sdk" -ne "$R_SDK" ] || [ "$_fmin" -le "$_rmin" ] || { V_WHY=above; return 0; }
		_min=$_fmin
	elif [ "$_sdk" -eq "$R_SDK" ]; then _min=$_rmin; else _min=0; fi
	if [ "$_sdk" -eq "$R_SDK" ]; then _wcod=$R_COD; else _wcod=REL; fi
	[ -z "$_cod" ] || [ "$_cod" = "$_wcod" ] || return 0
	if [ "$_sdk" -eq "$R_SDK" ] && [ "$_min" -eq "$_rmin" ]; then V_WHY=same; return 0; fi
	V_WHY=ok; V_REL=$_want; V_SDK=$_sdk; V_FULL="$_sdk.$_min"; V_COD=$_wcod
}

# The profile object alone, on one line: process_overrides may carry the same field names.
vp_profile() { tr -d '\n' < "${1:-$VP_CONFIG}" 2>/dev/null | grep -o '"COPG-VD"[[:space:]]*:[[:space:]]*{[^}]*}' | head -n 1; }

# <field> -> its value in $VP_PROFILE, a string or a bare number, as the library reads it
vp_field() {
	printf '%s' "$VP_PROFILE" | grep -oE "\"$1\"[[:space:]]*:[[:space:]]*(\"[^\"]*\"|[0-9][0-9.]*)" | head -n 1 |
		sed 's/^"[^"]*"[[:space:]]*:[[:space:]]*//; s/^"//; s/"$//'
}

vp_load_config() {
	VP_PROFILE=$(vp_profile "$1")
	C_REL=$(vp_field ANDROID_VERSION); C_SDK=$(vp_field SDK_INT); C_FULL=$(vp_field SDK_FULL); C_COD=$(vp_field CODENAME)
}

# What the user chose. Force is only valid together with the consent given on this device.
vp_choice() {
	_c=$(tr -d '\n' < "$VP_CONFIG" 2>/dev/null | grep -o '"COPG-VD-Settings"[[:space:]]*:[[:space:]]*{[^}]*}' |
		grep -o '"spoof_version"[[:space:]]*:[[:space:]]*"[^"]*"' | head -n 1 | sed 's/.*:[[:space:]]*"//; s/"$//')
	case "$_c" in rom) echo rom ;; force) [ -e "$VP_CONSENT" ] && echo force || echo never ;; *) echo never ;; esac
}

vp_policy() { _s=$(sed -n 's/^policy=//p' "$VP_STATE" 2>/dev/null); case "$_s" in rom|force) echo "$_s" ;; *) echo never ;; esac; }

vp_write() { printf '%s\n' "$2" > "$1.tmp" 2>/dev/null && mv -f "$1.tmp" "$1" 2>/dev/null; }

# Once per boot, before zygote: decide, and put a changed version on trial.
vp_boot() {
	[ -d "$VP_DIR" ] || return 0
	_policy=$(vp_choice)
	if [ -e "$VP_TRIAL" ]; then
		# "started" means that boot did complete: the phone was simply restarted before the trial ended
		[ "$(cat "$VP_TRIAL" 2>/dev/null)" = started ] || vp_write "$VP_TRIPPED" boot
		rm -f "$VP_TRIAL"
	fi
	[ -e "$VP_TRIPPED" ] && _policy=never
	# any of the fields, wherever it is: an override changes the version too
	if [ "$_policy" != never ] && grep -qE '"(ANDROID_VERSION|SDK_INT|SDK_FULL|CODENAME)"[[:space:]]*:' "$VP_CONFIG" 2>/dev/null; then
		vp_write "$VP_TRIAL" starting
	fi
	vp_write "$VP_STATE" "policy=$_policy"
}

# Android counts how many times its core process started since power-on: more than once is a softloop.
vp_softlooping() { _n=$(getprop sys.system_server.start_count); vp_is_num "$_n" && [ "$_n" -gt 1 ]; }

vp_trip() {
	vp_write "$VP_TRIPPED" softloop
	vp_write "$VP_STATE" policy=never
	rm -f "$VP_TRIAL"
}

if [ "${0##*/}" = version.sh ]; then
	umask 022
	vp_load_rom
	case "$1" in
		preview)
			vp_load_config
			_now=$(vp_choice)
			vp_resolve "${2:-$_now}" "$C_REL" "$C_SDK" "$C_FULL" "$C_COD"
			echo "choice=$_now"; echo "why=$V_WHY"
			echo "rom=$R_REL $R_SDK"; echo "asked=${C_REL:--} ${C_SDK:-${C_FULL:--}}"
			echo "result=${V_REL:-$R_REL} ${V_SDK:-$R_SDK}"
			[ -e "$VP_TRIPPED" ] && echo "tripped=1"
			exit 0 ;;
		choose)
			case "$2" in never|rom|force) : ;; *) echo "status: bad-choice"; exit 1 ;; esac
			rm -f "$VP_TRIPPED" "$VP_TRIAL"
			if [ "$2" = force ]; then : > "$VP_CONSENT"; else rm -f "$VP_CONSENT"; fi
			exit $? ;;
		*) echo "usage: version.sh preview [policy] | choose <policy>"; exit 1 ;;
	esac
fi
