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
  <b>一个设备伪装器：它会重写设备的 fingerprint 和 build，让应用看到你选择的设备，而不是真实的设备。</b><br>
  它运行在 Zygisk（KernelSU、APatch 或 Magisk）之上，并且默认将伪装范围限定在 Google Play 栈: 一个比 PlayIntegrityFix 更轻量、更稳健的替代方案。
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/zh-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/zh-USER-GUIDE">用户指南</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/zh-CONFIGURATION">配置参考</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/zh-ARCHITECTURE">架构</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/zh-FILE-STRUCTURE">文件结构</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/zh-AI-AGENTS">AI 智能体</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · 中文

<p align="center">
  <img src="docs/screenshots/zh/device.png" width="24%" alt="Device"> <img src="docs/screenshots/zh/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/zh/system.png" width="24%" alt="System"> <img src="docs/screenshots/zh/tools.png" width="24%" alt="Tools">
</p>

---

## 为什么

当应用看到的设备不是一台干净、经过认证的手机时，它们越来越多地拒绝运行，或悄悄降级：Play Integrity、DRM 等级以及应用特定的设备检查都会读取 build fingerprint 和系统属性。COPG-VD 重写这一身份，让应用看到一台一致的 Pixel（或你配置的任意设备），而不是你真实的设备。有了可用的 fingerprint，你通常不需要 PlayIntegrityFix 或 GooglePhotosUnlimited：它是一个更轻量、更稳健的替代方案，并且默认将伪装范围限定在 Google Play 栈内，从而不影响系统的其余部分。

## 功能

- **范围控制：** 将伪装的身份仅投送到 Google Play 栈（默认）、整台设备、一个 whitelist，或除 blacklist 之外的所有内容。在限定范围的模式下，Zygisk 按进程投送身份，因此它绝不会通过全局属性泄露。
- **独立引擎：** Build 字段（用 JNI 重写 `android.os.Build.*`）、按进程的 clean-room 属性 hook（无 function hook）、分组的 `resetprop`，以及一个可选的 DRM / Widevine 等级（L1 或 L3），带有自己的目标列表。每一项都可以关闭。
- **逐字段控制：** 每个 Build 字段都可以设置、清空、删除或跳过，并通过 `global_fields` 列表处理那些必须在全设备范围内保持一致的值。
- **始终最新的 fingerprint：** 包内自带一个 Pixel 配置文件，并在每次启动时从最新的 Google 出厂镜像自我刷新一次；你也可以从 WebUI 获取另一个 Pixel 配置文件。它绝不降级，并会拒绝用于其他设备的配置文件。
- **安全的 Android 版本策略：** 在任何策略下，SDK 都绝不会被提升到高于你真实的 framework（提升它只会让手机 softloop）。
- **Analyze：** 将配置与你的 ROM 和 props 进行核对，并在任何不一致的内容到达应用之前将其标记出来。
- **WebUI：** 五个标签页用于驱动一切；它们在本地运行，只有更新功能会在你使用时联网。配置文件承载所有设置，因此它们能在模块更新后保留下来。
- **增量自我更新（VDLU）** 以及一个**四 ABI** 的原生库（arm64-v8a, armeabi-v7a, x86, x86_64）。

## AI 智能体

COPG-VD 可以无界面脚本化驱动：整个模块由一个 JSON 文件（`/data/adb/COPG-VD/COPG-VD.json`）和单一的 shell 入口点 `fingerprint-update.sh` 驱动，带有稳定的动词（`check`、`apply`、`analyze`、`fetch-index`、`fetch <path>` 等）。以 root 身份运行的智能体可以读写配置，并驱动 WebUI 能做的每一个操作，而无需 scrape WebUI。参见 [docs/AI-AGENTS.md](docs/zh/AI-AGENTS.md)。来自 AI 的补丁与其他任何补丁一样，接受同样的审查标准。

## 安装

在 KernelSU、APatch 或 Magisk 中刷入 zip 并重启。随附的 Pixel 配置文件会立即对目标应用进行伪装。安装程序会运行一个 `.sha256` 完整性门禁，并在 zip 损坏或被截断时中止（在没有校验和工具的环境中会安全跳过）。需要通过 KernelSU、APatch 或 Magisk 提供的 Zygisk，以及 root。

## 安全

伪装仅在用户侧进行：COPG-VD 绝不会把 SDK 提升到高于你真实的 framework，保持制造商与配置文件其余部分一致，并从 `/system/build.prop` 读取真实版本，而绝不从它所伪造的属性中读取。自我更新程序需要有效的 ed25519 签名并拒绝降级；除了那些选择性的更新获取之外，WebUI 不发出任何网络请求。请按照 [SECURITY.md](docs/zh/SECURITY.md) 报告问题。

