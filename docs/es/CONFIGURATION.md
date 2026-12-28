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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · Español · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Referencia de configuración

Todo el módulo se controla con un único archivo: `/data/adb/COPG-VD/COPG-VD.json`. La WebUI lo
escribe por ti, pero puedes editarlo a mano. Un ejemplo incluido está en
`module/COPG-VD.json.example`.
Esta es la única fuente de verdad. La copia bajo el directorio del módulo es solo un registro
de lo que aplicó el último arranque. Una configuración heredada de una versión anterior en
`/data/adb/COPG-VD.json` se traslada a este directorio automáticamente. El propio
registro y estado del módulo (`update.log`, `update.state`, `version.state`) y la carpeta del
actualizador del módulo (`vdlu/`) también viven aquí.

Reglas:

- **Las cadenas usan solo comillas dobles**, como en JSON.
- **Cada campo es opcional.** Un campo que no se proporciona se omite y se conserva el propio
  valor de la ROM.
- Ejecuta **Analizar** después de editar a mano: un archivo que no se parsea hace que el
  módulo no falsifique **nada**, y solo logcat lo dice.

## Claves de nivel superior

| Clave | Tipo | Significado |
|---|---|---|
| `scope_mode` | string | `playstore` (predeterminado), `global`, `whitelist` o `blacklist`. Consulta [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Paquetes que reciben el spoof cuando `scope_mode` es `whitelist`. |
| `scope_blacklist` | array | Paquetes excluidos cuando `scope_mode` es `blacklist`. |
| `scope_playstore_targets` | array | Procesos que reciben el spoof cuando `scope_mode` es `playstore`. Vacío o ausente significa los servicios de Google Play, su proceso unstable y la Play Store. |
| `COPG-VD` | object | El perfil: los campos Build a presentar (ver abajo). |
| `COPG-VD-Delete` | array | Nombres de campos a eliminar en lugar de establecer (el campo Build pasa a ser null, una propiedad se elimina con `resetprop --delete`). |
| `COPG-VD-Settings` | object | Ajustes del módulo que viajan con el perfil (ver abajo). |
| `motor_jni` | bool | Motor de campos Build (reescribe `android.os.Build.*`). Predeterminado `true`. |
| `motor_prop_hook` | bool | Motor de propiedades por proceso (remapeo clean-room de propiedades). Solo se ejecuta cuando `prop_method` es `mmap`. |
| `prop_method` | string | `off` (predeterminado) o `mmap`. Con `off` el motor de propiedades no hace nada. |
| `resetprop` | object | Los grupos de propiedades de todo el dispositivo: `{ "enabled": true, "grupos": { "identity": true } }`. Los grupos son `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` y `cleanup`. Un grupo que se omite está activado. |
| `motor_drm` | bool | Motor de DRM / Widevine. Predeterminado `false`. |
| `drm_targets` | array | Apps que reciben el spoof de DRM independientemente de `scope_mode`. Vacío = seguir el alcance. |
| `global_fields` | array | Campos Build aplicados en todo el dispositivo incluso en un modo con alcance acotado, solo para campos seguros en cuanto a coherencia. |
| `process_overrides` | object | Sobrescrituras de campos por proceso: `{ "process.name": { "FIELD": "value" } }`. Una entrada cubre también los subprocesos de esa app. |
| `verbose_logs` | bool | Detalle extra de logcat para depurar. Predeterminado `false`. |

## El objeto de perfil `COPG-VD`

Cada entrada es un campo de dispositivo presentado a los procesos objetivo. Los comunes:

| Grupo | Campos |
|---|---|
| Identidad | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| ID del build | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Atestación | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Versión (especial) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Los campos Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) no son
claves propias: siempre reflejan el campo simple, de modo que los dos nunca discrepan. `TYPE` y
`TAGS` siempre se presentan como `user` y `release-keys`.

> **El grupo de versión es especial.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` y `CODENAME`
> describen tu ROM, no el dispositivo falsificado. No están en el perfil incluido y solo se aplican
> cuando `COPG-VD-Settings.spoof_version` lo permite. El número de SDK nunca supera el de la ROM,
> porque eso mete el teléfono en un softloop. Consulta
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Estados de campo

| Estado | Cómo | Resultado |
|---|---|---|
| Establecer | `"KEY": "value"` | Escribe el valor. |
| Vacío | `"KEY": ""` | Escribe un valor vacío. |
| Eliminar | nombre en `"COPG-VD-Delete": [ ... ]` | Elimina el campo. |
| Omitir | dejar la clave fuera | Conserva el propio valor de la ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` o `L3`) es el nivel de Widevine informado cuando `motor_drm` está
activado.

## `COPG-VD-Settings`

Ajustes que viajan con el perfil, de modo que una copia de seguridad lleva tus decisiones.

| Clave | Tipo / valores | Significado |
|---|---|---|
| `resetprop` | bool | Si se ejecuta el motor resetprop en todo el dispositivo. |
| `autoupdate` | bool | Si `fingerprint-update.sh` se ejecuta una vez por arranque. Activado de forma predeterminada. |
| `lang` | código de idioma | El último idioma elegido en la WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Cómo se aplica el grupo de versión de Android. `never` es el predeterminado. `rom` aplica una versión igual o más antigua, los cuatro campos juntos o ninguno. `force` aplica la versión y el codename tal como están escritos, y también necesita la confirmación dada en la WebUI de ese teléfono. El SDK nunca supera el de la ROM. |

## `global_fields`

Los campos Build de esta lista se aplican en todo el dispositivo incluso en un modo con
alcance acotado, para mantener un valor consistente en todas partes. Úsalo solo para campos
seguros en cuanto a coherencia: el parche de seguridad es el habitual. **Nunca** pongas aquí
la identidad ni el grupo de versión de Android.

```json
"global_fields": ["SECURITY_PATCH"]
```

## El actualizador del módulo

El actualizador del propio módulo guarda sus ajustes en `/data/adb/COPG-VD/vdlu/config`, un
`key=value` por línea. La pestaña **Actualizaciones** lo escribe por ti.

| Clave | Predeterminado | Significado |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | De dónde se lee el feed de actualización firmado. |
| `channel` | `stable` | Qué línea de versiones seguir. |
| `auto_on_reboot` | `1` | Buscar una versión nueva en cada arranque. Una actualización ya en curso se termina en cualquier caso. |
| `auto_on_webui_open` | `1` | Buscar una versión nueva cuando se abre la WebUI. |
| `net_policy` | `any` | Qué redes puede usar una comprobación automática. |
| `boot_retry_minutes` | `1440` | Cuánto tiempo sigue intentándolo un arranque mientras aún no hay red. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Cómo se verifica el feed. Déjalos como están: sin la clave correcta se rechaza toda actualización. |

Si falta `source`, `channel`, `key_id` o `boot_retry_minutes`, se repone en el arranque. Los dos
interruptores `auto_*` son decisión tuya y nunca se restauran.

## Ejemplo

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

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
