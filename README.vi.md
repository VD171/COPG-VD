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
  <b>Một trình giả mạo thiết bị: nó ghi lại fingerprint và build của thiết bị để các ứng dụng thấy thiết bị bạn chọn thay vì thiết bị thật.</b><br>
  Nó chạy trên Zygisk (KernelSU, APatch hoặc Magisk) và theo mặc định, giới hạn phạm vi giả mạo vào ngăn xếp Google Play: một giải pháp thay thế nhẹ hơn và bền bỉ hơn cho PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/vi-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/vi-USER-GUIDE">Hướng dẫn sử dụng</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/vi-CONFIGURATION">Tham chiếu cấu hình</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/vi-ARCHITECTURE">Kiến trúc</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/vi-FILE-STRUCTURE">Cấu trúc tệp</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/vi-AI-AGENTS">Tác nhân AI</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · Tiếng Việt · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/vi/device.png" width="24%" alt="Device"> <img src="docs/screenshots/vi/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/vi/system.png" width="24%" alt="System"> <img src="docs/screenshots/vi/tools.png" width="24%" alt="Tools">
</p>

---

## Tại sao

Các ứng dụng ngày càng từ chối chạy, hoặc âm thầm hạ cấp, khi thiết bị mà chúng thấy không phải là một chiếc điện thoại sạch và được chứng nhận: các kiểm tra chứng nhận, các mức DRM và những kiểm tra thiết bị riêng của từng ứng dụng đều đọc build fingerprint và các thuộc tính hệ thống. COPG-VD viết lại danh tính đó để các ứng dụng thấy một chiếc Pixel nhất quán (hoặc bất kỳ thiết bị nào bạn cấu hình) thay vì thiết bị thật của bạn. Với một fingerprint hoạt động được, bạn thường không cần PlayIntegrityFix hay GooglePhotosUnlimited: đây là một lựa chọn thay thế nhẹ hơn và bền bỉ hơn, và theo mặc định nó giới hạn việc giả mạo trong ngăn xếp Google Play nên phần còn lại của hệ thống không bị động đến.

## Tính năng

- **Kiểm soát phạm vi:** cung cấp danh tính giả mạo chỉ cho ngăn xếp Google Play (mặc định), toàn bộ thiết bị, một whitelist, hoặc mọi thứ ngoại trừ một blacklist. Trong một chế độ có giới hạn phạm vi, Zygisk cung cấp danh tính theo từng tiến trình, nên nó không bao giờ rò rỉ qua các thuộc tính toàn cục.
- **Các engine độc lập:** các trường Build (viết lại `android.os.Build.*` bằng JNI), một property hook theo từng tiến trình kiểu clean-room (không có function hook), `resetprop` được nhóm lại, và một mức DRM / Widevine tùy chọn (L1 hoặc L3) với danh sách mục tiêu riêng. Mỗi thứ đều có thể tắt.
- **Kiểm soát theo từng trường:** mỗi trường Build có thể được đặt, làm rỗng, xóa hoặc bỏ qua, cùng với một danh sách `global_fields` cho các giá trị phải giữ nhất quán trên toàn thiết bị.
- **Fingerprint luôn mới:** một hồ sơ Pixel đi kèm sẵn và tự làm mới một lần mỗi lần khởi động từ image factory mới nhất của Google, bạn cũng có thể lấy một hồ sơ Pixel khác từ WebUI. Nó không bao giờ hạ cấp và từ chối một hồ sơ dành cho thiết bị khác.
- **Chính sách phiên bản Android an toàn:** SDK không bao giờ được nâng cao hơn framework thật của bạn (việc nâng chỉ khiến điện thoại bị softloop), dưới mọi chính sách.
- **Phân tích:** kiểm tra cấu hình đối chiếu với ROM và props của bạn và đánh dấu bất kỳ điều gì không nhất quán trước khi nó đến được các ứng dụng.
- **WebUI:** sáu tab để điều khiển mọi thứ, chúng chạy cục bộ, và chỉ các tính năng cập nhật truy cập internet khi bạn sử dụng chúng. Tệp cấu hình mang theo tất cả thiết lập nên chúng tồn tại qua một lần cập nhật module.
- **Tự cập nhật tăng dần (VDLU)** và một thư viện native **bốn ABI** (arm64-v8a, armeabi-v7a, x86, x86_64).

