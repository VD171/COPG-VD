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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · Nederlands · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Configuratiereferentie

De hele module wordt aangestuurd door één bestand: `/data/adb/COPG-VD/COPG-VD.json`. De WebUI schrijft het
voor je, maar je kunt het met de hand bewerken. Een meegeleverd voorbeeld staat in `module/COPG-VD.json.example`.
Dit is de enige bron van waarheid. De kopie onder de modulemap is slechts een registratie van wat de laatste boot heeft toegepast.
Een configuratie die van een oudere versie is achtergebleven op `/data/adb/COPG-VD.json` wordt automatisch
naar deze map verplaatst. De eigen log en status van de module (`update.log`, `update.state`,
`version.state`) en de map van de module-updater (`vdlu/`) staan hier ook.

Regels:

- **Strings gebruiken alleen dubbele aanhalingstekens**, zoals in JSON.
- **Elk veld is optioneel.** Een veld dat niet wordt opgegeven, wordt overgeslagen en de eigen
  waarde van de ROM wordt behouden.
- Voer **Analyseren** uit na handmatig bewerken: een bestand dat niet parseert laat de module **niets**
  spoofen, en alleen logcat zegt dat.

## Sleutels op het hoogste niveau

| Sleutel | Type | Betekenis |
|---|---|---|
| `scope_mode` | string | `playstore` (standaard), `global`, `whitelist` of `blacklist`. Zie [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Packages die de spoof krijgen wanneer `scope_mode` `whitelist` is. |
| `scope_blacklist` | array | Packages die worden uitgesloten wanneer `scope_mode` `blacklist` is. |
| `scope_playstore_targets` | array | Processen die de spoof krijgen wanneer `scope_mode` `playstore` is. Leeg of afwezig betekent Google Play-services, het unstable-proces ervan en de Play Store. |
| `COPG-VD` | object | Het profiel: de Build-velden om te presenteren (zie hieronder). |
| `COPG-VD-Delete` | array | Veldnamen om te verwijderen in plaats van in te stellen (Build-veld wordt null, een property wordt verwijderd met `resetprop --delete`). |
| `COPG-VD-Settings` | object | Module-instellingen die met het profiel meereizen (zie hieronder). |
| `motor_jni` | bool | Build-velden-engine (herschrijft `android.os.Build.*`). Standaard `true`. |
| `motor_prop_hook` | bool | Property-engine per proces (clean-room property-remap). Draait alleen wanneer `prop_method` `mmap` is. |
| `prop_method` | string | `off` (standaard) of `mmap`. Met `off` doet de property-engine niets. |
| `resetprop` | object | De apparaatbrede property-groepen: `{ "enabled": true, "grupos": { "identity": true } }`. De groepen zijn `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` en `cleanup`. Een weggelaten groep staat aan. |
| `motor_drm` | bool | DRM / Widevine-engine. Standaard `false`. |
| `drm_targets` | array | Apps die de DRM-spoof krijgen ongeacht `scope_mode`. Leeg = volg de scope. |
| `global_fields` | array | Build-velden die apparaatbreed worden toegepast, zelfs in een scoped modus, alleen voor coherentie-veilige velden. |
| `process_overrides` | object | Veld-overrides per proces: `{ "process.name": { "FIELD": "value" } }`. Een item geldt ook voor de subprocessen van die app. |
| `verbose_logs` | bool | Extra logcat-detail voor debuggen. Standaard `false`. |

## Het `COPG-VD`-profielobject

Elke vermelding is een apparaatveld dat aan de beoogde processen wordt gepresenteerd. De gangbare:

| Groep | Velden |
|---|---|
| Identiteit | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestatie | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Versie (speciaal) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

De `*_FOR_ATTESTATION`-Build-velden (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) zijn geen eigen
sleutels: ze spiegelen altijd het gewone veld, zodat de twee nooit van elkaar afwijken. `TYPE` en `TAGS` worden
altijd gepresenteerd als `user` en `release-keys`.

> **De versiegroep is speciaal.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` en `CODENAME`
> beschrijven jouw ROM, niet het gespoofte apparaat. Ze zitten niet in het meegeleverde profiel en
> zijn alleen van toepassing wanneer `COPG-VD-Settings.spoof_version` het toestaat. Het SDK-nummer
> komt nooit boven dat van de ROM, omdat de telefoon daardoor softloopt. Zie
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Veldstatussen

| Status | Hoe | Resultaat |
|---|---|---|
| Set | `"KEY": "value"` | Schrijft de waarde. |
| Leeg | `"KEY": ""` | Schrijft een lege waarde. |
| Delete | naam in `"COPG-VD-Delete": [ ... ]` | Verwijdert het veld. |
| Overslaan | laat de sleutel weg | Behoudt de eigen waarde van de ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` of `L3`) is het Widevine-niveau dat wordt gerapporteerd wanneer `motor_drm` aan is.

## `COPG-VD-Settings`

Instellingen die met het profiel meereizen, zodat een back-up je keuzes meedraagt.

| Sleutel | Type / waarden | Betekenis |
|---|---|---|
| `resetprop` | bool | Of de apparaatbrede resetprop-engine draait. |
| `autoupdate` | bool | Of `fingerprint-update.sh` eenmaal per boot draait. Standaard aan. |
| `lang` | taalcode | De taal die het laatst in de WebUI is gekozen. |
| `spoof_version` | `never` / `rom` / `force` | Hoe de Android-versiegroep wordt toegepast. `never` is de standaard. `rom` past een versie toe die gelijk of ouder is, alle vier de velden samen of geen enkel. `force` past de versie en codename toe zoals ze geschreven zijn, en heeft ook de bevestiging nodig die in de WebUI van die telefoon is gegeven. De SDK komt nooit boven die van de ROM. |

## `global_fields`

Build-velden in deze lijst worden apparaatbreed toegepast, zelfs in een scoped modus, om een waarde
overal consistent te houden. Gebruik het alleen voor coherentie-veilige velden: de security patch is de
gebruikelijke. Zet **nooit** identiteit of de Android-versiegroep hier.

```json
"global_fields": ["SECURITY_PATCH"]
```

## De module-updater

De updater van de module zelf bewaart zijn eigen instellingen in `/data/adb/COPG-VD/vdlu/config`, één
`key=value` per regel. Het tabblad **Updates** schrijft het voor je.

| Sleutel | Standaard | Betekenis |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Waar de ondertekende updatefeed wordt gelezen. |
| `channel` | `stable` | Welke lijn van releases wordt gevolgd. |
| `auto_on_reboot` | `1` | Zoekt bij elke boot naar een nieuwe versie. Een update die al bezig is, wordt hoe dan ook afgemaakt. |
| `auto_on_webui_open` | `1` | Zoekt naar een nieuwe versie wanneer de WebUI opent. |
| `net_policy` | `any` | Welke netwerken een automatische controle mag gebruiken. |
| `boot_retry_minutes` | `1440` | Hoe lang een boot blijft proberen zolang er nog geen netwerk is. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Hoe de feed wordt geverifieerd. Laat ze zoals ze zijn: zonder de juiste sleutel wordt elke update geweigerd. |

Een ontbrekende `source`, `channel`, `key_id` of `boot_retry_minutes` wordt bij het booten teruggezet. De twee
`auto_*`-schakelaars zijn jouw keuze en worden nooit hersteld.

## Voorbeeld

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

> _Deze documentatie is gegenereerd met Claude (Anthropic) en wordt onderhouden door VD171. Correcties en verbeteringen zijn welkom, zie [CONTRIBUTING.md](CONTRIBUTING.md)._
