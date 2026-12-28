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

# COPG-VD

<p align="center">
  <img src="images/logo-wordmark.png" alt="COPG-VD" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/COPG-VD?label=release&color=2ee89d" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/COPG-VD/releases"><img src="https://img.shields.io/github/downloads/VD171/COPG-VD/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/COPG-VD/stargazers"><img src="https://img.shields.io/github/stars/VD171/COPG-VD?color=d29922" alt="Stars"></a>
</p>

<p align="center" dir="rtl">
  <b>یک جعل‌کننده دستگاه: fingerprint و build دستگاه را بازنویسی می‌کند تا اپ‌ها به‌جای دستگاه واقعی، دستگاهی را که شما انتخاب می‌کنید ببینند.</b><br>
  روی Zygisk (KernelSU، APatch یا Magisk) اجرا می‌شود و به‌طور پیش‌فرض دامنه جعل را به استک Google Play محدود می‌کند: جایگزینی سبک‌تر و مقاوم‌تر برای PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/fa-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/fa-USER-GUIDE">راهنمای کاربر</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/fa-CONFIGURATION">مرجع پیکربندی</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/fa-ARCHITECTURE">معماری</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/fa-FILE-STRUCTURE">ساختار فایل</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/fa-AI-AGENTS">عامل‌های هوش مصنوعی</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · فارسی · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/fa/device.png" width="24%" alt="Device"> <img src="docs/screenshots/fa/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/fa/system.png" width="24%" alt="System"> <img src="docs/screenshots/fa/tools.png" width="24%" alt="Tools">
</p>

---

<div dir="rtl">

## چرا

شمار فزاینده‌ای از اپ‌ها وقتی دستگاهی که می‌بینند یک تلفن تمیز و دارای گواهی نباشد، از اجرا سر باز می‌زنند یا بی‌سروصدا کیفیت خود را پایین می‌آورند: بررسی‌های گواهی، سطوح DRM و بررسی‌های دستگاهِ مخصوص هر اپ، همگی fingerprint مربوط به build و propertyهای سیستم را می‌خوانند. COPG-VD این هویت را بازنویسی می‌کند تا اپ‌ها به‌جای دستگاه واقعی شما یک Pixel منسجم (یا هر دستگاهی که پیکربندی کنید) ببینند. با یک fingerprint سالم معمولا نیازی به PlayIntegrityFix یا GooglePhotosUnlimited ندارید: این یک جایگزین سبک‌تر و مقاوم‌تر است و به‌طور پیش‌فرض دامنه جعل را به استک Google Play محدود می‌کند تا بقیه سیستم شما دست‌نخورده بماند.

## ویژگی‌ها

