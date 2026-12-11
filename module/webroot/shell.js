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

(function (w) {
  "use strict";
  var NS = w.__WEBUI_NS || "webui";
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var THEME_ORDER = ["auto", "dark", "light"];
  function getTheme() { return lsGet(NS + "_theme") || "dark"; }
  function applyTheme(mode) {
    if (mode !== "auto" && mode !== "light" && mode !== "dark") mode = "dark";
    document.documentElement.setAttribute("data-theme", mode); lsSet(NS + "_theme", mode); return mode;
  }
  function effectiveTheme() {
    var m = document.documentElement.getAttribute("data-theme");
    if (m === "auto") return (w.matchMedia && matchMedia("(prefers-color-scheme: light)").matches) ? "light" : "dark";
    return m === "light" ? "light" : "dark";
  }
  function cycleTheme() { return applyTheme(THEME_ORDER[(THEME_ORDER.indexOf(getTheme()) + 1) % THEME_ORDER.length]); }

  function clampScale(n) { n = Number(n); if (isNaN(n)) return 1; return Math.max(0.85, Math.min(1.2, n)); }
  function getScale() {
    var v = lsGet(NS + "_density");
    if (v == null || v === "") return 1;
    if (v === "compact") return 0.85; if (v === "default") return 1; if (v === "large") return 1.15;
    return clampScale(v);
  }
  function applyScale(scale) {
    scale = clampScale(scale);
    document.documentElement.style.setProperty("--ui-scale", String(scale)); lsSet(NS + "_density", String(scale)); return scale;
  }

  function getAccent() { return lsGet(NS + "_accent") || ""; }
  function applyAccent(c) {
    var el = document.documentElement;
    if (c) { el.style.setProperty("--accent", c); lsSet(NS + "_accent", c); }
    else { el.style.removeProperty("--accent"); lsSet(NS + "_accent", ""); }
  }

  // Language label "localized / native" via Intl.DisplayNames, with a static endonym fallback.
  var ENDONYM = { en: "English", ar: "العربية", cs: "Čeština", de: "Deutsch", es: "Español",
    fa: "فارسی", fr: "Français", hi: "हिन्दी", id: "Indonesia", it: "Italiano", ja: "日本語",
    ko: "한국어", nl: "Nederlands", pl: "Polski", pt: "Português", ru: "Русский", sv: "Svenska",
    th: "ไทย", tr: "Türkçe", uk: "Українська", vi: "Tiếng Việt", zh: "中文" };
  function langLabel(code, inLocale) {
    try {
      var loc = new Intl.DisplayNames([inLocale || code], { type: "language" }).of(code);
      var nat = new Intl.DisplayNames([code], { type: "language" }).of(code);
      if (loc && nat && loc.toLowerCase() !== nat.toLowerCase()) return loc + " / " + nat;
      return nat || loc || ENDONYM[code] || code;
    } catch (e) { return ENDONYM[code] || code; }
  }

  w.Shell = {
    THEME_ORDER: THEME_ORDER, getTheme: getTheme, applyTheme: applyTheme, effectiveTheme: effectiveTheme, cycleTheme: cycleTheme,
    clampScale: clampScale, getScale: getScale, applyScale: applyScale,
    getAccent: getAccent, applyAccent: applyAccent, langLabel: langLabel, ENDONYM: ENDONYM
  };
})(window);
