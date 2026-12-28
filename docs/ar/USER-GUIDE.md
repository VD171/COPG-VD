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

> **Languages:** [English](../USER-GUIDE.md) · العربية · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# دليل المستخدم

يعيد COPG-VD كتابة بصمة الجهاز (fingerprint) والـ build بحيث ترى التطبيقات التي تختارها جهاز Pixel
بدلاً من جهازك الحقيقي. يأخذك هذا الدليل من التثبيت إلى إعداد يعمل فعلاً
وعبر الخيارات التي تظهر على طول الطريق. لكل حقل وقيمة، راجع [CONFIGURATION.md](CONFIGURATION.md)؛
ولمعرفة كيفية عمله من الداخل، راجع [ARCHITECTURE.md](ARCHITECTURE.md).

## التثبيت

1. قم بتفليش ملف الـ zip في KernelSU أو APatch أو Magisk ثم أعد التشغيل.
2. يجب أن يكون Zygisk مفعّلاً (مدمجاً، أو ReZygisk / Zygisk Next). مستخدمو Magisk: فعّلوا Zygisk.
3. تأتي الوحدة مع ملف تعريف Pixel، لذا بعد إعادة التشغيل مباشرة فإن مكدس Google Play
   يرى ذلك الـ Pixel بالفعل. مع بصمة تعمل بشكل صحيح لن تحتاج إلى PlayIntegrityFix أو
   GooglePhotosUnlimited.

افتح الـ WebUI من مدير الـ root لديك للتحكم في الوحدة. يفتحها مستخدمو Magisk عبر
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) أو [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) أو [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases). كما يمكن
تحرير كل شيء مباشرة في `/data/adb/COPG-VD/COPG-VD.json`.

## من يرى الانتحال (النطاق)

يحدد `scope_mode` أي العمليات تتلقى الهوية المنتحَلة. في وضع ذي نطاق تُسلَّم
الهوية لكل عملية على حدة بواسطة Zygisk و**لا** تُسرَّب إلى بقية النظام
عبر الخصائص العامة.

| الوضع | من يحصل على الانتحال |
|---|---|
| `playstore` (الافتراضي) | مكدس Play فقط: Google Play services وعمليته غير المستقرة ومتجر Play. |
| `global` | الجهاز بأكمله: كل عملية. |
| `whitelist` | التطبيقات المدرجة في `scope_whitelist` فقط. |
| `blacklist` | كل تطبيق باستثناء تلك الموجودة في `scope_blacklist`. |

ابدأ بـ `playstore`. إنه الخيار الأخف ويُبقي الانتحال بعيداً عن التطبيقات
غير ذات الصلة.

## المحركات

كل محرك مستقل ويمكن إيقاف تشغيله. حقول Build و resetprop مفعّلة افتراضياً، أما
خطّاف الخصائص و DRM فمعطّلان.

- **حقول Build‏ (`motor_jni`)**: يعيد كتابة `android.os.Build.*` في العمليات
  المستهدفة. هذا ما تقرأه معظم التطبيقات.
- **خطّاف الخصائص‏ (`motor_prop_hook`)**: يقدّم خصائص النظام المنتحَلة إلى العمليات
  المستهدفة، عبر إعادة تخطيط نظيفة (clean-room) لمنطقة الخصائص لكل عملية على حدة (بدون
  خطّاف دالة). معطّل افتراضياً: فعّله من تبويب Spoofing‏ (`"prop_method": "mmap"`).
- **resetprop**: يعيد كتابة خصائص النظام على مستوى الجهاز بأكمله، حسب المجموعة (الهوية،
  الإصدار، حالة الإقلاع، SELinux، adb/usb، مكافحة المحاكي، وتمريرة تنظيف). في وضع ذي نطاق
  تبقى مجموعتا الهوية والإصدار خارج التمريرة على مستوى الجهاز (يسلّمها Zygisk لكل عملية)؛
  وتبقى مجموعات الإقلاع والقفل وSELinux عامة. بدّله في
  `COPG-VD-Settings.resetprop`.
- **DRM / Widevine‏ (`motor_drm`، معطّل افتراضياً)**: يبلّغ عن مستوى أمان Widevine
  مختار (L1 أو L3) للتطبيقات التي تقرأه. راجع قسم DRM أدناه.

## إبقاء البصمة محدّثة

