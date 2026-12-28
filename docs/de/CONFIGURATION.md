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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · Deutsch · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Konfigurationsreferenz

Das gesamte Modul wird von einer Datei gesteuert: `/data/adb/COPG-VD/COPG-VD.json`. Die WebUI schreibt
sie für dich, aber du kannst sie von Hand bearbeiten. Ein mitgeliefertes Beispiel liegt unter
`module/COPG-VD.json.example`.
Dies ist die einzige Quelle der Wahrheit. Die Kopie im Modulverzeichnis ist nur eine
Aufzeichnung dessen, was der letzte Boot angewandt hat. Eine aus einer älteren Version übrig gebliebene Konfiguration unter
`/data/adb/COPG-VD.json` wird automatisch in dieses Verzeichnis verschoben. Das eigene
Log und der Zustand des Moduls (`update.log`, `update.state`, `version.state`) und der Ordner des
Modul-Updaters (`vdlu/`) liegen ebenfalls hier.

Regeln:

- **Strings verwenden nur doppelte Anführungszeichen**, wie in JSON.
- **Jedes Feld ist optional.** Ein nicht angegebenes Feld wird übersprungen, und der eigene
  Wert der ROM bleibt erhalten.
- Führe nach dem Bearbeiten von Hand **Analysieren** aus: eine Datei, die nicht parst, lässt das
  Modul **nichts** vortäuschen, und nur logcat sagt es.

## Top-Level-Schlüssel

| Schlüssel | Typ | Bedeutung |
|---|---|---|
| `scope_mode` | string | `playstore` (Standard), `global`, `whitelist` oder `blacklist`. Siehe [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Pakete, die die Täuschung erhalten, wenn `scope_mode` auf `whitelist` steht. |
| `scope_blacklist` | array | Pakete, die ausgeschlossen werden, wenn `scope_mode` auf `blacklist` steht. |
| `scope_playstore_targets` | array | Prozesse, die die Täuschung erhalten, wenn `scope_mode` auf `playstore` steht. Leer oder fehlend bedeutet Google Play-Dienste, deren unstable-Prozess und den Play Store. |
| `COPG-VD` | object | Das Profil: die zu präsentierenden Build-Felder (siehe unten). |
| `COPG-VD-Delete` | array | Feldnamen, die entfernt statt gesetzt werden (ein Build-Feld wird null, eine Property wird mit `resetprop --delete` entfernt). |
| `COPG-VD-Settings` | object | Moduleinstellungen, die mit dem Profil reisen (siehe unten). |
| `motor_jni` | bool | Build-Felder-Engine (schreibt `android.os.Build.*` um). Standard `true`. |
| `motor_prop_hook` | bool | Property-Engine pro Prozess (Clean-Room-Property-Remap). Sie läuft nur, wenn `prop_method` auf `mmap` steht. |
| `prop_method` | string | `off` (Standard) oder `mmap`. Mit `off` tut die Property-Engine nichts. |
| `resetprop` | object | Die geräteweiten Property-Gruppen: `{ "enabled": true, "grupos": { "identity": true } }`. Die Gruppen sind `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` und `cleanup`. Eine weggelassene Gruppe ist an. |
| `motor_drm` | bool | DRM-/Widevine-Engine. Standard `false`. |
| `drm_targets` | array | Apps, die die DRM-Täuschung unabhängig von `scope_mode` erhalten. Leer = dem Scope folgen. |
| `global_fields` | array | Build-Felder, die auch in einem Scope-Modus geräteweit angewandt werden, nur für kohärenzsichere Felder. |
| `process_overrides` | object | Feld-Overrides pro Prozess: `{ "process.name": { "FIELD": "value" } }`. Ein Eintrag gilt auch für die Unterprozesse dieser App. |
| `verbose_logs` | bool | Zusätzliche logcat-Details zum Debuggen. Standard `false`. |

## Das `COPG-VD`-Profilobjekt

Jeder Eintrag ist ein Gerätefeld, das den anvisierten Prozessen präsentiert wird. Die gängigen:

| Gruppe | Felder |
|---|---|
| Identität | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build-ID | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestierung | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (speziell) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Die `*_FOR_ATTESTATION`-Build-Felder (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) sind keine
eigenen Schlüssel: sie spiegeln immer das einfache Feld, sodass die beiden nie voneinander abweichen.
`TYPE` und `TAGS` werden immer als `user` und `release-keys` präsentiert.

> **Die Versionsgruppe ist speziell.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` und `CODENAME`
> beschreiben deine ROM, nicht das vorgetäuschte Gerät. Sie sind nicht im mitgelieferten Profil und
> greifen nur, wenn `COPG-VD-Settings.spoof_version` es erlaubt. Die SDK-Nummer liegt nie über der
> der ROM, weil das das Telefon in einen Softloop bringt. Siehe
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Feldzustände

| Zustand | Wie | Ergebnis |
|---|---|---|
| Setzen | `"KEY": "value"` | Schreibt den Wert. |
| Leer | `"KEY": ""` | Schreibt einen leeren Wert. |
| Löschen | Name in `"COPG-VD-Delete": [ ... ]` | Entfernt das Feld. |
| Überspringen | Schlüssel weglassen | Behält den eigenen Wert der ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` oder `L3`) ist die gemeldete Widevine-Stufe, wenn `motor_drm` an ist.

