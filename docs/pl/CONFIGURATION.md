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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · Polski · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Dokumentacja konfiguracji

Cały moduł jest sterowany jednym plikiem: `/data/adb/COPG-VD/COPG-VD.json`. WebUI zapisuje go za
Ciebie, ale możesz go edytować ręcznie. Dostarczany przykład znajduje się w `module/COPG-VD.json.example`.
To jest jedyne źródło prawdy. Kopia w katalogu modułu jest tylko zapisem tego, co zastosował ostatni rozruch.
Konfiguracja pozostała po starszej wersji w `/data/adb/COPG-VD.json` jest automatycznie przenoszona do tego katalogu.
Własny log i stan modułu (`update.log`, `update.state`,
`version.state`) oraz folder aktualizatora modułu (`vdlu/`) również znajdują się tutaj.

Zasady:

- **Ciągi znaków używają tylko podwójnych cudzysłowów**, jak w JSON.
- **Każde pole jest opcjonalne.** Pole, którego nie podano, jest pomijane, a zachowywana jest
  własna wartość ROM-u.
- Uruchom **Analizuj** po ręcznej edycji: plik, który się nie parsuje, sprawia, że moduł nie fałszuje
  **niczego**, a mówi o tym tylko logcat.

## Klucze najwyższego poziomu

| Klucz | Typ | Znaczenie |
|---|---|---|
| `scope_mode` | string | `playstore` (domyślny), `global`, `whitelist` lub `blacklist`. Zobacz [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Pakiety, które dostają spoof, gdy `scope_mode` to `whitelist`. |
| `scope_blacklist` | array | Pakiety wykluczone, gdy `scope_mode` to `blacklist`. |
| `scope_playstore_targets` | array | Procesy, które dostają spoof, gdy `scope_mode` to `playstore`. Pusty lub nieobecny oznacza Usługi Google Play, ich proces unstable oraz Sklep Play. |
| `COPG-VD` | object | Profil: pola Build do zaprezentowania (zobacz poniżej). |
| `COPG-VD-Delete` | array | Nazwy pól do usunięcia zamiast ustawienia (pole Build staje się null, właściwość jest usuwana za pomocą `resetprop --delete`). |
| `COPG-VD-Settings` | object | Ustawienia modułu, które podróżują z profilem (zobacz poniżej). |
| `motor_jni` | bool | Silnik pól Build (przepisuje `android.os.Build.*`). Domyślnie `true`. |
| `motor_prop_hook` | bool | Silnik właściwości per proces (clean-room remapowanie właściwości). Działa tylko wtedy, gdy `prop_method` to `mmap`. |
| `prop_method` | string | `off` (domyślnie) lub `mmap`. Przy `off` silnik właściwości nic nie robi. |
| `resetprop` | object | Grupy właściwości obejmujące całe urządzenie: `{ "enabled": true, "grupos": { "identity": true } }`. Grupy to `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` i `cleanup`. Pominięta grupa jest włączona. |
| `motor_drm` | bool | Silnik DRM / Widevine. Domyślnie `false`. |
| `drm_targets` | array | Aplikacje, które dostają spoof DRM niezależnie od `scope_mode`. Pusty = podążaj za zakresem. |
| `global_fields` | array | Pola Build stosowane na poziomie całego urządzenia nawet w trybie z zakresem, tylko dla pól bezpiecznych pod względem spójności. |
| `process_overrides` | object | Nadpisania pól per proces: `{ "process.name": { "FIELD": "value" } }`. Wpis obejmuje też podprocesy tej aplikacji. |
| `verbose_logs` | bool | Dodatkowe szczegóły logcat do debugowania. Domyślnie `false`. |

## Obiekt profilu `COPG-VD`

Każdy wpis to pole urządzenia prezentowane docelowym procesom. Najczęstsze:

| Grupa | Pola |
|---|---|
| Tożsamość | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Atestacja | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Wersja (specjalna) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Pola Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) nie są osobnymi
kluczami: zawsze odzwierciedlają zwykłe pole, więc oba nigdy się nie różnią. `TYPE` i `TAGS` są
zawsze prezentowane jako `user` i `release-keys`.

