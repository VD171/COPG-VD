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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · 日本語 · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# アーキテクチャ

COPG-VD は Zygisk モジュールです: Zygisk ローダーが zygote に注入し、そこからアプリプロセスに
注入する小さなネイティブライブラリ(`libspoof.so`)です。その役割は、対象とするプロセスに
選択したデバイス identity を提示することだけです。アプリは存在せず、オプションのプロファイルおよびアップデートの取得を
除けば、ネットワークもありません。

## ライフサイクル

1. **zygote の起動。** zygote が起動すると、ローダーがモジュールの `onLoad` を呼び出します。それは
   `/data/adb/COPG-VD/COPG-VD.json` を一度読みます: スコープ設定とプロファイルです。
2. **アプリの fork。** zygote が fork するすべてのアプリについて、モジュールは `preAppSpecialize`
   でこのプロセスがスコープ内かを決定します:
   - **メインスコープ内**(`playstore` / `global` / `whitelist` / `blacklist`)、または
   - **DRM スコープ内**(`drm_targets` に列挙)。
   どちらでもない場合、モジュールはそのプロセスから**切り離し**(`dlclose`)、そこに痕跡を
   残しません。
3. **Specialize。** 残るプロセスについては、プロセスがまだ特権を持っている間に、エンジンが
   `postAppSpecialize` で適用されます。

fork は zygote のメモリを copy-on-write で継承するため、各アプリは起動時に読まれた config から
始まります。モジュールは実際に変更があったときにのみ対象プロセスごとにファイルを再読み込みするため、
新しく起動または再び開かれたアプリは編集されたプロファイルを拾います: しかしスコープの決定自体は
zygote の起動時に行われるため、**スコープ、エンジン、`drm_targets` の変更には再起動が必要です**。

## エンジン

それぞれが独立しており、切り替え可能です。

- **Build フィールド(`motor_jni`)。** 対象プロセスで JNI を通じて `android.os.Build.*`(と
  `Build.VERSION.*`)を書き換えるため、Java コードはスプーフされた値を読みます。
- **プロパティフック(`motor_prop_hook`)。** プロパティ領域(`prop_virtualizer`)のクリーンルームな
  プロセスごとのリマップを通じて、スプーフされたシステムプロパティをプロセスに提示します。
  これは関数フックではなくメモリリマップなので、フックされた関数のフットプリントはありません。
- **resetprop(デバイス全体)。** システムプロパティをグループごとに書き込みます: identity、version、
  boot 状態、SELinux、adb/usb、anti-emulator、加えてクリーンアップのパス。boot スクリプトがそれを
  実行します。スコープ付きモードでは identity と version グループは除外されます(Zygisk が
  プロセスごとに配信します);boot、lock、SELinux グループはグローバルのままで、デバイスが一貫します。
- **DRM / Widevine(`motor_drm`)。** Widevine セキュリティレベルを報告する `MediaDrm` メソッド
  (`getSecurityLevel`、`getPropertyString`)をフックし、設定されたレベルを返します。
  フックは null チェックされているため、不正なプロファイルはアプリをクラッシュさせる代わりに
  優雅に劣化します。`drm_targets` はこのエンジンを独自のアプリリストで実行させ、メインスコープから
  切り離します。

## config の読み取り

注入されたプロセスは zygote の SELinux ドメインで実行され、デフォルトでは `/data/adb` に
到達できません。モジュールはそれを許可する独自の `sepolicy.rule` を同梱し、フォールバックとして、
開いているモジュールディレクトリ(`getModuleDir`)を通じて config を読めるため、Zygisk ビルドが
そのパスの許可をやめても動作し続けます。ファイルは小さな組み込み JSON パーサー(`jsmn`)で
パースされます、パースされないファイルはモジュールが何もスプーフしないことを意味します。

## プロファイルを新鮮に保つ

`fingerprint-update.sh` は、WebUI からまたは起動ごとに一度、最新の Google ファクトリーイメージから
Build フィールドを更新します。デバイスに `curl` があればそれを使い、なければルートマネージャーの
busybox の `wget` を使います。取得したものすべての署名を確認し、使用前にすべての値を検証し、決して後退せず、
プロファイルのデバイスまたはビルドが一覧にない場合は何も適用しません。`android.os.Build` は zygote の起動時に書き込まれるため、新しい値は次の再起動で
アプリに届きます。ユーザー側については [USER-GUIDE.md](USER-GUIDE.md) を、フィールドについては
[CONFIGURATION.md](CONFIGURATION.md) を参照してください。

## なぜ Android バージョンはデフォルトでスプーフされないのか

`SDK_INT` / `ANDROID_VERSION` を ROM の framework の実際より上に上げると、アプリに存在しない
API を呼ばせ、Google のアプリをクラッシュさせ、電話を softloop に再起動させます。したがって version
グループはデフォルトでオフで、`spoof_version` の背後でゲートされています。そして、どのポリシーでも、
SDK の番号が実際の値より上に上げられることはありません。

ポリシーは起動ごとに一度、zygote より前に `module/version.sh` が決定し、
`/data/adb/COPG-VD/version.state` に書き込みます。ライブラリとスクリプトは、どちらもその決定を読みます。
ポリシーとプロファイルを値に変えるルールは同じファイルにあり、ライブラリ用の対になる実装が
`zygisk/version_rule.hpp` にあります。両者が常に一致することは `tests/version-rule-test.sh` が確認します。
バージョンを変更した起動は試用扱いです: Android の中核プロセスが再び起動し直す必要があった場合や、
起動がいつまでも完了しない場合、ユーザーがもう一度選択するまでポリシーは `never` に戻ります。

モジュールは実際の
バージョンを `/system/build.prop` から読み、決して `getprop` からは読みません。`getprop` こそが
それが偽装するものだからです。[USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap) の罠を参照してください。

<!-- doc-footer -->

---

> _このドキュメントは Claude (Anthropic) で生成され、VD171 によって保守されています。修正や改善を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。_
