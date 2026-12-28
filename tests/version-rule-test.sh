#!/usr/bin/env bash
# ======================================================================
#  COPG-VD  ::  test: the Android version rule is the same in the script and in the library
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
# The Android version rule exists twice, in module/version.sh and in zygisk/version_rule.hpp. This runs both over
# the same cases, checks they give the same answer, and checks the promises the documentation makes.
#
#   tests/version-rule-test.sh        needs a C++17 compiler. exit 0 = all pass
set -u
root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)
W=$(mktemp -d) || exit 2; trap 'rm -rf "$W"' EXIT
cat > "$W/m.cpp" <<'C'
#include "version_rule.hpp"
#include <iostream>
#include <sstream>
#include <vector>
using namespace copgvd::version;
int main() {
    std::string line;
    while (std::getline(std::cin, line)) {
        std::vector<std::string> f; std::stringstream ss(line + "|"); std::string x;
        while (std::getline(ss, x, '|')) f.push_back(x);
        Rom rom; rom.release = f[0]; number(f[1], rom.sdk); rom.sdk_full = f[2]; rom.codename = f[3];
        const Policy p = f[4] == "rom" ? Policy::Rom : f[4] == "force" ? Policy::Force : Policy::Never;
        const Result r = resolve(p, rom, f[5], f[6], f[7], f[8]);
        std::cout << line << " => " << r.why << '|' << r.release << '|' << (r.sdk ? std::to_string(r.sdk) : "") << '|'
                  << (r.full_major ? std::to_string(r.full_major) + "." + std::to_string(r.full_minor) : "") << '|' << r.codename << '\n';
    }
}
C
${CXX:-c++} -std=c++17 -O1 -Wall -Wextra -Werror -I"$root/zygisk" -o "$W/m" "$W/m.cpp" || exit 2
for rom in '16|36|36.1|REL' '16|36|36.0|REL' '16|36|36|REL' '12|32|32.0|REL' '20|40|40.0|REL' '17|36|36.0|CinnamonBun' '9|28|28.0|REL'; do
for p in never rom force; do
for rel in '' 7.1.1 8 9 12 15 16 17 18 20 21 x 'a b'; do for sdk in '' 0 25 28 31 32 33 35 035 36 036 37 38 40 41 x; do
for full in '' 0.5 32.0 35.0 035.0 36 36. 36.1 36.01 36.2 36.5 38.0 41.0 z.1; do for cod in '' REL CinnamonBun; do
	echo "$rom|$p|$rel|$sdk|$full|$cod"
done; done; done; done; done; done > "$W/cases"
"$W/m" < "$W/cases" > "$W/cpp"
VP_DIR=$W VP_PROP=/dev/null
# shellcheck source=/dev/null
. "$root/module/version.sh"
split -n l/8 "$W/cases" "$W/part."
for part in "$W"/part.??; do
	while IFS= read -r line; do
		IFS='|' read -r R_REL R_SDK R_FULL R_COD p rel sdk full cod <<< "$line"
		vp_resolve "$p" "$rel" "$sdk" "$full" "$cod"
		echo "$line => $V_WHY|$V_REL|$V_SDK|$V_FULL|$V_COD"
	done < "$part" > "$part.out" &
done
wait
cat "$W"/part.??.out > "$W/sh"
fail=0
if diff "$W/sh" "$W/cpp" > "$W/diff"; then echo "same answer from both: $(wc -l < "$W/sh") cases"; else fail=1; echo "FAIL the two differ:"; head -6 "$W/diff"; fi
bad=$(awk -F'[|]| => ' '{ if (($12 != "" && $12 > $2) || ($13 != "" && int($13) > $2)) n++ } END { print n + 0 }' "$W/sh")
[ "$bad" = 0 ] && echo "the SDK is never above the real one" || { fail=1; echo "FAIL $bad cases raise the SDK"; }
bad=$(awk -F'[|]| => ' '$12 != "" && $12 != $2 && $13 !~ ("^" $12 "[.]") { n++ } END { print n + 0 }' "$W/sh")
[ "$bad" = 0 ] && echo "a lowered SDK always comes with its sdk_full" || { fail=1; echo "FAIL $bad cases lower the SDK alone"; }
bad=$(awk -F'[|]| => ' '$5 == "rom" && $10 == "ok" && ($11 == "" || $12 == "" || $13 == "" || $14 == "") { n++ } END { print n + 0 }' "$W/sh")
[ "$bad" = 0 ] && echo "up to this ROM: all four values or none" || { fail=1; echo "FAIL $bad partial results"; }
want() { grep -qxF "$1 => $2" "$W/sh" && echo "ok   $1" || { fail=1; echo "FAIL $1 => $(grep -F "$1 =>" "$W/sh" | sed 's/.*=> //') want $2"; }; }
want '16|36|36.0|REL|never|15|35||' 'off||||'
want '16|36|36.0|REL|rom|15|35||' 'ok|15|35|35.0|REL'
want '16|36|36.0|REL|rom|15|33||' 'mismatch||||'
want '16|36|36.0|REL|rom|17|37||' 'above||||'
want '16|36|36.0|REL|force|17|37||' 'kept|17|||'
want '16|36|36.0|REL|force||35||' 'ok||35|35.0|'
want '16|36|36.0|REL|force|||35.0|' 'mismatch||||'
want '16|36|36.0|REL|rom||035||' 'mismatch||||'
want '16|36|36.0|REL|force||0||' 'mismatch||||'
want '16|36|36|REL|force|||36.5|' 'above||||'
want '20|40|40.0|REL|rom|18|||' 'ok|18|38|38.0|REL'
exit "$fail"
