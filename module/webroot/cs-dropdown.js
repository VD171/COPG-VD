/*
 * ======================================================================
 *  COPG-VD  ::  global device spoofer
 *  Spoof your device fingerprint and build: Zygisk, KernelSU/APatch/Magisk.
 *
 *  Copyright (C) 2026  VD171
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
let csPanel = null;
let csUid = 0;                                        // unique id source for listbox/option ids (a11y)
function csClose(refocus) {
    if (!csPanel) return;
    const trig = csPanel.trig;
    trig.classList.remove('cs-open');
    trig.setAttribute('aria-expanded', 'false');
    trig.removeAttribute('aria-controls');
    csPanel.gone.disconnect();
    csPanel.panel.remove();
    csPanel = null;
    if (refocus && trig && trig.focus) trig.focus();  // keyboard close returns focus to the trigger
}
function csSync(sel) {
    const trig = sel && sel._csTrig;
    if (!trig) return;
    const o = sel.options[sel.selectedIndex];
    trig.textContent = o ? o.textContent : '';
    trig.disabled = !!sel.disabled;
    csName(sel, trig);
}
function csName(sel, trig) {                           // a11y: the hidden <select>'s label names the trigger (label + value)
    let ids = sel.getAttribute('aria-labelledby') || '';
    if (!ids) ids = Array.from(sel.labels || []).filter((l) => !l.contains(trig)).map((l) => l.id || (l.id = 'cs-l' + (++csUid))).join(' ');
    const text = sel.getAttribute('aria-label');
    if (ids) trig.setAttribute('aria-labelledby', ids + ' ' + trig.id);
    else trig.removeAttribute('aria-labelledby');
    if (!ids && text) trig.setAttribute('aria-label', text + ': ' + trig.textContent);
    else trig.removeAttribute('aria-label');
}
function csEnhance(sel, baseClass) {
    if (!sel) return;
    if (sel.dataset.csOn) {                           // already enhanced: resync, and (migration-safe) let a
        if (baseClass && sel._csTrig) {               // later EXPLICIT baseClass update the trigger's class, so
            const open = sel._csTrig.classList.contains('cs-open');   // a module that still passes it in JS wins
            sel._csTrig.className = baseClass + ' cs-trigger' + (open ? ' cs-open' : '');  // over the auto-enhance default
        }
        csSync(sel); return;
    }
    sel.dataset.csOn = '1';
    sel.style.display = 'none';
    const trig = document.createElement('button');
    trig.type = 'button';
    trig.id = 'cs-t' + (++csUid);
    trig.className = (baseClass || 'version-select') + ' cs-trigger';
    trig.setAttribute('aria-haspopup', 'listbox');    // a11y: the button pops up a listbox
    trig.setAttribute('aria-expanded', 'false');
    sel.parentNode.insertBefore(trig, sel);
    sel._csTrig = trig;
    trig.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = csPanel && csPanel.sel === sel;
        csClose();
        if (!wasOpen) csOpen(sel, trig);
    });
    trig.addEventListener('keydown', (e) => {         // a11y: open with keyboard (native-select parity)
        if (csPanel && csPanel.sel === sel) return;   // when open, the listbox owns the keys
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault(); csClose(); csOpen(sel, trig);
        }
    });
    sel.addEventListener('change', () => csSync(sel));          // sync on any change (ours or code's)
    // sync on repopulate, on an option relabelled in place (language switch) and on disabled/label changes;
    // an open panel lists the OLD options, so it closes instead of committing a stale index
    new MutationObserver(() => {
        if (csPanel && csPanel.sel === sel) csClose(csPanel.panel.contains(document.activeElement));
        csSync(sel);
    }).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'aria-label', 'aria-labelledby'] });
    csSync(sel);
}
function csSetActive(p, i) {                           // move the active (aria-activedescendant) option
    const n = p.opts.length;
    if (!n) return;
    if (i < 0) i = 0; else if (i >= n) i = n - 1;
    if (p.active != null && p.opts[p.active]) p.opts[p.active].classList.remove('cs-active');
    p.active = i;
    const el = p.opts[i];
    el.classList.add('cs-active');
    if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    p.panel.setAttribute('aria-activedescendant', el.id);
}
function csCommit(p, i) {                              // choose option i: update the <select> + close
    const sel = p.sel, o = sel.options[i];
    if (o && o.disabled) return;
    if (o && sel.selectedIndex !== i) {                 // by index: two options may share a value
        sel.selectedIndex = i;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    csSync(sel);
    csClose(true);
}
function csKey(e) {                                    // keyboard handling while the listbox is open
    if (!csPanel) return;
    const p = csPanel, n = p.opts.length;
    switch (e.key) {
        case 'ArrowDown': e.preventDefault(); csSetActive(p, p.active + 1); break;
        case 'ArrowUp':   e.preventDefault(); csSetActive(p, p.active - 1); break;
        case 'Home':      e.preventDefault(); csSetActive(p, 0); break;
        case 'End':       e.preventDefault(); csSetActive(p, n - 1); break;
        case 'Enter': case ' ': e.preventDefault(); csCommit(p, p.active); break;
        case 'Escape':    e.preventDefault(); e.stopPropagation(); csClose(true); break;   // keep the Esc from also closing a parent dialog (nested-Esc)
        case 'Tab':       csClose(true); break;           // back on the trigger, so Tab moves on from there, not from <body>
        default:
            if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {   // typeahead
                e.preventDefault();
                const now = Date.now();
                p.type = (now - p.typeAt < 800) ? p.type + e.key : e.key;
                p.typeAt = now;
                const q = p.type.toLowerCase();
                const from = p.type.length === 1 ? 1 : 0;   // single key: start AFTER the active (cycle)
                for (let k = 0; k < n; k++) {
                    const idx = (p.active + from + k) % n;
                    if ((p.opts[idx].textContent || '').toLowerCase().indexOf(q) === 0) { csSetActive(p, idx); break; }
                }
            }
    }
}
// Place the panel against the trigger. <body> carries zoom:var(--ui-scale), so a CSS px inside it is not a
// viewport px: k is MEASURED (the shift a 100px left produces), which holds for WebViews before and after
// the standardized zoom change. The entrance animation is off meanwhile (its transform skews the rects).
function csPlace(panel, trig) {
    const st = panel.style, box = () => panel.getBoundingClientRect();
    st.animation = 'none'; st.left = st.top = '0px';
    const o = box(); st.left = '100px';
    const k = (box().left - o.left) / 100 || 1; st.left = '0px';
    const z = (window.getComputedStyle && parseFloat(getComputedStyle(document.body).zoom)) || 1;
    const vw = window.innerWidth * k / z, vh = window.innerHeight * k / z;   // the viewport, in rect units
    const r = trig.getBoundingClientRect();
    st.maxWidth = Math.min(vw * 0.86, 420 * k) / k + 'px';
    st.minWidth = Math.min(r.width, vw - 16) / k + 'px';
    st.boxSizing = 'border-box'; st.maxHeight = '';
    let p = box(); const below = vh - r.bottom;
    const room = Math.max(below, r.top) - 12;        // taller than the roomier side: shrink and scroll inside, or the last options leave the screen
    if (p.height > room) { st.maxHeight = Math.max(room, 48 * k) / k + 'px'; p = box(); }
    const rtl = document.documentElement.getAttribute('dir') === 'rtl';
    const left = Math.max(8, Math.min(rtl ? r.right - p.width : r.left, vw - p.width - 8));
    const top = (below < p.height + 8 && r.top > below) ? r.top - p.height - 4 : r.bottom + 4;
    st.left = (left - o.left) / k + 'px';
    st.top = (top - o.top) / k + 'px';
    st.animation = '';
}
function csOpen(sel, trig) {
    const panel = document.createElement('div');
    const uid = 'cs' + (++csUid);
    panel.className = 'cs-panel';
    panel.id = uid + '-lb';
    panel.setAttribute('role', 'listbox');
    panel.tabIndex = -1;
    ['aria-labelledby', 'aria-label'].forEach((a) => {   // name the listbox like the field, without the value
        const v = a === 'aria-label' ? sel.getAttribute(a) : (trig.getAttribute(a) || '').replace(trig.id, '').trim();
        if (v) panel.setAttribute(a, v);
    });
    panel.addEventListener('click', (e) => e.stopPropagation());
    const opts = [];
    Array.from(sel.options).forEach((o, i) => {
        const el = document.createElement('div');
        el.className = 'cs-opt' + (i === sel.selectedIndex ? ' cs-sel' : '');
        el.id = uid + '-o' + i;
        el.setAttribute('role', 'option');
        el.setAttribute('aria-selected', i === sel.selectedIndex ? 'true' : 'false');
        el.textContent = o.textContent;
        if (o.disabled) el.setAttribute('aria-disabled', 'true');
        el.addEventListener('click', () => csCommit(csPanel, i));
        el.addEventListener('mousemove', () => { if (csPanel) csSetActive(csPanel, i); });
        panel.appendChild(el);
        opts.push(el);
    });
    document.body.appendChild(panel);
    csPlace(panel, trig);
    trig.classList.add('cs-open');
    trig.setAttribute('aria-expanded', 'true');
    trig.setAttribute('aria-controls', panel.id);
    csPanel = { sel, trig, panel, opts, active: null, type: '', typeAt: 0 };
    csPanel.gone = new MutationObserver(() => { if (!sel.isConnected) csClose(); });   // the module re-rendered it away
    csPanel.gone.observe(document.body, { childList: true, subtree: true });
    csSetActive(csPanel, sel.selectedIndex >= 0 ? sel.selectedIndex : 0);
    if (panel.focus) panel.focus({ preventScroll: true });                    // focus the listbox; keys flow to csKey
    panel.addEventListener('keydown', csKey);
}
document.addEventListener('click', () => csClose());   // pointer-dismiss: no refocus (would steal focus from wherever the user clicked)
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && csPanel) { e.stopImmediatePropagation(); csClose(); } });  // fallback (pointer-opened); consume Esc ONLY while a dropdown is open, so a parent dialog's Esc closes it on the SECOND Esc, not alongside the dropdown (nested-Esc)
window.addEventListener('scroll', (e) => { if (csPanel && csPanel.panel.contains(e.target)) return; csClose(); }, true);
window.addEventListener('resize', () => csClose());    // resize-dismiss: no refocus (only keyboard close refocuses the trigger)

// Canonical auto-enhance: enhance every static <select data-cs> on load, so a module CANNOT ship an
// unenhanced themed select by forgetting to wire csEnhance (a native <select> breaks the theme).
// Idempotent, so a module that also calls csEnhance explicitly is unaffected and an explicit baseClass
// still wins. The baseClass is the data-cs VALUE (data-cs="vdlu-sel"), default 'version-select'. A select
// whose options/value are set ASYNC (after load) still needs the module to re-sync AFTER the update:
// csEnhance observes option/attribute mutations and 'change', but a programmatic `.value =` fires neither, so
// the module must call csSync(sel) (or csEnhance(sel)) after setting the value. Dynamically-built selects
// (e.g. the VDLU widget's) are enhanced by their builder's own csEnhance call, not this static pass.
function csEnhanceAll(root) {
    (root || document).querySelectorAll('select[data-cs]').forEach((s) => csEnhance(s, s.dataset.cs || undefined));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => csEnhanceAll());
else csEnhanceAll();
