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

# COPG-VD

<p align="center">
  <img src="images/logo-wordmark.png" alt="COPG-VD" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/COPG-VD?label=release&color=2ee89d" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/COPG-VD/releases"><img src="https://img.shields.io/github/downloads/VD171/COPG-VD/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/COPG-VD/stargazers"><img src="https://img.shields.io/github/stars/VD171/COPG-VD?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>Інструмент підміни пристрою: він переписує fingerprint і build пристрою, щоб застосунки бачили пристрій, який ви обрали, замість справжнього.</b><br>
  Він працює на Zygisk (KernelSU, APatch або Magisk) і за замовчуванням обмежує підміну стеком Google Play: легша й надійніша альтернатива PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/uk-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/uk-USER-GUIDE">Посібник користувача</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/uk-CONFIGURATION">Довідник з конфігурації</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/uk-ARCHITECTURE">Архітектура</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/uk-FILE-STRUCTURE">Структура файлів</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/uk-AI-AGENTS">AI-агенти</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · Українська · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/uk/device.png" width="24%" alt="Device"> <img src="docs/screenshots/uk/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/uk/system.png" width="24%" alt="System"> <img src="docs/screenshots/uk/tools.png" width="24%" alt="Tools">
</p>

---

## Навіщо

Застосунки дедалі частіше відмовляються працювати або тихо знижують якість роботи, коли пристрій, який вони бачать, не є чистим сертифікованим телефоном: перевірки сертифікації, рівні DRM і специфічні для застосунків перевірки пристрою, усі вони читають build fingerprint і системні властивості. COPG-VD переписує цю ідентичність, щоб застосунки бачили узгоджений Pixel (або будь-який пристрій, який ви налаштуєте) замість вашого справжнього. З робочим fingerprint вам зазвичай не потрібні PlayIntegrityFix чи GooglePhotosUnlimited: це легша і надійніша альтернатива, і за замовчуванням вона обмежує спуфінг стеком Google Play, тож решта вашої системи залишається недоторканою.

## Можливості

- **Контроль області дії:** доставляє підроблену ідентичність лише до стека Google Play (за замовчуванням), усьому пристрою, до whitelist або всьому, крім blacklist. У режимі з обмеженою областю Zygisk доставляє ідентичність для кожного процесу, тож вона ніколи не просочується через глобальні властивості.
- **Незалежні рушії:** поля Build (переписування `android.os.Build.*` через JNI), чистий property hook для кожного процесу (без function hook), згрупований `resetprop` і необов'язковий рівень DRM / Widevine (L1 або L3) з власним списком цілей. Кожен можна вимкнути.
- **Контроль для кожного поля:** кожне поле Build можна задати, спорожнити, видалити або пропустити, зі списком `global_fields` для значень, які мають залишатися узгодженими на всьому пристрої.
- **Завжди свіжий fingerprint:** профіль Pixel входить до комплекту й оновлює себе один раз за завантаження з найновішого заводського образу Google, ви також можете отримати інший профіль Pixel з WebUI. Він ніколи не знижує версію і відмовляє в профілі для іншого пристрою.
- **Безпечна політика версій Android:** SDK ніколи не піднімається вище вашого справжнього framework (підняття лише спричиняє softloop телефона), за будь-якої політики.
- **Аналіз:** перевіряє конфігурацію відповідно до вашої ROM і props та позначає все неузгоджене, перш ніж воно дійде до застосунків.
- **WebUI:** шість вкладок для керування всім, вони працюють локально, і лише функції оновлення звертаються до інтернету, коли ви ними користуєтеся. Файл конфігурації містить усі налаштування, тож вони переживають оновлення модуля.
- **Інкрементне самооновлення (VDLU)** та нативна бібліотека з **чотирма ABI** (arm64-v8a, armeabi-v7a, x86, x86_64).

## AI-агенти

