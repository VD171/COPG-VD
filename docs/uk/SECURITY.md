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

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · [Français](../fr/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Svenska](../sv/SECURITY.md) · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · Українська · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# Політика безпеки

COPG-VD працює від root і впроваджується в процеси застосунків через Zygisk. Ми
ставимося до безпеки серйозно.

## Повідомлення про вразливість

- **Site:** https://vd171.ru
- **Site:** https://vd.priv8.ru
- **Site:** https://vd171.github.io/VD-Modules/
- **Source:** https://github.com/VD171/COPG-VD
- **Issues:** https://github.com/VD171/COPG-VD/issues
- **GitHub:** [@VD171](https://github.com/VD171)
- **XDA-Developers:** [@VD171](https://xdaforums.com/m/vd171.4699873/)
- **XDA thread:** https://xdaforums.com/t/COPG-VD.4807698/
- **Telegram:** [@VD_Priv8](https://t.me/VD_Priv8)
- **Channel:** [@Priv8_VD](https://t.me/Priv8_VD)
- **Discord:** [@VD.Priv8](https://discord.com/users/1296831918989639721)
- **E-mail:** vd.priv8@pm.me

Додайте чіткий опис і, якщо можливо, кроки для відтворення. Ми відповімо щойно
зможемо та згадаємо вас у подяках, якщо ви цього бажаєте.

## Зауваження щодо області дії

- Конфігурація зберігається в `/data/adb/COPG-VD/COPG-VD.json`, доступному для читання лише
  root. Модуль читає її з впровадженого процесу через власне правило SELinux, яке він
  сам постачає, вона не містить жодних облікових даних чи паролів.
- Хуки підміни під'єднані до живих застосунків і мають перевірки на null, тож
  некоректний профіль деградує плавно, а не роняє застосунок.
- Немає **жодної телеметрії**. Мережу використовують лише функції оновлення, кожну з яких
  можна вимкнути: оновлення профілю під час завантаження (файл із цього репозиторію), необов'язкове
  отримання профілю Pixel з
  [github.com/VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)
  і власний оновлювач модуля (стрічка за адресою `vd171.github.io/VD-Modules`). Усе завантажене
  надходить через HTTPS, і його підпис перевіряється перед використанням.
- Кожен попередньо зібраний бінарник і бібліотека простежуються до зафіксованого
  публічного upstream і збираються в CI з вихідного коду, який ви можете перевірити.

<!-- doc-footer -->

---

> _Ця документація створена за допомогою Claude (Anthropic) і підтримується VD171. Виправлення та покращення вітаються, див. [CONTRIBUTING.md](CONTRIBUTING.md)._
