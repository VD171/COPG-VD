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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · فارسی · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# مرجع پیکربندی

کل ماژول توسط یک فایل هدایت می‌شود: `/data/adb/COPG-VD/COPG-VD.json`. WebUI آن را برای شما
می‌نویسد، اما می‌توانید آن را با دست ویرایش کنید. یک نمونه عرضه‌شده در
`module/COPG-VD.json.example` قرار دارد.
این تنها منبع حقیقت است. نسخه‌ای که زیر دایرکتوری ماژول قرار دارد فقط سابقه‌ای است از آنچه آخرین boot اعمال کرده است. پیکربندی باقی‌مانده از نسخه‌ای قدیمی‌تر در `/data/adb/COPG-VD.json` به‌طور خودکار به این دایرکتوری منتقل می‌شود. لاگ و وضعیت خودِ ماژول (`update.log`، `update.state`، `version.state`) و پوشه به‌روزرسانِ ماژول (`vdlu/`) هم اینجا قرار دارند.

قواعد:

- **رشته‌ها فقط از دابل‌کوت استفاده می‌کنند**، مانند JSON.
- **هر فیلد اختیاری است.** فیلدی که ارائه نشده باشد نادیده گرفته می‌شود و مقدار خود رام
  حفظ می‌شود.
- پس از ویرایش با دست **تحلیل** را اجرا کنید: فایلی که parse نمی‌شود باعث می‌شود ماژول
  **هیچ چیزی** را spoof نکند، و فقط logcat این را می‌گوید.

## کلیدهای سطح-بالا

| کلید | نوع | معنا |
|---|---|---|
| `scope_mode` | string | `playstore` (پیش‌فرض)، `global`، `whitelist` یا `blacklist`. [USER-GUIDE.md](USER-GUIDE.md) را ببینید. |
| `scope_whitelist` | array | پکیج‌هایی که وقتی `scope_mode` برابر `whitelist` است spoof می‌گیرند. |
| `scope_blacklist` | array | پکیج‌هایی که وقتی `scope_mode` برابر `blacklist` است مستثنا می‌شوند. |
| `scope_playstore_targets` | array | پردازه‌هایی که وقتی `scope_mode` برابر `playstore` است spoof می‌گیرند. خالی یا غایب یعنی Google Play services، پردازه unstable آن و Play Store. |
| `COPG-VD` | object | پروفایل: فیلدهای Build که باید ارائه شوند (پایین را ببینید). |
| `COPG-VD-Delete` | array | نام فیلدهایی که باید حذف شوند به جای تنظیم (فیلد Build برابر null می‌شود؛ یک property با `resetprop --delete` حذف می‌شود). |
| `COPG-VD-Settings` | object | تنظیمات ماژول که همراه پروفایل سفر می‌کنند (پایین را ببینید). |
| `motor_jni` | bool | موتور فیلدهای Build (`android.os.Build.*` را بازنویسی می‌کند). پیش‌فرض `true`. |
| `motor_prop_hook` | bool | موتور property به ازای هر پردازه (remap تمیز property). فقط وقتی اجرا می‌شود که `prop_method` برابر `mmap` باشد. |
| `prop_method` | string | `off` (پیش‌فرض) یا `mmap`. با `off` موتور property هیچ کاری نمی‌کند. |
| `resetprop` | object | گروه‌های property سراسری دستگاه: `{ "enabled": true, "grupos": { "identity": true } }`. گروه‌ها عبارت‌اند از `identity`، `version`، `boot_state`، `selinux_bootmode`، `adb_usb`، `anti_emulator` و `cleanup`. گروهی که ذکر نشود روشن است. |
| `motor_drm` | bool | موتور DRM / Widevine. پیش‌فرض `false`. |
| `drm_targets` | array | اپ‌هایی که spoof مربوط به DRM را صرف‌نظر از `scope_mode` می‌گیرند. خالی = از scope پیروی کن. |
| `global_fields` | array | فیلدهای Build که حتی در یک حالت scoped به صورت سراسری در دستگاه اعمال می‌شوند، فقط برای فیلدهای ایمن از نظر همخوانی. |
| `process_overrides` | object | override فیلد به ازای هر پردازه: `{ "process.name": { "FIELD": "value" } }`. یک ورودی زیرپردازه‌های آن اپ را هم پوشش می‌دهد. |
| `verbose_logs` | bool | جزئیات اضافی logcat برای دیباگ. پیش‌فرض `false`. |

## شیء پروفایل `COPG-VD`

هر ورودی یک فیلد دستگاه است که به پردازه‌های هدف ارائه می‌شود. رایج‌ترین‌ها:

| گروه | فیلدها |
|---|---|
| Identity | `BRAND`، `DEVICE`، `MANUFACTURER`، `MODEL`، `PRODUCT`، `FINGERPRINT`، `BOARD`، `HARDWARE` |
| Build id | `DISPLAY`، `ID`، `INCREMENTAL`، `TIMESTAMP`، `HOST`، `USER`، `BOOTLOADER`، `ODM_SKU`، `SKU` |
| Attestation | `SECURITY_PATCH`، `FIRST_API_LEVEL`، `UUID`، `SDK_FINGERPRINT` |
| Version (خاص) | `ANDROID_VERSION`، `SDK_INT`، `SDK_FULL`، `CODENAME`، `PREVIEW_SDK` |

