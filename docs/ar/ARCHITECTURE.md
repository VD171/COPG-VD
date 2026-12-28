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

> **Languages:** [English](../ARCHITECTURE.md) · العربية · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# البنية المعمارية

COPG-VD وحدة Zygisk: مكتبة أصلية صغيرة (`libspoof.so`) يحقنها مُحمِّل Zygisk
في zygote، ومن هناك في عمليات التطبيقات. كل ما تفعله هو تقديم هوية جهاز
مختارة للعمليات التي تستهدفها. لا يوجد تطبيق، وباستثناء عمليات الجلب الاختيارية لملف التعريف والتحديث، لا توجد شبكة.

## دورة الحياة

1. **بدء zygote.** عندما يُقلع zygote، يستدعي المُحمِّل الدالة `onLoad` الخاصة بالوحدة. تقرأ
   `/data/adb/COPG-VD/COPG-VD.json` مرة واحدة: إعداد النطاق وملف التعريف.
2. **تفريع (fork) التطبيق.** لكل تطبيق يفرّعه zygote، تقرّر الوحدة في
   `preAppSpecialize` ما إذا كانت هذه العملية ضمن النطاق:
   - **في النطاق الرئيسي** (`playstore` / `global` / `whitelist` / `blacklist`)، أو
   - **في نطاق DRM** (مدرَجة في `drm_targets`).
   إذا لم تكن في أيٍّ منهما، **تفصل** الوحدة نفسها عن تلك العملية (`dlclose`) ولا تترك
   فيها أي أثر.
3. **Specialize.** بالنسبة لعملية تبقى، تُطبَّق المحركات في `postAppSpecialize`،
   بينما لا تزال العملية ذات امتيازات.

ولأن التفريعات ترث نسخة ذاكرة zygote بآلية copy-on-write، يبدأ كل تطبيق من الإعداد
المقروء عند الإقلاع. تعيد الوحدة قراءة الملف لكل عملية مستهدفة فقط عندما يكون قد تغيّر
فعلاً، بحيث يلتقط تطبيق بدأ حديثاً أو أُعيد فتحه ملف تعريف محرَّراً: لكن قرار النطاق
نفسه يُتخذ عند بدء zygote، لذا فإن **تغيير النطاق أو المحركات أو `drm_targets` يتطلب
إعادة تشغيل**.

## المحركات

كلٌّ منها مستقل وقابل للتبديل.

- **حقول Build‏ (`motor_jni`).** يعيد كتابة `android.os.Build.*` (و`Build.VERSION.*`)
  في العملية المستهدفة عبر JNI، بحيث يقرأ كود Java القيم المنتحَلة.
- **خطّاف الخصائص‏ (`motor_prop_hook`).** يقدّم للعملية خصائص النظام المنتحَلة
  عبر إعادة تخطيط نظيفة (clean-room) لمنطقة الخصائص لكل عملية على حدة (`prop_virtualizer`).
  إنها إعادة تخطيط للذاكرة، لا خطّاف دالة، لذا لا توجد بصمة لدالة مخطوفة.
- **resetprop (على مستوى الجهاز بأكمله).** يكتب خصائص النظام حسب المجموعة: الهوية،
  الإصدار، حالة الإقلاع، SELinux، adb/usb، مكافحة المحاكي، بالإضافة إلى تمريرة تنظيف. تشغّله سكربتات
  الإقلاع. في وضع ذي نطاق تُترك مجموعتا الهوية والإصدار (يسلّمها Zygisk لكل عملية)؛
  وتبقى مجموعات الإقلاع والقفل وSELinux عامة كي يكون الجهاز متسقاً.
- **DRM / Widevine‏ (`motor_drm`).** يخطف دوال `MediaDrm` التي تبلّغ عن مستوى أمان
  Widevine‏ (`getSecurityLevel`، `getPropertyString`) ويعيد المستوى
  المُعدّ. الخطّافات مُتحقَّق فيها من القيمة null، بحيث يتدهور ملف تعريف مشوَّه بسلاسة بدلاً من
  تعطيل التطبيق. يتيح `drm_targets` لهذا المحرك العمل على قائمة تطبيقاته الخاصة، منفصلاً عن
  النطاق الرئيسي.

## قراءة الإعداد

تعمل العملية المحقونة في نطاق SELinux الخاص بـ zygote، الذي لا يستطيع افتراضياً الوصول إلى
`/data/adb`. تأتي الوحدة مع ملف `sepolicy.rule` خاص بها للسماح بذلك، وكحل احتياطي
يمكنها قراءة الإعداد عبر دليل الوحدة المفتوح الخاص بها (`getModuleDir`)، بحيث تستمر في
العمل حتى لو توقف أحد إصدارات Zygisk عن منح المسار. يُحلَّل الملف بمحلّل JSON صغير
مدمج (`jsmn`)؛ والملف الذي لا يُحلَّل يعني أن الوحدة لا تنتحل شيئاً.

## إبقاء ملف التعريف محدّثاً

يحدّث `fingerprint-update.sh` حقول الـ build من أحدث صورة مصنع من Google،
من الـ WebUI أو مرة واحدة لكل إقلاع. يستخدم `curl` عندما يكون متوفراً على الجهاز، وإلا فـ busybox
`wget` الخاص بمدير الروت، ويتحقق من توقيع كل ما يجلبه، ويتحقق من صحة كل قيمة قبل استخدامها،
ولا يتراجع أبداً، ولا يطبّق شيئاً عندما لا يكون جهاز ملف التعريف أو الـ build الخاص به ضمن
القائمة. يُكتب `android.os.Build` عند بدء zygote، لذا
تصل القيم الجديدة إلى التطبيقات عند إعادة التشغيل التالية. راجع [USER-GUIDE.md](USER-GUIDE.md) للجانب
الخاص بالمستخدم و[CONFIGURATION.md](CONFIGURATION.md) للحقول.

## لماذا لا يُنتحَل إصدار Android افتراضياً

رفع `SDK_INT` / `ANDROID_VERSION` فوق ما هو عليه الـ framework في الـ ROM فعلياً يجعل التطبيقات
تستدعي واجهات برمجية (APIs) غير موجودة، مما يعطّل تطبيقات Google ويعيد تشغيل الهاتف في
softloop. لذلك تكون مجموعة الإصدار معطّلة افتراضياً ومحمية خلف
`spoof_version`، ولا يُرفع رقم الـ SDK فوق الرقم الحقيقي أبداً، أياً كانت السياسة.

تُحدَّد السياسة مرة واحدة لكل إقلاع، قبل zygote، بواسطة `module/version.sh` الذي يكتبها في
`/data/adb/COPG-VD/version.state`. تقرأ المكتبة والسكربتات هذا القرار. القاعدة التي تحوّل السياسة وملف
التعريف إلى قيم موجودة في الملف نفسه، مع نسخة توأم للمكتبة في
`zygisk/version_rule.hpp`، ويتحقق `tests/version-rule-test.sh` من أن الاثنتين متطابقتان دائماً. يكون الإقلاع
بإصدار مُعدّل تحت التجربة: إذا اضطرت عملية Android الأساسية إلى البدء من جديد، أو لم يكتمل الإقلاع
أبداً، تعود السياسة إلى `never` إلى أن يختار المستخدم مرة أخرى.

تقرأ الوحدة الإصدار الحقيقي من `/system/build.prop`، لا من
`getprop` أبداً، لأن `getprop` هو تحديداً ما تزوّره. راجع الفخّ في
[USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها؛ راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
