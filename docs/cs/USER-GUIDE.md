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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · Čeština · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Uživatelská příručka

COPG-VD přepisuje otisk zařízení a build tak, aby aplikace, které zvolíte, viděly Pixel
místo vašeho skutečného zařízení. Tato příručka vás provede od instalace po funkční
nastavení a volbami po cestě. Pro každé pole a hodnotu viz [CONFIGURATION.md](CONFIGURATION.md);
jak to funguje uvnitř, viz [ARCHITECTURE.md](ARCHITECTURE.md).

## Instalace

1. Nahrajte zip v KernelSU, APatch nebo Magisk a restartujte.
2. Zygisk musí být aktivní (vestavěný, nebo ReZygisk / Zygisk Next). Uživatelé Magisku: zapněte Zygisk.
3. Modul přichází s profilem Pixelu, takže hned po restartu vidí stack Google Play už
   tento Pixel. S funkčním otiskem nepotřebujete PlayIntegrityFix ani
   GooglePhotosUnlimited.

Otevřete WebUI ze svého root manageru pro ovládání modulu. Uživatelé Magisku ji otevřou
pomocí [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) nebo [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) nebo [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases). Vše
lze také upravovat přímo v `/data/adb/COPG-VD/COPG-VD.json`.

## Kdo vidí spoof (rozsah)

`scope_mode` rozhoduje, které procesy obdrží podvrženou identitu. V rozsahovém režimu je
identita doručena per proces pomocí Zygisku a **není** uniknuta zbytku systému přes
globální vlastnosti.

| Režim | Kdo dostane spoof |
|---|---|
| `playstore` (výchozí) | Pouze stack Play: Google Play services, jeho nestabilní proces a Play Store. |
| `global` | Celé zařízení: každý proces. |
| `whitelist` | Pouze aplikace uvedené v `scope_whitelist`. |
| `blacklist` | Každá aplikace kromě těch v `scope_blacklist`. |

Začněte s `playstore`. Je to nejlehčí volba a drží spoof stranou od nesouvisejících
aplikací.

## Enginy

Každý engine je nezávislý a lze jej vypnout. Pole Build a resetprop jsou ve výchozím stavu
zapnuté, hook vlastností a DRM jsou vypnuté.

- **Pole Build (`motor_jni`)**: přepisuje `android.os.Build.*` v cílených procesech. To je
  to, co čte většina aplikací.
- **Hook vlastností (`motor_prop_hook`)**: předkládá cíleným procesům podvržené systémové
  vlastnosti, pomocí clean-room přemapování oblasti vlastností per proces (žádný hook
  funkce). Ve výchozím stavu vypnuto: zapněte jej v záložce Spoofing
  (`"prop_method": "mmap"`).
- **resetprop**: přepisuje systémové vlastnosti napříč zařízením, po skupinách (identita,
  verze, stav bootu, SELinux, adb/usb, anti-emulátor a čisticí průchod). V rozsahovém
  režimu zůstávají skupiny identity a verze mimo průchod napříč zařízením (Zygisk je
  doručuje per proces), skupiny bootu, zámku a SELinuxu zůstávají globální. Přepněte jej
  v `COPG-VD-Settings.resetprop`.
- **DRM / Widevine (`motor_drm`, ve výchozím stavu vypnuto)**: hlásí zvolenou
  bezpečnostní úroveň Widevine (L1 nebo L3) aplikacím, které ji čtou. Viz sekce DRM níže.

## Udržování otisku čerstvého

Otisk stárne: Google rotuje tovární obrazy a starý pomalu ztrácí hodnotu.
`fingerprint-update.sh` udržuje ten váš aktuální, z nejnovějšího továrního obrazu Google.

- Z WebUI (záložka Nástroje): **Zkontrolovat aktualizaci** a **Aktualizovat nyní**.
- Samo o sobě, **jednou za boot**: **Automaticky aktualizovat JSON při startu** (ve výchozím stavu
  zapnuto). Běží na pozadí, zkouší to znovu po dobu asi deseti minut, protože wifi při
  bootu obvykle ještě není nahoře, a nikdy boot nezdržuje.
- Přepisuje pouze pole build (fingerprint, ID, display, incremental, timestamp, bezpečnostní
  záplata, preview SDK, SDK fingerprint, UUID, host, user). Vše, co jste si přizpůsobili, je
  zachováno a předchozí obsah je uložen jako `.bak`.
- Nikdy nejde zpět (starší upstream build je odmítnut). Profil jiného Pixelu se aktualizuje
  v rámci vlastního kanálu, který se najde podle přesného buildu. Pokud zařízení nebo build
  v seznamu není, neaplikuje nic: otisk Pixelu na jiném profilu je horší než starý.
- `resetprop` je znovu aplikován hned po aktualizaci, ale `android.os.Build` se zapisuje
  při startu zygote, takže **restartujte**, aby nové hodnoty dorazily k aplikacím. Log:
  `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## Past na verzi Androidu

Nejtěžší věc, kterou je třeba udělat správně. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` a
`CODENAME` popisují **vaši ROM**, ne zařízení, které podvrhujete. Říct aplikacím, že SDK
je novější, než framework ve skutečnosti je, je přiměje volat API, která neexistují:
aplikace Google spadnou, telefon se restartuje a začne znovu. Samotný boot se dokončí,
takže je to **softloop**, který nic nezanechá v boot logách.