- **کنترل دامنه (Scope):** هویت جعلی را فقط به استک Google Play (پیش‌فرض)، به کل دستگاه، به یک whitelist، یا به همه چیز به‌جز یک blacklist تحویل دهید. در حالت با دامنه محدود، Zygisk هویت را پر-پروسه تحویل می‌دهد، پس هرگز از طریق propertyهای سراسری نشت نمی‌کند.
- **موتورهای مستقل:** فیلدهای Build (یک بازنویسی `android.os.Build.*` از طریق JNI)، یک property hook پر-پروسه به‌شیوه clean-room (بدون hook تابعی)، `resetprop` گروه‌بندی‌شده، و یک سطح اختیاری DRM / Widevine (L1 یا L3) با فهرست اهداف خودش. هر کدام را می‌توان خاموش کرد.
- **کنترل پر-فیلد:** هر فیلد Build را می‌توان تنظیم، خالی، حذف یا رد کرد، همراه با یک فهرست `global_fields` برای مقادیری که باید در سراسر دستگاه یکدست بمانند.
- **fingerprint همیشه تازه:** یک پروفایل Pixel درون جعبه ارائه می‌شود و یک بار در هر بوت خود را از جدیدترین ایمیج کارخانه‌ای Google تازه می‌کند؛ می‌توانید از طریق WebUI یک پروفایل Pixel دیگر هم بگیرید. هرگز به نسخه قدیمی‌تر برنمی‌گردد و پروفایلِ مربوط به دستگاهی دیگر را رد می‌کند.
- **سیاست امن نسخه Android:** SDK تحت هیچ سیاستی بالاتر از framework واقعی شما برده نمی‌شود (بالا بردن آن فقط تلفن را softloop می‌کند).
- **تحلیل:** پیکربندی را در برابر رام و propهای شما بررسی می‌کند و هر ناسازگاری را پیش از رسیدن به اپ‌ها گزارش می‌دهد.
- **WebUI:** شش تب برای راندن همه چیز؛ آن‌ها به‌صورت محلی اجرا می‌شوند، و فقط قابلیت‌های به‌روزرسانی هنگام استفاده به اینترنت دسترسی دارند. فایل پیکربندی همه تنظیمات را در خود دارد تا پس از به‌روزرسانی ماژول حفظ شوند.
- **خودبه‌روزرسانی افزایشی (VDLU)** و یک کتابخانه بومی با **چهار ABI** (arm64-v8a، armeabi-v7a، x86، x86_64).

## عامل‌های هوش مصنوعی

COPG-VD را می‌توان به‌صورت headless اسکریپت‌نویسی کرد: کل ماژول با یک فایل JSON (`/data/adb/COPG-VD/COPG-VD.json`) و یک نقطه ورود shell یگانه، `fingerprint-update.sh`، با افعال پایدار (`check`، `apply`، `analyze`، `fetch-index`، `fetch <path>` و بیشتر) هدایت می‌شود. یک عامل که با دسترسی root اجرا می‌شود می‌تواند پیکربندی را بخواند و بنویسد و هر کاری را که WebUI می‌تواند انجام دهد، بدون scrape کردن WebUI، اجرا کند. به [docs/AI-AGENTS.md](docs/fa/AI-AGENTS.md) مراجعه کنید. وصله‌های هوش مصنوعی به همان میزان بازبینی هر وصله دیگری سنجیده می‌شوند.

## نصب

فایل zip را در KernelSU، APatch یا Magisk فلش کنید و ریبوت کنید. پروفایل Pixel ارائه‌شده بی‌درنگ برای اپ‌های هدف جعل می‌شود. نصب‌کننده یک gate یکپارچگی `.sha256` را اجرا می‌کند و در صورت وجود zip خراب یا بریده‌شده عملیات را لغو می‌کند (و در جایی که هیچ ابزار checksum موجود نیست به‌سلامت از آن می‌گذرد). به Zygisk، از طریق KernelSU، APatch یا Magisk، و دسترسی root نیاز دارد.

## امنیت

جعل تنها در سمت کاربر انجام می‌شود: COPG-VD هرگز SDK را بالاتر از framework واقعی شما نمی‌برد، سازنده را با بقیه پروفایل منسجم نگه می‌دارد، و نسخه واقعی را از `/system/build.prop` می‌خواند، هرگز از propertyهایی که جعل می‌کند. خودبه‌روزرسان به یک امضای معتبر ed25519 نیاز دارد و downgrade را رد می‌کند؛ جدا از آن دریافت‌های اختیاری به‌روزرسانی، WebUI هیچ درخواست شبکه‌ای نمی‌فرستد. مشکلات را مطابق [SECURITY.md](docs/fa/SECURITY.md) گزارش دهید.

## ساخت

همیشه release، هرگز debug. کتابخانه بومی و کمک‌کننده scope در CI برای هر چهار ABI ساخته می‌شوند؛ workflow انتشار، zip قابل فلش را مونتاژ می‌کند، همراه‌های `.sha256` پر-فایل را می‌نویسد، خط پایه (baseline) امضاشده VDLU را دوباره تولید می‌کند و با نام `github-actions[bot]` منتشر می‌کند. به [CONTRIBUTING.md](docs/fa/CONTRIBUTING.md) مراجعه کنید.

