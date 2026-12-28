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
├── zygisk/                     # ซอร์สเนทีฟ (สร้างไว้ใน libspoof.so ต่อ ABI)
│   ├── spoof_module.cpp        # โมดูล Zygisk: ขอบเขต เอนจิน การตั้งค่า
│   ├── version_rule.hpp        # กฎเวอร์ชัน Android เหมือนกับ module/version.sh
│   ├── prop_virtualizer.cpp    # การรีแมปพร็อพเพอร์ตีแบบ clean-room ต่อโปรเซส (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # นำเข้าจากภายนอก (AOSP)
│   ├── jsmn.h                  # ตัวแยกวิเคราะห์ JSON ที่นำเข้ามา (MIT)
│   ├── zygisk.hpp              # ไฟล์ header ของ Zygisk API
│   └── CMakeLists.txt
│
├── module/                     # โมดูลที่แฟลชได้
│   ├── module.prop             # id, ชื่อ, เวอร์ชัน, versionCode, updateJson
│   ├── customize.sh            # การตั้งค่าตอนติดตั้ง
│   ├── service.sh              # บูต: ใช้กลุ่ม resetprop ระดับทั้งอุปกรณ์
│   ├── post-fs-data.sh         # ก่อน zygote: การตัดสินใจเรื่องเวอร์ชัน Android, ตัวกระตุ้นบูต VDLU + การสลับ .so ที่เตรียมไว้
│   ├── uninstall.sh            # ลบโมดูลและสถานะชั่วคราวของมัน
│   ├── fingerprint-update.sh   # ตัวดึงโปรไฟล์ + Analyze
│   ├── version.sh              # นโยบายเวอร์ชัน Android: กฎและการตัดสินของการบูตแต่ละครั้ง
│   ├── sepolicy.rule           # ให้โปรเซสที่ถูกฉีดอ่านการตั้งค่าได้
│   ├── update.json             # ไฟล์มานิเฟสต์ของตัวอัปเดตในแอป
│   ├── COPG-VD.json.example     # ตัวอย่างการตั้งค่าที่มีเอกสารกำกับ
│   ├── COPG-VD.json.example.sig # ลายเซ็นของไฟล์ตั้งค่าตัวอย่าง
│   ├── .vd/sha256-gate.sh      # การตรวจสอบความสมบูรณ์ของ zip ตอนติดตั้ง
│   ├── zygisk/<abi>.so         # ไลบรารีที่สร้างแล้ว (CI เพิ่มตอนแพ็กเกจ)
│   ├── etc/copgvd_scope.dex    # ตัวช่วยรายการแอปที่สร้างแล้ว (CI เพิ่มตอนแพ็กเกจ)
│   ├── META-INF/               # stub ของตัวติดตั้ง
│   ├── system/                 # ไฟล์ที่เมานต์เข้าสู่ระบบ
│   ├── vdlu/                   # ตัวอัปเดตตัวเอง VDLU (แบบเพิ่มทีละส่วนไม่ต้องแฟลช)
│   │   ├── update.sh  vdlu-verify     # เอนจิน + การตรวจลายเซ็น ed25519-mini
│   │   ├── config.default  baseline.json   # โปรไฟล์ + ซีดติดตั้งที่เซ็นแล้ว
│   │   ├── keyring/                    # พับลิกคีย์ของรีลีสและของฟีดโปรไฟล์ (ดิบ 32 ไบต์)
│   │   └── verify/<abi>/ed25519-mini   # ตัวตรวจสอบที่ฝังอยู่ (เก็บ ABI ของอุปกรณ์ตอนติดตั้ง)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # ฟอนต์ที่โฮสต์เอง
│       ├── lang/               # en.js + en.json + 21 คำแปล <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # ตัวช่วยแสดงรายการแอปและโปรเซส (บิลด์ลงใน module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # บิลด์ + รีลีส (workflow_dispatch)
│   │   ├── ci.yml               # ตรวจสอบทุกครั้งที่มี push และ pull request
│   │   ├── update-json.yml      # ดูตัวอย่างโปรไฟล์ล่าสุดด้วยตนเอง
│   │   ├── refresh-release-notes.yml  # เขียนโน้ตของรีลีสที่เผยแพร่แล้วใหม่
│   │   └── wiki-sync.yml        # มิเรอร์ docs/ ไปยัง GitHub wiki
│   └── scripts/
│       ├── version.sh           # แหล่งข้อมูลเดียวของเวอร์ชัน (module.prop)
│       ├── gen_wiki.sh          # สร้าง wiki จาก docs/
│       └── update_copg_json.py  # ตัวช่วยอัปเดตโปรไฟล์ที่ให้มาด้วย
│
├── tests/                      # การทดสอบกฎเวอร์ชันและโพรบของ property hook
│
├── tools/                      # สคริปต์บำรุงรักษาเอกสารและ i18n
│   ├── fix-switchers.py        # ตั้งค่าตัวสลับภาษาในทุกเอกสาร
│   ├── fix-links.py            # ปรับลิงก์ข้ามเอกสารให้เป็นมาตรฐานตามตำแหน่ง
│   ├── readme-docs.py          # รีเฟรชส่วนเอกสารใน README
│   ├── sync-docs-example.py    # คงตัวอย่างในเอกสารให้ตรงกับโปรไฟล์ที่แจกมา
│   ├── doc-footer.py           # ตั้งค่าส่วนท้ายในทุกเอกสาร
│   └── screenshots/            # ถ่ายภาพหน้าจอของ WebUI
│
├── docs/                       # เอกสาร (โฟลเดอร์นี้)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # เอกสารเดียวกันในแต่ละภาษาจาก 21 ภาษา
│   ├── screenshots/<code>/     # WebUI ในแต่ละภาษา
│   └── _tree-comments/         # คำแปลของคอมเมนต์ในแผนผังนี้
│
├── README.md + README.<code>.md   # 22 ภาษา
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # รูปภาพที่ README ใช้
```

## คอนฟิก runtime (ไม่อยู่ใน repo)

`/data/adb/COPG-VD/` บนอุปกรณ์คือไดเรกทอรีของโมดูลเอง: `COPG-VD.json` เก็บโปรไฟล์
และการตั้งค่า (ดู [CONFIGURATION.md](CONFIGURATION.md)) พร้อมกับ `update.log`, `update.state` และ
`update.status`, การตัดสินใจเรื่องเวอร์ชัน Android ของแต่ละการบูต (`version.state` รวมถึง `version.trial`,
`version.tripped` และ `.force` เมื่อมีผล), การกำหนดค่าก่อนหน้า (`COPG-VD.json.bak`) และ
โฟลเดอร์ของตัวอัปเดตโมดูล (`vdlu/`) การกำหนดค่าไม่เคยถูก commit, `module/COPG-VD.json.example` คือแม่แบบ

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
