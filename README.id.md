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

# COPG-VD

<p align="center">
  <img src="images/logo-wordmark.png" alt="COPG-VD" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/COPG-VD?label=release&color=2ee89d" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/COPG-VD/releases"><img src="https://img.shields.io/github/downloads/VD171/COPG-VD/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/COPG-VD/stargazers"><img src="https://img.shields.io/github/stars/VD171/COPG-VD?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>COPG-VD adalah pemalsu (spoofer) perangkat: ia menulis ulang fingerprint dan build perangkat sehingga aplikasi melihat perangkat yang Anda pilih alih-alih perangkat yang sebenarnya.</b><br>
  Ia berjalan di Zygisk (KernelSU, APatch, atau Magisk) dan, secara default, membatasi cakupan spoofing ke tumpukan Google Play: sehingga menjadi alternatif yang lebih ringan dan lebih tangguh dibandingkan PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/id-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/id-USER-GUIDE">Panduan Pengguna</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/id-CONFIGURATION">Referensi konfigurasi</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/id-ARCHITECTURE">Arsitektur</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/id-FILE-STRUCTURE">Struktur file</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/id-AI-AGENTS">Agen AI</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · Bahasa Indonesia · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/id/device.png" width="24%" alt="Device"> <img src="docs/screenshots/id/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/id/system.png" width="24%" alt="System"> <img src="docs/screenshots/id/tools.png" width="24%" alt="Tools">
</p>

---

## Mengapa

Semakin banyak aplikasi menolak berjalan, atau diam-diam menurunkan kualitas, ketika perangkat yang mereka lihat bukan ponsel yang bersih dan bersertifikat: pemeriksaan sertifikasi, tingkat DRM, dan pemeriksaan perangkat khusus aplikasi semuanya membaca build fingerprint dan properti sistem. COPG-VD menulis ulang identitas itu sehingga aplikasi melihat Pixel yang koheren (atau perangkat apa pun yang Anda konfigurasikan) alih-alih perangkat asli Anda. Dengan fingerprint yang berfungsi, Anda biasanya tidak memerlukan PlayIntegrityFix atau GooglePhotosUnlimited: ini alternatif yang lebih ringan dan lebih tangguh, dan secara bawaan membatasi cakupan spoofing ke stack Google Play sehingga sisa sistem Anda dibiarkan apa adanya.

## Fitur

- **Kontrol cakupan:** kirimkan identitas palsu hanya ke stack Google Play (bawaan), ke seluruh perangkat, ke whitelist, atau ke semua kecuali blacklist. Dalam mode bercakupan, Zygisk mengirimkan identitas per proses, jadi tidak pernah bocor melalui properti global.
- **Mesin independen:** field Build (penulisan ulang JNI dari `android.os.Build.*`), property hook clean-room per proses (tanpa function hook), `resetprop` berkelompok, dan tingkat DRM / Widevine opsional (L1 atau L3) dengan daftar targetnya sendiri. Masing-masing dapat dimatikan.
- **Kontrol per field:** setiap field Build dapat diatur, dikosongkan, dihapus, atau dilewati, dengan daftar `global_fields` untuk nilai yang harus tetap konsisten di seluruh perangkat.
- **Fingerprint selalu segar:** profil Pixel disertakan dalam paket dan menyegarkan dirinya sendiri sekali per boot dari citra pabrik Google terbaru, Anda juga dapat mengambil profil Pixel lain dari WebUI. Ia tidak pernah menurunkan versi dan menolak profil untuk perangkat yang berbeda.
- **Kebijakan versi Android yang aman:** SDK tidak pernah dinaikkan di atas framework asli Anda (menaikkannya hanya membuat ponsel softloop), di bawah setiap kebijakan.
- **Analisis:** mengaudit config terhadap ROM dan props Anda serta menandai apa pun yang tidak koheren sebelum mencapai aplikasi.
- **WebUI:** enam tab untuk mengendalikan semuanya, semuanya berjalan secara lokal, dan hanya fitur pembaruan yang mengakses internet saat Anda menggunakannya. File konfigurasi membawa semua pengaturan sehingga bertahan melewati pembaruan modul.
- **Pembaruan mandiri inkremental (VDLU)** dan pustaka native **empat ABI** (arm64-v8a, armeabi-v7a, x86, x86_64).

## Agen AI

