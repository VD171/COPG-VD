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
├── zygisk/                     # yerel kaynak (libspoof.so içine gömülü, ABI başına)
│   ├── spoof_module.cpp        # Zygisk modülü: kapsam, motorlar, yapılandırma
│   ├── version_rule.hpp        # Android sürüm kuralı, module/version.sh ile aynı
│   ├── prop_virtualizer.cpp    # temiz işlem başına özellik yeniden eşleme (prop kancası)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendor edilmiş (AOSP)
│   ├── jsmn.h                  # vendor edilmiş JSON ayrıştırıcı (MIT)
│   ├── zygisk.hpp              # Zygisk API başlık dosyası
│   └── CMakeLists.txt
│
├── module/                     # flaşlanabilir modül
│   ├── module.prop             # id, ad, sürüm, versionCode, updateJson
│   ├── customize.sh            # kurulum anı ayarı
│   ├── service.sh              # önyükleme: cihaz genelindeki resetprop gruplarını uygular
│   ├── post-fs-data.sh         # zygote öncesi: Android sürümü kararı, VDLU önyükleme tetikleyicisi + hazırlanan .so takası
│   ├── uninstall.sh            # modülü ve geçici durumunu kaldırır
│   ├── fingerprint-update.sh   # profil getirici + Analyze
│   ├── version.sh              # Android sürüm politikası: kural ve her önyüklemenin kararı
│   ├── sepolicy.rule           # enjekte edilen işlemin yapılandırmayı okumasını sağlar
│   ├── update.json             # uygulama içi güncelleyici manifestosu
│   ├── COPG-VD.json.example     # belgelenmiş örnek yapılandırma
│   ├── COPG-VD.json.example.sig # örnek yapılandırmanın imzası
│   ├── .vd/sha256-gate.sh      # kurulum anında zip bütünlük denetimi
│   ├── zygisk/<abi>.so         # derlenmiş kitaplık (paketleme sırasında CI tarafından eklenir)
│   ├── etc/copgvd_scope.dex    # derlenmiş uygulama listesi yardımcısı (paketleme sırasında CI tarafından eklenir)
│   ├── META-INF/               # kurulum saplaması
│   ├── system/                 # sisteme bağlanan dosyalar
│   ├── vdlu/                   # VDLU öz güncelleyici (flaşsız artımlı)
│   │   ├── update.sh  vdlu-verify     # motor + ed25519-mini imza denetimi
│   │   ├── config.default  baseline.json   # profil + imzalı kurulum tohumu
│   │   ├── keyring/                    # sürümlerin ve profil akışının açık anahtarları (ham 32 bayt)
│   │   └── verify/<abi>/ed25519-mini   # gömülü doğrulayıcı (cihazın ABI değeri kurulumda korunur)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # yerel olarak barındırılan yazı tipleri
│       ├── lang/               # en.js + en.json + 21 <code>.json çevirisi
│       └── vdlu-i18n/
│
├── dex/                        # uygulama ve süreç listesi yardımcısı (module/etc içine derlenir)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # derleme + sürüm (workflow_dispatch)
│   │   ├── ci.yml               # her push ve pull request için denetimler
│   │   ├── update-json.yml      # en yeni profilin elle önizlemesi
│   │   ├── refresh-release-notes.yml  # yayımlanmış bir sürümün notlarını yeniden yazar
│   │   └── wiki-sync.yml        # docs/ dizinini GitHub wiki'ye yansıtır
│   └── scripts/
│       ├── version.sh           # sürümün tek kaynağı (module.prop)
│       ├── gen_wiki.sh          # wiki'yi docs/ dizininden oluşturur
│       └── update_copg_json.py  # birlikte gelen profili güncelleme yardımcısı
│
├── tests/                      # sürüm kuralı testi ve property hook yoklamaları
│
├── tools/                      # belge ve i18n bakım betikleri
│   ├── fix-switchers.py        # dil değiştiriciyi her belgeye yerleştirir
│   ├── fix-links.py            # belgeler arası bağlantıları konuma göre normalleştirir
│   ├── readme-docs.py          # README belge bölümünü yeniler
│   ├── sync-docs-example.py    # belgelerdeki örneği gönderilen profille tutar
│   ├── doc-footer.py           # alt bilgiyi her belgeye yerleştirir
│   └── screenshots/            # WebUI ekran görüntülerini alır
│
├── docs/                       # belgeler (bu klasör)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # 21 dilin her birinde aynı belgeler
│   ├── screenshots/<code>/     # her dilde WebUI
│   └── _tree-comments/         # bu ağaçtaki yorumların çevirileri
│
├── README.md + README.<code>.md   # 22 dil
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # README tarafından kullanılan görseller
```

## Çalışma zamanı yapılandırması (depoda değil)

Cihazdaki `/data/adb/COPG-VD/`, modülün kendi dizinidir: `COPG-VD.json`, profili ve ayarları tutar
(bkz. [CONFIGURATION.md](CONFIGURATION.md)), `update.log`, `update.state` ve `update.status`,
her açılışın Android sürümü kararı (`version.state`, geçerli olduklarında da `version.trial`,
`version.tripped` ve `.force`), önceki yapılandırma (`COPG-VD.json.bak`) ve modül güncelleyicisinin
klasörü (`vdlu/`) ile birlikte.
Yapılandırma asla commit edilmez, `module/COPG-VD.json.example` şablondur.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
