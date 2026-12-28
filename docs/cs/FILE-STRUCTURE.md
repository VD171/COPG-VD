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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · Čeština · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struktura souborů

Kde vše v repozitáři leží.

```
COPG-VD/
├── zygisk/                     # nativní zdroj (zabudovaný v libspoof.so, podle ABI)
│   ├── spoof_module.cpp        # modul Zygisk: rozsah, enginy, konfigurace
│   ├── version_rule.hpp        # pravidlo verze Androidu, stejné jako v module/version.sh
│   ├── prop_virtualizer.cpp    # clean-room přemapování vlastností na proces (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # přibalený (AOSP)
│   ├── jsmn.h                  # přibalený JSON parser (MIT)
│   ├── zygisk.hpp              # hlavičkový soubor Zygisk API
│   └── CMakeLists.txt
│
├── module/                     # flashovatelný modul
│   ├── module.prop             # id, název, verze, versionCode, updateJson
│   ├── customize.sh            # nastavení při instalaci
│   ├── service.sh              # boot: použije skupiny resetprop pro celé zařízení
│   ├── post-fs-data.sh         # pre-zygote: rozhodnutí o verzi Androidu, spouštěč VDLU při bootu + výměna připraveného .so
│   ├── uninstall.sh            # odebere modul a jeho přechodný stav
│   ├── fingerprint-update.sh   # stahovač profilu + Analyze
│   ├── version.sh              # politika verze Androidu: pravidlo a rozhodnutí při každém bootu
│   ├── sepolicy.rule           # umožňuje injektovanému procesu číst konfiguraci
│   ├── update.json             # manifest in-app aktualizátoru
│   ├── COPG-VD.json.example     # zdokumentovaná ukázková konfigurace
│   ├── COPG-VD.json.example.sig # podpis ukázkové konfigurace
│   ├── .vd/sha256-gate.sh      # kontrola integrity zipu při instalaci
│   ├── zygisk/<abi>.so         # sestavená knihovna (přidaná CI při balení)
│   ├── etc/copgvd_scope.dex    # sestavený pomocník pro seznam aplikací (přidává CI při balení)
│   ├── META-INF/               # stub instalátoru
│   ├── system/                 # soubory připojené do systému
│   ├── vdlu/                   # samoaktualizátor VDLU (přírůstkový, bez flashování)
│   │   ├── update.sh  vdlu-verify     # engine + kontrola podpisu ed25519-mini
│   │   ├── config.default  baseline.json   # profil + podepsaný instalační seed
│   │   ├── keyring/                    # veřejné klíče vydání a feedu profilů (surových 32 bajtů)
│   │   └── verify/<abi>/ed25519-mini   # vestavěný ověřovač (ABI zařízení zachována při instalaci)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # lokálně hostovaná písma
│       ├── lang/               # en.js + en.json + 21 překladů <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # pomocník pro seznam aplikací a procesů (sestaven do module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── ci.yml               # kontroly při každém pushi a pull requestu
│   │   ├── update-json.yml      # ruční náhled nejnovějšího profilu
│   │   ├── refresh-release-notes.yml  # přepíše poznámky už publikovaného vydání
│   │   └── wiki-sync.yml        # zrcadlí docs/ do GitHub wiki
│   └── scripts/
│       ├── version.sh           # jediný zdroj verze (module.prop)
│       ├── gen_wiki.sh          # vykresluje wiki z docs/
│       └── update_copg_json.py  # pomocník pro aktualizaci dodávaného profilu
│
├── tests/                      # test pravidla verze a sondy hooku vlastností
│
├── tools/                      # skripty pro údržbu dokumentace a i18n
│   ├── fix-switchers.py        # nastaví přepínač jazyků v každém dokumentu
│   ├── fix-links.py            # normalizuje odkazy mezi dokumenty podle umístění
│   ├── readme-docs.py          # obnoví sekci dokumentace v README
│   ├── sync-docs-example.py    # udržuje ukázku z dokumentace v dodávaném profilu
│   ├── doc-footer.py           # nastaví patičku v každém dokumentu
│   └── screenshots/            # pořizuje snímky obrazovky WebUI
│
├── docs/                       # dokumentace (tato složka)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # stejné dokumenty v každém z 21 jazyků
│   ├── screenshots/<code>/     # WebUI v každém jazyce
│   └── _tree-comments/         # překlady komentářů v tomto stromu
│
├── README.md + README.<code>.md   # 22 jazyků
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # obrázky používané souborem README
```

## Runtime konfigurace (není v repozitáři)

`/data/adb/COPG-VD/` na zařízení je vlastní adresář modulu: `COPG-VD.json` drží profil a nastavení
(viz [CONFIGURATION.md](CONFIGURATION.md)), vedle `update.log`, `update.state` a `update.status`,
rozhodnutí o verzi Androidu při každém bootu (`version.state` a také `version.trial`,
`version.tripped` a `.force`, když se uplatní), předchozí konfigurace (`COPG-VD.json.bak`) a
složky aktualizátoru modulu (`vdlu/`). Konfigurace se nikdy necommituje,
`module/COPG-VD.json.example` je šablona.

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