## چگونه استفاده کنیم؟
ماژول را نصب کنید، ریبوت کنید، و پروفایل ارائه‌شده (یک Pixel) برای اپ‌های هدف جعل می‌شود. با یک fingerprint سالم نیازی به PlayIntegrityFix یا GooglePhotosUnlimited ندارید.  
همه چیز در `/data/adb/COPG-VD/COPG-VD.json` یا از طریق WebUI پیکربندی می‌شود. همه فیلدها اختیاری هستند: فیلدی که ارائه نشود نادیده گرفته می‌شود.  

### Scope: چه کسی جعل را می‌بیند
`scope_mode` تصمیم می‌گیرد کدام پروسه‌ها هویت جعلی را دریافت کنند. در یک حالت با دامنه محدود، هویت توسط Zygisk به‌صورت پر-پروسه تحویل داده می‌شود و از طریق propertyهای سراسری به بقیه سیستم نشت نمی‌کند.  
* **Google Play** (`playstore`، پیش‌فرض): فقط استک Play (Google Play services، پروسه unstable آن و Play Store).  
* **Global**: کل دستگاه؛ هر پروسه آن را می‌بیند.  
* **فهرست سفید**: فقط اپ‌های موجود در `scope_whitelist`.  
* **فهرست سیاه**: هر اپ به‌جز آن‌هایی که در `scope_blacklist` هستند.  

### Engines: جعل چگونه تحویل داده می‌شود
هر کدام مستقل است و می‌توان آن را خاموش کرد:  
* **فیلدهای Build (JNI)**: `android.os.Build.*` را در پروسه‌های هدف بازنویسی می‌کند.  
* **هوک پراپرتی**: propertyهای سیستمی جعلی را به پروسه‌های هدف ارائه می‌دهد (یک remap پر-پروسه از ناحیه property به‌شیوه clean-room، بدون هیچ hook تابعی).  
* **resetprop**: propertyهای سیستم را بازنویسی می‌کند، مدیریت‌شده بر اساس گروه: identity، version، boot state، SELinux، adb/usb، anti-emulator و یک پاس پاکسازی. در یک حالت با دامنه محدود، گروه‌های identity و version خارج از resetprop سراسری دستگاه می‌مانند (Zygisk آن‌ها را پر-پروسه تحویل می‌دهد)؛ گروه‌های boot/lock/SELinux سراسری می‌مانند.  
* **DRM / Widevine** (به‌طور پیش‌فرض خاموش): یک سطح امنیتی Widevine انتخاب‌شده، L1 یا L3، را به اپ‌هایی که آن را می‌خوانند گزارش می‌دهد. به‌طور پیش‌فرض از دامنه بالا پیروی می‌کند؛ `drm_targets` (فهرستی از اپ‌ها) را تنظیم کنید تا جعل DRM فقط روی آن اپ‌ها اعمال شود، مستقل از `scope_mode`: ماژول فقط برای قلاب DRM در یک اپ فهرست‌شده بارگذاری‌شده می‌ماند، حتی وقتی آن اپ بیرون از دامنه اصلی باشد. خالی یا غایب یعنی پیروی از دامنه. (به یک حالت دارای دامنه نیاز دارد، نه Global.)  

### Fields: تنظیم، خالی، حذف یا رد کردن
درون آبجکت `COPG-VD` هر فیلد Build چهار حالت دارد:  
* **Set**: `"KEY": "value"` مقدار را می‌نویسد.  
* **Empty**: `"KEY": ""` یک مقدار خالی می‌نویسد.  
* **Delete**: برای حذف آن، کلید را در یک `"COPG-VD-Delete": [ ... ]` در سطح بالا فهرست کنید (یک فیلد Build به null تبدیل می‌شود، یک property با `resetprop --delete` حذف می‌شود).  
* **Skip**: کلید را کاملا کنار بگذارید؛ مقدار خودِ رام حفظ می‌شود.  

