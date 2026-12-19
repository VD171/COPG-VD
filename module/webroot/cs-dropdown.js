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
function csClose() {
    if (!csPanel) return;
    csPanel.trig.classList.remove('cs-open');
    csPanel.panel.remove();
    csPanel = null;
}
function csSync(sel) {
    const trig = sel && sel._csTrig;
    if (!trig) return;
    const o = sel.options[sel.selectedIndex];
    trig.textContent = o ? o.textContent : '';
}
function csEnhance(sel, baseClass) {
    if (!sel) return;
    if (sel.dataset.csOn) { csSync(sel); return; }   // already enhanced: just resync the trigger
    sel.dataset.csOn = '1';
    sel.style.display = 'none';
    const trig = document.createElement('button');
    trig.type = 'button';
    trig.className = (baseClass || 'version-select') + ' cs-trigger';
    sel.parentNode.insertBefore(trig, sel);
    sel._csTrig = trig;
    trig.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = csPanel && csPanel.sel === sel;
        csClose();
        if (!wasOpen) csOpen(sel, trig);
    });
    sel.addEventListener('change', () => csSync(sel));          // sync on any change (ours or code's)
    new MutationObserver(() => csSync(sel)).observe(sel, { childList: true });  // sync on repopulate
    csSync(sel);
}
function csOpen(sel, trig) {
    const panel = document.createElement('div');
    panel.className = 'cs-panel';
    panel.addEventListener('click', (e) => e.stopPropagation());
    Array.from(sel.options).forEach((o, i) => {
        const el = document.createElement('div');
        el.className = 'cs-opt' + (i === sel.selectedIndex ? ' cs-sel' : '');
        el.textContent = o.textContent;
        el.addEventListener('click', () => {
            if (sel.value !== o.value) {
                sel.value = o.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
            csSync(sel);
            csClose();
        });
        panel.appendChild(el);
    });
    document.body.appendChild(panel);
    const r = trig.getBoundingClientRect();
    panel.style.minWidth = r.width + 'px';
    const pw = panel.offsetWidth, ph = panel.offsetHeight;
    let left = r.left;
    if (left + pw > window.innerWidth - 8) left = window.innerWidth - pw - 8;
    panel.style.left = Math.max(8, left) + 'px';
    const below = window.innerHeight - r.bottom;
    panel.style.top = (below < ph + 8 && r.top > below ? r.top - ph - 4 : r.bottom + 4) + 'px';
    trig.classList.add('cs-open');
    csPanel = { sel, trig, panel };
    const cur = panel.querySelector('.cs-sel');
    if (cur) cur.scrollIntoView({ block: 'nearest' });
}
document.addEventListener('click', csClose);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') csClose(); });
window.addEventListener('scroll', (e) => { if (csPanel && csPanel.panel.contains(e.target)) return; csClose(); }, true);
window.addEventListener('resize', csClose);
