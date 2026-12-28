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

> **Languages:** [English](../FILE-STRUCTURE.md) · العربية · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# بنية الملفات

أين يوجد كل شيء في المستودع.

```
COPG-VD/
├── zygisk/                     # مصدر native (مبني داخل libspoof.so، لكل ABI)
│   ├── spoof_module.cpp        # وحدة Zygisk: النطاق، المحركات، الإعدادات
│   ├── version_rule.hpp        # قاعدة إصدار Android، وهي نفسها الموجودة في module/version.sh
│   ├── prop_virtualizer.cpp    # إعادة تعيين الخصائص لكل عملية بطريقة clean-room (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # مُضمَّن (AOSP)
│   ├── jsmn.h                  # محلل JSON مُضمَّن (MIT)
│   ├── zygisk.hpp              # ملف ترويسة Zygisk API
│   └── CMakeLists.txt
│
├── module/                     # الوحدة القابلة للتفليش
│   ├── module.prop             # id، الاسم، الإصدار، versionCode، updateJson
│   ├── customize.sh            # إعداد وقت التثبيت
│   ├── service.sh              # الإقلاع: يطبّق مجموعات resetprop على مستوى الجهاز
│   ├── post-fs-data.sh         # ما قبل zygote: قرار إصدار Android، مُطلِق إقلاع VDLU + تبديل .so المُجهَّز
│   ├── uninstall.sh            # يزيل الوحدة وحالتها المؤقتة
│   ├── fingerprint-update.sh   # جالب البروفايل + Analyze
│   ├── version.sh              # سياسة إصدار Android: القاعدة وقرار كل إقلاع
│   ├── sepolicy.rule           # يتيح للعملية المحقونة قراءة الإعدادات
│   ├── update.json             # بيان مُحدِّث داخل التطبيق
│   ├── COPG-VD.json.example     # إعدادات مثال موثّقة
│   ├── COPG-VD.json.example.sig # توقيع إعدادات المثال
│   ├── .vd/sha256-gate.sh      # فحص سلامة ملف zip عند التثبيت
│   ├── zygisk/<abi>.so         # مكتبة مبنية (تُضاف بواسطة CI عند التحزيم)
│   ├── etc/copgvd_scope.dex    # مساعد قائمة التطبيقات المبني (يُضاف بواسطة CI عند التحزيم)
│   ├── META-INF/               # stub المثبّت
│   ├── system/                 # ملفات مُركَّبة داخل النظام
│   ├── vdlu/                   # المُحدِّث الذاتي VDLU (تزايدي بدون تفليش)
│   │   ├── update.sh  vdlu-verify     # المحرك + فحص توقيع ed25519-mini
│   │   ├── config.default  baseline.json   # البروفايل + بذرة تثبيت موقَّعة
│   │   ├── keyring/                    # المفاتيح العامة للإصدارات ولـ feed ملفات التعريف (32 بايت خام)
│   │   └── verify/<abi>/ed25519-mini   # مُحقِّق مُضمَّن (يُحتفظ بـ ABI الجهاز عند التثبيت)
│   └── webroot/                # واجهة WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # خطوط مستضافة ذاتياً
│       ├── lang/               # en.js + en.json + 21 ترجمة <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # مساعد قائمة التطبيقات والعمليات (يُبنى داخل module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # البناء + الإصدار (workflow_dispatch)
│   │   ├── ci.yml               # فحوصات عند كل push وpull request
│   │   ├── update-json.yml      # معاينة يدوية لأحدث ملف تعريف
│   │   ├── refresh-release-notes.yml  # يعيد كتابة ملاحظات إصدار منشور
│   │   └── wiki-sync.yml        # عكس docs/ إلى GitHub wiki
│   └── scripts/
│       ├── version.sh           # المصدر الوحيد للإصدار (module.prop)
│       ├── gen_wiki.sh          # توليد wiki من docs/
│       └── update_copg_json.py  # أداة تحديث ملف التعريف المرفق
│
├── tests/                      # اختبار قاعدة الإصدار ومسابير خطّاف الخصائص
│
├── tools/                      # سكربتات صيانة التوثيق و i18n
│   ├── fix-switchers.py        # ضبط مُبدِّل اللغة في كل مستند
│   ├── fix-links.py            # تطبيع الروابط بين المستندات حسب الموقع
│   ├── readme-docs.py          # تحديث قسم التوثيق في README
│   ├── sync-docs-example.py    # مزامنة مثال التوثيق مع البروفايل المُرفَق
│   ├── doc-footer.py           # ضبط التذييل في كل مستند
│   └── screenshots/            # يلتقط لقطات شاشة الـ WebUI
│
├── docs/                       # التوثيق (هذا المجلد)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # نفس المستندات بكل لغة من اللغات الـ 21
│   ├── screenshots/<code>/     # الـ WebUI بكل لغة
│   └── _tree-comments/         # ترجمات التعليقات في هذه الشجرة
│
├── README.md + README.<code>.md   # 22 لغة
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # صور يستخدمها README
```

## إعداد وقت التشغيل (ليس في المستودع)

`/data/adb/COPG-VD/` على الجهاز هو الدليل الخاص بالوحدة: يحتفظ `COPG-VD.json` بملف التعريف
والإعدادات (راجع [CONFIGURATION.md](CONFIGURATION.md))، إلى جانب `update.log` و`update.state`
و`update.status`، وقرار إصدار Android لكل إقلاع (`version.state`، وكذلك `version.trial`
و`version.tripped` و`.force` عند انطباقها)، والإعداد السابق (`COPG-VD.json.bak`) ومجلد محدِّث
الوحدة (`vdlu/`). لا يُرفع الإعداد (commit) أبداً، و`module/COPG-VD.json.example` هو القالب.

<!-- doc-footer -->

---

> _تم إنشاء هذا التوثيق باستخدام Claude (Anthropic) ويتولى صيانته VD171. التصحيحات والتحسينات مرحّب بها؛ راجع [CONTRIBUTING.md](CONTRIBUTING.md)._
