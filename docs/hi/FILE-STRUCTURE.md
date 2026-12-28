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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · हिन्दी · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# फ़ाइल संरचना

रिपॉज़िटरी में सब कुछ कहाँ रहता है।

```
COPG-VD/
├── zygisk/                     # नेटिव सोर्स (libspoof.so में बिल्ट, प्रति ABI)
│   ├── spoof_module.cpp        # Zygisk मॉड्यूल: स्कोप, इंजन, कॉन्फ़िग
│   ├── version_rule.hpp        # Android संस्करण का नियम, वही जो module/version.sh में है
│   ├── prop_virtualizer.cpp    # क्लीन-रूम प्रति-प्रोसेस प्रॉपर्टी रीमैप (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # वेंडर किया गया (AOSP)
│   ├── jsmn.h                  # वेंडर किया गया JSON पार्सर (MIT)
│   ├── zygisk.hpp              # Zygisk API हेडर
│   └── CMakeLists.txt
│
├── module/                     # फ़्लैश करने योग्य मॉड्यूल
│   ├── module.prop             # id, नाम, वर्शन, versionCode, updateJson
│   ├── customize.sh            # इंस्टॉल-समय सेटअप
│   ├── service.sh              # बूट: डिवाइस-व्यापी resetprop समूह लागू करता है
│   ├── post-fs-data.sh         # pre-zygote: Android version का निर्णय, VDLU boot ट्रिगर + staged .so स्वैप
│   ├── uninstall.sh            # मॉड्यूल और उसकी अस्थायी स्थिति को हटाता है
│   ├── fingerprint-update.sh   # प्रोफ़ाइल फ़ेचर + Analyze
│   ├── version.sh              # Android संस्करण नीति: नियम और हर बूट का निर्णय
│   ├── sepolicy.rule           # इंजेक्ट की गई प्रोसेस को कॉन्फ़िग पढ़ने देता है
│   ├── update.json             # इन-ऐप अपडेटर मैनिफ़ेस्ट
│   ├── COPG-VD.json.example     # एक प्रलेखित उदाहरण कॉन्फ़िग
│   ├── COPG-VD.json.example.sig # उदाहरण config का हस्ताक्षर
│   ├── .vd/sha256-gate.sh      # इंस्टॉल के समय zip की अखंडता जाँच
│   ├── zygisk/<abi>.so         # बिल्ट लाइब्रेरी (पैकेज समय पर CI द्वारा जोड़ी गई)
│   ├── etc/copgvd_scope.dex    # बिल्ट ऐप-सूची हेल्पर (पैकेज समय पर CI द्वारा जोड़ा गया)
│   ├── META-INF/               # इंस्टॉलर stub
│   ├── system/                 # सिस्टम में माउंट की गई फ़ाइलें
│   ├── vdlu/                   # VDLU सेल्फ-अपडेटर (फ़्लैश-रहित इंक्रीमेंटल)
│   │   ├── update.sh  vdlu-verify     # इंजन + ed25519-mini सिग्नेचर जाँच
│   │   ├── config.default  baseline.json   # प्रोफ़ाइल + साइन किया गया इंस्टॉल सीड
│   │   ├── keyring/                    # रिलीज़ और प्रोफ़ाइल फ़ीड की सार्वजनिक कुंजियाँ (raw 32 बाइट)
│   │   └── verify/<abi>/ed25519-mini   # एम्बेडेड वेरिफ़ायर (इंस्टॉल पर डिवाइस ABI रखा जाता है)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # स्वयं होस्ट किए गए फ़ॉन्ट
│       ├── lang/               # en.js + en.json + 21 <code>.json अनुवाद
│       └── vdlu-i18n/
│
├── dex/                        # ऐप और प्रोसेस सूची का सहायक (module/etc में बनता है)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # बिल्ड + रिलीज़ (workflow_dispatch)
│   │   ├── ci.yml               # हर push और pull request पर जाँच
│   │   ├── update-json.yml      # नवीनतम प्रोफ़ाइल का मैन्युअल पूर्वावलोकन
│   │   ├── refresh-release-notes.yml  # प्रकाशित रिलीज़ के नोट्स फिर से लिखता है
│   │   └── wiki-sync.yml        # docs/ को GitHub wiki में मिरर करें
│   └── scripts/
│       ├── version.sh           # वर्शन का एकमात्र स्रोत (module.prop)
│       ├── gen_wiki.sh          # docs/ से wiki रेंडर करें
│       └── update_copg_json.py  # साथ दी गई प्रोफ़ाइल को अपडेट करने का सहायक
│
├── tests/                      # version नियम का टेस्ट और property hook के probe
│
├── tools/                      # डॉक्यूमेंटेशन और i18n रखरखाव स्क्रिप्ट
│   ├── fix-switchers.py        # हर दस्तावेज़ पर भाषा स्विचर सेट करें
│   ├── fix-links.py            # प्रति स्थान क्रॉस-डॉक लिंक सामान्यीकृत करें
│   ├── readme-docs.py          # README डॉक्यूमेंटेशन सेक्शन रिफ़्रेश करें
│   ├── sync-docs-example.py    # डॉक्स उदाहरण को शिप किए गए प्रोफ़ाइल पर बनाए रखें
│   ├── doc-footer.py           # हर दस्तावेज़ पर फ़ुटर सेट करता है
│   └── screenshots/            # WebUI के स्क्रीनशॉट लेता है
│
├── docs/                       # डॉक्यूमेंटेशन (यह फ़ोल्डर)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # 21 में से हर भाषा में वही दस्तावेज़
│   ├── screenshots/<code>/     # हर भाषा में WebUI
│   └── _tree-comments/         # इस ट्री की टिप्पणियों के अनुवाद
│
├── README.md + README.<code>.md   # 22 भाषाएँ
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # README द्वारा उपयोग की गई इमेज
```

## रनटाइम config (रिपॉज़िटरी में नहीं)

डिवाइस पर `/data/adb/COPG-VD/` मॉड्यूल की अपनी डायरेक्टरी है: `COPG-VD.json` प्रोफ़ाइल और सेटिंग्स रखता है
(देखें [CONFIGURATION.md](CONFIGURATION.md)), साथ ही `update.log`, `update.state` और `update.status`,
हर boot का Android version निर्णय (`version.state`, और लागू होने पर `version.trial`,
`version.tripped` और `.force`), पिछली config (`COPG-VD.json.bak`) और मॉड्यूल अपडेटर का फ़ोल्डर
(`vdlu/`) भी। यह config कभी commit नहीं की जाती, `module/COPG-VD.json.example` टेम्पलेट है।

<!-- doc-footer -->

---

> _यह दस्तावेज़ Claude (Anthropic) से तैयार किया गया है और इसे VD171 द्वारा अनुरक्षित किया जाता है। सुधार और संशोधन का स्वागत है, देखें [CONTRIBUTING.md](CONTRIBUTING.md)।_
