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
  <b>A device spoofer: it rewrites the device fingerprint and build so apps see the device you choose instead of the real one.</b><br>
  It runs on Zygisk (KernelSU, APatch or Magisk) and, by default, scopes the spoof to the Google Play stack: a lighter, more robust alternative to PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/USER-GUIDE">User Guide</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/CONFIGURATION">Configuration reference</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/ARCHITECTURE">Architecture</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/FILE-STRUCTURE">File structure</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/AI-AGENTS">AI agents</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** English · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/en/device.png" width="24%" alt="Device"> <img src="docs/screenshots/en/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/en/system.png" width="24%" alt="System"> <img src="docs/screenshots/en/tools.png" width="24%" alt="Tools">
</p>

---

## Why

Apps increasingly refuse to run, or quietly downgrade, when the device they see is not a clean, certified phone: certification checks, DRM levels and app-specific device checks all read the build fingerprint and the system properties. COPG-VD rewrites that identity so apps see a coherent Pixel (or any device you configure) instead of your real one. With a working fingerprint you usually do not need PlayIntegrityFix or GooglePhotosUnlimited: it is a lighter, more robust alternative, and by default it scopes the spoof to the Google Play stack so the rest of your system is left alone.

## Features

- **Scope control:** deliver the spoofed identity to the Google Play stack only (the default), the whole device, a whitelist, or everything except a blacklist. In a scoped mode Zygisk delivers the identity per process, so it never leaks through the global properties.
- **Independent engines:** Build fields (a JNI rewrite of `android.os.Build.*`), a clean-room per-process property hook (no function hook), grouped `resetprop`, and an optional DRM / Widevine level (L1 or L3) with its own target list. Each can be turned off.
- **Per-field control:** every Build field can be set, emptied, deleted or skipped, with a `global_fields` list for values that must stay consistent device-wide.
- **Always-fresh fingerprint:** a Pixel profile ships in the box and refreshes itself once per boot from the newest Google factory image, you can also fetch another Pixel profile from the WebUI. It never downgrades and refuses a profile for a different device.
- **Safe Android-version policy:** the SDK is never raised above your real framework (raising it only softloops the phone), under every policy.
- **Analyze:** audits the config against your ROM and props and flags anything incoherent before it reaches apps.
- **WebUI:** six tabs to drive everything, they run locally, and only the update features reach the internet when you use them. The config file carries all settings so they survive a module update.
- **Incremental self-update (VDLU)** and a **four-ABI** native library (arm64-v8a, armeabi-v7a, x86, x86_64).

## AI agents

