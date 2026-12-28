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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · Nederlands · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Bestandsstructuur

Waar alles zich bevindt in de repository.

```
COPG-VD/
├── zygisk/                     # native broncode (ingebouwd in libspoof.so, per ABI)
│   ├── spoof_module.cpp        # de Zygisk-module: bereik, engines, config
│   ├── version_rule.hpp        # de regel voor de Android-versie, dezelfde als module/version.sh
│   ├── prop_virtualizer.cpp    # clean-room property-remapping per proces (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # meegeleverd (AOSP)
│   ├── jsmn.h                  # meegeleverde JSON-parser (MIT)
│   ├── zygisk.hpp              # de Zygisk API-header
│   └── CMakeLists.txt
│
├── module/                     # de flashbare module
│   ├── module.prop             # id, naam, versie, versionCode, updateJson
│   ├── customize.sh            # configuratie bij installatie
│   ├── service.sh              # boot: past de apparaatbrede resetprop-groepen toe
│   ├── post-fs-data.sh         # pre-zygote: Android-versiebeslissing, VDLU boot-trigger + voorbereide .so-wissel
│   ├── uninstall.sh            # verwijdert de module en haar tijdelijke status
│   ├── fingerprint-update.sh   # profiel-ophaler + Analyze
│   ├── version.sh              # beleid voor de Android-versie: de regel en de beslissing van elke boot
│   ├── sepolicy.rule           # laat het geïnjecteerde proces de config lezen
│   ├── update.json             # manifest van de in-app-updater
│   ├── COPG-VD.json.example     # een gedocumenteerde voorbeeldconfig
│   ├── COPG-VD.json.example.sig # handtekening van de voorbeeldconfig
│   ├── .vd/sha256-gate.sh      # integriteitscontrole van de zip bij installatie
│   ├── zygisk/<abi>.so         # gebouwde bibliotheek (toegevoegd door de CI bij het pakketteren)
│   ├── etc/copgvd_scope.dex    # gebouwde app-lijst-helper (toegevoegd door de CI bij het pakketteren)
│   ├── META-INF/               # installer-stub
│   ├── system/                 # bestanden die in het systeem zijn gemount
│   ├── vdlu/                   # VDLU-zelfupdater (incrementeel zonder flashen)
│   │   ├── update.sh  vdlu-verify     # engine + ed25519-mini handtekeningcontrole
│   │   ├── config.default  baseline.json   # profiel + ondertekende install-seed
│   │   ├── keyring/                    # publieke sleutels van de releases en van de profielfeed (32 bytes ruw)
│   │   └── verify/<abi>/ed25519-mini   # ingebouwde verifier (apparaat-ABI blijft behouden bij installatie)
│   └── webroot/                # de WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # zelf gehoste lettertypen
│       ├── lang/               # en.js + en.json + 21 <code>.json-vertalingen
│       └── vdlu-i18n/
│
├── dex/                        # hulpje voor de app- en proceslijst (gebouwd in module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── ci.yml               # controles bij elke push en pull request
│   │   ├── update-json.yml      # handmatige preview van het nieuwste profiel
│   │   ├── refresh-release-notes.yml  # herschrijft de notities van een gepubliceerde release
│   │   └── wiki-sync.yml        # spiegelt docs/ naar de GitHub-wiki
│   └── scripts/
│       ├── version.sh           # enige bron van de versie (module.prop)
│       ├── gen_wiki.sh          # rendert de wiki vanuit docs/
│       └── update_copg_json.py  # hulpscript om het meegeleverde profiel bij te werken
│
├── tests/                      # de test van de versieregel en de probes van de property-hook
│
├── tools/                      # onderhoudsscripts voor documentatie en i18n
│   ├── fix-switchers.py        # plaatst de taalkiezer op elk doc
│   ├── fix-links.py            # normaliseert koppelingen tussen docs per locatie
│   ├── readme-docs.py          # vernieuwt de documentatiesectie van de README
│   ├── sync-docs-example.py    # houdt het docs-voorbeeld op het geleverde profiel
│   ├── doc-footer.py           # plaatst de footer op elk doc
│   └── screenshots/            # maakt de WebUI-screenshots
│
├── docs/                       # documentatie (deze map)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # dezelfde docs in elk van de 21 talen
│   ├── screenshots/<code>/     # de WebUI in elke taal
│   └── _tree-comments/         # vertalingen van de commentaren in deze boom
│
├── README.md + README.<code>.md   # 22 talen
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # afbeeldingen gebruikt door de README
```

## De runtime-config (niet in de repo)

`/data/adb/COPG-VD/` op het apparaat is de eigen map van de module: `COPG-VD.json` bevat het profiel
en de instellingen (zie [CONFIGURATION.md](CONFIGURATION.md)), naast `update.log`, `update.state` en
`update.status`, de Android-versiebeslissing van elke boot (`version.state`, en `version.trial`,
`version.tripped` en `.force` wanneer ze van toepassing zijn), de vorige config (`COPG-VD.json.bak`) en de
map van de module-updater (`vdlu/`). De config wordt nooit gecommit, `module/COPG-VD.json.example`
is het sjabloon.

<!-- doc-footer -->

---

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
