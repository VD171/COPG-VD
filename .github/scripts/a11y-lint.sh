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
#
# a11y-lint - completeness of the ARIA patterns declared in the WebUI markup. For every webroot HTML:
#   - role="dialog"  needs aria-modal="true" and a label (aria-labelledby or aria-label)
#   - role="tab"     needs aria-selected, inside a role="tablist"
#   - role="button"  on a non-<button> element needs tabindex
#   - inline onclick on a non-native element needs role and tabindex
# Static check of the markup only: controls wired from JavaScript are out of its reach.
#
# Usage: a11y-lint.sh <dir>    Exit: 0 complete (or no WebUI), 1 incomplete pattern, 2 bad usage.
set -u

# lint_html <file> -> one "A11Y: ..." line per incomplete element
lint_html() {
	LC_ALL=C awk '
	{ doc = doc $0 "\n" }
	function nl(s,    n) { n = gsub(/\n/, "", s); return n }
	function has_role(want) { return index(" " attr["role"] " ", " " want " ") > 0 }
	function say(msg) { printf "A11Y: %s:%d %s\n", FILENAME, tagline, msg }
	# Reads the attributes that follow the tag name into attr[]; returns 0 when the text is not a tag.
	function parse(s,    name, val, q, p) {
		split("", attr)
		while (1) {
			sub(/^[ \t\r\n\/]+/, "", s)
			if (s == "") return 0
			if (substr(s, 1, 1) == ">") return 1
			if (!match(s, /^[^ \t\r\n\/>=]+/)) { s = substr(s, 2); continue }
			name = tolower(substr(s, 1, RLENGTH)); s = substr(s, RLENGTH + 1); val = ""
			if (match(s, /^[ \t\r\n]*=[ \t\r\n]*/)) {
				s = substr(s, RLENGTH + 1); q = substr(s, 1, 1)
				if (q == "\"" || q == "\047") {
					p = index(substr(s, 2), q); if (!p) return 0
					val = substr(s, 2, p - 1); s = substr(s, p + 2)
				} else if (match(s, /^[^ \t\r\n>]+/)) { val = substr(s, 1, RLENGTH); s = substr(s, RLENGTH + 1) }
			}
			if (!(name in attr)) attr[name] = val
		}
	}
	END {
		# blank the comments but keep their newlines, so reported line numbers stay right
		out = ""
		while ((p = index(doc, "<!--")) > 0) {
			q = index(substr(doc, p + 4), "-->"); if (!q) break
			c = substr(doc, p, q + 6); gsub(/[^\n]/, "", c)
			out = out substr(doc, 1, p - 1) c; doc = substr(doc, p + q + 6)
		}
		doc = out doc
		gsub(/\\"/, "\"", doc); gsub(/\\\047/, "\047", doc)   # markup inside a script string
		line = 1; tabs = 0; lists = 0
		while (match(doc, /<[A-Za-z][A-Za-z0-9-]*[ \t\r\n\/>]/)) {
			line += nl(substr(doc, 1, RSTART - 1)); tagline = line
			el = tolower(substr(doc, RSTART + 1, RLENGTH - 2))
			doc = substr(doc, RSTART + RLENGTH - 1)
			if (!parse(substr(doc, 1, 20000))) continue
			attr["role"] = tolower(attr["role"]); gsub(/[ \t\r\n]+/, " ", attr["role"])
			if (has_role("tablist")) lists++
			if (has_role("dialog") || has_role("alertdialog")) {
				r = has_role("dialog") ? "dialog" : "alertdialog"
				if (tolower(attr["aria-modal"]) != "true") say("role=\"" r "\" without aria-modal=\"true\"")
				if (!("aria-labelledby" in attr) && !("aria-label" in attr)) say("role=\"" r "\" without a label (aria-labelledby or aria-label)")
			}
			if (has_role("tab")) { tabs++; if (!("aria-selected" in attr)) say("role=\"tab\" without aria-selected") }
			if (has_role("button") && !("tabindex" in attr)) say("role=\"button\" without tabindex (a non-<button> needs tabindex for keyboard focus)")
			if (("onclick" in attr) && el !~ /^(button|a|input|select|textarea|summary)$/ && (attr["role"] == "" || !("tabindex" in attr)))
				say("inline onclick on a non-native element without role+tabindex (add role=\"button\" tabindex=\"0\" and a keydown handler)")
		}
		if (tabs && !lists) printf "A11Y: %s has role=\"tab\" but no role=\"tablist\" (wrap the tabs in a role=\"tablist\" container)\n", FILENAME
	}' "$1"
}

check() {
	root=$1; rc=0
	# every webroot: a repo can carry more than one shell (module + app)
	wrs=$(find "$root" \( -name node_modules -o -name .git -o -name build \) -prune -o -type f -name i18n.js -print 2>/dev/null \
		| sed 's#/[^/]*$##' | sort -u)
	[ -n "$wrs" ] || { echo "SKIP: no WebUI shell (no i18n.js under $root)"; return 0; }

	found_html=0
	while IFS= read -r wr; do
		while IFS= read -r h; do
			[ -n "$h" ] || continue
			found_html=1
			out=$(lint_html "$h") || { echo "A11Y: cannot read $h" >&2; rc=1; }
			if [ -n "$out" ]; then printf '%s\n' "$out" >&2; rc=1; fi
		done <<EOF
$(find "$wr" -type f -name '*.html' 2>/dev/null)
EOF
	done <<EOF
$wrs
EOF
	[ "$found_html" = 1 ] || { echo "SKIP: no HTML in" $wrs; return 0; }
	[ "$rc" = 0 ] && echo "OK: declared ARIA patterns complete (dialog/tab/button) + no bare inline onclick:" $wrs
	return $rc
}

