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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · Bahasa Indonesia · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Struktur file

Di mana segala sesuatu berada di dalam repositori.

```
COPG-VD/
├── zygisk/                     # sumber native (tertanam di libspoof.so, per ABI)
│   ├── spoof_module.cpp        # modul Zygisk: cakupan, mesin, konfigurasi
│   ├── version_rule.hpp        # aturan versi Android, sama dengan module/version.sh
│   ├── prop_virtualizer.cpp    # pemetaan ulang properti per proses yang bersih (hook prop)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # di-vendor (AOSP)
│   ├── jsmn.h                  # pengurai JSON yang di-vendor (MIT)
│   ├── zygisk.hpp              # header API Zygisk
│   └── CMakeLists.txt
│
├── module/                     # modul yang dapat di-flash
│   ├── module.prop             # id, nama, versi, versionCode, updateJson
│   ├── customize.sh            # penyiapan saat pemasangan
│   ├── service.sh              # boot: menerapkan grup resetprop seluruh perangkat
│   ├── post-fs-data.sh         # pra-zygote: keputusan versi Android, pemicu boot VDLU + penukaran .so yang disiapkan
│   ├── uninstall.sh            # menghapus modul dan status sementaranya
│   ├── fingerprint-update.sh   # pengambil profil + Analyze
│   ├── version.sh              # kebijakan versi Android: aturan dan keputusan setiap boot
│   ├── sepolicy.rule           # memungkinkan proses yang disuntikkan membaca konfigurasi
│   ├── update.json             # manifest pembaru dalam aplikasi
│   ├── COPG-VD.json.example     # contoh konfigurasi yang terdokumentasi
│   ├── COPG-VD.json.example.sig # tanda tangan contoh konfigurasi
│   ├── .vd/sha256-gate.sh      # pemeriksaan integritas zip saat pemasangan
│   ├── zygisk/<abi>.so         # pustaka terbangun (ditambahkan oleh CI saat pemaketan)
│   ├── etc/copgvd_scope.dex    # helper daftar aplikasi terbangun (ditambahkan oleh CI saat pemaketan)
│   ├── META-INF/               # stub pemasang
│   ├── system/                 # berkas yang dipasang ke dalam sistem
│   ├── vdlu/                   # pembaru mandiri VDLU (inkremental tanpa flash)
│   │   ├── update.sh  vdlu-verify     # mesin + pemeriksaan tanda tangan ed25519-mini
│   │   ├── config.default  baseline.json   # profil + seed pemasangan bertanda tangan
│   │   ├── keyring/                    # kunci publik rilis dan feed profil (32 bita mentah)
│   │   └── verify/<abi>/ed25519-mini   # verifikator tertanam (ABI perangkat dipertahankan saat pemasangan)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # font yang di-host sendiri
│       ├── lang/               # en.js + en.json + 21 terjemahan <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # pembantu daftar aplikasi dan proses (dibangun ke module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # bangun + rilis (workflow_dispatch)
│   │   ├── ci.yml               # pemeriksaan pada setiap push dan pull request
│   │   ├── update-json.yml      # pratinjau manual profil terbaru
│   │   ├── refresh-release-notes.yml  # menulis ulang catatan rilis yang sudah diterbitkan
│   │   └── wiki-sync.yml        # mencerminkan docs/ ke GitHub wiki
│   └── scripts/
│       ├── version.sh           # sumber tunggal versi (module.prop)
│       ├── gen_wiki.sh          # merender wiki dari docs/
│       └── update_copg_json.py  # pembantu pembaruan profil bawaan
│
├── tests/                      # uji aturan versi dan probe property hook
│
├── tools/                      # skrip pemeliharaan dokumentasi dan i18n
│   ├── fix-switchers.py        # menyetel pengalih bahasa di setiap dokumen
│   ├── fix-links.py            # menormalkan tautan antar-dokumen per lokasi
│   ├── readme-docs.py          # menyegarkan bagian dokumentasi README
│   ├── sync-docs-example.py    # menjaga contoh dokumentasi pada profil yang dikirim
│   ├── doc-footer.py           # menyetel footer di setiap dokumen
│   └── screenshots/            # mengambil tangkapan layar WebUI
│
├── docs/                       # dokumentasi (folder ini)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # dokumen yang sama dalam masing-masing 21 bahasa
│   ├── screenshots/<code>/     # WebUI dalam setiap bahasa
│   └── _tree-comments/         # terjemahan komentar di pohon ini
│
├── README.md + README.<code>.md   # 22 bahasa
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # gambar yang digunakan README
```

## Config runtime (tidak ada di repositori)

`/data/adb/COPG-VD/` di perangkat adalah direktori milik modul sendiri: `COPG-VD.json` menyimpan
profil dan pengaturan (lihat [CONFIGURATION.md](CONFIGURATION.md)), bersama `update.log`,
`update.state`, `update.status`, keputusan versi Android setiap boot (`version.state`, serta
`version.trial`, `version.tripped`, dan `.force` bila berlaku), config sebelumnya (`COPG-VD.json.bak`),
dan folder pembaru modul (`vdlu/`). Config ini tidak pernah di-commit, `module/COPG-VD.json.example`
adalah templatnya.

<!-- doc-footer -->

---

> _Dokumentasi ini dibuat dengan Claude (Anthropic) dan dikelola oleh VD171. Koreksi dan perbaikan dipersilakan, lihat [CONTRIBUTING.md](CONTRIBUTING.md)._
