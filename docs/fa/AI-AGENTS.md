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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · فارسی · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# عامل‌های هوش مصنوعی: سطح کنترل

COPG-VD از مشارکت‌کنندگان هوش مصنوعی و عامل‌ها استقبال می‌کند، و کل ماژول طوری ساخته شده که به‌صورت
headless هدایت شود، بدون scrape کردن WebUI. دو سطح وجود دارد، و عاملی که با دسترسی root اجرا می‌شود
(همان‌طور که WebUI انجام می‌دهد) از هر دو استفاده می‌کند:

1. **فایل پیکربندی** `/data/adb/COPG-VD/COPG-VD.json`, تنها منبع حقیقت. هر فیلد پروفایل و هر تنظیم اینجا
   قرار دارد؛ خواندن و نوشتن این فایل همان راهی است که با آن آنچه ماژول جعل می‌کند را تغییر می‌دهید.
2. **نقطه ورود shell** `fingerprint-update.sh`, یک اسکریپت با افعال پایدار برای بررسی، اعمال و دریافت
   پروفایل‌ها.

## فایل پیکربندی

`/data/adb/COPG-VD/COPG-VD.json` یک آبجکت ساده JSON است. ماژول آن را از پروسه‌های تزریق‌شده از طریق یک
قاعده اختصاصی SELinux که خودش ارائه می‌دهد می‌خواند؛ و هیچ اعتبارنامه‌ای در خود ندارد. یک نمونه ارائه‌شده
در `module/COPG-VD.json.example` قرار دارد که با هر انتشار از جدیدترین ایمیج کارخانه‌ای Google تازه می‌شود.

قواعدی که یک عامل باید رعایت کند:

- **رشته‌ها فقط با گیومه دوتایی**، مانند JSON.
- **هر فیلد اختیاری است.** فیلدی که ارائه نشود نادیده گرفته می‌شود و مقدار خودِ رام حفظ می‌شود.
- کلیدهای سطح بالا که ماژول را هدایت می‌کنند عبارت‌اند از `scope_mode`، `scope_whitelist`،
  `scope_blacklist`، `motor_jni`، `motor_prop_hook`، `prop_method`، `motor_drm`، `drm_targets`، `global_fields`، `process_overrides`، `resetprop`، آبجکت `COPG-VD`
  (فیلدهای Build)، یک فهرست `COPG-VD-Delete` و یک آبجکت `COPG-VD-Settings` (`resetprop`، `autoupdate`،
  `spoof_version`). [مرجع پیکربندی](CONFIGURATION.md) هر یک را مستند می‌کند.
- `"spoof_version": "force"` فقط همراه با تأییدی که در WebUI همان گوشی داده شده کار می‌کند، تا بازگرداندن
  یک پشتیبان قدیمی نتواند آن را بی‌سروصدا روشن کند. نوشتن دستیِ `force` هیچ اثری ندارد: از کاربر بخواهید
  آن را در تب دستگاه انتخاب کند.
- `sh /data/adb/modules/COPG-VD/version.sh preview [never|rom|force]` می‌گوید یک سیاست نسخه با پیکربندی
  فعلی چه می‌کند، بدون اینکه چیزی را تغییر دهد.
- پس از ویرایش فایل، **`analyze`** را اجرا کنید (پایین‌تر): فایلی که parse نشود باعث می‌شود ماژول **هیچ
  چیزی** را جعل نکند، و فقط logcat این را می‌گوید.

یک پیکربندی تغییریافته در شروع پروسه بعدی به اپ‌ها می‌رسد. propertyهای تحویل‌داده‌شده توسط `resetprop` را
می‌توان بدون ریبوت دوباره اعمال کرد (`service.sh --props-only`)، اما فیلدهای `android.os.Build.*` را
کتابخانه Zygisk هنگام شروع zygote می‌نویسد، پس برای رسیدن آن‌ها به اپ‌ها **یک ریبوت لازم است**.

## قرارداد shell

```
sh /data/adb/modules/COPG-VD/fingerprint-update.sh <verb> [arg]
```

اسکریپت خطوط خوانا برای انسان را چاپ می‌کند؛ خطوط خوانا برای ماشین با `status:` آغاز می‌شوند. کد خروج آن
هنگام موفقیت `0` و هنگام شکست غیرصفر است.