یک فهرست `"global_fields": [ ... ]` فیلدهای Build نام‌برده را حتی در یک حالت با دامنه محدود به‌صورت سراسری روی کل دستگاه اعمال می‌کند، تا یک مقدار همه‌جا یکدست بماند: فقط برای فیلدهای امن از نظر انسجام (مثلا security patch)، هرگز identity و هرگز گروه نسخه Android.  

### نمونه فایل پیکربندی JSON
`/data/adb/COPG-VD/COPG-VD.json`
```json
{
  "Instructions": "All fields are OPTIONAL and skipped if not provided. Use strings in double quotes only.",
  "Strings extracted from": "https://dl.google.com/developers/android/CANARY/images/factory/tegu_beta-zp11.261120.006-factory-fecd7c6d.zip",
  "scope_mode": "playstore",
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "BOOTLOADER": "unknown",
    "BOARD": "tegu",
    "HARDWARE": "tegu",
    "DISPLAY": "ZP11.261120.006",
    "ID": "ZP11.261120.006",
    "HOST": "c0cd3b326a6e",
    "INCREMENTAL": "17159518",
    "TIMESTAMP": "1796765702",
    "PREVIEW_SDK": "20261209",
    "USER": "android-build",
    "SDK_FINGERPRINT": "1f10a21c9358f4c23597cb994cf38e91",
    "UUID": "IHlS4O_rTD7P4bghTnYk2tP3g5UhG0hIbcn711vmdMg",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  }
}
```
مطمئن شوید که رشته‌ها را فقط داخل گیومه دوتایی قرار می‌دهید.  
بلوک بالا و `module/COPG-VD.json.example` با هر انتشار، مستقیماً از جدیدترین ایمیج کارخانه‌ای گوگل به‌روز می‌شوند.  

### به‌روز نگه داشتن fingerprint
`fingerprint-update.sh` آن فایل را دریافت کرده و پیکربندی شما را به‌روز می‌کند، از طریق WebUI (**بررسی به‌روزرسانی** / **به‌روزرسانی اکنون**) یا به‌طور خودکار **یک بار در هر بوت** (**به‌روزرسانی خودکار JSON هنگام بوت**، به‌طور پیش‌فرض روشن).  
* `/data/adb/COPG-VD/COPG-VD.json` در جای خود به‌روز می‌شود و محتوای قبلی در کنار آن با نام `COPG-VD.json.bak` نگه داشته می‌شود.  
* فقط فیلدهای build بازنویسی می‌شوند (fingerprint، ID، display، incremental، timestamp، security patch، preview SDK، SDK fingerprint، UUID، host، user). هر چیز دیگری که سفارشی کرده‌اید حفظ می‌شود: کلیدهای اضافی، `scope_mode`، `BOOTLOADER`/`BOARD`/`HARDWARE`، آبجکت‌های دیگر، ترتیب کلیدها و قالب‌بندی.  
* هرگز به عقب برنمی‌گردد: یک build از upstream که قدیمی‌تر از نسخه نصب‌شده باشد رد می‌شود. این موضوع عادی است (مخزن می‌تواند از پیکربندی‌ای که دستی به‌روز کرده‌اید عقب بماند). دانلودها وقتی دستگاه `curl` داشته باشد از آن استفاده می‌کنند، وگرنه از busybox `wget` مدیر روت، که نمی‌تواند گواهی‌های TLS را اعتبارسنجی کند: به همین دلیل هر چیزی که دریافت می‌شود امضایی دارد که ابتدا بررسی می‌شود، و هر مقدار پیش از استفاده اعتبارسنجی می‌شود.  
* اگر پروفایل شما **یک Pixel دیگر** باشد، درون کانال خودش به‌روز می‌شود، که از روی build دقیق آن پیدا می‌شود. اگر دستگاه یا build در فهرست نباشد (مقادیر `BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT` متفاوت)، هیچ چیزی اعمال نمی‌شود: یک fingerprint مربوط به Pixel روی پروفایلی دیگر بدتر از یک fingerprint قدیمی است.  
* هنگام بوت در پس‌زمینه اجرا می‌شود و حدود ۱۰ دقیقه مدام تلاش را تکرار می‌کند، چون معمولا هنگام پایان بوت هنوز wifi بالا نیامده است. هرگز بوت را به تاخیر نمی‌اندازد.  
* `resetprop` بلافاصله پس از یک به‌روزرسانی دوباره اعمال می‌شود، اما `android.os.Build` را ماژول zygisk هنگام شروع zygote می‌نویسد: برای رسیدن مقادیر جدید به اپ‌ها **ریبوت** کنید.  
* لاگ در `/data/adb/COPG-VD/update.log`.  

