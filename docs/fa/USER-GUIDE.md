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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · فارسی · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# راهنمای کاربر

COPG-VD شناسه دستگاه (fingerprint) و build را بازنویسی می‌کند تا اپ‌هایی که انتخاب می‌کنید
به جای دستگاه واقعی شما یک Pixel ببینند. این راهنما شما را از نصب تا یک پیکربندی کارآمد و
انتخاب‌های میان راه هدایت می‌کند. برای هر فیلد و مقدار، [CONFIGURATION.md](CONFIGURATION.md) را ببینید؛
برای اینکه درون آن چطور کار می‌کند، [ARCHITECTURE.md](ARCHITECTURE.md) را ببینید.

## نصب

1. فایل zip را در KernelSU، APatch یا Magisk فلش کنید و ری‌استارت کنید.
2. Zygisk باید فعال باشد (توکار، یا ReZygisk / Zygisk Next). کاربران Magisk: Zygisk را فعال کنید.
3. ماژول یک پروفایل Pixel را همراه دارد، پس درست بعد از ری‌استارت استک Google Play
   همان Pixel را می‌بیند. با یک fingerprint کارآمد نیازی به PlayIntegrityFix یا
   GooglePhotosUnlimited ندارید.

WebUI را از مدیر روت خود باز کنید تا ماژول را هدایت کنید. کاربران Magisk آن را با
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) یا [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) یا [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases) باز می‌کنند. همه چیز
همچنین مستقیماً در `/data/adb/COPG-VD/COPG-VD.json` قابل ویرایش است.

## چه کسی spoof را می‌بیند (scope)

`scope_mode` تعیین می‌کند که کدام پردازه‌ها هویت جعلی را دریافت کنند. در یک حالت scoped،
هویت توسط Zygisk به صورت per-process تحویل داده می‌شود و از طریق property های سراسری به
بقیه سیستم **درز نمی‌کند**.

| حالت | چه کسی spoof را می‌گیرد |
|---|---|
| `playstore` (پیش‌فرض) | فقط استک Play: Google Play services، پردازه ناپایدار آن و Play Store. |
| `global` | کل دستگاه: هر پردازه. |
| `whitelist` | فقط اپ‌های فهرست‌شده در `scope_whitelist`. |
| `blacklist` | هر اپ به جز آن‌هایی که در `scope_blacklist` هستند. |

با `playstore` شروع کنید. این سبک‌ترین گزینه است و spoof را از اپ‌های نامرتبط
دور نگه می‌دارد.

## موتورها

هر موتور مستقل است و می‌توان آن را خاموش کرد. فیلدهای Build و resetprop به صورت پیش‌فرض روشن
هستند، property hook و DRM خاموش‌اند.

- **فیلدهای Build (`motor_jni`)**: `android.os.Build.*` را در پردازه‌های هدف بازنویسی
  می‌کند. این همان چیزی است که بیشتر اپ‌ها می‌خوانند.
- **Property hook (`motor_prop_hook`)**: property های سیستمی جعلی را به پردازه‌های هدف
  ارائه می‌دهد، از طریق یک remap تمیز (clean-room) و per-process از ناحیه property (بدون
  hook تابع). به صورت پیش‌فرض خاموش است: آن را در تب Spoofing روشن کنید
  (`"prop_method": "mmap"`).
- **resetprop**: property های سیستم را به صورت سراسری در دستگاه، گروه به گروه بازنویسی
  می‌کند (identity، version، boot state، SELinux، adb/usb، anti-emulator و یک پاس پاک‌سازی).
  در یک حالت scoped، گروه‌های identity و version از پاس سراسری دستگاه کنار گذاشته می‌شوند
  (Zygisk آن‌ها را per-process تحویل می‌دهد)؛ گروه‌های boot، lock و SELinux سراسری باقی
  می‌مانند. آن را در `COPG-VD-Settings.resetprop` تغییر دهید.
- **DRM / Widevine (`motor_drm`، پیش‌فرض خاموش)**: یک سطح امنیتی Widevine انتخاب‌شده
  (L1 یا L3) را به اپ‌هایی که آن را می‌خوانند گزارش می‌دهد. بخش DRM در پایین را ببینید.

## تازه نگه داشتن fingerprint

یک fingerprint کهنه می‌شود: Google تصاویر کارخانه را می‌چرخاند و یک fingerprint قدیمی
به‌تدریج ارزش خود را از دست می‌دهد. `fingerprint-update.sh` مال شما را از جدیدترین تصویر
کارخانه Google به‌روز نگه می‌دارد.

