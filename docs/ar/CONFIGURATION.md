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

> **Languages:** [English](../CONFIGURATION.md) · العربية · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# مرجع الإعداد

تُدار الوحدة بأكملها بملف واحد: `/data/adb/COPG-VD/COPG-VD.json`. تكتبه الـ WebUI نيابةً
عنك، لكن يمكنك تحريره يدوياً. يوجد مثال مرفق في `module/COPG-VD.json.example`.
هذا هو المصدر الوحيد للحقيقة. النسخة الموجودة في دليل الوحدة ليست سوى سجلّ لما طبّقه الإقلاع الأخير.
أي إعداد متبقٍّ من إصدار أقدم في `/data/adb/COPG-VD.json` يُنقل إلى هذا الدليل تلقائياً.
كما يوجد هنا سجل الوحدة وحالتها (`update.log`، `update.state`، `version.state`) ومجلد
محدِّث الوحدة (`vdlu/`).

القواعد:

- **السلاسل النصية تستخدم علامات اقتباس مزدوجة فقط**، كما في JSON.
- **كل حقل اختياري.** الحقل الذي لا يُقدَّم يُتخطّى ويُحتفظ بقيمة الـ ROM الخاصة به.
- شغّل **تحليل** بعد التحرير يدوياً: الملف الذي لا يُحلَّل يجعل الوحدة لا تنتحل
  **شيئاً**، ووحده logcat يقول ذلك.

## المفاتيح من المستوى الأعلى

