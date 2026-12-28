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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · Tiếng Việt · [中文](../zh/USER-GUIDE.md)

---

# Hướng dẫn sử dụng

COPG-VD viết lại dấu vân tay (fingerprint) và build của thiết bị để các ứng dụng bạn chọn
thấy một chiếc Pixel thay vì thiết bị thật của bạn. Hướng dẫn này đưa bạn từ lúc cài đặt
đến một cấu hình hoạt động và qua các lựa chọn trên đường đi. Để biết mọi trường và giá
trị, xem [CONFIGURATION.md](CONFIGURATION.md), để biết cách nó hoạt động bên trong, xem
[ARCHITECTURE.md](ARCHITECTURE.md).

## Cài đặt

1. Flash tệp zip trong KernelSU, APatch hoặc Magisk và khởi động lại.
2. Zygisk phải được kích hoạt (tích hợp sẵn, hoặc ReZygisk / Zygisk Next). Người dùng
   Magisk: bật Zygisk.
3. Mô-đun đi kèm một hồ sơ Pixel, nên ngay sau khi khởi động lại, ngăn xếp Google Play đã
   thấy chiếc Pixel đó. Với một dấu vân tay hoạt động, bạn không cần PlayIntegrityFix hay
   GooglePhotosUnlimited.

Mở WebUI từ trình quản lý root của bạn để điều khiển mô-đun. Người dùng Magisk mở nó bằng
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) hoặc [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) hoặc [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases). Mọi thứ cũng
có thể được chỉnh sửa trực tiếp trong `/data/adb/COPG-VD/COPG-VD.json`.

## Ai thấy sự giả mạo (phạm vi)

`scope_mode` quyết định tiến trình nào nhận được danh tính giả. Trong một chế độ có phạm
vi, danh tính được chuyển giao theo từng tiến trình bởi Zygisk và **không** bị rò rỉ ra
phần còn lại của hệ thống thông qua các thuộc tính toàn cục.

| Chế độ | Ai nhận được sự giả mạo |
|---|---|
| `playstore` (mặc định) | Chỉ ngăn xếp Play: Google Play services, tiến trình không ổn định của nó và Play Store. |
| `global` | Toàn bộ thiết bị: mọi tiến trình. |
| `whitelist` | Chỉ các ứng dụng được liệt kê trong `scope_whitelist`. |
| `blacklist` | Mọi ứng dụng trừ những ứng dụng trong `scope_blacklist`. |

Hãy bắt đầu với `playstore`. Đây là tùy chọn nhẹ nhất và giữ sự giả mạo tránh xa
các ứng dụng không liên quan.

## Các động cơ

Mỗi động cơ đều độc lập và có thể tắt. Các trường Build và resetprop bật theo mặc định,
property hook và DRM thì tắt.

- **Các trường Build (`motor_jni`)**: viết lại `android.os.Build.*` trong các tiến trình
  được nhắm tới. Đây là thứ mà hầu hết ứng dụng đọc.
- **Property hook (`motor_prop_hook`)**: trình bày các thuộc tính hệ thống giả cho các
  tiến trình được nhắm tới, thông qua việc ánh xạ lại (remap) vùng thuộc tính theo từng
  tiến trình kiểu clean-room (không hook hàm). Tắt theo mặc định: bật nó trong tab Spoofing
  (`"prop_method": "mmap"`).
- **resetprop**: viết lại các thuộc tính hệ thống trên toàn thiết bị, theo nhóm (identity,
  version, boot state, SELinux, adb/usb, anti-emulator, và một lượt dọn dẹp). Trong một chế
  độ có phạm vi, các nhóm identity và version nằm ngoài lượt áp dụng toàn thiết bị (Zygisk
  chuyển giao chúng theo từng tiến trình), các nhóm boot, lock và SELinux vẫn ở mức toàn
  cục. Bật/tắt nó trong `COPG-VD-Settings.resetprop`.
- **DRM / Widevine (`motor_drm`, tắt theo mặc định)**: báo cáo một mức bảo mật Widevine
  được chọn (L1 hoặc L3) cho các ứng dụng đọc nó. Xem phần DRM bên dưới.

## Giữ dấu vân tay luôn mới