## Tác nhân AI

COPG-VD có thể được viết script không cần giao diện: toàn bộ module được điều khiển bởi một tệp JSON (`/data/adb/COPG-VD/COPG-VD.json`) và một điểm vào shell duy nhất, `fingerprint-update.sh`, với các động từ ổn định (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` và nhiều hơn). Một tác nhân chạy với quyền root có thể đọc và ghi cấu hình và điều khiển mọi hành động mà WebUI có thể làm, mà không cần scrape WebUI. Xem [docs/AI-AGENTS.md](docs/vi/AI-AGENTS.md). Các bản vá từ AI được giữ ở cùng mức rà soát như bất kỳ bản vá nào khác.

## Cài đặt

Flash tệp zip trong KernelSU, APatch hoặc Magisk rồi khởi động lại. Hồ sơ Pixel đi kèm được giả mạo cho các ứng dụng mục tiêu ngay lập tức. Trình cài đặt chạy một cổng kiểm tra toàn vẹn `.sha256` và hủy bỏ khi gặp tệp zip bị hỏng hoặc bị cắt cụt (và bỏ qua một cách an toàn khi không có công cụ checksum nào). Yêu cầu Zygisk, thông qua KernelSU, APatch hoặc Magisk, và quyền root.

## Bảo mật

Việc giả mạo chỉ ở phía người dùng: COPG-VD không bao giờ nâng SDK cao hơn framework thật của bạn, giữ nhà sản xuất nhất quán với phần còn lại của hồ sơ, và đọc phiên bản thật từ `/system/build.prop`, chứ không phải từ các thuộc tính mà nó làm giả. Trình tự cập nhật yêu cầu một chữ ký ed25519 hợp lệ và từ chối hạ cấp, ngoài những lần tải cập nhật tùy chọn đó, WebUI không thực hiện yêu cầu mạng nào. Báo cáo sự cố theo [SECURITY.md](docs/vi/SECURITY.md).

## Xây dựng

Luôn là release, không bao giờ debug. Thư viện native và trình trợ giúp phạm vi được xây dựng trong CI cho cả bốn ABI, quy trình release lắp ráp tệp zip có thể flash, ghi các tệp đồng hành `.sha256` cho từng tệp, tái tạo baseline VDLU đã ký và xuất bản với tư cách `github-actions[bot]`. Xem [CONTRIBUTING.md](docs/vi/CONTRIBUTING.md).

## Cách sử dụng?
Cài đặt module, khởi động lại, và hồ sơ đi kèm (một chiếc Pixel) được giả mạo cho các ứng dụng mục tiêu. Với một fingerprint hoạt động được, bạn không cần PlayIntegrityFix hay GooglePhotosUnlimited.  
Mọi thứ được cấu hình trong `/data/adb/COPG-VD/COPG-VD.json`, hoặc từ WebUI. Tất cả các trường đều TÙY CHỌN: một trường không được cung cấp sẽ bị bỏ qua.  

### Scope: ai thấy sự giả mạo
`scope_mode` quyết định tiến trình nào nhận được danh tính giả mạo. Trong một chế độ có giới hạn phạm vi, danh tính được Zygisk cung cấp theo từng tiến trình và không bị rò rỉ ra phần còn lại của hệ thống qua các global properties.  
* **Google Play** (`playstore`, mặc định): chỉ ngăn xếp Play (Google Play services, tiến trình unstable của nó và Play Store).  
* **Global**: toàn bộ thiết bị, mọi tiến trình đều thấy nó.  
* **Danh sách trắng**: chỉ các ứng dụng trong `scope_whitelist`.  
* **Danh sách đen**: mọi ứng dụng trừ những ứng dụng trong `scope_blacklist`.  

### Engines: sự giả mạo được cung cấp như thế nào
Mỗi engine là độc lập và có thể tắt:  
* **Trường Build (JNI)**: ghi lại `android.os.Build.*` trong các tiến trình mục tiêu.  
* **Hook property**: trình bày các thuộc tính hệ thống giả mạo cho các tiến trình mục tiêu (một bản ánh xạ lại vùng thuộc tính theo từng tiến trình kiểu clean-room, không hook hàm).  
* **resetprop**: ghi lại các thuộc tính hệ thống, được quản lý theo nhóm: identity, version, boot state, SELinux, adb/usb, anti-emulator và một lượt dọn dẹp. Trong một chế độ có giới hạn phạm vi, các nhóm identity và version nằm ngoài resetprop trên toàn thiết bị (Zygisk cung cấp chúng theo từng tiến trình), các nhóm boot/lock/SELinux vẫn mang tính global.  
* **DRM / Widevine** (mặc định tắt): báo cáo một mức bảo mật Widevine được chọn, L1 hoặc L3, cho các ứng dụng đọc nó. Theo mặc định nó tuân theo phạm vi ở trên, đặt `drm_targets` (một danh sách ứng dụng) để áp dụng giả mạo DRM chỉ cho những ứng dụng đó, độc lập với `scope_mode`: mô-đun vẫn được tải trong một ứng dụng được liệt kê chỉ để phục vụ DRM hook, ngay cả khi ứng dụng đó nằm ngoài phạm vi chính. Trống hoặc không có nghĩa là tuân theo phạm vi. (Yêu cầu một chế độ có phạm vi, không phải Global.)  

### Fields: set, empty, delete hoặc skip
Bên trong đối tượng `COPG-VD`, mỗi trường Build có bốn trạng thái:  
* **Set**: `"KEY": "value"` ghi giá trị.  
* **Empty**: `"KEY": ""` ghi một giá trị rỗng.  
* **Delete**: liệt kê khóa trong `"COPG-VD-Delete": [ ... ]` ở cấp cao nhất để loại bỏ nó (một trường Build trở thành null, một thuộc tính bị loại bỏ bằng `resetprop --delete`).  
* **Skip**: bỏ khóa ra hoàn toàn, giá trị của chính ROM được giữ lại.  

Một danh sách `"global_fields": [ ... ]` áp dụng các trường Build được nêu tên trên toàn thiết bị ngay cả trong một chế độ có giới hạn phạm vi, để giữ cho một giá trị nhất quán ở mọi nơi: chỉ dành cho các trường an toàn về tính nhất quán (ví dụ bản vá bảo mật), không bao giờ dành cho identity và không bao giờ dành cho nhóm phiên bản Android.  

### Ví dụ tệp cấu hình JSON
`/data/adb/COPG-VD/COPG-VD.json`
```json
{
  "Instructions": "All fields are OPTIONAL and skipped if not provided. Use strings in double quotes only.",
  "Strings extracted from": "https://dl.google.com/developers/android/CANARY/images/factory/tegu_beta-zp11.261120.006-factory-fecd7c6d.zip",
  "scope_mode": "playstore",
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "BOOTLOADER": "unknown",
    "BOARD": "tegu",
    "HARDWARE": "tegu",
    "DISPLAY": "ZP11.261120.006",
    "ID": "ZP11.261120.006",
    "HOST": "c0cd3b326a6e",
    "INCREMENTAL": "17159518",
    "TIMESTAMP": "1796765702",
    "PREVIEW_SDK": "20261209",
    "USER": "android-build",
    "SDK_FINGERPRINT": "1f10a21c9358f4c23597cb994cf38e91",
    "UUID": "IHlS4O_rTD7P4bghTnYk2tP3g5UhG0hIbcn711vmdMg",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  }
}
```
Hãy chắc chắn chỉ dùng chuỗi trong dấu ngoặc kép.  
Khối ở trên và `module/COPG-VD.json.example` được làm mới theo mỗi bản phát hành, trực tiếp từ factory image mới nhất của Google.  

### Giữ cho fingerprint luôn mới
`fingerprint-update.sh` tải tệp đó về và cập nhật cấu hình của bạn, từ WebUI (**Kiểm tra cập nhật** / **Cập nhật ngay**) hoặc tự động **mỗi lần khởi động một lần** (**Tự động cập nhật JSON khi khởi động**, bật theo mặc định).  
* `/data/adb/COPG-VD/COPG-VD.json` được cập nhật tại chỗ, và nội dung trước đó được giữ lại ngay bên cạnh dưới dạng `COPG-VD.json.bak`.  
* Chỉ các trường build được ghi lại (fingerprint, ID, display, incremental, timestamp, bản vá bảo mật, preview SDK, SDK fingerprint, UUID, host, user). Mọi thứ khác mà bạn đã tùy chỉnh đều được giữ nguyên: các khóa bổ sung, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, các đối tượng khác, thứ tự khóa và định dạng.  
* Nó không bao giờ lùi về sau: một bản build thượng nguồn cũ hơn bản đã cài sẽ bị từ chối. Đây là chuyện thường tình (repo có thể tụt lại sau một cấu hình bạn đã cập nhật bằng tay). Việc tải xuống dùng `curl` khi thiết bị có sẵn, nếu không thì dùng busybox `wget` của trình quản lý root, vốn không thể xác thực chứng chỉ TLS: vì vậy mọi thứ được tải về đều mang một chữ ký được kiểm tra trước tiên, và mọi giá trị đều được xác thực trước khi sử dụng.  
* Nếu hồ sơ của bạn là **một chiếc Pixel khác**, nó được cập nhật trong kênh của riêng nó, tìm theo đúng bản build của nó. Nếu thiết bị hoặc bản build không có trong danh sách (`BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT` khác), sẽ không có gì được áp dụng: một fingerprint Pixel trên một hồ sơ khác còn tệ hơn một fingerprint cũ.  
* Khi khởi động, nó chạy trong nền và tiếp tục thử lại trong khoảng 10 phút, vì wifi thường chưa hoạt động khi quá trình khởi động hoàn tất. Nó không bao giờ làm chậm quá trình khởi động.  
* `resetprop` được áp dụng lại ngay sau một lần cập nhật, nhưng `android.os.Build` được ghi bởi module zygisk khi zygote khởi động: **khởi động lại** để các giá trị mới đến được với các ứng dụng.  
* Nhật ký tại `/data/adb/COPG-VD/update.log`.  

### Phiên bản Android
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` và `CODENAME` mô tả **ROM của bạn**, không phải thiết bị đang bị giả mạo, nên theo mặc định chúng không bị thay đổi. Nếu bạn muốn các ứng dụng thấy một phiên bản khác, bạn quyết định bằng **Giả mạo phiên bản Android** trong tab **Thiết bị**, nơi cho thấy mỗi lựa chọn sẽ làm gì trước khi bạn khởi động lại.  
* Chúng không nằm trong cấu hình đi kèm và trình cập nhật không bao giờ ghi chúng.  
* Các lựa chọn:  
  * **Không bao giờ** (mặc định): dùng chính phiên bản của ROM.  
  * **Tối đa bằng ROM này**: phiên bản trong hồ sơ, khi nó bằng hoặc cũ hơn. Phiên bản, SDK và tên mã được áp dụng cùng nhau hoặc không áp dụng gì cả: chỉ cần một trong số đó là đủ và phần còn lại sẽ được điền vào, còn các giá trị không khớp nhau sẽ bị từ chối.  
  * **Buộc**: phiên bản và tên mã đúng y như trong hồ sơ, kể cả khi mới hơn ROM của bạn. Các ứng dụng có thể nhận ra những giá trị không khớp nhau, và các ứng dụng của Google có thể bị sập. Lựa chọn này giữ nguyên cho đến khi bạn thay đổi nó.  