| المفتاح | النوع | المعنى |
|---|---|---|
| `scope_mode` | string | `playstore` (الافتراضي)، `global`، `whitelist` أو `blacklist`. راجع [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | الحزم التي تحصل على الانتحال عندما يكون `scope_mode` هو `whitelist`. |
| `scope_blacklist` | array | الحزم المستثناة عندما يكون `scope_mode` هو `blacklist`. |
| `scope_playstore_targets` | array | العمليات التي تحصل على الانتحال عندما يكون `scope_mode` هو `playstore`. فارغ أو غائب يعني خدمات Google Play وعمليتها unstable ومتجر Play. |
| `COPG-VD` | object | ملف التعريف: حقول Build التي ستُقدَّم (انظر أدناه). |
| `COPG-VD-Delete` | array | أسماء الحقول التي ستُزال بدلاً من ضبطها (يصبح حقل Build قيمته null؛ وتُزال الخاصية بـ `resetprop --delete`). |
| `COPG-VD-Settings` | object | إعدادات الوحدة التي تنتقل مع ملف التعريف (انظر أدناه). |
| `motor_jni` | bool | محرك حقول Build (يعيد كتابة `android.os.Build.*`). الافتراضي `true`. |
| `motor_prop_hook` | bool | محرك الخصائص لكل عملية (إعادة تخطيط نظيفة clean-room للخصائص). لا يعمل إلا عندما يكون `prop_method` هو `mmap`. |
| `prop_method` | string | `off` (الافتراضي) أو `mmap`. مع `off` لا يفعل محرك الخصائص شيئاً. |
| `resetprop` | object | مجموعات الخصائص على مستوى الجهاز: `{ "enabled": true, "grupos": { "identity": true } }`. المجموعات هي `identity` و`version` و`boot_state` و`selinux_bootmode` و`adb_usb` و`anti_emulator` و`cleanup`. المجموعة غير المذكورة تكون مفعّلة. |
| `motor_drm` | bool | محرك DRM / Widevine. الافتراضي `false`. |
| `drm_targets` | array | التطبيقات التي تحصل على انتحال DRM بغضّ النظر عن `scope_mode`. فارغ = اتّباع النطاق. |
| `global_fields` | array | حقول Build تُطبَّق على مستوى الجهاز بأكمله حتى في وضع ذي نطاق، للحقول الآمنة من ناحية الاتساق فقط. |
| `process_overrides` | object | تجاوزات الحقول لكل عملية: `{ "process.name": { "FIELD": "value" } }`. يشمل الإدخال أيضاً العمليات الفرعية لذلك التطبيق. |
| `verbose_logs` | bool | تفاصيل إضافية في logcat لأغراض التصحيح. الافتراضي `false`. |

## كائن ملف التعريف `COPG-VD`

كل مدخل هو حقل جهاز يُقدَّم للعمليات المستهدفة. الحقول الشائعة:

| المجموعة | الحقول |
|---|---|
| الهوية | `BRAND`، `DEVICE`، `MANUFACTURER`، `MODEL`، `PRODUCT`، `FINGERPRINT`، `BOARD`، `HARDWARE` |
| معرّف Build | `DISPLAY`، `ID`، `INCREMENTAL`، `TIMESTAMP`، `HOST`، `USER`، `BOOTLOADER`، `ODM_SKU`، `SKU` |
| الإثبات (Attestation) | `SECURITY_PATCH`، `FIRST_API_LEVEL`، `UUID`، `SDK_FINGERPRINT` |
| الإصدار (خاص) | `ANDROID_VERSION`، `SDK_INT`، `SDK_FULL`، `CODENAME`، `PREVIEW_SDK` |

حقول Build من نوع `*_FOR_ATTESTATION`‏ (`BRAND_FOR_ATTESTATION`، `DEVICE_FOR_ATTESTATION`،
`MANUFACTURER_FOR_ATTESTATION`، `MODEL_FOR_ATTESTATION`، `PRODUCT_FOR_ATTESTATION`) ليست
مفاتيح مستقلة: فهي تعكس دائماً الحقل العادي، بحيث لا يختلف الاثنان أبداً. ويُقدَّم `TYPE` و`TAGS`
دائماً على أنهما `user` و`release-keys`.

> **مجموعة الإصدار خاصة.** تصف `ANDROID_VERSION` و`SDK_INT` و`SDK_FULL` و`CODENAME`
> نظام الـ ROM لديك، لا الجهاز المنتحَل. وهي ليست في ملف التعريف المرفق ولا تُطبَّق إلا عندما يسمح بها
> `COPG-VD-Settings.spoof_version`. رقم الـ SDK لا يتجاوز رقم الـ ROM أبداً، لأن ذلك يُدخل الهاتف في
> softloop. راجع [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### حالات الحقل

| الحالة | الكيفية | النتيجة |
|---|---|---|
| Set | `"KEY": "value"` | يكتب القيمة. |
| Empty | `"KEY": ""` | يكتب قيمة فارغة. |
| Delete | الاسم في `"COPG-VD-Delete": [ ... ]` | يزيل الحقل. |
| Skip | اترك المفتاح | يُبقي قيمة الـ ROM الخاصة به. |

### DRM

`DRM_SECURITY_LEVEL`‏ (`L1` أو `L3`) هو مستوى Widevine المبلَّغ عنه عندما يكون `motor_drm` مفعّلاً.

## `COPG-VD-Settings`

إعدادات تنتقل مع ملف التعريف، بحيث تحمل النسخة الاحتياطية خياراتك.

| المفتاح | النوع / القيم | المعنى |
|---|---|---|
| `resetprop` | bool | ما إذا كان محرك resetprop على مستوى الجهاز يعمل. |
| `autoupdate` | bool | ما إذا كان `fingerprint-update.sh` يعمل مرة واحدة لكل إقلاع. مفعّل افتراضياً. |
| `lang` | رمز اللغة | آخر لغة اختيرت في الـ WebUI. |
| `spoof_version` | `never` / `rom` / `force` | كيفية تطبيق مجموعة إصدار Android. `never` هو الافتراضي. يطبّق `rom` إصداراً مساوياً أو أقدم، الحقول الأربعة معاً أو لا شيء منها. يطبّق `force` الإصدار والاسم الرمزي كما هما مكتوبان، ويحتاج أيضاً إلى التأكيد الممنوح في WebUI على ذلك الهاتف. لا يتجاوز الـ SDK قيمة الـ ROM أبداً. |

## `global_fields`

تُطبَّق حقول Build في هذه القائمة على مستوى الجهاز بأكمله حتى في وضع ذي نطاق، لإبقاء قيمة
متسقة في كل مكان. استخدمها فقط للحقول الآمنة من ناحية الاتساق: security patch هو
المعتاد. **لا تضع** الهوية أو مجموعة إصدار Android هنا أبداً.

```json
"global_fields": ["SECURITY_PATCH"]
```

## محدِّث الوحدة

يحتفظ محدِّث الوحدة نفسها بإعداداته الخاصة في `/data/adb/COPG-VD/vdlu/config`، بواقع
`key=value` واحد في كل سطر. يكتبه تبويب **التحديثات** نيابةً عنك.

| المفتاح | الافتراضي | المعنى |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | المكان الذي يُقرأ منه feed التحديث الموقَّع. |
| `channel` | `stable` | أي خط من الإصدارات يُتَّبع. |
| `auto_on_reboot` | `1` | البحث عن إصدار جديد عند كل إقلاع. أي تحديث بدأ فعلاً يُستكمل في كل الأحوال. |
| `auto_on_webui_open` | `1` | البحث عن إصدار جديد عند فتح الـ WebUI. |
| `net_policy` | `any` | الشبكات التي يجوز للفحص التلقائي استخدامها. |
| `boot_retry_minutes` | `1440` | المدة التي يواصل فيها الإقلاع المحاولة ما دامت الشبكة غير متاحة بعد. |
| `profile`، `pubkey_dir`، `key_id` | `hardened`، `keyring`، `vd-2026` | كيفية التحقق من الـ feed. اتركها كما هي: بدون المفتاح الصحيح يُرفض كل تحديث. |

إذا غاب `source` أو `channel` أو `key_id` أو `boot_retry_minutes` فإنه يُعاد عند الإقلاع. أما مفتاحا
التبديل `auto_*` فهما اختيارك ولا يُستعادان أبداً.

## مثال

```json
{
  "scope_mode": "playstore",
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  },
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD-Settings": { "autoupdate": true, "spoof_version": "never" }
}
```

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها؛ راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
