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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · 中文

---

# 文件结构

仓库（repository）中各部分的位置。

```
COPG-VD/
├── zygisk/                     # 原生源码（按 ABI 构建为 libspoof.so）
│   ├── spoof_module.cpp        # Zygisk 模块：作用范围、引擎、配置
│   ├── prop_virtualizer.cpp    # 净室的按进程属性重映射（prop hook）
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendored（AOSP）
│   ├── jsmn.h                  # vendored JSON 解析器（MIT）
│   └── CMakeLists.txt
│
├── module/                     # 可刷入的模块
│   ├── module.prop             # id、name、version、versionCode、updateJson
│   ├── customize.sh            # 安装时的设置
│   ├── service.sh              # 开机：应用设备范围的 resetprop 各组
│   ├── post-fs-data.sh         # pre-zygote: VDLiveUpdate (VDLU) boot trigger + staged .so swap
│   ├── uninstall.sh            # 移除模块及其临时状态
│   ├── fingerprint-update.sh   # 配置文件获取器 + Analyze
│   ├── sepolicy.rule           # 让被注入的进程能读取配置
│   ├── update.json             # 应用内更新程序清单
│   ├── COPG-VD.json.example     # 一份有文档说明的示例配置
│   ├── zygisk/<abi>.so         # 已构建的库（打包时由 CI 添加）
│   ├── META-INF/               # 安装器桩（stub）
│   ├── system/                 # 挂载进系统的文件
│   ├── vdlu/                   # VDLU self-updater (flashless incremental)
│   │   ├── update.sh  vdlu-verify     # engine + ed25519-mini signature check
│   │   ├── config.default  baseline.json   # profile + signed install seed
│   │   ├── keyring/vd-2026.pub         # release pubkey (raw 32 bytes)
│   │   └── verify/<abi>/ed25519-mini   # embedded verifier (device ABI kept on install)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── marked.min.js  icon.png
│       └── lang/               # en.js + en.json + 20 个 <code>.json 翻译
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # 构建 + 发布（workflow_dispatch）
│   │   ├── update-json.yml      # 每日配置文件刷新
│   │   └── wiki-sync.yml        # 将 docs/ 镜像进 GitHub wiki
│   └── scripts/
│       ├── version.sh           # 版本的唯一来源（module.prop）
│       ├── gen_wiki.sh          # 从 docs/ 渲染 wiki
│       └── update_copg_json.py  # 每日刷新辅助脚本
│
├── tools/                      # documentation and i18n maintenance scripts
│   ├── fix-switchers.py        # set the language switcher on every doc
│   ├── fix-links.py            # normalize cross-doc links per location
│   ├── readme-docs.py          # refresh the README documentation section
│   └── sync-docs-example.py    # keep the docs example on the shipped profile
│
├── docs/                       # 文档（本文件夹）
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md
│   └── <code>/                 # 同样的文档，20 种语言各一份
│
├── README.md + README.<code>.md   # 21 种语言
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
└── screenshots/                # README 使用的图片
```

## 运行时配置（不在仓库中）

设备上的 `/data/adb/COPG-VD/` 是模块自己的目录：`COPG-VD.json` 保存配置文件和设置（参见
[CONFIGURATION.md](CONFIGURATION.md)），还有 `update.log`、`update.state` 和 `update.status`。配置文件从不提交；`module/COPG-VD.json.example` 是模板。

<!-- doc-footer -->

---

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进；请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
