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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · Русский · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Структура файлов

Где всё находится в репозитории.

```
COPG-VD/
├── zygisk/                     # нативный исходник (встроен в libspoof.so, по ABI)
│   ├── spoof_module.cpp        # модуль Zygisk: область, движки, конфиг
│   ├── version_rule.hpp        # правило версии Android, то же, что в module/version.sh
│   ├── prop_virtualizer.cpp    # чистая попроцессная подмена свойств (хук prop)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # вендорено (AOSP)
│   ├── jsmn.h                  # вендоренный парсер JSON (MIT)
│   ├── zygisk.hpp              # заголовочный файл API Zygisk
│   └── CMakeLists.txt
│
├── module/                     # прошиваемый модуль
│   ├── module.prop             # id, имя, версия, versionCode, updateJson
│   ├── customize.sh            # настройка при установке
│   ├── service.sh              # загрузка: применяет общесистемные группы resetprop
│   ├── post-fs-data.sh         # до zygote: решение о версии Android, триггер загрузки VDLU + подмена подготовленного .so
│   ├── uninstall.sh            # удаляет модуль и его временное состояние
│   ├── fingerprint-update.sh   # загрузчик профиля + Analyze
│   ├── version.sh              # политика версии Android: правило и решение при каждой загрузке
│   ├── sepolicy.rule           # даёт внедрённому процессу читать конфиг
│   ├── update.json             # манифест обновления в приложении
│   ├── COPG-VD.json.example     # документированный пример конфига
│   ├── COPG-VD.json.example.sig # подпись примера конфига
│   ├── .vd/sha256-gate.sh      # проверка целостности zip при установке
│   ├── zygisk/<abi>.so         # собранная библиотека (добавляется CI при упаковке)
│   ├── etc/copgvd_scope.dex    # собранный помощник списка приложений (добавляется CI при упаковке)
│   ├── META-INF/               # заглушка установщика
│   ├── system/                 # файлы, монтируемые в систему
│   ├── vdlu/                   # самообновление VDLU (без прошивки, инкрементальное)
│   │   ├── update.sh  vdlu-verify     # движок + проверка подписи ed25519-mini
│   │   ├── config.default  baseline.json   # профиль + подписанное зерно установки
│   │   ├── keyring/                    # публичные ключи релизов и канала профилей (сырые 32 байта)
│   │   └── verify/<abi>/ed25519-mini   # встроенный верификатор (ABI устройства сохраняется при установке)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # шрифты, размещённые локально
│       ├── lang/               # en.js + en.json + 21 перевод <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # помощник списка приложений и процессов (собирается в module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # сборка + релиз (workflow_dispatch)
│   │   ├── ci.yml               # проверки при каждом push и pull request
│   │   ├── update-json.yml      # ручной предпросмотр новейшего профиля
│   │   ├── refresh-release-notes.yml  # переписывает заметки опубликованного релиза
│   │   └── wiki-sync.yml        # зеркалирование docs/ в GitHub wiki
│   └── scripts/
│       ├── version.sh           # единственный источник версии (module.prop)
│       ├── gen_wiki.sh          # рендер wiki из docs/
│       └── update_copg_json.py  # помощник обновления поставляемого профиля
│
├── tests/                      # тест правила версии и пробы хука свойств
│
├── tools/                      # скрипты сопровождения документации и i18n
│   ├── fix-switchers.py        # устанавливает переключатель языка на каждом документе
│   ├── fix-links.py            # нормализует перекрёстные ссылки по расположению
│   ├── readme-docs.py          # обновляет раздел документации в README
│   ├── sync-docs-example.py    # держит пример в документации на поставляемом профиле
│   ├── doc-footer.py           # устанавливает футер на каждом документе
│   └── screenshots/            # делает скриншоты WebUI
│
├── docs/                       # документация (эта папка)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # те же документы на каждом из 21 языка
│   ├── screenshots/<code>/     # WebUI на каждом языке
│   └── _tree-comments/         # переводы комментариев этого дерева
│
├── README.md + README.<code>.md   # 22 языка
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # изображения, используемые в README
```

## Конфигурация времени выполнения (не в репозитории)

`/data/adb/COPG-VD/` на устройстве является собственным каталогом модуля: `COPG-VD.json` хранит профиль
и настройки (смотрите [CONFIGURATION.md](CONFIGURATION.md)), рядом с `update.log`, `update.state` и
`update.status`, решением о версии Android при каждой загрузке (`version.state`, а также `version.trial`,
`version.tripped` и `.force`, когда они применимы), предыдущей конфигурацией (`COPG-VD.json.bak`) и
папкой механизма обновления модуля (`vdlu/`). Конфигурация никогда не коммитится, `module/COPG-VD.json.example`: шаблон.

<!-- doc-footer -->

---

> _Эта документация создана с помощью Claude (Anthropic) и поддерживается VD171. Исправления и улучшения приветствуются, см. [CONTRIBUTING.md](CONTRIBUTING.md)._
