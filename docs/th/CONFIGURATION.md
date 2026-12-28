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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · ไทย · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# ข้อมูลอ้างอิงการตั้งค่า

ทั้งโมดูลถูกขับเคลื่อนด้วยไฟล์เดียว: `/data/adb/COPG-VD/COPG-VD.json` WebUI เขียนมันให้
คุณ แต่คุณสามารถแก้ไขด้วยมือได้ ตัวอย่างที่มาพร้อมอยู่ที่ `module/COPG-VD.json.example`
นี่คือแหล่งข้อมูลอ้างอิงเพียงหนึ่งเดียว สำเนาภายใต้ไดเรกทอรีของโมดูลเป็นเพียงบันทึกของสิ่งที่การบูตครั้งล่าสุดนำไปใช้เท่านั้น
การกำหนดค่าที่ตกค้างจากเวอร์ชันเก่าที่ `/data/adb/COPG-VD.json` จะถูกย้ายเข้ามาในไดเรกทอรีนี้โดยอัตโนมัติ
บันทึกและสถานะของโมดูลเอง (`update.log`, `update.state`, `version.state`) และโฟลเดอร์ของ
ตัวอัปเดตโมดูล (`vdlu/`) ก็อยู่ที่นี่ด้วย

กฎ:

- **สตริงใช้เครื่องหมายอัญประกาศคู่เท่านั้น** เหมือนใน JSON
- **ทุกฟิลด์เป็นทางเลือก** ฟิลด์ที่ไม่ได้ระบุจะถูกข้ามและใช้ค่าของ ROM
  เอง
- เรียกใช้ **วิเคราะห์** หลังจากแก้ไขด้วยมือ: ไฟล์ที่ parse ไม่ได้ทำให้โมดูลปลอม
  **อะไรไม่ได้เลย** และมีแต่ logcat เท่านั้นที่บอก

## คีย์ระดับบนสุด

| คีย์ | ชนิด | ความหมาย |
|---|---|---|
| `scope_mode` | string | `playstore` (ค่าเริ่มต้น), `global`, `whitelist` หรือ `blacklist` ดู [USER-GUIDE.md](USER-GUIDE.md) |
| `scope_whitelist` | array | แพ็กเกจที่ได้รับการปลอมเมื่อ `scope_mode` เป็น `whitelist` |
| `scope_blacklist` | array | แพ็กเกจที่ถูกยกเว้นเมื่อ `scope_mode` เป็น `blacklist` |
| `scope_playstore_targets` | array | โปรเซสที่ได้รับการปลอมเมื่อ `scope_mode` เป็น `playstore` ว่างหรือไม่มีหมายถึงบริการ Google Play, โปรเซส unstable ของมัน และ Play Store |
| `COPG-VD` | object | โปรไฟล์: ฟิลด์ Build ที่จะนำเสนอ (ดูด้านล่าง) |
| `COPG-VD-Delete` | array | ชื่อฟิลด์ที่จะลบแทนที่จะตั้งค่า (ฟิลด์ Build กลายเป็น null, พร็อพเพอร์ตีจะถูกลบด้วย `resetprop --delete`) |
| `COPG-VD-Settings` | object | การตั้งค่าโมดูลที่เดินทางไปกับโปรไฟล์ (ดูด้านล่าง) |
| `motor_jni` | bool | เครื่องยนต์ฟิลด์ Build (เขียน `android.os.Build.*` ใหม่) ค่าเริ่มต้น `true` |
| `motor_prop_hook` | bool | เครื่องยนต์พร็อพเพอร์ตีรายโปรเซส (รีแมปพร็อพเพอร์ตีแบบ clean-room) ทำงานเฉพาะเมื่อ `prop_method` เป็น `mmap` |
| `prop_method` | string | `off` (ค่าเริ่มต้น) หรือ `mmap` เมื่อเป็น `off` เครื่องยนต์พร็อพเพอร์ตีจะไม่ทำอะไรเลย |
| `resetprop` | object | กลุ่มพร็อพเพอร์ตีที่ทำทั้งอุปกรณ์: `{ "enabled": true, "grupos": { "identity": true } }` กลุ่มได้แก่ `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` และ `cleanup` กลุ่มที่ไม่ได้ระบุจะเปิดอยู่ |
| `motor_drm` | bool | เครื่องยนต์ DRM / Widevine ค่าเริ่มต้น `false` |
| `drm_targets` | array | แอปที่ได้รับการปลอม DRM โดยไม่คำนึงถึง `scope_mode` ว่าง = ทำตามขอบเขต |
| `global_fields` | array | ฟิลด์ Build ที่ใช้ทั้งอุปกรณ์แม้ในโหมดที่มีขอบเขต สำหรับฟิลด์ที่ปลอดภัยต่อความสอดคล้องเท่านั้น |
| `process_overrides` | object | การแทนที่ฟิลด์รายโปรเซส: `{ "process.name": { "FIELD": "value" } }` รายการหนึ่งครอบคลุมโปรเซสย่อยของแอปนั้นด้วย |
| `verbose_logs` | bool | รายละเอียด logcat เพิ่มเติมสำหรับการดีบัก ค่าเริ่มต้น `false` |

## ออบเจกต์โปรไฟล์ `COPG-VD`

แต่ละรายการเป็นฟิลด์อุปกรณ์ที่นำเสนอให้กับโปรเซสเป้าหมาย ที่พบบ่อย:

