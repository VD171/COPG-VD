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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · Tiếng Việt · [中文](../zh/CONFIGURATION.md)

---

# Tham chiếu cấu hình

Toàn bộ mô-đun được điều khiển bởi một tệp: `/data/adb/COPG-VD/COPG-VD.json`. WebUI ghi nó cho bạn,
nhưng bạn có thể chỉnh sửa bằng tay. Một ví dụ đi kèm nằm tại `module/COPG-VD.json.example`.
Đây là nguồn chân lý duy nhất. Bản sao nằm trong thư mục module chỉ là bản ghi lại những gì lần khởi động gần nhất đã áp dụng.
Một cấu hình còn sót lại từ một phiên bản cũ tại `/data/adb/COPG-VD.json` sẽ tự động được chuyển vào
thư mục này. Nhật ký và trạng thái của riêng module (`update.log`, `update.state`,
`version.state`) và thư mục của trình cập nhật module (`vdlu/`) cũng nằm ở đây.

Quy tắc:

- **Chuỗi chỉ dùng dấu ngoặc kép**, như trong JSON.
- **Mọi trường đều tùy chọn.** Một trường không được cung cấp sẽ bị bỏ qua và giá trị của
  chính ROM được giữ lại.
- Chạy **Phân tích** sau khi chỉnh sửa bằng tay: một tệp không phân tích cú pháp được khiến
  mô-đun giả mạo **không gì cả**, và chỉ logcat mới nói ra.

## Các khóa cấp cao nhất

| Khóa | Kiểu | Ý nghĩa |
|---|---|---|
| `scope_mode` | string | `playstore` (mặc định), `global`, `whitelist` hoặc `blacklist`. Xem [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Các gói nhận được sự giả mạo khi `scope_mode` là `whitelist`. |
| `scope_blacklist` | array | Các gói bị loại trừ khi `scope_mode` là `blacklist`. |
| `scope_playstore_targets` | array | Các tiến trình nhận spoof khi `scope_mode` là `playstore`. Rỗng hoặc vắng mặt nghĩa là Google Play services, tiến trình unstable của nó và Play Store. |
| `COPG-VD` | object | Hồ sơ: các trường Build cần trình bày (xem bên dưới). |
| `COPG-VD-Delete` | array | Tên các trường cần xóa thay vì đặt (trường Build trở thành null, một thuộc tính bị xóa bằng `resetprop --delete`). |
| `COPG-VD-Settings` | object | Các thiết lập mô-đun đi cùng với hồ sơ (xem bên dưới). |
| `motor_jni` | bool | Động cơ trường Build (viết lại `android.os.Build.*`). Mặc định `true`. |
| `motor_prop_hook` | bool | Động cơ thuộc tính theo từng tiến trình (ánh xạ lại thuộc tính kiểu clean-room). Nó chỉ chạy khi `prop_method` là `mmap`. |
| `prop_method` | string | `off` (mặc định) hoặc `mmap`. Với `off`, động cơ thuộc tính không làm gì cả. |
| `resetprop` | object | Các nhóm thuộc tính toàn thiết bị: `{ "enabled": true, "grupos": { "identity": true } }`. Các nhóm là `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` và `cleanup`. Một nhóm bị bỏ qua thì được bật. |
| `motor_drm` | bool | Động cơ DRM / Widevine. Mặc định `false`. |
| `drm_targets` | array | Các ứng dụng nhận được giả mạo DRM bất kể `scope_mode`. Trống = tuân theo phạm vi. |
| `global_fields` | array | Các trường Build được áp dụng trên toàn thiết bị ngay cả trong chế độ có phạm vi, chỉ dành cho các trường an toàn về tính nhất quán. |
| `process_overrides` | object | Ghi đè trường theo từng tiến trình: `{ "process.name": { "FIELD": "value" } }`. Một mục cũng bao gồm các tiến trình con của ứng dụng đó. |
| `verbose_logs` | bool | Chi tiết logcat bổ sung để gỡ lỗi. Mặc định `false`. |

## Đối tượng hồ sơ `COPG-VD`

Mỗi mục là một trường thiết bị được trình bày cho các tiến trình được nhắm tới. Các trường
thông dụng:

| Nhóm | Các trường |
|---|---|
| Identity | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (đặc biệt) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Các trường Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) không phải là
khóa riêng: chúng luôn phản chiếu trường thông thường, nên hai bên không bao giờ lệch nhau. `TYPE` và `TAGS`
luôn được trình bày là `user` và `release-keys`.

