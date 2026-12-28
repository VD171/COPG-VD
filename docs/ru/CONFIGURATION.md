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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · Русский · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Справочник по конфигурации

Весь модуль управляется одним файлом: `/data/adb/COPG-VD/COPG-VD.json`. WebUI записывает его за
вас, но вы можете редактировать его вручную. Поставляемый пример находится в `module/COPG-VD.json.example`.
Это единственный источник истины. Копия в каталоге модуля служит лишь записью того, что применила последняя загрузка.
Конфигурация, оставшаяся от более старой версии в `/data/adb/COPG-VD.json`, автоматически переносится в этот каталог.
Собственные лог и состояние модуля (`update.log`, `update.state`, `version.state`) и папка механизма
обновления модуля (`vdlu/`) тоже находятся здесь.

Правила:

- **Строки используют только двойные кавычки**, как в JSON.
- **Каждое поле необязательно.** Поле, которое не указано, пропускается, и сохраняется собственное
  значение ROM.
- Запускайте **Анализ** после ручного редактирования: файл, который не парсится, заставляет модуль не подменять
  **ничего**, и только logcat об этом скажет.

## Ключи верхнего уровня

| Ключ | Тип | Значение |
|---|---|---|
| `scope_mode` | string | `playstore` (по умолчанию), `global`, `whitelist` или `blacklist`. Смотрите [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Пакеты, которые получают подмену, когда `scope_mode` равен `whitelist`. |
| `scope_blacklist` | array | Пакеты, исключённые, когда `scope_mode` равен `blacklist`. |
| `scope_playstore_targets` | array | Процессы, получающие подмену, когда `scope_mode` равен `playstore`. Пусто или отсутствует: сервисы Google Play, их процесс unstable и Play Store. |
| `COPG-VD` | object | Профиль: поля Build для предоставления (смотрите ниже). |
| `COPG-VD-Delete` | array | Имена полей для удаления вместо установки (поле Build становится null, свойство удаляется через `resetprop --delete`). |
| `COPG-VD-Settings` | object | Настройки модуля, которые путешествуют вместе с профилем (смотрите ниже). |
| `motor_jni` | bool | Движок полей Build (переписывает `android.os.Build.*`). По умолчанию `true`. |
| `motor_prop_hook` | bool | Движок свойств для каждого процесса (clean-room переотображение свойств). Работает только когда `prop_method` равен `mmap`. |
| `prop_method` | string | `off` (по умолчанию) или `mmap`. При `off` движок свойств ничего не делает. |
| `resetprop` | object | Группы свойств на уровне всего устройства: `{ "enabled": true, "grupos": { "identity": true } }`. Группы: `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` и `cleanup`. Пропущенная группа включена. |
| `motor_drm` | bool | Движок DRM / Widevine. По умолчанию `false`. |
| `drm_targets` | array | Приложения, которые получают подмену DRM независимо от `scope_mode`. Пусто = следовать за областью действия. |
| `global_fields` | array | Поля Build, применяемые на уровне всего устройства даже в режиме с областью действия, только для полей, безопасных с точки зрения согласованности. |
| `process_overrides` | object | Переопределения полей для каждого процесса: `{ "process.name": { "FIELD": "value" } }`. Запись распространяется и на подпроцессы этого приложения. |
| `verbose_logs` | bool | Дополнительная детализация logcat для отладки. По умолчанию `false`. |

## Объект профиля `COPG-VD`

Каждая запись: поле устройства, предоставляемое целевым процессам. Наиболее распространённые:

| Группа | Поля |
|---|---|
| Идентичность | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Аттестация | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Версия (особая) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Поля Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) не являются отдельными
ключами: они всегда повторяют обычное поле, так что эти два значения никогда не расходятся. `TYPE` и `TAGS`
всегда представляются как `user` и `release-keys`.

> **Группа версии особая.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` и `CODENAME`
> описывают вашу ROM, а не подменяемое устройство. Их нет в поставляемом профиле, и они применяются
> только тогда, когда это разрешает `COPG-VD-Settings.spoof_version`. Номер SDK никогда не превышает
> номер ROM, потому что это уводит телефон в softloop. Смотрите [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Состояния полей

| Состояние | Как | Результат |
|---|---|---|
| Установить | `"KEY": "value"` | Записывает значение. |
| Пусто | `"KEY": ""` | Записывает пустое значение. |
| Удалить | имя в `"COPG-VD-Delete": [ ... ]` | Удаляет поле. |
| Пропустить | оставьте ключ вне конфигурации | Сохраняет собственное значение ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` или `L3`): уровень Widevine, сообщаемый, когда `motor_drm` включён.

## `COPG-VD-Settings`

Настройки, которые путешествуют вместе с профилем, так что резервная копия несёт ваши выборы.

| Ключ | Тип / значения | Значение |
|---|---|---|
| `resetprop` | bool | Запускается ли движок resetprop на уровне всего устройства. |
| `autoupdate` | bool | Запускается ли `fingerprint-update.sh` один раз за загрузку. По умолчанию включено. |
| `lang` | код языка | Язык, выбранный в WebUI в последний раз. |
| `spoof_version` | `never` / `rom` / `force` | Как применяется группа версии Android. `never`: значение по умолчанию. `rom` применяет такую же или более старую версию, все четыре поля вместе или ни одного. `force` применяет версию и кодовое имя так, как они записаны, и требует ещё и подтверждения, данного в WebUI этого телефона. SDK никогда не превышает SDK ROM. |

## `global_fields`

Поля Build в этом списке применяются на уровне всего устройства даже в режиме с областью действия, чтобы сохранить значение
согласованным везде. Используйте это только для полей, безопасных с точки зрения согласованности: обычно это security patch.
**Никогда** не помещайте сюда идентичность или группу версии Android.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Механизм обновления модуля

Механизм обновления самого модуля хранит свои настройки в `/data/adb/COPG-VD/vdlu/config`, по одной паре
`key=value` на строку. Вкладка **Обновления** записывает этот файл за вас.

| Ключ | По умолчанию | Значение |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Откуда читается подписанная лента обновлений. |
| `channel` | `stable` | За какой линией релизов следить. |
| `auto_on_reboot` | `1` | Искать новую версию при каждой загрузке. Уже начатое обновление в любом случае доводится до конца. |
| `auto_on_webui_open` | `1` | Искать новую версию при открытии WebUI. |
| `net_policy` | `any` | Какие сети может использовать автоматическая проверка. |
| `boot_retry_minutes` | `1440` | Как долго загрузка продолжает попытки, пока сети ещё нет. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Как проверяется лента. Оставьте их как есть: без правильного ключа любое обновление отклоняется. |

Отсутствующие `source`, `channel`, `key_id` или `boot_retry_minutes` возвращаются на место при загрузке. Два
переключателя `auto_*` остаются вашим выбором и никогда не восстанавливаются.

## Пример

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

> _Эта документация создана с помощью Claude (Anthropic) и поддерживается VD171. Исправления и улучшения приветствуются, см. [CONTRIBUTING.md](CONTRIBUTING.md)._