- از WebUI (تب ابزارها): **بررسی به‌روزرسانی** و **به‌روزرسانی اکنون**.
- به‌خودی‌خود، **یک بار در هر boot**: **به‌روزرسانی خودکار JSON هنگام بوت** (به صورت پیش‌فرض روشن).
  در پس‌زمینه اجرا می‌شود، حدود ده دقیقه تلاش مجدد می‌کند چون معمولاً هنگام boot وای‌فای هنوز
  بالا نیامده، و هرگز boot را به تأخیر نمی‌اندازد.
- فقط فیلدهای build را بازنویسی می‌کند (fingerprint، ID، display، incremental، timestamp،
  security patch، preview SDK، SDK fingerprint، UUID، host، user). هر چیزی که سفارشی کرده‌اید
  حفظ می‌شود و محتوای قبلی به صورت `.bak` ذخیره می‌شود.
- هرگز به عقب نمی‌رود (یک build قدیمی‌تر از upstream رد می‌شود). پروفایل یک Pixel دیگر درون
  کانال خودش به‌روز می‌شود، که از روی build دقیق آن پیدا می‌شود. اگر دستگاه یا build در
  فهرست نباشد هیچ چیزی اعمال نمی‌کند: یک fingerprint Pixel روی پروفایل دیگر
  بدتر از یک fingerprint قدیمی است.
