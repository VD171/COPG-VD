/*
 * ======================================================================
 *  VDLiveUpdate (VDLU)  ::  flashless, incremental module updates
 *  A self-update engine for KernelSU/APatch/Magisk modules.
 *
 *  Copyright (C) 2026  VD171
 *  SPDX-License-Identifier: Apache-2.0
 *
 *  Site           : https://vd171.ru
 *  Site           : https://vd.priv8.ru
 *  Site           : https://vd171.github.io/VD-Modules/
 *  Source         : https://github.com/VD171/VDLiveUpdate
 *  GitHub         : @VD171 https://github.com/VD171
 *  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
 *  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
 *  Channel        : @Priv8_VD https://t.me/Priv8_VD
 *  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
 *  E-mail         : vd.priv8@pm.me
 * ======================================================================
 */
/*
 * VDLU, flashless update widget for a root-manager WebUI (KernelSU/APatch).
 * Vanilla JS, no framework, no build, no CDN. Drop-in into a host index.html.
 * Contract: VDLiveUpdate/docs/INTERFACES.md §4 (journal.json), §5 (config), §9 (WEBUI<->ENGINE).
 *
 * Public API (window.VDLU):
 *   init(opts)             configure the widget (see defaults + i18n below).
 *   applyI18n(i18n)        runtime language switch: re-merge strings + re-render visible nodes (no re-init).
 *   onWebUIOpen()          call on host load: evaluates journal/banner + auto_on_webui_open.
 *   mountUpdatesPanel(el)  renders the "Updates" tab inside `el`.
 *   check()               -> Promise<{update,from,to,fetch,reboot}>  (update.sh check).
 *   startUpdate()          fires `run` in the background + progress toast.
 *   cancel()               creates $VDLU_DIR/cancel.
 *   resume()               resumes the current transaction (update.sh resume) + toast.
 *   refreshBanner()        re-evaluates the persistent pending-reboot banner.
 *
 * i18n: all UI strings default to English. A host passes init({i18n:{...}}) to override any
 * key (flat keys below). Phase/state keys are 'ph_<phase>' / 'st_<STATE>'. Keys not overridden
 * fall back to English, so a partial map is fine.
 */