Một dấu vân tay sẽ cũ đi: Google xoay vòng các factory image, và một dấu vân tay cũ dần mất
giá trị. `fingerprint-update.sh` giữ cho dấu vân tay của bạn luôn cập nhật, từ factory image
mới nhất của Google.

- Từ WebUI (tab Công cụ): **Kiểm tra cập nhật** và **Cập nhật ngay**.
- Tự động, **một lần mỗi lần khởi động**: **Tự động cập nhật JSON khi khởi động** (bật theo mặc định).
  Nó chạy ở nền, tiếp tục thử lại trong khoảng mười phút vì wifi thường chưa sẵn sàng khi
  khởi động, và không bao giờ làm chậm quá trình khởi động.
- Nó chỉ viết lại các trường build (fingerprint, ID, display, incremental, timestamp, security patch,
  preview SDK, SDK fingerprint, UUID, host, user). Mọi thứ bạn tùy chỉnh đều được giữ lại, và nội dung trước đó được
  lưu dưới dạng `.bak`.
- Nó không bao giờ lùi lại (một build thượng nguồn cũ hơn sẽ bị từ chối). Hồ sơ của một chiếc
  Pixel khác được cập nhật trong kênh của riêng nó, tìm theo đúng bản build của nó. Nếu thiết bị
  hoặc bản build không có trong danh sách thì nó không áp dụng gì cả: một dấu vân tay Pixel trên một
  hồ sơ khác còn tệ hơn một dấu vân tay cũ.
- `resetprop` được áp dụng lại ngay sau một lần cập nhật, nhưng `android.os.Build` được ghi
  khi zygote khởi động, nên hãy **khởi động lại** để các giá trị mới đến được với ứng dụng.
  Nhật ký: `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## Cái bẫy phiên bản Android

Điều khó làm đúng nhất. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` và `CODENAME` mô tả **ROM
của bạn**, không phải thiết bị bạn giả mạo. Nói với ứng dụng rằng SDK mới hơn so với
framework thực tế khiến chúng gọi các API không tồn tại: các ứng dụng của Google bị sập,
điện thoại khởi động lại, và nó bắt đầu lại từ đầu. Bản thân quá trình khởi động hoàn tất,
nên đây là một **softloop** không để lại gì trong nhật ký khởi động.

Các trường này không có trong cấu hình đi kèm và trình cập nhật không bao giờ ghi chúng.
**Giả mạo phiên bản Android** (`COPG-VD-Settings.spoof_version`) quyết định liệu chúng có được
áp dụng hay không:

- `never` (mặc định): phiên bản của chính ROM được sử dụng.
- `rom`: áp dụng phiên bản trong hồ sơ khi nó bằng hoặc cũ hơn phiên bản của ROM. Bốn trường được áp dụng
  cùng nhau hoặc không áp dụng gì cả. Chỉ cần một trong số đó là đủ, phần còn lại sẽ được điền vào, và các
  giá trị không khớp nhau (Android 15 với SDK 33) sẽ bị từ chối.
- `force`: áp dụng phiên bản và tên mã đúng y như trong hồ sơ, kể cả khi mới hơn ROM. Các ứng dụng có thể
  nhận ra những giá trị không khớp nhau, và các ứng dụng của Google có thể bị sập. Lựa chọn này giữ nguyên
  cho đến khi bạn thay đổi nó.

Số SDK không bao giờ vượt quá SDK của ROM, dù chọn gì đi nữa. Tab Thiết bị cho thấy mỗi lựa chọn sẽ làm gì
trước khi bạn khởi động lại, và **Phân tích** giải thích vì sao một phiên bản không được áp dụng.

**Nó tự hoàn tác.** Một lần khởi động với phiên bản đã đổi được coi là chạy thử trong những phút đầu tiên.
Nếu điện thoại bị softloop hoặc không khởi động xong, mô-đun sẽ quay về `never` và WebUI sẽ báo cho bạn.
Nhấn **Thử lại** để thử lần nữa.

Phiên bản thật được đọc từ `/system/build.prop`, không bao giờ từ `getprop` (chính là thứ
mà mô-đun này làm giả). `force` còn cần xác nhận được thực hiện trong WebUI của chính
điện thoại đó, nên việc khôi phục một bản sao lưu cũ không thể bật nó sau lưng bạn.

## DRM / Widevine