## 构建

始终是 release，绝不是 debug。原生库和范围辅助程序在 CI 中为全部四个 ABI 构建；release 工作流组装可刷入的 zip，为每个文件写入 `.sha256` 伴随文件，重新生成已签名的 VDLU 基线，并以 `github-actions[bot]` 身份发布。参见 [CONTRIBUTING.md](docs/zh/CONTRIBUTING.md)。

## 如何使用？
安装模块，重启，随附的配置文件（一台 Pixel）就会对目标应用进行伪装。有了可用的 fingerprint，你就不需要 PlayIntegrityFix 或 GooglePhotosUnlimited。  
一切都在 `/data/adb/COPG-VD/COPG-VD.json` 中配置，或通过 WebUI 配置。所有字段均为可选: 未提供的字段会被跳过。  

### Scope: 谁会看到伪装
`scope_mode` 决定哪些进程获得伪装的身份。在限定范围的模式下，身份由 Zygisk 逐进程交付，不会通过 global properties 泄露给系统的其余部分。  
* **Google Play**（`playstore`，默认）: 仅限 Play 栈（Google Play services、其 unstable 进程和 Play Store）。  
* **Global**: 整台设备；每个进程都能看到它。  
* **Whitelist**: 仅限 `scope_whitelist` 中的应用。  
* **Blacklist**: 除 `scope_blacklist` 中的应用之外的每个应用。  

### Engines: 伪装如何交付
每一个都是独立的，都可以关闭：  
* **Build fields (JNI)**: 在目标进程中重写 `android.os.Build.*`。  
* **Property hook**: 向目标进程呈现伪装的系统属性（对属性区域进行逐进程的 clean-room 重映射，不 hook 函数）。  
* **resetprop**: 重写系统属性，按组管理：identity、version、boot state、SELinux、adb/usb、anti-emulator 以及一次清理。在限定范围的模式下，identity 和 version 组不纳入设备范围的 resetprop（由 Zygisk 逐进程交付）；boot/lock/SELinux 组保持 global。  
* **DRM / Widevine**（默认关闭）: 向读取它的应用报告所选的 Widevine 安全级别，L1 或 L3。默认情况下它跟随上方的范围；设置 `drm_targets`（一个应用列表）可将 DRM 伪装仅应用于那些应用，独立于 `scope_mode`: 即使某个被列出的应用在主范围之外，模块也会仅为 DRM hook 保持在该应用中加载。为空或缺省表示跟随范围。（需要有范围的模式，非 Global。）  

### Fields: set、empty、delete 或 skip
在 `COPG-VD` 对象内部，每个 Build 字段有四种状态：  
* **Set**: `"KEY": "value"` 写入该值。  
* **Empty**: `"KEY": ""` 写入一个空值。  
* **Delete**: 在顶层的 `"COPG-VD-Delete": [ ... ]` 中列出该键以移除它（Build 字段变为 null，属性通过 `resetprop --delete` 移除）。  
* **Skip**: 完全不写该键；保留 ROM 自身的值。  

`"global_fields": [ ... ]` 列表会在设备范围内应用所列出的 Build 字段，即使在限定范围的模式下也是如此，以便让某个值在各处保持一致: 仅适用于对一致性安全的字段（例如 security patch），绝不用于 identity，也绝不用于 Android 版本组。  

### Example JSON config file
`/data/adb/COPG-VD/COPG-VD.json`
```json
{
  "Instructions": "Use strings on double-quotes only.",
  "Instructions": "All fields are OPTIONAL. If some field is not provided, it will be skipped.",
  "Strings extracted from": "https://dl.google.com/developers/android/CANARY/images/factory/tegu_beta-zp11.261016.008-factory-28d56d15.zip",
  "scope_mode": "playstore",
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": [],
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261016.008/16754936:user/release-keys",
    "PRODUCT": "tegu_beta",
    "BOOTLOADER": "unknown",
    "BOARD": "tegu",
    "HARDWARE": "tegu",
    "DISPLAY": "ZP11.261016.008",
    "ID": "ZP11.261016.008",
    "HOST": "e4df75f83a59",
    "INCREMENTAL": "16754936",
    "TIMESTAMP": "1793211232",
    "PREVIEW_SDK": "20261104",
    "USER": "android-build",
    "SDK_FINGERPRINT": "ee82a872870173d77e68050e21a2bcbf",
    "UUID": "FjWvtSORkI0sEwekaPz2s30gqV5vWP_EZHFtBiXzboc",
    "SECURITY_PATCH": "2026-11-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  }
}
```
请务必只使用双引号包裹的字符串。  
上面的代码块以及 `module/COPG-VD.json.example` 由 [Update COPG-VD.json](.github/workflows/update-json.yml) 工作流每天刷新，直接取自最新的 Google 工厂镜像。  

