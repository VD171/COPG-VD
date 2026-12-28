/*
 * ======================================================================
 *  COPG-VD  ::  global device spoofer
 *  Spoof your device fingerprint and build: Zygisk, KernelSU/APatch/Magisk.
 *
 *  Copyright (C) 2026  AlirezaParsi & VD171
 *  SPDX-License-Identifier: AGPL-3.0-or-later
 *  Fork by VD171.
 *
 *  Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
 *  modified version, even as a service, and you MUST offer its source.
 *
 *  Site           : https://vd171.ru
 *  Site           : https://vd.priv8.ru
 *  Site           : https://vd171.github.io/VD-Modules/
 *  Source         : https://github.com/VD171/COPG-VD
 *  GitHub         : @VD171 https://github.com/VD171
 *  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
 *  XDA thread     : https://xdaforums.com/t/COPG-VD.4807698/
 *  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
 *  Channel        : @Priv8_VD https://t.me/Priv8_VD
 *  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
 *  E-mail         : vd.priv8@pm.me
 * ======================================================================
 */

// The Markdown reader uses .at(), which older WebViews do not have: without it the README and the licenses do not open.
[Array, String].forEach((type) => {
    if (type.prototype.at) return;
    Object.defineProperty(type.prototype, 'at', {
        configurable: true, writable: true,
        value(n) { n = Math.trunc(n) || 0; return this[n < 0 ? this.length + n : n]; }
    });
});
let currentConfig = {};   // last configuration read from or written to disk; change it only through updateConfig()
let configState = 'loading';   // 'ready' once it was read, 'failed' if it could not be: until ready, nothing may be claimed about the profile
let logcatRunning = false;
let logcatTimer = null;
let logcatGen = 0;

// i18n: the shared engine (i18n.js) exposes window.I18N; provide a short t() (the
// engine no longer sets a global t) and paint cached strings before the async refresh.
function t(key, vars) { return window.I18N ? window.I18N.t(key, vars) : key; }
if (window.I18N) { try { window.I18N.primeFromCache(); } catch (e) {} }
let logcatOutput = null;
let logcatReveal = () => {};
let navFromPop = false;

const CONFIG_FILE = "/data/adb/COPG-VD/COPG-VD.json";
const VERSION_SCRIPT = "/data/adb/modules/COPG-VD/version.sh";   // holds the version rule: ask it, never repeat it here
window.onerror = function (message, source, lineno, colno, error) {
    if (!document.body) return;
    const text = message + "\n" + source + ":" + lineno;
    if (window.__lastError === text) return;   // skip consecutive duplicates (no stacking)
    window.__lastError = text;
    const div = document.createElement('pre');
    div.style.position = 'fixed';
    div.style.bottom = '0';
    div.style.left = '0';
    div.style.right = '0';
    div.style.background = '#300';
    div.style.color = '#fff';
    div.style.zIndex = '9999';
    div.textContent = text;
    document.body.appendChild(div);
};

const templates = {
    directoryCard: (data) => {
        const template = document.getElementById('directory-card-template');
        const clone = template.content.cloneNode(true);
        const card = clone.querySelector('.directory-card');
        
        card.dataset.path = data.path;
        card.querySelector('.app-name').textContent = data.dirName;
        
        return card;
    },
    
    fileCard: (data) => {
        const template = document.getElementById('file-card-template');
        const clone = template.content.cloneNode(true);
        const card = clone.querySelector('.app-card');
        
        card.dataset.file = data.fileName;
        card.dataset.path = data.filePath;
        card.querySelector('.app-name').textContent = data.fileName;
        
        return card;
    }
};

// Element.replaceChildren, which the WebView Android 11 ships with does not have.
function setChildren(el, ...nodes) {
    el.textContent = '';
    el.append(...nodes);
}

function shq(value) {
    return `'${String(value).replace(/'/g, "'\\''")}'`;
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
}

// execCommand rejects with a plain string; everything else throws an Error.
function errText(e) { return e && e.message ? e.message : String(e); }

// A manager bridge that never answers must not hang the caller forever. Long jobs (downloads, scans)
// pass their own limit, 0 for none.
const EXEC_TIMEOUT = 30000;
let execCbSeq = 0;

// Resolves once the page has painted a frame. The timer covers a hidden page, where no frame ever comes.
function afterPaint() {
    return new Promise((resolve) => {
        const timer = setTimeout(resolve, 100);
        requestAnimationFrame(() => setTimeout(() => { clearTimeout(timer); resolve(); }, 0));
    });
}

// The bridge can hold the page until a command ends, so commands start one at a time with a frame in between:
// several at once would otherwise freeze the page for the sum of them all.
let execStart = Promise.resolve();
function execCommand(command, timeout = EXEC_TIMEOUT) {
    return new Promise((resolve, reject) => {
        const callbackName = `exec_callback_${Date.now()}_${execCbSeq++}`;
        let timer = 0;
        window[callbackName] = (errno, stdout, stderr) => {
            clearTimeout(timer);
            delete window[callbackName];
            if (errno === 0) {
                resolve(stdout || "");
            } else {
                const sout = (stdout || "").trim();
                const line = sout.split("\n").map((s) => s.trim()).find((s) => s.startsWith("status:"));
                const detail = line ? line.replace(/^status:\s*/, "") : ((stderr || "").trim() || sout);
                reject(detail || `Command failed with error code ${errno}`);
            }
        };
        const fail = (reason) => { clearTimeout(timer); delete window[callbackName]; reject(reason); };

        execStart = execStart.then(afterPaint).then(() => {
            if (typeof ksu === 'undefined' || !ksu.exec) { fail("KSU API not available"); return; }
            if (timeout) timer = setTimeout(() => {
                window[callbackName] = () => { delete window[callbackName]; };   // swallow a late answer
                reject(`no answer from the root manager after ${timeout / 1000}s`);
            }, timeout);
            try { ksu.exec(command, "{}", callbackName); } catch (e) { fail(errText(e)); }
        });
    });
}

// The root manager runs exec on the page's own thread: until the command ends, nothing on the page moves.
// Anything that can take a while goes through here instead. It runs detached and is polled, and the result
// and the errors are the same as execCommand's. It runs in its own process group, so that reaching the
// timeout (0 = none) also ends whatever the command started. A result nobody collects, because the page was
// closed, deletes itself after 5 minutes: it can hold logs and the configuration. The job is known by its
// pid and its start time, so another process that later gets the same pid is never taken for it. It writes
// both itself: where the shell starts it as a group leader, setsid forks and the pid the caller sees is gone.
let jobSeq = 0;
async function execJob(command, timeout = EXEC_TIMEOUT) {
    const job = `/data/adb/COPG-VD/.job-${Date.now().toString(36)}-${jobSeq++}`;
    const run = `umask 077; echo "$$ $(awk '{print $22}' "/proc/$$/stat")" > "$0.pid"; ( ${command}\n) > "$0.out" 2> "$0.err"; echo $? > "$0.tmp"; mv -f "$0.tmp" "$0.rc"; sleep 300; rm -f "\${0:?}".*`;
    const started = `"$(awk '{print $22}' "/proc/$P/stat" 2>/dev/null)"`;
    const alive = `read -r P S 2>/dev/null < "$J.pid" && [ -n "$S" ] && [ ${started} = "$S" ]`;
    const drop = `if ${alive}; then kill -9 -"$P" 2>/dev/null; fi; rm -f "$J".*`;
    await execCommand(`J=${job}; mkdir -p "\${J%/*}"; find "\${J%/*}" -maxdepth 1 -name '.job-*' -mtime +0 -exec rm -f {} + 2>/dev/null; umask 077; ` +
        `setsid sh -c ${shq(run)} "$J" < /dev/null > /dev/null 2>&1 & n=0; while [ ! -s "$J.pid" ] && [ "$n" -lt 100 ]; do sleep 0.02; n=$((n + 1)); done`);
    const start = Date.now();
    let misses = 0;   // one failed look does not mean the command failed
    for (let wait = 100; ; wait = Math.min(wait + 50, 500)) {
        await new Promise((r) => setTimeout(r, wait));
        let state;
        try {
            state = (await execCommand(`J=${job}; if [ -e "$J.rc" ]; then echo done; elif ${alive}; then echo running; ` +
                `elif [ -e "$J.rc" ]; then echo done; else ${drop}; echo lost; fi`)).trim();
            misses = 0;
        } catch (e) {
            if (++misses < 5) continue;
            await execCommand(`J=${job}; ${drop}; true`).catch(() => {});
            throw 'the command could not be followed';
        }
        if (state === 'done') break;
        if (state !== 'running') throw 'the command stopped before it finished';
        if (timeout && Date.now() - start > timeout) {
            await execCommand(`J=${job}; ${drop}; true`);
            throw `the command took longer than ${timeout / 1000}s`;
        }
    }
    return execCommand(`J=${job}; cat "$J.out"; cat "$J.err" >&2; r=$(cat "$J.rc"); ${drop}; ( exit "$r" )`);
}