فیلدهای Build از نوع `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`، `DEVICE_FOR_ATTESTATION`،
`MANUFACTURER_FOR_ATTESTATION`، `MODEL_FOR_ATTESTATION`، `PRODUCT_FOR_ATTESTATION`) کلید
جداگانه‌ای نیستند: همیشه فیلد ساده را بازتاب می‌دهند، پس این دو هرگز با هم اختلاف ندارند. `TYPE` و
`TAGS` همیشه به صورت `user` و `release-keys` ارائه می‌شوند.

> **گروه version خاص است.** `ANDROID_VERSION`، `SDK_INT`، `SDK_FULL` و `CODENAME`
> رام شما را توصیف می‌کنند، نه دستگاه spoof‌شده را. آن‌ها در پروفایل عرضه‌شده نیستند و فقط وقتی
> `COPG-VD-Settings.spoof_version` اجازه دهد اعمال می‌شوند. شماره SDK هرگز از شماره رام بالاتر نمی‌رود،
> چون این کار تلفن را softloop می‌کند. [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap) را ببینید.

### state های فیلد

| State | چگونه | نتیجه |
|---|---|---|
| Set | `"KEY": "value"` | مقدار را می‌نویسد. |
| Empty | `"KEY": ""` | یک مقدار خالی می‌نویسد. |
| Delete | نام در `"COPG-VD-Delete": [ ... ]` | فیلد را حذف می‌کند. |
| Skip | کلید را کنار بگذارید | مقدار خود رام را حفظ می‌کند. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` یا `L3`) سطح Widevine است که وقتی `motor_drm` روشن باشد گزارش می‌شود.

## `COPG-VD-Settings`

تنظیماتی که همراه پروفایل سفر می‌کنند، پس یک backup انتخاب‌های شما را حمل می‌کند.

| کلید | نوع / مقادیر | معنا |
|---|---|---|
| `resetprop` | bool | اینکه آیا موتور سراسری resetprop اجرا شود. |
| `autoupdate` | bool | اینکه آیا `fingerprint-update.sh` یک بار در هر boot اجرا شود. پیش‌فرض روشن. |
| `lang` | کد زبان | زبانی که آخرین بار در WebUI انتخاب شده است. |
| `spoof_version` | `never` / `rom` / `force` | چگونه گروه version اندروید اعمال شود. `never` پیش‌فرض است. `rom` نسخه‌ای را اعمال می‌کند که یکسان یا قدیمی‌تر باشد، هر چهار فیلد با هم یا هیچ‌کدام. `force` نسخه و نام رمز را همان‌طور که نوشته شده‌اند اعمال می‌کند، و به تأییدی که در WebUI همان تلفن داده شده هم نیاز دارد. SDK هرگز از SDK رام بالاتر نمی‌رود. |

## `global_fields`

فیلدهای Build در این فهرست حتی در یک حالت scoped به صورت سراسری در دستگاه اعمال می‌شوند، تا
یک مقدار همه‌جا سازگار بماند. فقط برای فیلدهای ایمن از نظر همخوانی از آن استفاده کنید -
security patch مورد معمول است. **هرگز** identity یا گروه version اندروید را اینجا نگذارید.

```json
"global_fields": ["SECURITY_PATCH"]
```

## به‌روزرسانِ ماژول

به‌روزرسانِ خود ماژول تنظیماتش را در `/data/adb/COPG-VD/vdlu/config` نگه می‌دارد، در هر خط یک
`key=value`. تب **به‌روزرسانی‌ها** آن را برای شما می‌نویسد.

| کلید | پیش‌فرض | معنا |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | جایی که feed امضاشده به‌روزرسانی از آن خوانده می‌شود. |
| `channel` | `stable` | کدام خط از انتشارها دنبال شود. |
| `auto_on_reboot` | `1` | در هر boot به دنبال نسخه جدید بگردد. به‌روزرسانی‌ای که از قبل در جریان است در هر حال تمام می‌شود. |
| `auto_on_webui_open` | `1` | هنگام باز شدن WebUI به دنبال نسخه جدید بگردد. |
| `net_policy` | `any` | بررسی خودکار از کدام شبکه‌ها می‌تواند استفاده کند. |
| `boot_retry_minutes` | `1440` | یک boot تا چه مدت، وقتی هنوز شبکه‌ای نیست، به تلاش ادامه می‌دهد. |
| `profile`، `pubkey_dir`، `key_id` | `hardened`، `keyring`، `vd-2026` | feed چگونه تأیید می‌شود. آن‌ها را همان‌طور که هستند بگذارید: بدون کلید درست هر به‌روزرسانی رد می‌شود. |

اگر `source`، `channel`، `key_id` یا `boot_retry_minutes` موجود نباشد، هنگام boot سر جایش برگردانده می‌شود. دو
سوئیچ `auto_*` انتخاب خود شماست و هرگز بازگردانده نمی‌شوند.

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

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است؛ به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
