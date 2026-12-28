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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · Türkçe · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Yapılandırma referansı

Tüm modül tek bir dosya tarafından yönetilir: `/data/adb/COPG-VD/COPG-VD.json`. WebUI onu sizin
için yazar, ancak elle de düzenleyebilirsiniz. Birlikte gelen bir örnek
`module/COPG-VD.json.example` konumundadır.
Bu, tek doğruluk kaynağıdır. Modül dizinindeki kopya yalnızca son açılışın ne uyguladığının bir kaydıdır.
`/data/adb/COPG-VD.json` konumundaki daha eski bir sürümden kalan bir yapılandırma otomatik olarak bu
dizine taşınır. Modülün kendi günlüğü ve durumu (`update.log`, `update.state`,
`version.state`) ile modül güncelleyicisinin klasörü (`vdlu/`) de burada bulunur.

Kurallar:

- **Dizeler yalnızca çift tırnak kullanır**, JSON'daki gibi.
- **Her alan isteğe bağlıdır.** Sağlanmayan bir alan atlanır ve ROM'un kendi değeri
  korunur.
- Elle düzenledikten sonra **Analiz Et** çalıştırın: ayrıştırılamayan bir dosya modülün
  **hiçbir şey** sahtelememesine neden olur ve bunu yalnızca logcat söyler.

## Üst düzey anahtarlar

| Anahtar | Tür | Anlam |
|---|---|---|
| `scope_mode` | string | `playstore` (varsayılan), `global`, `whitelist` veya `blacklist`. Bkz. [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | `scope_mode` `whitelist` iken sahtelemeyi alan paketler. |
| `scope_blacklist` | array | `scope_mode` `blacklist` iken hariç tutulan paketler. |
| `scope_playstore_targets` | array | `scope_mode` `playstore` iken sahtelemeyi alan süreçler. Boş veya yoksa Google Play hizmetleri, onun unstable süreci ve Play Store anlamına gelir. |
| `COPG-VD` | object | Profil: sunulacak Build alanları (aşağıya bakın). |
| `COPG-VD-Delete` | array | Ayarlamak yerine kaldırılacak alan adları (Build alanı null olur, bir özellik `resetprop --delete` ile kaldırılır). |
| `COPG-VD-Settings` | object | Profille birlikte seyahat eden modül ayarları (aşağıya bakın). |
| `motor_jni` | bool | Build alanları motoru (`android.os.Build.*` değerlerini yeniden yazar). Varsayılan `true`. |
| `motor_prop_hook` | bool | Süreç başına özellik motoru (temiz-oda özellik yeniden eşlemesi). Yalnızca `prop_method` `mmap` iken çalışır. |
| `prop_method` | string | `off` (varsayılan) veya `mmap`. `off` iken özellik motoru hiçbir şey yapmaz. |
| `resetprop` | object | Cihaz geneli özellik grupları: `{ "enabled": true, "grupos": { "identity": true } }`. Gruplar `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` ve `cleanup` şeklindedir. Belirtilmeyen bir grup açıktır. |
| `motor_drm` | bool | DRM / Widevine motoru. Varsayılan `false`. |
| `drm_targets` | array | `scope_mode`'dan bağımsız olarak DRM sahtelemesini alan uygulamalar. Boş = kapsamı takip et. |
| `global_fields` | array | Yalnızca tutarlılık açısından güvenli alanlar için, kapsamlı bir modda bile cihaz genelinde uygulanan Build alanları. |
| `process_overrides` | object | Süreç başına alan geçersiz kılmaları: `{ "process.name": { "FIELD": "value" } }`. Bir girdi o uygulamanın alt süreçlerini de kapsar. |
| `verbose_logs` | bool | Hata ayıklama için ekstra logcat ayrıntısı. Varsayılan `false`. |

## `COPG-VD` profil nesnesi

Her giriş, hedeflenen süreçlere sunulan bir cihaz alanıdır. Yaygın olanlar:

| Grup | Alanlar |
|---|---|
| Kimlik | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Sürüm (özel) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

`*_FOR_ATTESTATION` Build alanları (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) kendi başlarına
anahtar değildir: her zaman düz alanı yansıtırlar, böylece ikisi asla çelişmez. `TYPE` ve `TAGS`
her zaman `user` ve `release-keys` olarak sunulur.

> **Sürüm grubu özeldir.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` ve `CODENAME`
> ROM'unuzu tanımlar, sahtelenen cihazı değil. Birlikte gelen profilde yoktur ve yalnızca
> `COPG-VD-Settings.spoof_version` izin verdiğinde uygulanır. SDK numarası asla ROM'unkinin üzerine
> çıkmaz, çünkü bu telefonu softloop yapar. Bkz. [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Alan durumları

| Durum | Nasıl | Sonuç |
|---|---|---|
| Ayarla | `"KEY": "value"` | Değeri yazar. |
| Boş | `"KEY": ""` | Boş bir değer yazar. |
| Sil | `"COPG-VD-Delete": [ ... ]` içindeki ad | Alanı kaldırır. |
| Atla | anahtarı dışarıda bırakın | ROM'un kendi değerini korur. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` veya `L3`), `motor_drm` açıkken bildirilen Widevine
seviyesidir.

