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

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · [Français](../fr/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Svenska](../sv/SECURITY.md) · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · 中文

---

# 安全策略

COPG-VD 以 root 身份运行，并通过 Zygisk 注入到应用进程中。我们认真对待安全。

## 报告漏洞

- **网站：** https://vd171.ru
- **网站：** https://vd.priv8.ru
- **网站：** https://vd171.github.io/VD-Modules/
- **Source：** https://github.com/VD171/COPG-VD
- **Issues：** https://github.com/VD171/COPG-VD/issues
- **GitHub：** [@VD171](https://github.com/VD171)
- **XDA-Developers：** [@VD171](https://xdaforums.com/m/vd171.4699873/)
- **XDA 主题帖：** https://xdaforums.com/t/COPG-VD.4807698/
- **Telegram：** [@VD_Priv8](https://t.me/VD_Priv8)
- **Channel：** [@Priv8_VD](https://t.me/Priv8_VD)
- **Discord：** [@VD.Priv8](https://discord.com/users/1296831918989639721)
- **电子邮件：** vd.priv8@pm.me

请附上清晰的描述，如果可能，附上复现步骤。我们会尽快回复，并在你愿意时给予你署名致谢。

## 范围说明

- 配置位于 `/data/adb/COPG-VD/COPG-VD.json`，仅 root 可读。模块通过它自己附带的一条专用 SELinux 规则
  从被注入的进程中读取它；它不保存任何凭据或口令。
- 伪装 hook 附着在运行中的应用上，并做了空值检查，因此一个格式错误的配置文件会优雅降级，而
  不是使应用崩溃。
- **没有遥测**。只有更新功能会使用网络，而且每一项都可以关闭：开机时的配置文件刷新
  （来自本仓库的一个文件）、从
  [github.com/VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)
  可选地获取 Pixel 配置文件，以及模块自身的更新程序（位于 `vd171.github.io/VD-Modules` 的订阅源）。
  下载的一切都通过 HTTPS 传输，并在使用前校验其签名。
- 每一个预构建的二进制文件和库都可追溯到一个被固定（pinned）的公开上游，并在 CI 中从你可以
  检查的源码构建。

<!-- doc-footer -->

---

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进；请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
