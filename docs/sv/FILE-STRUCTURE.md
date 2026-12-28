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
├── zygisk/                     # ursprunglig källkod (inbyggd i libspoof.so, per ABI)
│   ├── spoof_module.cpp        # Zygisk-modulen: omfattning, motorer, konfig
│   ├── version_rule.hpp        # regeln för Android-versionen, samma som module/version.sh
│   ├── prop_virtualizer.cpp    # ren per-process-ommappning av egenskaper (prop-hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendorerad (AOSP)
│   ├── jsmn.h                  # vendorerad JSON-parser (MIT)
│   ├── zygisk.hpp              # headerfilen för Zygisk-API:t
│   └── CMakeLists.txt
│
├── module/                     # den flashbara modulen
│   ├── module.prop             # id, namn, version, versionCode, updateJson
│   ├── customize.sh            # konfiguration vid installation
│   ├── service.sh              # start: tillämpar de enhetsomfattande resetprop-grupperna
│   ├── post-fs-data.sh         # före zygote: beslut om Android-version, VDLU startutlösare + utbyte av förberedd .so
│   ├── uninstall.sh            # tar bort modulen och dess tillfälliga tillstånd
│   ├── fingerprint-update.sh   # profilhämtare + Analyze
│   ├── version.sh              # policy för Android-versionen: regeln och beslutet vid varje boot
│   ├── sepolicy.rule           # låter den injicerade processen läsa konfigen
│   ├── update.json             # manifest för uppdateraren i appen
│   ├── COPG-VD.json.example     # ett dokumenterat exempel på konfig
│   ├── COPG-VD.json.example.sig # signatur för exempelkonfigurationen
│   ├── .vd/sha256-gate.sh      # integritetskontroll av zip-filen vid installation
│   ├── zygisk/<abi>.so         # byggt bibliotek (läggs till av CI vid paketering)
│   ├── etc/copgvd_scope.dex    # byggd hjälpare för applistan (läggs till av CI vid paketering)
│   ├── META-INF/               # installationsstubbe
│   ├── system/                 # filer som monteras in i systemet
│   ├── vdlu/                   # VDLU självuppdaterare (flashlös inkrementell)
│   │   ├── update.sh  vdlu-verify     # motor + ed25519-mini signaturkontroll
│   │   ├── config.default  baseline.json   # profil + signerat installationsfrö
│   │   ├── keyring/                    # publika nycklar för releaserna och för profilflödet (rå 32 byte)
│   │   └── verify/<abi>/ed25519-mini   # inbäddad verifierare (enhetens ABI behålls vid installation)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # lokalt lagrade typsnitt
│       ├── lang/               # en.js + en.json + 21 <code>.json-översättningar
│       └── vdlu-i18n/
│
├── dex/                        # hjälpare för app- och processlistan (byggs till module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # bygg + release (workflow_dispatch)
│   │   ├── ci.yml               # kontroller vid varje push och pull request
│   │   ├── update-json.yml      # manuell förhandsvisning av den senaste profilen
│   │   ├── refresh-release-notes.yml  # skriver om anteckningarna för en publicerad release
│   │   └── wiki-sync.yml        # speglar docs/ till GitHub-wikin
│   └── scripts/
│       ├── version.sh           # enda källan för versionen (module.prop)
│       ├── gen_wiki.sh          # renderar wikin från docs/
│       └── update_copg_json.py  # hjälpare som uppdaterar den medföljande profilen
│
├── tests/                      # testet av versionsregeln och proberna för property-hooken
│
├── tools/                      # underhållsskript för dokumentation och i18n
│   ├── fix-switchers.py        # sätter språkväljaren på varje dokument
│   ├── fix-links.py            # normaliserar korsdokumentlänkar per plats
│   ├── readme-docs.py          # uppdaterar dokumentationsavsnittet i README
│   ├── sync-docs-example.py    # håller dokumentationsexemplet på den levererade profilen
│   ├── doc-footer.py           # sätter sidfoten på varje dokument
│   └── screenshots/            # tar skärmbilderna av WebUI
│
├── docs/                       # dokumentation (den här mappen)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # samma dokument på vart och ett av de 21 språken
│   ├── screenshots/<code>/     # WebUI på varje språk
│   └── _tree-comments/         # översättningar av kommentarerna i det här trädet
│
├── README.md + README.<code>.md   # 22 språk
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # bilder som README använder
```

## Runtime-konfigurationen (inte i repot)

`/data/adb/COPG-VD/` på enheten är modulens egen katalog: `COPG-VD.json` håller profilen
och inställningarna (se [CONFIGURATION.md](CONFIGURATION.md)), tillsammans med `update.log`, `update.state` och
`update.status`, beslutet om Android-version för varje start (`version.state`, samt `version.trial`,
`version.tripped` och `.force` när de gäller), den föregående konfigurationen (`COPG-VD.json.bak`) och
mappen för moduluppdateraren (`vdlu/`). Konfigurationen committas aldrig, `module/COPG-VD.json.example` är mallen.

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