تتقادم البصمة: تُدوّر Google صور المصنع، وتفقد البصمة القديمة قيمتها ببطء.
يُبقي `fingerprint-update.sh` بصمتك حديثة، من أحدث صورة مصنع من Google.

- من الـ WebUI (تبويب أدوات): **التحقق من التحديث** و**تحديث الآن**.
- بمفرده، **مرة واحدة لكل إقلاع**: **تحديث JSON تلقائيًا عند الإقلاع** (مفعّل افتراضياً). يعمل في
  الخلفية، ويستمر في إعادة المحاولة لحوالي عشر دقائق لأن الواي-فاي عادةً لا يكون جاهزاً بعد
  عند الإقلاع، ولا يؤخّر الإقلاع أبداً.
- يعيد كتابة حقول الـ build فقط (fingerprint، ID، display، incremental، timestamp، security
  patch، preview SDK، SDK fingerprint، UUID، host، user). يُحتفظ بكل ما خصّصته، ويُحفظ المحتوى
  السابق كـ `.bak`.
- لا يتراجع أبداً (يُرفض أي build أقدم من الـ upstream). ملف تعريف Pixel آخر يُحدَّث ضمن
  قناته الخاصة، التي يُعثر عليها عبر الـ build المطابق له تماماً. وإذا لم يكن الجهاز أو الـ build
  ضمن القائمة فإنه لا يطبّق شيئاً: بصمة Pixel على ملف تعريف آخر أسوأ
  من بصمة قديمة.