Tắt theo mặc định (`motor_drm`). Khi bật, nó báo cáo một mức Widevine được chọn,
`DRM_SECURITY_LEVEL` (`L1` hoặc `L3`), cho các ứng dụng đọc nó.

Theo mặc định, sự giả mạo DRM tuân theo `scope_mode`. Để áp dụng nó cho một tập hợp ứng
dụng cụ thể thay vào đó, độc lập với phạm vi chính, hãy liệt kê chúng trong `drm_targets`.
Khi đó mô-đun vẫn được nạp trong một ứng dụng đã liệt kê **chỉ** cho hook DRM, ngay cả khi
ứng dụng đó nằm ngoài phạm vi chính, một danh sách trống hoặc không có nghĩa là tuân theo
phạm vi. Điều này cần một chế độ có phạm vi (không phải `global`), và có hiệu lực vào lần
**khởi động lại** tiếp theo.

## Phân tích: kiểm tra cấu hình của bạn

**Phân tích** trong WebUI (hoặc `fingerprint-update.sh analyze`) kiểm toán cấu hình như nó
đang là và cho bạn biết điều gì sai trước khi một ứng dụng phát hiện ra:

- phiên bản so với ROM (liệu nó có softloop không?),
- liệu tệp còn phân tích cú pháp được không (một tệp hỏng khiến mô-đun giả mạo **không gì
  cả**, và chỉ logcat mới nói ra điều đó),
- liệu dấu vân tay có nhất quán với các trường xung quanh nó không,
- các khóa mà mô-đun không đọc, các ngày đáng ngờ, và liệu các thuộc tính đang hoạt động đã
  mang những gì cấu hình yêu cầu hay chưa.

Chạy nó bất cứ khi nào bạn chỉnh sửa cấu hình bằng tay.

## WebUI

Tùy chọn, nhưng là cách dễ dàng để điều khiển mọi thứ. Sáu tab:

- **Giới thiệu**: thông tin mô-đun và phiên bản.
- **Thiết bị**: mọi trường build, được đặt theo từng trạng thái và nhóm theo danh mục.
- **Spoofing**: chế độ phạm vi và các công tắc động cơ.
- **Hệ thống**: các nhóm resetprop.
- **Công cụ**: Phân tích, Kiểm tra cập nhật, Cập nhật ngay, Lấy hồ sơ Pixel, Sao lưu/Khôi phục, tự động cập
  nhật khi khởi động, nhật ký trực tiếp, và báo cáo Chẩn đoán (một nút để đọc và xuất mọi thứ hữu ích cho một báo cáo lỗi).
- **Cập nhật**: các bản cập nhật của chính module, được kiểm tra và áp dụng tại đây.

Mọi thứ nó cần đều đi kèm bên trong mô-đun. Chỉ các tính năng cập nhật của nó truy cập internet khi bạn sử dụng chúng.

## Khắc phục sự cố

- **Một ứng dụng vẫn thấy thiết bị thật.** Kiểm tra phạm vi: trong `playstore` chỉ ngăn xếp
  Play được bao phủ. Xác nhận cấu hình phân tích cú pháp được (chạy Phân tích). Sau khi thay
  đổi các động cơ, `drm_targets` hoặc hồ sơ, hãy **khởi động lại**: Zygisk đọc phạm vi khi
  zygote khởi động.
- **Google Play vẫn thấy hồ sơ cũ.** Đảm bảo dấu vân tay còn mới (Kiểm tra cập nhật) và rằng
  `SECURITY_PATCH` nằm trong `global_fields` để nó duy trì nhất quán trên toàn thiết bị.
  Khởi động lại Google Play services để nó đọc lại hồ sơ.
- **Điện thoại softloop sau khi bật giả mạo phiên bản.** Đó là cái bẫy phiên bản Android ở trên. Mô-đun
  nhận ra điều đó và tự quay về `never`. Trên một phiên bản cũ hơn của mô-đun, hãy tự tay đặt
  `spoof_version` trở lại `never`.
- **WebUI không mở trên Magisk.** Dùng [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) hoặc [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) hoặc [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases).

<!-- doc-footer -->

---

> _Tài liệu này được tạo bằng Claude (Anthropic) và được duy trì bởi VD171. Chúng tôi hoan nghênh các chỉnh sửa và cải tiến, xem [CONTRIBUTING.md](CONTRIBUTING.md)._