COPG-VD is scriptable headlessly: the whole module is driven by one JSON file (`/data/adb/COPG-VD/COPG-VD.json`) and a single shell entry point, `fingerprint-update.sh`, with stable verbs (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` and more). An agent running as root can read and write the config and drive every action the WebUI can, without scraping the WebUI. See [docs/AI-AGENTS.md](docs/AI-AGENTS.md). Patches from AI are held to the same review bar as any other.

## Install

Flash the zip in KernelSU, APatch or Magisk and reboot. The shipped Pixel profile is spoofed to the targeted apps immediately. The installer runs a `.sha256` integrity gate and aborts on a corrupted or truncated zip (and skips safely where no checksum tool is present). Requires Zygisk, through KernelSU, APatch or Magisk, and root.

## Security

The spoof is user-side only: COPG-VD never raises the SDK above your real framework, keeps the manufacturer coherent with the rest of the profile, and reads the real version from `/system/build.prop`, never from the properties it falsifies. The self-updater requires a valid ed25519 signature and refuses downgrades, beyond those opt-in update fetches, the WebUI makes no network request. Report issues per [SECURITY.md](SECURITY.md).

## Build

Always release, never debug. The native library and the scope helper are built in CI for all four ABIs, the release workflow assembles the flashable zip, writes the per-file `.sha256` companions, regenerates the signed VDLU baseline and publishes as `github-actions[bot]`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## How to use?
Install the module, reboot, and the shipped profile (a Pixel) is spoofed to the targeted apps. With a working fingerprint you do not need PlayIntegrityFix or GooglePhotosUnlimited.  
Everything is configured in `/data/adb/COPG-VD/COPG-VD.json`, or from the WebUI. All fields are OPTIONAL: a field that is not provided is skipped.  

### Scope: who sees the spoof
`scope_mode` decides which processes get the spoofed identity. In a scoped mode the identity is delivered per process by Zygisk and is not leaked to the rest of the system through the global properties.  
* **Google Play** (`playstore`, the default): only the Play stack (Google Play services, its unstable process and the Play Store).  
* **Global**: the whole device, every process sees it.  
* **Whitelist**: only the apps in `scope_whitelist`.  
* **Blacklist**: every app except the ones in `scope_blacklist`.  

### Engines: how the spoof is delivered
Each one is independent and can be turned off:  
* **Build fields (JNI)**: rewrites `android.os.Build.*` in the targeted processes.  
* **Property hook**: presents the spoofed system properties to the targeted processes (a clean-room per-process remap of the property area, no function hook).  
* **resetprop**: rewrites the system properties, managed by group: identity, version, boot state, SELinux, adb/usb, anti-emulator and a cleanup pass. In a scoped mode the identity and version groups stay out of the device-wide resetprop (Zygisk delivers them per process), the boot/lock/SELinux groups stay global.  
* **DRM / Widevine** (off by default): reports a chosen Widevine security level, L1 or L3, to the apps that read it. By default it follows the scope above, set `drm_targets` (a list of apps) to apply the DRM spoof **only** to those apps, independently of `scope_mode`: the module stays loaded in a listed app just for the DRM hook, even when that app is outside the main scope. Empty or absent means follow the scope. (Requires a scoped mode, not Global.)  

### Fields: set, empty, delete or skip
Inside the `COPG-VD` object each Build field has four states:  
* **Set**: `"KEY": "value"` writes the value.  
* **Empty**: `"KEY": ""` writes an empty value.  
* **Delete**: list the key in a top-level `"COPG-VD-Delete": [ ... ]` to remove it (a Build field becomes null, a property is removed with `resetprop --delete`).  
* **Skip**: leave the key out entirely, the ROM's own value is kept.  

A `"global_fields": [ ... ]` list applies the named Build fields device-wide even in a scoped mode, to keep a value consistent everywhere: for coherence-safe fields only (the security patch, for example), never identity and never the Android version group.  

### Example JSON config file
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
Be sure to use strings on double-quotes only.  
The block above and `module/COPG-VD.json.example` are refreshed with each release, straight from the newest Google factory image.  

### Keeping the fingerprint fresh
`fingerprint-update.sh` pulls that file and updates your config, from the WebUI (**Check Update** / **Update Now**) or by itself **once per boot** (**Auto-update JSON on boot**, on by default).  
* `/data/adb/COPG-VD/COPG-VD.json` is updated in place, and the previous content is kept next to it as `COPG-VD.json.bak`.  
* Only the build fields are rewritten (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user). Everything else you customized is preserved: extra keys, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, other objects, key order and formatting.  
* It never goes backwards: an upstream build older than the one installed is refused. This is
  routine (the repo can sit behind a config you updated by hand). Downloads use `curl` when the
  device has one, otherwise the root manager's busybox `wget`, which cannot validate TLS
  certificates: that is why everything fetched carries a signature that is checked first, and
  every value is validated before use.  
* If your profile is **another Pixel**, it is updated within its own channel, found by its exact build. If the device or the build is not in the list (different `BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT`), nothing is applied: a Pixel fingerprint on another profile is worse than an old fingerprint.  
* At boot it runs in the background and keeps retrying for ~10 minutes, because wifi is usually not up yet when the boot finishes. It never delays the boot.  
* `resetprop` is re-applied right after an update, but `android.os.Build` is written by the zygisk module when zygote starts: **reboot** for the new values to reach apps.  
* Log at `/data/adb/COPG-VD/update.log`.  

### Android version
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` and `CODENAME` describe **your ROM**, not the device being spoofed, so by default they are not changed. If you want apps to see another version, you decide with **Spoof Android version** in the Device tab, which shows what each choice would do before you reboot.  
* They are not in the shipped config and the updater never writes them.  
* The choices:  
  * **Never** (default): the ROM's own version is used.  
  * **Up to this ROM**: the version in the profile, when it is the same or older. Version, SDK and codename are applied together or not at all: one of them is enough and the rest is filled in, and values that do not belong together are refused.  
  * **Force**: the version and codename exactly as the profile has them, even newer than your ROM. Apps can notice values that disagree, and Google's apps may crash. It stays on until you change it.  
* **The SDK number never goes above the real one**, whatever the choice: apps would call APIs that do not exist, Google's apps crash, and the phone restarts in circles (a **softloop**).  
* **It undoes itself.** If the phone softloops or does not finish starting with a changed version, the module goes back to **Never** and the WebUI says so. Tap **Try Again** to retry.  
* The real version is read from `/system/build.prop`, never from `getprop`: that is the very thing this module falsifies.  

### Analyze
**Analyze** in the WebUI (or `fingerprint-update.sh analyze`) audits the config as it stands: version against the ROM, whether the file still parses at all (a broken one makes the module spoof **nothing**, and only logcat says so), whether the fingerprint agrees with the fields around it, keys the module does not read, dates, and whether the props already carry what the config asks for.  

### WebUI
The WebUI is optional (everything can be edited in the JSON config directly) but it is the easy way to drive the module. It has six tabs: **About**, **Device** (every field, set per state, grouped by category), **Spoofing** (scope and engines), **System** (the resetprop groups), **Tools** (Analyze, Check Update, Update Now, Fetch Pixel profile, Backup/Restore, the boot auto-update, the live log and Diagnostics) and **Updates** (updates to the module itself). Everything it needs ships inside the module, only its update features reach the internet when you use them.  
If you are a Magisk user, use KsuWebUI by KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). You can also use WebUI-X Portable by MMRL (https://github.com/MMRLApp/WebUI-X-Portable/releases) or STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Settings in the config
`COPG-VD.json` carries its settings next to the profile, so your choices travel with a backup and can be edited by hand: `scope_mode`, the engine switches, the resetprop groups, `global_fields`, and a `COPG-VD-Settings` object (`resetprop`, `autoupdate`, `spoof_version`). Everything lives in this one file: the boot scripts and the WebUI read the settings straight from it, so your choices survive a module update. `"spoof_version": "force"` also needs the confirmation given in the WebUI of that phone, so restoring an old backup cannot turn it on behind your back.  

## Incremental updates (VDLU)

COPG-VD ships the **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** engine (vendored in `module/vdlu/`): the module updates itself by fetching only
the files that changed (content-addressed blobs + a signed `manifest.json`), instead of re-downloading the
whole `.zip`. **Hardened** profile: the ed25519 signature is mandatory and downgrades are blocked, the full
`.zip` stays valid as a fallback.

- **`vdlu/`** (shipped in the zip): `update.sh` (engine) + `vdlu-verify` + `config.default` + `keyring/` (public key).
- **State** in `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), outside the module, survives a reflash.
- **Boot trigger:** `post-fs-data.sh`, pre-zygote, COPG-VD has `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), so the new `.so` is staged and swapped before zygote maps it.
- **WebUI:** an **Updates** panel (`webroot/vdlu.js`) with a progress toast and cancel.
- **Release:** see `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, archive the manifest, `vdlu-gc` prunes orphan blobs, batched Pages push).

<!-- vd-docs -->
## Documentation

- **[Wiki](https://github.com/VD171/COPG-VD/wiki)**: the full documentation, browsable online.
- **[User Guide](https://github.com/VD171/COPG-VD/wiki/USER-GUIDE)**: install it, the WebUI, and day-to-day use.
- **[Configuration reference](https://github.com/VD171/COPG-VD/wiki/CONFIGURATION)**: every setting in the config file and what it does.
- **[Architecture](https://github.com/VD171/COPG-VD/wiki/ARCHITECTURE)** and **[File structure](https://github.com/VD171/COPG-VD/wiki/FILE-STRUCTURE)**: how the spoofing works and where everything lives.
- **[AI agents](https://github.com/VD171/COPG-VD/wiki/AI-AGENTS)**: drive the config and the updater headlessly.

<!-- /vd-docs -->

## See also

- **[VDBackup](https://github.com/VD171/VD-Backup)**: full app and data backup and restore as root, driven entirely from a WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: a standalone rooted SSH daemon (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: your Google services (RCS, Wallet, Play Integrity attestations), read on your device via root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: a frictionless root sideload installer for single, batch and split APKs, with a Play Protect verifier toggle and install-source spoofing.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: a device method debugger that reads each item through every method that can read it and compares them side by side.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: a flashless, incremental self-update engine embedded into KernelSU, APatch and Magisk modules.
- **[VDModules](https://github.com/VD171/VD-Modules)**: the home and catalog of VD171's Android ecosystem.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: a dataset of Pixel `build.prop` fingerprints (fork of [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: use Telegram as an object store from a tiny Go CLI.

## Contacts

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

## License

**AGPL-3.0-or-later**: see [LICENSE](LICENSE). COPG-VD is a fork by VD171 of the original COPG by AlirezaParsi (Apache-2.0), relicensed under the GNU AGPL-3.0-or-later. NETWORK COPYLEFT: run a modified version, even as a service, and you must offer its source. Third-party components are credited in [NOTICE](NOTICE.md).

## Trademarks

COPG-VD is an independent, unofficial project. It is not affiliated with, endorsed by, or sponsored by Google LLC. "Google", "Google Play", "Pixel", "Android" and related names and logos are trademarks of Google LLC. COPG-VD runs entirely on your device.

## Tags

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Join the channel for updates:** @Priv8_VD https://t.me/Priv8_VD
