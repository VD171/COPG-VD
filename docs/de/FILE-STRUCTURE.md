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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · Deutsch · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Dateistruktur

Wo alles im Repository liegt.

```
COPG-VD/
├── zygisk/                     # nativer Quellcode (eingebaut in libspoof.so, pro ABI)
│   ├── spoof_module.cpp        # das Zygisk-Modul: Geltungsbereich, Engines, Konfiguration
│   ├── version_rule.hpp        # die Regel für die Android-Version, dieselbe wie in module/version.sh
│   ├── prop_virtualizer.cpp    # clean-room Property-Remapping pro Prozess (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # eingebettet (AOSP)
│   ├── jsmn.h                  # eingebetteter JSON-Parser (MIT)
│   ├── zygisk.hpp              # der Zygisk-API-Header
│   └── CMakeLists.txt
│
├── module/                     # das flashbare Modul
│   ├── module.prop             # id, Name, Version, versionCode, updateJson
│   ├── customize.sh            # Einrichtung bei der Installation
│   ├── service.sh              # Boot: wendet die geräteweiten resetprop-Gruppen an
│   ├── post-fs-data.sh         # pre-zygote: Entscheidung zur Android-Version, VDLU-Boot-Trigger + vorbereiteter .so-Tausch
│   ├── uninstall.sh            # entfernt das Modul und seinen flüchtigen Zustand
│   ├── fingerprint-update.sh   # Profil-Abrufer + Analyze
│   ├── version.sh              # Policy für die Android-Version: die Regel und die Entscheidung jedes Boots
│   ├── sepolicy.rule           # lässt den injizierten Prozess die Konfiguration lesen
│   ├── update.json             # Manifest des In-App-Updaters
│   ├── COPG-VD.json.example     # eine dokumentierte Beispielkonfiguration
│   ├── COPG-VD.json.example.sig # Signatur der Beispielkonfiguration
│   ├── .vd/sha256-gate.sh      # Integritätsprüfung des Zips bei der Installation
│   ├── zygisk/<abi>.so         # kompilierte Bibliothek (von der CI beim Paketieren hinzugefügt)
│   ├── etc/copgvd_scope.dex    # kompilierter App-Listen-Helfer (von der CI beim Paketieren hinzugefügt)
│   ├── META-INF/               # Installer-Stub
│   ├── system/                 # in das System eingehängte Dateien
│   ├── vdlu/                   # VDLU-Selbstupdater (inkrementell ohne Flashen)
│   │   ├── update.sh  vdlu-verify     # Engine + ed25519-mini Signaturprüfung
│   │   ├── config.default  baseline.json   # Profil + signierter Installations-Seed
│   │   ├── keyring/                    # öffentliche Schlüssel der Releases und des Profil-Feeds (32 Bytes roh)
│   │   └── verify/<abi>/ed25519-mini   # eingebetteter Verifizierer (Geräte-ABI bleibt bei der Installation erhalten)
│   └── webroot/                # die WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # selbst gehostete Schriften
│       ├── lang/               # en.js + en.json + 21 <code>.json-Übersetzungen
│       └── vdlu-i18n/
│
├── dex/                        # Helfer für die App- und Prozessliste (gebaut nach module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # Build + Release (workflow_dispatch)
│   │   ├── ci.yml               # Prüfungen bei jedem Push und Pull Request
│   │   ├── update-json.yml      # manuelle Vorschau des neuesten Profils
│   │   ├── refresh-release-notes.yml  # schreibt die Notizen eines veröffentlichten Releases neu
│   │   └── wiki-sync.yml        # spiegelt docs/ in das GitHub-Wiki
│   └── scripts/
│       ├── version.sh           # einzige Quelle der Version (module.prop)
│       ├── gen_wiki.sh          # rendert das Wiki aus docs/
│       └── update_copg_json.py  # Helfer zum Aktualisieren des mitgelieferten Profils
│
├── tests/                      # der Test der Versionsregel und die Property-Hook-Sonden
│
├── tools/                      # Wartungsskripte für Dokumentation und i18n
│   ├── fix-switchers.py        # setzt den Sprachumschalter auf jedem Dokument
│   ├── fix-links.py            # normalisiert dokumentübergreifende Links je Speicherort
│   ├── readme-docs.py          # aktualisiert den Dokumentationsabschnitt der README
│   ├── sync-docs-example.py    # hält das Doku-Beispiel auf dem ausgelieferten Profil
│   ├── doc-footer.py           # setzt den Footer in jedem Dokument
│   └── screenshots/            # erstellt die WebUI-Screenshots
│
├── docs/                       # Dokumentation (dieser Ordner)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # dieselben Docs in jeder der 21 Sprachen
│   ├── screenshots/<code>/     # die WebUI in jeder Sprache
│   └── _tree-comments/         # Übersetzungen der Kommentare in diesem Baum
│
├── README.md + README.<code>.md   # 22 Sprachen
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # vom README verwendete Bilder
```

## Die Runtime-Konfiguration (nicht im Repo)

`/data/adb/COPG-VD/` auf dem Gerät ist das eigene Verzeichnis des Moduls: `COPG-VD.json` hält das
Profil und die Einstellungen (siehe [CONFIGURATION.md](CONFIGURATION.md)), neben `update.log`,
`update.state` und `update.status`, der Entscheidung zur Android-Version bei jedem Boot (`version.state` sowie
`version.trial`, `version.tripped` und `.force`, wenn sie zutreffen), der vorherigen Konfiguration
(`COPG-VD.json.bak`) und dem Ordner des Modul-Updaters (`vdlu/`). Die Konfiguration wird nie committet,
`module/COPG-VD.json.example` ist die Vorlage.

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
