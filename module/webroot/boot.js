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
  try {
    var t = localStorage.getItem(NS + "_theme") || "dark";
    if (t !== "auto" && t !== "light" && t !== "dark") t = "dark";
    document.documentElement.setAttribute("data-theme", t);
    var s = localStorage.getItem(NS + "_density");
    if (s != null && s !== "") {
      var n = (s === "compact") ? 0.85 : (s === "default") ? 1 : (s === "large") ? 1.15 : Number(s);
      if (!isNaN(n)) document.documentElement.style.setProperty("--ui-scale", String(Math.max(0.85, Math.min(1.2, n))));
    }
  } catch (e) {}
})(window);
