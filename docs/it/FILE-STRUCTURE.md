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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · Italiano · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struttura dei file

Dove si trova tutto nel repository.

```
COPG-VD/
├── zygisk/                     # sorgente nativa (integrata in libspoof.so, per ABI)
│   ├── spoof_module.cpp        # il modulo Zygisk: ambito, motori, config
│   ├── version_rule.hpp        # la regola della versione Android, la stessa di module/version.sh
│   ├── prop_virtualizer.cpp    # rimappatura delle proprietà per processo clean-room (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # incorporato (AOSP)
│   ├── jsmn.h                  # parser JSON incorporato (MIT)
│   ├── zygisk.hpp              # l'header dell'API Zygisk
│   └── CMakeLists.txt
│
├── module/                     # il modulo flashabile
│   ├── module.prop             # id, nome, versione, versionCode, updateJson
│   ├── customize.sh            # configurazione all'installazione
│   ├── service.sh              # boot: applica i gruppi resetprop a livello di dispositivo
│   ├── post-fs-data.sh         # pre-zygote: decisione sulla versione di Android, trigger di boot di VDLU + scambio di .so in staging
│   ├── uninstall.sh            # rimuove il modulo e il suo stato transitorio
│   ├── fingerprint-update.sh   # recupero del profilo + Analyze
│   ├── version.sh              # policy della versione Android: la regola e la decisione di ogni boot
│   ├── sepolicy.rule           # permette al processo iniettato di leggere la config
│   ├── update.json             # manifesto dell'aggiornatore in-app
│   ├── COPG-VD.json.example     # una config di esempio documentata
│   ├── COPG-VD.json.example.sig # firma della config di esempio
│   ├── .vd/sha256-gate.sh      # controllo di integrità dello zip all'installazione
│   ├── zygisk/<abi>.so         # libreria compilata (aggiunta dalla CI al momento del pacchetto)
│   ├── etc/copgvd_scope.dex    # helper compilato della lista delle app (aggiunto dalla CI al momento del pacchetto)
│   ├── META-INF/               # stub di installazione
│   ├── system/                 # file montati nel sistema
│   ├── vdlu/                   # auto-aggiornatore VDLU (incrementale senza flash)
│   │   ├── update.sh  vdlu-verify     # engine + verifica della firma ed25519-mini
│   │   ├── config.default  baseline.json   # profilo + seed di installazione firmato
│   │   ├── keyring/                    # chiavi pubbliche delle release e del feed dei profili (32 byte grezzi)
│   │   └── verify/<abi>/ed25519-mini   # verificatore incorporato (l'ABI del dispositivo viene mantenuta all'installazione)
│   └── webroot/                # la WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # font self-hosted
│       ├── lang/               # en.js + en.json + 21 traduzioni <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # strumento per elencare app e processi (compilato in module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── ci.yml               # controlli a ogni push e pull request
│   │   ├── update-json.yml      # anteprima manuale del profilo più recente
│   │   ├── refresh-release-notes.yml  # riscrive le note di una release pubblicata
│   │   └── wiki-sync.yml        # replica docs/ nel wiki di GitHub
│   └── scripts/
│       ├── version.sh           # fonte unica della versione (module.prop)
│       ├── gen_wiki.sh          # genera il wiki da docs/
│       └── update_copg_json.py  # strumento per aggiornare il profilo incluso
│
├── tests/                      # il test della regola di versione e le sonde dell'hook delle proprietà
│
├── tools/                      # script di manutenzione della documentazione e i18n
│   ├── fix-switchers.py        # imposta il selettore di lingua su ogni doc
│   ├── fix-links.py            # normalizza i link tra doc per posizione
│   ├── readme-docs.py          # aggiorna la sezione documentazione del README
│   ├── sync-docs-example.py    # mantiene l'esempio delle docs sul profilo distribuito
│   ├── doc-footer.py           # imposta il footer su ogni doc
│   └── screenshots/            # cattura gli screenshot della WebUI
│
├── docs/                       # documentazione (questa cartella)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # le stesse docs in ciascuna delle 21 lingue
│   ├── screenshots/<code>/     # la WebUI in ogni lingua
│   └── _tree-comments/         # traduzioni dei commenti di questo albero
│
├── README.md + README.<code>.md   # 22 lingue
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # immagini usate dal README
```

## La config di runtime (non nel repo)

`/data/adb/COPG-VD/` sul dispositivo è la directory propria del modulo: `COPG-VD.json` contiene il
profilo e le impostazioni (vedi [CONFIGURATION.md](CONFIGURATION.md)), insieme a `update.log`,
`update.state` e `update.status`, alla decisione sulla versione di Android di ogni boot (`version.state`, e
`version.trial`, `version.tripped` e `.force` quando si applicano), alla configurazione precedente
(`COPG-VD.json.bak`) e alla cartella dell'updater del modulo (`vdlu/`). La configurazione non viene mai
committata, `module/COPG-VD.json.example` è il template.

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
