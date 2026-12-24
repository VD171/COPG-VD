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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · Türkçe · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Dosya yapısı

Her şeyin depoda (repository) nerede olduğu.

```
COPG-VD/
├── zygisk/                     # native kaynak (ABI başına libspoof.so olarak derlenir)
│   ├── spoof_module.cpp        # Zygisk modülü: kapsam, motorlar, yapılandırma
│   ├── prop_virtualizer.cpp    # temiz-oda süreç başına özellik yeniden eşlemesi (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendored (AOSP)
│   ├── jsmn.h                  # vendored JSON ayrıştırıcı (MIT)
│   └── CMakeLists.txt
│
├── module/                     # flash edilebilir modül
│   ├── module.prop             # id, name, version, versionCode, updateJson
│   ├── customize.sh            # kurulum zamanı kurulumu
│   ├── service.sh              # önyükleme: cihaz geneli resetprop gruplarını uygular
│   ├── post-fs-data.sh         # pre-zygote: VDLiveUpdate (VDLU) boot trigger + staged .so swap
│   ├── uninstall.sh            # modülü ve geçici durumunu kaldırır
│   ├── fingerprint-update.sh   # profil getirici + Analyze
│   ├── sepolicy.rule           # enjekte edilen sürecin yapılandırmayı okumasına izin verir
│   ├── update.json             # uygulama içi güncelleyici bildirimi
│   ├── COPG-VD.json.example     # belgelenmiş bir örnek yapılandırma
│   ├── zygisk/<abi>.so         # derlenmiş kütüphane (paketleme zamanında CI tarafından eklenir)
│   ├── META-INF/               # yükleyici saplaması
│   ├── system/                 # sisteme bağlanan dosyalar
│   ├── vdlu/                   # VDLU self-updater (flashless incremental)
│   │   ├── update.sh  vdlu-verify     # engine + ed25519-mini signature check
│   │   ├── config.default  baseline.json   # profile + signed install seed
│   │   ├── keyring/vd-2026.pub         # release pubkey (raw 32 bytes)
│   │   └── verify/<abi>/ed25519-mini   # embedded verifier (device ABI kept on install)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── marked.min.js  icon.png
│       └── lang/               # en.js + en.json + 20 <code>.json çevirisi
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # derleme + yayın (workflow_dispatch)
│   │   ├── update-json.yml      # günlük profil yenileme
│   │   └── wiki-sync.yml        # docs/ klasörünü GitHub wiki'ye yansıtır
│   └── scripts/
│       ├── version.sh           # sürümün tek kaynağı (module.prop)
│       ├── gen_wiki.sh          # wiki'yi docs/ klasöründen render eder
│       └── update_copg_json.py  # günlük yenileme yardımcısı
│
├── tools/                      # documentation and i18n maintenance scripts
│   ├── fix-switchers.py        # set the language switcher on every doc
│   ├── fix-links.py            # normalize cross-doc links per location
│   ├── readme-docs.py          # refresh the README documentation section
│   └── sync-docs-example.py    # keep the docs example on the shipped profile
│
├── docs/                       # belgeler (bu klasör)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md
│   └── <code>/                 # aynı belgeler 20 dilin her birinde
│
├── README.md + README.<code>.md   # 21 dil
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
└── screenshots/                # README tarafından kullanılan görseller
```

## Çalışma zamanı yapılandırması (depoda değil)

Cihazdaki `/data/adb/COPG-VD/`, modülün kendi dizinidir: `COPG-VD.json`, profili ve ayarları tutar
(bkz. [CONFIGURATION.md](CONFIGURATION.md)), `update.log`, `update.state` ve `update.status` ile birlikte.
Yapılandırma asla commit edilmez, `module/COPG-VD.json.example` şablondur.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
