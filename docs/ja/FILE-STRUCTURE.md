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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · 日本語 · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# ファイル構造

リポジトリ内のすべての場所。

```
COPG-VD/
├── zygisk/                     # ネイティブソース (libspoof.so に組み込み、ABI ごと)
│   ├── spoof_module.cpp        # Zygisk モジュール: スコープ、エンジン、設定
│   ├── version_rule.hpp        # Android バージョンのルール、module/version.sh と同じ
│   ├── prop_virtualizer.cpp    # クリーンルームなプロセスごとのプロパティ再マップ (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # ベンダー取り込み (AOSP)
│   ├── jsmn.h                  # ベンダー取り込みの JSON パーサー (MIT)
│   ├── zygisk.hpp              # Zygisk API ヘッダー
│   └── CMakeLists.txt
│
├── module/                     # フラッシュ可能なモジュール
│   ├── module.prop             # id、名前、バージョン、versionCode、updateJson
│   ├── customize.sh            # インストール時のセットアップ
│   ├── service.sh              # ブート: デバイス全体の resetprop グループを適用
│   ├── post-fs-data.sh         # pre-zygote: Android バージョンの決定、VDLU のブートトリガー + ステージ済み .so の差し替え
│   ├── uninstall.sh            # モジュールとその一時的な状態を削除
│   ├── fingerprint-update.sh   # プロファイル取得 + Analyze
│   ├── version.sh              # Android バージョンのポリシー: ルールと起動ごとの決定
│   ├── sepolicy.rule           # 注入されたプロセスが設定を読めるようにする
│   ├── update.json             # アプリ内アップデーターのマニフェスト
│   ├── COPG-VD.json.example     # ドキュメント化された設定例
│   ├── COPG-VD.json.example.sig # 設定例の署名
│   ├── .vd/sha256-gate.sh      # インストール時の zip の整合性チェック
│   ├── zygisk/<abi>.so         # ビルド済みライブラリ (パッケージ時に CI が追加)
│   ├── etc/copgvd_scope.dex    # ビルド済みアプリ一覧ヘルパー (パッケージ時に CI が追加)
│   ├── META-INF/               # インストーラーの stub
│   ├── system/                 # システムにマウントされるファイル
│   ├── vdlu/                   # VDLU 自己アップデーター (フラッシュ不要の差分)
│   │   ├── update.sh  vdlu-verify     # エンジン + ed25519-mini の署名検証
│   │   ├── config.default  baseline.json   # プロファイル + 署名付きインストールシード
│   │   ├── keyring/                    # リリースとプロファイルフィードの公開鍵 (生の 32 バイト)
│   │   └── verify/<abi>/ed25519-mini   # 組み込み検証器 (インストール時にデバイスの ABI を保持)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # セルフホストのフォント
│       ├── lang/               # en.js + en.json + 21 個の <code>.json 翻訳
│       └── vdlu-i18n/
│
├── dex/                        # アプリとプロセスの一覧ヘルパー (module/etc にビルド)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # ビルド + リリース (workflow_dispatch)
│   │   ├── ci.yml               # push と pull request ごとのチェック
│   │   ├── update-json.yml      # 最新プロファイルの手動プレビュー
│   │   ├── refresh-release-notes.yml  # 公開済みリリースのノートを書き換え
│   │   └── wiki-sync.yml        # docs/ を GitHub wiki にミラー
│   └── scripts/
│       ├── version.sh           # バージョンの唯一の情報源 (module.prop)
│       ├── gen_wiki.sh          # docs/ から wiki を生成
│       └── update_copg_json.py  # 同梱プロファイルの更新ヘルパー
│
├── tests/                      # バージョンルールのテストとプロパティフックのプローブ
│
├── tools/                      # ドキュメントと i18n のメンテナンススクリプト
│   ├── fix-switchers.py        # 各ドキュメントに言語スイッチャーを設定
│   ├── fix-links.py            # ロケーションごとにドキュメント間リンクを正規化
│   ├── readme-docs.py          # README のドキュメントセクションを更新
│   ├── sync-docs-example.py    # ドキュメントの例を同梱プロファイルに合わせて維持
│   ├── doc-footer.py           # 各ドキュメントにフッターを設定
│   └── screenshots/            # WebUI のスクリーンショットを撮影
│
├── docs/                       # ドキュメント (このフォルダ)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # 21 言語それぞれにおける同じドキュメント
│   ├── screenshots/<code>/     # 各言語の WebUI
│   └── _tree-comments/         # このツリーのコメントの翻訳
│
├── README.md + README.<code>.md   # 22 言語
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # README が使用する画像
```

## ランタイム config(リポジトリには含まれない)

デバイス上の `/data/adb/COPG-VD/` はモジュール自身のディレクトリです: `COPG-VD.json` がプロファイルと
設定を保持し([CONFIGURATION.md](CONFIGURATION.md) を参照)、`update.log`、`update.state`、`update.status`、
起動ごとの Android バージョンの決定(`version.state`、該当する場合は `version.trial`、`version.tripped`、
`.force`)、以前の設定(`COPG-VD.json.bak`)、モジュールアップデーターのフォルダー(`vdlu/`)
が隣にあります。設定は決してコミットされません、`module/COPG-VD.json.example`
がテンプレートです。

<!-- doc-footer -->

---

> _このドキュメントは Claude (Anthropic) で生成され、VD171 によって保守されています。修正や改善を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。_
