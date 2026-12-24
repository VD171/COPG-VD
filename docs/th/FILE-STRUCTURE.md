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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · ไทย · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# โครงสร้างไฟล์

ทุกอย่างอยู่ที่ไหนในที่เก็บโค้ด (repository)

```
COPG-VD/
├── zygisk/                     # ซอร์ส native (build เป็น libspoof.so, ต่อ ABI)
│   ├── spoof_module.cpp        # โมดูล Zygisk: ขอบเขต, เครื่องยนต์, คอนฟิก
│   ├── prop_virtualizer.cpp    # รีแมปพร็อพเพอร์ตีรายโปรเซสแบบ clean-room (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendored (AOSP)
│   ├── jsmn.h                  # parser JSON แบบ vendored (MIT)
│   └── CMakeLists.txt
│
├── module/                     # โมดูลที่แฟลชได้
│   ├── module.prop             # id, name, version, versionCode, updateJson
│   ├── customize.sh            # การตั้งค่าตอนติดตั้ง
│   ├── service.sh              # บูต: ใช้กลุ่ม resetprop ที่ทำทั้งอุปกรณ์
│   ├── post-fs-data.sh         # pre-zygote: VDLiveUpdate (VDLU) boot trigger + staged .so swap
│   ├── uninstall.sh            # ลบโมดูลและสถานะชั่วคราวของมัน
│   ├── fingerprint-update.sh   # ตัวดึงโปรไฟล์ + Analyze
│   ├── sepolicy.rule           # ให้โปรเซสที่ถูกฉีดอ่านคอนฟิกได้
│   ├── update.json             # ไฟล์ manifest ตัวอัปเดตในแอป
│   ├── COPG-VD.json.example     # คอนฟิกตัวอย่างที่มีเอกสารประกอบ
│   ├── zygisk/<abi>.so         # ไลบรารีที่ build แล้ว (เพิ่มโดย CI ตอนแพ็กเกจ)
│   ├── META-INF/               # สตับตัวติดตั้ง
│   ├── system/                 # ไฟล์ที่ mount เข้าไปในระบบ
│   ├── vdlu/                   # VDLU self-updater (flashless incremental)
│   │   ├── update.sh  vdlu-verify     # engine + ed25519-mini signature check
│   │   ├── config.default  baseline.json   # profile + signed install seed
│   │   ├── keyring/vd-2026.pub         # release pubkey (raw 32 bytes)
│   │   └── verify/<abi>/ed25519-mini   # embedded verifier (device ABI kept on install)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── marked.min.js  icon.png
│       └── lang/               # en.js + en.json + การแปล 20 <code>.json
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── update-json.yml      # รีเฟรชโปรไฟล์รายวัน
│   │   └── wiki-sync.yml        # มิเรอร์ docs/ เข้าไปใน GitHub wiki
│   └── scripts/
│       ├── version.sh           # แหล่งเดียวของเวอร์ชัน (module.prop)
│       ├── gen_wiki.sh          # เรนเดอร์ wiki จาก docs/
│       └── update_copg_json.py  # ตัวช่วยรีเฟรชรายวัน
│
├── tools/                      # documentation and i18n maintenance scripts
│   ├── fix-switchers.py        # set the language switcher on every doc
│   ├── fix-links.py            # normalize cross-doc links per location
│   ├── readme-docs.py          # refresh the README documentation section
│   └── sync-docs-example.py    # keep the docs example on the shipped profile
│
├── docs/                       # เอกสาร (โฟลเดอร์นี้)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md
│   └── <code>/                 # เอกสารเดียวกันในแต่ละภาษาจาก 20 ภาษา
│
├── README.md + README.<code>.md   # 21 ภาษา
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
└── screenshots/                # รูปภาพที่ใช้โดย README
```

## คอนฟิก runtime (ไม่อยู่ใน repo)

`/data/adb/COPG-VD/` บนอุปกรณ์คือไดเรกทอรีของโมดูลเอง: `COPG-VD.json` เก็บโปรไฟล์
และการตั้งค่า (ดู [CONFIGURATION.md](CONFIGURATION.md)) พร้อมกับ `update.log`, `update.state` และ
`update.status` การกำหนดค่าไม่เคยถูก commit, `module/COPG-VD.json.example` คือแม่แบบ

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