> **Nhóm version là đặc biệt.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` và `CODENAME` mô tả
> ROM của bạn, không phải thiết bị được giả mạo. Chúng không có trong hồ sơ đi kèm và chỉ áp dụng khi
> `COPG-VD-Settings.spoof_version` cho phép. Số SDK không bao giờ vượt quá SDK của ROM, vì điều đó làm
> điện thoại softloop. Xem [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Trạng thái của trường

| Trạng thái | Cách làm | Kết quả |
|---|---|---|
| Set | `"KEY": "value"` | Ghi giá trị. |
| Empty | `"KEY": ""` | Ghi một giá trị rỗng. |
| Delete | tên trong `"COPG-VD-Delete": [ ... ]` | Xóa trường. |
| Skip | bỏ khóa ra ngoài | Giữ giá trị của chính ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` hoặc `L3`) là mức Widevine được báo cáo khi `motor_drm` bật.

## `COPG-VD-Settings`

Các thiết lập đi cùng với hồ sơ, nên một bản sao lưu mang theo các lựa chọn của bạn.

| Khóa | Kiểu / giá trị | Ý nghĩa |
|---|---|---|
| `resetprop` | bool | Liệu động cơ resetprop toàn thiết bị có chạy không. |
| `autoupdate` | bool | Liệu `fingerprint-update.sh` có chạy một lần mỗi lần khởi động không. Mặc định bật. |
| `lang` | mã ngôn ngữ | Ngôn ngữ được chọn gần nhất trong WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Cách nhóm phiên bản Android được áp dụng. `never` là mặc định. `rom` áp dụng một phiên bản bằng hoặc cũ hơn, cả bốn trường cùng nhau hoặc không trường nào. `force` áp dụng phiên bản và tên mã đúng như đã ghi, và còn cần xác nhận được thực hiện trong WebUI của chính điện thoại đó. SDK không bao giờ vượt quá SDK của ROM. |

## `global_fields`

Các trường Build trong danh sách này được áp dụng trên toàn thiết bị ngay cả trong chế độ
có phạm vi, để giữ một giá trị nhất quán ở mọi nơi. Chỉ dùng nó cho các trường an toàn về
tính nhất quán: security patch là trường thường dùng. **Không bao giờ** đặt identity hoặc
nhóm phiên bản Android ở đây.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Trình cập nhật module

Trình cập nhật của chính module giữ các thiết lập riêng trong `/data/adb/COPG-VD/vdlu/config`, mỗi dòng
một `key=value`. Tab **Cập nhật** ghi tệp này cho bạn.

| Khóa | Mặc định | Ý nghĩa |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | Nơi đọc nguồn cấp cập nhật đã ký. |
| `channel` | `stable` | Theo dõi dòng phát hành nào. |
| `auto_on_reboot` | `1` | Tìm phiên bản mới mỗi lần khởi động. Một bản cập nhật đang dang dở vẫn được hoàn tất trong mọi trường hợp. |
| `auto_on_webui_open` | `1` | Tìm phiên bản mới khi WebUI mở. |
| `net_policy` | `any` | Một lần kiểm tra tự động được dùng những mạng nào. |
| `boot_retry_minutes` | `1440` | Một lần khởi động tiếp tục thử trong bao lâu khi chưa có mạng. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Cách nguồn cấp được xác minh. Hãy để nguyên: không có đúng khóa thì mọi bản cập nhật đều bị từ chối. |

Một `source`, `channel`, `key_id` hoặc `boot_retry_minutes` bị thiếu sẽ được đặt lại khi khởi động. Hai
công tắc `auto_*` là lựa chọn của bạn và không bao giờ bị khôi phục.

## Ví dụ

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

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
