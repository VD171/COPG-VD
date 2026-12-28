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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · Українська · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Довідник з конфігурації

Увесь модуль керується одним файлом: `/data/adb/COPG-VD/COPG-VD.json`. WebUI записує його за
вас, але ви можете редагувати його вручну. Постачений приклад лежить у `module/COPG-VD.json.example`.
Це єдине джерело істини. Копія в каталозі модуля є лише записом того, що застосувало останнє завантаження.
Конфігурація, що залишилася від старішої версії у `/data/adb/COPG-VD.json`, автоматично переноситься до цього каталогу.
Власні журнал і стан модуля (`update.log`, `update.state`, `version.state`) і тека оновлювача
модуля (`vdlu/`) живуть тут само.

Правила:

- **Рядки використовують лише подвійні лапки**, як у JSON.
- **Кожне поле необов'язкове.** Поле, яке не надано, пропускається, і зберігається власне
  значення ROM.
- Запускайте **Аналіз** після ручного редагування: файл, що не парситься, змушує модуль не підміняти
  **нічого**, і лише logcat про це скаже.

## Ключі верхнього рівня

| Ключ | Тип | Значення |
|---|---|---|
| `scope_mode` | string | `playstore` (за замовчуванням), `global`, `whitelist` або `blacklist`. Див. [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Пакети, що отримують підміну, коли `scope_mode` це `whitelist`. |
| `scope_blacklist` | array | Пакети, виключені, коли `scope_mode` це `blacklist`. |
| `scope_playstore_targets` | array | Процеси, що отримують підміну, коли `scope_mode` це `playstore`. Порожній або відсутній означає сервіси Google Play, їхній процес unstable і Play Store. |
| `COPG-VD` | object | Профіль: поля Build для подання (див. нижче). |
| `COPG-VD-Delete` | array | Назви полів для видалення замість встановлення (поле Build стає null, властивість видаляється через `resetprop --delete`). |
| `COPG-VD-Settings` | object | Налаштування модуля, що подорожують разом з профілем (див. нижче). |
| `motor_jni` | bool | Рушій полів Build (переписує `android.os.Build.*`). За замовчуванням `true`. |
| `motor_prop_hook` | bool | Попроцесний рушій властивостей (чистий ремап властивостей). Працює лише коли `prop_method` це `mmap`. |
| `prop_method` | string | `off` (за замовчуванням) або `mmap`. З `off` рушій властивостей нічого не робить. |
| `resetprop` | object | Групи властивостей для всього пристрою: `{ "enabled": true, "grupos": { "identity": true } }`. Групи: `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` і `cleanup`. Пропущена група ввімкнена. |
| `motor_drm` | bool | Рушій DRM / Widevine. За замовчуванням `false`. |
| `drm_targets` | array | Застосунки, що отримують підміну DRM незалежно від `scope_mode`. Порожньо = слідувати області. |
| `global_fields` | array | Поля Build, застосовані для всього пристрою навіть у режимі з областю, лише для полів, безпечних для узгодженості. |
| `process_overrides` | object | Попроцесні перевизначення полів: `{ "process.name": { "FIELD": "value" } }`. Запис охоплює також підпроцеси цього застосунку. |
| `verbose_logs` | bool | Додаткова деталізація logcat для налагодження. За замовчуванням `false`. |

## Об'єкт профілю `COPG-VD`

Кожен запис: поле пристрою, подане цільовим процесам. Поширені з них:

| Група | Поля |
|---|---|
| Ідентичність | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Атестація | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Версія (особлива) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Поля Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) не є окремими
ключами: вони завжди віддзеркалюють звичайне поле, тож ці два значення ніколи не розходяться. `TYPE` і `TAGS`
завжди подаються як `user` і `release-keys`.

> **Група версії особлива.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` і `CODENAME`
> описують вашу ROM, а не підмінений пристрій. Їх немає у постаченому профілі, і вони застосовуються
> лише коли це дозволяє `COPG-VD-Settings.spoof_version`. Номер SDK ніколи не перевищує номер ROM, бо це
> softloop'ить телефон. Див. [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Стани полів

| Стан | Як | Результат |
|---|---|---|
| Задати | `"KEY": "value"` | Записує значення. |
| Порожнє | `"KEY": ""` | Записує порожнє значення. |
| Видалити | ім'я у `"COPG-VD-Delete": [ ... ]` | Видаляє поле. |
| Пропустити | залиште ключ поза | Зберігає власне значення ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` або `L3`): рівень Widevine, що повідомляється, коли `motor_drm` увімкнено.

## `COPG-VD-Settings`

Налаштування, що подорожують разом з профілем, тож резервна копія несе ваші вибори.

| Ключ | Тип / значення | Значення |
|---|---|---|
| `resetprop` | bool | Чи запускається загальнопристроєвий рушій resetprop. |
| `autoupdate` | bool | Чи запускається `fingerprint-update.sh` раз на завантаження. За замовчуванням увімкнено. |
| `lang` | код мови | Мова, востаннє вибрана у WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Як застосовується група версії Android. `never` за замовчуванням. `rom` застосовує таку саму або старішу версію, усі чотири поля разом або жодного. `force` застосовує версію і кодову назву так, як вони записані, і потребує ще й підтвердження, наданого у WebUI цього телефона. SDK ніколи не перевищує SDK ROM. |

## `global_fields`

Поля Build у цьому списку застосовуються для всього пристрою навіть у режимі з областю, щоб тримати значення
узгодженим усюди. Використовуйте його лише для полів, безпечних для узгодженості: патч безпеки
звичайний такий. **Ніколи** не ставте тут ідентичність чи групу версії Android.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Оновлювач модуля

Оновлювач самого модуля тримає власні налаштування у `/data/adb/COPG-VD/vdlu/config`, по одній парі
`key=value` на рядок. Вкладка **Оновлення** записує цей файл за вас.

| Ключ | За замовчуванням | Значення |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Звідки читається підписана стрічка оновлень. |
| `channel` | `stable` | За якою лінією релізів стежити. |
| `auto_on_reboot` | `1` | Шукати нову версію під час кожного завантаження. Уже розпочате оновлення в будь-якому разі доводиться до кінця. |
| `auto_on_webui_open` | `1` | Шукати нову версію, коли відкривається WebUI. |
| `net_policy` | `any` | Які мережі може використовувати автоматична перевірка. |
| `boot_retry_minutes` | `1440` | Як довго завантаження продовжує спроби, поки мережі ще немає. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Як перевіряється стрічка. Залиште їх як є: без правильного ключа кожне оновлення відхиляється. |

Відсутні `source`, `channel`, `key_id` чи `boot_retry_minutes` повертаються на місце під час завантаження. Два
перемикачі `auto_*` є вашим вибором і ніколи не відновлюються.

## Приклад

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

> _Ця документація створена за допомогою Claude (Anthropic) і підтримується VD171. Виправлення та покращення вітаються, див. [CONTRIBUTING.md](CONTRIBUTING.md)._
