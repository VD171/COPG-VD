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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · Українська · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Структура файлів

Де все живе в репозиторії.

```
COPG-VD/
├── zygisk/                     # нативний джерельний код (вбудований у libspoof.so, за ABI)
│   ├── spoof_module.cpp        # модуль Zygisk: область, рушії, конфіг
│   ├── version_rule.hpp        # правило версії Android, те саме, що в module/version.sh
│   ├── prop_virtualizer.cpp    # чиста попроцесна підміна властивостей (хук prop)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # вендорено (AOSP)
│   ├── jsmn.h                  # вендорений парсер JSON (MIT)
│   ├── zygisk.hpp              # заголовковий файл API Zygisk
│   └── CMakeLists.txt
│
├── module/                     # прошиваний модуль
│   ├── module.prop             # id, ім'я, версія, versionCode, updateJson
│   ├── customize.sh            # налаштування під час встановлення
│   ├── service.sh              # завантаження: застосовує загальносистемні групи resetprop
│   ├── post-fs-data.sh         # до zygote: рішення щодо версії Android, тригер завантаження VDLU + підміна підготовленого .so
│   ├── uninstall.sh            # видаляє модуль і його тимчасовий стан
│   ├── fingerprint-update.sh   # завантажувач профілю + Analyze
│   ├── version.sh              # політика версії Android: правило і рішення під час кожного завантаження
│   ├── sepolicy.rule           # дає впровадженому процесу читати конфіг
│   ├── update.json             # маніфест оновлення в застосунку
│   ├── COPG-VD.json.example     # задокументований приклад конфігу
│   ├── COPG-VD.json.example.sig # підпис прикладу конфігу
│   ├── .vd/sha256-gate.sh      # перевірка цілісності zip під час встановлення
│   ├── zygisk/<abi>.so         # зібрана бібліотека (додається CI під час пакування)
│   ├── etc/copgvd_scope.dex    # зібраний помічник списку застосунків (додається CI під час пакування)
│   ├── META-INF/               # заглушка встановлювача
│   ├── system/                 # файли, що монтуються в систему
│   ├── vdlu/                   # самооновлення VDLU (без прошивки, інкрементальне)
│   │   ├── update.sh  vdlu-verify     # рушій + перевірка підпису ed25519-mini
│   │   ├── config.default  baseline.json   # профіль + підписане зерно встановлення
│   │   ├── keyring/                    # публічні ключі релізів і каналу профілів (сирі 32 байти)
│   │   └── verify/<abi>/ed25519-mini   # вбудований верифікатор (ABI пристрою зберігається під час встановлення)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # шрифти, розміщені локально
│       ├── lang/               # en.js + en.json + 21 переклад <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # помічник списку застосунків і процесів (збирається в module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # збірка + реліз (workflow_dispatch)
│   │   ├── ci.yml               # перевірки під час кожного push і pull request
│   │   ├── update-json.yml      # ручний попередній перегляд найновішого профілю
│   │   ├── refresh-release-notes.yml  # переписує нотатки опублікованого релізу
│   │   └── wiki-sync.yml        # дзеркалювання docs/ у GitHub wiki
│   └── scripts/
│       ├── version.sh           # єдине джерело версії (module.prop)
│       ├── gen_wiki.sh          # рендер wiki з docs/
│       └── update_copg_json.py  # помічник оновлення вбудованого профілю
│
├── tests/                      # тест правила версії та проби хука властивостей
│
├── tools/                      # скрипти супроводу документації та i18n
│   ├── fix-switchers.py        # встановлює перемикач мови на кожному документі
│   ├── fix-links.py            # нормалізує перехресні посилання за розташуванням
│   ├── readme-docs.py          # оновлює розділ документації в README
│   ├── sync-docs-example.py    # тримає приклад у документації на постачанім профілі
│   ├── doc-footer.py           # встановлює футер на кожному документі
│   └── screenshots/            # робить знімки екрана WebUI
│
├── docs/                       # документація (ця тека)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # ті самі документи кожною з 21 мови
│   ├── screenshots/<code>/     # WebUI кожною мовою
│   └── _tree-comments/         # переклади коментарів цього дерева
│
├── README.md + README.<code>.md   # 22 мови
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # зображення, використовувані в README
```

## Конфігурація виконання (не в репозиторії)

`/data/adb/COPG-VD/` на пристрої є власним каталогом модуля: `COPG-VD.json` містить профіль
і налаштування (див. [CONFIGURATION.md](CONFIGURATION.md)), поряд з `update.log`, `update.state` і
`update.status`, рішенням щодо версії Android кожного завантаження (`version.state`, а також `version.trial`,
`version.tripped` і `.force`, коли вони застосовні), попередньою конфігурацією (`COPG-VD.json.bak`) і
текою оновлювача модуля (`vdlu/`). Конфігурація ніколи не комітиться, `module/COPG-VD.json.example`: шаблон.

<!-- doc-footer -->

---

> _Ця документація створена за допомогою Claude (Anthropic) і підтримується VD171. Виправлення та покращення вітаються, див. [CONTRIBUTING.md](CONTRIBUTING.md)._