COPG-VD можна скриптувати без інтерфейсу: увесь модуль керується одним файлом JSON (`/data/adb/COPG-VD/COPG-VD.json`) і єдиною точкою входу в оболонку, `fingerprint-update.sh`, зі стабільними дієсловами (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` та іншими). Агент, що працює з правами root, може читати й записувати конфігурацію та виконувати кожну дію, яку може WebUI, без скрапінгу WebUI. Див. [docs/AI-AGENTS.md](docs/uk/AI-AGENTS.md). Патчі від AI проходять ту саму планку рецензування, що й будь-які інші.

## Встановлення

Прошийте zip у KernelSU, APatch чи Magisk і перезавантажте. Профіль Pixel, що входить до комплекту, негайно підміняється для цільових застосунків. Інсталятор запускає перевірку цілісності `.sha256` і перериває встановлення на пошкодженому чи обрізаному zip (і безпечно пропускає там, де немає інструмента для контрольних сум). Потрібні Zygisk через KernelSU, APatch чи Magisk, а також root.

## Безпека

Спуфінг відбувається лише на боці користувача: COPG-VD ніколи не піднімає SDK вище вашого справжнього framework, тримає виробника узгодженим із рештою профілю і читає справжню версію з `/system/build.prop`, а не з властивостей, які він підробляє. Самооновлювач вимагає дійсного підпису ed25519 і відмовляє у зниженні версії, окрім цих необов'язкових завантажень оновлень, WebUI не робить жодного мережевого запиту. Повідомляйте про проблеми згідно з [SECURITY.md](docs/uk/SECURITY.md).

## Збірка

Завжди release, ніколи debug. Нативна бібліотека і помічник області дії збираються в CI для всіх чотирьох ABI, робочий процес release збирає прошиваний zip, записує супутні файли `.sha256` для кожного файлу, перегенеровує підписану базову лінію VDLU і публікує як `github-actions[bot]`. Див. [CONTRIBUTING.md](docs/uk/CONTRIBUTING.md).

## Як користуватися?
Встановіть модуль, перезавантажте, і вбудований профіль (Pixel) підміняється для цільових застосунків. З робочим fingerprint вам не потрібні PlayIntegrityFix чи GooglePhotosUnlimited.  
Усе налаштовується у `/data/adb/COPG-VD/COPG-VD.json` або з WebUI. Усі поля НЕОБОВ'ЯЗКОВІ: поле, яке не вказано, пропускається.  

### Область: хто бачить підміну
`scope_mode` вирішує, які процеси отримують підмінену ідентичність. У режимі з обмеженою областю ідентичність доставляється для кожного процесу через Zygisk і не витікає до решти системи через глобальні властивості.  
* **Google Play** (`playstore`, за замовчуванням): лише стек Play (Google Play services, його процес unstable і Play Store).  
* **Global**: весь пристрій, її бачить кожен процес.  
* **Білий список**: лише застосунки у `scope_whitelist`.  
* **Чорний список**: кожен застосунок, окрім тих, що у `scope_blacklist`.  

### Рушії: як доставляється підміна
Кожен із них незалежний і може бути вимкнений:  
* **Поля Build (JNI)**: переписує `android.os.Build.*` у цільових процесах.  
* **Хук властивостей**: подає підмінені системні властивості цільовим процесам (переприв'язка області властивостей для кожного процесу в стилі clean-room, без хука функцій).  
* **resetprop**: переписує системні властивості, керується групами: identity, version, boot state, SELinux, adb/usb, anti-emulator і прохід очищення. У режимі з обмеженою областю групи identity та version лишаються поза загальносистемним resetprop (Zygisk доставляє їх для кожного процесу), групи boot/lock/SELinux лишаються глобальними.  
* **DRM / Widevine** (вимкнено за замовчуванням): повідомляє обраний рівень безпеки Widevine, L1 або L3, застосункам, які його читають. За замовчуванням він дотримується області вище, задайте `drm_targets` (список застосунків), щоб застосувати підміну DRM **лише** до цих застосунків, незалежно від `scope_mode`: модуль лишається завантаженим у перелічений застосунок лише заради хука DRM, навіть коли цей застосунок поза основною областю. Порожнє або відсутнє означає дотримуватися області. (Потребує режиму з областю, не Global.)  

### Поля: задати, порожнє, видалити або пропустити
Усередині об'єкта `COPG-VD` кожне поле Build має чотири стани:  
* **Задати**: `"KEY": "value"` записує значення.  
* **Порожнє**: `"KEY": ""` записує порожнє значення.  
* **Видалити**: перелічіть ключ у `"COPG-VD-Delete": [ ... ]` верхнього рівня, щоб видалити його (поле Build стає null, властивість видаляється через `resetprop --delete`).  
* **Пропустити**: повністю залиште ключ осторонь, зберігається власне значення ROM.  

Список `"global_fields": [ ... ]` застосовує названі поля Build на весь пристрій навіть у режимі з обмеженою областю, щоб зберегти значення узгодженим усюди: лише для полів, безпечних щодо узгодженості (наприклад, security patch), ніколи для identity і ніколи для групи версії Android.  

### Приклад файлу конфігурації JSON
`/data/adb/COPG-VD/COPG-VD.json`
```json
{
  "Instructions": "All fields are OPTIONAL and skipped if not provided. Use strings in double quotes only.",
  "Strings extracted from": "https://dl.google.com/developers/android/CANARY/images/factory/tegu_beta-zp11.261120.006-factory-fecd7c6d.zip",
  "scope_mode": "playstore",
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "BOOTLOADER": "unknown",
    "BOARD": "tegu",
    "HARDWARE": "tegu",
    "DISPLAY": "ZP11.261120.006",
    "ID": "ZP11.261120.006",
    "HOST": "c0cd3b326a6e",
    "INCREMENTAL": "17159518",
    "TIMESTAMP": "1796765702",
    "PREVIEW_SDK": "20261209",
    "USER": "android-build",
    "SDK_FINGERPRINT": "1f10a21c9358f4c23597cb994cf38e91",
    "UUID": "IHlS4O_rTD7P4bghTnYk2tP3g5UhG0hIbcn711vmdMg",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  }
}
```
Обов'язково використовуйте лише рядки в подвійних лапках.  
Блок вище та `module/COPG-VD.json.example` оновлюються з кожним випуском, безпосередньо з найновішого заводського образу Google.  

### Підтримання fingerprint в актуальному стані
`fingerprint-update.sh` завантажує цей файл і оновлює вашу конфігурацію, з WebUI (**Перевірити оновлення** / **Оновити зараз**) або самостійно **один раз за завантаження** (**Автооновлення JSON під час завантаження**, увімкнено за замовчуванням).  
* `/data/adb/COPG-VD/COPG-VD.json` оновлюється на місці, а попередній вміст зберігається поруч як `COPG-VD.json.bak`.  
* Переписуються лише поля build (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user). Усе інше, що ви налаштували, зберігається: додаткові ключі, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, інші об'єкти, порядок ключів і форматування.  
* Воно ніколи не йде назад: вихідний build, старіший за встановлений, відхиляється. Це
  звичайна справа (репозиторій може відставати від конфігурації, яку ви оновили вручну). Для завантажень
  використовується `curl`, якщо він є на пристрої, інакше busybox `wget` менеджера root, який не може
  перевіряти TLS-сертифікати: тому все завантажене несе підпис, який перевіряється першим, а
  кожне значення перевіряється перед використанням.  
* Якщо ваш профіль належить **іншому Pixel**, він оновлюється в межах власного каналу, знайденого за точною збіркою. Якщо пристрою чи збірки немає у списку (інші `BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT`), нічого не застосовується: fingerprint Pixel на іншому профілі гірший за старий fingerprint.  
* Під час завантаження воно працює у фоні та продовжує повторювати спроби протягом ~10 хвилин, бо wifi зазвичай ще не піднятий, коли завантаження завершується. Воно ніколи не затримує завантаження.  
* `resetprop` повторно застосовується одразу після оновлення, але `android.os.Build` записується модулем zygisk під час запуску zygote: **перезавантажте**, щоб нові значення дійшли до застосунків.  
* Журнал у `/data/adb/COPG-VD/update.log`.  

### Версія Android
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` і `CODENAME` описують **вашу ROM**, а не пристрій, який підміняється, тож за замовчуванням вони не змінюються. Якщо ви хочете, щоб застосунки бачили іншу версію, це вирішуєте ви за допомогою **Підміняти версію Android** на вкладці Пристрій, яка показує, що зробить кожен варіант, ще до перезавантаження.  
* Їх немає у вбудованій конфігурації, і оновлювач ніколи їх не записує.  
* Варіанти:  
  * **Ніколи** (за замовчуванням): використовується власна версія ROM.  
  * **До цієї ROM**: версія з профілю, якщо вона така сама або старіша. Версія, SDK і кодова назва застосовуються разом або не застосовуються взагалі: достатньо одного з них, решта заповнюється, а значення, які не відповідають одне одному, відхиляються.  
  * **Примусово**: версія і кодова назва точно як у профілі, навіть новіші за вашу ROM. Застосунки можуть помітити неузгоджені значення, а застосунки Google можуть падати. Залишається ввімкненим, доки ви це не зміните.  