### نسخه Android
`ANDROID_VERSION`، `SDK_INT`، `SDK_FULL` و `CODENAME` توصیف‌کننده **رام شما** هستند، نه دستگاهی که جعل می‌شود، پس به‌طور پیش‌فرض تغییر نمی‌کنند. اگر می‌خواهید اپ‌ها نسخه دیگری ببینند، خودتان با **جعل نسخه Android** در تب دستگاه تصمیم می‌گیرید، که پیش از ریبوت نشان می‌دهد هر انتخاب چه می‌کند.  
* آن‌ها در پیکربندی ارائه‌شده نیستند و به‌روزرسان هرگز آن‌ها را نمی‌نویسد.  
* گزینه‌ها:  
  * **هرگز** (پیش‌فرض): از نسخه خودِ رام استفاده می‌شود.  
  * **تا این ROM**: نسخه پروفایل، وقتی همان نسخه یا قدیمی‌تر باشد. نسخه، SDK و نام رمز یا با هم اعمال می‌شوند یا اصلا اعمال نمی‌شوند: یکی از آن‌ها کافی است و بقیه پر می‌شوند، و مقدارهایی که با هم سازگار نیستند رد می‌شوند.  
  * **اجبار**: نسخه و نام رمز دقیقا همان‌طور که در پروفایل هستند، حتی جدیدتر از رام شما. اپ‌ها ممکن است متوجه مقدارهای ناسازگار شوند، و اپ‌های Google ممکن است کرش کنند. تا وقتی آن را تغییر ندهید روشن می‌ماند.  
* **شماره SDK هرگز از مقدار واقعی بالاتر نمی‌رود**، انتخاب هر چه باشد: اپ‌ها APIهایی را فراخوانی می‌کردند که وجود ندارند، اپ‌های Google کرش می‌کنند، و گوشی پشت سر هم ریبوت می‌شود (یک **softloop**).  
* **خودبه‌خود برگردانده می‌شود.** اگر گوشی با نسخه تغییریافته softloop کند یا بوت را کامل نکند، ماژول به **هرگز** برمی‌گردد و WebUI این را می‌گوید. برای تلاش دوباره، روی **تلاش مجدد** بزنید.  
* نسخه واقعی از `/system/build.prop` خوانده می‌شود، هرگز از `getprop`: چون این دقیقا همان چیزی است که این ماژول جعل می‌کند.  

### تحلیل
**تحلیل** در WebUI (یا `fingerprint-update.sh analyze`) پیکربندی را در وضعیت فعلی‌اش بررسی می‌کند: نسخه در برابر رام، اینکه آیا فایل هنوز اصلا قابل parse شدن است (یک فایل خراب باعث می‌شود ماژول **هیچ چیزی** را جعل نکند، و فقط logcat این را می‌گوید)، اینکه آیا fingerprint با فیلدهای اطرافش هماهنگ است، کلیدهایی که ماژول نمی‌خواند، تاریخ‌ها، و اینکه آیا propها از پیش همان چیزی را دارند که پیکربندی می‌خواهد.  