| กลุ่ม | ฟิลด์ |
|---|---|
| Identity | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (พิเศษ) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

ฟิลด์ Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) ไม่ใช่คีย์
ของตัวเอง: พวกมันสะท้อนฟิลด์ธรรมดาเสมอ ทั้งสองจึงไม่มีทางขัดแย้งกัน `TYPE` และ `TAGS`
ถูกนำเสนอเป็น `user` และ `release-keys` เสมอ

> **กลุ่ม version เป็นพิเศษ** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` และ `CODENAME`
> อธิบาย ROM ของคุณ ไม่ใช่อุปกรณ์ที่ปลอม พวกมันไม่ได้อยู่ในโปรไฟล์ที่มาพร้อมและจะใช้ก็ต่อเมื่อ
> `COPG-VD-Settings.spoof_version` อนุญาต หมายเลข SDK ไม่มีทางสูงกว่าของ ROM เพราะจะทำให้โทรศัพท์
> softloop ดู [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap)

### สถานะของฟิลด์

| สถานะ | วิธี | ผลลัพธ์ |
|---|---|---|
| Set | `"KEY": "value"` | เขียนค่า |
| Empty | `"KEY": ""` | เขียนค่าว่าง |
| Delete | ชื่ออยู่ใน `"COPG-VD-Delete": [ ... ]` | ลบฟิลด์ |
| Skip | ไม่ใส่คีย์ | เก็บค่าของ ROM เอง |

### DRM

`DRM_SECURITY_LEVEL` (`L1` หรือ `L3`) คือระดับ Widevine ที่รายงานเมื่อ `motor_drm` เปิดอยู่

## `COPG-VD-Settings`

การตั้งค่าที่เดินทางไปกับโปรไฟล์ ดังนั้นข้อมูลสำรองจึงพกพาตัวเลือกของคุณไปด้วย

| คีย์ | ชนิด / ค่า | ความหมาย |
|---|---|---|
| `resetprop` | bool | เครื่องยนต์ resetprop ที่ทำทั้งอุปกรณ์ทำงานหรือไม่ |
| `autoupdate` | bool | `fingerprint-update.sh` ทำงานหนึ่งครั้งต่อการบูตหรือไม่ ค่าเริ่มต้นเปิด |
| `lang` | รหัสภาษา | ภาษาที่เลือกล่าสุดใน WebUI |
| `spoof_version` | `never` / `rom` / `force` | กลุ่มเวอร์ชัน Android ใช้อย่างไร `never` เป็นค่าเริ่มต้น `rom` ใช้เวอร์ชันที่เท่ากันหรือเก่ากว่า โดยใช้ทั้งสี่ฟิลด์พร้อมกันหรือไม่ใช้เลย `force` ใช้เวอร์ชันและชื่อรหัสตามที่เขียนไว้ และยังต้องมีการยืนยันที่ทำใน WebUI ของโทรศัพท์เครื่องนั้นด้วย SDK ไม่มีทางสูงกว่าของ ROM |

## `global_fields`

ฟิลด์ Build ในรายการนี้ถูกใช้ทั้งอุปกรณ์แม้ในโหมดที่มีขอบเขต เพื่อให้ค่า
สอดคล้องกันทุกที่ ใช้มันเฉพาะกับฟิลด์ที่ปลอดภัยต่อความสอดคล้อง: security patch เป็น
ตัวที่ใช้บ่อย **ห้าม** ใส่ identity หรือกลุ่มเวอร์ชัน Android ไว้ที่นี่

```json
"global_fields": ["SECURITY_PATCH"]
```

## ตัวอัปเดตโมดูล

ตัวอัปเดตของตัวโมดูลเองเก็บการตั้งค่าของมันไว้ใน `/data/adb/COPG-VD/vdlu/config` บรรทัดละหนึ่ง
`key=value` แท็บ **อัปเดต** เขียนไฟล์นี้ให้คุณ

| คีย์ | ค่าเริ่มต้น | ความหมาย |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | ที่ที่ใช้อ่านฟีดอัปเดตที่ลงนามแล้ว |
| `channel` | `stable` | สายของรีลีสที่จะติดตาม |
| `auto_on_reboot` | `1` | มองหาเวอร์ชันใหม่ทุกครั้งที่บูต การอัปเดตที่กำลังดำเนินอยู่แล้วจะถูกทำให้เสร็จไม่ว่ากรณีใด |
| `auto_on_webui_open` | `1` | มองหาเวอร์ชันใหม่เมื่อ WebUI เปิดขึ้น |
| `net_policy` | `any` | เครือข่ายที่การตรวจสอบอัตโนมัติใช้ได้ |
| `boot_retry_minutes` | `1440` | การบูตจะพยายามต่อไปนานเท่าใดขณะที่ยังไม่มีเครือข่าย |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | วิธีตรวจสอบฟีด ปล่อยไว้ตามเดิม: หากไม่มีคีย์ที่ถูกต้อง การอัปเดตทุกครั้งจะถูกปฏิเสธ |

`source`, `channel`, `key_id` หรือ `boot_retry_minutes` ที่หายไปจะถูกใส่กลับตอนบูต สวิตช์ `auto_*`
ทั้งสองเป็นทางเลือกของคุณและจะไม่ถูกคืนค่า

## ตัวอย่าง

```json
{
  "scope_mode": "playstore",
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  },
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD-Settings": { "autoupdate": true, "spoof_version": "never" }
}
```

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
