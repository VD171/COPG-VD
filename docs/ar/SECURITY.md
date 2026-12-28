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

> **Languages:** [English](../../SECURITY.md) · العربية · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · [Français](../fr/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Svenska](../sv/SECURITY.md) · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# سياسة الأمان

يعمل COPG-VD بصلاحيات root ويُحقن في عمليات التطبيقات عبر Zygisk. نأخذ الأمان
على محمل الجد.

## الإبلاغ عن ثغرة

- **الموقع:** https://vd171.ru
- **الموقع:** https://vd.priv8.ru
- **الموقع:** https://vd171.github.io/VD-Modules/
- **Source:** https://github.com/VD171/COPG-VD
- **Issues:** https://github.com/VD171/COPG-VD/issues
- **GitHub:** [@VD171](https://github.com/VD171)
- **XDA-Developers:** [@VD171](https://xdaforums.com/m/vd171.4699873/)
- **موضوع XDA:** https://xdaforums.com/t/COPG-VD.4807698/
- **Telegram:** [@VD_Priv8](https://t.me/VD_Priv8)
- **Channel:** [@Priv8_VD](https://t.me/Priv8_VD)
- **Discord:** [@VD.Priv8](https://discord.com/users/1296831918989639721)
- **البريد الإلكتروني:** vd.priv8@pm.me

أرفِق وصفاً واضحاً، وإن أمكن، خطوات إعادة الإنتاج. سنردّ بأسرع ما
نستطيع وننسب إليك الفضل إن رغبت.

## ملاحظات حول النطاق

- يوجد الإعداد في `/data/adb/COPG-VD/COPG-VD.json`، وهو قابل للقراءة من قبل root فقط. تقرأه الوحدة
  من العملية المحقونة عبر قاعدة SELinux مخصّصة تأتي بها هي نفسها؛ وهي
  لا تحتفظ بأي بيانات اعتماد أو عبارات مرور.
- خطّافات الانتحال مرتبطة بتطبيقات حيّة ومُتحقَّق فيها من القيمة null بحيث يتدهور ملف تعريف مشوَّه
  بسلاسة بدلاً من تعطيل التطبيق.
- **لا توجد قياسات عن بُعد (telemetry)**. لا تُستخدم الشبكة إلا في ميزات التحديث، ويمكن إيقاف كل
  واحدة منها: تحديث ملف التعريف عند الإقلاع (ملف من هذا المستودع)، وجلب ملف تعريف Pixel
  الاختياري من
  [github.com/VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)
  ومحدِّث الوحدة نفسها (الـ feed على `vd171.github.io/VD-Modules`). كل ما يُجلب
  يأتي عبر HTTPS ويُتحقَّق من توقيعه قبل استخدامه.
- كل ملف ثنائي ومكتبة مُسبقة البناء قابلة للتتبّع إلى مصدر upstream عام مثبَّت (pinned) وتُبنى
  في الـ CI من مصدر يمكنك فحصه.

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها؛ راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
