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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · Polski · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struktura plików

Gdzie wszystko znajduje się w repozytorium.

```
COPG-VD/
├── zygisk/                     # kod natywny (wbudowany w libspoof.so, na ABI)
│   ├── spoof_module.cpp        # moduł Zygisk: zakres, silniki, konfiguracja
│   ├── version_rule.hpp        # reguła wersji Androida, taka sama jak w module/version.sh
│   ├── prop_virtualizer.cpp    # clean-room remapowanie właściwości na proces (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # dołączony (AOSP)
│   ├── jsmn.h                  # dołączony parser JSON (MIT)
│   ├── zygisk.hpp              # nagłówek API Zygisk
│   └── CMakeLists.txt
│
├── module/                     # moduł do flashowania
│   ├── module.prop             # id, nazwa, wersja, versionCode, updateJson
│   ├── customize.sh            # konfiguracja podczas instalacji
│   ├── service.sh              # boot: stosuje grupy resetprop dla całego urządzenia
│   ├── post-fs-data.sh         # pre-zygote: decyzja o wersji Androida, wyzwalacz boot VDLU + przygotowana zamiana .so
│   ├── uninstall.sh            # usuwa moduł i jego stan przejściowy
│   ├── fingerprint-update.sh   # pobieranie profilu + Analyze
│   ├── version.sh              # polityka wersji Androida: reguła i decyzja przy każdym rozruchu
│   ├── sepolicy.rule           # pozwala wstrzykniętemu procesowi odczytać konfigurację
│   ├── update.json             # manifest aktualizatora in-app
│   ├── COPG-VD.json.example     # udokumentowana przykładowa konfiguracja
│   ├── COPG-VD.json.example.sig # podpis przykładowej konfiguracji
│   ├── .vd/sha256-gate.sh      # kontrola integralności zipa podczas instalacji
│   ├── zygisk/<abi>.so         # zbudowana biblioteka (dodawana przez CI podczas pakowania)
│   ├── etc/copgvd_scope.dex    # zbudowany helper listy aplikacji (dodawany przez CI podczas pakowania)
│   ├── META-INF/               # stub instalatora
│   ├── system/                 # pliki zamontowane w systemie
│   ├── vdlu/                   # samoaktualizator VDLU (przyrostowy, bez flashowania)
│   │   ├── update.sh  vdlu-verify     # silnik + weryfikacja podpisu ed25519-mini
│   │   ├── config.default  baseline.json   # profil + podpisany seed instalacji
│   │   ├── keyring/                    # klucze publiczne wydań i kanału profili (surowe 32 bajty)
│   │   └── verify/<abi>/ed25519-mini   # wbudowany weryfikator (ABI urządzenia zachowywana przy instalacji)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # samodzielnie hostowane czcionki
│       ├── lang/               # en.js + en.json + 21 tłumaczeń <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # pomocnik listy aplikacji i procesów (budowany do module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── ci.yml               # kontrole przy każdym pushu i pull requeście
│   │   ├── update-json.yml      # ręczny podgląd najnowszego profilu
│   │   ├── refresh-release-notes.yml  # przepisuje notatki opublikowanego wydania
│   │   └── wiki-sync.yml        # lustrzane kopiowanie docs/ do wiki GitHub
│   └── scripts/
│       ├── version.sh           # jedyne źródło wersji (module.prop)
│       ├── gen_wiki.sh          # renderuje wiki z docs/
│       └── update_copg_json.py  # pomocnik aktualizacji dołączonego profilu
│
├── tests/                      # test reguły wersji i sondy haka właściwości
│
├── tools/                      # skrypty konserwacji dokumentacji i i18n
│   ├── fix-switchers.py        # ustawia przełącznik języka w każdym dokumencie
│   ├── fix-links.py            # normalizuje odnośniki między dokumentami według lokalizacji
│   ├── readme-docs.py          # odświeża sekcję dokumentacji w README
│   ├── sync-docs-example.py    # utrzymuje przykład z dokumentacji w dostarczanym profilu
│   ├── doc-footer.py           # ustawia stopkę w każdym dokumencie
│   └── screenshots/            # robi zrzuty ekranu WebUI
│
├── docs/                       # dokumentacja (ten folder)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # te same dokumenty w każdym z 21 języków
│   ├── screenshots/<code>/     # WebUI w każdym języku
│   └── _tree-comments/         # tłumaczenia komentarzy w tym drzewie
│
├── README.md + README.<code>.md   # 22 języki
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # obrazy używane przez README
```

## Konfiguracja runtime (nie w repozytorium)

`/data/adb/COPG-VD/` na urządzeniu to własny katalog modułu: `COPG-VD.json` przechowuje profil
i ustawienia (zobacz [CONFIGURATION.md](CONFIGURATION.md)), obok `update.log`, `update.state` i
`update.status`, decyzji o wersji Androida z każdego rozruchu (`version.state`, a także `version.trial`,
`version.tripped` i `.force`, gdy mają zastosowanie), poprzedniej konfiguracji (`COPG-VD.json.bak`) oraz
folderu aktualizatora modułu (`vdlu/`). Konfiguracja nigdy nie jest commitowana,
`module/COPG-VD.json.example` to szablon.

<!-- doc-footer -->

---

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
