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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · Español · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Estructura de archivos

Dónde vive cada cosa en el repositorio.

```
COPG-VD/
├── zygisk/                     # fuente nativa (incorporada en libspoof.so, por ABI)
│   ├── spoof_module.cpp        # el módulo Zygisk: alcance, engines, config
│   ├── version_rule.hpp        # la regla de la versión de Android, la misma que module/version.sh
│   ├── prop_virtualizer.cpp    # reasignación de propiedades por proceso clean-room (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # incorporado (AOSP)
│   ├── jsmn.h                  # analizador JSON incorporado (MIT)
│   ├── zygisk.hpp              # la cabecera de la API de Zygisk
│   └── CMakeLists.txt
│
├── module/                     # el módulo flasheable
│   ├── module.prop             # id, nombre, versión, versionCode, updateJson
│   ├── customize.sh            # configuración en la instalación
│   ├── service.sh              # boot: aplica los grupos resetprop de todo el dispositivo
│   ├── post-fs-data.sh         # pre-zygote: decisión de la versión de Android, disparador de arranque de VDLU + intercambio del .so preparado
│   ├── uninstall.sh            # elimina el módulo y su estado transitorio
│   ├── fingerprint-update.sh   # descargador de perfil + Analyze
│   ├── version.sh              # política de la versión de Android: la regla y la decisión de cada arranque
│   ├── sepolicy.rule           # permite que el proceso inyectado lea la config
│   ├── update.json             # manifiesto del actualizador in-app
│   ├── COPG-VD.json.example     # una config de ejemplo documentada
│   ├── COPG-VD.json.example.sig # firma de la configuración de ejemplo
│   ├── .vd/sha256-gate.sh      # comprobación de integridad del zip al instalar
│   ├── zygisk/<abi>.so         # biblioteca compilada (añadida por la CI al empaquetar)
│   ├── etc/copgvd_scope.dex    # helper de la lista de apps compilado (añadido por CI al empaquetar)
│   ├── META-INF/               # stub instalador
│   ├── system/                 # archivos montados en el sistema
│   ├── vdlu/                   # autoactualizador de VDLU (incremental sin flasheo)
│   │   ├── update.sh  vdlu-verify     # engine + verificación de firma ed25519-mini
│   │   ├── config.default  baseline.json   # perfil + seed de instalación firmada
│   │   ├── keyring/                    # claves públicas de las versiones y del feed de perfiles (32 bytes en bruto)
│   │   └── verify/<abi>/ed25519-mini   # verificador integrado (se conserva la ABI del dispositivo al instalar)
│   └── webroot/                # la WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # fuentes autoalojadas
│       ├── lang/               # en.js + en.json + 21 traducciones <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # ayudante para listar apps y procesos (se compila en module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── ci.yml               # comprobaciones en cada push y pull request
│   │   ├── update-json.yml      # vista previa manual del perfil más reciente
│   │   ├── refresh-release-notes.yml  # reescribe las notas de una versión publicada
│   │   └── wiki-sync.yml        # replica docs/ en el wiki de GitHub
│   └── scripts/
│       ├── version.sh           # fuente única de la versión (module.prop)
│       ├── gen_wiki.sh          # renderiza el wiki a partir de docs/
│       └── update_copg_json.py  # ayudante para actualizar el perfil incluido
│
├── tests/                      # la prueba de la regla de versión y las sondas del hook de propiedades
│
├── tools/                      # scripts de mantenimiento de documentación e i18n
│   ├── fix-switchers.py        # coloca el selector de idioma en cada doc
│   ├── fix-links.py            # normaliza los enlaces entre docs por ubicación
│   ├── readme-docs.py          # actualiza la sección de documentación del README
│   ├── sync-docs-example.py    # mantiene el ejemplo de las docs en el perfil distribuido
│   ├── doc-footer.py           # pone el pie de página en cada documento
│   └── screenshots/            # toma las capturas de la WebUI
│
├── docs/                       # documentación (esta carpeta)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # las mismas docs en cada uno de los 21 idiomas
│   ├── screenshots/<code>/     # la WebUI en cada idioma
│   └── _tree-comments/         # traducciones de los comentarios de este árbol
│
├── README.md + README.<code>.md   # 22 idiomas
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # imágenes usadas por el README
```

## La configuración en tiempo de ejecución (no en el repo)

`/data/adb/COPG-VD/` en el dispositivo es el propio directorio del módulo: `COPG-VD.json` contiene
el perfil y los ajustes (consulta [CONFIGURATION.md](CONFIGURATION.md)), junto a `update.log`,
`update.state` y `update.status`, la decisión sobre la versión de Android de cada arranque
(`version.state`, y `version.trial`, `version.tripped` y `.force` cuando corresponden), la
configuración anterior (`COPG-VD.json.bak`) y la carpeta del actualizador del módulo (`vdlu/`).
La configuración nunca se commitea, `module/COPG-VD.json.example` es la plantilla.

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
