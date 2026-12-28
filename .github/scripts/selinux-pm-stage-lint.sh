#!/usr/bin/env sh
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
set -u

if [ "${1:-}" = "--self-test" ]; then
	# Every pm install source must resolve to /data/local/tmp. PASS: staged-in-tmp, literal AND via a
	# $VAR assigned a tmp path. FAIL: /data/adb on the install line, AND the two-line
	# APK=/data/adb/...; pm install "$APK" form (same-file variable resolution - the P-1 regression).
	st=$(mktemp -d); mkdir -p "$st/ok/module" "$st/okvar/module" "$st/bad/module" "$st/badvar/module"
	printf '#!/system/bin/sh\ncp /data/adb/modules/x/app.apk /data/local/tmp/app.apk\npm install -r /data/local/tmp/app.apk\n' > "$st/ok/module/install.sh"
	printf '#!/system/bin/sh\nAPK=/data/local/tmp/app.apk\npm install -r "$APK"\n' > "$st/okvar/module/install.sh"
	printf '#!/system/bin/sh\npm install -r /data/adb/modules/x/app.apk\n' > "$st/bad/module/install.sh"
	printf '#!/system/bin/sh\nAPK=/data/adb/modules/x/app.apk\npm install -r "$APK"\n' > "$st/badvar/module/install.sh"
	"$0" "$st/ok"     >/dev/null 2>&1 && _ok=0  || _ok=$?
	"$0" "$st/okvar"  >/dev/null 2>&1 && _okv=0 || _okv=$?
	"$0" "$st/bad"    >/dev/null 2>&1 && _bad=0 || _bad=$?
	"$0" "$st/badvar" >/dev/null 2>&1 && _badv=0 || _badv=$?
	rm -rf "$st"
	if [ "${_ok:-9}" = 0 ] && [ "${_okv:-9}" = 0 ] && [ "${_bad:-9}" = 1 ] && [ "${_badv:-9}" = 1 ]; then
		echo "SELF-TEST OK: tmp-staged (literal and via var) pass; /data/adb literal and the 2-line var form FAIL"; exit 0
	fi
	echo "SELF-TEST FAIL: ok=$_ok(0) okvar=$_okv(0) bad=$_bad(1) badvar=$_badv(1)"; exit 1
fi

ROOT="${1:?usage: selinux-pm-stage-lint.sh <module-root>}"
[ -d "$ROOT" ] || { echo "not a directory: $ROOT" >&2; exit 2; }

# Scripts that could run an install: shell + WebUI JS. Scan the module's RUNTIME scripts only
# (module/, webroot, root helpers); skip .git and CI tooling (.github/, tooling/), those are
# build-time, and this guard's own vendored copy lives there and would self-match its examples.
files="$(find "$ROOT" -type f \( -name '*.sh' -o -name '*.js' \) ! -path '*/.git/*' ! -path '*/.github/*' ! -path '*/tooling/*' 2>/dev/null)"

errs="$(mktemp)"; trap 'rm -f "$errs"' EXIT INT TERM
OIFS=$IFS; IFS='
'   # split the find list on newline only, so a space in the module-root path cannot break it
for f in $files; do
	[ -f "$f" ] || continue
	# Positive rule: every pm/cmd-package install source MUST resolve to /data/local/tmp. On an install
	# line, flag any ABSOLUTE APK-ish path not under /data/local/tmp (literal, piped `cat` source, or
	# install-write redirect), and any $VAR used there whose same-file assignment is such a path (the
	# APK=/data/adb/x.apk ; pm install "$APK" two-line form). Conservative on what is not statically
	# resolvable: a bare relative path (may follow a `cd /data/local/tmp`) and a cross-file/command-
	# substitution variable are NOT flagged, so a correct staged install never false-positives.
	awk -v F="$f" '
		function is_tmp(p){ return (p ~ /^\/data\/local\/tmp\//) }
		function emit(ln,src,how){ print "::error::" F ":" ln " pm install reads [" src "] not under /data/local/tmp (" how "): system_server cannot read it under SELinux strict and the install aborts SILENTLY; stage the APK in /data/local/tmp first" }
		{
			a=$0; sub(/^[[:space:]]+/,"",a); sub(/^(local|export|readonly)[[:space:]]+/,"",a)
			if (a ~ /^[A-Za-z_][A-Za-z0-9_]*=/){
				nm=a; sub(/=.*/,"",nm); vl=a; sub(/^[A-Za-z_][A-Za-z0-9_]*=/,"",vl); sub(/[[:space:]].*$/,"",vl); gsub(/^"|"$/,"",vl)
				if (vl ~ /^\// && vl !~ /[$]/) assign[nm]=vl
			}
			if ($0 ~ /(pm|cmd[[:space:]]+package)[[:space:]]+install/){
				t=$0
				while (match(t,/\/[^[:space:]"|<>=]*[.](apk|apks|xapk|apkm|apex)/)){
					p=substr(t,RSTART,RLENGTH); t=substr(t,RSTART+RLENGTH)
					if (!is_tmp(p)) emit(NR,p,"literal path")
				}
				t=$0
				while (match(t,/[$][{]?[A-Za-z_][A-Za-z0-9_]*[}]?/)){
					v=substr(t,RSTART,RLENGTH); t=substr(t,RSTART+RLENGTH); gsub(/[${}]/,"",v)
					if (v in assign){ pv=assign[v]; if (pv ~ /[.](apk|apks|xapk|apkm|apex)$/ && !is_tmp(pv)) emit(NR,"$" v "=" pv,"variable to non-tmp path") }
				}
			}
		}
	' "$f" >> "$errs"
done
IFS=$OIFS

if [ -s "$errs" ]; then
	cat "$errs"
	hits="$(grep -c '^::error::' "$errs")"
	echo "FAIL: $hits pm-install source(s) outside /data/local/tmp (silent avc-denied abort on device)"
	exit 1
fi
echo "OK: every pm install reads from /data/local/tmp (no /data/adb or other unstaged source)"
