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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · 中文

---

# 配置参考

整个模块由一个文件驱动：`/data/adb/COPG-VD/COPG-VD.json`。WebUI 会为你写入它，但你也可以手动编辑。
一个随附的示例位于 `module/COPG-VD.json.example`。
这是唯一的事实来源。模块目录下的副本只是上一次开机所应用内容的记录。位于 `/data/adb/COPG-VD.json` 的旧版本遗留配置会被
自动移动到此目录中。模块自己的日志和状态（`update.log`、`update.state`、`version.state`）以及模块更新程序的
文件夹（`vdlu/`）也存放在这里。

规则：

- **字符串只使用双引号**，就像在 JSON 中一样。
- **每个字段都是可选的。** 未提供的字段会被跳过，并保留 ROM 自己的值。
- 手动编辑后运行 **分析**：一个无法解析的文件会使模块**什么都不**伪装，而只有 logcat 才
  会说明。

## 顶层键

| 键 | 类型 | 含义 |
|---|---|---|
| `scope_mode` | string | `playstore`（默认）、`global`、`whitelist` 或 `blacklist`。参见 [USER-GUIDE.md](USER-GUIDE.md)。 |
| `scope_whitelist` | array | 当 `scope_mode` 为 `whitelist` 时获得伪装的软件包。 |
| `scope_blacklist` | array | 当 `scope_mode` 为 `blacklist` 时被排除的软件包。 |
| `scope_playstore_targets` | array | 当 `scope_mode` 为 `playstore` 时获得伪装的进程。为空或缺失表示 Google Play 服务、它的 unstable 进程和 Play 商店。 |
| `COPG-VD` | object | 配置文件：要呈现的 Build 字段（见下文）。 |
| `COPG-VD-Delete` | array | 要移除而非设置的字段名（Build 字段变为 null；属性则用 `resetprop --delete` 移除）。 |
| `COPG-VD-Settings` | object | 随配置文件一起携带的模块设置（见下文）。 |
| `motor_jni` | bool | Build 字段引擎（重写 `android.os.Build.*`）。默认 `true`。 |
| `motor_prop_hook` | bool | 按进程属性引擎（净室属性重映射）。仅当 `prop_method` 为 `mmap` 时运行。 |
| `prop_method` | string | `off`（默认）或 `mmap`。为 `off` 时属性引擎什么都不做。 |
| `resetprop` | object | 设备范围的属性组：`{ "enabled": true, "grupos": { "identity": true } }`。这些组是 `identity`、`version`、`boot_state`、`selinux_bootmode`、`adb_usb`、`anti_emulator` 和 `cleanup`。未列出的组为开启。 |
| `motor_drm` | bool | DRM / Widevine 引擎。默认 `false`。 |
| `drm_targets` | array | 无论 `scope_mode` 如何都获得 DRM 伪装的应用。空 = 遵循作用范围。 |
| `global_fields` | array | 即使在有范围限制的模式下也在设备范围内应用的 Build 字段，仅用于一致性安全的字段。 |
| `process_overrides` | object | 按进程的字段覆盖：`{ "process.name": { "FIELD": "value" } }`。一个条目也涵盖该应用的子进程。 |
| `verbose_logs` | bool | 用于调试的额外 logcat 细节。默认 `false`。 |

## `COPG-VD` 配置文件对象

每一个条目都是呈现给目标进程的一个设备字段。常见的有：

| 组 | 字段 |
|---|---|
| Identity | `BRAND`、`DEVICE`、`MANUFACTURER`、`MODEL`、`PRODUCT`、`FINGERPRINT`、`BOARD`、`HARDWARE` |
| Build id | `DISPLAY`、`ID`、`INCREMENTAL`、`TIMESTAMP`、`HOST`、`USER`、`BOOTLOADER`、`ODM_SKU`、`SKU` |
| Attestation | `SECURITY_PATCH`、`FIRST_API_LEVEL`、`UUID`、`SDK_FINGERPRINT` |
| Version（特殊） | `ANDROID_VERSION`、`SDK_INT`、`SDK_FULL`、`CODENAME`、`PREVIEW_SDK` |

