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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · Svenska · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Konfigurationsreferens

Hela modulen styrs av en enda fil: `/data/adb/COPG-VD/COPG-VD.json`. WebUI skriver den åt
dig, men du kan redigera den för hand. Ett levererat exempel finns i `module/COPG-VD.json.example`.
Detta är den enda sanningskällan. Kopian under modulkatalogen är bara en anteckning om vad den senaste starten tillämpade.
En konfiguration som blivit kvar från en äldre version i `/data/adb/COPG-VD.json` flyttas automatiskt till den här katalogen.
Modulens egen logg och tillstånd (`update.log`, `update.state`, `version.state`) och mappen för
moduluppdateraren (`vdlu/`) finns också här.

Regler:

- **Strängar använder endast dubbla citationstecken**, som i JSON.
- **Varje fält är valfritt.** Ett fält som inte anges hoppas över och ROM:ens eget
  värde behålls.
- Kör **Analysera** efter redigering för hand: en fil som inte parsas gör att modulen spoofar
  **ingenting**, och bara logcat säger det.

## Nycklar på toppnivå

| Nyckel | Typ | Betydelse |
|---|---|---|
| `scope_mode` | string | `playstore` (standard), `global`, `whitelist` eller `blacklist`. Se [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Paket som får spoofen när `scope_mode` är `whitelist`. |
| `scope_blacklist` | array | Paket som exkluderas när `scope_mode` är `blacklist`. |
| `scope_playstore_targets` | array | Processer som får spoofen när `scope_mode` är `playstore`. Tom eller frånvarande betyder Google Play-tjänster, dess unstable-process och Play Store. |
| `COPG-VD` | object | Profilen: Build-fälten som ska presenteras (se nedan). |
| `COPG-VD-Delete` | array | Fältnamn att ta bort istället för att sätta (Build-fält blir null, en property tas bort med `resetprop --delete`). |
| `COPG-VD-Settings` | object | Modulinställningar som följer med profilen (se nedan). |
| `motor_jni` | bool | Build-fältmotor (skriver om `android.os.Build.*`). Standard `true`. |
| `motor_prop_hook` | bool | Property-motor per process (clean-room property-ommappning). Den körs bara när `prop_method` är `mmap`. |
| `prop_method` | string | `off` (standard) eller `mmap`. Med `off` gör property-motorn ingenting. |
| `resetprop` | object | Property-grupperna över hela enheten: `{ "enabled": true, "grupos": { "identity": true } }`. Grupperna är `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` och `cleanup`. En grupp som utelämnas är på. |
| `motor_drm` | bool | DRM / Widevine-motor. Standard `false`. |
| `drm_targets` | array | Appar som får DRM-spoofen oavsett `scope_mode`. Tom = följ omfattningen. |
| `global_fields` | array | Build-fält som tillämpas över hela enheten även i ett läge med omfattning, endast för koherens-säkra fält. |
| `process_overrides` | object | Fältöverskrivningar per process: `{ "process.name": { "FIELD": "value" } }`. En post gäller även appens underprocesser. |
| `verbose_logs` | bool | Extra logcat-detaljer för felsökning. Standard `false`. |

## Profilobjektet `COPG-VD`

Varje post är ett enhetsfält som presenteras för de riktade processerna. De vanliga:

| Grupp | Fält |
|---|---|
| Identitet | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestering | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (särskild) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Build-fälten `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) är inga egna
nycklar: de speglar alltid det vanliga fältet, så de två skiljer sig aldrig åt. `TYPE` och `TAGS`
presenteras alltid som `user` och `release-keys`.

> **Versionsgruppen är särskild.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` och `CODENAME`
> beskriver din ROM, inte den spoofade enheten. De finns inte i den levererade profilen och
> tillämpas endast när `COPG-VD-Settings.spoof_version` tillåter det. SDK-numret går aldrig över
> ROM:ens, eftersom det softloopar telefonen. Se
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Fälttillstånd

| Tillstånd | Hur | Resultat |
|---|---|---|
| Sätt | `"KEY": "value"` | Skriver värdet. |
| Tom | `"KEY": ""` | Skriver ett tomt värde. |
| Ta bort | namn i `"COPG-VD-Delete": [ ... ]` | Tar bort fältet. |
| Hoppa över | lämna nyckeln utanför | Behåller ROM:ens eget värde. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` eller `L3`) är Widevine-nivån som rapporteras när `motor_drm` är på.

## `COPG-VD-Settings`

Inställningar som följer med profilen, så att en säkerhetskopia bär dina val.

| Nyckel | Typ / värden | Betydelse |
|---|---|---|
| `resetprop` | bool | Om resetprop-motorn över hela enheten körs. |
| `autoupdate` | bool | Om `fingerprint-update.sh` körs en gång per boot. Standard på. |
| `lang` | språkkod | Det språk som senast valdes i WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Hur Android-versionsgruppen tillämpas. `never` är standard. `rom` tillämpar en version som är samma eller äldre, alla fyra fälten tillsammans eller inget. `force` tillämpar versionen och kodnamnet som de är skrivna, och kräver också bekräftelsen som getts i WebUI på just den telefonen. SDK:n går aldrig över ROM:ens. |

## `global_fields`

Build-fält i den här listan tillämpas över hela enheten även i ett läge med omfattning, för att hålla ett värde
konsekvent överallt. Använd det endast för koherens-säkra fält: security patch är det
vanliga. Lägg **aldrig** in identitet eller Android-versionsgruppen här.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Moduluppdateraren

Uppdateraren av själva modulen har sina egna inställningar i `/data/adb/COPG-VD/vdlu/config`, en
`key=value` per rad. Fliken **Uppdateringar** skriver den åt dig.

| Nyckel | Standard | Betydelse |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Varifrån det signerade uppdateringsflödet läses. |
| `channel` | `stable` | Vilken releaselinje som ska följas. |
| `auto_on_reboot` | `1` | Sök efter en ny version vid varje start. En uppdatering som redan pågår slutförs i vilket fall. |
| `auto_on_webui_open` | `1` | Sök efter en ny version när WebUI öppnas. |
| `net_policy` | `any` | Vilka nätverk en automatisk sökning får använda. |
| `boot_retry_minutes` | `1440` | Hur länge en start fortsätter försöka medan det ännu inte finns något nätverk. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Hur flödet verifieras. Låt dem vara som de är: utan rätt nyckel nekas varje uppdatering. |

En `source`, `channel`, `key_id` eller `boot_retry_minutes` som saknas sätts tillbaka vid start. De två
`auto_*`-omkopplarna är ditt val och återställs aldrig.

## Exempel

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

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
