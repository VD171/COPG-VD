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
├── zygisk/                     # нативний вихідний код (збирається в libspoof.so, за ABI)
│   ├── spoof_module.cpp        # модуль Zygisk: область, рушії, конфігурація
│   ├── prop_virtualizer.cpp    # clean-room попроцесний ремап властивостей (хук prop)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendored (AOSP)
│   ├── jsmn.h                  # vendored JSON-парсер (MIT)
│   └── CMakeLists.txt
│
├── module/                     # прошиваний модуль
│   ├── module.prop             # id, name, version, versionCode, updateJson
│   ├── customize.sh            # налаштування на етапі встановлення
│   ├── service.sh              # завантаження: застосовує загальнопристроєві групи resetprop
│   ├── post-fs-data.sh         # pre-zygote: VDLiveUpdate (VDLU) boot trigger + staged .so swap
│   ├── uninstall.sh            # видаляє модуль і його тимчасовий стан
│   ├── fingerprint-update.sh   # завантажувач профілю + Analyze
│   ├── sepolicy.rule           # дозволяє впровадженому процесу читати конфігурацію
│   ├── update.json             # маніфест вбудованого оновлювача
│   ├── COPG-VD.json.example     # документована конфігурація-приклад
│   ├── zygisk/<abi>.so         # зібрана бібліотека (додається CI під час пакування)
│   ├── META-INF/               # заглушка інсталятора
│   ├── system/                 # файли, монтовані в систему
│   ├── vdlu/                   # VDLU self-updater (flashless incremental)
│   │   ├── update.sh  vdlu-verify     # engine + ed25519-mini signature check
│   │   ├── config.default  baseline.json   # profile + signed install seed
│   │   ├── keyring/vd-2026.pub         # release pubkey (raw 32 bytes)
│   │   └── verify/<abi>/ed25519-mini   # embedded verifier (device ABI kept on install)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── marked.min.js  icon.png
│       └── lang/               # en.js + en.json + 20 перекладів <code>.json
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # збірка + реліз (workflow_dispatch)
│   │   ├── update-json.yml      # щоденне оновлення профілю
│   │   └── wiki-sync.yml        # дзеркалить docs/ у вікі GitHub
│   └── scripts/
│       ├── version.sh           # єдине джерело версії (module.prop)
│       ├── gen_wiki.sh          # рендерить вікі з docs/
│       └── update_copg_json.py  # помічник щоденного оновлення
│
├── tools/                      # скрипти підтримки документації та i18n
│   ├── fix-switchers.py        # встановлює перемикач мов на кожному документі
│   ├── fix-links.py            # нормалізує міждокументні посилання за розташуванням
│   ├── readme-docs.py          # оновлює розділ документації у README
│   └── sync-docs-example.py    # тримає приклад у docs на постаченому профілі
│
├── docs/                       # документація (ця тека)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md
│   └── <code>/                 # ті самі документи кожною з 20 мов
│
├── README.md + README.<code>.md   # 21 мова
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
└── screenshots/                # зображення, що використовуються у README
```

## Конфігурація виконання (не в репозиторії)

`/data/adb/COPG-VD/` на пристрої є власним каталогом модуля: `COPG-VD.json` містить профіль
і налаштування (див. [CONFIGURATION.md](CONFIGURATION.md)), поряд з `update.log`, `update.state` і
`update.status`. Конфігурація ніколи не комітиться, `module/COPG-VD.json.example`: шаблон.

<!-- doc-footer -->

---

> _Ця документація створена за допомогою Claude (Anthropic) і підтримується VD171. Виправлення та покращення вітаються, див. [CONTRIBUTING.md](CONTRIBUTING.md)._