### WebUI
WebUI اختیاری است (همه چیز را می‌توان مستقیما در پیکربندی JSON ویرایش کرد) اما راه آسان راندن ماژول است. شش تب دارد: **درباره**، **دستگاه** (هر فیلد، بر اساس حالت تنظیم‌شده، گروه‌بندی‌شده بر اساس دسته)، **Spoofing** (scope و engines)، **سیستم** (گروه‌های resetprop)، **ابزارها** (تحلیل، بررسی به‌روزرسانی، به‌روزرسانی اکنون، دریافت پروفایل Pixel، Backup/Restore، به‌روزرسانی خودکار هنگام بوت، لاگ زنده و تشخیص) و **به‌روزرسانی‌ها** (به‌روزرسانی‌های خود ماژول). هر چه نیاز دارد درون خود ماژول ارائه می‌شود؛ فقط قابلیت‌های به‌روزرسانی آن هنگام استفاده به اینترنت دسترسی دارند.  
اگر کاربر Magisk هستید، از KsuWebUI ساخته KOW استفاده کنید (https://github.com/KOWX712/KsuWebUIStandalone/releases). همچنین می‌توانید از WebUI-X Portable ساخته MMRL استفاده کنید (https://github.com/MMRLApp/WebUI-X-Portable/releases) یا STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### تنظیمات درون پیکربندی
`COPG-VD.json` تنظیماتش را در کنار پروفایل نگه می‌دارد، تا انتخاب‌های شما همراه با یک پشتیبان جابجا شوند و بتوان آن‌ها را دستی ویرایش کرد: `scope_mode`، کلیدهای engineها، گروه‌های resetprop، `global_fields`، و یک آبجکت `COPG-VD-Settings` (`resetprop`، `autoupdate`، `spoof_version`). همه چیز در همین یک فایل قرار دارد: اسکریپت‌های بوت و WebUI تنظیمات را مستقیما از آن می‌خوانند، پس انتخاب‌های شما پس از یک به‌روزرسانی ماژول حفظ می‌شوند. `"spoof_version": "force"` به تأییدی که در WebUI همان گوشی داده شده هم نیاز دارد، پس بازگرداندن یک پشتیبان قدیمی نمی‌تواند آن را پشت سر شما روشن کند.  

## به‌روزرسانی‌های افزایشی (VDLU)

COPG-VD موتور **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** را به همراه دارد (جاسازی‌شده در `module/vdlu/`): ماژول با دریافت تنها فایل‌هایی که تغییر کرده‌اند (بلاب‌های آدرس‌دهی‌شده با محتوا + یک `manifest.json` امضاشده) خود را به‌روز می‌کند، به جای دانلود دوبارهٔ کل `.zip`. نمایهٔ **Hardened**: امضای ed25519 اجباری است و بازگشت به نسخهٔ قدیمی مسدود شده است؛ فایل کامل `.zip` به عنوان جایگزین معتبر باقی می‌ماند.

- **`vdlu/`** (همراه در زیپ): `update.sh` (موتور) + `vdlu-verify` + `config.default` + `keyring/` (کلید عمومی).
- **وضعیت** در `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback)، بیرون از ماژول، پس از فلش دوباره باقی می‌ماند.
- **محرک بوت:** `post-fs-data.sh`، پیش از zygote، COPG-VD دارای `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard) است، بنابراین فایل `.so` جدید پیش از آنکه zygote آن را نگاشت کند آماده و جایگزین می‌شود.
- **رابط وب:** یک پنل **به‌روزرسانی‌ها** (`webroot/vdlu.js`) با اعلان پیشرفت و لغو.
- **انتشار:** به `module/vdlu/RELEASE.md` مراجعه کنید (`vdlu-pack` + `vdlu-sign`، آرشیو manifest، `vdlu-gc` بلاب‌های یتیم را حذف می‌کند، و ارسال دسته‌ای به Pages).