## `COPG-VD-Settings`

Profille birlikte seyahat eden ayarlar, böylece bir yedek seçimlerinizi taşır.

| Anahtar | Tür / değerler | Anlam |
|---|---|---|
| `resetprop` | bool | Cihaz geneli resetprop motorunun çalışıp çalışmayacağı. |
| `autoupdate` | bool | `fingerprint-update.sh`'nin önyükleme başına bir kez çalışıp çalışmayacağı. Varsayılan açık. |
| `lang` | dil kodu | WebUI'de en son seçilen dil. |
| `spoof_version` | `never` / `rom` / `force` | Android sürüm grubunun nasıl uygulanacağı. `never` varsayılandır. `rom` aynı ya da daha eski bir sürümü uygular, dört alanın tümü birlikte ya da hiçbiri. `force` sürümü ve kod adını yazıldığı gibi uygular ve ayrıca o telefonun WebUI'sinde verilen onayı da gerektirir. SDK asla ROM'unkinin üzerine çıkmaz. |

## `global_fields`

Bu listedeki Build alanları, bir değerin her yerde tutarlı olması için kapsamlı bir modda
bile cihaz genelinde uygulanır. Onu yalnızca tutarlılık açısından güvenli alanlar için
kullanın: security patch olağan olanıdır. Buraya identity veya Android sürüm grubunu
**asla** koymayın.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Modül güncelleyicisi

Modülün kendi güncelleyicisi, ayarlarını `/data/adb/COPG-VD/vdlu/config` içinde, satır başına bir
`key=value` olarak tutar. **Güncellemeler** sekmesi onu sizin için yazar.

| Anahtar | Varsayılan | Anlamı |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | İmzalı güncelleme beslemesinin okunduğu yer. |
| `channel` | `stable` | Hangi sürüm hattının izleneceği. |
| `auto_on_reboot` | `1` | Her açılışta yeni bir sürüm arar. Hâlihazırda sürmekte olan bir güncelleme her durumda tamamlanır. |
| `auto_on_webui_open` | `1` | WebUI açıldığında yeni bir sürüm arar. |
| `net_policy` | `any` | Otomatik bir denetimin hangi ağları kullanabileceği. |
| `boot_retry_minutes` | `1440` | Henüz ağ yokken bir açılışın denemeyi ne kadar sürdüreceği. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Beslemenin nasıl doğrulandığı. Oldukları gibi bırakın: doğru anahtar olmadan her güncelleme reddedilir. |

Eksik bir `source`, `channel`, `key_id` veya `boot_retry_minutes` açılışta yerine konur. İki `auto_*`
anahtarı sizin tercihinizdir ve asla geri yüklenmez.

## Örnek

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

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
