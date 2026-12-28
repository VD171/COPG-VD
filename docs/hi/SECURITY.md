<!--
  ======================================================================
   COPG-VD  ::  global device spoofer
   Spoof your device fingerprint and build.

   Copyright (C) 2026  AlirezaParsi & VD171 (Fork by VD171)
   SPDX-License-Identifier: AGPL-3.0-or-later

   Licensed under the GNU AGPL v3.0 or later. You may obtain a copy at
   https://www.gnu.org/licenses/agpl-3.0.html

   Site           : https://vd171.ru
   Site           : https://vd.priv8.ru
   Site           : https://vd171.github.io/VD-Modules/
   Source         : https://github.com/VD171/COPG-VD
   GitHub         : @VD171 https://github.com/VD171
   XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
   XDA thread     : https://xdaforums.com/t/COPG-VD.4807698/
   Telegram       : @VD_Priv8 https://t.me/VD_Priv8
   Channel        : @Priv8_VD https://t.me/Priv8_VD
   Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
   E-mail         : vd.priv8@pm.me
  ======================================================================
-->

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · [Français](../fr/SECURITY.md) · हिन्दी · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Svenska](../sv/SECURITY.md) · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# सुरक्षा नीति

COPG-VD root के रूप में चलता है और Zygisk के माध्यम से ऐप प्रोसेस में इंजेक्ट किया जाता है। हम
सुरक्षा को गंभीरता से लेते हैं।

## किसी भेद्यता की रिपोर्ट करना

- **साइट:** https://vd171.ru
- **साइट:** https://vd.priv8.ru
- **साइट:** https://vd171.github.io/VD-Modules/
- **Source:** https://github.com/VD171/COPG-VD
- **Issues:** https://github.com/VD171/COPG-VD/issues
- **GitHub:** [@VD171](https://github.com/VD171)
- **XDA-Developers:** [@VD171](https://xdaforums.com/m/vd171.4699873/)
- **XDA थ्रेड:** https://xdaforums.com/t/COPG-VD.4807698/
- **Telegram:** [@VD_Priv8](https://t.me/VD_Priv8)
- **Channel:** [@Priv8_VD](https://t.me/Priv8_VD)
- **Discord:** [@VD.Priv8](https://discord.com/users/1296831918989639721)
- **ई-मेल:** vd.priv8@pm.me

एक स्पष्ट विवरण और, यदि संभव हो, पुन: उत्पन्न करने के चरण शामिल करें। हम जितनी जल्दी हो सके जवाब देंगे
और यदि आप चाहें तो आपको श्रेय देंगे।

## Scope टिप्पणियाँ

- कॉन्फ़िगरेशन `/data/adb/COPG-VD/COPG-VD.json` पर रहती है, जो केवल root द्वारा पठनीय है। मॉड्यूल इसे
  इंजेक्ट की गई प्रोसेस से एक समर्पित SELinux नियम के माध्यम से पढ़ता है जिसे यह स्वयं भेजता है, इसमें
  कोई क्रेडेंशियल या पासफ़्रेज़ नहीं है।
- spoofing hooks लाइव ऐप्स से जुड़े होते हैं और null-checked होते हैं ताकि एक विकृत प्रोफ़ाइल ऐप को
  क्रैश करने के बजाय शालीनता से गिरावट करे।
- कोई **telemetry नहीं** है। नेटवर्क का उपयोग केवल अपडेट सुविधाएँ करती हैं, और उनमें से हर एक को बंद
  किया जा सकता है: बूट पर प्रोफ़ाइल का रिफ़्रेश (इसी रिपॉज़िटरी की एक फ़ाइल),
  [github.com/VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop) से
  वैकल्पिक Pixel प्रोफ़ाइल fetch और मॉड्यूल का अपना अपडेटर (`vd171.github.io/VD-Modules` पर फ़ीड)।
  fetch की गई हर चीज़ HTTPS पर आती है और उपयोग से पहले उसके हस्ताक्षर की जाँच की जाती है।
- हर पूर्व-निर्मित बाइनरी और लाइब्रेरी एक पिन किए गए सार्वजनिक upstream तक ट्रेस करने योग्य है और CI
  में उस सोर्स से बनाई जाती है जिसकी आप जाँच कर सकते हैं।

<!-- doc-footer -->

---

> _यह दस्तावेज़ Claude (Anthropic) से तैयार किया गया है और इसे VD171 द्वारा अनुरक्षित किया जाता है। सुधार और संशोधन का स्वागत है, देखें [CONTRIBUTING.md](CONTRIBUTING.md)।_
