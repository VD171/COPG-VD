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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · 日本語 · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# 設定リファレンス

モジュール全体は 1 つのファイル `/data/adb/COPG-VD/COPG-VD.json` によって駆動されます。WebUI があなたの
代わりにこれを書き込みますが、手で編集することもできます。同梱の例は `module/COPG-VD.json.example` にあります。
これが唯一の信頼できる情報源です。モジュールディレクトリ下のコピーは、直前の起動で適用された内容の記録にすぎません。
古いバージョンから `/data/adb/COPG-VD.json` に残された設定は、このディレクトリへ自動的に移動されます。
モジュール自身のログと状態 (`update.log`、`update.state`、
`version.state`) と、モジュールアップデーターのフォルダー (`vdlu/`) もここに存在します。

ルール:

- **文字列は二重引用符のみを使用します**(JSON と同様)。
- **すべてのフィールドはオプションです。** 提供されないフィールドはスキップされ、ROM 自身の
  値が保持されます。
- 手で編集した後は **分析** を実行してください: パースされないファイルはモジュールに **何も**
  スプーフさせず、logcat だけがそれを示します。

## トップレベルのキー

| キー | 型 | 意味 |
|---|---|---|
| `scope_mode` | string | `playstore`(デフォルト)、`global`、`whitelist` または `blacklist`。[USER-GUIDE.md](USER-GUIDE.md) を参照。 |
| `scope_whitelist` | array | `scope_mode` が `whitelist` のときにスプーフを受け取るパッケージ。 |
| `scope_blacklist` | array | `scope_mode` が `blacklist` のときに除外されるパッケージ。 |
| `scope_playstore_targets` | array | `scope_mode` が `playstore` のときにスプーフを受け取るプロセス。空または未指定の場合は、Google Play 開発者サービス、その unstable プロセス、Play ストアを意味します。 |
| `COPG-VD` | object | プロファイル: 提示する Build フィールド(下記参照)。 |
| `COPG-VD-Delete` | array | 設定ではなく削除するフィールド名(Build フィールドは null になります、プロパティは `resetprop --delete` で削除されます)。 |
| `COPG-VD-Settings` | object | プロファイルとともに移動するモジュール設定(下記参照)。 |
| `motor_jni` | bool | Build フィールドエンジン(`android.os.Build.*` を書き換え)。デフォルト `true`。 |
| `motor_prop_hook` | bool | プロセスごとのプロパティエンジン(クリーンルームなプロパティリマップ)。`prop_method` が `mmap` のときだけ動作します。 |
| `prop_method` | string | `off`(デフォルト)または `mmap`。`off` ではプロパティエンジンは何もしません。 |
| `resetprop` | object | デバイス全体のプロパティグループ: `{ "enabled": true, "grupos": { "identity": true } }`。グループは `identity`、`version`、`boot_state`、`selinux_bootmode`、`adb_usb`、`anti_emulator`、`cleanup` です。省略したグループはオンです。 |
| `motor_drm` | bool | DRM / Widevine エンジン。デフォルト `false`。 |
| `drm_targets` | array | `scope_mode` に関わらず DRM スプーフを受け取るアプリ。空 = スコープに従う。 |
| `global_fields` | array | スコープ付きモードでもデバイス全体に適用される Build フィールド。一貫性に安全なフィールドのみ。 |
| `process_overrides` | object | プロセスごとのフィールドオーバーライド: `{ "process.name": { "FIELD": "value" } }`。エントリはそのアプリのサブプロセスにも適用されます。 |
| `verbose_logs` | bool | デバッグ用の追加の logcat 詳細。デフォルト `false`。 |

## `COPG-VD` プロファイルオブジェクト

各エントリは対象プロセスに提示されるデバイスフィールドです。一般的なもの:

| グループ | フィールド |
|---|---|
| Identity | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version(特別) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