- تُعاد تطبيق `resetprop` مباشرة بعد التحديث، لكن `android.os.Build` يُكتب عند
  بدء zygote، لذا **أعد التشغيل** كي تصل القيم الجديدة إلى التطبيقات. السجل:
  `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## فخّ إصدار Android

أصعب شيء لضبطه بشكل صحيح. تصف `ANDROID_VERSION` و`SDK_INT` و`SDK_FULL` و`CODENAME`
**نظام الـ ROM لديك**، لا الجهاز الذي تنتحله. إخبار التطبيقات بأن الـ SDK أحدث مما هو عليه
الـ framework فعلياً يجعلها تستدعي واجهات برمجية (APIs) غير موجودة: تتعطل تطبيقات Google، ويعيد الهاتف
التشغيل، ثم يبدأ من جديد. يكتمل الإقلاع نفسه، لذا فهي **حلقة soft (softloop)**
لا تترك أي شيء في سجلات الإقلاع.

هذه الحقول ليست في الإعداد المرفق ولا يكتبها المحدِّث أبداً. يقرّر **Spoof
Android version**‏ (`COPG-VD-Settings.spoof_version`) ما إذا كانت ستُطبَّق أصلاً:

- `never` (الافتراضي): يُستخدم إصدار الـ ROM الخاص به.
- `rom`: يطبّق الإصدار الموجود في ملف التعريف إذا كان مساوياً لإصدار الـ ROM أو أقدم منه. تُطبَّق الحقول
  الأربعة معاً أو لا يُطبَّق أي منها. يكفي واحد منها ويُستكمل الباقي، وتُرفض القيم غير المتوافقة
  (Android 15 مع SDK 33).
- `force`: يطبّق الإصدار والاسم الرمزي تماماً كما هما في ملف التعريف، حتى لو كانا أحدث من الـ ROM.
  قد تلاحظ التطبيقات القيم المتعارضة، وقد تتعطل تطبيقات Google. يبقى مفعّلاً إلى أن تغيّره.

رقم الـ SDK لا يتجاوز رقم الـ ROM أبداً، أياً كان الخيار. تعرض علامة تبويب الجهاز ما سيفعله كل خيار
قبل أن تعيد التشغيل، ويشرح **تحليل** سبب عدم تطبيق إصدار ما.

**يتم التراجع عنه تلقائياً.** يكون الإقلاع بإصدار مُعدّل تحت التجربة خلال دقائقه الأولى. إذا دخل الهاتف
في softloop أو لم يُكمل الإقلاع، تعود الوحدة إلى `never` ويخبرك WebUI بذلك. اضغط على
**أعد المحاولة** لإعادة المحاولة.

يُقرأ الإصدار الحقيقي من `/system/build.prop`، لا من `getprop` أبداً (وهو تحديداً ما
تزوّره هذه الوحدة). يحتاج `force` أيضاً إلى التأكيد الممنوح في WebUI على ذلك الهاتف، بحيث لا يمكن
لاستعادة نسخة احتياطية قديمة أن تفعّله من وراء ظهرك.

## DRM / Widevine

معطّل افتراضياً (`motor_drm`). عند تفعيله، يبلّغ عن مستوى Widevine مختار،
`DRM_SECURITY_LEVEL`‏ (`L1` أو `L3`)، للتطبيقات التي تقرأه.

افتراضياً يتبع انتحال DRM قيمة `scope_mode`. لتطبيقه بدلاً من ذلك على مجموعة محددة من
التطبيقات, بشكل مستقل عن النطاق الرئيسي, أدرجها في `drm_targets`. تبقى الوحدة عندئذٍ
محمَّلة في تطبيق مدرَج **فقط** من أجل خطّاف DRM، حتى عندما يكون ذلك التطبيق خارج النطاق
الرئيسي؛ وتعني القائمة الفارغة أو الغائبة اتّباع النطاق. يتطلب هذا وضعاً ذا نطاق (لا
`global`)، ويسري مفعوله عند **إعادة التشغيل** التالية.

## تحليل: افحص إعدادك

يدقّق **تحليل** في الـ WebUI (أو `fingerprint-update.sh analyze`) الإعداد كما هو
ويخبرك بما هو خاطئ قبل أن يفعل ذلك أي تطبيق:

- الإصدار مقابل الـ ROM (هل سيسبّب softloop؟)،
- ما إذا كان الملف لا يزال يُحلَّل (الملف المعطوب يجعل الوحدة تنتحل **لا شيء**، ووحده
  logcat سيقول ذلك)،
- ما إذا كانت البصمة متوافقة مع الحقول المحيطة بها،
- المفاتيح التي لا تقرأها الوحدة، والتواريخ المشبوهة، وما إذا كانت الخصائص الحيّة تحمل بالفعل
  ما يطلبه الإعداد.

شغّله كلما حررت الإعداد يدوياً.

## الـ WebUI

اختياري، لكنه الطريقة السهلة للتحكم في كل شيء. ستة تبويبات:

- **حول**: معلومات الوحدة والإصدار.
- **الجهاز**: كل حقل build، مضبوط حسب الحالة ومجمَّع حسب الفئة.
- **Spoofing**: وضع النطاق ومفاتيح المحركات.
- **النظام**: مجموعات resetprop.
- **أدوات**: تحليل والتحقق من التحديث وتحديث الآن وجلب ملف تعريف Pixel وBackup / Restore،
  والتحديث التلقائي عند الإقلاع، والسجل المباشر، وتقرير التشخيص (زر واحد لقراءة وتصدير كل ما
  هو مفيد لتقرير خطأ).
- **التحديثات**: تحديثات الموديول نفسه، تُفحص وتُطبَّق من هنا.

كل ما يحتاجه مرفق داخل الوحدة؛ ولا تتصل بالإنترنت سوى ميزات التحديث فيه عندما تستخدمها.

## استكشاف الأخطاء وإصلاحها

- **لا يزال تطبيق يرى الجهاز الحقيقي.** افحص النطاق: في `playstore` يُغطّى مكدس Play
  فقط. تأكد من أن الإعداد يُحلَّل (شغّل تحليل). بعد تغيير المحركات أو
  `drm_targets` أو ملف التعريف، **أعد التشغيل**: يقرأ Zygisk النطاق عند بدء zygote.
- **لا يزال Google Play يرى ملف التعريف القديم.** تأكد من أن البصمة حديثة (التحقق من التحديث) وأن
  `SECURITY_PATCH` موجود في `global_fields` كي يبقى متسقاً على مستوى الجهاز بأكمله. أعد تشغيل
  Google Play services كي يقرأ ملف التعريف من جديد.
- **يدخل الهاتف في softloop بعد تفعيل انتحال الإصدار.** هذا هو فخّ إصدار Android أعلاه. تلاحظ الوحدة
  ذلك وتعود إلى `never` من تلقاء نفسها. في إصدار أقدم من الوحدة، أعد ضبط `spoof_version` إلى
  `never` يدوياً.
- **لا يفتح الـ WebUI على Magisk.** استخدم [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) أو [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) أو [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases).

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها؛ راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
