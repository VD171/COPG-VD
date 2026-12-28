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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · Čeština · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Referenční příručka konfigurace

Celý modul je řízen jedním souborem: `/data/adb/COPG-VD/COPG-VD.json`. WebUI jej zapisuje za vás,
ale můžete jej upravovat ručně. Dodávaný příklad leží v `module/COPG-VD.json.example`.
Toto je jediný zdroj pravdy. Kopie v adresáři modulu je jen záznam toho, co aplikoval
poslední boot. Konfigurace zbylá ze starší verze v `/data/adb/COPG-VD.json` se automaticky přesune do
tohoto adresáře. Vlastní log a stav modulu (`update.log`, `update.state`, `version.state`)
a složka aktualizátoru modulu (`vdlu/`) jsou také zde.

Pravidla:

- **Řetězce používají pouze dvojité uvozovky**, jako v JSON.
- **Každé pole je volitelné.** Pole, které není poskytnuto, je přeskočeno a je zachována
  vlastní hodnota ROM.
- Po ruční úpravě spusťte **Analyzovat**: soubor, který se neparsuje, způsobí, že modul nepodvrhne
  **nic**, a řekne to pouze logcat.

## Klíče nejvyšší úrovně

| Klíč | Typ | Význam |
|---|---|---|
| `scope_mode` | string | `playstore` (výchozí), `global`, `whitelist` nebo `blacklist`. Viz [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Balíčky, které dostanou spoof, když je `scope_mode` `whitelist`. |
| `scope_blacklist` | array | Balíčky vyloučené, když je `scope_mode` `blacklist`. |
| `scope_playstore_targets` | array | Procesy, které dostanou spoof, když je `scope_mode` `playstore`. Prázdné nebo chybějící znamená služby Google Play, jejich proces unstable a Obchod Play. |
| `COPG-VD` | object | Profil: pole Build k předložení (viz níže). |
| `COPG-VD-Delete` | array | Názvy polí k odebrání místo nastavení (pole Build se stane null, vlastnost je odebrána pomocí `resetprop --delete`). |
| `COPG-VD-Settings` | object | Nastavení modulu, která cestují s profilem (viz níže). |
| `motor_jni` | bool | Engine polí Build (přepisuje `android.os.Build.*`). Výchozí `true`. |
| `motor_prop_hook` | bool | Engine vlastností per proces (clean-room přemapování vlastností). Běží jen tehdy, když je `prop_method` `mmap`. |
| `prop_method` | string | `off` (výchozí) nebo `mmap`. S `off` engine vlastností nedělá nic. |
| `resetprop` | object | Skupiny vlastností napříč zařízením: `{ "enabled": true, "grupos": { "identity": true } }`. Skupiny jsou `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` a `cleanup`. Vynechaná skupina je zapnutá. |
| `motor_drm` | bool | Engine DRM / Widevine. Výchozí `false`. |
| `drm_targets` | array | Aplikace, které dostanou DRM spoof bez ohledu na `scope_mode`. Prázdné = následovat rozsah. |
| `global_fields` | array | Pole Build aplikovaná napříč zařízením i v rozsahovém režimu, pouze pro pole bezpečná z hlediska koherence. |
| `process_overrides` | object | Přepsání polí per proces: `{ "process.name": { "FIELD": "value" } }`. Záznam pokrývá i podprocesy dané aplikace. |
| `verbose_logs` | bool | Extra detail logcatu pro ladění. Výchozí `false`. |

## Profilový objekt `COPG-VD`

Každá položka je pole zařízení předkládané cíleným procesům. Běžné:

| Skupina | Pole |
|---|---|
| Identita | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| ID buildu | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Atestace | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Verze (speciální) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Pole Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) nejsou
samostatné klíče: vždy zrcadlí prosté pole, takže se ta dvě nikdy neliší. `TYPE` a `TAGS` se
vždy předkládají jako `user` a `release-keys`.

> **Skupina verze je speciální.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` a `CODENAME`
> popisují vaši ROM, ne podvržené zařízení. Nejsou v dodávaném profilu a aplikují se pouze, když to
> `COPG-VD-Settings.spoof_version` dovolí. Číslo SDK nikdy nepřekročí číslo ROM, protože to dostane
> telefon do softloopu. Viz [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Stavy pole

| Stav | Jak | Výsledek |
|---|---|---|
| Nastavit | `"KEY": "value"` | Zapíše hodnotu. |
| Prázdné | `"KEY": ""` | Zapíše prázdnou hodnotu. |
| Smazat | název v `"COPG-VD-Delete": [ ... ]` | Odebere pole. |
| Přeskočit | vynechat klíč | Zachová vlastní hodnotu ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` nebo `L3`) je úroveň Widevine hlášená, když je `motor_drm`
zapnutý.

## `COPG-VD-Settings`

Nastavení, která cestují s profilem, takže záloha nese vaše volby.

| Klíč | Typ / hodnoty | Význam |
|---|---|---|
| `resetprop` | bool | Zda běží engine resetprop napříč zařízením. |
| `autoupdate` | bool | Zda `fingerprint-update.sh` běží jednou za boot. Výchozí zapnuto. |
| `lang` | kód jazyka | Jazyk naposledy zvolený ve WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Jak se aplikuje skupina verze Androidu. `never` je výchozí. `rom` aplikuje verzi, která je stejná nebo starší, všechna čtyři pole společně, nebo žádné. `force` aplikuje verzi a kódové jméno tak, jak jsou zapsány, a potřebuje také potvrzení udělené ve WebUI daného telefonu. SDK nikdy nepřekročí SDK ROM. |

## `global_fields`

Pole Build v tomto seznamu se aplikují napříč zařízením i v rozsahovém režimu, aby zůstala
hodnota všude konzistentní. Používejte jej pouze pro pole bezpečná z hlediska koherence -
bezpečnostní záplata je obvyklá. **Nikdy** sem nedávejte identitu ani skupinu verze
Androidu.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Aktualizátor modulu

Aktualizátor samotného modulu si drží vlastní nastavení v `/data/adb/COPG-VD/vdlu/config`, jedno
`key=value` na řádek. Záložka **Aktualizace** jej zapisuje za vás.

| Klíč | Výchozí | Význam |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Odkud se čte podepsaný aktualizační feed. |
| `channel` | `stable` | Kterou řadu vydání sledovat. |
| `auto_on_reboot` | `1` | Hledat novou verzi při každém bootu. Už rozběhnutá aktualizace se dokončí v každém případě. |
| `auto_on_webui_open` | `1` | Hledat novou verzi při otevření WebUI. |
| `net_policy` | `any` | Které sítě smí automatická kontrola použít. |
| `boot_retry_minutes` | `1440` | Jak dlouho to boot zkouší dál, dokud ještě není síť. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Jak se feed ověřuje. Nechte je tak, jak jsou: bez správného klíče je každá aktualizace odmítnuta. |

Chybějící `source`, `channel`, `key_id` nebo `boot_retry_minutes` se při bootu doplní zpět. Dva
přepínače `auto_*` jsou vaše volba a nikdy se neobnovují.

## Příklad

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

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
