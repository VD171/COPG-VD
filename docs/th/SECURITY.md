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

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · [Français](../fr/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Svenska](../sv/SECURITY.md) · ไทย · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# นโยบายความปลอดภัย

COPG-VD ทำงานในฐานะ root และถูกฉีดเข้าไปในโปรเซสของแอปผ่าน Zygisk เราให้ความสำคัญกับ
ความปลอดภัยอย่างจริงจัง

## การรายงานช่องโหว่

- **เว็บไซต์:** https://vd171.ru
- **เว็บไซต์:** https://vd.priv8.ru
- **เว็บไซต์:** https://vd171.github.io/VD-Modules/
- **Source:** https://github.com/VD171/COPG-VD
- **Issues:** https://github.com/VD171/COPG-VD/issues
- **GitHub:** [@VD171](https://github.com/VD171)
- **XDA-Developers:** [@VD171](https://xdaforums.com/m/vd171.4699873/)
- **XDA thread:** https://xdaforums.com/t/COPG-VD.4807698/
- **Telegram:** [@VD_Priv8](https://t.me/VD_Priv8)
- **Channel:** [@Priv8_VD](https://t.me/Priv8_VD)
- **Discord:** [@VD.Priv8](https://discord.com/users/1296831918989639721)
- **อีเมล:** vd.priv8@pm.me

ใส่คำอธิบายที่ชัดเจน และถ้าเป็นไปได้ ขั้นตอนในการทำซ้ำ เราจะตอบกลับโดยเร็วที่สุด
เท่าที่เราทำได้ และให้เครดิตคุณถ้าคุณต้องการ

## หมายเหตุขอบเขต

- การตั้งค่าอยู่ที่ `/data/adb/COPG-VD/COPG-VD.json` อ่านได้โดย root เท่านั้น โมดูล
  อ่านมันจากโปรเซสที่ถูกฉีดผ่านกฎ SELinux เฉพาะที่มันมาพร้อมเอง มัน
  ไม่มี credential หรือ passphrase ใด ๆ
- hook การปลอมติดอยู่กับแอปที่กำลังทำงานและถูกตรวจสอบ null ดังนั้นโปรไฟล์ที่ผิดรูปแบบ
  จะเสื่อมลงอย่างนุ่มนวลแทนที่จะทำให้แอปล่ม
- **ไม่มี telemetry** เครือข่ายถูกใช้โดยฟังก์ชันอัปเดตเท่านั้น ซึ่งแต่ละอย่าง
  สามารถปิดได้: การรีเฟรชโปรไฟล์ตอนบูต (ไฟล์จาก repository นี้) การดึงโปรไฟล์ Pixel
  ที่เป็นทางเลือกจาก
  [github.com/VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)
  และตัวอัปเดตของโมดูลเอง (ฟีดที่ `vd171.github.io/VD-Modules`) ทุกอย่างที่ดึงมา
  จะมาผ่าน HTTPS และลายเซ็นจะถูกตรวจสอบก่อนนำไปใช้
- ไบนารีและไลบรารีที่ build ไว้ล่วงหน้าทุกตัวสามารถสืบย้อนไปยังต้นทางสาธารณะที่ตรึงไว้ และถูก build
  ใน CI จากซอร์สที่คุณตรวจสอบได้

<!-- doc-footer -->

---

> _เอกสารนี้สร้างขึ้นด้วย Claude (Anthropic) และดูแลโดย VD171 ยินดีรับการแก้ไขและการปรับปรุง ดู [CONTRIBUTING.md](CONTRIBUTING.md)_