Tato pole nejsou v dodávané konfiguraci a updater je nikdy nezapisuje. **Spoof Android
version** (`COPG-VD-Settings.spoof_version`) rozhoduje, zda se vůbec aplikují:

- `never` (výchozí): použije se vlastní verze ROM.
- `rom`: aplikuje verzi z profilu, pokud je stejná jako verze ROM nebo starší. Čtyři pole se
  aplikují společně, nebo vůbec. Stačí jedno z nich, zbytek se doplní a hodnoty, které k sobě
  nepatří (Android 15 s SDK 33), se odmítnou.
- `force`: aplikuje verzi a kódové jméno přesně tak, jak jsou v profilu, i novější než ROM.
  Aplikace si mohou všimnout hodnot, které si odporují, a aplikace Google mohou padat. Zůstane
  zapnuté, dokud to nezměníte.

Číslo SDK nikdy nepřekročí číslo ROM, ať zvolíte cokoli. Záložka Zařízení ukáže, co by každá volba
udělala, ještě než restartujete, a **Analyzovat** vysvětlí, proč se verze neaplikuje.

**Změna se sama vrátí.** Start se změněnou verzí je první minuty ve zkušebním režimu. Pokud se
telefon dostane do softloopu nebo nedokončí start, modul se vrátí na `never` a WebUI to oznámí.
Klepněte na **Zkusit znovu** a zkuste to ještě jednou.

Skutečná verze se čte z `/system/build.prop`, nikdy z `getprop` (což je právě to, co
tento modul falšuje). `force` potřebuje také potvrzení udělené ve WebUI daného telefonu,
takže obnovení staré zálohy ho nemůže zapnout za vašimi zády.

## DRM / Widevine

Ve výchozím stavu vypnuto (`motor_drm`). Když je zapnuto, hlásí zvolenou úroveň Widevine,
`DRM_SECURITY_LEVEL` (`L1` nebo `L3`), aplikacím, které ji čtou.

Ve výchozím stavu DRM spoof následuje `scope_mode`. Chcete-li jej místo toho aplikovat na
konkrétní sadu aplikací, nezávisle na hlavním rozsahu, uveďte je v `drm_targets`. Modul
pak zůstává v uvedené aplikaci načten **pouze** kvůli DRM hooku, i když je tato aplikace
mimo hlavní rozsah, prázdný nebo chybějící seznam znamená následovat rozsah. To vyžaduje
rozsahový režim (ne `global`) a projeví se při příštím **restartu**.

## Analyzovat: zkontrolujte svou konfiguraci

**Analyzovat** ve WebUI (nebo `fingerprint-update.sh analyze`) prověří konfiguraci v
aktuálním stavu a řekne vám, co je špatně, dříve než to udělá aplikace:

- verzi proti ROM (způsobila by softloop?),
- zda se soubor stále parsuje (poškozený přiměje modul podvrhnout **nic**, a řekl by to
  pouze logcat),
- zda otisk souhlasí s poli kolem sebe,
- klíče, které modul nečte, podezřelá data a zda živé vlastnosti už nesou to, co
  konfigurace žádá.

Spusťte jej, kdykoli konfiguraci upravíte ručně.

## WebUI

Volitelné, ale snadný způsob, jak vše ovládat. Šest záložek:

- **O aplikaci**: informace o modulu a verzi.
- **Zařízení**: každé pole build, nastavené per stav a seskupené podle kategorie.
- **Spoofing**: režim rozsahu a přepínače enginů.
- **Systém**: skupiny resetprop.
- **Nástroje**: Analyzovat, Zkontrolovat aktualizaci, Aktualizovat nyní, Stáhnout profil Pixelu,
  Backup / Restore, automatická aktualizace při bootu, živý log a report Diagnostika (jedno
  tlačítko pro přečtení a export všeho užitečného pro hlášení chyby).
- **Aktualizace**: aktualizace samotného modulu, kontrolují a instalují se zde.

Vše, co potřebuje, přichází uvnitř modulu. Na internet sahají jen jeho aktualizační funkce, když je používáš.

## Řešení potíží

- **Aplikace stále vidí skutečné zařízení.** Zkontrolujte rozsah: v `playstore` je pokryt
  pouze stack Play. Potvrďte, že se konfigurace parsuje (spusťte Analyzovat). Po změně enginů,
  `drm_targets` nebo profilu **restartujte**: Zygisk čte rozsah při startu zygote.
- **Google Play stále vidí starý profil.** Ujistěte se, že otisk je čerstvý (Zkontrolovat aktualizaci) a že
  `SECURITY_PATCH` je v `global_fields`, aby zůstal koherentní napříč zařízením. Restartujte
  Google Play services, aby si profil načetly znovu.
- **Telefon se po zapnutí spoofu verze dostane do softloopu.** To je past na verzi Androidu výše.
  Modul si toho všimne a sám se vrátí na `never`. Na starší verzi modulu nastavte `spoof_version`
  zpět na `never` ručně.
- **WebUI se na Magisku neotevře.** Použijte [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) nebo [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) nebo [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases).

<!-- doc-footer -->

---

> _Tato dokumentace byla vytvořena pomocí Claude (Anthropic) a spravuje ji VD171. Opravy a vylepšení jsou vítány, viz [CONTRIBUTING.md](CONTRIBUTING.md)._
