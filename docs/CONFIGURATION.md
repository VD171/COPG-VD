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

> **Languages:** English · [العربية](ar/CONFIGURATION.md) · [Čeština](cs/CONFIGURATION.md) · [Deutsch](de/CONFIGURATION.md) · [Español](es/CONFIGURATION.md) · [فارسی](fa/CONFIGURATION.md) · [Français](fr/CONFIGURATION.md) · [हिन्दी](hi/CONFIGURATION.md) · [Bahasa Indonesia](id/CONFIGURATION.md) · [Italiano](it/CONFIGURATION.md) · [日本語](ja/CONFIGURATION.md) · [한국어](ko/CONFIGURATION.md) · [Nederlands](nl/CONFIGURATION.md) · [Polski](pl/CONFIGURATION.md) · [Português](pt/CONFIGURATION.md) · [Русский](ru/CONFIGURATION.md) · [Svenska](sv/CONFIGURATION.md) · [ไทย](th/CONFIGURATION.md) · [Türkçe](tr/CONFIGURATION.md) · [Українська](uk/CONFIGURATION.md) · [Tiếng Việt](vi/CONFIGURATION.md) · [中文](zh/CONFIGURATION.md)

---

# Configuration reference

The whole module is driven by one file: `/data/adb/COPG-VD/COPG-VD.json`. The WebUI writes it for
you, but you can edit it by hand. A shipped example lives at `module/COPG-VD.json.example`.
This is the single source of truth. The copy under the module directory is only a record of what the
last boot applied. A config left over from an older version at `/data/adb/COPG-VD.json` is moved into
this directory automatically. The module's own log and state (`update.log`, `update.state`,
`version.state`) and the folder of the module updater (`vdlu/`) live here too.

Rules:

- **Strings use double quotes only**, as in JSON.
- **Every field is optional.** A field that is not provided is skipped and the ROM's own
  value is kept.
- Run **Analyze** after editing by hand: a file that does not parse makes the module spoof
  **nothing**, and only logcat says so.

## Top-level keys

| Key | Type | Meaning |
|---|---|---|
| `scope_mode` | string | `playstore` (default), `global`, `whitelist` or `blacklist`. See [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Packages that get the spoof when `scope_mode` is `whitelist`. |
| `scope_blacklist` | array | Packages excluded when `scope_mode` is `blacklist`. |
| `scope_playstore_targets` | array | Processes that get the spoof when `scope_mode` is `playstore`. Empty or absent means Google Play services, its unstable process and the Play Store. |
| `COPG-VD` | object | The profile: the Build fields to present (see below). |
| `COPG-VD-Delete` | array | Field names to remove instead of set (Build field becomes null, a property is removed with `resetprop --delete`). |
| `COPG-VD-Settings` | object | Module settings that travel with the profile (see below). |
| `motor_jni` | bool | Build-fields engine (rewrites `android.os.Build.*`). Default `true`. |
| `motor_prop_hook` | bool | Per-process property engine (clean-room property remap). It only runs when `prop_method` is `mmap`. |
| `prop_method` | string | `off` (default) or `mmap`. With `off` the property engine does nothing. |
| `resetprop` | object | The device-wide property groups: `{ "enabled": true, "grupos": { "identity": true } }`. The groups are `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` and `cleanup`. A group left out is on. |
| `motor_drm` | bool | DRM / Widevine engine. Default `false`. |
| `drm_targets` | array | Apps that get the DRM spoof regardless of `scope_mode`. Empty = follow the scope. |
| `global_fields` | array | Build fields applied device-wide even in a scoped mode, for coherence-safe fields only. |
| `process_overrides` | object | Per-process field overrides: `{ "process.name": { "FIELD": "value" } }`. An entry also covers the sub-processes of that app. |
| `verbose_logs` | bool | Extra logcat detail for debugging. Default `false`. |

## The `COPG-VD` profile object

Each entry is a device field presented to the targeted processes. The common ones:

| Group | Fields |
|---|---|
| Identity | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (special) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

The `*_FOR_ATTESTATION` Build fields (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) are not keys of
their own: they always mirror the plain field, so the two never disagree. `TYPE` and `TAGS` are
always presented as `user` and `release-keys`.

> **The version group is special.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` and `CODENAME`
> describe your ROM, not the spoofed device. They are not in the shipped profile and only apply when
> `COPG-VD-Settings.spoof_version` allows it. The SDK number never goes above the ROM's, because that
> softloops the phone. See [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Field states

| State | How | Result |
|---|---|---|
| Set | `"KEY": "value"` | Writes the value. |
| Empty | `"KEY": ""` | Writes an empty value. |
| Delete | name in `"COPG-VD-Delete": [ ... ]` | Removes the field. |
| Skip | leave the key out | Keeps the ROM's own value. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` or `L3`) is the Widevine level reported when `motor_drm` is on.

## `COPG-VD-Settings`

Settings that travel with the profile, so a backup carries your choices.

| Key | Type / values | Meaning |
|---|---|---|
| `resetprop` | bool | Whether the device-wide resetprop engine runs. |
| `autoupdate` | bool | Whether `fingerprint-update.sh` runs once per boot. Default on. |
| `lang` | language code | The language last chosen in the WebUI. |
| `spoof_version` | `never` / `rom` / `force` | How the Android version group applies. `never` is the default. `rom` applies a version that is the same or older, all four fields together or none. `force` applies the version and codename as written, and also needs the confirmation given in the WebUI of that phone. The SDK never goes above the ROM's. |

## `global_fields`

Build fields in this list are applied device-wide even in a scoped mode, to keep a value
consistent everywhere. Use it only for coherence-safe fields: the security patch is the
usual one. **Never** put identity or the Android version group here.

```json
"global_fields": ["SECURITY_PATCH"]
```

## The module updater

The updater of the module itself keeps its own settings in `/data/adb/COPG-VD/vdlu/config`, one
`key=value` per line. The **Updates** tab writes it for you.

| Key | Default | Meaning |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Where the signed update feed is read from. |
| `channel` | `stable` | Which line of releases to follow. |
| `auto_on_reboot` | `1` | Look for a new version at every boot. An update already under way is finished either way. |
| `auto_on_webui_open` | `1` | Look for a new version when the WebUI opens. |
| `net_policy` | `any` | Which networks an automatic check may use. |
| `boot_retry_minutes` | `1440` | How long a boot keeps trying while there is no network yet. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | How the feed is verified. Leave them as they are: without the right key every update is refused. |

A missing `source`, `channel`, `key_id` or `boot_retry_minutes` is put back at boot. The two `auto_*`
switches are your choice and are never restored.

## Example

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

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](../CONTRIBUTING.md)._