// Write a text file atomically (temp file, then rename), so a failed write never truncates the target.
// The text goes through a heredoc: printf is an external binary on Android and fails past ~128 KB.
function writeFile(path, text, prepare = '') {
    const tag = `COPGVD_EOF_${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
    return execCommand(`F=${shq(path)}; T="$F.tmp"; umask 022; cat > "$T" <<'${tag}' && ${prepare}mv -f "$T" "$F" || { rm -f "$T"; false; }\n${text}\n${tag}\n`);
}

// First free name in dir: base.ext, then base-DATE.ext, base-DATE-TIME.ext, base-DATE-TIME(n).ext.
async function freeFilename(dir, base, ext) {
    const n = new Date(), pad = (x) => String(x).padStart(2, '0');
    const date = `${n.getFullYear()}${pad(n.getMonth() + 1)}${pad(n.getDate())}`;
    const time = `${pad(n.getHours())}${pad(n.getMinutes())}${pad(n.getSeconds())}`;
    const out = await execCommand(`mkdir -p ${shq(dir)}; cd ${shq(dir)} && { f=${shq(base + ext)}; ` +
        `[ -e "$f" ] && f=${shq(`${base}-${date}${ext}`)}; [ -e "$f" ] && f=${shq(`${base}-${date}-${time}${ext}`)}; ` +
        `i=1; while [ -e "$f" ]; do f=${shq(`${base}-${date}-${time}`)}"($i)"${shq(ext)}; i=$((i+1)); done; echo "$f"; cd /; }`);
    return out.trim();
}

// Text of an output panel, one entry per line, whether or not the panel is currently rendered. The marks that
// keep an inserted value in place on a right-to-left screen are for the screen only: a copy or a saved log goes
// without them.
function outputText(el) {
    return el ? Array.from(el.childNodes).map((n) => n.textContent.replace(/[\u2066-\u2069]/g, '')).join('\n') : '';
}

// Restart the Google stack (Play Store, GSF, Play Services + DroidGuard) so it re-reads
// the spoof config. Centralized so every caller stays in sync; change the set here once.
const GOOGLE_PACKAGES = 'com.android.vending com.google.android.gsf com.google.android.gms';
async function restartGoogleStack() {
    await execCommand(`kill -9 $(pidof ${GOOGLE_PACKAGES}) 2>/dev/null || true; for p in $(pgrep -f com.google.android.gms.unstable 2>/dev/null); do kill "$p" 2>/dev/null; done; true`);
}

function setupInfoPopup() {
    clickable(document.getElementById('version-text'), () => {
        showPopup('info-popup');
        loadMarkdownContent();
        
        setTimeout(() => {
            setInfoTabHeights();
            document.querySelectorAll('.info-tab-content').forEach(tab => {
                if (tab.id === 'info-about') {
                    tab.scrollTop = 0;
                } else {
                    const markdownContainer = tab.querySelector('.markdown-container');
                    if (markdownContainer) {
                        markdownContainer.scrollTop = 0;
                    }
                }
            });
        }, 100);
    });

    document.querySelectorAll('.info-tab-nav .tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            activateInfoTab(tabId);
        });
    });
    
    const infoPopup = document.getElementById('info-popup');
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                const displayStyle = infoPopup.style.display;
                if (displayStyle === 'flex') {
                    setTimeout(() => {
                        setInfoTabHeights();
                    }, 50);
                }
            }
        });
    });
    observer.observe(infoPopup, { attributes: true });
}

function setInfoTabHeights() {
    const tabContainer = document.querySelector('.info-tab-container');
    if (!tabContainer) return;
    
    const containerHeight = tabContainer.clientHeight;
    document.querySelectorAll('.info-tab-content').forEach(tab => {
        tab.style.height = containerHeight + 'px';
        if (tab.id === 'info-about') {
            tab.style.overflowY = 'auto';
            tab.style.overflowX = 'hidden';
        } else {
            const markdownContainer = tab.querySelector('.markdown-container');
            if (markdownContainer) {
                markdownContainer.style.height = '100%';
                markdownContainer.style.overflowY = 'auto';
                markdownContainer.style.overflowX = 'auto';
            }
        }
    });
}

function activateInfoTab(tabId) {
    document.querySelectorAll('.info-tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.info-tab-nav .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeTab = document.getElementById(tabId);
    const activeBtn = document.querySelector(`.info-tab-nav .tab-btn[data-tab="${tabId}"]`);
    
    if (activeTab && activeBtn) {
        activeTab.classList.add('active');
        activeBtn.classList.add('active');
        
        setTimeout(() => {
            setInfoTabHeights();
            if (tabId === 'info-about') {
                activeTab.scrollTop = 0;
            } else {
                const markdownContainer = activeTab.querySelector('.markdown-container');
                if (markdownContainer) {
                    markdownContainer.scrollTop = 0;
                    markdownContainer.scrollLeft = 0;
                }
            }
        }, 50);
    }
}

function sanitizeHtml(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script, iframe, object, embed, link, meta, base, form, style')
       .forEach(node => node.remove());
    doc.querySelectorAll('*').forEach(node => {
        for (const attr of Array.from(node.attributes)) {
            const name = attr.name.toLowerCase();
            const value = attr.value.replace(/\s+/g, '').toLowerCase();
            if (name.startsWith('on') || (['href', 'src', 'xlink:href'].includes(name) &&
                (value.startsWith('javascript:') || value.startsWith('data:text/html')))) {
                node.removeAttribute(attr.name);
            }
        }
    });
    return doc.body.innerHTML;
}

async function loadMarkdownContent() {
    const contents = {
        'license-content': 'LICENSE',
        'readme-content': 'README.md'
    };
    
    setTimeout(() => {
        setInfoTabHeights();
    }, 200);
    
    for (const [id, url] of Object.entries(contents)) {
        const container = document.getElementById(id);
        if (!container || container.dataset.loaded) continue;

        try {
            container.innerHTML = `<div style="text-align:center; padding:16px; color:var(--text-secondary);">${t('ui_019')}</div>`;
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            
            let text = await response.text();
            if (url === 'README.md') {
                text = text.replace(/^.*\]\(README\.[a-z-]+\.md\).*$/gmi, '');
                text = text.replace(/<img[^>]*>/gi, '');
                text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, '');
                text = text.replace(/\]\((?!https?:\/\/|#|mailto:)([^)]+)\)/g, '](https://github.com/VD171/COPG-VD/blob/main/$1)');
            }
            text = text.replace(/<center>([\s\S]*?)<\/center>/g, (match, content) => {
                const cleanedContent = content.replace(/^\s+/gm, '');
                return `<div class="centered-text">${cleanedContent}</div>`;
            });
            
            text = text.replace(/<div align="center">([\s\S]*?)<\/div>/g, (match, content) => {
                const cleanedContent = content.replace(/^\s+/gm, '');
                return `<div class="centered-text">${cleanedContent}</div>`;
            });
            
            text = text.replace(/<p align="center">([\s\S]*?)<\/p>/g, (match, content) => {
                const cleanedContent = content.replace(/^\s+/gm, '');
                return `<p class="centered-text">${cleanedContent}</p>`;
            });
            
            text = text.replace(/ style="text-align: ?center;?"/g, ' class="centered-text"');
            text = text.replace(/```mermaid\n([\s\S]*?)\n```/g, '```\n$1\n```');
            
            let html = marked.parse(text);
            html = processCallouts(html);
            container.innerHTML = sanitizeHtml(html);
            container.dataset.loaded = 'true';
            container.removeAttribute('data-i18n');   // or a language switch would paint "Loading..." back
            
            const centeredElements = container.querySelectorAll('.centered-text, center, [align="center"], [style*="text-align: center"], [style*="text-align:center"]');
            centeredElements.forEach(el => {
                const processTextNodes = (element) => {
                    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
                    let textNode;
                    while (textNode = walker.nextNode()) {
                        if (textNode.textContent.trim()) {
                            textNode.textContent = textNode.textContent.replace(/^\s+/gm, '');
                        }
                    }
                };
                
                processTextNodes(el);
                el.classList.add('centered-text');
                el.style.maxWidth = '100%';
                el.style.overflowX = 'hidden';
                el.style.wordWrap = 'break-word';
                el.style.wordBreak = 'break-word';
                el.style.textAlign = 'center';
                el.style.width = '100%';
                el.style.boxSizing = 'border-box';
                el.style.display = 'block';
                el.style.whiteSpace = 'normal';
                el.style.marginLeft = 'auto';
                el.style.marginRight = 'auto';
                el.style.paddingLeft = '0';
                el.style.paddingRight = '0';
            });
            
            const preElements = container.querySelectorAll('pre');
            preElements.forEach(pre => {
                const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT, null, false);
                let textNode;
                while (textNode = walker.nextNode()) {
                    if (textNode.textContent.trim()) {
                        textNode.textContent = textNode.textContent.replace(/^\s+/gm, '');
                    }
                }
            });
            
            const images = container.querySelectorAll('img');
            images.forEach(img => {
                img.style.maxWidth = '100%';
                img.style.height = 'auto';
                img.style.borderRadius = '8px';
                img.style.boxShadow = '0 2px 8px var(--shadow)';
            });
            
            const centeredImages = container.querySelectorAll('.centered-text img, center img, [align="center"] img');
            centeredImages.forEach(img => {
                img.style.display = 'block';
                img.style.margin = '16px auto';
            });
            
            const tables = container.querySelectorAll('table');
            tables.forEach(table => {
                table.style.width = '100%';
                table.style.borderCollapse = 'collapse';
                table.style.display = 'block';
                table.style.overflowX = 'auto';
                table.style.whiteSpace = 'nowrap';
            });
            
            container.querySelectorAll('a').forEach(link => {
                // Mago bug: some WebView hosts auto-navigate/synth-click rendered links and kick to
                // the browser. Stash the target, neutralize href, follow only a genuine user click.
                const anchor = (link.getAttribute('href') || '').startsWith('#') ? decodeURIComponent(link.getAttribute('href').slice(1)) : null;
                link.dataset.href = anchor === null ? link.href : '';
                link.setAttribute('href', '#');
                link.style.cursor = 'pointer';
                link.onclick = (e) => {
                    e.preventDefault();
                    if (!e.isTrusted) return;
                    if (anchor !== null) {   // a section of this same text: scroll to it, nothing to open outside
                        const target = Array.from(container.querySelectorAll('[id], a[name]')).find((n) => n.id === anchor || n.getAttribute('name') === anchor);
                        if (target) target.scrollIntoView({ block: 'start' });
                        return;
                    }
                    if (link.dataset.href) openLink(link.dataset.href);
                };
            });
        } catch (err) {
            container.innerHTML = `<div style="color:var(--error); padding:16px;">${t('msg_109', {"error": escapeHtml(err.message)})}</div>`;
        }
    }
    
    setTimeout(() => {
        setInfoTabHeights();
    }, 300);
}

function processCallouts(html) {
    const calloutMap = {
        'TIP': { icon: 'lightbulb', color: '#10B981', title: 'Tip' },
        'NOTE': { icon: 'note', color: '#3B82F6', title: 'Note' },
        'WARNING': { icon: 'warning', color: '#F59E0B', title: 'Warning' },
        'IMPORTANT': { icon: 'exclamation', color: '#EF4444', title: 'Important' },
        'CAUTION': { icon: 'alert', color: '#DC2626', title: 'Caution' }
    };

    const iconSvg = {
        lightbulb: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21h6m-3-2v2m0-6c-2.8 0-5-2.2-5-5 0-1.7.8-3.2 2-4.2.4-1.3 1.6-2.2 3-2.2s2.6.9 3 2.2c1.2 1 2 2.5 2 4.2 0 2.8-2.2 5-5 5z"></path></svg>',
        note: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"></path><polyline points="13 2 13 9 20 9"></polyline></svg>',
        warning: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
        exclamation: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
        alert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
    };
    
    // marked renders "> [!NOTE]" as a quote whose first paragraph starts with the marker
    return html.replace(
        /<blockquote>\s*<p>\[!([A-Z]+)\](?:\s*<br\s*\/?>)?\s*([\s\S]*?)<\/blockquote>/g,
        (match, type, content) => {
            const config = calloutMap[type];
            if (!config) return match;
            return `<div class="callout callout-${type.toLowerCase()}" style="border-left-color: ${config.color};">` +
                `<div class="callout-header">${iconSvg[config.icon]}<strong>${config.title}</strong></div>` +
                `<div class="callout-body"><p>${content.trim()}</div></div>`;
        }
    );
}

function openLink(url) {
    let parsed;
    try {
        parsed = new URL(url);
    } catch (error) {
        appendToOutput(t('msg_097', {"url": url}), 'warning');
        return;
    }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:' && parsed.protocol !== 'mailto:') {
        appendToOutput(t('msg_096', {"parsed.protocol": parsed.protocol}), 'warning');
        return;
    }
    execCommand(`am start -a android.intent.action.VIEW -d ${shq(parsed.href)}`).catch(() => {
        window.open(parsed.href, '_blank');
    });
}

function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            appendToOutput(t('msg_045'), 'success');
        } else {
            appendToOutput(t('msg_068'), 'error');
        }
    } catch (err) {
        appendToOutput(t('msg_058') + err, 'error');
    }
    
    document.body.removeChild(textarea);
}

const LOG_DIR = '/storage/emulated/0/Download/COPG-VD/LOGS';
const BACKUP_DIR = '/sdcard/Download/COPG-VD';

async function saveLogToFile() {
    const output = logcatOutput || document.getElementById('output-logcat');
    const logContent = outputText(output);

    if (!logContent.trim()) {
        appendToOutput(t('msg_094'), 'warning', logcatOutput);
        return false;
    }

    try {
        const finalFilename = document.getElementById('save-log-popup').dataset.filename || await generateLogFilename();
        await execCommand(`mkdir -p ${shq(LOG_DIR)}`);
        await writeFile(`${LOG_DIR}/${finalFilename}`, logContent);
        appendToOutput(t('msg_088', {"finalFilename": finalFilename}), 'success', logcatOutput);
        return true;
    } catch (error) {
        appendToOutput(t('msg_078', {"error": error}), 'error', logcatOutput);
        return false;
    }
}

async function gatherDiagnostics() {
    const cmd = `D=/data/adb; M="$D/modules/COPG-VD"
echo "===== COPG-VD Diagnostics ====="
echo "generated: $(date 2>/dev/null)"
echo; echo "[module]"
grep -E "^(id|version|versionCode)=" "$M/module.prop" 2>/dev/null
echo "loaded_in_maps: $(cat /proc/*/maps 2>/dev/null | grep -c COPG-VD/zygisk)"
echo "disabled: $([ -f "$M/disable" ] && echo yes || echo no)"
echo; echo "[root / zygisk]"
echo "rezygisk: $(grep -E ^version= "$D/modules/rezygisk/module.prop" 2>/dev/null | cut -d= -f2)"
echo "manager: $(for m in ksu ap magisk; do [ -d "$D/$m" ] && echo -n "$m "; done)"
echo; echo "[device]"
echo "fingerprint: $(getprop ro.build.fingerprint)"
echo "model: $(getprop ro.product.model) | android $(getprop ro.build.version.release) sdk $(getprop ro.build.version.sdk)"
echo; echo "[config] /data/adb/COPG-VD/COPG-VD.json"
cat /data/adb/COPG-VD/COPG-VD.json 2>/dev/null || cat "$D/COPG-VD.json" 2>/dev/null || echo "(no config)"
echo; echo "[update log - last 60]"
tail -n 60 /data/adb/COPG-VD/update.log 2>/dev/null || tail -n 60 "$D/COPG-VD.update.log" 2>/dev/null || echo "(none)"
echo; echo "[module logcat - last 120]"
logcat -d -s COPG-VD 2>/dev/null | tail -n 120 || echo "(unavailable)"
echo; echo "===== end ====="`;
    return await execJob(cmd, 120000);
}

async function runDiagnostics() {
    const btn = document.getElementById('diag-run');
    const out = document.getElementById('output-diag');
    setToolPanel(document.getElementById('out-diag'), true);
    if (btn) btn.classList.add('loading');
    if (out) out.textContent = t('msg_diag_running');
    const reveal = revealOutput(out);
    try {
        if (out) out.textContent = await gatherDiagnostics();
    } catch (e) {
        if (out) out.textContent = String(e);
    } finally {
        if (btn) btn.classList.remove('loading');
        reveal();
    }
}

async function exportOutputToDownload(text, prefix) {
    const target = document.getElementById('output-diag');
    if (!text || !text.trim()) { appendToOutput(t('msg_094'), 'warning', target); return; }
    try {
        await execCommand(`mkdir -p ${shq(LOG_DIR)}`);
        const n = new Date(), pad = (x) => String(x).padStart(2, '0');
        const ts = `${n.getFullYear()}${pad(n.getMonth() + 1)}${pad(n.getDate())}-${pad(n.getHours())}${pad(n.getMinutes())}${pad(n.getSeconds())}`;
        const fn = `${prefix}-${ts}.txt`;
        await writeFile(`${LOG_DIR}/${fn}`, text);
        appendToOutput(t('msg_088', {"finalFilename": fn}), 'success', target);
    } catch (e) {
        appendToOutput(t('msg_078', {"error": e}), 'error', target);
    }
}

async function generateLogFilename() {
    try {
        return await freeFilename(LOG_DIR, 'COPG-VD-LOG', '.txt');
    } catch (error) {
        appendToOutput(t('msg_061', {"error": error}), 'error');
        return "COPG-VD-LOG.txt";
    }
}

async function backupFile(filename) {
    try {
        const dot = filename.lastIndexOf('.');
        const finalFilename = await freeFilename(BACKUP_DIR, filename.slice(0, dot), filename.slice(dot));
        // Config lives in the dedicated dir since v6.11; fall back to the legacy root path.
        await execCommand(`S=${shq(`/data/adb/COPG-VD/${filename}`)}; [ -f "$S" ] || S=${shq(`/data/adb/${filename}`)}; cp "$S" ${shq(`${BACKUP_DIR}/${finalFilename}`)}`);
        appendToOutput(t('msg_049', {"finalFilename": finalFilename}), 'success', backupOutput());
        return true;
    } catch (error) {
        appendToOutput(t('msg_066', {"filename": filename, "error": error}), 'error', backupOutput());
        return false;
    }
}

function backupOutput() { return document.getElementById('output-backup'); }

function showBackupPopup() {
    openToolOutput('output-backup', false);
    showPopup('backup-popup');
}

async function startLogcat(e) {
    if (e) e.stopPropagation();
    if (logcatRunning) return;
    logcatRunning = true;
    const gen = ++logcatGen;
    logcatOutput = openToolOutput('output-logcat');
    appendToOutput(t('msg_100'), 'info', logcatOutput);
    logcatReveal = revealOutput(logcatOutput);
    document.getElementById('start-logcat').style.display = 'none';
    document.getElementById('stop-logcat').style.display = '';
    try {
        const since = (await execCommand("date '+%m-%d %H:%M:%S.000'")).trim();
        readLogcat(gen, since, new Set());
    } catch (error) {
        appendToOutput(t('msg_080', {"error": errText(error)}), 'error', logcatOutput);
        stopLogcat();
    }
}

// Follow the module's log from `since` without clearing the device's log. logcat -T is inclusive, so
// `seen` holds the lines already shown for that same instant. gen ties the loop to its session: a stop
// and quick restart must not leave two loops running.
async function readLogcat(gen, since, seen) {
    if (gen !== logcatGen) return;
    try {
        const logs = await execCommand(`logcat -d -v threadtime -s COPG-VD -T ${shq(since)}`);
        if (gen !== logcatGen) return;
        logs.split('\n').forEach((line) => {
            const at = line.match(/^(\d\d-\d\d \d\d:\d\d:\d\d\.\d+)\s+\d+\s+\d+\s+([A-Z])\s/);
            if (!at || seen.has(line)) return;   // logcat's own separators carry no timestamp
            if (at[1] !== since) { since = at[1]; seen = new Set(); }
            seen.add(line);
            appendToOutput(line.trim(), at[2] === 'E' || at[2] === 'F' ? 'error' : at[2] === 'W' ? 'warning' : 'info', logcatOutput);
        });
        logcatReveal();
        logcatTimer = setTimeout(() => readLogcat(gen, since, seen), 1000);
    } catch (error) {
        if (gen !== logcatGen) return;
        appendToOutput(t('msg_089', {"error": errText(error)}), 'error', logcatOutput);
        stopLogcat();
    }
}

function stopLogcat(e) {
    if (e) e.stopPropagation();
    if (!logcatRunning) return;
    logcatRunning = false;
    logcatGen++;
    clearTimeout(logcatTimer);
    appendToOutput(t('msg_090'), 'info', logcatOutput);
    document.getElementById('start-logcat').style.display = '';
    document.getElementById('stop-logcat').style.display = 'none';
    showSaveLogPopup();
}

async function showSaveLogPopup() {
    try {
        const filename = await generateLogFilename();
        document.getElementById('save-log-filename').textContent = filename;
        document.getElementById('save-log-popup').dataset.filename = filename;
        showPopup('save-log-popup');
    } catch (error) {
        appendToOutput(t('msg_060', {"error": error}), 'error');
        showPopup('save-log-popup');
    }
}

function themeIcon(mode) { return mode === 'light' ? '☀️' : mode === 'auto' ? '🌓' : '🌙'; }
function updateThemeIcon() {
    const el = document.getElementById('theme-icon');
    if (el && window.Shell) el.textContent = themeIcon(window.Shell.getTheme());
}
function toggleTheme() {
    if (!window.Shell) return;
    window.Shell.cycleTheme();
    updateThemeIcon();
}

function appendToOutput(content, type = 'info', target) {
    if (!target) { showToast(content, type); return; }
    const logEntry = document.createElement('div');

    let colorClass = 'log-info';
    let iconClass = 'icon-info';
    
    if (type === 'error') {
        colorClass = 'log-error';
        iconClass = 'icon-error';
    } else if (type === 'success') {
        colorClass = 'log-success';
        iconClass = 'icon-success';
    } else if (type === 'warning') {
        colorClass = 'log-warning';
        iconClass = 'icon-warning';
    } else {
        if (content.includes('[!]') || content.includes('❌')) {
            colorClass = 'log-error';
            iconClass = 'icon-error';
        } else if (content.includes('Deleted') || content.includes('Removed') || content.includes('Disabled')) {
            colorClass = 'log-red';
            iconClass = 'icon-error';
        } else if (content.includes('✅')) {
            colorClass = 'log-success';
            iconClass = 'icon-success';
        } else if (content.includes('📍') || content.includes('Deleting')) {
            colorClass = 'log-warning';
            iconClass = 'icon-warning';
        } else if (content.includes('Enabled')) {
            colorClass = 'log-green';
            iconClass = 'icon-success';
        } else if (content.includes('saved') || content.includes('added') || content.includes('cleared') || content.includes('shortcut created')) {
            colorClass = 'log-green';
            iconClass = 'icon-success';
        } else if (content.includes('canceled')) {
            colorClass = 'log-info';
            iconClass = 'icon-info';
        }
    }
    
    logEntry.className = colorClass;
    const icon = document.createElement('span');
    icon.className = `log-icon ${iconClass}`;
    logEntry.appendChild(icon);
    logEntry.appendChild(document.createTextNode(
        ` ${new Date().toLocaleTimeString()} - ${content.replace(/^\[.\]\s*/i, '')}`));
    target.appendChild(logEntry);
    const body = target.closest('.tool-output-body');
    if (body) body.scrollTop = body.scrollHeight;
}

function openToolOutput(bodyId, clear = true) {
    const output = document.getElementById(bodyId);
    if (!output) return null;
    if (clear) output.innerHTML = '';
    setToolPanel(output.closest('.tool-output'), true);
    return output;
}

// A result opens below its button, which can be past the end of a phone's screen: bring it into view. The
// returned function does it again once the result has grown, unless the user has scrolled in the meantime.
function revealOutput(output) {
    const panel = output && output.closest('.tool-output');
    if (!panel) return () => {};
    panel.scrollIntoView({ block: 'nearest' });
    let top = panel.getBoundingClientRect().top;
    return () => {
        if (Math.abs(panel.getBoundingClientRect().top - top) > 2) return;
        panel.scrollIntoView({ block: 'nearest' });
        top = panel.getBoundingClientRect().top;
    };
}

function setToolPanel(panel, open) {
    if (!panel) return;
    panel.classList.toggle('collapsed', !open);
    const title = panel.querySelector('.tool-output-title');
    if (title) title.setAttribute('aria-expanded', String(open));
}

function showToast(content, type = 'info') {
    let host = document.getElementById('toast-host');
    if (!host) {
        host = document.createElement('div');
        host.id = 'toast-host';
        document.body.appendChild(host);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = content.replace(/^\[.\]\s*/i, '');
    host.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 250);
    }, 3600);
}

async function loadVersion() {
    const versionElement = document.getElementById('version-text');
    try {
        const version = await execCommand("grep '^version=' /data/adb/modules/COPG-VD/module.prop | cut -d'=' -f2");
        versionElement.textContent = `${version.trim()}`;
    } catch (error) {
        appendToOutput(t('msg_073') + error, 'error');
    }
}

async function migrateDataDir() {
    try {
        await execCommand(`D=/data/adb/COPG-VD; mkdir -p "$D"; chmod 0700 "$D"; chcon u:object_r:system_file:s0 "$D" 2>/dev/null; [ -f /data/adb/COPG-VD.json ] && { [ -e "$D/COPG-VD.json" ] || mv -f /data/adb/COPG-VD.json "$D/COPG-VD.json"; rm -f /data/adb/COPG-VD.json; }; [ -f /data/adb/COPG-VD.json.bak ] && mv -f /data/adb/COPG-VD.json.bak "$D/COPG-VD.json.bak" 2>/dev/null; [ -f /data/adb/COPG-VD.update.state ] && mv -f /data/adb/COPG-VD.update.state "$D/update.state" 2>/dev/null; [ -f /data/adb/COPG-VD.update.log ] && mv -f /data/adb/COPG-VD.update.log "$D/update.log" 2>/dev/null; rm -f /data/adb/.COPG-VD.update.* 2>/dev/null`);
    } catch (e) {}
}

async function loadUpdateStatus() {
    try {
        const st = (await execCommand("cat /data/adb/COPG-VD/update.status 2>/dev/null || true")).trim();
        const su = document.getElementById('autoupdate-status');
        if (su) {
            if (/^no-network/.test(st)) { su.textContent = '⚠ ' + t('ui_autoupdate_failed') + ' (' + st.replace(/^no-network\s*/, '') + ')'; su.style.color = 'var(--warn)'; }
            else if (/^ok/.test(st)) { su.textContent = '✓ ' + t('ui_autoupdate_ok') + ' ' + st.replace(/^ok\s*/, ''); su.style.color = ''; }
            else { su.textContent = ''; }
        }
    } catch (error) {
        appendToOutput(t('msg_072') + error, 'error');
    }
}

// The boot updater and the fetch script rewrite this file too, so nothing here trusts a copy read earlier.
async function readConfigFile() {
    const F = shq(CONFIG_FILE);
    const out = await execCommand(`if [ -e ${F} ]; then cksum < ${F}; cat ${F}; else echo absent; echo '{}'; fi`);
    const eol = out.indexOf('\n');
    return { sum: out.slice(0, eol).trim(), config: parseConfig(out.slice(eol + 1)) };
}

async function loadConfig(quiet = false) {
    try {
        currentConfig = (await inConfigQueue(readConfigFile)).config;   // after the changes still being saved
        configState = 'ready';
        if (!quiet) appendToOutput(t('msg_054'), 'success');
    } catch (error) {
        appendToOutput(t('msg_070') + errText(error), 'error');
        currentConfig = {};
        configState = 'failed';
    }
}

// What to show in place of the profile while there is none to show.
function configStateText() {
    return configState === 'loading' ? t('ui_019') : t('msg_070').replace(/[\s:：]+$/, '');
}

function parseConfig(raw) {
    const cfg = JSON.parse(raw);
    if (!cfg || typeof cfg !== 'object' || Array.isArray(cfg)) throw new Error(t('msg_cfg_invalid'));
    return cfg;
}

// Repaint every view that mirrors the config, after it was replaced on disk (fetch, update, restore).
async function reloadConfigViews() {
    await loadConfig(true);
    loadScopeSettings();
    renderDeviceList(true);   // what the user is typing stays
    await loadUpdateStatus();
    checkRebootPending();
}

const DEVICE_FIELDS = [
    ['DEVICE', 'ui_fld_device'], ['BRAND', 'ui_fld_brand'], ['MODEL', 'ui_fld_model'],
    ['PRODUCT', 'ui_fld_product'], ['MANUFACTURER', 'ui_fld_manufacturer'],
    ['FINGERPRINT', 'ui_fld_fingerprint'], ['BOARD', 'ui_fld_board'],
    ['BOOTLOADER', 'ui_fld_bootloader'], ['HARDWARE', 'ui_fld_hardware'], ['ID', 'ui_fld_id'],
    ['DISPLAY', 'ui_fld_display'], ['HOST', 'ui_fld_host'], ['INCREMENTAL', 'ui_fld_incremental'],
    ['TIMESTAMP', 'ui_fld_timestamp'], ['SECURITY_PATCH', 'ui_fld_security_patch'],
    ['PREVIEW_SDK', 'ui_fld_preview_sdk'], ['SDK_FULL', 'ui_fld_sdk_full'],
    ['CODENAME', 'ui_fld_codename'], ['USER', 'ui_fld_user'],
    ['SDK_FINGERPRINT', 'ui_fld_sdk_fingerprint'], ['ANDROID_VERSION', 'ui_fld_android_version'],
    ['SDK_INT', 'ui_fld_sdk_int'], ['FIRST_API_LEVEL', 'ui_fld_first_api_level']
];

const DEVICE_CATEGORIES = [
    ['ui_cat_identity', ['DEVICE', 'BRAND', 'MODEL', 'PRODUCT', 'MANUFACTURER', 'FINGERPRINT']],
    ['ui_cat_hardware', ['BOARD', 'BOOTLOADER', 'HARDWARE']],
    ['ui_cat_build',    ['ID', 'DISPLAY', 'HOST', 'INCREMENTAL', 'TIMESTAMP', 'USER', 'SDK_FINGERPRINT']],
    ['ui_cat_version',  ['SECURITY_PATCH', 'PREVIEW_SDK', 'SDK_FULL', 'CODENAME', 'ANDROID_VERSION', 'SDK_INT', 'FIRST_API_LEVEL']],
];
const DEVICE_LOCKED = ['ANDROID_VERSION', 'SDK_INT', 'SDK_FULL', 'CODENAME', 'FIRST_API_LEVEL'];
const DEVICE_LABELS = Object.fromEntries(DEVICE_FIELDS);
const DEVICE_STATE_LABELS = { spoof: 'ui_st_spoof', skip: 'ui_st_skip', empty: 'ui_st_empty', 'null': 'ui_st_null', global: 'ui_st_global' };
const devStateNeedsValue = (s) => s === 'spoof' || s === 'global';

let deviceDirty = false;   // the form holds edits that are not saved yet
let drawnForm = {};        // the form as it was drawn from the config, before any edit

function readDeviceForm(deviceList) {
    const form = {};
    deviceList.querySelectorAll('.dev-field[data-key]').forEach((row) => {
        const checked = row.querySelector('input[type="radio"]:checked');
        form[row.dataset.key] = { state: checked ? checked.value : 'skip', value: row.querySelector('.dev-value').value };
    });
    return form;
}

// The fields the user has changed since the form was drawn. The others may be older than what is on disk.
function editedFields(form) {
    const same = (a, b) => a && b && a.state === b.state && (!devStateNeedsValue(a.state) || a.value.trim() === b.value.trim());
    return Object.fromEntries(Object.entries(form).filter(([key, field]) => !same(field, drawnForm[key])));
}

// keepEdits repaints (tab switch, language change) without losing what the user typed and did not save.
function renderDeviceList(keepEdits = false) {
    const deviceList = document.getElementById('device-list');
    if (!deviceList) return appendToOutput(t('msg_063'), 'error');
    const draft = (keepEdits && deviceDirty) ? editedFields(readDeviceForm(deviceList)) : {};
    if (!keepEdits) deviceDirty = false;
    drawnForm = {};
    const profile = currentConfig['COPG-VD'] || {};
    const delList = Array.isArray(currentConfig['COPG-VD-Delete']) ? currentConfig['COPG-VD-Delete'] : [];
    const globList = Array.isArray(currentConfig['global_fields']) ? currentConfig['global_fields'] : [];
    deviceList.innerHTML = '';
    if (configState !== 'ready') {   // a form drawn now would read as an empty profile, and saving it would erase the real one
        const note = document.createElement('p');
        note.className = 'toggle-hint';
        note.setAttribute('role', 'status');
        note.textContent = configStateText();
        deviceList.appendChild(note);
        return;
    }

    const stateOf = (key) => {
        if (globList.includes(key) && !DEVICE_LOCKED.includes(key)) return 'global';
        if (delList.includes(key) && !DEVICE_LOCKED.includes(key)) return 'null';
        if (profile[key] === '' && !DEVICE_LOCKED.includes(key)) return 'empty';
        if (profile[key] != null && profile[key] !== '') return 'spoof';
        return 'skip';
    };

    DEVICE_CATEGORIES.forEach(([catKey, keys]) => {
        const sec = document.createElement('div');
        sec.className = 'dev-category';
        const head = document.createElement('div');
        head.className = 'dev-cat-head';
        head.textContent = t(catKey);
        sec.appendChild(head);

        if (catKey === 'ui_cat_version') {
            const prow = document.createElement('div');
            prow.className = 'dev-field dev-policy';
            const phead = document.createElement('div');
            phead.className = 'dev-field-head';
            const plab = document.createElement('label');
            plab.className = 'dev-field-label';
            plab.id = 'dev-lbl-policy';
            plab.textContent = t('ui_version_policy');
            const pinfo = document.createElement('button');
            pinfo.type = 'button';
            pinfo.className = 'info-btn-item';
            pinfo.dataset.info = 'version_spoof';
            pinfo.setAttribute('aria-label', t('ui_info_btn'));
            pinfo.textContent = '?';
            phead.appendChild(plab);
            phead.appendChild(pinfo);
            const psel = document.createElement('select');
            psel.id = 'select-spoof-version';
            psel.className = 'version-select';
            psel.setAttribute('data-cs', '');
            [['never', 'ui_022'], ['rom', 'ui_039'], ['force', 'ui_016']].forEach(([v, k]) => {
                const o = document.createElement('option');
                o.value = v; o.textContent = t(k);
                psel.appendChild(o);
            });
            psel.addEventListener('change', (e) => chooseVersionPolicy(e.target.value));
            const phint = document.createElement('small');
            phint.id = 'version-rom-hint';
            phint.className = 'toggle-hint';
            prow.appendChild(phead);
            prow.appendChild(psel);
            prow.appendChild(phint);
            sec.appendChild(prow);
            nameControl(psel, plab);
            csEnhance(psel);
        }

        keys.forEach((key) => {
            drawnForm[key] = { state: stateOf(key), value: profile[key] != null ? String(profile[key]) : '' };
            const { state: st, value } = draft[key] || drawnForm[key];
            const allowed = DEVICE_LOCKED.includes(key) ? ['spoof', 'skip'] : ['spoof', 'skip', 'empty', 'null', 'global'];
            const row = document.createElement('div');
            row.className = 'dev-field';
            row.dataset.key = key;
            row.dataset.state = st;

            const head = document.createElement('div');
            head.className = 'dev-field-head';
            const lab = document.createElement('label');
            lab.className = 'dev-field-label';
            lab.id = 'dev-lbl-' + key;
            lab.textContent = t(DEVICE_LABELS[key]);
            const info = document.createElement('button');
            info.type = 'button';
            info.className = 'info-btn-item';
            info.dataset.info = 'states';
            info.setAttribute('aria-label', t('ui_info_btn'));
            info.textContent = '?';
            head.appendChild(lab);
            head.appendChild(info);

            const inp = document.createElement('input');
            inp.type = 'text';
            inp.className = 'dev-value';
            inp.dataset.key = key;
            inp.value = value;
            inp.setAttribute('aria-labelledby', lab.id);
            inp.addEventListener('input', () => { deviceDirty = true; });
            inp.style.display = devStateNeedsValue(st) ? '' : 'none';

            const states = document.createElement('div');
            states.className = 'dev-states';
            states.setAttribute('role', 'radiogroup');
            states.setAttribute('aria-labelledby', lab.id);
            allowed.forEach((s) => {
                const opt = document.createElement('label');
                opt.className = 'dev-st';
                opt.dataset.value = s;
                const r = document.createElement('input');
                r.type = 'radio';
                r.name = 'st_' + key;
                r.value = s;
                if (s === st) { r.checked = true; opt.classList.add('on'); }
                const span = document.createElement('span');
                span.textContent = t(DEVICE_STATE_LABELS[s]);
                opt.appendChild(r);
                opt.appendChild(span);
                r.addEventListener('change', () => {
                    deviceDirty = true;
                    states.querySelectorAll('.dev-st').forEach((e) => e.classList.remove('on'));
                    opt.classList.add('on');
                    row.dataset.state = s;
                    inp.style.display = devStateNeedsValue(s) ? '' : 'none';
                    row.classList.toggle('is-active', s !== 'skip');
                });
                states.appendChild(opt);
            });
            row.classList.toggle('is-active', st !== 'skip');

            row.appendChild(head);
            if (DEVICE_LOCKED.includes(key)) {
                const sub = document.createElement('div');
                sub.className = 'dev-field-sub';
                sub.textContent = t('ui_fldsub_' + key.toLowerCase());
                row.appendChild(sub);
            }
            row.appendChild(states);
            row.appendChild(inp);
            sec.appendChild(row);
        });
        deviceList.appendChild(sec);
    });
    loadVersionPolicy();
}

async function saveDeviceInline() {
    const deviceList = document.getElementById('device-list');
    const form = readDeviceForm(deviceList);
    if (!Object.keys(form).length) { appendToOutput(configStateText(), 'warning'); return; }
    const edited = editedFields(form);
    if (!Object.keys(edited).length) { appendToOutput(t('msg_no_changes'), 'info'); return; }   // nothing to write, no reason to restart Google
    const inForm = (key) => key in edited;
    try {
        await updateConfig((cfg) => {
            const profile = cfg['COPG-VD'] = cfg['COPG-VD'] || {};
            const listOf = (name) => (Array.isArray(cfg[name]) ? cfg[name] : []).filter((k) => !inForm(k));
            const deleted = listOf('COPG-VD-Delete');
            const globals = listOf('global_fields');
            for (const [key, field] of Object.entries(edited)) {
                const value = field.value.trim();
                delete profile[key];
                if (field.state === 'null') deleted.push(key);
                else if (field.state === 'empty') profile[key] = '';
                else if (devStateNeedsValue(field.state) && value) {
                    profile[key] = value;
                    if (field.state === 'global') globals.push(key);
                }
            }
            if (deleted.length) cfg['COPG-VD-Delete'] = deleted; else delete cfg['COPG-VD-Delete'];
            if (globals.length) cfg['global_fields'] = globals; else delete cfg['global_fields'];
        });
    } catch (error) {
        return;   // already reported; the form keeps the edits
    }
    // repaint from what was saved, unless the user kept typing meanwhile
    if (JSON.stringify(readDeviceForm(deviceList)) === JSON.stringify(form)) renderDeviceList();
    else for (const key of Object.keys(edited)) drawnForm[key] = form[key];   // what was saved is what the next save compares against
    fillIdentityPlate();
    appendToOutput(t('msg_056', {"deviceName": currentConfig['COPG-VD'].DEVICE || 'COPG-VD'}), 'success');
}

function closePopup(popupId, after) {
    const popup = document.getElementById(popupId);
    if (!popup || popup._exit || getComputedStyle(popup).display === 'none') return;
    const content = popup.querySelector('.popup-content');
    popup._exit = (e) => {
        if (e.target !== content) return;   // animationend bubbles up from children
        content.removeEventListener('animationend', popup._exit);
        clearTimeout(popup._exitTimer);
        popup._exit = null;
        popup.style.display = 'none';
        content.classList.remove('popup-exit');
        if (after) after();
    };
    content.addEventListener('animationend', popup._exit);
    popup._exitTimer = setTimeout(() => { if (popup._exit) popup._exit({ target: content }); }, 500);   // if the animation never runs
    content.classList.add('popup-exit');
    popupClosed(popup);
}

// Everything that writes the config file runs one at a time, in call order.
let configQueue = Promise.resolve();
let configPending = 0;
function inConfigQueue(job) {
    configPending++;
    const run = configQueue.then(job).finally(() => { configPending--; });
    configQueue = run.catch(() => {});
    return run;
}

// The control the user has just used, known only while its own event is being handled.
let usedControl = null;
for (const type of ['click', 'change']) {
    document.addEventListener(type, (e) => {
        const el = e.target;
        if (!el || !el.matches || !el.matches('input[type="checkbox"], select')) return;
        usedControl = el;
        setTimeout(() => { if (usedControl === el) usedControl = null; }, 0);
    }, true);
}

// A change waits in the queue while an update or another save runs. Show that on its control if it takes a
// moment. Returns the function that ends it.
function markSaving(control) {
    const el = control && (control._csTrig || control.closest('.switch'));
    if (!el) return () => {};
    const token = el._saving = {};   // a newer change on the same control takes the mark over
    const show = (on) => { el.classList.toggle('saving', on); if (on) control.setAttribute('aria-busy', 'true'); else control.removeAttribute('aria-busy'); };
    const timer = setTimeout(() => { if (el._saving === token) show(true); }, 300);
    return () => { clearTimeout(timer); if (el._saving === token) show(false); };
}

const CONFIG_PERMS = 'chmod 644 "$T" && { chcon u:object_r:system_file:s0 "$T" 2>/dev/null || true; } && ';

// Apply one change on top of what is on disk now. The write goes through only if the file is still the one
// that was read (another process may replace it in between), otherwise it is read and applied again. A file
// that cannot be read or parsed is never overwritten.
async function updateConfig(mutate, restartStack = true) {
    const wasReady = configState === 'ready';
    const saved = markSaving(usedControl);
    try {
        await inConfigQueue(async () => {
            for (let attempt = 1; ; attempt++) {
                let disk;
                try { disk = await readConfigFile(); }
                catch (e) { throw new Error(t('msg_cfg_unreadable')); }
                mutate(disk.config);
                const unchanged = `{ [ "$(if [ -e "$F" ]; then cksum < "$F"; else echo absent; fi)" = ${shq(disk.sum)} ] || { echo "status: busy"; false; }; } && `;
                try {
                    await writeFile(CONFIG_FILE, JSON.stringify(disk.config, null, 2), CONFIG_PERMS + unchanged);
                    currentConfig = disk.config;
                    configState = 'ready';
                    return;
                } catch (e) { if (attempt === 3) throw e === 'busy' ? new Error(t('msg_cfg_busy')) : e; }
            }
        });
    } catch (error) {
        appendToOutput(t('msg_076', {"error": errText(error)}), 'error');
        throw error;
    } finally {
        saved();
    }
    if (!configPending) loadScopeSettings();   // a repaint may have shown the state before this change
    if (!wasReady) renderDeviceList();
    // Re-attestation is only needed when the spoofed identity changed; a pure UI/behaviour
    // pref (language, verbose logs, JSON auto-update) must not kill the Play stack.
    appendToOutput(t('msg_055'), 'info');
    // From here on the change is on disk: a failed restart is reported, but it is not a failed save.
    if (restartStack) { try { await restartGoogleStack(); } catch (e) { appendToOutput(t('msg_reboot_fail', {"error": errText(e)}), 'error'); } }
}

function writeSetting(key, value, restartStack = true) {
    return updateConfig((cfg) => { (cfg['COPG-VD-Settings'] = cfg['COPG-VD-Settings'] || {})[key] = value; }, restartStack);
}

const RP_GROUPS = ['identity', 'version', 'boot_state', 'selinux_bootmode', 'adb_usb', 'anti_emulator', 'cleanup'];
const scopeNeedsApps = (m) => m === 'whitelist' || m === 'blacklist';
// The mode in effect: anything the library does not know counts as the default.
function scopeMode() {
    const mode = currentConfig['scope_mode'];
    return ['global', 'whitelist', 'blacklist', 'playstore'].includes(mode) ? mode : 'playstore';
}

function loadScopeSettings() {
    try {
        const mode = scopeMode();
        const sel = document.getElementById('select-scope-mode');
        if (sel) sel.value = mode;
        const appsGrp = document.getElementById('scope-apps-group');
        if (appsGrp) appsGrp.style.display = scopeNeedsApps(mode) ? '' : 'none';
        const jni = document.getElementById('toggle-motor-jni');
        if (jni) jni.checked = currentConfig['motor_jni'] !== false;
        const pm = document.getElementById('select-prop-method');
        if (pm) pm.value = (currentConfig['motor_prop_hook'] !== false && currentConfig['prop_method'] === 'mmap') ? 'mmap' : 'off';
        const dlvl = document.getElementById('select-drm-level');
        if (dlvl) dlvl.value = (currentConfig['motor_drm'] === true)
            ? (((currentConfig['COPG-VD'] || {})['DRM_SECURITY_LEVEL'] === 'L3') ? 'L3' : 'L1')
            : 'off';
        const drmGrp = document.getElementById('drm-apps-group');
        if (drmGrp) drmGrp.style.display = (currentConfig['motor_drm'] === true) ? '' : 'none';
        const grupos = (currentConfig['resetprop'] && currentConfig['resetprop'].grupos) || {};
        RP_GROUPS.forEach((g) => {
            const el = document.getElementById('grp-' + g);
            if (el) el.checked = grupos[g] !== false;
        });
        const settings = currentConfig['COPG-VD-Settings'] || {};
        ['resetprop', 'autoupdate'].forEach((k) => {
            const el = document.getElementById('toggle-' + k);
            if (el) el.checked = String(settings[k]) !== 'false';
        });
        const vb = document.getElementById('toggle-verbose');
        if (vb) vb.checked = currentConfig['verbose_logs'] === true;
        const ready = configState === 'ready';   // defaults painted over an unread config are not its state
        ['select-scope-mode', 'toggle-motor-jni', 'select-prop-method', 'select-drm-level', 'toggle-resetprop', 'toggle-autoupdate', 'toggle-verbose',
            ...RP_GROUPS.map((g) => 'grp-' + g)].forEach((id) => { const el = document.getElementById(id); if (el) el.disabled = !ready; });
        ['select-scope-mode', 'select-prop-method', 'select-drm-level'].forEach((id) => csEnhance(document.getElementById(id)));
        fillIdentityPlate();
    } catch (e) {}
}

function setVerbose(enabled) {
    return updateConfig((cfg) => { cfg['verbose_logs'] = enabled; }, false);   // logging pref, no spoof change
}

// What a config means to the spoofed apps: everything but the interface's own preferences, in a fixed order.
function spoofedPart(config) {
    const sorted = (v) => (v && typeof v === 'object' && !Array.isArray(v))
        ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorted(v[k])])) : v;
    const { verbose_logs, 'COPG-VD-Settings': settings, ...rest } = config;
    const { lang, autoupdate, ...applied } = settings || {};
    return JSON.stringify(sorted({ ...rest, settings: applied }));
}

// The boot script keeps a copy of the config it applied, so a change is pending while the two differ.
async function checkRebootPending() {
    const el = document.getElementById('reboot-pending');
    if (!el) return;
    let pending = false;
    try {
        const applied = parseConfig(await execCommand('cat /data/adb/modules/COPG-VD/COPG-VD.json'));
        pending = configState === 'ready' && spoofedPart(applied) !== spoofedPart(currentConfig);
    } catch (e) {}   // no copy yet: nothing to compare with
    el.style.display = pending ? '' : 'none';
}

async function rebootDevice() {
    try {
        await execCommand('(sync; sleep 1; svc power reboot || setprop sys.powerctl reboot || reboot) >/dev/null 2>&1 &');
        appendToOutput(t('msg_reboot'), 'info');
    } catch (e) {
        appendToOutput(t('msg_reboot_fail', {"error": e}), 'error');
    }
}

async function restartPlayServices() {
    try {
        await restartGoogleStack();
        appendToOutput(t('msg_restart_gms'), 'info');
    } catch (e) {
        appendToOutput(t('msg_reboot_fail', {"error": e}), 'error');
    }
}

let fetchIndex = null;
const FETCH_SCRIPT = '/data/adb/modules/COPG-VD/fingerprint-update.sh';

function localizeFetchError(e) {
    const raw = String(e == null ? '' : e).trim();
    const code = raw.split(/\s+/)[0];
    const map = {
        'download-failed': 'msg_fe_download', 'no-downloader': 'msg_fe_nodl',
        'bad-prop': 'msg_fe_badprop', 'bad-index': 'msg_fe_badindex',
        'sig-failed': 'msg_fe_sig',
        'bad-path': 'msg_fe_badpath', 'map-failed': 'msg_fe_mapfail',
        'no-config': 'msg_fe_nocfg', 'write-failed': 'msg_fe_writefail',
        'no-arg': 'msg_fe_noarg'
    };
    const key = map[code];
    if (!key) return raw;
    const detail = raw.slice(code.length).trim();
    return detail ? (t(key) + ' [' + detail + ']') : t(key);
}
const FETCH_CHANNEL_ORDER = ['canary', 'beta', 'release'];

function fetchStatus(msg, type) {
    const el = document.getElementById('fetch-status');
    if (!el) return;
    const d = document.createElement('div');
    d.className = type === 'error' ? 'log-error' : (type === 'success' ? 'log-success' : 'log-info');
    d.textContent = msg;
    el.appendChild(d);
    el.scrollTop = el.scrollHeight;
}

function currentChannelFor(dev) {
    if (!fetchIndex || !fetchIndex.devices[dev]) return null;
    const p = currentConfig['COPG-VD'] || {};
    const chans = fetchIndex.devices[dev].channels || {};
    const inc = p.INCREMENTAL, id = p.ID || p.DISPLAY;
    for (const c in chans) {
        if (inc && String(chans[c].incremental) === String(inc)) return c;
    }
    for (const c in chans) {
        if (id && chans[c].build && String(chans[c].build) === String(id)) return c;
    }
    return null;
}

function populateFetchChannels(dev) {
    const sel = document.getElementById('fetch-channel');
    if (!sel || !fetchIndex || !fetchIndex.devices[dev]) return;
    sel.innerHTML = '';
    const ch = fetchIndex.devices[dev].channels || {};
    Object.keys(ch).sort((a, b) => {
        const ia = FETCH_CHANNEL_ORDER.indexOf(a), ib = FETCH_CHANNEL_ORDER.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    }).forEach((c) => {
        const o = document.createElement('option');
        o.value = c;
        o.textContent = c.charAt(0).toUpperCase() + c.slice(1);
        sel.appendChild(o);
    });
    csSync(sel);
}

// cs-dropdown is in the shared cs-dropdown.js (loaded before this file).

function populateFetchBuilds(dev, chan) {
    const sel = document.getElementById('fetch-build');
    if (!sel || !fetchIndex) return;
    sel.innerHTML = '';
    const cm = (((fetchIndex.devices || {})[dev] || {}).channels || {})[chan] || {};
    let builds = Array.isArray(cm.builds) && cm.builds.length ? cm.builds : null;
    if (!builds && cm.latest) {
        // older feed without builds[]: offer the single latest build so the dropdown still works
        builds = [{ prop: cm.latest, incremental: cm.incremental, security_patch: cm.security_patch, android: cm.android }];
    }
    (builds || []).forEach((b, i) => {
        if (!b || !b.prop) return;
        const o = document.createElement('option');
        o.value = b.prop;
        let label = chan;
        if (b.incremental) label += ' ' + b.incremental;
        if (b.security_patch) label += ' · patch ' + b.security_patch;
        if (b.android) label += ' · Android ' + b.android;
        o.textContent = (i === 0 ? '★ ' : '') + label;
        sel.appendChild(o);
    });
    csSync(sel);
}

let fetchSeq = 0;   // reopening the popup supersedes a load still in flight

async function openFetchPopup() {
    const seq = ++fetchSeq;
    const devSel = document.getElementById('fetch-device');
    const chSel = document.getElementById('fetch-channel');
    const st = document.getElementById('fetch-status');
    if (st) st.innerHTML = '';
    fetchIndex = null;
    [devSel, chSel, document.getElementById('fetch-build')].forEach((s) => { if (s) { s.innerHTML = ''; csSync(s); } });
    const apBtn = document.getElementById('fetch-apply');
    const rsBtn = document.getElementById('fetch-restart');
    if (apBtn) apBtn.style.display = '';
    if (rsBtn) rsBtn.style.display = 'none';
    showPopup('fetch-popup');
    fetchStatus(t('msg_fetch_loading'), 'info');
    let out;
    try {
        out = await execJob(`sh ${FETCH_SCRIPT} fetch-index`, 0);
        if (seq !== fetchSeq) return;
    } catch (e) {
        if (seq !== fetchSeq) return;
        fetchStatus(t('msg_fetch_fail', {"error": localizeFetchError(e)}), 'error');
        return;
    }
    let data;
    try { data = JSON.parse(out); } catch (e) { data = null; }
    if (!data || !data.devices) {
        const hint = (out || '').trim().replace(/^status:\s*/, '').slice(0, 120);
        fetchStatus(t('msg_fetch_noindex') + (hint ? ' (' + hint + ')' : ''), 'error');
        return;
    }
    fetchIndex = data;
    const devs = Object.keys(data.devices).sort();
    devs.forEach((d) => {
        const o = document.createElement('option');
        o.value = d;
        o.textContent = data.devices[d].model ? data.devices[d].model + ' (' + d + ')' : d;
        devSel.appendChild(o);
    });
    const curDev = (currentConfig['COPG-VD'] || {}).DEVICE || '';
    const preDev = data.devices[curDev] ? curDev : devs[0];
    devSel.value = preDev;
    populateFetchChannels(preDev);
    const preChan = currentChannelFor(preDev);
    if (preChan) chSel.value = preChan;
    populateFetchBuilds(preDev, chSel.value);
    [devSel, chSel, document.getElementById('fetch-build')].forEach((s) => { csEnhance(s); csSync(s); });
    if (st) st.innerHTML = '';
}

async function doFetchApply() {
    if (!fetchIndex) return;
    const dev = document.getElementById('fetch-device').value;
    const chan = document.getElementById('fetch-channel').value;
    if (!dev || !chan) return;
    const meta = ((fetchIndex.devices[dev] || {}).channels || {})[chan] || {};
    const buildSel = document.getElementById('fetch-build');
    const rel = (buildSel && buildSel.value) || meta.latest;
    if (!rel) { fetchStatus(t('msg_fetch_fail', {"error": 'no path'}), 'error'); return; }
    const btn = document.getElementById('fetch-apply');
    if (btn && btn.classList.contains('loading')) return;
    if (btn) btn.classList.add('loading');
    fetchStatus(t('msg_fetch_applying') + ' ' + rel, 'info');
    let out;
    try {
        out = await inConfigQueue(() => execJob(`sh ${FETCH_SCRIPT} fetch ${shq(rel)}`, 0));
    } catch (e) {
        if (btn) btn.classList.remove('loading');
        fetchStatus(t('msg_fetch_fail', {"error": localizeFetchError(e)}), 'error');
        await reloadConfigViews();   // the command may have written before it was lost
        return;
    }
    if (btn) btn.classList.remove('loading');
    const status = (out.split('\n').map((l) => l.trim()).find((l) => l.startsWith('status:')) || '')
        .replace('status:', '').trim();
    if (status === 'fetched') {
        await reloadConfigViews();
        fetchStatus(t('msg_fetch_ok'), 'success');
        appendToOutput(t('msg_fetch_ok'), 'success');
        const ap = document.getElementById('fetch-apply');
        const rs = document.getElementById('fetch-restart');
        if (ap) ap.style.display = 'none';
        if (rs) rs.style.display = '';
    } else {
        fetchStatus(t('msg_fetch_fail', {"error": status || (out || '').trim().slice(0, 120)}), 'error');
    }
}

function fillIdentityPlate() {
    const p = currentConfig['COPG-VD'] || {};
    const modelEl = document.getElementById('identity-model');
    const fpEl = document.getElementById('identity-fp');
    const scopeEl = document.getElementById('identity-scope');
    const name = p.MODEL || p.DEVICE || p.PRODUCT || '';
    if (modelEl) {
        if (name) {
            modelEl.textContent = name;
            modelEl.classList.remove('empty');
            modelEl.removeAttribute('data-i18n');
        } else {
            modelEl.textContent = configState === 'ready' ? t('ui_profile_none') : configStateText();
            modelEl.classList.add('empty');
            modelEl.removeAttribute('data-i18n');   // repainted from here on a language change
        }
    }
    if (fpEl) fpEl.textContent = p.FINGERPRINT || '';
    if (scopeEl) {
        const mode = scopeMode();
        scopeEl.textContent = configState === 'ready' ? t('ui_scope_' + mode) : '';
        scopeEl.classList.toggle('neutral', mode === 'global');
    }
}

async function setScopeMode(mode) {
    await updateConfig((cfg) => { cfg['scope_mode'] = mode; });
    loadScopeSettings();
}
function setMotor(key, value) { return updateConfig((cfg) => { cfg[key] = value; }); }
function setPropHook(value) {
    return updateConfig((cfg) => {
        cfg['motor_prop_hook'] = (value !== 'off');
        cfg['prop_method'] = value;
    });
}
async function setDrm(value) {
    await updateConfig((cfg) => {
        cfg['motor_drm'] = (value !== 'off');
        const profile = cfg['COPG-VD'] = cfg['COPG-VD'] || {};
        if (value !== 'off') profile['DRM_SECURITY_LEVEL'] = value;
        else delete profile['DRM_SECURITY_LEVEL'];   // keep the JSON coherent with DRM off, no stale level
    });
    loadScopeSettings();
}
// What a policy would do with the profile on disk, as { choice, why, rom, asked, result, tripped }.
async function previewVersion(policy = '') {
    const out = await execCommand(`sh ${VERSION_SCRIPT} preview ${policy}`);
    return Object.fromEntries(out.split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));
}

function describeVersion(p) {
    const [android, sdk] = (p.result || '').split(' ');
    return { ok: t('ver_ok', {"android": android, "sdk": sdk}), kept: t('ver_ok', {"android": android, "sdk": sdk}), above: t('ver_above'), mismatch: t('ver_mismatch') }[p.why]
        || (p.why === 'off' ? '' : t('ver_none'));
}

// Force asks first. Until the answer the selector keeps showing what is in effect, however the question is closed.
let versionChoice = 'never';   // the choice the phone last reported
let versionSeq = 0;             // only the latest read may paint the selector

function showVersionChoice() {
    const select = document.getElementById('select-spoof-version');
    if (!select) return;
    select.value = versionChoice;
    select.classList.toggle('danger', versionChoice === 'force');
    if (typeof csSync === 'function') csSync(select);
}

async function chooseVersionPolicy(value) {
    if (value !== 'force') { await setVersionPolicy(value); return; }
    await loadVersionPolicy();
    try { document.getElementById('version-popup-result').textContent = describeVersion(await previewVersion('force')); }
    catch (error) { appendToOutput(t('msg_074', {"error": errText(error)}), 'error'); showVersionChoice(); return; }
    showPopup('version-popup');
}

async function setVersionPolicy(value) {
    let written = false;
    try {
        await writeSetting('spoof_version', value, false);   // decided at boot: nothing to restart now
        written = true;
        await execCommand(`sh ${VERSION_SCRIPT} choose ${value}`);
        const p = await previewVersion();
        appendToOutput(value === 'never' ? t('msg_047') : describeVersion(p), value === 'never' ? 'success' : 'warning');
    } catch (error) {
        if (written) {   // a failed save has reported itself
            appendToOutput(t('msg_067', {"error": errText(error)}), 'error');
            if (value === 'force') await writeSetting('spoof_version', versionChoice === 'force' ? 'never' : versionChoice, false).catch(() => {});
        }
    }
    await loadVersionPolicy();
    checkRebootPending();
}
function setGroup(name, value) {
    return updateConfig((cfg) => {
        const rp = cfg['resetprop'] = cfg['resetprop'] || { enabled: true };
        (rp.grupos = rp.grupos || {})[name] = value;
    });
}

// Every real target the scope engine can match by process (nice_name): installed packages PLUS the
// actual process names, including the hidden sub-processes like com.google.android.gms.unstable
// (DroidGuard) or an app's ":remote"/":rcs" child. No special presets or modes - if it exists on the
// device, it is listed and selectable, so whitelist/blacklist can target exactly what Google Play can.
//
// Primary source is the bundled framework helper (etc/copgvd_scope.dex, run as root via app_process): it
// reads every component's static android:process straight from PackageManager, so a hidden process is
// listed even when it is NOT running - which dumpsys cannot do - and it carries the real app label. The
// pure-shell enumeration is the fallback AND a union, to also catch runtime-only process names, used
// when the dex is absent or the manager's exec environment cannot start app_process.
// Shared prefix for every dex call: locate the helper and, only if a manager stripped the exec
// environment (ksu.exec normally inherits it from init, like VDBackup), recover the complete set
// app_process needs from system_server in one shot.
const DEX_ENV_PREFIX =
    'D=/data/adb/modules/COPG-VD/etc/copgvd_scope.dex; [ -f "$D" ] || exit 0; ' +
    'if [ -z "$BOOTCLASSPATH" ]; then S=$(pgrep system_server 2>/dev/null | head -1); ' +
    'export $(cat /proc/$S/environ 2>/dev/null | tr "\\0" "\\n" | grep -E "^(BOOTCLASSPATH|DEX2OATBOOTCLASSPATH|SYSTEMSERVERCLASSPATH|ANDROID_ART_ROOT|ANDROID_I18N_ROOT|ANDROID_TZDATA_ROOT|ANDROID_DATA|ANDROID_ROOT)="); fi; ';
const DEX_RUN = 'LD_LIBRARY_PATH= app_process -Djava.class.path="$D" /system/bin com.vd171.copgvd.Scope ';
const SCOPE_DEX_CMD = DEX_ENV_PREFIX + DEX_RUN + 'list-scope 2>/dev/null';
function scopeIconsCmd(pkgs) {
    return DEX_ENV_PREFIX + DEX_RUN + 'icons 0 ' + pkgs.map(shq).join(' ') + ' 2>/dev/null';
}

// Scope-picker icon cache (localStorage), keyed by package + versionCode so it self-invalidates on update.
function scopeIconKey(pkg, vc) { return 'copgvd_ic:' + pkg + ':' + (vc || '0'); }
function scopeIconCached(pkg, vc) { try { return localStorage.getItem(scopeIconKey(pkg, vc)); } catch (e) { return null; } }
function scopeIconCache(pkg, vc, b64) {
    try {
        const prefix = 'copgvd_ic:' + pkg + ':', key = prefix + (vc || '0');
        for (let i = localStorage.length - 1; i >= 0; i--) {
            const k = localStorage.key(i);
            if (k && k.indexOf(prefix) === 0 && k !== key) localStorage.removeItem(k);
        }
        localStorage.setItem(key, b64);
    } catch (e) {}
}

const SCOPE_ENUM_CMD =
    "{ pm list packages 2>/dev/null | sed 's/^package://'; " +
    "dumpsys activity processes 2>/dev/null | grep -oE 'ProcessRecord\\{[^ ]+ [0-9]+:[^/ ]+' | sed -E 's/.* [0-9]+://'; " +
    "ps -A -o NAME 2>/dev/null; } | grep -E '^[a-zA-Z][a-zA-Z0-9_]*\\.[a-zA-Z0-9_.:]+$' | sort -u";

// Returns [{name, label, pkg, vc}] for every selectable target: the dex (rich labels + static hidden
// processes) unioned with the shell enumeration (runtime-only names). pkg/vc point at the installed
// package whose icon represents the row (a package itself, or the owner of a hidden process); null for
// a bare process with no owning package. label === name for a bare process.
async function enumerateScopeTargets() {
    const map = new Map();
    const add = (name, label, pkg, vc) => {
        if (!name) return;
        const prev = map.get(name);
        if (!prev) { map.set(name, { name, label: label || name, pkg: pkg || null, vc: (vc != null ? vc : null) }); return; }
        if (prev.label === prev.name && label && label !== name) prev.label = label;
        if (!prev.pkg && pkg) { prev.pkg = pkg; prev.vc = (vc != null ? vc : null); }
    };
    try {
        const raw = (await execJob(SCOPE_DEX_CMD)).trim();
        if (raw && raw.charAt(0) === '{') {
            const d = JSON.parse(raw);
            if (d && d.ok) {
                const pkgs = d.packages || [];
                pkgs.forEach((p) => add(p.p, p.l, p.p, p.v));
                // the dex already names the package that declared each hidden process (authoritative,
                // covers the global-named ones a prefix guess would miss); use its icon. Tolerate the
                // old flat-string shape too.
                const pkgVc = new Map(pkgs.map((p) => [p.p, p.v]));
                (d.processes || []).forEach((proc) => {
                    const n = (typeof proc === 'string') ? proc : proc.n;
                    const owner = (typeof proc === 'string') ? null : (proc.p || null);
                    add(n, n, owner, owner != null ? pkgVc.get(owner) : null);
                });
            }
        }
    } catch (e) {}
    try {
        const out = await execJob(SCOPE_ENUM_CMD);
        out.split('\n').map((s) => s.trim()).filter(Boolean).forEach((n) => add(n, n));
    } catch (e) {}
    // A phone always has apps: nothing at all means both listings failed, and showing only the saved ones would hide it.
    if (!map.size) throw new Error(t('msg_apps_unreadable'));
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

let appPickerOpen = false;   // the target enumeration takes a while: a second tap must not stack a second picker

async function openAppPicker(key, title, button) {
    if (appPickerOpen) return;
    appPickerOpen = true;
    const busy = (on) => { if (button && button.classList) button.classList.toggle('loading', on); };
    busy(true);
    try {
        await buildAppPicker(key, title, await enumerateScopeTargets());
    } catch (error) {
        appPickerOpen = false;
        appendToOutput(errText(error), 'error');
    } finally {
        busy(false);
    }
}

function buildAppPicker(key, title, items) {
    const current = Array.isArray(currentConfig[key]) ? currentConfig[key] : [];
    const names = new Set(items.map((i) => i.name));
    current.forEach((p) => { if (!names.has(p)) { items.unshift({ name: p, label: p }); names.add(p); } });
    const sel = new Set(current);

    const overlay = document.createElement('div');
    overlay.className = 'popup scope-apps-popup';
    overlay.id = 'scope-apps-popup';
    overlay.style.display = 'flex';
    overlay.innerHTML =
        '<div class="popup-content" role="dialog" aria-modal="true" aria-labelledby="scope-apps-title">' +
          '<div class="modal-header"><h3 id="scope-apps-title"></h3></div>' +
          '<div class="scope-app-search"><input type="text" class="scope-app-filter"></div>' +
          '<div class="scope-app-count"></div>' +
          '<div class="popup-body scope-app-list"></div>' +
          '<div class="popup-footer">' +
            '<button class="action-btn scope-apps-save"></button>' +
            '<button class="cancel-btn scope-apps-cancel"></button>' +
          '</div>' +
        '</div>';
    overlay.querySelector('h3').textContent = title;
    overlay.querySelector('.scope-apps-save').textContent = t('ui_029');
    overlay.querySelector('.scope-apps-cancel').textContent = t('ui_006');
    const filter = overlay.querySelector('.scope-app-filter');
    filter.placeholder = t('ui_scope_search') || 'Search apps and processes';
    const list = overlay.querySelector('.scope-app-list');
    const count = overlay.querySelector('.scope-app-count');

    // Lazy app icons (mirrors VDBackup): a row shows a letter placeholder, the real icon loads when it
    // scrolls into view, batched one app_process per 40, cached in localStorage. Rows that are bare
    // processes (no owning package) keep the letter.
    let iconQ = [], iconTimer = null;
    const setIcon = (elm, b64) => {
        if (!/^[A-Za-z0-9+/=]+$/.test(b64)) return;
        elm.style.backgroundImage = 'url(data:image/png;base64,' + b64 + ')';
        elm.style.backgroundSize = 'cover';
        elm.textContent = '';
    };
    const flushIcons = async () => {
        if (iconTimer) { clearTimeout(iconTimer); iconTimer = null; }
        if (!iconQ.length) return;
        const batch = iconQ.splice(0, 40);
        const uniq = [...new Set(batch.map((e) => e.pkg))];
        try {
            const raw = (await execJob(scopeIconsCmd(uniq))).trim();
            const r = (raw && raw.charAt(0) === '{') ? JSON.parse(raw) : null;
            const m = (r && r.icons) ? r.icons : {};
            batch.forEach((e) => { const b64 = m[e.pkg]; if (b64) { scopeIconCache(e.pkg, e.vc, b64); setIcon(e.elm, b64); } });
        } catch (e) {}
        if (iconQ.length) iconTimer = setTimeout(flushIcons, 0);
    };
    const loadIcon = (elm) => {
        const pkg = elm.dataset.pkg; if (!pkg) return;
        const vc = elm.dataset.vc || '0';
        const cached = scopeIconCached(pkg, vc);
        if (cached) { setIcon(elm, cached); return; }
        iconQ.push({ elm, pkg, vc });
        if (iconQ.length >= 40) flushIcons();
        else if (!iconTimer) iconTimer = setTimeout(flushIcons, 120);
    };
    const iconObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries, obs) => {
        entries.forEach((e) => { if (e.isIntersecting) { obs.unobserve(e.target); loadIcon(e.target); } });
    }, { root: list, rootMargin: '200px' }) : null;

    const updateCount = () => {
        const chosen = list.querySelectorAll('input[data-pkg]:checked').length;
        const tpl = t('ui_scope_count') || '%t items · %s selected';
        count.textContent = tpl.replace('%t', items.length).replace('%s', chosen);
    };
    items.forEach((it) => {
        const row = document.createElement('label');
        row.className = 'scope-app-row';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.dataset.pkg = it.name;
        cb.checked = sel.has(it.name);
        if (cb.checked) row.classList.add('sel');
        cb.addEventListener('change', () => {
            row.classList.toggle('sel', cb.checked);
            updateCount();
        });
        const icon = document.createElement('span');
        icon.className = 'scope-app-icon';
        icon.textContent = (it.label || it.name).charAt(0).toUpperCase();
        if (it.pkg) {
            icon.dataset.pkg = it.pkg;
            icon.dataset.vc = (it.vc != null) ? String(it.vc) : '0';
            if (iconObserver) iconObserver.observe(icon); else loadIcon(icon);
        }
        const text = document.createElement('span');
        text.className = 'scope-app-text';
        if (it.label && it.label !== it.name) {
            const lab = document.createElement('span');
            lab.className = 'scope-app-label';
            lab.textContent = it.label;
            const nm = document.createElement('span');
            nm.className = 'scope-app-name';
            nm.textContent = it.name;
            text.appendChild(lab);
            text.appendChild(nm);
        } else {
            const nm = document.createElement('span');
            nm.className = 'scope-app-name';
            nm.textContent = it.name;
            text.appendChild(nm);
        }
        row.appendChild(cb);
        row.appendChild(icon);
        row.appendChild(text);
        list.appendChild(row);
    });
    updateCount();

    let ft;
    filter.addEventListener('input', (e) => {
        clearTimeout(ft);
        const q = e.target.value.toLowerCase();
        ft = setTimeout(() => {
            list.querySelectorAll('.scope-app-row').forEach((r) => {
                r.style.display = r.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
            });
        }, 60);
    });
    const teardown = () => { if (iconObserver) iconObserver.disconnect(); if (iconTimer) clearTimeout(iconTimer); iconQ = []; appPickerOpen = false; overlay.remove(); popupClosed(overlay); };
    overlay._close = teardown;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) teardown(); });
    overlay.querySelector('.scope-apps-cancel').addEventListener('click', teardown);
    overlay.querySelector('.scope-apps-save').addEventListener('click', async () => {
        const chosen = [...list.querySelectorAll('input[data-pkg]:checked')].map((c) => c.dataset.pkg);
        try { await updateConfig((cfg) => { cfg[key] = chosen; }); } catch (e) { return; }   // keep the selection on screen to retry
        teardown();
    });
    document.body.appendChild(overlay);
    popupOpened(overlay);
}

async function openScopeApps() {
    return openAppPicker(scopeMode() === 'blacklist' ? 'scope_blacklist' : 'scope_whitelist', t('ui_scope_apps'), this);
}

async function openDrmApps() {
    return openAppPicker('drm_targets', t('ui_drm_apps'), this);
}

async function loadVersionPolicy() {
    const select = document.getElementById('select-spoof-version');
    const hint = document.getElementById('version-rom-hint');
    if (!select || !hint) return;
    const seq = ++versionSeq;
    try {
        const p = await previewVersion();
        if (seq !== versionSeq || !hint.isConnected) return;
        versionChoice = p.choice || 'never';
        showVersionChoice();
        const [android, sdk] = (p.rom || '').split(' ');
        hint.textContent = [sdk ? t('ui_rom_hint', {"android": android, "sdk": sdk}) : '',
            p.tripped ? t('ver_tripped', {"button": t('ui_try_again')}) : describeVersion(p)].filter(Boolean).join('\n');
        hint.style.whiteSpace = 'pre-line';
        // choosing the option already shown fires no change, so retrying gets its own button
        let retry = document.getElementById('version-retry');
        if (p.tripped && !retry) {
            retry = document.createElement('button');
            retry.id = 'version-retry';
            retry.type = 'button';
            retry.className = 'action-btn';
            retry.style.marginTop = '8px';
            retry.addEventListener('click', () => chooseVersionPolicy(versionChoice));
            hint.after(retry);
        }
        if (retry) { retry.textContent = t('ui_try_again'); retry.style.display = p.tripped ? '' : 'none'; }
    } catch (error) {
        appendToOutput(t('msg_074', {"error": errText(error)}), 'error');
    }
}

async function runUpdater(mode, out) {
    const script = '/data/adb/modules/COPG-VD/fingerprint-update.sh';
    appendToOutput({
        apply: t('msg_110'),
        check: t('msg_111'),
        analyze: t('msg_112')
    }[mode] || t('msg_113'), 'info', out);

    let output;
    try {
        output = await inConfigQueue(() => execJob(`sh ${script} ${mode} 2>&1 || true`, 0));
    } catch (error) {
        appendToOutput(t('msg_104', {"error": error}), 'error', out);
        if (mode === 'apply') await reloadConfigViews();   // the command may have written before it was lost
        return;
    }

    const lines = output.split('\n').map(line => line.trim()).filter(Boolean);
    lines.filter(line => line.startsWith('[COPG-VD]'))
         .forEach(line => appendToOutput(line.replace('[COPG-VD] ', ''), 'info', out));
    const status = (lines.find(line => line.startsWith('status:')) || '').replace('status:', '').trim();

    switch (status) {
        case 'up-to-date':
            appendToOutput(t('msg_046'), 'success', out);
            break;
        case 'update-available':
            appendToOutput(t('msg_044'), 'warning', out);
            break;
        case 'applied':
            appendToOutput(t('msg_050'), 'success', out);
            await reloadConfigViews();
            break;
        case 'analyze-ok':
            appendToOutput(t('msg_051'), 'success', out);
            break;
        case 'analyze-warn':
            appendToOutput(t('msg_052'), 'warning', out);
            break;
        case 'analyze-red':
            appendToOutput(t('msg_053'), 'error', out);
            break;
        case 'local-newer':
            appendToOutput(t('msg_107'), 'warning', out);
            break;
        case 'unknown-build':
            appendToOutput(t('msg_unknown_build', {"button": t('ui_tool_fetch')}), 'warning', out);
            break;
        case 'skipped-custom-device':
            appendToOutput(t('msg_108'), 'warning', out);
            break;
        case 'no-config':
            appendToOutput(t('msg_092'), 'error', out);
            break;
        default:
            appendToOutput(t('msg_103'), 'error', out);
    }
}

function showPopup(popupId) {
    const popup = document.getElementById(popupId);
    if (!popup) return;
    const content = popup.querySelector('.popup-content');
    if (popup._exit) {   // reopened while closing: cancel the exit, or its end would hide the popup again
        content.removeEventListener('animationend', popup._exit);
        clearTimeout(popup._exitTimer);
        popup._exit = null;
    } else if (getComputedStyle(popup).display !== 'none') {
        return;
    }
    content.classList.remove('popup-exit');
    popup.style.display = 'flex';
    popupOpened(popup);
}

function setupToolOutputPanels() {
    const tools = document.getElementById('tools-tab');
    if (!tools) return;
    tools.querySelectorAll('.tool-output-title, .out-copy, .out-export, .out-clear').forEach((el) => clickable(el));
    tools.querySelectorAll('.tool-output').forEach((panel) => setToolPanel(panel, !panel.classList.contains('collapsed')));
    tools.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('.out-copy');
        if (copyBtn) {
            e.stopPropagation();
            const body = copyBtn.closest('.tool-output').querySelector('.output');
            copyToClipboard(outputText(body));
            return;
        }
        const exportBtn = e.target.closest('.out-export');
        if (exportBtn) {
            e.stopPropagation();
            const body = exportBtn.closest('.tool-output').querySelector('.output');
            exportOutputToDownload(outputText(body), 'COPG-VD-DIAG');
            return;
        }
        const clearBtn = e.target.closest('.out-clear');
        if (clearBtn) {
            e.stopPropagation();
            const body = clearBtn.closest('.tool-output').querySelector('.output');
            if (body) body.innerHTML = '';
            return;
        }
        const head = e.target.closest('.tool-output-head');
        if (head) {
            const panel = head.closest('.tool-output');
            setToolPanel(panel, panel.classList.contains('collapsed'));
        }
    });
}

// Topmost open popup (last in the DOM), ignoring one that is already closing.
function topPopup() {
    return Array.from(document.querySelectorAll('.popup'))
        .filter((el) => !el._exit && getComputedStyle(el).display !== 'none').pop() || null;
}
function dismissPopup(popup) {
    if (typeof popup._close === 'function') popup._close(); else closePopup(popup.id);
}

// --- WebUI a11y: dialog Esc + focus-trap + focus-return, roving ARIA tabs, keyboard parity ---
function a11yFocusables(el) {
    return Array.from(el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])')).filter((n) => n.offsetParent !== null);
}
// Each popup remembers its own opener, so stacked popups hand the focus back one level at a time.
function popupOpened(popup) {
    popup._opener = document.activeElement;
    const box = popup.querySelector('.popup-content') || popup;
    const first = a11yFocusables(box)[0];
    if (first && !first.matches('input[type="text"]')) { first.focus({ preventScroll: true }); return; }
    box.setAttribute('tabindex', '-1');   // focusing a text field would raise the on-screen keyboard
    box.focus({ preventScroll: true });
}
function popupClosed(popup) {
    const opener = popup._opener;
    popup._opener = null;
    if (opener && opener.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
}
// A non-native clickable (div/span) needs keyboard parity: role=button + focusable; Enter/Space is delegated below.
function clickable(el, fn) {
    if (!el) return;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    if (fn) el.addEventListener('click', fn);
}
document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[role="button"]:not(button)')) {
        e.preventDefault();
        e.target.click();
    }
});
// Accessible name from the visible label (a themed dropdown takes it from its <select>).
let labelUid = 0;
function nameControl(ctl, label) {
    if (!ctl || !label) return;
    if (!label.id) label.id = 'lbl-' + (++labelUid);
    ctl.setAttribute('aria-labelledby', label.id);
}
function nameStaticControls() {
    document.querySelectorAll('.toggle-group, .tool-item').forEach((row) => {
        const label = row.querySelector('.tg-label .toggle-label, .tool-title');
        row.querySelectorAll('input[type="checkbox"], select').forEach((ctl) => nameControl(ctl, label));
    });
    const scale = document.getElementById('scaleRange');
    if (scale) nameControl(scale, scale.closest('.settings-section').querySelector('.section-head'));
}
// Keep ARIA tab state with the active tab: aria-selected + roving tabindex (active 0, others -1).
function syncTabAria(activeTabId) {
    ['about', 'devices', 'spoofing', 'system', 'tools', 'updates'].forEach((tabId) => {
        const btn = document.getElementById(`tab-${tabId}`);
        if (!btn) return;
        const on = tabId === activeTabId;
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.setAttribute('tabindex', on ? '0' : '-1');
    });
}
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' && e.key !== 'Tab') return;
    const el = topPopup();
    if (!el) return;
    if (e.key === 'Escape') {
        e.preventDefault();
        dismissPopup(el);
        return;
    }
    const box = el.querySelector('.popup-content') || el;
    const f = a11yFocusables(box);
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0], last = f[f.length - 1];
    if (!f.includes(document.activeElement)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function currentTabId() {
    const tabs = ['about', 'devices', 'spoofing', 'system', 'tools', 'updates'];
    return tabs.find((t) => document.getElementById(`tab-${t}`)?.classList.contains('active'))
        || tabs.find((t) => document.getElementById(`${t}-tab`)?.classList.contains('active'))
        || 'about';
}

function setupBackNav() {
    try { history.replaceState({ tab: currentTabId() }, ''); } catch (e) {}
    window.addEventListener('popstate', (e) => {
        const el = topPopup();
        if (el) {
            dismissPopup(el);
            try { history.pushState({ tab: currentTabId() }, ''); } catch (err) {}
            return;
        }
        const target = (e.state && e.state.tab) || 'about';
        navFromPop = true;
        switchTab(target);
        navFromPop = false;
    });
}

let vdluPanelMounted = false;
function uiLang() { return document.documentElement.lang || 'en'; }   // the language on screen now
// VDLU panel translations, vendored from the VDLU single-source into webroot/vdlu-i18n/ (whole dir,
// shared filenames). Only the ACTIVE language's dict is loaded, on demand: each file sets a global
// window.VDLU_I18N_<UPPER> (hyphen->underscore), passed to VDLU.init({i18n}); English is the widget's
// built-in default (no file). A missing/failed file just falls back to English (partial merge is fine).
function loadVdluI18n(lang) {
    return new Promise((resolve) => {
        if (!lang || lang === 'en') return resolve(null);
        const g = (lang === 'pt') ? 'VDLU_I18N_PT_BR' : 'VDLU_I18N_' + lang.toUpperCase().replace(/-/g, '_');
        if (typeof window[g] !== 'undefined') return resolve(window[g]);
        const s = document.createElement('script');
        s.src = 'vdlu-i18n/' + (lang === 'pt' ? 'pt-BR' : lang) + '.js';
        s.onload = () => resolve((typeof window[g] !== 'undefined') ? window[g] : null);
        s.onerror = () => resolve(null);
        document.head.appendChild(s);
    });
}
async function setupVdlu() {
    if (typeof VDLU === 'undefined') return;
    const opts = {
        moduleDir: '/data/adb/modules/COPG-VD',
        vdluDir: '/data/adb/COPG-VD/vdlu',
        modid: 'COPG-VD',
        module: 'COPG-VD',
        exec: (cmd) => execCommand(cmd, 0)   // the widget runs and times its own jobs
    };
    const dict = await loadVdluI18n(uiLang());
    if (dict) opts.i18n = dict;
    VDLU.init(opts);
    VDLU.onWebUIOpen();
}
// Repaint what data-i18n alone cannot reach when the language changes.
document.addEventListener('webui:i18n-applied', async function () {
    document.querySelectorAll('.info-btn-item').forEach((el) => el.setAttribute('aria-label', t('ui_info_btn')));
    if (typeof VDLU === 'undefined' || typeof VDLU.applyI18n !== 'function') return;
    const lang = uiLang();
    const dict = await loadVdluI18n(lang);
    // applyI18n merges, so start from the English defaults or the previous language would linger.
    if (lang === uiLang()) VDLU.applyI18n(Object.assign({}, VDLU.i18n, dict || {}));
});
function mountVdluPanel() {
    if (vdluPanelMounted || typeof VDLU === 'undefined') return;
    VDLU.mountUpdatesPanel('vdlu-updates-mount');
    vdluPanelMounted = true;
}

function switchTab(tabId, direction = null) {
    const tabs = ['about', 'devices', 'spoofing', 'system', 'tools', 'updates'];
    const currentTab = tabs.find(tab => document.getElementById(`${tab}-tab`)?.classList.contains('active'));
    if (currentTab === tabId) return;

    const currentTabElement = document.getElementById(`${currentTab}-tab`);
    const newTabElement = document.getElementById(`${tabId}-tab`);
    if (!newTabElement) return;

    const currentIndex = tabs.indexOf(currentTab);
    const newIndex = tabs.indexOf(tabId);
    const inferredDirection = direction || (newIndex > currentIndex ? 'left' : 'right');

    if (currentTabElement) {
        currentTabElement.classList.remove('active');
        currentTabElement.style.display = 'none';
        currentTabElement.style.transform = 'translateX(0)';
        currentTabElement.style.opacity = '0';
    }

    newTabElement.style.display = 'block';
    newTabElement.style.transition = 'none';
    newTabElement.style.transform = 'translateX(100%)';
    newTabElement.style.opacity = '0';

    void newTabElement.offsetHeight;

    requestAnimationFrame(() => {
        newTabElement.classList.add('active');
        newTabElement.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
        newTabElement.style.transform = 'translateX(0)';
        newTabElement.style.opacity = '1';
        if (tabId === 'devices') {
            setTimeout(() => renderDeviceList(true), 100);
        }
        if (tabId === 'tools') {
            checkRebootPending();
        }
        if (tabId === 'updates') {
            mountVdluPanel();
        }
    });

    document.querySelectorAll('.tab-nav:not(.info-tab-nav) .tab-btn.active').forEach(btn => btn.classList.remove('active'))
    const tabBtn = document.getElementById(`tab-${tabId}`);
    if (tabBtn) {
        tabBtn.classList.add('active');
        tabBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });   // the tab strip scrolls sideways
    }
    syncTabAria(tabId);
    const sb = document.getElementById('device-savebar');
    if (sb) sb.style.display = (tabId === 'devices') ? '' : 'none';
    if (!navFromPop) { try { history.pushState({ tab: tabId }, ''); } catch (e) {} }
}

// Bind an event only if the element is present, so one missing/renamed id never aborts the rest of setup.
function on(id, ev, fn) { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); }

function applyEventListeners() {
    const scopeSel = document.getElementById('select-scope-mode');
    // a failed save already reported its error: put the controls back on the persisted values
    const saved = (fn) => (e) => fn(e.target).catch(() => loadScopeSettings());
    if (scopeSel) scopeSel.addEventListener('change', saved((el) => setScopeMode(el.value)));
    const mjni = document.getElementById('toggle-motor-jni');
    if (mjni) mjni.addEventListener('change', saved((el) => setMotor('motor_jni', el.checked)));
    const pmSel = document.getElementById('select-prop-method');
    if (pmSel) pmSel.addEventListener('change', saved((el) => setPropHook(el.value)));
    const dlvlSel = document.getElementById('select-drm-level');
    if (dlvlSel) dlvlSel.addEventListener('change', saved((el) => setDrm(el.value)));
    RP_GROUPS.forEach((g) => {
        const el = document.getElementById('grp-' + g);
        if (el) el.addEventListener('change', saved((el) => setGroup(g, el.checked)));
    });
    const scopeAppsBtn = document.getElementById('scope-apps-edit');
    if (scopeAppsBtn) scopeAppsBtn.addEventListener('click', openScopeApps);
    const drmAppsBtn = document.getElementById('drm-apps-edit');
    if (drmAppsBtn) drmAppsBtn.addEventListener('click', openDrmApps);
    const deviceSaveBtn = document.getElementById('device-save-btn');
    if (deviceSaveBtn) deviceSaveBtn.addEventListener('click', saveDeviceInline);
    on('toggle-resetprop', 'click', async (e) => {
        const isChecked = e.target.checked;
        try {
            await writeSetting('resetprop', isChecked);
            appendToOutput(t(isChecked ? 'msg_114' : 'msg_115'), isChecked ? 'success' : 'error');
        } catch (error) {
            e.target.checked = !isChecked;
        }
    });
    [['analyze-config', 'analyze'], ['check-update', 'check'], ['apply-update', 'apply']].forEach(([id, mode]) => on(id, 'click', async (e) => {
        const btn = e.currentTarget;
        if (btn.classList.contains('loading')) return;
        btn.classList.add('loading');
        const out = openToolOutput(`output-${mode}`);
        const run = runUpdater(mode, out);   // writes its first line right away, so that line is in view too
        const reveal = revealOutput(out);
        try { await run; } finally { btn.classList.remove('loading'); reveal(); }
    }));
    
    on('toggle-autoupdate', 'click', async (e) => {
        const isChecked = e.target.checked;
        try {
            await writeSetting('autoupdate', isChecked, false);   // JSON auto-update behaviour, no spoof change
            appendToOutput(t(isChecked ? 'msg_116' : 'msg_117'), isChecked ? 'success' : 'info');
        } catch (error) {
            e.target.checked = !isChecked;
        }
    });

    setupBackupListeners();

    on('save-log-yes', 'click', async () => {
        closePopup('save-log-popup', saveLogToFile);
    });

    on('version-force-yes', 'click', () => closePopup('version-popup', () => setVersionPolicy('force')));
    on('version-force-no', 'click', () => closePopup('version-popup'));

    on('save-log-no', 'click', () => {
        closePopup('save-log-popup');
        appendToOutput(t('msg_087'), 'info');
    });
    
    on('start-logcat', 'click', startLogcat);
    on('stop-logcat', 'click', stopLogcat);
    setupToolOutputPanels();
    on('toggle-verbose', 'click', async (e) => {
        const isChecked = e.target.checked;
        try {
            await setVerbose(isChecked);
            appendToOutput(t(isChecked ? 'msg_118' : 'msg_119'), isChecked ? 'success' : 'info');
        } catch (error) {
            e.target.checked = !isChecked;   // updateConfig already reported why
        }
    });
    on('reboot-device', 'click', rebootDevice);
    const rfw = document.getElementById('restart-gms');
    if (rfw) rfw.addEventListener('click', restartPlayServices);
    on('fetch-profile', 'click', openFetchPopup);
    document.getElementById('diag-run')?.addEventListener('click', runDiagnostics);
    const fpDev = document.getElementById('fetch-profile-device');
    if (fpDev) fpDev.addEventListener('click', openFetchPopup);
    on('fetch-apply', 'click', doFetchApply);
    const fRestart = document.getElementById('fetch-restart');
    if (fRestart) fRestart.addEventListener('click', () => { closePopup('fetch-popup'); restartPlayServices(); });
    on('fetch-device', 'change', (e) => {
        const dev = e.target.value;
        populateFetchChannels(dev);
        const ch = document.getElementById('fetch-channel');
        populateFetchBuilds(dev, ch ? ch.value : '');
    });
    on('fetch-channel', 'change', (e) => {
        populateFetchBuilds(document.getElementById('fetch-device').value, e.target.value);
    });
    on('theme-toggle', 'click', toggleTheme);

    on('tab-about', 'click', () => switchTab('about'));
    on('tab-devices', 'click', () => switchTab('devices'));
    on('tab-spoofing', 'click', () => switchTab('spoofing'));
    document.querySelectorAll('.about-row[data-link], .info-link[data-link]').forEach((row) => {
        clickable(row, () => openLink(row.getAttribute('data-link')));
    });
    on('tab-system', 'click', () => switchTab('system'));
    on('tab-tools', 'click', () => switchTab('tools'));
    document.getElementById('tab-updates')?.addEventListener('click', () => switchTab('updates'));
    (function () {   // ARIA tab keyboard nav: arrows/Home/End move focus and activate
        const navTabs = ['about', 'devices', 'spoofing', 'system', 'tools', 'updates']
            .map((t) => document.getElementById(`tab-${t}`)).filter(Boolean);
        navTabs.forEach((b, i) => {
            b.addEventListener('keydown', (e) => {
                let n = null;
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = navTabs[(i + 1) % navTabs.length];
                else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = navTabs[(i - 1 + navTabs.length) % navTabs.length];
                else if (e.key === 'Home') n = navTabs[0];
                else if (e.key === 'End') n = navTabs[navTabs.length - 1];
                if (n) { e.preventDefault(); n.focus(); switchTab(n.id.replace('tab-', '')); }
            });
        });
    })();
    setupVdlu();
    setupBackNav();

    document.querySelectorAll('.popup .cancel-btn').forEach(btn => btn.addEventListener('click', () => closePopup(btn.closest('.popup').id)));

    document.querySelectorAll('.popup').forEach(popup => {
        popup.addEventListener('click', (e) => {
            if (e.target === popup) closePopup(popup.id);
        });
    });

    on('error-ok', 'click', () => closePopup('error-popup'));
    nameStaticControls();
}

window.addEventListener('resize', () => {
    const infoPopup = document.getElementById('info-popup');
    if (infoPopup.style.display === 'flex') {
        setInfoTabHeights();
    }
});

function setupLanguageSelector() {
    const list = document.getElementById('lang-list');
    const btn = document.getElementById('lang-toggle');
    if (!list || !window.I18N) return;
    const render = () => {
        list.innerHTML = '';
        const cur = window.I18N.detect();
        const ordered = [cur, ...window.I18N.AVAILABLE.filter((c) => c !== cur)];
        ordered.forEach((code) => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'lang-item' + (code === cur ? ' active' : '');
            item.textContent = window.Shell ? window.Shell.langLabel(code) : code;
            if (code === cur) item.setAttribute('aria-current', 'true');
            item.addEventListener('click', async () => {
                closePopup('lang-popup');
                try {
                    await window.I18N.set(code);
                    try { await writeSetting('lang', code, false); } catch (_) {}   // the UI language itself lives in localStorage
                    renderDeviceList(true);
                    fillIdentityPlate();
                    await loadUpdateStatus();
                    appendToOutput(t('msg_lang_changed'), 'success');
                } catch (err) {
                    appendToOutput(t('msg_lang_error', {"error": err}), 'error');
                }
            });
            list.appendChild(item);
        });
    };
    render();
    if (btn) btn.addEventListener('click', () => { render(); showPopup('lang-popup'); });
}

function setupItemInfo() {
    const titleEl = document.getElementById('iteminfo-title');
    const bodyEl = document.getElementById('iteminfo-body');
    if (!titleEl || !bodyEl) return;
    document.addEventListener('click', (e) => {
        const btn = e.target.closest ? e.target.closest('.info-btn-item') : null;
        if (!btn) return;
        const key = btn.dataset.info;
        const wrap = btn.closest('.tg-label');
        const lbl = wrap ? wrap.querySelector('.toggle-label') : null;
        titleEl.textContent = lbl
            ? (lbl.childNodes[0] ? lbl.childNodes[0].textContent.trim() : lbl.textContent.trim())
            : t('ui_infoT_' + key);
        bodyEl.textContent = t('ui_info_' + key);
        showPopup('iteminfo-popup');
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    if (window.I18N) { try { await window.I18N.init(); } catch (e) {} }
    setupLanguageSelector();
    setupInfoPopup();
    setupItemInfo();

    applyEventListeners();   // before any root command, so the UI answers even while one is stuck
    updateThemeIcon();   // theme is applied pre-paint by boot.js (html[data-theme]); just sync the icon
        
    appendToOutput(t('msg_102'), 'success');
    await loadVersion();
    await migrateDataDir();
    await loadConfig();
    loadScopeSettings();
    renderDeviceList();
    await loadUpdateStatus();
});

async function getPreferredStartPath() {
    const paths = ['/storage/emulated/0/Download', '/storage/emulated/0'];
    for (const path of paths) {
        try {
            const lsOutput = await execCommand(`ls -l ${shq(path)} || echo "ERROR: dir_not_found"`);
            if (!lsOutput.includes('ERROR: dir_not_found') && !lsOutput.includes('No such file or directory')) {
                appendToOutput(t('msg_098', {"path": path}), 'info', backupOutput());
                return path;
            }
        } catch (error) {
            appendToOutput(t('msg_065', {"path": path, "error.message": errText(error)}), 'warning', backupOutput());
        }
    }
    appendToOutput(t('msg_093'), 'warning', backupOutput());
    return '/storage/emulated/0';
}

let fileIndex = { key: '', files: null };   // one listing per folder shown: every keystroke filters it, none lists again

async function recursiveFileSearch(basePath, searchTerm = '', key = '') {
    const results = [];
    try {
        if (fileIndex.key !== key + '\n' + basePath) {
            fileIndex = { key: key + '\n' + basePath, files: execJob(`find ${shq(basePath)} -type f \\( -name "*.json" -o -name "*.txt" \\) || echo ""`, 120000)
                .then((out) => out.trim().split('\n').filter(f => f && (f.endsWith('.json') || f.endsWith('.txt')))) };
        }
        const files = await fileIndex.files;
        
        for (const file of files) {
            const fileName = file.split('/').pop();
            if (!searchTerm || fileName.toLowerCase().includes(searchTerm.toLowerCase())) {
                results.push({
                    path: file,
                    name: fileName
                });
            }
        }
        return results;
    } catch (error) {
        fileIndex = { key: '', files: null };
        appendToOutput(t('msg_079', {"basePath": basePath, "error": error}), 'error', backupOutput());
        return [];
    }
}

async function restoreFile(sourcePath, targetFile) {
    const sourceName = sourcePath.split('/').pop();
    try {
        // Validate before touching the live config, and keep the one being replaced.
        const cfg = parseConfig(await execCommand(`cat ${shq(sourcePath)}`));
        const profile = cfg['COPG-VD'];
        if (!profile || typeof profile !== 'object' || Array.isArray(profile)) throw new Error(t('msg_cfg_invalid'));
        const dest = shq(`/data/adb/COPG-VD/${targetFile}`);   // where the module reads, not the legacy root path
        await inConfigQueue(() => execCommand(`mkdir -p /data/adb/COPG-VD; F=${dest}; T="$F.tmp"; [ -e "$F" ] && ! cmp -s ${shq(sourcePath)} "$F" && cp -p "$F" "$F.before-restore"; ` +
            `cp ${shq(sourcePath)} "$T" && ${CONFIG_PERMS}mv -f "$T" "$F" && rm -f /data/adb/COPG-VD/.force || { rm -f "$T"; false; }`));
        appendToOutput(t('msg_101', {"sourcePath.split('/').pop()": sourceName, "targetFile": targetFile}), 'success', backupOutput());
        await reloadConfigViews();
        return true;
    } catch (error) {
        appendToOutput(t('msg_075', {"sourcePath ? sourcePath.split('/').pop() : 'unknown file'": sourceName, "error.message": errText(error)}), 'error', backupOutput());
        return false;
    }
}

let pickerSeq = 0;   // only the latest navigation or search may paint the list

async function showFilePicker(targetFile, startPath = null) {
    if (!targetFile) {
        targetFile = 'COPG-VD.json';
        appendToOutput(t('msg_106'), 'warning', backupOutput());
    }
    const seq = ++pickerSeq;
    const searchInput = document.getElementById('file-picker-search');
    const searchContainer = document.querySelector('#file-picker-popup .search-container');
    const fileList = document.getElementById('file-picker-list');
    const loader = '<div class="loader" style="width: 100%; height: 40px; margin: 16px 0;"></div>';

    appendToOutput(t('msg_085', {"targetFile": targetFile}), 'info', backupOutput());
    fileList.innerHTML = loader;
    searchInput.value = '';
    searchInput.oninput = null;
    searchInput.setAttribute('readonly', 'true');   // no on-screen keyboard until the field is tapped
    searchContainer.onclick = () => {
        searchInput.removeAttribute('readonly');
        searchInput.focus();
        searchContainer.onclick = null;
    };
    showPopup('file-picker-popup');

    const currentPath = startPath || await getPreferredStartPath();
    if (seq !== pickerSeq) return;
    document.getElementById('file-picker-path').textContent = currentPath;
    document.getElementById('file-picker-back').style.display = currentPath === '/storage/emulated/0' ? 'none' : 'flex';

    const showMessage = (text) => {
        const box = document.createElement('div');
        box.className = 'error-message';
        box.style.cssText = 'color: var(--text-secondary); text-align: center; padding: 16px;';
        box.textContent = text;
        setChildren(fileList, box);
        return box;
    };
    const fileCard = (name, path, showPath) => {
        const card = templates.fileCard({ fileName: name, filePath: path });
        if (showPath) {
            const sub = document.createElement('div');
            sub.textContent = path;
            card.querySelector('.app-info').appendChild(sub);
        }
        clickable(card, async () => {
            if (fileList.classList.contains('loading')) return;   // one restore at a time
            fileList.classList.add('loading');
            try { await restoreFile(path, targetFile); } finally { fileList.classList.remove('loading'); }
            closePopup('file-picker-popup');
        });
        return card;
    };

    let dirs, files;
    try {
        const listing = await execCommand(`ls -l ${shq(currentPath + '/')}`);
        dirs = []; files = [];
        listing.split('\n').forEach((line) => {
            const m = line.match(/^(\S+)\s+(?:\S+\s+){6}(.+)$/);   // mode links owner group size date time name
            if (!m) return;
            if (m[1].startsWith('d')) dirs.push(m[2]);
            else if (/\.(json|txt)$/.test(m[2])) files.push(m[2]);
        });
    } catch (error) {
        if (seq !== pickerSeq) return;
        if (currentPath !== '/storage/emulated/0') {
            appendToOutput(t('msg_057', {"currentPath": currentPath}), 'warning', backupOutput());
            return showFilePicker(targetFile, '/storage/emulated/0');
        }
        const text = t('msg_071', {"currentPath": currentPath, "error": errText(error)});
        const box = showMessage(text);
        box.style.color = 'var(--error)';
        const retry = document.createElement('button');
        retry.className = 'action-btn';
        retry.style.marginTop = '8px';
        retry.textContent = t('ui_try_again');
        retry.addEventListener('click', () => showFilePicker(targetFile, currentPath));
        box.appendChild(retry);
        appendToOutput(text, 'error', backupOutput());
        return;
    }
    if (seq !== pickerSeq) return;

    const renderFolder = () => {
        if (!dirs.length && !files.length) { showMessage(t('msg_120', {"currentPath": currentPath})); return; }
        setChildren(fileList,
            ...dirs.map((dir) => {
                const card = templates.directoryCard({ path: `${currentPath}/${dir}`, dirName: dir });
                clickable(card, () => showFilePicker(targetFile, `${currentPath}/${dir}`));
                return card;
            }),
            ...files.map((file) => fileCard(file, `${currentPath}/${file}`)));
    };
    renderFolder();

    let searchTimer;
    searchInput.oninput = () => {
        clearTimeout(searchTimer);
        const term = searchInput.value.trim();
        if (!term) { renderFolder(); return; }
        fileList.innerHTML = loader;
        searchTimer = setTimeout(async () => {
            const found = await recursiveFileSearch(currentPath, term, seq);
            if (seq !== pickerSeq || searchInput.value.trim() !== term) return;
            if (!found.length) { showMessage(t('msg_121')); return; }
            setChildren(fileList, ...found.map((f) => fileCard(f.name, f.path, true)));
        }, 250);
    };
    appendToOutput(t('msg_084', {"currentPath": currentPath}), 'success', backupOutput());
}

function setupBackupListeners() {
    on('backup-manager', 'click', showBackupPopup);

    document.querySelectorAll('.backup-btn[data-file]').forEach((btn) => btn.addEventListener('click', async () => {
        if (btn.classList.contains('loading')) return;
        btn.classList.add('loading');
        try { await backupFile(btn.dataset.file); } finally { btn.classList.remove('loading'); }
    }));
    document.querySelectorAll('.restore-btn[data-file]').forEach((btn) => btn.addEventListener('click', () => {
        appendToOutput(t('msg_095', {"filename": btn.dataset.file}), 'info', backupOutput());
        showFilePicker(btn.dataset.file);
    }));

    on('file-picker-back', 'click', () => {
        const currentPath = document.getElementById('file-picker-path').textContent;
        const searching = document.getElementById('file-picker-search').value.trim();
        const parent = currentPath.split('/').slice(0, -1).join('/') || '/storage/emulated/0';
        const targetFile = document.querySelector('.restore-btn[data-file]')?.dataset.file || 'COPG-VD.json';
        showFilePicker(targetFile, searching ? currentPath : parent);
    });
}