`*_FOR_ATTESTATION` Build 字段（`BRAND_FOR_ATTESTATION`、`DEVICE_FOR_ATTESTATION`、
`MANUFACTURER_FOR_ATTESTATION`、`MODEL_FOR_ATTESTATION`、`PRODUCT_FOR_ATTESTATION`）不是独立的键：
它们始终镜像普通字段，因此两者永远不会不一致。`TYPE` 和 `TAGS` 始终呈现为 `user` 和 `release-keys`。

> **version 组是特殊的。** `ANDROID_VERSION`、`SDK_INT`、`SDK_FULL` 和 `CODENAME` 描述的是你
> 的 ROM，而不是被伪装的设备。它们不在随附的配置文件中，只有在
> `COPG-VD-Settings.spoof_version` 允许时才会应用。SDK 编号绝不会超过 ROM 的值，因为那会使手机软循环。
> 参见 [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap)。

### 字段状态

| 状态 | 做法 | 结果 |
|---|---|---|
| Set | `"KEY": "value"` | 写入该值。 |
| Empty | `"KEY": ""` | 写入一个空值。 |
| Delete | 名称在 `"COPG-VD-Delete": [ ... ]` 中 | 移除该字段。 |
| Skip | 不写入该键 | 保留 ROM 自己的值。 |

### DRM

`DRM_SECURITY_LEVEL`（`L1` 或 `L3`）是当 `motor_drm` 开启时报告的 Widevine 级别。

## `COPG-VD-Settings`

随配置文件一起携带的设置，因此备份会带上你的选择。

| 键 | 类型 / 取值 | 含义 |
|---|---|---|
| `resetprop` | bool | 设备范围的 resetprop 引擎是否运行。 |
| `autoupdate` | bool | `fingerprint-update.sh` 是否每次开机运行一次。默认开启。 |
| `lang` | 语言代码 | 上次在 WebUI 中选择的语言。 |
| `spoof_version` | `never` / `rom` / `force` | Android 版本组如何应用。`never` 是默认值。`rom` 应用相同或更旧的版本，四个字段要么全部一起应用，要么都不应用。`force` 按所写内容应用版本和代号，并且还需要在该手机的 WebUI 中进行过确认。SDK 绝不会超过 ROM 的值。 |

## `global_fields`

此列表中的 Build 字段即使在有范围限制的模式下也会在设备范围内应用，以使某个值在各处保持一
致。只将它用于一致性安全的字段: security patch 是常用的那一个。**绝不要**把 identity 或
Android 版本组放在这里。

```json
"global_fields": ["SECURITY_PATCH"]
```

## 模块更新程序

模块自身的更新程序把自己的设置保存在 `/data/adb/COPG-VD/vdlu/config` 中，每行一个
`key=value`。**更新** 标签页会为你写入它。

| 键 | 默认值 | 含义 |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | 从哪里读取已签名的更新订阅源。 |
| `channel` | `stable` | 跟随哪一条发布线。 |
| `auto_on_reboot` | `1` | 每次开机时查找新版本。已经在进行中的更新无论如何都会完成。 |
| `auto_on_webui_open` | `1` | WebUI 打开时查找新版本。 |
| `net_policy` | `any` | 自动检查可以使用哪些网络。 |
| `boot_retry_minutes` | `1440` | 在还没有网络时，一次开机会持续尝试多久。 |
| `profile`、`pubkey_dir`、`key_id` | `hardened`、`keyring`、`vd-2026` | 订阅源的验证方式。保持原样即可：没有正确的密钥，每次更新都会被拒绝。 |

缺失的 `source`、`channel`、`key_id` 或 `boot_retry_minutes` 会在开机时被补回。两个 `auto_*`
开关由你选择，绝不会被恢复。

## 示例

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

> _本文档由 Claude (Anthropic) 生成，并由 VD171 维护。欢迎修正和改进；请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。_