### 保持 fingerprint 为最新
`fingerprint-update.sh` 会拉取该文件并更新你的配置，既可以从 WebUI（**Check Update** / **Update Now**），也可以自行在**每次开机执行一次**（**Auto-update JSON on boot**，默认开启）。  
* `/data/adb/COPG-VD/COPG-VD.json` 会就地更新，之前的内容会保留在它旁边，命名为 `COPG-VD.json.bak`。  
* 只有 build 字段会被重写（fingerprint、ID、incremental、timestamp、安全补丁、SDK、UUID、host、user）。你自定义的其他一切都会被保留：额外的键、`scope_mode`、`BOOTLOADER`/`BOARD`/`HARDWARE`、其他对象、键的顺序和格式。  
* 它绝不会倒退：比已安装版本更旧的上游 build 会被拒绝。这是常见情况（仓库可能落后于你手动更新的配置），同时也是在 Android 上最重要的防护，因为 Android 上唯一可用的下载器是 busybox `wget`，它无法验证 TLS 证书: 出于同样的原因，每个值在使用前都会经过校验。  
* 如果你的配置文件伪装的是**另一台设备**（不同的 `BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT`），则不会应用任何内容: 在另一份配置上套用 Pixel 的 fingerprint 比用旧的 fingerprint 更糟。  
* 开机时它在后台运行，并会持续重试约 10 分钟，因为开机完成时 wifi 通常还没就绪。它绝不会拖慢开机。  
* `resetprop` 会在更新后立即重新应用，但 `android.os.Build` 是在 zygote 启动时由 zygisk 模块写入的：请**重启**以使新值传达到各应用。  
* 日志位于 `/data/adb/COPG-VD/update.log`。  

### Android 版本: 以及为什么不对其进行伪装
`ANDROID_VERSION`、`SDK_INT`、`SDK_FULL` 和 `CODENAME` 描述的是**你的 ROM**，而不是被伪装的设备。告诉应用 SDK 比框架实际版本更新，会使它们调用并不存在的 API：Google 的应用崩溃，手机重启，然后一切重新开始。开机本身是能完成的，所以这是一种 **softloop**，而且开机日志里不会显示任何东西。  
* 它们不在随附的配置中，更新程序也绝不会写入它们。  
* WebUI 中的 **Spoof Android version** 决定它们是否会被应用：  
  * **Never**（默认）: 使用 ROM 自身的版本。  
  * **Up to this ROM**: 仅应用不超过它的部分，实际上意味着降低 SDK。  
  * **Force**: 完全按照配置的要求强制设置其他版本字段，但即使在这里 SDK 仍会被限制在你 ROM 的值（把 SDK 提到高于真实框架只会导致 softloop，没有任何正当用途），因此自 v6.19 起 **Force 不再导致 softloop**。  
* 真实版本是从 `/system/build.prop` 读取的，绝不从 `getprop` 读取: 因为那正是本模块所伪造的东西。  

### Analyze
WebUI 中的 **Analyze**（或 `fingerprint-update.sh analyze`）会审查当前状态下的配置：版本与 ROM 的对比、文件是否仍能被解析（损坏的文件会使模块**什么都不**伪装，而且只有 logcat 会提示）、fingerprint 是否与周围字段一致、模块不读取的键、日期，以及这些 prop 是否已经携带了配置所要求的值。  

