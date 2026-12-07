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
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) أو [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) أو [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-Store/releases). كما يمكن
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

ابدأ بـ `playstore`. إنه الخيار الأخف والذي يجتاز Play Integrity
دون كشف الانتحال لتطبيقات غير ذات صلة.

## المحركات

كل محرك مستقل ويمكن إيقاف تشغيله. جميعها مفعّلة افتراضياً باستثناء DRM.

- **حقول Build‏ (`motor_jni`)**: يعيد كتابة `android.os.Build.*` في العمليات
  المستهدفة. هذا ما تقرأه معظم التطبيقات.
- **خطّاف الخصائص‏ (`motor_prop_hook`)**: يقدّم خصائص النظام المنتحَلة إلى العمليات
  المستهدفة، عبر إعادة تخطيط نظيفة (clean-room) لمنطقة الخصائص لكل عملية على حدة (بدون
  خطّاف دالة).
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

- من الـ WebUI (تبويب Tools): **Check Update** و**Update Now**.
- بمفرده، **مرة واحدة لكل إقلاع**: **Auto-update JSON on boot** (مفعّل افتراضياً). يعمل في
  الخلفية، ويستمر في إعادة المحاولة لحوالي عشر دقائق لأن الواي-فاي عادةً لا يكون جاهزاً بعد
  عند الإقلاع، ولا يؤخّر الإقلاع أبداً.
- يعيد كتابة حقول الـ build فقط (fingerprint، ID، incremental، timestamp، security
  patch، SDK، UUID، host، user). يُحتفظ بكل ما خصّصته، ويُحفظ المحتوى
  السابق كـ `.bak`.
- لا يتراجع أبداً (يُرفض أي build أقدم من الـ upstream)، وإذا كان ملفك الشخصي ينتحل
  جهازاً مختلفاً فإنه لا يطبّق شيئاً: بصمة Pixel على ملف تعريف آخر أسوأ
  من بصمة قديمة.
- تُعاد تطبيق `resetprop` مباشرة بعد التحديث، لكن `android.os.Build` يُكتب عند
  بدء zygote، لذا **أعد التشغيل** كي تصل القيم الجديدة إلى التطبيقات. السجل:
  `/data/adb/COPG-VD/update.log`.

## فخّ إصدار Android

أصعب شيء لضبطه بشكل صحيح. تصف `ANDROID_VERSION` و`SDK_INT` و`SDK_FULL` و`CODENAME`
**نظام الـ ROM لديك**، لا الجهاز الذي تنتحله. إخبار التطبيقات بأن الـ SDK أحدث مما هو عليه
الـ framework فعلياً يجعلها تستدعي واجهات برمجية (APIs) غير موجودة: تتعطل تطبيقات Google، ويعيد الهاتف
التشغيل، ثم يبدأ من جديد. يكتمل الإقلاع نفسه، لذا فهي **حلقة soft (softloop)**
لا تترك أي شيء في سجلات الإقلاع.

هذه الحقول ليست في الإعداد المرفق ولا يكتبها المحدِّث أبداً. يقرّر **Spoof
Android version**‏ (`COPG-VD-Settings.spoof_version`) ما إذا كانت ستُطبَّق أصلاً:

- `never` (الافتراضي): يُستخدم إصدار الـ ROM الخاص به.
- `rom`: يطبّق فقط ما لا يتجاوز الـ ROM، وهو ما يعني عملياً خفض الـ SDK.
- `force`: يفرض حقول الإصدار التي يطلبها الإعداد. يظل الـ SDK محدوداً بقيمة الـ ROM
  حتى هنا (منذ v6.19)، لأن رفع الـ SDK فوق الـ framework الحقيقي يسبب softloop فقط ولا فائدة له،
  لذا لم يعد `force` يسبب softloop؛ فهو يفرض الحقول النصية (release، codename).

يُقرأ الإصدار الحقيقي من `/system/build.prop`، لا من `getprop` أبداً (وهو تحديداً ما
تزوّره هذه الوحدة). كما يُرفض `force` عند استعادة نسخة احتياطية، بحيث لا تستطيع نسخة
احتياطية قديمة إعادة تفعيله من وراء ظهرك.

