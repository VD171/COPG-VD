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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · Svenska · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Filstruktur

Var allt finns i repot.

```
COPG-VD/
├── zygisk/                     # nativ källkod (byggs till libspoof.so, per ABI)
│   ├── spoof_module.cpp        # Zygisk-modulen: omfattning, motorer, konfiguration
│   ├── prop_virtualizer.cpp    # clean-room property-ommappning per process (prop-hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendored (AOSP)
│   ├── jsmn.h                  # vendored JSON-parser (MIT)
│   └── CMakeLists.txt
│
├── module/                     # den flashbara modulen
│   ├── module.prop             # id, name, version, versionCode, updateJson
│   ├── customize.sh            # konfiguration vid installationstillfället
│   ├── service.sh              # boot: tillämpar resetprop-grupperna över hela enheten
│   ├── post-fs-data.sh         # pre-zygote: VDLiveUpdate (VDLU) boot trigger + staged .so swap
│   ├── uninstall.sh            # tar bort modulen och dess transienta tillstånd
│   ├── fingerprint-update.sh   # profilhämtare + Analyze
│   ├── sepolicy.rule           # låter den injicerade processen läsa konfigurationen
│   ├── update.json             # manifest för in-app-uppdateraren
│   ├── COPG-VD.json.example     # en dokumenterad exempelkonfiguration
│   ├── zygisk/<abi>.so         # byggt bibliotek (läggs till av CI vid paketering)
│   ├── META-INF/               # installer-stub
│   ├── system/                 # filer som monteras in i systemet
│   ├── vdlu/                   # VDLU self-updater (flashless incremental)
│   │   ├── update.sh  vdlu-verify     # engine + ed25519-mini signature check
│   │   ├── config.default  baseline.json   # profile + signed install seed
│   │   ├── keyring/vd-2026.pub         # release pubkey (raw 32 bytes)
│   │   └── verify/<abi>/ed25519-mini   # embedded verifier (device ABI kept on install)
│   └── webroot/                # WebUI:t
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── marked.min.js  icon.png
│       └── lang/               # en.js + en.json + 20 <code>.json-översättningar
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # bygg + release (workflow_dispatch)
│   │   ├── update-json.yml      # daglig profiluppdatering
│   │   └── wiki-sync.yml        # speglar docs/ in i GitHub-wikin
│   └── scripts/
│       ├── version.sh           # enda källan till versionen (module.prop)
│       ├── gen_wiki.sh          # renderar wikin från docs/
│       └── update_copg_json.py  # hjälpredan för den dagliga uppdateringen
│
├── tools/                      # documentation and i18n maintenance scripts
│   ├── fix-switchers.py        # set the language switcher on every doc
│   ├── fix-links.py            # normalize cross-doc links per location
│   ├── readme-docs.py          # refresh the README documentation section
│   └── sync-docs-example.py    # keep the docs example on the shipped profile
│
├── docs/                       # dokumentation (den här mappen)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md
│   └── <code>/                 # samma dokument på vart och ett av de 20 språken
│
├── README.md + README.<code>.md   # 21 språk
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
└── screenshots/                # bilder som används av README
```

## Runtime-konfigurationen (inte i repot)

`/data/adb/COPG-VD/` på enheten är modulens egen katalog: `COPG-VD.json` håller profilen
och inställningarna (se [CONFIGURATION.md](CONFIGURATION.md)), tillsammans med `update.log`, `update.state` och
`update.status`. Konfigurationen committas aldrig, `module/COPG-VD.json.example` är mallen.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
