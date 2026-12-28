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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · Svenska · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Användarguide

COPG-VD skriver om enhetens fingerprint och build så att apparna du väljer ser en Pixel
istället för din riktiga enhet. Den här guiden tar dig från installation till en fungerande
uppsättning och genom valen längs vägen. För varje fält och värde, se [CONFIGURATION.md](CONFIGURATION.md);
för hur det fungerar inuti, se [ARCHITECTURE.md](ARCHITECTURE.md).

## Installation

1. Flasha zip-filen i KernelSU, APatch eller Magisk och starta om.
2. Zygisk måste vara aktivt (inbyggt, eller ReZygisk / Zygisk Next). Magisk-användare: aktivera Zygisk.
3. Modulen levereras med en Pixel-profil, så direkt efter omstarten ser Google Play-stacken
   redan den Pixeln. Med ett fungerande fingerprint behöver du inte PlayIntegrityFix eller
   GooglePhotosUnlimited.

Öppna WebUI från din root-hanterare för att styra modulen. Magisk-användare öppnar det med
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) eller [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) eller [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases). Allt
kan också redigeras direkt i `/data/adb/COPG-VD/COPG-VD.json`.

## Vem ser spoofen (omfattning)

`scope_mode` avgör vilka processer som får den spoofade identiteten. I ett läge med omfattning levereras
identiteten per process av Zygisk och läcker **inte** ut till resten av
systemet via globala properties.

| Läge | Vem får spoofen |
|---|---|
| `playstore` (standard) | Endast Play-stacken: Google Play services, dess instabila process och Play Store. |
| `global` | Hela enheten: varje process. |
| `whitelist` | Endast apparna som listas i `scope_whitelist`. |
| `blacklist` | Varje app utom de som finns i `scope_blacklist`. |

Börja med `playstore`. Det är det lättaste alternativet och håller spoofen borta
från orelaterade appar.

## Motorerna

Varje motor är oberoende och kan stängas av. Build-fält och resetprop är på som standard,
property-hooken och DRM är av.

- **Build-fält (`motor_jni`)**: skriver om `android.os.Build.*` i de riktade
  processerna. Det är detta de flesta appar läser.
- **Property-hook (`motor_prop_hook`)**: presenterar de spoofade systemproperties för de
  riktade processerna, genom en clean-room-ommappning per process av property-området (ingen
  funktionshook). Av som standard: slå på den på fliken Spoofing (`"prop_method": "mmap"`).
- **resetprop**: skriver om systemproperties över hela enheten, per grupp (identitet,
  version, boot-tillstånd, SELinux, adb/usb, anti-emulator och ett upprensningspass). I ett läge
  med omfattning hålls identitets- och versionsgrupperna utanför passet över hela enheten (Zygisk levererar
  dem per process), grupperna boot, lock och SELinux förblir globala. Växla det i
  `COPG-VD-Settings.resetprop`.
- **DRM / Widevine (`motor_drm`, av som standard)**: rapporterar en vald Widevine-säkerhetsnivå
  (L1 eller L3) till appar som läser den. Se DRM-avsnittet nedan.

## Att hålla fingerprintet färskt

Ett fingerprint åldras: Google roterar fabriksavbildningarna och ett gammalt tappar långsamt värde.
`fingerprint-update.sh` håller ditt aktuellt, från den nyaste Google-fabriksavbildningen.

- Från WebUI (fliken Verktyg): **Sök efter uppdatering** och **Uppdatera nu**.
- På egen hand, **en gång per boot**: **Autouppdatera JSON vid start** (på som standard). Det körs i
  bakgrunden, fortsätter försöka i ungefär tio minuter eftersom wifi oftast inte är uppe ännu
  vid boot, och fördröjer aldrig booten.
- Det skriver bara om build-fälten (fingerprint, ID, display, incremental, timestamp, security
  patch, preview SDK, SDK fingerprint, UUID, host, user). Allt du anpassat behålls, och det tidigare innehållet
  sparas som `.bak`.
- Det går aldrig bakåt (en äldre upstream-build nekas). En profil för en annan Pixel
  uppdateras inom sin egen kanal, som hittas via dess exakta build. Om enheten eller builden
  inte finns i listan tillämpar det ingenting: ett Pixel-fingerprint på en annan profil är sämre
  än ett gammalt.
- `resetprop` tillämpas på nytt direkt efter en uppdatering, men `android.os.Build` skrivs när
  zygote startar, så **starta om** för att nya värden ska nå apparna. Logg:
  `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## Android-versionsfällan

Det svåraste att få rätt. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` och `CODENAME`
beskriver **din ROM**, inte enheten du spoofar. Att säga till appar att SDK är nyare än
ramverket verkligen är får dem att anropa API:er som inte finns: Googles appar kraschar, telefonen
startar om, och allt börjar om. Själva booten slutförs, så det är en **softloop** som
inte lämnar något i boot-loggarna.

