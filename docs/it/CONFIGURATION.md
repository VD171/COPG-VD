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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · Italiano · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Riferimento di configurazione

L'intero modulo è pilotato da un solo file: `/data/adb/COPG-VD/COPG-VD.json`. La WebUI lo scrive per
te, ma puoi modificarlo a mano. Un esempio incluso si trova in `module/COPG-VD.json.example`.
Questa è l'unica fonte di verità. La copia nella directory del modulo è solo una registrazione di ciò che
l'ultimo boot ha applicato. Una configurazione rimasta da una versione precedente in `/data/adb/COPG-VD.json` viene
spostata automaticamente in questa directory. Anche il log e lo stato propri del modulo (`update.log`,
`update.state`, `version.state`) e la cartella dell'updater del modulo (`vdlu/`) risiedono qui.

Regole:

- **Le stringhe usano solo doppi apici**, come in JSON.
- **Ogni campo è opzionale.** Un campo non fornito viene saltato e il valore stesso della ROM
  viene mantenuto.
- Esegui **Analizza** dopo aver modificato a mano: un file che non viene parsato fa sì che il modulo non falsifichi
  **niente**, e solo logcat lo dice.

## Chiavi di primo livello

| Chiave | Tipo | Significato |
|---|---|---|
| `scope_mode` | string | `playstore` (predefinita), `global`, `whitelist` o `blacklist`. Vedi [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Pacchetti che ricevono lo spoof quando `scope_mode` è `whitelist`. |
| `scope_blacklist` | array | Pacchetti esclusi quando `scope_mode` è `blacklist`. |
| `scope_playstore_targets` | array | Processi che ricevono lo spoof quando `scope_mode` è `playstore`. Vuoto o assente significa Google Play services, il suo processo unstable e il Play Store. |
| `COPG-VD` | object | Il profilo: i campi Build da presentare (vedi sotto). |
| `COPG-VD-Delete` | array | Nomi di campi da rimuovere invece di impostare (il campo Build diventa null, una proprietà viene rimossa con `resetprop --delete`). |
| `COPG-VD-Settings` | object | Impostazioni del modulo che viaggiano con il profilo (vedi sotto). |
| `motor_jni` | bool | Motore dei campi Build (riscrive `android.os.Build.*`). Predefinito `true`. |
| `motor_prop_hook` | bool | Motore delle proprietà per processo (remap clean-room delle proprietà). Viene eseguito solo quando `prop_method` è `mmap`. |
| `prop_method` | string | `off` (predefinito) o `mmap`. Con `off` il motore delle proprietà non fa nulla. |
| `resetprop` | object | I gruppi di proprietà device-wide: `{ "enabled": true, "grupos": { "identity": true } }`. I gruppi sono `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` e `cleanup`. Un gruppo omesso è attivo. |
| `motor_drm` | bool | Motore DRM / Widevine. Predefinito `false`. |
| `drm_targets` | array | App che ricevono lo spoof DRM indipendentemente da `scope_mode`. Vuoto = segue lo scope. |
| `global_fields` | array | Campi Build applicati a livello dell'intero dispositivo anche in una modalità scoped, solo per campi sicuri per la coerenza. |
| `process_overrides` | object | Override di campo per processo: `{ "process.name": { "FIELD": "value" } }`. Una voce copre anche i sottoprocessi di quell'app. |
| `verbose_logs` | bool | Dettaglio logcat extra per il debug. Predefinito `false`. |

## L'oggetto profilo `COPG-VD`

Ogni voce è un campo del dispositivo presentato ai processi interessati. Quelli comuni:

| Gruppo | Campi |
|---|---|
| Identità | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestazione | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Versione (speciale) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

I campi Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) non sono chiavi
a sé: rispecchiano sempre il campo semplice, così i due non sono mai in disaccordo. `TYPE` e `TAGS` sono
sempre presentati come `user` e `release-keys`.

> **Il gruppo versione è speciale.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` e `CODENAME`
> descrivono la tua ROM, non il dispositivo falsificato. Non sono nel profilo incluso e si applicano
> solo quando `COPG-VD-Settings.spoof_version` lo consente. Il numero di SDK non supera mai quello
> della ROM, perché ciò manda il telefono in softloop. Vedi
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Stati dei campi

| Stato | Come | Risultato |
|---|---|---|
| Imposta | `"KEY": "value"` | Scrive il valore. |
| Vuoto | `"KEY": ""` | Scrive un valore vuoto. |
| Elimina | nome in `"COPG-VD-Delete": [ ... ]` | Rimuove il campo. |
| Salta | ometti la chiave | Mantiene il valore stesso della ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` o `L3`) è il livello Widevine riportato quando `motor_drm` è attivo.

## `COPG-VD-Settings`

Impostazioni che viaggiano con il profilo, così un backup porta con sé le tue scelte.

| Chiave | Tipo / valori | Significato |
|---|---|---|
| `resetprop` | bool | Se il motore resetprop device-wide viene eseguito. |
| `autoupdate` | bool | Se `fingerprint-update.sh` viene eseguito una volta per boot. Attivo di default. |
| `lang` | codice lingua | L'ultima lingua scelta nella WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Come si applica il gruppo versione Android. `never` è il predefinito. `rom` applica una versione uguale o più vecchia, tutti e quattro i campi insieme o nessuno. `force` applica la versione e il codename come sono scritti, e richiede anche la conferma data nella WebUI di quel telefono. L'SDK non supera mai quello della ROM. |

## `global_fields`

I campi Build in questa lista vengono applicati a livello dell'intero dispositivo anche in una modalità scoped, per mantenere un valore
coerente ovunque. Usala solo per campi sicuri per la coerenza: la security patch è quello
abituale. **Mai** mettere qui l'identità o il gruppo versione Android.

```json
"global_fields": ["SECURITY_PATCH"]
```

## L'updater del modulo

L'updater del modulo stesso tiene le proprie impostazioni in `/data/adb/COPG-VD/vdlu/config`, un
`key=value` per riga. La scheda **Aggiornamenti** lo scrive per te.

| Chiave | Predefinito | Significato |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Da dove viene letto il feed di aggiornamento firmato. |
| `channel` | `stable` | Quale linea di release seguire. |
| `auto_on_reboot` | `1` | Cerca una nuova versione a ogni boot. Un aggiornamento già in corso viene comunque completato. |
| `auto_on_webui_open` | `1` | Cerca una nuova versione quando la WebUI si apre. |
| `net_policy` | `any` | Quali reti può usare un controllo automatico. |
| `boot_retry_minutes` | `1440` | Per quanto tempo un boot continua a riprovare finché non c'è ancora rete. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Come viene verificato il feed. Lasciali come sono: senza la chiave giusta ogni aggiornamento viene rifiutato. |

Un `source`, `channel`, `key_id` o `boot_retry_minutes` mancante viene rimesso al boot. I due interruttori
`auto_*` sono una tua scelta e non vengono mai ripristinati.

## Esempio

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

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