## `COPG-VD-Settings`

Einstellungen, die mit dem Profil reisen, sodass ein Backup deine Entscheidungen mitträgt.

| Schlüssel | Typ / Werte | Bedeutung |
|---|---|---|
| `resetprop` | bool | Ob die geräteweite resetprop-Engine läuft. |
| `autoupdate` | bool | Ob `fingerprint-update.sh` einmal pro Boot läuft. Standardmäßig an. |
| `lang` | Sprachcode | Die zuletzt in der WebUI gewählte Sprache. |
| `spoof_version` | `never` / `rom` / `force` | Wie die Android-Versionsgruppe greift. `never` ist der Standard. `rom` wendet eine gleiche oder ältere Version an, alle vier Felder zusammen oder keines. `force` wendet Version und Codename wie geschrieben an und braucht zusätzlich die Bestätigung in der WebUI dieses Telefons. Das SDK liegt nie über dem der ROM. |

## `global_fields`

Build-Felder in dieser Liste werden auch in einem Scope-Modus geräteweit angewandt, um einen
Wert überall konsistent zu halten. Nutze sie nur für kohärenzsichere Felder: der Security Patch
ist der übliche. Lege **niemals** Identität oder die Android-Versionsgruppe hier ab.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Der Modul-Updater

Der Updater des Moduls selbst hält seine eigenen Einstellungen in `/data/adb/COPG-VD/vdlu/config`, ein
`key=value` pro Zeile. Der Tab **Updates** schreibt sie für dich.

| Schlüssel | Standard | Bedeutung |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Von wo der signierte Update-Feed gelesen wird. |
| `channel` | `stable` | Welcher Release-Linie gefolgt wird. |
| `auto_on_reboot` | `1` | Bei jedem Boot nach einer neuen Version suchen. Ein bereits laufendes Update wird in jedem Fall abgeschlossen. |
| `auto_on_webui_open` | `1` | Nach einer neuen Version suchen, wenn die WebUI geöffnet wird. |
| `net_policy` | `any` | Welche Netzwerke eine automatische Prüfung nutzen darf. |
| `boot_retry_minutes` | `1440` | Wie lange ein Boot es weiter versucht, solange noch kein Netzwerk da ist. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Wie der Feed verifiziert wird. Lass sie, wie sie sind: ohne den richtigen Schlüssel wird jedes Update abgelehnt. |

Fehlt `source`, `channel`, `key_id` oder `boot_retry_minutes`, wird der Wert beim Boot wiederhergestellt. Die beiden
`auto_*`-Schalter sind deine Entscheidung und werden nie wiederhergestellt.

## Beispiel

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

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
