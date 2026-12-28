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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · فارسی · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# ساختار فایل

جای همه چیز در مخزن.

```
COPG-VD/
├── zygisk/                     # منبع native (ساخته‌شده در libspoof.so، به ازای هر ABI)
│   ├── spoof_module.cpp        # ماژول Zygisk: دامنه، موتورها، پیکربندی
│   ├── version_rule.hpp        # قاعده نسخه Android، همان قاعده module/version.sh
│   ├── prop_virtualizer.cpp    # بازنگاشت ویژگی‌ها به ازای هر فرآیند به‌صورت clean-room (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendor شده (AOSP)
│   ├── jsmn.h                  # تجزیه‌گر JSON ضمیمه‌شده (MIT)
│   ├── zygisk.hpp              # هدر API مربوط به Zygisk
│   └── CMakeLists.txt
│
├── module/                     # ماژول قابل فلش
│   ├── module.prop             # id، نام، نسخه، versionCode، updateJson
│   ├── customize.sh            # پیکربندی هنگام نصب
│   ├── service.sh              # بوت: گروه‌های resetprop سطح‌دستگاه را اعمال می‌کند
│   ├── post-fs-data.sh         # پیش از zygote: تصمیم نسخه Android، ماشه بوت VDLU + جابجایی .so آماده‌شده
│   ├── uninstall.sh            # ماژول و وضعیت گذرای آن را حذف می‌کند
│   ├── fingerprint-update.sh   # واکش‌کننده پروفایل + Analyze
│   ├── version.sh              # سیاست نسخه Android: قاعده و تصمیم هر بوت
│   ├── sepolicy.rule           # به فرآیند تزریق‌شده اجازه می‌دهد پیکربندی را بخواند
│   ├── update.json             # مانیفست به‌روزرسان درون‌برنامه‌ای
│   ├── COPG-VD.json.example     # یک پیکربندی نمونه مستندشده
│   ├── COPG-VD.json.example.sig # امضای پیکربندی نمونه
│   ├── .vd/sha256-gate.sh      # بررسی یکپارچگی zip هنگام نصب
│   ├── zygisk/<abi>.so         # کتابخانه ساخته‌شده (توسط CI هنگام بسته‌بندی افزوده می‌شود)
│   ├── etc/copgvd_scope.dex    # کمک‌کننده فهرست اپ‌ها، ساخته‌شده (توسط CI هنگام بسته‌بندی افزوده می‌شود)
│   ├── META-INF/               # stub نصب‌کننده
│   ├── system/                 # فایل‌های mount‌شده در سیستم
│   ├── vdlu/                   # خودبه‌روزرسان VDLU (افزایشی بدون فلش)
│   │   ├── update.sh  vdlu-verify     # موتور + بررسی امضای ed25519-mini
│   │   ├── config.default  baseline.json   # پروفایل + دانه نصب امضاشده
│   │   ├── keyring/                    # کلیدهای عمومی انتشارها و feed پروفایل (32 بایت خام)
│   │   └── verify/<abi>/ed25519-mini   # تأییدگر توکار (ABI دستگاه هنگام نصب نگه داشته می‌شود)
│   └── webroot/                # رابط کاربری WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # فونت‌های خودمیزبان
│       ├── lang/               # en.js + en.json + 21 ترجمه <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # ابزار کمکی فهرست برنامه‌ها و پردازه‌ها (در module/etc ساخته می‌شود)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # ساخت + انتشار (workflow_dispatch)
│   │   ├── ci.yml               # بررسی‌ها در هر push و pull request
│   │   ├── update-json.yml      # پیش‌نمایش دستی جدیدترین پروفایل
│   │   ├── refresh-release-notes.yml  # یادداشت‌های یک انتشار منتشرشده را بازنویسی می‌کند
│   │   └── wiki-sync.yml        # آینه‌کردن docs/ در ویکی GitHub
│   └── scripts/
│       ├── version.sh           # منبع یگانه نسخه (module.prop)
│       ├── gen_wiki.sh          # ساخت ویکی از docs/
│       └── update_copg_json.py  # ابزار کمکی به‌روزرسانی پروفایل همراه
│
├── tests/                      # آزمون قاعده نسخه و probeهای property hook
│
├── tools/                      # اسکریپت‌های نگهداری مستندات و i18n
│   ├── fix-switchers.py        # تنظیم تعویض‌گر زبان در هر مستند
│   ├── fix-links.py            # یکدست‌سازی پیوندهای بین‌مستندی بر پایه موقعیت
│   ├── readme-docs.py          # تازه‌سازی بخش مستندات در README
│   ├── sync-docs-example.py    # نگه‌داشتن نمونه مستندات بر اساس پروفایل عرضه‌شده
│   ├── doc-footer.py           # تنظیم پانویس در هر مستند
│   └── screenshots/            # اسکرین‌شات‌های WebUI را می‌گیرد
│
├── docs/                       # مستندات (این پوشه)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # همان مستندات در هر یک از 21 زبان
│   ├── screenshots/<code>/     # WebUI به هر زبان
│   └── _tree-comments/         # ترجمه‌های توضیحات این درخت
│
├── README.md + README.<code>.md   # 22 زبان
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # تصاویر استفاده‌شده توسط README
```

## config زمان-اجرا (در مخزن نیست)

`/data/adb/COPG-VD/` روی دستگاه دایرکتوری خودِ ماژول است: `COPG-VD.json` پروفایل و تنظیمات را
نگه می‌دارد (ببینید [CONFIGURATION.md](CONFIGURATION.md))، در کنار `update.log`، `update.state`
و `update.status`، تصمیم نسخه Android در هر boot (`version.state`، و در صورت کاربرد `version.trial`،
`version.tripped` و `.force`)، config قبلی (`COPG-VD.json.bak`) و پوشه به‌روزرسانِ ماژول
(`vdlu/`). این config هرگز commit نمی‌شود، `module/COPG-VD.json.example` الگوی آن است.

<!-- doc-footer -->

---

> _این مستندات با Claude (Anthropic) تولید شده و توسط VD171 نگهداری می‌شود. اصلاحات و بهبودها خوش‌آمد است؛ به [CONTRIBUTING.md](CONTRIBUTING.md) مراجعه کنید._
