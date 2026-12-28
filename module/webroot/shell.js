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
  function applyScale(scale, persist) {
    scale = clampScale(scale);
    document.documentElement.style.setProperty("--ui-scale", String(scale));
    if (persist !== false) lsSet(NS + "_density", String(scale));   // a continuous `input` drag applies live but defers the localStorage write to the `change` commit (no per-pixel write / private-mode throw)
    return scale;
  }

  function getAccent() { return lsGet(NS + "_accent") || ""; }
  function applyAccent(c) {
    var el = document.documentElement;
    if (c) { el.style.setProperty("--accent", c); lsSet(NS + "_accent", c); }
    else { el.style.removeProperty("--accent"); lsSet(NS + "_accent", ""); }
  }

  // Language label: the curated endonym. Intl.DisplayNames only covers a code outside the table.
  var ENDONYM = { en: "English", ar: "العربية", cs: "Čeština", de: "Deutsch", es: "Español",
    fa: "فارسی", fr: "Français", hi: "हिन्दी", id: "Bahasa Indonesia", it: "Italiano", ja: "日本語",
    ko: "한국어", nl: "Nederlands", pl: "Polski", pt: "Português", ru: "Русский", sv: "Svenska",
    th: "ไทย", tr: "Türkçe", uk: "Українська", vi: "Tiếng Việt", zh: "中文" };
  function langLabel(code, inLocale) {
    if (ENDONYM[code]) return ENDONYM[code];
    try {
      var loc = new Intl.DisplayNames([inLocale || code], { type: "language" }).of(code);
      var nat = new Intl.DisplayNames([code], { type: "language" }).of(code);
      if (loc && nat && loc.toLowerCase() !== nat.toLowerCase()) return loc + " / " + nat;
      return nat || loc || code;
    } catch (e) { return code; }
  }

  w.Shell = {
    THEME_ORDER: THEME_ORDER, getTheme: getTheme, applyTheme: applyTheme, effectiveTheme: effectiveTheme, cycleTheme: cycleTheme,
    clampScale: clampScale, getScale: getScale, applyScale: applyScale,
    getAccent: getAccent, applyAccent: applyAccent, langLabel: langLabel, ENDONYM: ENDONYM
  };

  // Canonical UI-scale control auto-wire: apply the persisted scale on load, and delegate
  // the range control's change to applyScale -- so a module only drops <input type="range" data-scale ...>
  // in its settings, with zero per-module handler. Mirrors the cs-dropdown auto-enhance (declarative
  // data-attribute, shell owns the behavior). The delegated listener also covers controls added later.
  // Optional live percent readout: a module may place a [data-scale-readout] element next to the control;
  // the shell keeps its text in sync ("100%"), so the readout is canonical too (every module gets it, none
  // reimplements it). Absent element = no-op (backward-compatible).
  function scaleReadout(scale) {
    var pct = Math.round(clampScale(scale) * 100) + "%";
    var r = document.querySelectorAll("[data-scale-readout]");
    for (var i = 0; i < r.length; i++) r[i].textContent = pct;
  }
  function scaleInit() {
    var s = getScale();
    applyScale(s, false);   // the persisted density takes effect on load, not only after a change
    var els = document.querySelectorAll("input[data-scale]");
    for (var i = 0; i < els.length; i++) els[i].value = String(s);   // reflect the current scale
    scaleReadout(s);
  }
  // live on `input` (a pointer drag fires it continuously) AND `change` (keyboard/commit): both track the
  // slider + % readout, but only `change` persists to localStorage, so a drag applies live without a write
  // per pixel. applyScale is idempotent, so the double-fire on commit is harmless.
  function onScaleEvent(e) {
    var t = e.target;
    if (t && t.matches && t.matches("input[data-scale]")) scaleReadout(applyScale(t.value, e.type === "change"));
  }
  document.addEventListener("input", onScaleEvent);
  document.addEventListener("change", onScaleEvent);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scaleInit);
  else scaleInit();
})(window);
