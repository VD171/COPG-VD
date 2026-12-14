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
// ======================================================================
//  webui/i18n.js :: canonical WebUI i18n engine (SSOT).
//
//  Vendored into each module's webroot. The logic is byte-identical across
//  modules; the module's own banner header replaces this one on vendor, and
//  webui-parity.sh compares banner-stripped. No per-module content lives here:
//  the localStorage namespace is window.__WEBUI_NS (set by the module's boot
//  script before this file loads), and the English fallback is window.__I18N_EN
//  (lang/en.js, loaded first).
//
//  Features: ${var} named interpolation, data-i18n / data-i18n-ph / data-i18n-title,
//  RTL direction (ar/fa), flash-free paint from localStorage cache (primeFromCache)
//  before the async refetch, language detect+persist (legacy in->id, iw->he).
//
//  SPDX-License-Identifier: Apache-2.0
//  Licensed under the Apache License, Version 2.0; a copy is at
//  http://www.apache.org/licenses/LICENSE-2.0
//
//  Identity-neutral: this shared engine carries no account name.
// ======================================================================
(function (w) {
  "use strict";
  var NS = w.__WEBUI_NS || "webui";
  var AVAILABLE = ["en", "ar", "cs", "de", "es", "fa", "fr", "hi", "id", "it", "ja",
                   "ko", "nl", "pl", "pt", "ru", "sv", "th", "tr", "uk", "vi", "zh"];
  var RTL = { ar: 1, fa: 1 };
  var EN = w.__I18N_EN || {};
  var strings = Object.assign({}, EN);

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function t(key, vars) {
    var s = strings[key] != null ? strings[key] : (EN[key] != null ? EN[key] : key);
    if (vars) for (var k in vars) s = s.split("${" + k + "}").join(vars[k]);
    return s;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (e) { e.textContent = t(e.getAttribute("data-i18n")); });
    root.querySelectorAll("[data-i18n-ph]").forEach(function (e) { e.setAttribute("placeholder", t(e.getAttribute("data-i18n-ph"))); });
    root.querySelectorAll("[data-i18n-title]").forEach(function (e) { e.setAttribute("title", t(e.getAttribute("data-i18n-title"))); });
    // Notify embedded widgets (e.g. the VDLU updater) that the language repainted, so they re-render
    // their own nodes without a re-init. Full-document apply only (a scoped root apply is a sub-paint).
    // A module's glue listens and maps the shell strings to the widget: e.g.
    //   document.addEventListener("webui:i18n-applied", function(){ if (window.VDLU) VDLU.applyI18n(vdluStrings()); });
    if (root === document) { try { document.dispatchEvent(new CustomEvent("webui:i18n-applied")); } catch (e) {} }
  }

  function setDir(code) {
    var el = document.documentElement;
    el.setAttribute("lang", code);
    el.setAttribute("dir", RTL[code] ? "rtl" : "ltr");
  }

  function detect() {
    var last = lsGet(NS + "_i18n_last");
    if (last && (last === "en" || AVAILABLE.indexOf(last) >= 0)) return last;
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (n === "in") n = "id";
    if (n === "iw") n = "he";
    return AVAILABLE.indexOf(n) >= 0 ? n : "en";
  }

  function set(code) {
    if (code === "en" || AVAILABLE.indexOf(code) < 0) {
      strings = Object.assign({}, EN); setDir("en"); lsSet(NS + "_i18n_last", "en"); apply();
      return Promise.resolve();
    }
    var cached = lsGet(NS + "_i18n_" + code);
    if (cached) { try { strings = Object.assign({}, EN, JSON.parse(cached)); setDir(code); apply(); } catch (e) {} }
    return fetch("lang/" + code + ".json", { cache: "no-store" }).then(function (r) { return r.json(); })
      .then(function (j) {
        strings = Object.assign({}, EN, j); setDir(code);
        lsSet(NS + "_i18n_" + code, JSON.stringify(j)); lsSet(NS + "_i18n_last", code); apply();
      })
      .catch(function () { if (!cached) { strings = Object.assign({}, EN); setDir("en"); apply(); } });
  }

  function primeFromCache() {
    var last = lsGet(NS + "_i18n_last");
    if (!last || last === "en" || AVAILABLE.indexOf(last) < 0) return;
    var cached = lsGet(NS + "_i18n_" + last);
    if (cached) { try { strings = Object.assign({}, EN, JSON.parse(cached)); setDir(last); apply(); } catch (e) {} }
  }

  function init(code) { return set(code || detect()); }

  w.I18N = {
    AVAILABLE: AVAILABLE, RTL: RTL,
    t: t, apply: apply, set: set, init: init, primeFromCache: primeFromCache, detect: detect
  };
})(window);