COPG-VD dapat diskrip tanpa antarmuka: seluruh modul dikendalikan oleh satu file JSON (`/data/adb/COPG-VD/COPG-VD.json`) dan satu titik masuk shell tunggal, `fingerprint-update.sh`, dengan verb yang stabil (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` dan lainnya). Agen yang berjalan sebagai root dapat membaca dan menulis config serta mengendalikan setiap aksi yang dapat dilakukan WebUI, tanpa scraping WebUI. Lihat [docs/AI-AGENTS.md](docs/id/AI-AGENTS.md). Patch dari AI ditahan pada standar tinjauan yang sama dengan yang lain.

## Instalasi

Flash zip di KernelSU, APatch, atau Magisk lalu reboot. Profil Pixel yang disertakan langsung dipalsukan ke aplikasi yang ditargetkan. Installer menjalankan gerbang integritas `.sha256` dan membatalkan pada zip yang rusak atau terpotong (dan melewati dengan aman di mana tidak ada alat checksum). Membutuhkan Zygisk, melalui KernelSU, APatch, atau Magisk, dan root.

## Keamanan

Spoofing hanya di sisi pengguna: COPG-VD tidak pernah menaikkan SDK di atas framework asli Anda, menjaga pabrikan tetap koheren dengan sisa profil, dan membaca versi asli dari `/system/build.prop`, tidak pernah dari properti yang dipalsukannya. Pembaru mandiri memerlukan tanda tangan ed25519 yang valid dan menolak downgrade, selain pengambilan pembaruan opsional itu, WebUI tidak membuat permintaan jaringan. Laporkan masalah sesuai [SECURITY.md](docs/id/SECURITY.md).

## Build

Selalu release, tidak pernah debug. Pustaka native dan helper cakupan dibangun di CI untuk keempat ABI, alur kerja release merakit zip yang dapat di-flash, menulis pendamping `.sha256` per file, meregenerasi baseline VDLU yang ditandatangani, dan menerbitkan sebagai `github-actions[bot]`. Lihat [CONTRIBUTING.md](docs/id/CONTRIBUTING.md).

## Cara menggunakannya?
Pasang modul, reboot, dan profil yang disertakan (sebuah Pixel) di-spoof ke aplikasi yang ditargetkan. Dengan fingerprint yang berfungsi, Anda tidak memerlukan PlayIntegrityFix atau GooglePhotosUnlimited.  
Semuanya dikonfigurasi di `/data/adb/COPG-VD/COPG-VD.json`, atau dari WebUI. Semua field bersifat OPSIONAL: field yang tidak disediakan akan dilewati.  

### Cakupan: siapa yang melihat spoofing
`scope_mode` menentukan proses mana yang mendapatkan identitas yang di-spoof. Dalam mode bercakupan terbatas, identitas dikirimkan per proses oleh Zygisk dan tidak bocor ke seluruh sistem lainnya melalui properti global.  
* **Google Play** (`playstore`, default): hanya tumpukan Play (Google Play services, proses unstable-nya, dan Play Store).  
* **Global**: seluruh perangkat, setiap proses melihatnya.  
* **Daftar putih**: hanya aplikasi dalam `scope_whitelist`.  
* **Daftar hitam**: setiap aplikasi kecuali yang ada dalam `scope_blacklist`.  

### Mesin: bagaimana spoofing dikirimkan
Masing-masing bersifat independen dan dapat dimatikan:  
* **Field Build (JNI)**: menulis ulang `android.os.Build.*` di proses yang ditargetkan.  
* **Hook properti**: menyajikan properti sistem yang di-spoof ke proses yang ditargetkan (pemetaan ulang area properti per proses secara clean-room, tanpa hook fungsi).  
* **resetprop**: menulis ulang properti sistem, dikelola per grup: identitas, versi, keadaan boot, SELinux, adb/usb, anti-emulator, dan sebuah lintasan pembersihan. Dalam mode bercakupan terbatas, grup identitas dan versi tetap di luar resetprop yang berlaku untuk seluruh perangkat (Zygisk mengirimkannya per proses), grup boot/lock/SELinux tetap global.  
* **DRM / Widevine** (nonaktif secara default): melaporkan tingkat keamanan Widevine yang dipilih, L1 atau L3, ke aplikasi yang membacanya. Secara default ia mengikuti cakupan di atas, atur `drm_targets` (daftar aplikasi) untuk menerapkan spoof DRM **hanya** ke aplikasi tersebut, terlepas dari `scope_mode`: modul tetap dimuat dalam aplikasi yang terdaftar hanya untuk hook DRM, bahkan ketika aplikasi itu berada di luar cakupan utama. Kosong atau tidak ada berarti mengikuti cakupan. (Membutuhkan mode bercakupan terbatas, bukan Global.)  

### Field: atur, kosongkan, hapus, atau lewati
Di dalam objek `COPG-VD`, setiap field Build memiliki empat keadaan:  
* **Atur**: `"KEY": "value"` menulis nilainya.  
* **Kosong**: `"KEY": ""` menulis nilai kosong.  
* **Hapus**: cantumkan kunci di dalam `"COPG-VD-Delete": [ ... ]` tingkat atas untuk menghapusnya (field Build menjadi null, properti dihapus dengan `resetprop --delete`).  
* **Lewati**: biarkan kunci itu sepenuhnya tidak dicantumkan, nilai milik ROM sendiri yang dipertahankan.  

Daftar `"global_fields": [ ... ]` menerapkan field Build yang disebutkan ke seluruh perangkat bahkan dalam mode bercakupan terbatas, untuk menjaga sebuah nilai tetap konsisten di mana saja: hanya untuk field yang aman terhadap koherensi (security patch, misalnya), tidak pernah identitas dan tidak pernah grup versi Android.  

### Contoh file konfigurasi JSON
`/data/adb/COPG-VD/COPG-VD.json`
```json
{
  "Instructions": "All fields are OPTIONAL and skipped if not provided. Use strings in double quotes only.",
  "Strings extracted from": "https://dl.google.com/developers/android/CANARY/images/factory/tegu_beta-zp11.261120.006-factory-fecd7c6d.zip",
  "scope_mode": "playstore",
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "BOOTLOADER": "unknown",
    "BOARD": "tegu",
    "HARDWARE": "tegu",
    "DISPLAY": "ZP11.261120.006",
    "ID": "ZP11.261120.006",
    "HOST": "c0cd3b326a6e",
    "INCREMENTAL": "17159518",
    "TIMESTAMP": "1796765702",
    "PREVIEW_SDK": "20261209",
    "USER": "android-build",
    "SDK_FINGERPRINT": "1f10a21c9358f4c23597cb994cf38e91",
    "UUID": "IHlS4O_rTD7P4bghTnYk2tP3g5UhG0hIbcn711vmdMg",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  }
}
```
Pastikan untuk menggunakan string hanya dalam tanda kutip ganda.  
Blok di atas dan `module/COPG-VD.json.example` diperbarui pada setiap rilis, langsung dari factory image Google terbaru.  

### Menjaga fingerprint tetap baru
`fingerprint-update.sh` menarik file tersebut dan memperbarui konfigurasi Anda, dari WebUI (**Periksa Pembaruan** / **Perbarui Sekarang**) atau dengan sendirinya **sekali per boot** (**Perbarui JSON otomatis saat boot**, aktif secara default).  
* `/data/adb/COPG-VD/COPG-VD.json` diperbarui di tempat, dan konten sebelumnya disimpan di sampingnya sebagai `COPG-VD.json.bak`.  
* Hanya field build yang ditulis ulang (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user). Semua yang lain yang Anda sesuaikan tetap dipertahankan: kunci tambahan, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, objek lain, urutan kunci, dan pemformatan.  
* Ini tidak pernah mundur: build hulu yang lebih lama daripada yang terpasang akan ditolak. Ini hal biasa (repo bisa tertinggal di belakang konfigurasi yang Anda perbarui secara manual). Unduhan memakai `curl` bila perangkat memilikinya, jika tidak memakai `wget` busybox milik root manager, yang tidak dapat memvalidasi sertifikat TLS: itulah sebabnya semua yang diunduh membawa tanda tangan yang diperiksa lebih dulu, dan setiap nilai divalidasi sebelum digunakan.  
* Jika profil Anda adalah **Pixel lain**, profil itu diperbarui di dalam kanalnya sendiri, yang ditemukan lewat build persisnya. Jika perangkat atau build-nya tidak ada dalam daftar (`BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT` yang berbeda), tidak ada yang diterapkan: fingerprint Pixel pada profil lain lebih buruk daripada fingerprint yang lama.  
* Saat boot, ia berjalan di latar belakang dan terus mencoba lagi selama sekitar 10 menit, karena wifi biasanya belum aktif ketika boot selesai. Ia tidak pernah menunda boot.  
* `resetprop` diterapkan kembali segera setelah pembaruan, tetapi `android.os.Build` ditulis oleh modul zygisk saat zygote dimulai: **reboot** agar nilai-nilai baru sampai ke aplikasi.  
* Log di `/data/adb/COPG-VD/update.log`.  

### Versi Android
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, dan `CODENAME` menggambarkan **ROM Anda**, bukan perangkat yang sedang di-spoof, jadi secara default tidak diubah. Jika Anda ingin aplikasi melihat versi lain, Anda yang menentukan melalui **Spoof versi Android** di tab **Perangkat**, yang menunjukkan apa yang akan dilakukan setiap pilihan sebelum Anda reboot.  
* Mereka tidak ada dalam konfigurasi yang dikirim dan pembaru tidak pernah menulisnya.  
* Pilihannya:  
  * **Tidak pernah** (default): versi milik ROM sendiri yang digunakan.  
  * **Hingga ROM ini**: versi di profil, jika sama atau lebih lama. Versi, SDK, dan codename diterapkan bersama-sama atau tidak sama sekali: satu saja sudah cukup dan sisanya dilengkapi, dan nilai yang tidak cocok satu sama lain ditolak.  
  * **Paksa**: versi dan codename persis seperti di profil, bahkan yang lebih baru dari ROM Anda. Aplikasi dapat menyadari nilai yang tidak selaras, dan aplikasi Google bisa crash. Pilihan ini tetap aktif sampai Anda mengubahnya.  
* **Angka SDK tidak pernah melebihi yang asli**, apa pun pilihannya: aplikasi akan memanggil API yang tidak ada, aplikasi Google crash, dan ponsel terus-menerus memulai ulang (sebuah **softloop**).  
* **Perubahan dibatalkan dengan sendirinya.** Jika ponsel mengalami softloop atau tidak selesai menyala dengan versi yang diubah, modul kembali ke **Tidak pernah** dan WebUI memberitahukannya. Ketuk **Coba Lagi** untuk mengulanginya.  
* Versi sebenarnya dibaca dari `/system/build.prop`, tidak pernah dari `getprop`: itulah justru hal yang dipalsukan oleh modul ini.  

### Analisis
**Analisis** di WebUI (atau `fingerprint-update.sh analyze`) mengaudit konfigurasi apa adanya: versi terhadap ROM, apakah file masih dapat diurai sama sekali (file yang rusak membuat modul tidak spoofing **apa pun**, dan hanya logcat yang mengatakannya), apakah fingerprint sesuai dengan field di sekitarnya, kunci-kunci yang tidak dibaca modul, tanggal, dan apakah props sudah membawa apa yang diminta konfigurasi.  

### WebUI
WebUI bersifat opsional (semuanya dapat diedit langsung di konfigurasi JSON) tetapi inilah cara mudah untuk mengendalikan modul. Ia memiliki enam tab: **Tentang**, **Perangkat** (setiap field, diatur per keadaan, dikelompokkan berdasarkan kategori), **Spoofing** (cakupan dan mesin), **Sistem** (grup-grup resetprop), **Alat** (Analisis, Periksa Pembaruan, Perbarui Sekarang, Ambil profil Pixel, Cadangkan/Pulihkan, auto-update saat boot, log langsung, dan Diagnostik), dan **Pembaruan** (pembaruan modul itu sendiri). Semua yang dibutuhkannya disertakan di dalam modul, hanya fitur pembaruannya yang mengakses internet saat Anda menggunakannya.  
Jika Anda pengguna Magisk, gunakan KsuWebUI oleh KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). Anda juga dapat menggunakan WebUI-X Portable oleh MMRL (https://github.com/MMRLApp/WebUI-X-Portable/releases) atau STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Pengaturan dalam konfigurasi
`COPG-VD.json` membawa pengaturannya di samping profil, sehingga pilihan Anda ikut bersama cadangan dan dapat diedit secara manual: `scope_mode`, sakelar-sakelar mesin, grup-grup resetprop, `global_fields`, dan sebuah objek `COPG-VD-Settings` (`resetprop`, `autoupdate`, `spoof_version`). Semuanya berada di satu file ini: skrip boot dan WebUI membaca pengaturan langsung darinya, sehingga pilihan Anda bertahan melewati pembaruan modul. `"spoof_version": "force"` juga memerlukan konfirmasi yang diberikan di WebUI ponsel tersebut, sehingga memulihkan cadangan lama tidak dapat mengaktifkannya tanpa sepengetahuan Anda.  

## Pembaruan inkremental (VDLU)

COPG-VD menyertakan mesin **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (di-vendor di `module/vdlu/`): modul memperbarui dirinya sendiri dengan hanya mengambil berkas yang berubah (blob beralamat konten + `manifest.json` yang ditandatangani), alih-alih mengunduh ulang seluruh `.zip`. Profil **Hardened**: tanda tangan ed25519 wajib dan downgrade diblokir, `.zip` lengkap tetap valid sebagai cadangan.

- **`vdlu/`** (disertakan dalam zip): `update.sh` (mesin) + `vdlu-verify` + `config.default` + `keyring/` (kunci publik).
- **Status** di `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), di luar modul, bertahan setelah flash ulang.
- **Pemicu boot:** `post-fs-data.sh`, sebelum zygote, COPG-VD memiliki `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), sehingga `.so` baru disiapkan dan ditukar sebelum zygote memetakannya.
- **WebUI:** panel **Pembaruan** (`webroot/vdlu.js`) dengan toast progres dan pembatalan.
- **Rilis:** lihat `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, arsipkan manifest, `vdlu-gc` memangkas blob yatim, push Pages secara batch).

