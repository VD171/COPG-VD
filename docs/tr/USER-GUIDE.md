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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · Türkçe · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Kullanıcı Kılavuzu

COPG-VD, seçtiğiniz uygulamaların gerçek cihazınız yerine bir Pixel görmesi için cihaz
parmak izini (fingerprint) ve build bilgilerini yeniden yazar. Bu kılavuz sizi kurulumdan
çalışan bir yapılandırmaya ve yol boyunca karşılaşacağınız seçimlere götürür. Her alan ve
değer için [CONFIGURATION.md](CONFIGURATION.md) bölümüne, iç işleyişi için ise
[ARCHITECTURE.md](ARCHITECTURE.md) bölümüne bakın.

## Kurulum

1. zip dosyasını KernelSU, APatch veya Magisk ile flash edin ve yeniden başlatın.
2. Zygisk etkin olmalıdır (yerleşik olarak ya da ReZygisk / Zygisk Next). Magisk
   kullanıcıları: Zygisk'i etkinleştirin.
3. Modül bir Pixel profiliyle gelir, bu yüzden yeniden başlatmanın hemen ardından Google
   Play yığını o Pixel'i zaten görür. Çalışan bir parmak izi varken PlayIntegrityFix veya
   GooglePhotosUnlimited'e ihtiyacınız yoktur.

Modülü yönetmek için root yöneticinizden WebUI'yi açın. Magisk kullanıcıları onu
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) veya [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) veya [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases) ile açar. Her
şey ayrıca doğrudan `/data/adb/COPG-VD/COPG-VD.json` içinde de düzenlenebilir.

## Sahteleme kimi etkiler (kapsam)

`scope_mode`, hangi süreçlerin sahte kimliği alacağına karar verir. Kapsamlı bir modda
kimlik, Zygisk tarafından her sürece ayrı ayrı iletilir ve genel özellikler aracılığıyla
sistemin geri kalanına **sızdırılmaz**.

| Mod | Sahtelemeyi kim alır |
|---|---|
| `playstore` (varsayılan) | Yalnızca Play yığını: Google Play services, onun kararsız süreci ve Play Store. |
| `global` | Tüm cihaz: her süreç. |
| `whitelist` | Yalnızca `scope_whitelist` içinde listelenen uygulamalar. |
| `blacklist` | `scope_blacklist` içindekiler hariç her uygulama. |

`playstore` ile başlayın. En hafif seçenektir ve sahtelemeyi alakasız
uygulamalardan uzak tutar.

## Motorlar

Her motor bağımsızdır ve kapatılabilir. Build alanları ve resetprop varsayılan olarak açıktır,
property hook ve DRM kapalıdır.

- **Build alanları (`motor_jni`)**: hedeflenen süreçlerde `android.os.Build.*` değerlerini
  yeniden yazar. Çoğu uygulamanın okuduğu budur.
- **Property hook (`motor_prop_hook`)**: sahte sistem özelliklerini hedeflenen süreçlere,
  özellik alanının süreç başına temiz-oda (clean-room) yeniden eşlemesi yoluyla sunar
  (fonksiyon hook'u yok). Varsayılan olarak kapalıdır: Spoofing sekmesinden açın (`"prop_method": "mmap"`).
- **resetprop**: sistem özelliklerini cihaz genelinde, gruplar halinde yeniden yazar
  (identity, version, boot state, SELinux, adb/usb, anti-emulator ve bir temizleme geçişi).
  Kapsamlı bir modda identity ve version grupları cihaz geneli geçişin dışında kalır
  (Zygisk bunları süreç başına iletir), boot, lock ve SELinux grupları genel kalır. Bunu
  `COPG-VD-Settings.resetprop` içinde açıp kapatın.
- **DRM / Widevine (`motor_drm`, varsayılan olarak kapalı)**: okuyan uygulamalara seçilen
  bir Widevine güvenlik seviyesi (L1 veya L3) bildirir. Aşağıdaki DRM bölümüne bakın.

## Parmak izini güncel tutmak

Bir parmak izi eskir: Google fabrika imajlarını döndürür ve eski bir imaj yavaşça değerini
kaybeder. `fingerprint-update.sh` sizinkini en yeni Google fabrika imajından güncel tutar.

- WebUI'den (Araçlar sekmesi): **Güncellemeyi Denetle** ve **Şimdi Güncelle**.
- Kendi başına, **önyükleme başına bir kez**: **Açılışta JSON'u otomatik güncelle** (varsayılan
  olarak açık). Arka planda çalışır, önyüklemede wifi genellikle henüz açık olmadığından
  yaklaşık on dakika boyunca yeniden denemeye devam eder ve önyüklemeyi asla geciktirmez.