Dessa fält finns inte i den levererade konfigurationen och uppdateraren skriver dem aldrig.
**Spoofa Android-version** (`COPG-VD-Settings.spoof_version`) avgör om de tillämpas alls:

- `never` (standard): ROM:ens egen version används.
- `rom`: tillämpar versionen i profilen när den är samma som eller äldre än ROM:ens. De fyra fälten
  tillämpas tillsammans eller inte alls. Ett av dem räcker, resten fylls i, och värden som inte hör
  ihop (Android 15 med SDK 33) avvisas.
- `force`: tillämpar versionen och kodnamnet precis som i profilen, även nyare än ROM:en. Appar kan
  märka värden som inte stämmer överens, och Googles appar kan krascha. Det förblir på tills du
  ändrar det.

SDK-numret går aldrig över ROM:ens, oavsett val. Fliken Enhet visar vad varje val skulle göra innan
du startar om, och **Analysera** förklarar varför en version inte tillämpas.

**Det ångrar sig självt.** En start med ändrad version är på prov under de första minuterna. Om
telefonen hamnar i en softloop eller inte startar klart går modulen tillbaka till `never` och WebUI
talar om det. Tryck på **Försök igen** för att försöka på nytt.

Den riktiga versionen läses från `/system/build.prop`, aldrig från `getprop` (vilket är precis det
som den här modulen förfalskar). `force` kräver också bekräftelsen som getts i WebUI på just den
telefonen, så att återställa en gammal säkerhetskopia kan inte slå på det bakom ryggen på dig.

## DRM / Widevine

Av som standard (`motor_drm`). När det är på rapporterar det en vald Widevine-nivå,
`DRM_SECURITY_LEVEL` (`L1` eller `L3`), till appar som läser den.

Som standard följer DRM-spoofen `scope_mode`. För att istället tillämpa den på en specifik uppsättning appar,
oberoende av huvudomfattningen, lista dem i `drm_targets`. Modulen förblir då
inläst i en listad app **enbart** för DRM-hooken, även när den appen är utanför
huvudomfattningen, en tom eller frånvarande lista betyder följ omfattningen. Detta kräver ett läge med omfattning (inte
`global`), och träder i kraft vid nästa **omstart**.

## Analysera: kontrollera din konfiguration

**Analysera** i WebUI (eller `fingerprint-update.sh analyze`) granskar konfigurationen som den
är och berättar vad som är fel innan en app gör det:

- versionen gentemot ROM:en (skulle den softloopa?),
- om filen fortfarande parsas (en trasig gör att modulen spoofar **ingenting**, och bara
  logcat skulle säga det),
- om fingerprintet stämmer överens med fälten runt det,
- nycklar som modulen inte läser, misstänkta datum och om de aktuella properties redan
  bär det konfigurationen ber om.

Kör det varje gång du redigerar konfigurationen för hand.

## WebUI

Valfritt, men det enkla sättet att styra allt. Sex flikar:

- **Om**: modul- och versionsinfo.
- **Enhet**: varje build-fält, satt per tillstånd och grupperat per kategori.
- **Spoofing**: omfattningsläge och motoromkopplarna.
- **System**: resetprop-grupperna.
- **Verktyg**: Analysera, Sök efter uppdatering, Uppdatera nu, Hämta Pixel-profil, Säkerhetskopiera/Återställ,
  auto-uppdateringen vid boot, liveloggen och Diagnostik-rapporten (en knapp för att läsa och exportera allt användbart för en
  buggrapport).
- **Uppdateringar**: uppdateringar av själva modulen, söks och tillämpas här.

Allt det behöver levereras inuti modulen. Bara dess uppdateringsfunktioner når internet när du använder dem.

## Felsökning

- **En app ser fortfarande den riktiga enheten.** Kontrollera omfattningen: i `playstore` täcks bara Play-
  stacken. Bekräfta att konfigurationen parsas (kör Analysera). Efter att ha ändrat motorer,
  `drm_targets` eller profilen, **starta om**: Zygisk läser omfattningen när zygote startar.
- **Google Play ser fortfarande den gamla profilen.** Se till att fingerprintet är färskt (Sök efter uppdatering) och
  att `SECURITY_PATCH` finns i `global_fields` så att det förblir koherent över hela enheten. Starta om
  Google Play services så att det läser profilen igen.
- **Telefonen softloopar efter att versionsspoofing aktiverats.** Det är Android-versionsfällan
  ovan. Modulen märker det och går tillbaka till `never` av sig själv. På en äldre version av
  modulen ställer du tillbaka `spoof_version` till `never` för hand.
- **WebUI öppnas inte på Magisk.** Använd [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) eller [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) eller [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases).

<!-- doc-footer -->

---

> _Denna dokumentation genererades med Claude (Anthropic) och underhålls av VD171. Rättelser och förbättringar välkomnas, se [CONTRIBUTING.md](CONTRIBUTING.md)._