<!-- vd-docs -->
## Dokumentasi

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/id-Home)**: dokumentasi lengkap, dapat dibaca online.
- **[Panduan Pengguna](https://github.com/VD171/COPG-VD/wiki/id-USER-GUIDE)**: cara memasang, WebUI, dan penggunaan sehari-hari.
- **[Referensi konfigurasi](https://github.com/VD171/COPG-VD/wiki/id-CONFIGURATION)**: setiap pengaturan di berkas konfigurasi dan fungsinya.
- **[Arsitektur](https://github.com/VD171/COPG-VD/wiki/id-ARCHITECTURE)** dan **[Struktur file](https://github.com/VD171/COPG-VD/wiki/id-FILE-STRUCTURE)**: cara kerja spoofing dan lokasi semua berkas.
- **[Agen AI](https://github.com/VD171/COPG-VD/wiki/id-AI-AGENTS)**: kendalikan config dan updater tanpa antarmuka.

<!-- /vd-docs -->

## Lihat juga

- **[VDBackup](https://github.com/VD171/VD-Backup)**: pencadangan dan pemulihan penuh aplikasi dan data sebagai root, dikendalikan sepenuhnya dari sebuah WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: sebuah daemon SSH ber-root mandiri (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: layanan Google Anda (RCS, Wallet, atestasi Play Integrity), dibaca di perangkat melalui root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: penginstal sideload root yang mulus untuk APK tunggal, massal, dan split, dengan sakelar verifier Play Protect dan pemalsuan sumber pemasangan.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: debugger metode perangkat yang membaca setiap item melalui semua metode yang bisa membacanya lalu membandingkannya secara berdampingan.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: mesin pembaruan mandiri inkremental tanpa flash yang disematkan ke dalam modul KernelSU, APatch, dan Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: rumah dan katalog ekosistem Android VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: kumpulan data sidik jari `build.prop` Pixel (fork dari [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: gunakan Telegram sebagai penyimpanan objek dari sebuah Go CLI mungil.

## Kontak

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/COPG-VD.4807698/
- **GitHub:** @VD171 https://github.com/VD171

## Lisensi

**AGPL-3.0-or-later**: lihat [LICENSE](LICENSE). COPG-VD adalah fork oleh VD171 dari COPG asli karya AlirezaParsi (Apache-2.0), dilisensikan ulang di bawah GNU AGPL-3.0-or-later. COPYLEFT JARINGAN: jika Anda menjalankan versi yang dimodifikasi, bahkan sebagai layanan, Anda harus menyediakan kode sumbernya. Komponen pihak ketiga dicantumkan dalam [NOTICE](NOTICE.md).

## Merek Dagang

COPG-VD adalah proyek independen dan tidak resmi. Proyek ini tidak berafiliasi dengan, didukung oleh, atau disponsori oleh Google LLC. "Google", "Google Play", "Pixel", "Android" serta nama dan logo terkait adalah merek dagang dari Google LLC. COPG-VD berjalan sepenuhnya di perangkat Anda.

## Tag

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Gabung ke channel untuk pembaruan:** @Priv8_VD https://t.me/Priv8_VD