<!-- vd-docs -->
## مستندات

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/fa-Home)**: مستندات کامل، قابل مرور به صورت آنلاین.
- **[راهنمای کاربر](https://github.com/VD171/COPG-VD/wiki/fa-USER-GUIDE)**: نصب، WebUI و استفاده روزمره.
- **[مرجع پیکربندی](https://github.com/VD171/COPG-VD/wiki/fa-CONFIGURATION)**: هر تنظیم در فایل پیکربندی و کاری که انجام می‌دهد.
- **[معماری](https://github.com/VD171/COPG-VD/wiki/fa-ARCHITECTURE)** و **[ساختار فایل](https://github.com/VD171/COPG-VD/wiki/fa-FILE-STRUCTURE)**: نحوه کار جعل و محل قرارگیری همه چیز.
- **[عامل‌های هوش مصنوعی](https://github.com/VD171/COPG-VD/wiki/fa-AI-AGENTS)**: پیکربندی و به‌روزرسان را به‌صورت headless هدایت کنید.

<!-- /vd-docs -->

## همچنین ببینید

- **[VDBackup](https://github.com/VD171/VD-Backup)**: پشتیبان‌گیری و بازیابی کامل اپ و داده با root، که به‌طور کامل از یک WebUI اداره می‌شود.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: یک دیمون SSH مستقل با root (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: سرویس‌های Google شما (RCS، Wallet، گواهی‌های Play Integrity)، روی دستگاه‌تان با root خوانده می‌شوند.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: نصب‌کنندهٔ نصب جانبی روان با root برای APKهای تکی، دسته‌ای و تکه‌تکه، با کلید فعال‌سازی بررسی‌کنندهٔ Play Protect و جعل منبع نصب.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: دیباگر روش‌های دستگاه که هر مورد را از طریق هر روشی که می‌تواند آن را بخواند می‌خواند و آن‌ها را کنار هم مقایسه می‌کند.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: موتور به‌روزرسانی خودکار افزایشی و بدون فلش، تعبیه‌شده در ماژول‌های KernelSU، APatch و Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: خانه و فهرست اکوسیستم اندروید VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: مجموعه‌داده‌ای از اثرانگشت‌های `build.prop` دستگاه‌های Pixel (فورک از [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: از Telegram به‌عنوان یک انباره اشیا از طریق یک Go CLI کوچک استفاده کنید.

## اطلاعات تماس

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/COPG-VD.4807698/
- **GitHub:** @VD171 https://github.com/VD171

## مجوز

**AGPL-3.0-or-later**: به [LICENSE](LICENSE) مراجعه کنید. COPG-VD یک fork از VD171 بر پایه COPG اصلی AlirezaParsi (Apache-2.0) است که تحت مجوز GNU AGPL-3.0-or-later بازمجوزدهی شده است. کپی‌لفت شبکه (NETWORK COPYLEFT): اگر نسخه‌ای تغییریافته را اجرا کنید، حتی به‌عنوان یک سرویس، باید کد منبع آن را ارائه دهید. اجزای شخص ثالث در این فایل ذکر شده‌اند: [NOTICE](NOTICE.md)

## علائم تجاری

COPG-VD یک پروژه مستقل و غیررسمی است. وابسته به، تاییدشده توسط، یا پشتیبانی‌شده از سوی Google LLC نیست. "Google"، "Google Play"، "Pixel"، "Android" و نام‌ها و لوگوهای مرتبط، علائم تجاری Google LLC هستند. COPG-VD به‌طور کامل روی دستگاه شما اجرا می‌شود.

</div>

## برچسب‌ها

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **برای دریافت به‌روزرسانی‌ها به کانال بپیوندید:** @Priv8_VD https://t.me/Priv8_VD