(function () {
  'use strict';

  var DEFAULT_I18N = {
    ph_diff: 'Analyzing', ph_fetch: 'Downloading', ph_apply: 'Applying', ph_delete: 'Removing', ph_commit: 'Verifying',
    st_PLANNED: 'Planned', st_FETCHING: 'Downloading', st_FETCHED: 'Downloaded', st_APPLYING: 'Applying',
    st_APPLIED_LIVE: 'Applied (live)', st_PENDING_REBOOT: 'Awaiting reboot', st_DONE: 'Done', st_ERROR: 'Error',
    processing: 'Processing', updating: 'Updating', close: 'Close', ok: 'OK', cancel: 'Cancel',
    bannerReboot: 'Reboot to activate the new <code>.so</code>',
    appliedV: 'applied', updated: 'Updated', allVerified: 'all verified',
    appliedLive: 'applied (live)', appliedShort: 'Applied', needRebootSo: 'needs a reboot to activate the <code>.so</code>',
    error: 'Error', engineFail: 'engine failure', retry: 'Retry',
    cancelled: 'Cancelled', applied: 'applied', resumable: 'resumable', resume: 'Resume',
    starting: 'Starting…', startFail: 'Failed to start',
    cancelling: 'Cancelling…', cancellingSub: 'stopping at the next safe point',
    resuming: 'Resuming…', resumeFail: 'Failed to resume',
    noResponse: 'No response', noResponseSub: 'the engine did not start or ended without a journal',
    checkBtn: 'Check for updates', updateNow: 'Update now', automation: 'Automation',
    onOpen: 'On WebUI open', onOpenSub: 'Runs VDLU in the background (applies LIVE, stages the <code>.so</code> for the reboot).',
    onReboot: 'On reboot', onRebootSub: 'In pre-zygote applies everything, including the <code>.so</code>, with no extra reboot.',
    silentUpdate: 'Silent update', silentUpdateSub: 'Apply updates in the background without showing the reboot bar.',
    bootRetryEvery: 'Boot retry every (s)', bootRetryUpTo: 'Boot retry up to (min)', bootRetryHint: 'If the device boots offline, keep retrying the manifest fetch. 0 min = off.',
    source: 'Source', saveSource: 'Save source', savedDot: 'Saved.',
    netPolicy: 'Network', netAny: 'Wi-Fi + mobile', netWifi: 'Wi-Fi only', netMobile: 'Mobile only',
    savedToast: 'saved', saveFail: 'save failed', sourceSaved: 'source saved',
    bootstrapping: 'Preparing updater…', bootstrapSub: 'one-time download of the fetcher', bootstrapFail: 'Could not prepare the updater',
    searching: 'Searching…', upToDate: 'Up to date', nothingNew: 'nothing new',
      ahead: 'Newer than the feed', aheadSub: 'your version is ahead of the published update',
      deferred: 'Download deferred', deferredSub: 'waiting for the allowed network, resumes at the next check', deferredBusy: 'the module is busy, resumes at the next check',
    updateAvail: 'Update available', install: 'install', fileOne: 'file', fileFew: 'files', fileMany: 'files',
    requiresReboot: 'requires reboot', checkFail: 'Check failed', offline: 'Offline', busy: 'A check is already running', ksuUnavailable: 'KSU API unavailable',
    pendingUpdate: 'Pending update', notNow: 'Not now', srcPlaceholder: 'https://…/<module>'
  };
  var I = {};
  for (var _k in DEFAULT_I18N) I[_k] = DEFAULT_I18N[_k];
  function T(k) { return I[k] != null ? I[k] : (DEFAULT_I18N[k] != null ? DEFAULT_I18N[k] : k); }
  function phaseLabel(p) { return I['ph_' + p] || DEFAULT_I18N['ph_' + p]; }
  function stateLabel(s) { return I['st_' + s] || DEFAULT_I18N['st_' + s]; }

  var C = {
    moduleDir: '/data/adb/modules/vdlu',
    vdluDir: '/data/adb/vdlu/vdlu',
    modid: 'vdlu',
    module: 'vdlu',
    toolsSource: null,
    pollMs: 1000,
    execTimeoutMs: 60000,
    exec: null,
    toast: null,
    confirm: null,
    onState: null
  };

  var elToast = null, elBanner = null, panelEl = null;
  var pollTimer = null, pollGen = 0, cancelRequested = false, running = false, checking = false, ticking = false, tickAt = 0;
  var lastJournal = null, emptyTicks = 0, staleTicks = 0, lastSig = null, cfgCache = null, lastToast = null;
  var lastRaw = null, baseRaw = null, baseTicks = 0, lastCheck = null, checkFlight = null, toolFlight = null, cfgQueue = Promise.resolve();
  var srcEdits = {}, srcGen = 0, prepGen = 0, preparing = false, toastClosed = false, unreadTicks = 0;

  // A bridge that loses a callback would leave its caller waiting forever (a frozen poll, a stuck config
  // queue), so every call has a deadline. The long jobs run detached: 60 s only covers a stuck bridge.
  function ex(cmd) {
    return new Promise(function (ok, no) {
      var t = setTimeout(function () { no('timeout'); }, C.execTimeoutMs);
      bridge(cmd).then(function (o) { clearTimeout(t); ok(o); }, function (e) { clearTimeout(t); no(e); });
    });
  }
  function bridge(cmd) {
    if (typeof C.exec === 'function') { try { return Promise.resolve(C.exec(cmd)); } catch (e) { return Promise.reject(e); } }
    return new Promise(function (ok, no) {
      var n = 'vdlu_cb_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      window[n] = function (e, out, err) { delete window[n]; e === 0 ? ok(out || '') : no(err || ('rc=' + e)); };
      if (typeof ksu !== 'undefined' && ksu.exec) {
        try { ksu.exec(cmd, '{}', n); }
        catch (err) { delete window[n]; no(err && err.message ? err.message : ('ksu.exec: ' + err)); }   // a synchronous bridge throw must reject, not leak window[n] + hang the promise
      } else { delete window[n]; no(T('ksuUnavailable')); }
    });
  }

  function toastMsg(m) {
    if (typeof C.toast === 'function') { C.toast(m); return; }
    var t = document.getElementById('vdlu-minitoast');
    if (!t) { t = document.createElement('div'); t.id = 'vdlu-minitoast'; t.className = 'vdlu-minitoast'; document.body.appendChild(t); }
    t.textContent = m; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }   // quotes too: output is also used in HTML attribute context
  function q(s) { return "'" + String(s).replace(/'/g, "'\\''") + "'"; }
  function envPrefix() { return 'VDLU_DIR=' + q(C.vdluDir) + ' MODULE_DIR=' + q(C.moduleDir) + ' MODID=' + q(C.modid) + ' '; }
  function engine() { return 'sh ' + q(C.moduleDir + '/vdlu/update.sh'); }

  function fmtBytes(n) {
    n = Number(n); if (!n || n < 0) return '';
    var u = ['B', 'KB', 'MB', 'GB'], i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i === 0 ? n : n.toFixed(1)) + ' ' + u[i];
  }

  // ---- journal JSON (robust parse: the engine's concurrent write may arrive half-written) -------
  function parseJournal(raw) {
    if (!raw) return null;
    raw = raw.trim(); if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return undefined; } // undefined = unreadable now (keep last)
  }
  function readJournal() {
    // Distinguish an ABSENT journal (COMMIT cleared it -> DONE) from a transient bridge/read error (keep the
    // last render, never a false DONE): the shell reports absence via a sentinel, so only a genuine exec
    // failure reaches the reject path, which returns undefined ("unreadable now") instead of null ("absent").
    var J = q(C.vdluDir + '/journal.json');
    return ex('if [ -e ' + J + ' ]; then cat ' + J + ' 2>/dev/null; else echo __VDLU_ABSENT__; fi').then(function (raw) {
      lastRaw = String(raw).trim();
      return lastRaw === '__VDLU_ABSENT__' ? null : parseJournal(raw);
    }, function () { return undefined; });
  }
  function engineRunning() {
    // a killed engine leaves lock.d behind, so the holder's pid decides, and only within the boot that wrote it:
    // after a reboot the same pid is some other process. Within one boot the number is reused too, so the start
    // time the engine wrote beside it must still be that process's (an older engine writes none). No pid yet = an acquirer mid-write, unless the lock
    // is over two minutes old: then it died there, which is also when the engine itself takes the lock back.
    var L = C.vdluDir + '/lock.d';
    return ex('if [ -d ' + q(L) + ' ] && { p=$(cat ' + q(L + '/pid') + ' 2>/dev/null); if [ -n "$p" ]; then kill -0 "$p" 2>/dev/null && { s=$(cat ' + q(L + '/start') + ' 2>/dev/null); [ -z "$s" ] || { t=$(cat "/proc/$p/stat" 2>/dev/null); [ -z "$t" ] || { t=${t##*) }; set -- $t; [ "${20}" = "$s" ]; }; }; }; else [ -z "$(find ' + q(L) + ' -maxdepth 0 -mmin +2 2>/dev/null)" ]; fi; }'
      + ' && { b=$(cat ' + q(L + '/boot') + ' 2>/dev/null); [ -z "$b" ] || [ "$b" = "$(cat /proc/sys/kernel/random/boot_id 2>/dev/null)" ]; }; then echo R; else echo G; fi').then(function (o) { return String(o).trim() === 'R'; }, function () { return true; });   // no answer is not a death certificate: ask again later
  }

  // ---- config (key=value, §5): changes only the touched keys, preserves everything else ----------
  // Absent (a legit empty config) and unreadable (a bridge failure) are different answers: writing on top of
  // an unreadable one would drop every key it holds, `source` and `profile` included.
  function readConfigRaw() {
    var F = q(C.vdluDir + '/config');
    return ex('if [ -e ' + F + ' ]; then cat ' + F + ' && echo && echo __VDLU_END__; else echo __VDLU_END__; fi').then(function (raw) {
      raw = String(raw || '').replace(/\r/g, '');
      var end = raw.lastIndexOf('__VDLU_END__');
      if (end < 0) throw new Error('config unreadable');
      return raw.slice(0, end).replace(/\n+$/, '');
    });
  }
  function parseConfig(raw) {
    var order = [], map = {};
    raw.split('\n').forEach(function (ln) {
      if (!ln || /^\s*#/.test(ln)) return;
      var i = ln.indexOf('='); if (i < 0) return;
      var k = ln.slice(0, i).trim(), v = ln.slice(i + 1).trim();
      if (!k) return; if (order.indexOf(k) < 0) order.push(k); map[k] = v;
    });
    return { order: order, map: map };
  }
  function readConfig() {
    return readConfigRaw().then(function (raw) { cfgCache = parseConfig(raw); return cfgCache; },
      function () { return cfgCache || { order: [], map: {} }; });
  }
  // One write at a time, each on a FRESH read, so two quick toggles never overwrite one another. The new
  // file lands by rename: the engine never reads a half-written config.
  function writeConfig(patch) {
    var job = cfgQueue.then(readConfigRaw).then(function (raw) {
      var lines = raw ? raw.split('\n') : [];
      Object.keys(patch).forEach(function (k) {
        var ln = k + '=' + String(patch[k]).replace(/[\r\n]/g, ''), at = -1;
        lines = lines.filter(function (l, i) {
          if (l.slice(0, l.indexOf('=')).trim() !== k || l.indexOf('=') < 0) return true;
          if (at >= 0) return false;                     // a duplicate of the same key
          at = i; return true;
        });
        if (at >= 0) lines[at] = ln; else lines.push(ln);
      });
      lines = lines.filter(function (l) { return l !== 'VDLUEOF'; });   // a line equal to the heredoc end would cut the file there
      var body = lines.join('\n') + '\n', F = C.vdluDir + '/config';
      // `$?` is the cat: on a full disk it leaves half a file, and that must never replace the config
      return ex('umask 077; cat > ' + q(F + '.tmp') + " << 'VDLUEOF'\n" + body + 'VDLUEOF\n[ $? = 0 ] && [ -s ' + q(F + '.tmp') + ' ] && mv -f ' + q(F + '.tmp') + ' ' + q(F) + ' || { rm -f ' + q(F + '.tmp') + '; false; }')
        .then(function () { cfgCache = parseConfig(body); return cfgCache; });
    });
    cfgQueue = job.then(function () {}, function () {});   // a failed write never blocks the next one
    return job;
  }

  // ---- persistent pending-reboot banner ----------------------------------------------------------
  function ensureBanner() {
    if (elBanner) return elBanner;
    elBanner = document.createElement('div');
    elBanner.id = 'vdlu-banner'; elBanner.className = 'vdlu-banner'; elBanner.hidden = true;
    if (document.body.firstChild) document.body.insertBefore(elBanner, document.body.firstChild);
    else document.body.appendChild(elBanner);
    return elBanner;
  }
  // Update-bar (reboot banner) control + persistence. The "x" dismissal must SURVIVE a WebUI restart, so it
  // is persisted per-module (localStorage) keyed by the dismissed target version, a LATER version re-shows
  // the bar (its version != the stored one). `silent_update` in the config suppresses the bar entirely; the
  // update still applies in the background (engine-side behavior is unchanged, this is WebUI-only chrome).
  function barKey() { return 'vdlu:' + (C.modid || 'vdlu') + ':barDismissed'; }
  function barDismissedVer() { try { return window.localStorage ? window.localStorage.getItem(barKey()) : null; } catch (e) { return null; } }
  function setBarDismissed(ver) { try { if (window.localStorage) window.localStorage.setItem(barKey(), String(ver == null ? '' : ver)); } catch (e) {} }
  function barSilent() { return truthy(((cfgCache || {}).map || {}).silent_update); }
  function showBanner(ver) {
    ensureBanner();
    if (barSilent()) { hideBanner(); return; }                                              // silent mode: no bar (update still applied)
    if (ver != null && String(barDismissedVer()) === String(ver)) { hideBanner(); return; } // dismissed earlier, persists across restarts
    elBanner.innerHTML = '<span class="vdlu-banner-ic">⚠️</span><span class="vdlu-banner-tx">' + T('bannerReboot')
      + (ver != null ? ' (v' + esc(ver) + ')' : '') + '</span>'
      + '<button class="vdlu-banner-x" type="button" data-r="bx" title="' + esc(T('close')) + '" aria-label="' + esc(T('close')) + '">&times;</button>';
    var bx = elBanner.querySelector('[data-r=bx]');
    if (bx) bx.addEventListener('click', function () { setBarDismissed(ver); hideBanner(); });
    elBanner.hidden = false;
  }
  function hideBanner() { if (elBanner) elBanner.hidden = true; }
  function refreshBanner() {
    return readJournal().then(function (j) {
      if (j && j.state === 'PENDING_REBOOT') showBanner(j.target);
      else hideBanner();
      return j;
    });
  }

  // ---- progress toast (non-blocking corner overlay) ----------------------------------------------
  function ensureToast() {
    if (elToast) return elToast;
    elToast = document.createElement('div');
    elToast.id = 'vdlu-toast'; elToast.className = 'vdlu-toast'; elToast.hidden = true;
    elToast.setAttribute('role', 'status'); elToast.setAttribute('aria-live', 'polite'); elToast.setAttribute('aria-atomic', 'false');   // announce progress/outcome to screen readers
    elToast.innerHTML =
      '<div class="vdlu-toast-hd"><span class="vdlu-toast-ttl" data-r="ttl">VDLU</span>'
      + '<button class="vdlu-toast-x" type="button" data-r="close" title="' + esc(T('close')) + '" aria-label="' + esc(T('close')) + '">&times;</button></div>'
      + '<div class="vdlu-bar"><i data-r="bar"></i></div>'
      + '<div class="vdlu-toast-ln" data-r="ln"></div>'
      + '<div class="vdlu-toast-ft" data-r="ft"></div>';
    document.body.appendChild(elToast);
    elToast.querySelector('[data-r=close]').addEventListener('click', function () { toastClosed = true; hideToast(); });
    return elToast;
  }
  function tr(name) { return elToast.querySelector('[data-r=' + name + ']'); }
  function showToast() { ensureToast(); toastClosed = false; elToast.hidden = false; }
  function hideToast() { if (elToast) elToast.hidden = true; }

  // A journal whose target is a real number <= 0 is a stale placeholder (e.g. the baseline 0 a
  // removed stub left behind). It is never a live update, so never render an "updating -> v0" UI.
  function staleTarget(j) { var t = (j && j.target != null) ? Number(j.target) : null; return t !== null && t <= 0; }

  function renderToast(j, opts) {
    ensureToast(); opts = opts || {};
    // stale v<=0 placeholder: stay idle. A live run is at target 0 until its manifest arrives, and may FAIL there.
    if (staleTarget(j) && !running && j.state !== 'ERROR') { hideToast(); return; }
    var total = Number(j && j.total) || 0, done = Number(j && j.done) || 0;
    var pct = total > 0 ? Math.max(0, Math.min(100, Math.round(done / total * 100))) : 0;
    tr('ttl').textContent = T('updating') + ' ' + (C.module || C.modid) + (j && Number(j.target) > 0 ? ' → v' + j.target : '');
    var bar = tr('bar');
    bar.style.width = pct + '%';
    elToast.classList.toggle('ind', !!opts.indeterminate && total === 0);

    elToast.classList.remove('ok', 'err', 'warn', 'info');   // clear ALL kinds (incl. 'info' from a deferred toast), else the colour sticks to the next render
    if (opts.kind) elToast.classList.add(opts.kind);

    var x = tr('close'); x.title = T('close'); x.setAttribute('aria-label', T('close'));
    var ln = tr('ln'), html;
    if (opts.line != null) {
      html = (typeof opts.line === 'function') ? opts.line() : opts.line;   // a function line re-resolves T() on re-render (applyI18n)
    } else {
      var ph = phaseLabel(j && j.phase) || stateLabel(j && j.state) || (j && j.state) || T('processing');
      var cur = (j && j.current) ? ' · ' + esc(j.current) : '';
      var by = (j && j.bytes) ? ' · ' + fmtBytes(j.bytes) : '';
      html = '<b>' + esc(ph) + '</b> ' + done + '/' + (total || '?') + cur + by;
    }

    if (ln._html !== html) { ln._html = html; ln.innerHTML = html; }

    // Reuse the buttons while the set is the same: this runs every second, and rebuilding them would drop the
    // keyboard focus and swallow a tap whose press and release straddle a repaint (Cancel).
    var ft = tr('ft'), btns = opts.buttons || [];
    var sig = btns.map(function (b) { return b.id + ':' + (b.cls || ''); }).join('|');
    if (ft._sig !== sig) {
      ft._sig = sig; ft.innerHTML = '';
      btns.forEach(function (b) {
        var el = document.createElement('button');
        el.type = 'button'; el.className = 'vdlu-btn' + (b.cls ? ' ' + b.cls : '');
        el.addEventListener('click', function () { el._on(); });
        ft.appendChild(el);
      });
    }
    btns.forEach(function (b, i) { ft.children[i].textContent = T(b.id); ft.children[i]._on = b.on; });
    lastToast = { j: j, opts: opts };   // remembered so applyI18n can re-render this toast on a language switch
    if (opts.kind || !toastClosed) showToast();   // closed by the user: progress stays closed, the outcome still shows
    if (typeof C.onState === 'function') { try { C.onState(j, opts); } catch (e) {} }
  }

  function progressButtons() {
    return [{ id: 'cancel', cls: 'ghost', on: function () { cancel(); } }];
  }

  // ---- update cycle ------------------------------------------------------------------------------
  function stopPoll() { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } pollGen++; ticking = false; baseRaw = null; }   // a new generation: whatever is still in flight is void

  function finishDone(j) {
    stopPoll(); running = false; cancelRequested = false; clearCheck();
    var v = j && j.target != null ? j.target : (lastJournal && lastJournal.target);
    var none = (j && j.phase === 'diff') || (v != null && Number(v) <= 0);   // ended at the diff: nothing was applied
    renderToast(none ? {} : (j || lastJournal || {}), {
      kind: 'ok',
      line: function () { return none ? '<b>' + esc(T('upToDate')) + '</b> · ' + esc(T('nothingNew')) : '<b>' + (v != null ? 'v' + esc(v) + ' ' + esc(T('appliedV')) : esc(T('updated'))) + '</b> · ' + esc(T('allVerified')); },
      buttons: [{ id: 'ok', cls: 'ghost', on: hideToast }]
    });
    hideBanner();
  }
  function finishReboot(j) {
    stopPoll(); running = false; cancelRequested = false; clearCheck();
    var v = j && j.target != null ? j.target : null;
    renderToast(j, {
      kind: 'ok',
      line: function () { return '<b>' + (v != null ? 'v' + esc(v) + ' ' + esc(T('appliedLive')) : esc(T('appliedShort'))) + '</b> · ' + T('needRebootSo'); },
      buttons: [{ id: 'ok', cls: 'ghost', on: hideToast }]
    });
    showBanner(v);
  }
  function finishError(j) {
    stopPoll(); running = false; cancelRequested = false;
    var err = (j && j.error) || '', known = err === 'offline' || err === 'busy';
    renderToast(j || {}, {
      kind: 'err',
      line: function () { return '<b>' + esc(T('error')) + '</b> · ' + esc(known ? T(err) : (err || T('engineFail'))); },
      buttons: [
        { id: 'retry', cls: 'ghost', on: function () { startUpdate(); } },
        { id: 'close', cls: 'ghost', on: hideToast }
      ]
    });
    hideBanner();
  }
  function finishCancelled(j) {
    stopPoll(); running = false; cancelRequested = false;
    var total = Number(j && j.total) || 0, done = Number(j && j.done) || 0;
    renderToast(j || {}, {
      kind: 'warn',
      line: function () { return '<b>' + esc(T('cancelled')) + '</b> · ' + done + '/' + (total || '?') + ' ' + esc(T('applied')) + ' · ' + esc(T('resumable')); },   // function so applyI18n re-resolves T() on a language switch
      buttons: [
        { id: 'resume', cls: 'pri', on: function () { resume(); } },
        { id: 'close', cls: 'ghost', on: hideToast }
      ]
    });
  }
  // net_policy deferred the download to the allowed network, a benign wait, NOT an error. Gentle toast,
  // resumes on the next check/boot (or a manual retry) when the device is on the right network.
  function finishDeferred(j) {
    stopPoll(); running = false; cancelRequested = false;
    renderToast(j || {}, {
      kind: 'info',
      line: function () { return '<b>' + esc(T('deferred')) + '</b> · ' + esc(deferredWhy(j && j.current)); },   // function so applyI18n re-resolves T() on a language switch
      buttons: [
        { id: 'retry', cls: 'ghost', on: function () { startUpdate(); } },
        { id: 'close', cls: 'ghost', on: hideToast }
      ]
    });
    hideBanner();
  }

  // the engine writes its reason in English: the two it has are said in the user's language, any other as it came
  function deferredWhy(c) { return !c || /^waiting for \w+ network$/.test(c) ? T('deferredSub') : c === 'module busy' ? T('deferredBusy') : c; }
  function isTerminal(st) { return st === 'DONE' || st === 'ERROR' || st === 'PENDING_REBOOT' || st === 'DEFERRED'; }

  function tick() {
    // Never overlap journal reads on a slow bridge, but do not wait for a lost answer either: past the deadline
    // the read is void (new generation) and this tick starts over.
    if (ticking) {
      if (Date.now() - tickAt < 15 * C.pollMs) return;
      pollGen++;
      if ((unreadTicks += 15) >= 60) { noAnswer(); return; }   // four reads in a row without an answer: the bridge is gone
    }
    ticking = true; tickAt = Date.now();
    var gen = pollGen;                        // every step below re-checks it: a late answer never repaints a newer state
    var live = function () { return gen === pollGen; };
    var free = function () { if (live()) ticking = false; };
    readJournal().then(function (j) { return live() ? onJournal(j, live) : null; }).then(free, free);
  }
  function onJournal(j, live) {
    if (j === undefined) {                    // unreadable this tick (partial write): keep current render, but not forever
      if (++unreadTicks >= 30) noAnswer();
      return;
    }
    unreadTicks = 0;
    if (baseRaw != null && lastRaw === baseRaw) {
      // Still the journal that was there BEFORE this launch (a previous ERROR, DEFERRED or cancelled run): not
      // an answer yet. It counts only once the engine is gone without having touched it.
      if (++baseTicks < 3) return;
      return engineRunning().then(function (alive) { 
        if (!live() || alive) return;
        var base = baseRaw; baseRaw = null;   // gone: read again, its last write may have landed after this read
        return readJournal().then(function (last) { if (live()) return (last && last.state === 'DONE' && lastRaw === base) ? (stopPoll(), explainDiff('busy')) : onJournal(last, live); });   // an untouched old DONE is not this run's success
      });
    }
    baseRaw = null;
    if (j === null) {                         // journal absent
      // Success always leaves a DONE journal. One that vanished means the engine dropped the transaction (up to
      // date, or a stale plan discarded), so it is never reported as applied: `check` tells what is true now.
      if (++emptyTicks < (lastJournal ? 2 : 8)) return;
      return engineRunning().then(function (alive) {
        if (!live()) return;
        if (alive) { emptyTicks = 0; return; }              // slow, not dead
        if (lastJournal) { stopPoll(); return explainDiff(); }
        noAnswer();
      });
    }
    emptyTicks = 0; lastJournal = j;

    if (j.state === 'ERROR' || j.error) { finishError(j); return; }
    if (j.state === 'DEFERRED') { finishDeferred(j); return; }
    if (j.state === 'PENDING_REBOOT') { finishReboot(j); return; }   // terminal state is authoritative, NOT reboot_pending (which is true from the first fetch of any .so plan)
    if (j.state === 'DONE') { finishDone(j); return; }
    if (j.cancelled === true) { finishCancelled(j); return; }

    // stale-journal guard: a journal frozen on the same values is either a slow single-blob fetch OR an
    // engine that died mid-run (killed/crashed) without a terminal state. After staleTicks the lock is the
    // arbiter: alive => keep waiting (reset), dead => surface it instead of polling "updating" forever.
    var sig = j.state + '|' + (j.phase || '') + '|' + (j.done || 0) + '|' + (j.total || 0) + '|' + (j.current || '');
    if (sig === lastSig) staleTicks++; else { staleTicks = 0; lastSig = sig; }
    if (staleTicks >= (j.state === 'DIFFING' ? 5 : 20)) {
      return engineRunning().then(function (alive) {
        if (!live()) return;
        if (alive) { staleTicks = 0; return; }
        if (j.state === 'DIFFING') { stopPoll(); return explainDiff(); }
        stopPoll(); running = false; cancelRequested = false;
        renderToast(j, { kind: 'err', line: function () { return '<b>' + esc(T('error')) + '</b> · ' + esc(T('engineFail')); }, buttons: [{ id: 'resume', cls: 'pri', on: function () { resume(); } }, { id: 'close', cls: 'ghost', on: hideToast }] });
      });
    }
    if (cancelRequested) return;              // keep the "Cancelling" toast: the journal says `cancelled` once the engine stops
    renderToast(j, { buttons: progressButtons() });
  }

  function noAnswer() {
    stopPoll(); running = false; cancelRequested = false;
    renderToast({}, { kind: 'err', line: function () { return '<b>' + esc(T('noResponse')) + '</b> · ' + esc(T('noResponseSub')); }, buttons: [{ id: 'close', cls: 'ghost', on: hideToast }] });
  }
  // Engines before 13 end a failed diff without saying why (and the engine is re-flash only, so a newer widget
  // meets them): `check` runs the same diff and does report the reason.
  function explainDiff(hint) {
    return check().then(function (r) {
      if (r && r.ok !== false && !r.update) finishDone({ target: 0 });
      else finishError({ error: r && (r.error === 'offline' || r.error === 'busy') ? r.error : (hint || '') });
    }, function () { finishError({ error: hint || '' }); });
  }

  function startPoll() {
    var base = baseRaw;
    stopPoll(); baseRaw = base; baseTicks = 0; emptyTicks = 0; staleTicks = 0; unreadTicks = 0; lastSig = null;
    pollTimer = setInterval(tick, C.pollMs);
    tick();
  }

  // Launch `run`/`resume` detached. The same command drops a cancel request left by an earlier transaction
  // (it would abort this one) and returns the journal as it was, so the poll can tell old from new.
  function launch(verb) {
    var J = q(C.vdluDir + '/journal.json');
    return ex('rm -f ' + q(C.vdluDir + '/cancel') + '; if [ -e ' + J + ' ]; then cat ' + J + ' 2>/dev/null; else echo __VDLU_ABSENT__; fi; ('
      + envPrefix() + engine() + ' ' + verb + ' >/dev/null 2>&1 &)').then(function (out) {
      out = String(out).trim();
      baseRaw = out && out !== '__VDLU_ABSENT__' ? out : null;
      startPoll();
    }, function (err) {
      if (err !== 'timeout') throw err;
      baseRaw = null; startPoll();            // the answer was lost, not the launch: let the journal tell
    });
  }
  // Toolchain first, then `go`, unless the user cancelled while it was being prepared (the engine never starts).
  function prepare(go) {
    var g = ++prepGen; preparing = true;
    return ensureToolchain().then(function () {
      if (g !== prepGen) return;
      preparing = false; return go();
    }, function (err) {
      if (g !== prepGen) return;
      preparing = false; running = false;
      renderToast({}, { kind: 'err', line: function () { return '<b>' + esc(T('bootstrapFail')) + '</b> · ' + esc(err && err.message ? err.message : err); }, buttons: [{ id: 'close', cls: 'ghost', on: hideToast }] });
    });
  }
  function cancelledEarly() {
    prepGen++; preparing = false;
    running = false; cancelRequested = false;
    renderToast({}, { kind: 'warn', line: function () { return '<b>' + esc(T('cancelled')) + '</b>'; }, buttons: [{ id: 'close', cls: 'ghost', on: hideToast }] });
  }

  // ---- fetch-bootstrap of the toolchain (webview-TLS approach for slim modules) ------------------
  // Slim modules ship NO curl. On the first https update, the WebUI (webview TLS) downloads the static
  // curl + the SIGNED tools-manifest, writes them to $VDLU_DIR/.work, and the engine's `install-tool`
  // verifies the manifest signature (ed25519-mini) AND the binary hash BEFORE adopting it into Tier-2
  // ($VDLU_DIR/tools/<abi>). Persisted there, it survives module updates: never re-fetched. A file://
  // (private/staging) source needs no curl, so this is a no-op there. The webview `fetch()` is just
  // transport, trust comes from the on-device signature/hash check, never from the download.
  var _abi = null;
  function curAbi() {
    if (_abi != null) return Promise.resolve(_abi);
    return ex('getprop ro.product.cpu.abi').then(function (o) { _abi = String(o || '').trim(); return _abi; }, function () { return ''; });
  }
  function deriveToolsFeed(src) {
    if (C.toolsSource) return C.toolsSource;
    if (!src) return '';
    return String(src).replace(/\/+$/, '').replace(/\/[^/]*$/, '/vdlu-tools');
  }
  function b64(u8) { var s = '', i; for (i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s); }
  function writeB64Chunked(path, u8) {
    var CH = 49152, p = ex('umask 022; rm -f ' + q(path) + ' && mkdir -p ' + q(path.replace(/\/[^/]*$/, '')));
    for (var off = 0; off < u8.length; off += CH) {
      // Yield to the event loop after each chunk write, so a non-yielding ksu.exec cannot monopolise the
      // WebView thread across a whole binary (~20 writes for curl): the UI stays interactive (tabs, repaint)
      // during the one-time toolchain bootstrap. The download itself is already async (browser fetch()).
      (function (slice) {
        p = p.then(function () { return ex('umask 022; printf %s ' + q(b64(slice)) + ' | base64 -d >> ' + q(path)); })
             .then(function () { return new Promise(function (r) { setTimeout(r, 0); }); });
      })(u8.subarray(off, off + CH));
    }
    return p;
  }
  function httpGet(url, binary) {
    if (typeof fetch !== 'function') return Promise.reject(new Error('no fetch() in this webview'));
    var ac = typeof AbortController === 'function' ? new AbortController() : null, t;
    var late = new Promise(function (_, no) { t = setTimeout(function () { if (ac) ac.abort(); no(new Error('timeout: ' + url)); }, binary ? 120000 : 20000); });
    var got = fetch(url, { cache: 'no-store', signal: ac ? ac.signal : undefined }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + url);
      return binary ? r.arrayBuffer() : r.text();
    });
    var end = function () { clearTimeout(t); };
    got.then(end, end);
    return Promise.race([got, late]);
  }
  function bootstrapTool(abi, cfg) {
    var feed = deriveToolsFeed((cfg.map || {}).tools_source || (cfg.map || {}).source);
    if (!feed) return Promise.reject(new Error('no tools_source'));
    feed = feed.replace(/\/+$/, '');
    var work = C.vdluDir + '/.work';
    var mine = { indeterminate: true, line: function () { return '<b>' + esc(T('bootstrapping')) + '</b> · ' + esc(T('bootstrapSub')); }, buttons: running ? progressButtons() : [] };
    // never over a verdict the user is reading (a cancel while this was being prepared)
    if (running || !lastToast || !lastToast.opts.kind || elToast.hidden) renderToast({}, mine);
    // a check has no toast of its own to replace this one: take it down when the download ends
    var clear = function () { if (!running && lastToast && lastToast.opts === mine) hideToast(); };
    return httpGet(feed + '/tools-manifest.json', false).then(function (tm) {
      return ex('umask 022; mkdir -p ' + q(work) + ' && printf %s ' + q(btoa(unescape(encodeURIComponent(String(tm))))) + ' | base64 -d > ' + q(work + '/tools-manifest.json'));
    }).then(function () {
      return httpGet(feed + '/' + abi + '/curl', true);
    }).then(function (buf) {
      return writeB64Chunked(work + '/tool.' + abi, new Uint8Array(buf));
    }).then(function () {
      return ex(envPrefix() + engine() + ' install-tool ' + q(abi) + ' 2>&1');
    }).then(function (o) { clear(); return o; }, function (e) { clear(); throw e; });
  }
  function ensureToolchain() {                // shared: two bootstraps would append to the same file
    if (toolFlight) return toolFlight;
    var done = function () { toolFlight = null; };
    toolFlight = prepareToolchain();
    toolFlight.then(done, done);
    return toolFlight;
  }
  function prepareToolchain() {
    return readConfig().then(function (cfg) {
      var src = (cfg.map || {}).source || '';
      if (src.indexOf('file://') === 0) return true;      // local staging: no curl needed
      return curAbi().then(function (abi) {
        if (!abi) return true;                             // unknown ABI: let the engine try
        // curl already available? Tier-2 (slim bootstrap), OR the host module's own bin/<abi> (a host
        // module may bundle curl/restic/rclone for its OWN features, VDLU reuses it), OR system.
        var probe = '{ [ -x ' + q(C.vdluDir + '/tools/' + abi + '/curl') + ' ] || [ -x ' + q(C.moduleDir + '/bin/' + abi + '/curl') + ' ] || command -v curl >/dev/null 2>&1 ; } && echo Y || echo N';
        return ex(probe).then(function (o) {
          if (String(o).trim() === 'Y') return true;       // present (Tier-2 / bundled / system), no bootstrap
          return bootstrapTool(abi, cfg);
        });
      });
    });
  }

  function startUpdate() {
    if (running) { showToast(); return Promise.resolve(); }
    running = true; cancelRequested = false; lastJournal = null;
    renderToast({ target: null, total: 0, done: 0 }, { indeterminate: true, line: function () { return '<b>' + esc(T('starting')) + '</b>'; }, buttons: progressButtons() });
    return prepare(doStartUpdate);
  }

  function doStartUpdate() {
    return launch('run').then(null, function (err) {
      running = false;
      renderToast({}, { kind: 'err', line: function () { return '<b>' + esc(T('startFail')) + '</b> · ' + esc(err); }, buttons: [{ id: 'close', cls: 'ghost', on: hideToast }] });
    });
  }

  function cancel() {
    if (preparing) { cancelledEarly(); return Promise.resolve(); }
    cancelRequested = true;
    renderToast(lastJournal || {}, { line: function () { return '<b>' + esc(T('cancelling')) + '</b> · ' + esc(T('cancellingSub')); }, buttons: [] });
    return ex('umask 022; touch ' + q(C.vdluDir + '/cancel')).then(function () {}, function () { cancelRequested = false; });   // not requested after all: the next tick offers Cancel again
  }

  function resume() {
    if (running) { showToast(); return Promise.resolve(); }
    running = true; cancelRequested = false;
    renderToast(lastJournal || {}, { indeterminate: !(lastJournal && lastJournal.total), line: function () { return '<b>' + esc(T('resuming')) + '</b>'; }, buttons: progressButtons() });
    return prepare(function () {
      return launch('resume').then(null, function (err) {
        running = false;
        renderToast({}, { kind: 'err', line: function () { return '<b>' + esc(T('resumeFail')) + '</b> · ' + esc(err); }, buttons: [{ id: 'close', cls: 'ghost', on: hideToast }] });
      });
    });
  }

  // 2>&1 merges the engine's stderr log with its stdout JSON; pick the LAST JSON object line so a
  // trailing diagnostic can never shadow the result (the engine always emits one, even on failure).
  function lastJsonLine(out) {
    var lines = String(out).trim().split('\n').filter(function (l) { return l.trim(); });
    for (var i = lines.length - 1; i >= 0; i--) { if (/^\s*\{/.test(lines[i])) return lines[i]; }
    return '';
  }

  // The check must NOT block the WebView. Some managers' ksu.exec does not yield the UI thread, so a
  // FOREGROUND check (a network round-trip) froze the whole WebUI (tabs dead, nothing repaints) until it
  // returned. Run it in the BACKGROUND writing the result atomically (tmp then mv, so a poll never reads a
  // half-written file), then poll that file -- the same non-blocking model `run` already uses. The UI stays
  // interactive throughout. Widget-only: the engine already prints the JSON result on `check`.
  function check() {
    if (checkFlight) return checkFlight;                 // auto-open and the button share one check: two would race on check.json
    var done = function () { checkFlight = null; };
    checkFlight = runCheck();
    checkFlight.then(done, done);
    return checkFlight;
  }
  function runCheck() {
    return ensureToolchain().then(function () {
      var f = C.vdluDir + '/check.json';
      var cmd = 'rm -f ' + q(f) + ' ' + q(f + '.tmp') + ' 2>/dev/null; umask 022; ( ( '
        + envPrefix() + engine() + ' check >' + q(f + '.tmp') + ' 2>&1; mv -f ' + q(f + '.tmp') + ' ' + q(f)
        + ' ) & ) ; echo started';
      return ex(cmd).then(function () { return pollCheckFile(f); });
    });
  }

  function pollCheckFile(f) {
    return new Promise(function (resolve, reject) {
      var tries = 0, lost = 0, max = 180;                          // pollMs=1000 => ~3 min: a loaded device takes 90 s; the engine check self-caps its fetch
      (function tick() {
        ex('cat ' + q(f) + ' 2>/dev/null').then(function (out) {
          var raw = String(out || '').trim(); lost = 0;
          if (!raw) { if (++tries > max) reject(new Error(T('checkFail'))); else setTimeout(tick, C.pollMs); return; }
          ex('rm -f ' + q(f) + ' 2>/dev/null').then(null, function () {});   // consume the one-shot result file
          var r; try { r = JSON.parse(lastJsonLine(raw)); } catch (e) { reject(new Error(raw || T('checkFail'))); return; }
          resolve(r);
        }, function (e) {
          lost = e === 'timeout' ? lost + 1 : 0;          // no file yet is an answer; four reads in a row without one: the bridge is gone
          if (lost >= 4) reject(new Error(T('noResponse')));
          else if (++tries > max) reject(new Error(T('checkFail'))); else setTimeout(tick, C.pollMs);
        });
      })();
    });
  }

  // ---- "Updates" tab/panel -----------------------------------------------------------------------
  function mountUpdatesPanel(el) {
    panelEl = typeof el === 'string' ? document.getElementById(el) : el;
    if (!panelEl) return;
    panelEl.classList.add('vdlu-panel');
    panelEl.innerHTML =
      '<div class="vdlu-sec">'
      + '  <div class="vdlu-row vdlu-actions">'
      + '    <button class="vdlu-btn pri" type="button" data-a="check">' + esc(T('checkBtn')) + '</button>'
      + '    <button class="vdlu-btn" type="button" data-a="run">' + esc(T('updateNow')) + '</button>'
      + '  </div>'
      + '  <div class="vdlu-result" data-a="result" role="status" hidden></div>'
      + '</div>'
      + '<div class="vdlu-sec">'
      + '  <div class="vdlu-sec-ttl">' + esc(T('automation')) + '</div>'
      + '  <div class="vdlu-tg"><div class="vdlu-tg-tx"><b>' + esc(T('onOpen')) + '</b><small>' + T('onOpenSub') + '</small></div>'
      + '    <span class="vdlu-sw" data-cfg="auto_on_webui_open" role="switch" tabindex="0" aria-checked="false" aria-label="' + esc(T('onOpen')) + '"></span></div>'
      + '  <div class="vdlu-tg"><div class="vdlu-tg-tx"><b>' + esc(T('onReboot')) + '</b><small>' + T('onRebootSub') + '</small></div>'
      + '    <span class="vdlu-sw" data-cfg="auto_on_reboot" role="switch" tabindex="0" aria-checked="false" aria-label="' + esc(T('onReboot')) + '"></span></div>'
      + '  <div class="vdlu-tg"><div class="vdlu-tg-tx"><b>' + esc(T('silentUpdate')) + '</b><small>' + T('silentUpdateSub') + '</small></div>'
      + '    <span class="vdlu-sw" data-cfg="silent_update" role="switch" tabindex="0" aria-checked="false" aria-label="' + esc(T('silentUpdate')) + '"></span></div>'
      + '  <label class="vdlu-fld"><span>' + esc(T('bootRetryEvery')) + '</span><input class="vdlu-num" data-cfg="boot_retry_interval" data-def="30" type="number" min="5" step="5" inputmode="numeric"></label>'
      + '  <label class="vdlu-fld"><span>' + esc(T('bootRetryUpTo')) + '</span><input class="vdlu-num" data-cfg="boot_retry_minutes" data-def="0" type="number" min="0" step="1" inputmode="numeric"></label>'
      + '  <div class="vdlu-hint">' + esc(T('bootRetryHint')) + '</div>'
      + '</div>'
      + '<div class="vdlu-sec">'
      + '  <div class="vdlu-sec-ttl">' + esc(T('source')) + '</div>'
      + '  <label class="vdlu-fld"><span>source</span><input class="vdlu-inp" data-cfg="source" type="text" inputmode="url" spellcheck="false" placeholder="' + esc(T('srcPlaceholder')) + '"></label>'
      + '  <label class="vdlu-fld"><span>channel</span><select class="vdlu-sel" data-cs data-cfg="channel"><option value="stable">stable</option><option value="canary">canary</option></select></label>'
      + '  <label class="vdlu-fld"><span>profile</span><select class="vdlu-sel" data-cs data-cfg="profile"><option value="hardened">hardened</option></select></label>'
      + '  <label class="vdlu-fld"><span>' + esc(T('netPolicy')) + '</span><select class="vdlu-sel" data-cs data-cfg="net_policy"><option value="any">' + esc(T('netAny')) + '</option><option value="wifi">' + esc(T('netWifi')) + '</option><option value="mobile">' + esc(T('netMobile')) + '</option></select></label>'
      + '  <button class="vdlu-btn" type="button" data-a="save" hidden>' + esc(T('saveSource')) + '</button>'
      + '  <div class="vdlu-hint" data-a="saved" hidden>' + esc(T('savedDot')) + '</div>'
      + '</div>';

    panelEl.querySelector('[data-a=check]').addEventListener('click', doCheck);
    panelEl.querySelector('[data-a=run]').addEventListener('click', function () { startUpdate(); });
    panelEl.querySelector('[data-a=save]').addEventListener('click', doSaveSource);

    var swTaps = {};
    var swToggle = function (sw) {
      var k = sw.getAttribute('data-cfg'), on = !sw.classList.contains('on'), tap = swTaps[k] = (swTaps[k] || 0) + 1;
      paintSw(sw, on);
      var p = {}; p[k] = on ? '1' : '0';
      // painted again on both ends: a config read that was in flight may have repainted the switch meanwhile.
      // Only by the latest tap: an earlier write landing late must not paint over what the user asked since.
      writeConfig(p).then(function () { if (tap === swTaps[k]) paintSw(sw, on); toastMsg(T('savedToast')); if (k === 'silent_update') refreshBanner(); }, function () { if (tap === swTaps[k]) paintSw(sw, cfgCache ? truthy(cfgCache.map[k]) : !on); toastMsg(T('saveFail')); });
    };
    [].forEach.call(panelEl.querySelectorAll('.vdlu-sw'), function (sw) {
      sw.addEventListener('click', function () { swToggle(sw); });
      sw.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); swToggle(sw); } });
    });
    [].forEach.call(panelEl.querySelectorAll('.vdlu-fld [data-cfg]:not(.vdlu-num)'), function (f) {
      var markDirty = function () { srcEdits[f.getAttribute('data-cfg')] = f.value; panelEl.querySelector('[data-a=save]').hidden = false; panelEl.querySelector('[data-a=saved]').hidden = true; };
      f.addEventListener('input', markDirty); f.addEventListener('change', markDirty);
    });
    // numeric config fields (boot retry) save immediately on change, like the toggles; revert on bad input.
    [].forEach.call(panelEl.querySelectorAll('.vdlu-num[data-cfg]'), function (n) {
      n.addEventListener('change', function () {
        var k = n.getAttribute('data-cfg'), v = String(n.value).trim();
        var mn = parseInt(n.getAttribute('min') || '0', 10);
        var back = function () { var c = (cfgCache || { map: {} }).map[k]; n.value = c != null ? c : (n.getAttribute('data-def') || ''); };   // the saved value, or what the engine assumes
        if (!/^\d+$/.test(v) || parseInt(v, 10) < mn) { back(); return; }   // reject below the field's documented min, not just non-numeric
        var p = {}; p[k] = v;
        writeConfig(p).then(function () { toastMsg(T('savedToast')); }, function () { back(); toastMsg(T('saveFail')); });
      });
    });

    if (checking) showSearching(); else if (lastCheck) renderCheckResult(lastCheck.r, lastCheck.err);
    if (cfgCache) fillPanelFromConfig(cfgCache);          // a remount (language switch) shows the known values at once
    return cfgQueue.then(readConfig).then(fillPanelFromConfig);   // after any write still on its way
  }
  function paintSw(sw, on) { sw.classList.toggle('on', on); sw.classList.toggle('off', !on); sw.setAttribute('aria-checked', on ? 'true' : 'false'); }

  function fillPanelFromConfig(cfg) {
    if (!panelEl) return;
    var m = (cfg || cfgCache || { map: {} }).map;
    // profile: the UI offers `hardened` only. `trusted` (signature best-effort, for private file:///SSH
    // feeds) is NOT user-selectable - one click would downgrade a public root module to accept unsigned,
    // MITM-able manifests (RCE). If the shipped config IS already trusted (a private feed), surface the
    // value so the panel reflects reality and a save never silently flips it to hardened.
    var profSel = panelEl.querySelector('select[data-cfg=profile]');
    if (profSel) {
      var hasOpt = [].some.call(profSel.options, function (o) { return o.value === 'trusted'; });
      var isTrusted = String(m.profile == null ? '' : m.profile).trim() === 'trusted';
      if (isTrusted && !hasOpt) {
        var o = document.createElement('option'); o.value = 'trusted'; o.textContent = 'trusted';
        profSel.insertBefore(o, profSel.firstChild);
      } else if (!isTrusted && hasOpt) {
        [].forEach.call(profSel.querySelectorAll('option[value=trusted]'), function (x) { x.parentNode.removeChild(x); });
      }
    }
    [].forEach.call(panelEl.querySelectorAll('.vdlu-sw[data-cfg]'), function (sw) {
      paintSw(sw, truthy(m[sw.getAttribute('data-cfg')]));
    });
    [].forEach.call(panelEl.querySelectorAll('.vdlu-fld [data-cfg]'), function (f) {
      var k = f.getAttribute('data-cfg'), v = k in srcEdits ? srcEdits[k] : m[k];
      if (v == null) v = f.getAttribute('data-def');      // what the engine assumes when the key is absent
      if (v == null) return;
      if (f.tagName === 'SELECT' && v && ![].some.call(f.options, function (o) { return o.value === v; })) {
        var extra = document.createElement('option'); extra.value = extra.textContent = v; f.appendChild(extra);   // a value set by hand: show it, never blank it on save
      }
      f.value = v;
    });
    if (Object.keys(srcEdits).length) panelEl.querySelector('[data-a=save]').hidden = false;
    // cs-dropdown ($SHARED): enhance the <select>s after values are set; guarded for a build without the shared file yet
    if (typeof csEnhance === 'function') {
      [].forEach.call(panelEl.querySelectorAll('select.vdlu-sel'), function (s) { csEnhance(s, 'vdlu-sel'); });
    }
  }
  function truthy(v) { v = String(v == null ? '' : v).trim().toLowerCase(); return v === '1' || v === 'true' || v === 'on' || v === 'yes'; }

  function fileKey(n) {                                   // Slavic languages and Arabic have a form for "a few"
    var c = n === 1 ? 'one' : 'other';
    try { c = new Intl.PluralRules(document.documentElement.lang || 'en').select(n); } catch (e) {}
    return c === 'one' ? 'fileOne' : (c === 'few' || c === 'two') ? 'fileFew' : 'fileMany';
  }
  function clearCheck() {                                 // the installed version changed: an older "update available" is void
    lastCheck = null;
    var box = panelEl && panelEl.querySelector('[data-a=result]'); if (box) box.hidden = true;
  }
  function renderCheckResult(r, err) {
    lastCheck = { r: r, err: err };                       // shown again if the panel mounts later or changes language
    if (!panelEl) return;                               // no panel mounted: stay quiet (auto-open)
    var box = panelEl.querySelector('[data-a=result]');
    if (!box) return;
    box.hidden = false; box.className = 'vdlu-result';
    if (err) { box.classList.add('err'); box.innerHTML = '<b>' + esc(T('checkFail')) + '</b><br>' + esc(err && err.message ? err.message : err); return; }
    if (r && r.ok === false) { box.classList.add('err'); box.innerHTML = '<b>' + esc(r.error === 'offline' ? T('offline') : r.error === 'busy' ? T('busy') : T('checkFail')) + '</b>'; return; }
    if (r.ahead) { box.classList.add('ok'); box.innerHTML = '<b>' + esc(T('ahead')) + '</b> · ' + esc(T('aheadSub')) + (r.from != null ? ' (v' + esc(r.from) + (r.to != null ? ' &gt; v' + esc(r.to) : '') + ')' : ''); return; }
    if (!r.update) { box.classList.add('ok'); box.innerHTML = '<b>' + esc(T('upToDate')) + '</b> · ' + esc(T('nothingNew')) + (r.from != null ? ' (v' + esc(r.from) + ')' : ''); return; }
    box.classList.add('upd');
    box.innerHTML = '<b>' + esc(T('updateAvail')) + '</b><br>'
      + (r.from != null ? 'v' + esc(r.from) + ' → ' : esc(T('install')) + ' → ') + 'v' + esc(r.to)
      + ' · ' + esc(r.fetch) + ' ' + esc(T(fileKey(Number(r.fetch))))
      + (r.reboot ? ' · <span class="vdlu-tag">' + esc(T('requiresReboot')) + '</span>' : '')
      + '<div class="vdlu-row" style="margin-top:10px"><button class="vdlu-btn pri" type="button" data-a="run2">' + esc(T('updateNow')) + '</button></div>';
    var b = box.querySelector('[data-a=run2]'); if (b) b.addEventListener('click', function () { startUpdate(); });
  }
  function showSearching() {
    var box = panelEl.querySelector('[data-a=result]');
    box.hidden = false; box.className = 'vdlu-result'; box.innerHTML = '<span class="vdlu-spin"></span> ' + esc(T('searching'));
  }
  function doCheck() {
    if (!panelEl || checking) return;                    // guard re-entrancy: a double-click would race two checks on check.json -> spurious failure
    checking = true; showSearching();
    var gen = srcGen, end = function (r, e) {
      checking = false;
      if (gen !== srcGen) doCheck(); else renderCheckResult(r, e);   // the source changed meanwhile: ask the new one
    };
    check().then(function (r) { end(r); }, function (e) { end(null, e); });
  }
  // auto_on_webui_open: quiet check first; the persistent progress toast (and auto-apply) only when a real
  // download will happen (update && fetch>0). Otherwise the result shows inline in the panel, no toast left.
  function autoUpdate(waiting) {
    var gen = srcGen;
    return check().then(function (r) {
      if (gen !== srcGen) return autoUpdate(waiting);   // the source changed meanwhile: ask the new one
      if (running) return;                              // the user started one meanwhile: its toast is not ours to touch
      if (r.update && (waiting || Number(r.fetch) > 0)) { startUpdate(); return; }
      renderCheckResult(r);                             // the toast is left alone: it may hold the verdict of an update the user ran meanwhile
    }, function (e) {
      if (gen !== srcGen) return autoUpdate(waiting);
      if (running) return;
      renderCheckResult(null, e);
    });
  }

  // Only what the user edited is written: a field still at its placeholder (config not read yet, or unreadable)
  // must never overwrite the real `source` or `profile`.
  function doSaveSource() {
    var p = {}, sent = srcEdits;
    Object.keys(sent).forEach(function (k) { p[k] = String(sent[k]).trim(); });
    srcEdits = {};
    writeConfig(p).then(function () {
      var dirty = Object.keys(srcEdits).length > 0;       // edited again while saving
      panelEl.querySelector('[data-a=save]').hidden = !dirty;
      panelEl.querySelector('[data-a=saved]').hidden = dirty;
      srcGen++; clearCheck();                             // it was about the previous source or channel
      if (checking) showSearching();
      toastMsg(T('sourceSaved'));
    }, function () {
      Object.keys(sent).forEach(function (k) { if (!(k in srcEdits)) srcEdits[k] = sent[k]; });
      toastMsg(T('saveFail'));
    });
  }

  // ---- host load entry ---------------------------------------------------------------------------
  function onWebUIOpen() {
    ensureBanner();
    return readConfig().then(function (cfg) {
      return readJournal().then(function (j) {
        // A target<=0 journal is a stale placeholder (removed stub's baseline 0): treat as no
        // transaction, never banner/resume a bogus v0; let autoUpdate run as a clean idle state.
        var stale = staleTarget(j);
        lastJournal = (j && !stale) ? j : null;
        if (j && !isTerminal(j.state)) {
          return engineRunning().then(function (alive) {
            if (!alive) { offerResume(j, stale, cfg); return j; }
            running = true; startPoll(); return j;        // a boot/previous-session run is still working: follow it
          });
        }
        if (!stale && j && j.state === 'PENDING_REBOOT') showBanner(j.target);
        autoOpen(cfg, !!j && j.state === 'DEFERRED');   // a deferred one is downloaded already (fetch 0) and only waits for a trigger
        return j;
      });
    });
  }
  function autoOpen(cfg, waiting) { if (truthy((cfg.map || {}).auto_on_webui_open)) autoUpdate(waiting); }
  function offerResume(j, stale, cfg) {
    if (stale) { autoOpen(cfg); return; }
    renderToast(j, {                                      // non-terminal transaction left by a previous session/boot
      kind: 'warn',
      line: function () { return '<b>' + esc(T('pendingUpdate')) + '</b> · ' + (Number(j.done) || 0) + '/' + (Number(j.total) || '?') + ' · ' + esc(T('resumable')); },
      buttons: [{ id: 'resume', cls: 'pri', on: function () { resume(); } }, { id: 'notNow', cls: 'ghost', on: hideToast }]
    });
  }

  // Runtime language switch: the host shell/i18n calls this when the UI language changes. Re-merges the
  // strings into the active table and RE-RENDERS every visible surface (config panel, reboot banner, live
  // toast) so the widget follows the new language WITHOUT a re-init or a page reload. Idempotent.
  function applyI18n(dict) {
    if (dict) {                                           // the dict is a whole language: start from English, or {} (= English) and missing keys keep the previous one
      Object.keys(DEFAULT_I18N).forEach(function (k) { I[k] = DEFAULT_I18N[k]; });
      Object.keys(dict).forEach(function (k) { if (dict[k] != null) I[k] = dict[k]; });
    }
    if (panelEl) mountUpdatesPanel(panelEl);                                                   // panel re-built with fresh T(), unsaved edits included
    refreshBanner();                                                                           // reboot banner re-translated if shown
    if (elToast && !elToast.hidden && lastToast) renderToast(lastToast.j, lastToast.opts);     // live toast re-rendered (function lines re-resolve T())
    return window.VDLU;
  }

  function init(opts) {
    opts = opts || {};
    if (opts.i18n) { Object.keys(opts.i18n).forEach(function (k) { if (opts.i18n[k] != null) I[k] = opts.i18n[k]; }); }
    Object.keys(opts).forEach(function (k) { if (k !== 'i18n' && opts[k] != null) C[k] = opts[k]; });
    if (!opts.module && opts.modid) C.module = opts.modid;
    ensureBanner();
    return window.VDLU;
  }

  window.VDLU = {
    init: init,
    applyI18n: applyI18n,
    onWebUIOpen: onWebUIOpen,
    mountUpdatesPanel: mountUpdatesPanel,
    check: check,
    startUpdate: startUpdate,
    cancel: cancel,
    resume: resume,
    refreshBanner: refreshBanner,
    readConfig: readConfig,
    writeConfig: writeConfig,
    i18n: DEFAULT_I18N,
    _config: C
  };
})();