- `resetprop` بلافاصله پس از یک به‌روزرسانی دوباره اعمال می‌شود، اما `android.os.Build`
  هنگام شروع zygote نوشته می‌شود، پس برای رسیدن مقادیر جدید به اپ‌ها **ری‌استارت** کنید. لاگ:
  `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## تله نسخه اندروید

سخت‌ترین چیزی که باید درست انجام شود. `ANDROID_VERSION`، `SDK_INT`، `SDK_FULL` و `CODENAME`
**رام شما** را توصیف می‌کنند، نه دستگاهی که spoof می‌کنید. گفتن به اپ‌ها که SDK جدیدتر از
آن چیزی است که framework واقعاً هست باعث می‌شود آن‌ها API هایی را فراخوانی کنند که وجود
ندارند: اپ‌های Google کرش می‌کنند، تلفن ری‌استارت می‌شود، و از نو شروع می‌شود. خود boot کامل
می‌شود، پس این یک **softloop** است که هیچ چیزی در لاگ‌های boot باقی نمی‌گذارد.

این فیلدها در config عرضه‌شده نیستند و به‌روزرسان هرگز آن‌ها را نمی‌نویسد. **Spoof
Android version** (`COPG-VD-Settings.spoof_version`) تعیین می‌کند که آیا اصلاً اعمال شوند:

- `never` (پیش‌فرض): از نسخه خود رام استفاده می‌شود.
- `rom`: نسخه پروفایل را وقتی اعمال می‌کند که با نسخه رام یکسان یا از آن قدیمی‌تر باشد. چهار فیلد یا
  با هم اعمال می‌شوند یا اصلاً اعمال نمی‌شوند. یکی از آن‌ها کافی است، بقیه پر می‌شوند، و مقدارهایی که
  با هم سازگار نیستند (Android 15 با SDK 33) رد می‌شوند.
- `force`: نسخه و نام رمز را دقیقاً همان‌طور که در پروفایل هستند اعمال می‌کند، حتی جدیدتر از رام.
  اپ‌ها ممکن است متوجه مقدارهای ناسازگار شوند، و اپ‌های Google ممکن است کرش کنند. تا وقتی آن را
  تغییر ندهید روشن می‌ماند.

شماره SDK هرگز از شماره رام بالاتر نمی‌رود، انتخاب هر چه باشد. تب دستگاه پیش از ری‌استارت نشان می‌دهد
هر انتخاب چه می‌کند، و **تحلیل** توضیح می‌دهد چرا یک نسخه اعمال نمی‌شود.

**خودبه‌خود برگردانده می‌شود.** بوت با نسخه تغییریافته در دقیقه‌های اول آزمایشی است. اگر تلفن softloop
کند یا بوت را کامل نکند، ماژول به `never` برمی‌گردد و WebUI این را می‌گوید. برای تلاش دوباره،
روی **تلاش مجدد** بزنید.

نسخه واقعی از `/system/build.prop` خوانده می‌شود، هرگز از `getprop` (که دقیقاً همان چیزی
است که این ماژول آن را جعل می‌کند). `force` به تأییدی که در WebUI همان تلفن داده شده هم نیاز دارد،
پس بازگردانی یک backup قدیمی نمی‌تواند آن را پشت سر شما روشن کند.

## DRM / Widevine

به صورت پیش‌فرض خاموش (`motor_drm`). وقتی روشن باشد، یک سطح Widevine انتخاب‌شده،
`DRM_SECURITY_LEVEL` (`L1` یا `L3`)، را به اپ‌هایی که آن را می‌خوانند گزارش می‌دهد.

به صورت پیش‌فرض spoof مربوط به DRM از `scope_mode` پیروی می‌کند. برای اعمال آن به مجموعه
خاصی از اپ‌ها در عوض, مستقل از scope اصلی, آن‌ها را در `drm_targets` فهرست کنید. سپس ماژول
در یک اپ فهرست‌شده **فقط** برای hook مربوط به DRM بارگذاری‌شده باقی می‌ماند، حتی وقتی آن اپ
بیرون از scope اصلی باشد؛ یک فهرست خالی یا غایب یعنی از scope پیروی کن. این به یک حالت scoped
نیاز دارد (نه `global`)، و در **ری‌استارت** بعدی اثر می‌کند.

## تحلیل: config خود را بررسی کنید

**تحلیل** در WebUI (یا `fingerprint-update.sh analyze`) config را به همان شکلی که هست
بازرسی می‌کند و به شما می‌گوید چه چیزی اشتباه است پیش از آنکه یک اپ بگوید:

- نسخه در برابر رام (آیا softloop می‌کند؟)،
- اینکه آیا فایل هنوز parse می‌شود (یک فایل خراب باعث می‌شود ماژول **هیچ چیزی** را spoof
  نکند، و فقط logcat این را می‌گوید)،
- اینکه آیا fingerprint با فیلدهای اطرافش همخوانی دارد،
- کلیدهایی که ماژول نمی‌خواند، تاریخ‌های مشکوک، و اینکه آیا property های زنده از پیش آنچه
  config می‌خواهد را حمل می‌کنند.

هر وقت config را با دست ویرایش کردید آن را اجرا کنید.

## WebUI

اختیاری، اما راه آسان برای هدایت همه چیز. شش تب:

- **درباره**: اطلاعات ماژول و نسخه.
- **دستگاه**: هر فیلد build، به ازای هر state تنظیم‌شده و بر اساس دسته گروه‌بندی‌شده.
- **Spoofing**: حالت scope و کلیدهای موتورها.
- **سیستم**: گروه‌های resetprop.
- **ابزارها**: تحلیل، بررسی به‌روزرسانی، به‌روزرسانی اکنون، دریافت پروفایل Pixel، Backup / Restore،
  به‌روزرسانی خودکار هنگام boot، لاگ زنده، و گزارش تشخیص (یک دکمه برای خواندن و صادر کردن هر چیز مفید برای یک گزارش باگ).
- **به‌روزرسانی‌ها**: به‌روزرسانی‌های خود ماژول، از همین‌جا بررسی و اعمال می‌شوند.

هر چیزی که نیاز دارد درون ماژول عرضه می‌شود؛ فقط قابلیت‌های به‌روزرسانی آن هنگام استفاده به اینترنت دسترسی دارند.

## عیب‌یابی

- **یک اپ هنوز دستگاه واقعی را می‌بیند.** scope را بررسی کنید: در `playstore` فقط استک
  Play پوشش داده می‌شود. مطمئن شوید که config پارس می‌شود (تحلیل را اجرا کنید). پس از
  تغییر موتورها، `drm_targets` یا پروفایل، **ری‌استارت** کنید: Zygisk هنگام شروع zygote
  scope را می‌خواند.
- **Google Play هنوز پروفایل قدیمی را می‌بیند.** مطمئن شوید که fingerprint تازه است (بررسی به‌روزرسانی)
  و اینکه `SECURITY_PATCH` در `global_fields` هست تا به صورت سراسری در دستگاه همخوان بماند.
  Google Play services را ری‌استارت کنید تا پروفایل را دوباره بخواند.
- **تلفن پس از فعال کردن version spoofing دچار softloop می‌شود.** این همان تله نسخه اندروید بالاست.
  ماژول متوجه می‌شود و خودش به `never` برمی‌گردد. در نسخه قدیمی‌تر ماژول، `spoof_version` را دستی به
  `never` برگردانید.
- **WebUI روی Magisk باز نمی‌شود.** از [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) یا [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) یا [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases) استفاده کنید.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است؛ به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