## DRM / Widevine

معطّل افتراضياً (`motor_drm`). عند تفعيله، يبلّغ عن مستوى Widevine مختار،
`DRM_SECURITY_LEVEL`‏ (`L1` أو `L3`)، للتطبيقات التي تقرأه.

افتراضياً يتبع انتحال DRM قيمة `scope_mode`. لتطبيقه بدلاً من ذلك على مجموعة محددة من
التطبيقات, بشكل مستقل عن النطاق الرئيسي, أدرجها في `drm_targets`. تبقى الوحدة عندئذٍ
محمَّلة في تطبيق مدرَج **فقط** من أجل خطّاف DRM، حتى عندما يكون ذلك التطبيق خارج النطاق
الرئيسي؛ وتعني القائمة الفارغة أو الغائبة اتّباع النطاق. يتطلب هذا وضعاً ذا نطاق (لا
`global`)، ويسري مفعوله عند **إعادة التشغيل** التالية.

## Analyze: افحص إعدادك

يدقّق **Analyze** في الـ WebUI (أو `fingerprint-update.sh analyze`) الإعداد كما هو
ويخبرك بما هو خاطئ قبل أن يفعل ذلك أي تطبيق:

- الإصدار مقابل الـ ROM (هل سيسبّب softloop؟)،
- ما إذا كان الملف لا يزال يُحلَّل (الملف المعطوب يجعل الوحدة تنتحل **لا شيء**، ووحده
  logcat سيقول ذلك)،
- ما إذا كانت البصمة متوافقة مع الحقول المحيطة بها،
- المفاتيح التي لا تقرأها الوحدة، والتواريخ المشبوهة، وما إذا كانت الخصائص الحيّة تحمل بالفعل
  ما يطلبه الإعداد.

شغّله كلما حررت الإعداد يدوياً.

## الـ WebUI

اختياري، لكنه الطريقة السهلة للتحكم في كل شيء. خمسة تبويبات:

- **About**: معلومات الوحدة والإصدار.
- **Device**: كل حقل build، مضبوط حسب الحالة ومجمَّع حسب الفئة.
- **Spoofing**: وضع النطاق ومفاتيح المحركات.
- **System**: مجموعات resetprop.
- **Tools**: Analyze وCheck Update وUpdate Now وBackup / Restore، والتحديث التلقائي عند
  الإقلاع، وتقرير Diagnostics (زر واحد لقراءة وتصدير كل ما هو مفيد لتقرير
  خطأ).

كل ما يحتاجه مرفق داخل الوحدة؛ ولا تتصل بالإنترنت سوى ميزات التحديث فيه عندما تستخدمها.

## استكشاف الأخطاء وإصلاحها

- **لا يزال تطبيق يرى الجهاز الحقيقي.** افحص النطاق: في `playstore` يُغطّى مكدس Play
  فقط. تأكد من أن الإعداد يُحلَّل (شغّل Analyze). بعد تغيير المحركات أو
  `drm_targets` أو ملف التعريف، **أعد التشغيل**: يقرأ Zygisk النطاق عند بدء zygote.
- **لا يزال Play Integrity يفشل.** تأكد من أن البصمة حديثة (Check Update) وأن
  `SECURITY_PATCH` موجود في `global_fields` كي يبقى متسقاً على مستوى الجهاز بأكمله. أوقف
  Google Play services كي يعيد الإثبات (attest).
- **يدخل الهاتف في softloop بعد تفعيل انتحال الإصدار (في الإصدارات قبل v6.19).** هذا هو فخّ إصدار Android
  أعلاه: أعد ضبط `spoof_version` إلى `never`، أو حدّث إلى v6.19+ التي تحدّ الـ SDK عند قيمة الـ framework
  الحقيقي تحت كل سياسة (بما في ذلك Force) بحيث لا يمكن أن يحدث هذا.
- **لا يفتح الـ WebUI على Magisk.** استخدم [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) أو [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) أو [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-Store/releases).

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها؛ راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
