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
├── zygisk/                     # 原生源码 (编译进 libspoof.so，按 ABI)
│   ├── spoof_module.cpp        # Zygisk 模块：作用域、引擎、配置
│   ├── version_rule.hpp        # Android 版本规则，与 module/version.sh 相同
│   ├── prop_virtualizer.cpp    # 洁净室式的逐进程属性重映射 (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # 内嵌引入 (AOSP)
│   ├── jsmn.h                  # 内嵌引入的 JSON 解析器 (MIT)
│   ├── zygisk.hpp              # Zygisk API 头文件
│   └── CMakeLists.txt
│
├── module/                     # 可刷入的模块
│   ├── module.prop             # id、名称、版本、versionCode、updateJson
│   ├── customize.sh            # 安装时的设置
│   ├── service.sh              # 启动：应用设备级的 resetprop 分组
│   ├── post-fs-data.sh         # zygote 之前：Android 版本决策、VDLU 启动触发 + 暂存 .so 替换
│   ├── uninstall.sh            # 移除模块及其临时状态
│   ├── fingerprint-update.sh   # 配置档案获取器 + Analyze
│   ├── version.sh              # Android 版本策略：规则以及每次启动的决定
│   ├── sepolicy.rule           # 让被注入的进程读取配置
│   ├── update.json             # 应用内更新器清单
│   ├── COPG-VD.json.example     # 带文档说明的示例配置
│   ├── COPG-VD.json.example.sig # 示例配置的签名
│   ├── .vd/sha256-gate.sh      # 安装时对 zip 的完整性检查
│   ├── zygisk/<abi>.so         # 已构建的库 (打包时由 CI 添加)
│   ├── etc/copgvd_scope.dex    # 已构建的应用列表辅助程序 (打包时由 CI 添加)
│   ├── META-INF/               # 安装器 stub
│   ├── system/                 # 挂载进系统的文件
│   ├── vdlu/                   # VDLU 自更新器 (免刷机增量)
│   │   ├── update.sh  vdlu-verify     # 引擎 + ed25519-mini 签名校验
│   │   ├── config.default  baseline.json   # 配置档案 + 签名的安装种子
│   │   ├── keyring/                    # 各发布版本与配置源的公钥 (原始 32 字节)
│   │   └── verify/<abi>/ed25519-mini   # 内嵌校验器 (安装时保留设备 ABI)
│   └── webroot/                # WebUI 界面
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # 自托管字体
│       ├── lang/               # en.js + en.json + 21 份 <code>.json 翻译
│       └── vdlu-i18n/
│
├── dex/                        # 应用和进程列表辅助工具（构建到 module/etc）
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # 构建 + 发布 (workflow_dispatch)
│   │   ├── ci.yml               # 每次 push 和 pull request 时的检查
│   │   ├── update-json.yml      # 手动预览最新的配置文件
│   │   ├── refresh-release-notes.yml  # 重写已发布版本的说明
│   │   └── wiki-sync.yml        # 将 docs/ 镜像到 GitHub wiki
│   └── scripts/
│       ├── version.sh           # 版本的唯一来源 (module.prop)
│       ├── gen_wiki.sh          # 从 docs/ 生成 wiki
│       └── update_copg_json.py  # 更新随附配置文件的辅助脚本
│
├── tests/                      # 版本规则测试与属性钩子探测
│
├── tools/                      # 文档与 i18n 维护脚本
│   ├── fix-switchers.py        # 为每个文档设置语言切换器
│   ├── fix-links.py            # 按位置规范化跨文档链接
│   ├── readme-docs.py          # 刷新 README 的文档章节
│   ├── sync-docs-example.py    # 使文档示例与随附的配置档案保持一致
│   ├── doc-footer.py           # 为每个文档设置页脚
│   └── screenshots/            # 截取 WebUI 截图
│
├── docs/                       # 文档 (此文件夹)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # 21 种语言中每一种的相同文档
│   ├── screenshots/<code>/     # 各语言的 WebUI
│   └── _tree-comments/         # 此目录树中注释的翻译
│
├── README.md + README.<code>.md   # 22 种语言
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # README 使用的图片
```

## 运行时配置（不在仓库中）

设备上的 `/data/adb/COPG-VD/` 是模块自己的目录：`COPG-VD.json` 保存配置文件和设置（参见
[CONFIGURATION.md](CONFIGURATION.md)），还有 `update.log`、`update.state` 和 `update.status`、每次开机的 Android 版本决策（`version.state`，以及适用时的
`version.trial`、`version.tripped` 和 `.force`）、之前的配置（`COPG-VD.json.bak`）和模块更新程序的文件夹（`vdlu/`）。配置文件从不提交；`module/COPG-VD.json.example` 是模板。

<!-- doc-footer -->

---

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进；请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