| فعل | چه می‌کند | خروجی معمول |
|---|---|---|
| `check` | پروفایل نصب‌شده را با جدیدترین build از upstream مقایسه می‌کند، چیزی نمی‌نویسد. | `status: update-available` \| `status: up-to-date` \| `status: local-newer` \| `status: unknown-build` \| `status: skipped-custom-device` \| `status: no-config` \| `status: failed` |
| `apply` | جدیدترین پروفایل را دریافت و آن را در پیکربندی ادغام می‌کند (فقط فیلدهای build؛ کلیدهای دیگر شما حفظ می‌شوند). | `status: applied` \| `status: up-to-date` \| `status: local-newer` \| `status: analyze-red` \| `status: skipped-custom-device` \| `status: unknown-build` \| `status: failed` |
| `analyze` | پیکربندی را در وضعیت فعلی‌اش بررسی می‌کند (parse، نسخه در برابر رام، انسجام fingerprint، کلیدهای ناشناخته، تاریخ‌ها، propها). گزارشی چاپ می‌کند و فقط با یک یافته قرمز با کد غیرصفر خارج می‌شود. | یک گزارش متنی، سپس `status: analyze-ok` \| `status: analyze-warn` \| `status: analyze-red` |
| `fetch-index` | فهرست امضاشده دستگاه‌ها را دانلود و تأیید می‌کند و آن را چاپ می‌کند (`index.json`). | JSON فهرست \| `status: sig-failed` \| `status: download-failed` \| `status: bad-index` \| `status: no-downloader` |
| `fetch <path>` | `build.prop` یک دستگاه را دانلود می‌کند (مسیر از فهرست، مثلا `pixel-9a/latest.prop`) و فیلدهای build آن را در پیکربندی می‌نویسد. | `status: fetched` \| `status: no-arg` \| `status: bad-path` \| `status: no-downloader` \| `status: download-failed` \| `status: sig-failed` \| `status: bad-prop` \| `status: map-failed` \| `status: no-config` \| `status: write-failed` |
| `sync-settings` | وضعیت/پیکربندی را از چیدمان مسطح قدیمی به `/data/adb/COPG-VD/` منتقل می‌کند. | - |
| `migrate` | مهاجرت یک‌باره پیکربندی میان نسخه‌های ماژول. | `status: migrated` \| `status: nothing-to-migrate` |
| `boot` | به‌روزرسانی خودکار یک‌بار-در-هر-بوت؛ برای `service.sh` در نظر گرفته شده، نه برای استفاده تعاملی. | `update.status` را می‌نویسد |

هر دانلود پیش از استفاده اعتبارسنجی می‌شود (اگر دستگاه `curl` داشته باشد از آن استفاده می‌شود، وگرنه از busybox `wget`، که نمی‌تواند TLS
را اعتبارسنجی کند)، و به‌روزرسانِ پروفایل هرگز به عقب برنمی‌گردد: یک build از upstream که قدیمی‌تر از
نسخه نصب‌شده باشد رد می‌شود. فهرست feed و هر `.prop` یک امضای جداگانه ed25519 را حمل می‌کنند که پیش از
خوانده‌شدن محتوا تأیید می‌شود.

## جریان‌های معمول عامل

- **تازه نگه داشتن پروفایل:** `check`؛ اگر `status: update-available` بود، `apply`؛ سپس ریبوت کنید تا
  `Build.*` جدید به اپ‌ها برسد.
- **تعویض به یک پروفایل Pixel دیگر:** `fetch-index`، یک مسیر دستگاه را از فهرست انتخاب کنید، `fetch
  <path>`، `analyze` را اجرا کنید تا از منسجم‌بودن پیکربندی مطمئن شوید، سپس ریبوت کنید.
- **تغییر دامنه یا یک engine:** `scope_mode` (یا یک کلید engine) را در فایل پیکربندی ویرایش کنید،
  `analyze` را اجرا کنید، سپس برای تغییرهای تحویل‌داده‌شده از طریق property، `service.sh --props-only`، یا
  برای فیلدهای Build ریبوت کنید.

## حفاظ‌های ایمنی

- تغییر پیکربندی یا اعمال یک پروفایل آنچه را که هر اپ هدف می‌بیند تغییر می‌دهد؛ پیش از نوشتن، قصد را تأیید
  کنید، همان‌طور که WebUI انجام می‌دهد.
- هرگز یک گارد انسجام واقعی را شل نکنید: SDK تحت هر سیاستی به framework واقعی سقف‌گذاری شده است، سازنده
  همگام با بقیه پروفایل می‌ماند، و پروفایلِ مربوط به دستگاهی دیگر رد می‌شود. این‌ها عمدی هستند و نباید دور
  زده شوند.
- پیکربندی سطح پشتیبانی‌شده است. خودِ WebUI را scrape یا خودکارسازی نکنید.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است؛ به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