`*_FOR_ATTESTATION` の Build フィールド(`BRAND_FOR_ATTESTATION`、`DEVICE_FOR_ATTESTATION`、
`MANUFACTURER_FOR_ATTESTATION`、`MODEL_FOR_ATTESTATION`、`PRODUCT_FOR_ATTESTATION`)は独立したキーでは
ありません。常にプレーンなフィールドを反映するため、両者が食い違うことはありません。`TYPE` と `TAGS` は
常に `user` と `release-keys` として提示されます。

> **version グループは特別です。** `ANDROID_VERSION`、`SDK_INT`、`SDK_FULL`、`CODENAME` は
> スプーフするデバイスではなく、あなたの ROM を記述します。これらは同梱のプロファイルにはなく、
> `COPG-VD-Settings.spoof_version` が許可するときにのみ適用されます。SDK の番号が ROM の値を超えることは
> ありません。超えると電話が softloop するためです。
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap) を参照してください。

### フィールドの状態

| 状態 | 方法 | 結果 |
|---|---|---|
| Set | `"KEY": "value"` | 値を書き込みます。 |
| 空 | `"KEY": ""` | 空の値を書き込みます。 |
| Delete | `"COPG-VD-Delete": [ ... ]` 内の名前 | フィールドを削除します。 |
| スキップ | キーを省略する | ROM 自身の値を保持します。 |

### DRM

`DRM_SECURITY_LEVEL`(`L1` または `L3`)は、`motor_drm` がオンのときに報告される Widevine レベルです。

## `COPG-VD-Settings`

プロファイルとともに移動する設定で、バックアップがあなたの選択を持ち運びます。

| キー | 型 / 値 | 意味 |
|---|---|---|
| `resetprop` | bool | デバイス全体の resetprop エンジンを実行するかどうか。 |
| `autoupdate` | bool | `fingerprint-update.sh` を起動ごとに一度実行するかどうか。デフォルトでオン。 |
| `lang` | 言語コード | WebUI で最後に選択した言語。 |
| `spoof_version` | `never` / `rom` / `force` | Android version グループの適用方法。`never` がデフォルト。`rom` は同じか古いバージョンを適用し、4 つのフィールドはすべてまとめて適用されるか、1 つも適用されません。`force` はバージョンとコードネームを書かれているとおりに適用し、その電話の WebUI で行った確認も必要です。SDK が ROM の値を超えることはありません。 |

## `global_fields`

このリスト内の Build フィールドは、スコープ付きモードでもデバイス全体に適用され、値を
どこでも一貫させます。一貫性に安全なフィールドのみに使用してください: security patch が
通常のものです。identity や Android version グループをここに **決して** 入れないでください。

```json
"global_fields": ["SECURITY_PATCH"]
```

## モジュールアップデーター

モジュール自体のアップデーターは、独自の設定を `/data/adb/COPG-VD/vdlu/config` に 1 行につき 1 つの
`key=value` で保持します。**更新** タブがあなたの代わりに書き込みます。

| キー | デフォルト | 意味 |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | 署名付き更新フィードの読み取り元。 |
| `channel` | `stable` | どのリリース系列を追うか。 |
| `auto_on_reboot` | `1` | 起動のたびに新しいバージョンを確認します。すでに進行中の更新はどちらの場合も完了されます。 |
| `auto_on_webui_open` | `1` | WebUI を開いたときに新しいバージョンを確認します。 |
| `net_policy` | `any` | 自動確認が使用できるネットワーク。 |
| `boot_retry_minutes` | `1440` | ネットワークがまだない間、起動時に試行を続ける時間。 |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | フィードの検証方法。そのままにしてください: 正しい鍵がないと、すべての更新が拒否されます。 |

`source`、`channel`、`key_id`、`boot_retry_minutes` が欠けている場合は起動時に元に戻されます。2 つの `auto_*`
スイッチはあなたの選択であり、復元されることはありません。

## 例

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

> _このドキュメントは Claude (Anthropic) で生成され、VD171 によって保守されています。修正や改善を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。_