* **Số SDK không bao giờ vượt quá giá trị thật**, dù chọn gì đi nữa: các ứng dụng sẽ gọi những API không tồn tại, các ứng dụng của Google bị sập, và điện thoại cứ khởi động lại liên tục (một **softloop**).  
* **Nó tự hoàn tác.** Nếu điện thoại bị softloop hoặc không khởi động xong với phiên bản đã đổi, module sẽ quay về **Không bao giờ** và WebUI sẽ báo cho bạn. Nhấn **Thử lại** để thử lần nữa.  
* Phiên bản thật được đọc từ `/system/build.prop`, không bao giờ từ `getprop`: vì đó chính là thứ mà module này làm giả.  

### Phân tích
**Phân tích** trong WebUI (hoặc `fingerprint-update.sh analyze`) kiểm tra cấu hình ở trạng thái hiện tại: phiên bản so với ROM, liệu tệp còn phân tích cú pháp được hay không (một tệp hỏng khiến module giả mạo **không gì cả**, và chỉ logcat mới cho biết điều đó), liệu fingerprint có khớp với các trường xung quanh hay không, các khóa mà module không đọc, các ngày tháng, và liệu các prop đã mang sẵn những gì cấu hình yêu cầu hay chưa.  

### WebUI
WebUI là tùy chọn (mọi thứ đều có thể chỉnh sửa trực tiếp trong tệp cấu hình JSON) nhưng nó là cách dễ dàng để điều khiển module. Nó có sáu tab: **Giới thiệu**, **Thiết bị** (mọi trường, đặt theo từng trạng thái, nhóm theo danh mục), **Spoofing** (scope và engines), **Hệ thống** (các nhóm resetprop), **Công cụ** (Phân tích, Kiểm tra cập nhật, Cập nhật ngay, Lấy hồ sơ Pixel, Sao lưu/Khôi phục, tự động cập nhật khi khởi động, nhật ký trực tiếp và Chẩn đoán) và **Cập nhật** (các bản cập nhật của chính module). Mọi thứ nó cần đều đi kèm bên trong module, chỉ các tính năng cập nhật của nó truy cập internet khi bạn sử dụng chúng.  
Nếu bạn là người dùng Magisk, hãy dùng KsuWebUI của KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). Bạn cũng có thể dùng WebUI-X Portable của MMRL (https://github.com/MMRLApp/WebUI-X-Portable/releases) hoặc STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Cài đặt trong cấu hình
`COPG-VD.json` mang các cài đặt của nó ngay cạnh hồ sơ, để các lựa chọn của bạn đi theo cùng bản sao lưu và có thể chỉnh sửa bằng tay: `scope_mode`, các công tắc của engine, các nhóm resetprop, `global_fields`, và một đối tượng `COPG-VD-Settings` (`resetprop`, `autoupdate`, `spoof_version`). Mọi thứ đều nằm trong một tệp duy nhất này: các script khởi động và WebUI đọc các cài đặt trực tiếp từ nó, nên các lựa chọn của bạn vẫn còn sau một lần cập nhật module. `"spoof_version": "force"` còn cần xác nhận được thực hiện trong WebUI của chính điện thoại đó, nên việc khôi phục một bản sao lưu cũ không thể bật nó sau lưng bạn.  

## Cập nhật tăng dần (VDLU)

COPG-VD đi kèm engine **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (được nhúng trong `module/vdlu/`): mô-đun tự cập nhật bằng cách chỉ tải về những tệp đã thay đổi (các blob định địa chỉ theo nội dung + một `manifest.json` đã ký), thay vì tải lại toàn bộ `.zip`. Hồ sơ **Hardened**: chữ ký ed25519 là bắt buộc và việc hạ cấp bị chặn, tệp `.zip` đầy đủ vẫn hợp lệ như một phương án dự phòng.

- **`vdlu/`** (đi kèm trong zip): `update.sh` (engine) + `vdlu-verify` + `config.default` + `keyring/` (khóa công khai).
- **Trạng thái** trong `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), nằm ngoài mô-đun, tồn tại sau khi flash lại.
- **Kích hoạt khi khởi động:** `post-fs-data.sh`, trước zygote, COPG-VD có `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), nên tệp `.so` mới được chuẩn bị và hoán đổi trước khi zygote ánh xạ nó.
- **WebUI:** một bảng **Cập nhật** (`webroot/vdlu.js`) với thông báo tiến trình và nút hủy.
- **Phát hành:** xem `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, lưu trữ manifest, `vdlu-gc` dọn các blob mồ côi, đẩy Pages theo lô).

<!-- vd-docs -->
## Tài liệu

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/vi-Home)**: tài liệu đầy đủ, có thể xem trực tuyến.
- **[Hướng dẫn sử dụng](https://github.com/VD171/COPG-VD/wiki/vi-USER-GUIDE)**: cách cài đặt, WebUI và sử dụng hàng ngày.
- **[Tham chiếu cấu hình](https://github.com/VD171/COPG-VD/wiki/vi-CONFIGURATION)**: mọi thiết lập trong tệp cấu hình và chức năng của nó.
- **[Kiến trúc](https://github.com/VD171/COPG-VD/wiki/vi-ARCHITECTURE)** và **[Cấu trúc tệp](https://github.com/VD171/COPG-VD/wiki/vi-FILE-STRUCTURE)**: cách spoofing hoạt động và mọi thứ nằm ở đâu.
- **[Tác nhân AI](https://github.com/VD171/COPG-VD/wiki/vi-AI-AGENTS)**: điều khiển cấu hình và trình cập nhật không cần giao diện.

<!-- /vd-docs -->

## Xem thêm

- **[VDBackup](https://github.com/VD171/VD-Backup)**: sao lưu và khôi phục toàn bộ ứng dụng và dữ liệu bằng quyền root, điều khiển hoàn toàn từ một WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: một daemon SSH chạy bằng quyền root độc lập (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: các dịch vụ Google của bạn (RCS, Wallet, chứng thực Play Integrity), đọc trên thiết bị qua root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: một trình cài đặt sideload bằng quyền root mượt mà cho APK đơn, hàng loạt và tách, kèm nút bật/tắt trình xác minh Play Protect và giả mạo nguồn cài đặt.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: trình gỡ lỗi phương thức trên thiết bị, đọc mỗi mục bằng mọi phương thức có thể đọc nó rồi so sánh cạnh nhau.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: một engine tự cập nhật tăng dần, không cần flash, được nhúng vào các mô-đun KernelSU, APatch và Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: ngôi nhà và danh mục của hệ sinh thái Android của VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: một tập dữ liệu dấu vân tay `build.prop` của Pixel (fork của [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: dùng Telegram như một kho lưu trữ đối tượng từ một Go CLI nhỏ gọn.

## Liên hệ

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

## Giấy phép

**AGPL-3.0-or-later**: xem [LICENSE](LICENSE). COPG-VD là một bản fork bởi VD171 của COPG gốc bởi AlirezaParsi (Apache-2.0), được cấp phép lại theo GNU AGPL-3.0-or-later. COPYLEFT MẠNG: nếu bạn chạy một phiên bản đã sửa đổi, kể cả dưới dạng dịch vụ, bạn phải cung cấp mã nguồn của nó. Các thành phần của bên thứ ba được ghi công trong [NOTICE](NOTICE.md).

## Nhãn hiệu

COPG-VD là một dự án độc lập, không chính thức. Nó không liên kết với, không được chứng thực bởi, cũng không được tài trợ bởi Google LLC. "Google", "Google Play", "Pixel", "Android" cùng các tên gọi và logo liên quan là thương hiệu của Google LLC. COPG-VD chạy hoàn toàn trên thiết bị của bạn.

## Thẻ

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Tham gia kênh để nhận cập nhật:** @Priv8_VD https://t.me/Priv8_VD