> **Grupa wersji jest specjalna.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` i `CODENAME`
> opisują Twój ROM, a nie fałszowane urządzenie. Nie są w dostarczanym profilu i stosują się tylko
> wtedy, gdy pozwala na to `COPG-VD-Settings.spoof_version`. Numer SDK nigdy nie przekracza numeru
> ROM-u, bo to wpędza telefon w softloop. Zobacz [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Stany pól

| Stan | Jak | Wynik |
|---|---|---|
| Ustaw | `"KEY": "value"` | Zapisuje wartość. |
| Puste | `"KEY": ""` | Zapisuje pustą wartość. |
| Usuń | nazwa w `"COPG-VD-Delete": [ ... ]` | Usuwa pole. |
| Pomiń | pozostaw klucz poza konfiguracją | Zachowuje własną wartość ROM-u. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` lub `L3`) to poziom Widevine zgłaszany, gdy `motor_drm` jest włączony.

## `COPG-VD-Settings`

Ustawienia, które podróżują z profilem, więc kopia zapasowa niesie Twoje wybory.

| Klucz | Typ / wartości | Znaczenie |
|---|---|---|
| `resetprop` | bool | Czy działa silnik resetprop obejmujący całe urządzenie. |
| `autoupdate` | bool | Czy `fingerprint-update.sh` uruchamia się raz na rozruch. Domyślnie włączone. |
| `lang` | kod języka | Język ostatnio wybrany w WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Jak stosuje się grupa wersji Androida. `never` jest domyślne. `rom` stosuje wersję taką samą lub starszą, wszystkie cztery pola razem albo żadne. `force` stosuje wersję i nazwę kodową tak, jak zapisano, i wymaga też potwierdzenia udzielonego w WebUI tego telefonu. SDK nigdy nie przekracza SDK ROM-u. |

## `global_fields`

Pola Build z tej listy są stosowane na poziomie całego urządzenia nawet w trybie z zakresem, aby utrzymać wartość
spójną wszędzie. Używaj tego tylko dla pól bezpiecznych pod względem spójności: zwykle jest to security patch.
**Nigdy** nie umieszczaj tu tożsamości ani grupy wersji Androida.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Aktualizator modułu

Aktualizator samego modułu przechowuje własne ustawienia w `/data/adb/COPG-VD/vdlu/config`, po jednym
`key=value` w wierszu. Zakładka **Aktualizacje** zapisuje ten plik za Ciebie.

| Klucz | Domyślnie | Znaczenie |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Skąd odczytywany jest podpisany kanał aktualizacji. |
| `channel` | `stable` | Którą linię wydań śledzić. |
| `auto_on_reboot` | `1` | Szuka nowej wersji przy każdym rozruchu. Aktualizacja, która już trwa, i tak zostaje dokończona. |
| `auto_on_webui_open` | `1` | Szuka nowej wersji, gdy otwiera się WebUI. |
| `net_policy` | `any` | Z jakich sieci może korzystać automatyczne sprawdzanie. |
| `boot_retry_minutes` | `1440` | Jak długo rozruch ponawia próby, dopóki nie ma jeszcze sieci. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Jak weryfikowany jest kanał. Zostaw je bez zmian: bez właściwego klucza każda aktualizacja jest odrzucana. |

Brakujące `source`, `channel`, `key_id` lub `boot_retry_minutes` jest przywracane przy rozruchu. Dwa przełączniki
`auto_*` to Twój wybór i nigdy nie są przywracane.

## Przykład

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

> _Ta dokumentacja została wygenerowana za pomocą Claude (Anthropic) i jest utrzymywana przez VD171. Poprawki i ulepszenia są mile widziane, zobacz [CONTRIBUTING.md](CONTRIBUTING.md)._