### WebUI
WebUI 是可选的 (一切都可以直接在 JSON 配置文件中编辑) 但它是驱动模块的便捷方式。它有五个标签页：**About**、**Device**（每个字段，按状态设置，按类别分组）、**Spoofing**（scope 和 engines）、**System**（resetprop 组）以及 **Tools**（Analyze、Check Update、Update Now、Backup/Restore 以及开机自动更新）。它所需的一切都随模块一起打包；只有它的更新功能会在你使用时联网。  
如果你是 Magisk 用户，请使用 KOW 的 KsuWebUI(https://github.com/KOWX712/KsuWebUIStandalone/releases)。 你也可以使用 MMRL 的 WebUI-X Portable(https://github.com/MMRLApp/WebUI-X-Portable/releases)或 STingerLab-SN(https://github.com/dnascorpionofficial/STingerLab-Store/releases)。  

### 配置中的设置
`COPG-VD.json` 将其设置放在配置文件旁边，这样你的选择会随备份一起保存，也可以手动编辑：`scope_mode`、各 engine 开关、resetprop 组、`global_fields`，以及一个 `COPG-VD-Settings` 对象（`resetprop`、`autoupdate`、`spoof_version`）。一切都保存在这一个文件中: 开机脚本和 WebUI 都直接从中读取设置，因此你的选择能在模块更新后保留下来。`"spoof_version": "force"` 会从文件中被拒绝并降级：恢复旧备份不得在你不知情的情况下重新启用它。  

## 增量更新 (VDLU)

COPG-VD 内置 **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** 引擎（随附于 `module/vdlu/`）：模块只获取发生变化的文件（内容寻址的 blob + 已签名的 `manifest.json`）来自我更新，而不是重新下载整个 `.zip`。**Hardened** 配置：ed25519 签名是强制的，且降级被阻止；完整的 `.zip` 仍作为回退保持有效。

- **`vdlu/`**（随 zip 一起提供）：`update.sh`（引擎）+ `vdlu-verify` + `config.default` + `keyring/`（公钥）。
- **状态** 位于 `/data/adb/COPG-VD/vdlu/`（config/journal/blobs/staged/rollback）- 在模块之外，重新刷入后仍然保留。
- **启动触发器：** `post-fs-data.sh`，在 zygote 之前，COPG-VD 带有 `zygisk/*.so` + `sepolicy.rule`（REBOOT-hard），因此新的 `.so` 会在 zygote 映射它之前被暂存并替换。
- **WebUI：** 一个带有进度提示和取消功能的 **Updates** 面板（`webroot/vdlu.js`）。
- **发布：** 参见 `module/vdlu/RELEASE.md`（`vdlu-pack` + `vdlu-sign`，归档 manifest，`vdlu-gc` 清理孤立的 blob，批量推送到 Pages）。

<!-- vd-docs -->
## 文档

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/zh-Home)**: 完整文档，可在线浏览。
- **[用户指南](https://github.com/VD171/COPG-VD/wiki/zh-USER-GUIDE)**: 安装、WebUI 以及日常使用。
- **[配置参考](https://github.com/VD171/COPG-VD/wiki/zh-CONFIGURATION)**: 配置文件中的每一项设置及其作用。
- **[架构](https://github.com/VD171/COPG-VD/wiki/zh-ARCHITECTURE)** 和 **[文件结构](https://github.com/VD171/COPG-VD/wiki/zh-FILE-STRUCTURE)**: 欺骗如何工作以及各文件的位置。
- **[AI 智能体](https://github.com/VD171/COPG-VD/wiki/zh-AI-AGENTS)**：无界面地驱动配置和更新程序。

<!-- /vd-docs -->

## 另请参阅

- **[VDBackup](https://github.com/VD171/VD-Backup)**: 以 root 权限完整备份和恢复应用与数据，全部通过 WebUI 操作。
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: 一个独立的 root SSH 守护进程（Dropbear）。
- **[VDGoogle](https://github.com/VD171/VD-Google)**: 你的 Google 服务（RCS、Wallet、Play Integrity 认证），在设备上通过 root 读取。
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: 一款顺畅的 root 侧载安装器，支持单个、批量和分割 APK，带 Play Protect 验证器开关和安装来源伪装。
- **[VDInfos](https://github.com/VD171/VD-Infos)**: 一款设备方法调试器，用每一种能读取某项数据的方法读取它，并将结果并排比较。
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: 一个嵌入 KernelSU、APatch 和 Magisk 模块的免刷机增量自更新引擎。
- **[VDModules](https://github.com/VD171/VD-Modules)**: VD171 的 Android 生态系统的家园与目录。
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: 一个 Pixel `build.prop` 指纹数据集（[@T3SL4](https://github.com/0x11DFE) 的分支）。
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: 通过一个小巧的 Go CLI 把 Telegram 用作对象存储。

## 联系方式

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

## License

**AGPL-3.0-or-later**: 参见 [LICENSE](LICENSE)。COPG-VD 是 VD171 对 AlirezaParsi 原始 COPG（Apache-2.0）的一个 fork，以 GNU AGPL-3.0-or-later 重新授权。网络著佐权（Copyleft）：即使作为服务运行修改后的版本，你也必须提供其源代码。

## Trademarks

COPG-VD 是一个独立的、非官方的项目。它与 Google LLC 没有任何从属关系，未获其认可，也未受其赞助。“Google”、“Google Play”、“Play Integrity”、“Pixel”、“Android”以及相关名称和徽标均为 Google LLC 的商标。COPG-VD 完全在你的设备上运行。

## Tags

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrity` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **加入频道以获取更新：** @Priv8_VD https://t.me/Priv8_VD