if [ "${1:-}" = "--self-test" ]; then
	# A checker that cannot fail proves nothing: a full correct fixture passes; each incomplete pattern
	# fails; a no-WebUI module skips clean.
	st=$(mktemp -d)
	mkdir -p "$st/ok/webroot"
	printf '// i18n\n' > "$st/ok/webroot/i18n.js"
	cat > "$st/ok/webroot/index.html" <<'HTML'
<nav role="tablist" aria-label="Sections">
  <button role="tab" aria-selected="true" id="t1">One</button>
</nav>
<section role="tabpanel" aria-labelledby="t1" tabindex="0"></section>
<div class="mode" role="button" tabindex="0" aria-pressed="true">Single</div>
<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="dtitle"><h2 id="dtitle">Pick</h2></div>
<button onclick="go()">Native OK</button>
HTML
	cp -r "$st/ok" "$st/baddialog"; printf '<div role="dialog" aria-labelledby="x"></div>\n' > "$st/baddialog/webroot/index.html"; printf '// i18n\n' > "$st/baddialog/webroot/i18n.js"
	cp -r "$st/ok" "$st/badtab";    printf '<nav role="tablist"></nav><button role="tab" id="t">T</button>\n' > "$st/badtab/webroot/index.html"; printf '// i18n\n' > "$st/badtab/webroot/i18n.js"
	cp -r "$st/ok" "$st/badbtn";    printf '<div role="button">Click</div>\n' > "$st/badbtn/webroot/index.html"; printf '// i18n\n' > "$st/badbtn/webroot/i18n.js"
	cp -r "$st/ok" "$st/badclick";  printf '<div onclick="go()">Click</div>\n' > "$st/badclick/webroot/index.html"; printf '// i18n\n' > "$st/badclick/webroot/i18n.js"
	cp -r "$st/ok" "$st/badtablist"; printf '<button role="tab" aria-selected="true" id="t">T</button>\n' > "$st/badtablist/webroot/index.html"; printf '// i18n\n' > "$st/badtablist/webroot/i18n.js"
	# one page per verdict: name, expected rc, markup
	wrong=""
	page() {
		mkdir -p "$st/p_$1/webroot"; printf '// i18n\n' > "$st/p_$1/webroot/i18n.js"; printf '%b' "$3" > "$st/p_$1/webroot/index.html"
		check "$st/p_$1" >/dev/null 2>&1; _r=$?; [ "$_r" = "$2" ] || wrong="$wrong $1=$_r($2)"
	}
	page singlequote 1 "<div role='dialog' aria-label='x'></div>\n"
	page alertdialog 1 '<div role="alertdialog" aria-label="x"></div>\n'
	page twodialogs  1 '<div role="dialog" aria-modal="true" aria-label="a"></div><div role="dialog"></div>\n'
	page clickbeside 1 '<div onclick="go()">x</div><button>ok</button>\n'
	page multiline   0 '<div class="m"\n  role="dialog"\n  aria-modal="true"\n  aria-label="a > b">\n</div>\n'
	page multibad    1 '<div class="m"\n  role="dialog"\n  aria-label="a">\n</div>\n'
	page comment     0 '<!-- <div role="dialog"> and\n <div onclick="x()"> --><p>hi</p>\n'
	page aftercomment 1 '<!-- note --><div onclick="x()">y</div>\n'
	# a second webroot is examined too
	mkdir -p "$st/two/a/webroot" "$st/two/b/webroot"
	for _w in a b; do printf '// i18n\n' > "$st/two/$_w/webroot/i18n.js"; printf '<p>ok</p>\n' > "$st/two/$_w/webroot/index.html"; done
	check "$st/two" >/dev/null 2>&1 || wrong="$wrong two-clean"
	for _w in a b; do
		printf '<div role="button">x</div>\n' > "$st/two/$_w/webroot/index.html"
		check "$st/two" >/dev/null 2>&1 && wrong="$wrong two-$_w"
		printf '<p>ok</p>\n' > "$st/two/$_w/webroot/index.html"
	done
	mkdir -p "$st/noui"; printf '# x\n' > "$st/noui/README.md"
	check "$st/ok"        >/dev/null 2>&1; a=$?
	check "$st/baddialog" >/dev/null 2>&1; b=$?
	check "$st/badtab"    >/dev/null 2>&1; c=$?
	check "$st/badbtn"    >/dev/null 2>&1; d=$?
	check "$st/badclick"  >/dev/null 2>&1; e=$?
	check "$st/badtablist" >/dev/null 2>&1; f=$?
	check "$st/noui"      >/dev/null 2>&1; g=$?
	rm -rf "$st"
	if [ "$a" = 0 ] && [ "$b" = 1 ] && [ "$c" = 1 ] && [ "$d" = 1 ] && [ "$e" = 1 ] && [ "$f" = 1 ] && [ "$g" = 0 ] && [ -z "$wrong" ]; then
		echo "SELF-TEST OK: complete patterns pass; dialog w/o aria-modal, tab w/o aria-selected, role=button w/o tabindex, bare onclick, tab w/o tablist each fail; single quotes, alertdialog, neighbours on one line and a second webroot are seen; multi-line tags and comments do not false-fail; no-WebUI skips"; exit 0
	fi
	echo "SELF-TEST FAIL: ok=$a(0) baddialog=$b(1) badtab=$c(1) badbtn=$d(1) badclick=$e(1) badtablist=$f(1) noui=$g(0) wrong:${wrong:- none}"; exit 1
fi

[ "$#" -ge 1 ] || { echo "usage: a11y-lint.sh <module-root> | --self-test" >&2; exit 2; }
[ -d "$1" ] || { echo "not a directory: $1" >&2; exit 2; }
check "$1"