- Yalnızca build alanlarını yeniden yazar (fingerprint, ID, display, incremental, timestamp,
  security patch, preview SDK, SDK fingerprint, UUID, host, user). Özelleştirdiğiniz her şey korunur ve önceki
  içerik `.bak` olarak kaydedilir.
- Asla geriye gitmez (daha eski bir yukarı akış build'i reddedilir). Başka bir Pixel'in profili,
  tam build'i üzerinden bulunan kendi kanalı içinde güncellenir. Cihaz veya build listede
  yoksa hiçbir şey uygulamaz: başka bir profildeki bir Pixel parmak izi
  eski bir parmak izinden daha kötüdür.
- Güncellemeden hemen sonra `resetprop` yeniden uygulanır, ancak `android.os.Build` zygote
  başladığında yazılır, bu yüzden yeni değerlerin uygulamalara ulaşması için **yeniden
  başlatın**. Günlük: `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## Android sürümü tuzağı

Doğru yapılması en zor şey. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` ve `CODENAME`
**ROM'unuzu** tanımlar, sahtelediğiniz cihazı değil. Uygulamalara SDK'nın framework'ün
gerçekte olduğundan daha yeni olduğunu söylemek, var olmayan API'leri çağırmalarına neden
olur: Google'ın uygulamaları çöker, telefon yeniden başlar ve baştan başlar. Önyüklemenin
kendisi tamamlanır, bu yüzden bu, önyükleme günlüklerinde hiçbir şey bırakmayan bir
**softloop**'tur.

Bu alanlar gelen yapılandırmada yoktur ve güncelleyici onları asla yazmaz.
**Android sürümünü sahtele** (`COPG-VD-Settings.spoof_version`) bunların hiç uygulanıp
uygulanmayacağına karar verir:

- `never` (varsayılan): ROM'un kendi sürümü kullanılır.
- `rom`: profildeki sürümü, ROM'unkiyle aynı ya da daha eskiyse uygular. Dört alan ya birlikte
  uygulanır ya da hiç uygulanmaz. Bunlardan biri yeterlidir, geri kalanı doldurulur ve birbiriyle
  uyuşmayan değerler (SDK 33 ile Android 15) reddedilir.
- `force`: sürümü ve kod adını, ROM'dan yeni olsa bile, tam olarak profildeki gibi uygular.
  Uygulamalar uyuşmayan değerleri fark edebilir ve Google'ın uygulamaları çökebilir. Siz
  değiştirene kadar açık kalır.

Seçim ne olursa olsun SDK numarası asla ROM'unkinin üzerine çıkmaz. Cihaz sekmesi her seçimin ne
yapacağını siz yeniden başlatmadan önce gösterir ve **Analiz Et** bir sürümün neden uygulanmadığını açıklar.

**Kendiliğinden geri alınır.** Değiştirilmiş bir sürümle yapılan açılış, ilk dakikalarında denemededir.
Telefon softloop'a girerse veya açılışı tamamlayamazsa modül `never` değerine döner ve WebUI bunu
bildirir. Yeniden denemek için **Tekrar Dene** düğmesine dokunun.

Gerçek sürüm `/system/build.prop` dosyasından okunur, asla `getprop` üzerinden değil (ki
bu modülün sahtelediği şeyin ta kendisidir). `force` ayrıca o telefonun WebUI'sinde verilen
onayı da gerektirir, böylece eski bir yedeği geri yüklemek onu sizin arkanızdan açamaz.

## DRM / Widevine

Varsayılan olarak kapalı (`motor_drm`). Açıkken, okuyan uygulamalara seçilen bir Widevine
seviyesini, `DRM_SECURITY_LEVEL` (`L1` veya `L3`), bildirir.

Varsayılan olarak DRM sahtelemesi `scope_mode`'u takip eder. Bunun yerine belirli bir
uygulama kümesine, ana kapsamdan bağımsız olarak, uygulamak için bunları `drm_targets`
içinde listeleyin. Modül o zaman, o uygulama ana kapsamın dışında olsa bile, listelenen
bir uygulamada **yalnızca** DRM hook'u için yüklü kalır, boş veya olmayan bir liste,
kapsamı takip et anlamına gelir. Bu, kapsamlı bir mod gerektirir (`global` değil) ve bir
sonraki **yeniden başlatmada** etkili olur.

## Analiz Et: yapılandırmanızı kontrol edin

WebUI'deki **Analiz Et** (veya `fingerprint-update.sh analyze`), yapılandırmayı olduğu
haliyle denetler ve bir uygulama yapmadan önce neyin yanlış olduğunu size söyler:

- sürümü ROM'a karşı (softloop yapar mı?),
- dosyanın hâlâ ayrıştırılıp ayrıştırılmadığı (bozuk olan modülün **hiçbir şey**
  sahtelememesine neden olur ve bunu yalnızca logcat söyler),
- parmak izinin etrafındaki alanlarla uyuşup uyuşmadığı,
- modülün okumadığı anahtarlar, şüpheli tarihler ve canlı özelliklerin yapılandırmanın
  istediğini zaten taşıyıp taşımadığı.

Yapılandırmayı elle her düzenlediğinizde çalıştırın.

## WebUI

İsteğe bağlı, ancak her şeyi yönetmenin kolay yolu. Altı sekme:

- **Hakkında**: modül ve sürüm bilgisi.
- **Cihaz**: her build alanı, durum başına ayarlanmış ve kategoriye göre gruplanmış.
- **Spoofing**: kapsam modu ve motor anahtarları.
- **Sistem**: resetprop grupları.
- **Araçlar**: Analiz Et, Güncellemeyi Denetle, Şimdi Güncelle, Pixel profili getir, Yedekle/Geri Yükle,
  önyükleme otomatik güncellemesi, canlı günlük ve Tanılama raporu (bir hata raporu için yararlı olan her şeyi okumak ve
  dışa aktarmak için tek bir düğme).
- **Güncellemeler**: modülün kendi güncellemeleri, buradan denetlenir ve uygulanır.

İhtiyacı olan her şey modülün içinde gelir. Yalnızca güncelleme işlevleri, siz onları kullandığınızda internete erişir.

## Sorun giderme

- **Bir uygulama hâlâ gerçek cihazı görüyor.** Kapsamı kontrol edin: `playstore` içinde
  yalnızca Play yığını kapsanır. Yapılandırmanın ayrıştırıldığını doğrulayın (Analiz Et
  çalıştırın). Motorları, `drm_targets`'ı veya profili değiştirdikten sonra **yeniden
  başlatın**: Zygisk, kapsamı zygote başladığında okur.
- **Google Play hâlâ eski profili görüyor.** Parmak izinin güncel olduğundan (Güncellemeyi Denetle)
  ve `SECURITY_PATCH`'in cihaz genelinde tutarlı kalması için `global_fields` içinde
  olduğundan emin olun. Profili yeniden okuması için Google Play services'i yeniden başlatın.
- **Sürüm sahtelemesini etkinleştirdikten sonra telefon softloop yapıyor.** Bu, yukarıdaki Android sürümü
  tuzağıdır. Modül bunu fark eder ve kendiliğinden `never` değerine döner. Modülün daha eski bir
  sürümünde `spoof_version`'ı elle tekrar `never` yapın.
- **WebUI Magisk'te açılmıyor.** [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) veya [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) veya [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases)'u kullanın.

<!-- doc-footer -->

---

> _Bu belgeler Claude (Anthropic) ile oluşturulmuş olup VD171 tarafından yürütülmektedir. Düzeltmeler ve iyileştirmeler memnuniyetle karşılanır, bkz. [CONTRIBUTING.md](CONTRIBUTING.md)._
