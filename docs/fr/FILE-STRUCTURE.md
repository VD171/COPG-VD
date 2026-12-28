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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · Français · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Structure des fichiers

Où tout se trouve dans le dépôt.

```
COPG-VD/
├── zygisk/                     # source native (intégrée dans libspoof.so, par ABI)
│   ├── spoof_module.cpp        # le module Zygisk : périmètre, moteurs, config
│   ├── version_rule.hpp        # la règle de la version d'Android, la même que module/version.sh
│   ├── prop_virtualizer.cpp    # remappage des propriétés par processus clean-room (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # intégré (AOSP)
│   ├── jsmn.h                  # analyseur JSON intégré (MIT)
│   ├── zygisk.hpp              # l'en-tête de l'API Zygisk
│   └── CMakeLists.txt
│
├── module/                     # le module flashable
│   ├── module.prop             # id, nom, version, versionCode, updateJson
│   ├── customize.sh            # configuration à l'installation
│   ├── service.sh              # boot : applique les groupes resetprop à l'échelle de l'appareil
│   ├── post-fs-data.sh         # pre-zygote : décision de la version d'Android, déclencheur de boot VDLU + échange du .so préparé
│   ├── uninstall.sh            # supprime le module et son état transitoire
│   ├── fingerprint-update.sh   # récupérateur de profil + Analyze
│   ├── version.sh              # politique de la version d'Android : la règle et la décision de chaque démarrage
│   ├── sepolicy.rule           # permet au processus injecté de lire la config
│   ├── update.json             # manifeste du programme de mise à jour in-app
│   ├── COPG-VD.json.example     # une config d'exemple documentée
│   ├── COPG-VD.json.example.sig # signature de la config d'exemple
│   ├── .vd/sha256-gate.sh      # contrôle d'intégrité du zip à l'installation
│   ├── zygisk/<abi>.so         # bibliothèque compilée (ajoutée par la CI à l'empaquetage)
│   ├── etc/copgvd_scope.dex    # helper de liste d'applications compilé (ajouté par la CI à l'empaquetage)
│   ├── META-INF/               # stub d'installation
│   ├── system/                 # fichiers montés dans le système
│   ├── vdlu/                   # auto-updater VDLU (incrémental sans flash)
│   │   ├── update.sh  vdlu-verify     # moteur + vérification de signature ed25519-mini
│   │   ├── config.default  baseline.json   # profil + seed d'installation signée
│   │   ├── keyring/                    # clés publiques des releases et du flux de profils (32 octets bruts)
│   │   └── verify/<abi>/ed25519-mini   # vérificateur intégré (l'ABI de l'appareil est conservée à l'installation)
│   └── webroot/                # la WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # polices auto-hébergées
│       ├── lang/               # en.js + en.json + 21 traductions <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # assistant de liste des applis et processus (compilé dans module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── ci.yml               # vérifications à chaque push et pull request
│   │   ├── update-json.yml      # aperçu manuel du profil le plus récent
│   │   ├── refresh-release-notes.yml  # réécrit les notes d'une release publiée
│   │   └── wiki-sync.yml        # réplique docs/ vers le wiki GitHub
│   └── scripts/
│       ├── version.sh           # source unique de la version (module.prop)
│       ├── gen_wiki.sh          # génère le wiki à partir de docs/
│       └── update_copg_json.py  # assistant de mise à jour du profil fourni
│
├── tests/                      # le test de la règle de version et les sondes du property hook
│
├── tools/                      # scripts de maintenance de la documentation et de l'i18n
│   ├── fix-switchers.py        # place le sélecteur de langue sur chaque doc
│   ├── fix-links.py            # normalise les liens inter-docs par emplacement
│   ├── readme-docs.py          # actualise la section documentation du README
│   ├── sync-docs-example.py    # garde l'exemple des docs sur le profil livré
│   ├── doc-footer.py           # pose le pied de page sur chaque doc
│   └── screenshots/            # prend les captures d'écran de la WebUI
│
├── docs/                       # documentation (ce dossier)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # les mêmes docs dans chacune des 21 langues
│   ├── screenshots/<code>/     # la WebUI dans chaque langue
│   └── _tree-comments/         # traductions des commentaires de cet arbre
│
├── README.md + README.<code>.md   # 22 langues
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # images utilisées par le README
```

## La config d'exécution (pas dans le dépôt)

`/data/adb/COPG-VD/` sur l'appareil est le répertoire propre au module : `COPG-VD.json` contient
le profil et les réglages (voir [CONFIGURATION.md](CONFIGURATION.md)), aux côtés de `update.log`,
`update.state` et `update.status`, de la décision sur la version d'Android de chaque démarrage
(`version.state`, ainsi que `version.trial`, `version.tripped` et `.force` quand ils s'appliquent),
de la config précédente (`COPG-VD.json.bak`) et du dossier du programme de mise à jour du module
(`vdlu/`). La config n'est jamais commitée, `module/COPG-VD.json.example` est le modèle.

<!-- doc-footer -->

---

> _Cette documentation a été générée avec Claude (Anthropic) et est maintenue par VD171. Les corrections et améliorations sont les bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md)._
