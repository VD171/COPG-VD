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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · Tiếng Việt · [中文](../zh/FILE-STRUCTURE.md)

---

# Cấu trúc tệp

Mọi thứ nằm ở đâu trong kho lưu trữ (repository).

```
COPG-VD/
├── zygisk/                     # mã nguồn gốc (tích hợp trong libspoof.so, theo ABI)
│   ├── spoof_module.cpp        # mô-đun Zygisk: phạm vi, công cụ, cấu hình
│   ├── version_rule.hpp        # quy tắc phiên bản Android, giống với module/version.sh
│   ├── prop_virtualizer.cpp    # ánh xạ lại thuộc tính theo tiến trình sạch (hook prop)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # đã vendor (AOSP)
│   ├── jsmn.h                  # trình phân tích JSON đã vendor (MIT)
│   ├── zygisk.hpp              # tệp header của API Zygisk
│   └── CMakeLists.txt
│
├── module/                     # mô-đun có thể flash
│   ├── module.prop             # id, tên, phiên bản, versionCode, updateJson
│   ├── customize.sh            # thiết lập lúc cài đặt
│   ├── service.sh              # khởi động: áp dụng các nhóm resetprop trên toàn thiết bị
│   ├── post-fs-data.sh         # trước zygote: quyết định phiên bản Android, trình kích hoạt khởi động VDLU + hoán đổi .so đã dàn dựng
│   ├── uninstall.sh            # gỡ mô-đun và trạng thái tạm thời của nó
│   ├── fingerprint-update.sh   # trình lấy hồ sơ + Analyze
│   ├── version.sh              # chính sách phiên bản Android: quy tắc và quyết định của mỗi lần khởi động
│   ├── sepolicy.rule           # cho phép tiến trình được tiêm đọc cấu hình
│   ├── update.json             # manifest trình cập nhật trong ứng dụng
│   ├── COPG-VD.json.example     # một cấu hình mẫu có tài liệu
│   ├── COPG-VD.json.example.sig # chữ ký của cấu hình mẫu
│   ├── .vd/sha256-gate.sh      # kiểm tra tính toàn vẹn của zip lúc cài đặt
│   ├── zygisk/<abi>.so         # thư viện đã dựng (được CI thêm vào lúc đóng gói)
│   ├── etc/copgvd_scope.dex    # trình trợ giúp danh sách ứng dụng đã dựng (được CI thêm vào lúc đóng gói)
│   ├── META-INF/               # stub trình cài đặt
│   ├── system/                 # các tệp được gắn vào hệ thống
│   ├── vdlu/                   # trình tự cập nhật VDLU (tăng dần không cần flash)
│   │   ├── update.sh  vdlu-verify     # công cụ + kiểm tra chữ ký ed25519-mini
│   │   ├── config.default  baseline.json   # hồ sơ + seed cài đặt đã ký
│   │   ├── keyring/                    # khóa công khai của các bản phát hành và của nguồn cấp hồ sơ (32 byte thô)
│   │   └── verify/<abi>/ed25519-mini   # trình xác minh nhúng (ABI của thiết bị được giữ khi cài đặt)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # phông chữ tự lưu trữ
│       ├── lang/               # en.js + en.json + 21 bản dịch <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # công cụ liệt kê ứng dụng và tiến trình (build vào module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # dựng + phát hành (workflow_dispatch)
│   │   ├── ci.yml               # kiểm tra với mỗi push và pull request
│   │   ├── update-json.yml      # xem trước thủ công hồ sơ mới nhất
│   │   ├── refresh-release-notes.yml  # viết lại ghi chú của một bản phát hành đã công bố
│   │   └── wiki-sync.yml        # phản chiếu docs/ sang GitHub wiki
│   └── scripts/
│       ├── version.sh           # nguồn duy nhất của phiên bản (module.prop)
│       ├── gen_wiki.sh          # kết xuất wiki từ docs/
│       └── update_copg_json.py  # công cụ cập nhật hồ sơ đi kèm
│
├── tests/                      # bài kiểm tra quy tắc phiên bản và các phép dò property hook
│
├── tools/                      # các tập lệnh bảo trì tài liệu và i18n
│   ├── fix-switchers.py        # đặt bộ chuyển ngôn ngữ trên mọi tài liệu
│   ├── fix-links.py            # chuẩn hóa liên kết chéo tài liệu theo vị trí
│   ├── readme-docs.py          # làm mới phần tài liệu trong README
│   ├── sync-docs-example.py    # giữ ví dụ tài liệu trên hồ sơ được phát hành
│   ├── doc-footer.py           # đặt chân trang trên mọi tài liệu
│   └── screenshots/            # chụp ảnh màn hình WebUI
│
├── docs/                       # tài liệu (thư mục này)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # cùng tài liệu đó trong mỗi ngôn ngữ trong số 21 ngôn ngữ
│   ├── screenshots/<code>/     # WebUI trong từng ngôn ngữ
│   └── _tree-comments/         # bản dịch các chú thích trong cây này
│
├── README.md + README.<code>.md   # 22 ngôn ngữ
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # hình ảnh được README sử dụng
```

## Cấu hình thời gian chạy (không có trong repo)

`/data/adb/COPG-VD/` trên thiết bị là thư mục riêng của module: `COPG-VD.json` giữ hồ sơ và các thiết lập
(xem [CONFIGURATION.md](CONFIGURATION.md)), cùng với `update.log`, `update.state` và `update.status`,
quyết định phiên bản Android của mỗi lần khởi động (`version.state`, và `version.trial`,
`version.tripped` cùng `.force` khi chúng áp dụng), cấu hình trước đó (`COPG-VD.json.bak`) và
thư mục của trình cập nhật module (`vdlu/`).
Cấu hình không bao giờ được commit, `module/COPG-VD.json.example` là mẫu.

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