* **Номер SDK ніколи не перевищує справжній**, хоч який варіант ви виберете: застосунки викликали б API, яких не існує, застосунки Google падають, і телефон перезавантажується по колу (**softloop**).  
* **Зміна скасовується сама.** Якщо телефон зі зміненою версією потрапляє в softloop або не завершує запуск, модуль повертається до **Ніколи**, і WebUI про це повідомляє. Натисніть **Повторити**, щоб спробувати ще раз.  
* Справжня версія читається з `/system/build.prop`, ніколи з `getprop`, бо це саме те, що цей модуль фальсифікує.  

### Аналіз
**Аналіз** у WebUI (або `fingerprint-update.sh analyze`) перевіряє конфігурацію в її поточному стані: версію щодо ROM, чи файл усе ще парситься (зламаний робить так, що модуль не підміняє **нічого**, і лише logcat про це каже), чи fingerprint узгоджується з полями навколо нього, ключі, які модуль не читає, дати, і чи властивості вже несуть те, що вимагає конфігурація.  

### WebUI
WebUI необов'язковий (усе можна редагувати безпосередньо в конфігурації JSON), але це простий спосіб керувати модулем. Він має шість вкладок: **Про модуль**, **Пристрій** (кожне поле, задане за станом, згруповане за категорією), **Підміна** (область та рушії), **Система** (групи resetprop), **Інструменти** (Аналіз, Перевірити оновлення, Оновити зараз, Отримати профіль Pixel, Резервна копія/Відновлення, автооновлення під час завантаження, живий журнал і Діагностика) і **Оновлення** (оновлення самого модуля). Усе, що йому потрібно, постачається всередині модуля, лише його функції оновлення звертаються до інтернету, коли ви ними користуєтеся.  
Якщо ви користувач Magisk, скористайтеся KsuWebUI від KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). Також можна скористатися WebUI-X Portable від MMRL (https://github.com/MMRLApp/WebUI-X-Portable/releases) або STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Налаштування в конфігурації
`COPG-VD.json` несе свої налаштування поруч із профілем, тож ваші вибори подорожують із резервною копією і можуть редагуватися вручну: `scope_mode`, перемикачі рушіїв, групи resetprop, `global_fields` та об'єкт `COPG-VD-Settings` (`resetprop`, `autoupdate`, `spoof_version`). Усе живе в цьому одному файлі: скрипти завантаження та WebUI читають налаштування просто з нього, тож ваші вибори переживають оновлення модуля. `"spoof_version": "force"` потребує ще й підтвердження, наданого у WebUI цього телефона, тож відновлення старої резервної копії не може ввімкнути його за вашою спиною.  

## Інкрементні оновлення (VDLU)

COPG-VD постачається з рушієм **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (вбудований у `module/vdlu/`): модуль оновлює себе сам, завантажуючи лише змінені файли (блоби з адресацією за вмістом + підписаний `manifest.json`), замість повторного завантаження всього `.zip`. Профіль **Hardened**: підпис ed25519 обовʼязковий, а зниження версії заблоковані, повний `.zip` залишається дійсним як запасний варіант.

- **`vdlu/`** (входить до zip): `update.sh` (рушій) + `vdlu-verify` + `config.default` + `keyring/` (відкритий ключ).
- **Стан** у `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), поза модулем, переживає повторну прошивку.
- **Тригер завантаження:** `post-fs-data.sh`, до zygote, COPG-VD має `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), тож нова `.so` готується та підмінюється, перш ніж zygote її відобразить.
- **WebUI:** панель **Оновлення** (`webroot/vdlu.js`) з індикатором прогресу та скасуванням.
- **Реліз:** див. `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, архівує manifest, `vdlu-gc` видаляє осиротілі блоби, пакетний push на Pages).

<!-- vd-docs -->
## Документація

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/uk-Home)**: повна документація, доступна онлайн.
- **[Посібник користувача](https://github.com/VD171/COPG-VD/wiki/uk-USER-GUIDE)**: встановлення, WebUI та щоденне використання.
- **[Довідник з конфігурації](https://github.com/VD171/COPG-VD/wiki/uk-CONFIGURATION)**: кожне налаштування у файлі конфігурації та що воно робить.
- **[Архітектура](https://github.com/VD171/COPG-VD/wiki/uk-ARCHITECTURE)** та **[Структура файлів](https://github.com/VD171/COPG-VD/wiki/uk-FILE-STRUCTURE)**: як працює спуфінг і де все розташоване.
- **[AI-агенти](https://github.com/VD171/COPG-VD/wiki/uk-AI-AGENTS)**: керуйте конфігурацією та оновлювачем без інтерфейсу.

<!-- /vd-docs -->

## Дивіться також

- **[VDBackup](https://github.com/VD171/VD-Backup)**: повне резервне копіювання та відновлення застосунків і даних з root-правами, повністю кероване з WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: автономний демон SSH з root-правами (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: ваші сервіси Google (RCS, Wallet, атестації Play Integrity), зчитуються на пристрої через root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: безпроблемний інсталятор з root-правами для окремих, пакетних і розділених APK в обхід магазину, з перемикачем перевірки Play Protect і підміною джерела встановлення.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: налагоджувач методів пристрою, який зчитує кожен елемент усіма методами, здатними його зчитати, і порівнює їх поряд.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: інкрементний рушій самооновлення без прошивки, вбудований у модулі KernelSU, APatch і Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: дім і каталог Android-екосистеми VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: набір даних відбитків `build.prop` пристроїв Pixel (форк [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: використовуйте Telegram як сховище об'єктів із крихітного Go CLI.

## Контакти

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/COPG-VD.4807698/
- **GitHub:** @VD171 https://github.com/VD171

## Ліцензія

**AGPL-3.0-or-later**: див. [LICENSE](LICENSE). COPG-VD: форк COPG від AlirezaParsi (Apache-2.0), зроблений VD171, переліцензований під GNU AGPL-3.0-or-later. МЕРЕЖЕВИЙ КОПІЛЕФТ: якщо ви запускаєте змінену версію, навіть як сервіс, ви зобов'язані надати її вихідний код. Сторонні компоненти зазначено в [NOTICE](NOTICE.md).

## Торгові марки

COPG-VD є незалежним, неофіційним проєктом. Він не пов'язаний із Google LLC, не схвалений і не спонсорований нею. "Google", "Google Play", "Pixel", "Android" та пов'язані назви й логотипи є торговими марками Google LLC. COPG-VD працює повністю на вашому пристрої.

## Теги

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Приєднуйтесь до каналу для оновлень:** @Priv8_VD https://t.me/Priv8_VD
