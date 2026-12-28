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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · Bahasa Indonesia · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Referensi konfigurasi

Seluruh modul dikendalikan oleh satu file: `/data/adb/COPG-VD/COPG-VD.json`. WebUI menuliskannya
untuk Anda, tetapi Anda dapat mengeditnya secara manual. Contoh yang disertakan ada di
`module/COPG-VD.json.example`.
Inilah satu-satunya sumber kebenaran. Salinan di bawah direktori modul hanyalah catatan dari apa yang diterapkan boot terakhir. Konfigurasi yang tersisa dari versi lama di `/data/adb/COPG-VD.json` dipindahkan ke direktori ini secara otomatis. Log dan keadaan milik modul sendiri (`update.log`, `update.state`, `version.state`) serta folder pembaru modul (`vdlu/`) juga berada di sini.

Aturan:

- **String hanya menggunakan tanda kutip ganda**, seperti dalam JSON.
- **Setiap field bersifat opsional.** Field yang tidak disediakan akan dilewati dan nilai ROM
  sendiri dipertahankan.
- Jalankan **Analisis** setelah mengedit secara manual: file yang tidak dapat diparse membuat
  modul tidak men-spoof **apa pun**, dan hanya logcat yang mengatakannya.

## Key tingkat atas

| Key | Tipe | Arti |
|---|---|---|
| `scope_mode` | string | `playstore` (default), `global`, `whitelist` atau `blacklist`. Lihat [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Paket yang mendapat spoof ketika `scope_mode` adalah `whitelist`. |
| `scope_blacklist` | array | Paket yang dikecualikan ketika `scope_mode` adalah `blacklist`. |
| `scope_playstore_targets` | array | Proses yang mendapat spoof ketika `scope_mode` adalah `playstore`. Kosong atau tidak ada berarti layanan Google Play, proses unstable-nya, dan Play Store. |
| `COPG-VD` | object | Profil: field Build yang akan disajikan (lihat di bawah). |
| `COPG-VD-Delete` | array | Nama field yang akan dihapus alih-alih diatur (field Build menjadi null, sebuah properti dihapus dengan `resetprop --delete`). |
| `COPG-VD-Settings` | object | Pengaturan modul yang ikut bersama profil (lihat di bawah). |
| `motor_jni` | bool | Mesin field Build (menulis ulang `android.os.Build.*`). Default `true`. |
| `motor_prop_hook` | bool | Mesin properti per proses (remap properti clean-room). Hanya berjalan ketika `prop_method` adalah `mmap`. |
| `prop_method` | string | `off` (default) atau `mmap`. Dengan `off` mesin properti tidak melakukan apa pun. |
| `resetprop` | object | Grup properti seluruh perangkat: `{ "enabled": true, "grupos": { "identity": true } }`. Grupnya adalah `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator`, dan `cleanup`. Grup yang tidak dicantumkan berarti aktif. |
| `motor_drm` | bool | Mesin DRM / Widevine. Default `false`. |
| `drm_targets` | array | Aplikasi yang mendapat spoof DRM terlepas dari `scope_mode`. Kosong = ikuti scope. |
| `global_fields` | array | Field Build yang diterapkan di seluruh perangkat bahkan dalam mode scoped, hanya untuk field yang aman secara koherensi. |
| `process_overrides` | object | Override field per proses: `{ "process.name": { "FIELD": "value" } }`. Satu entri juga mencakup sub-proses aplikasi tersebut. |
| `verbose_logs` | bool | Detail logcat tambahan untuk debugging. Default `false`. |

## Object profil `COPG-VD`

Setiap entri adalah field perangkat yang disajikan ke proses yang ditargetkan. Yang umum:

| Grup | Field |
|---|---|
| Identitas | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Versi (khusus) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Field Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) bukan key
tersendiri: field itu selalu mencerminkan field biasa, sehingga keduanya tidak pernah berbeda. `TYPE` dan
`TAGS` selalu disajikan sebagai `user` dan `release-keys`.

> **Grup version bersifat khusus.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` dan `CODENAME`
> menggambarkan ROM Anda, bukan perangkat yang di-spoof. Mereka tidak ada dalam profil yang dikirimkan
> dan hanya diterapkan ketika `COPG-VD-Settings.spoof_version` mengizinkannya. Angka SDK tidak pernah
> melebihi milik ROM, karena hal itu membuat ponsel softloop. Lihat
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### State field

| State | Cara | Hasil |
|---|---|---|
| Atur | `"KEY": "value"` | Menulis nilai. |
| Kosong | `"KEY": ""` | Menulis nilai kosong. |
| Hapus | nama di `"COPG-VD-Delete": [ ... ]` | Menghapus field. |
| Lewati | biarkan key dihilangkan | Mempertahankan nilai ROM sendiri. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` atau `L3`) adalah tingkat Widevine yang dilaporkan ketika
`motor_drm` aktif.

## `COPG-VD-Settings`

Pengaturan yang ikut bersama profil, sehingga backup membawa pilihan Anda.

| Key | Tipe / nilai | Arti |
|---|---|---|
| `resetprop` | bool | Apakah mesin resetprop seluruh perangkat berjalan. |
| `autoupdate` | bool | Apakah `fingerprint-update.sh` berjalan sekali per boot. Default aktif. |
| `lang` | kode bahasa | Bahasa yang terakhir dipilih di WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Bagaimana grup version Android diterapkan. `never` adalah default. `rom` menerapkan versi yang sama atau lebih lama, keempat field bersama-sama atau tidak satu pun. `force` menerapkan versi dan codename seperti yang tertulis, dan juga memerlukan konfirmasi yang diberikan di WebUI ponsel tersebut. SDK tidak pernah melebihi milik ROM. |

## `global_fields`

Field Build dalam daftar ini diterapkan di seluruh perangkat bahkan dalam mode scoped, untuk
menjaga sebuah nilai tetap konsisten di mana-mana. Gunakan hanya untuk field yang aman secara
koherensi: security patch adalah yang biasa. **Jangan pernah** menaruh identity atau grup
version Android di sini.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Pembaru modul

Pembaru modul itu sendiri menyimpan pengaturannya di `/data/adb/COPG-VD/vdlu/config`, satu
`key=value` per baris. Tab **Pembaruan** menuliskannya untuk Anda.

| Key | Default | Arti |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Dari mana feed pembaruan yang ditandatangani dibaca. |
| `channel` | `stable` | Jalur rilis mana yang diikuti. |
| `auto_on_reboot` | `1` | Mencari versi baru di setiap boot. Pembaruan yang sudah berjalan tetap diselesaikan. |
| `auto_on_webui_open` | `1` | Mencari versi baru ketika WebUI dibuka. |
| `net_policy` | `any` | Jaringan mana yang boleh dipakai pemeriksaan otomatis. |
| `boot_retry_minutes` | `1440` | Berapa lama sebuah boot terus mencoba selama jaringan belum tersedia. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Cara feed diverifikasi. Biarkan apa adanya: tanpa kunci yang benar, setiap pembaruan ditolak. |

`source`, `channel`, `key_id`, atau `boot_retry_minutes` yang hilang dikembalikan saat boot. Dua sakelar
`auto_*` adalah pilihan Anda dan tidak pernah dipulihkan.

## Contoh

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

> _Dokumentasi ini dibuat dengan Claude (Anthropic) dan dikelola oleh VD171. Koreksi dan perbaikan dipersilakan, lihat [CONTRIBUTING.md](CONTRIBUTING.md)._
