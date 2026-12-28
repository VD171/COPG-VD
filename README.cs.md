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
  <b>COPG-VD je spoofer zařízení: přepisuje fingerprint a build zařízení tak, aby aplikace viděly zařízení, které si zvolíš, místo toho skutečného.</b><br>
  Běží na Zygisku (KernelSU, APatch nebo Magisk) a ve výchozím nastavení omezuje spoofing na stack Google Play: takže je lehčí a robustnější alternativou k PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/cs-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/cs-USER-GUIDE">Uživatelská příručka</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/cs-CONFIGURATION">Referenční příručka konfigurace</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/cs-ARCHITECTURE">Architektura</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/cs-FILE-STRUCTURE">Struktura souborů</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/cs-AI-AGENTS">AI agenti</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · Čeština · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/cs/device.png" width="24%" alt="Device"> <img src="docs/screenshots/cs/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/cs/system.png" width="24%" alt="System"> <img src="docs/screenshots/cs/tools.png" width="24%" alt="Tools">
</p>

---

## Proč

Stále více aplikací odmítá běžet, nebo se tiše přepne do omezeného režimu, když zařízení, které vidí, není čistý, certifikovaný telefon: kontroly certifikace, úrovně DRM i kontroly zařízení specifické pro aplikaci čtou všechny fingerprint buildu a systémové properties. COPG-VD tuto identitu přepíše, takže aplikace vidí koherentní Pixel (nebo jakékoli zařízení, které nakonfiguruješ) místo toho tvého skutečného. S funkčním fingerprintem obvykle nepotřebuješ PlayIntegrityFix ani GooglePhotosUnlimited: je to lehčí a robustnější alternativa a ve výchozím nastavení omezuje spoofing na stack Google Play, takže zbytek systému zůstane nedotčen.

## Funkce

- **Řízení rozsahu:** doruč spoofovanou identitu jen stacku Google Play (výchozí), celému zařízení, whitelistu, nebo všemu kromě blacklistu. V omezeném režimu doručuje Zygisk identitu pro každý proces zvlášť, takže nikdy neunikne přes globální properties.
- **Nezávislé engines:** pole Build (přepis `android.os.Build.*` přes JNI), property hook pro každý proces typu clean-room (bez hooku funkce), seskupené `resetprop` a volitelná úroveň DRM / Widevine (L1 nebo L3) s vlastním seznamem cílů. Každý lze vypnout.
- **Řízení po polích:** každé pole Build lze nastavit, vyprázdnit, smazat nebo přeskočit, se seznamem `global_fields` pro hodnoty, které musí zůstat konzistentní na celém zařízení.
- **Vždy čerstvý fingerprint:** profil Pixelu je součástí balení a jednou za boot se sám aktualizuje z nejnovějšího továrního image Google, přes WebUI si můžeš stáhnout i jiný profil Pixelu. Nikdy nejde zpět a odmítne profil pro jiné zařízení.
- **Bezpečná politika verze Androidu:** SDK se pod žádnou politikou nezvyšuje nad tvůj skutečný framework (jeho zvýšení telefon jen softloopuje).
- **Analyzovat:** prověří konfiguraci proti tvé ROM a props a označí jakoukoli nekoherenci dřív, než se dostane k aplikacím.
- **WebUI:** šest záložek k ovládání všeho, běží lokálně a na internet sahají jen aktualizační funkce, když je používáš, konfigurační soubor nese všechna nastavení, takže přežijí aktualizaci modulu.
- **Přírůstková samoaktualizace (VDLU)** a nativní knihovna se **čtyřmi ABI** (arm64-v8a, armeabi-v7a, x86, x86_64).

## AI agenti

COPG-VD lze skriptovat headless: celý modul je řízen jedním souborem JSON (`/data/adb/COPG-VD/COPG-VD.json`) a jediným shell vstupním bodem, `fingerprint-update.sh`, se stabilními slovesy (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` a dalšími). Agent běžící jako root umí číst a zapisovat konfiguraci a provést každou akci, kterou zvládne WebUI, aniž by WebUI scrapoval. Viz [docs/AI-AGENTS.md](docs/cs/AI-AGENTS.md). Patche od AI podléhají stejné laťce revize jako kterékoli jiné.

## Instalace

Flashni zip v KernelSU, APatch nebo Magisku a restartuj. Dodávaný profil Pixelu se cílovým aplikacím spoofuje okamžitě. Instalátor spustí integritní gate `.sha256` a při poškozeném nebo useknutém zipu flash přeruší (a bezpečně jej přeskočí tam, kde není žádný nástroj na kontrolní součty). Vyžaduje Zygisk, přes KernelSU, APatch nebo Magisk, a root.

## Zabezpečení

Spoofing je čistě na straně uživatele: COPG-VD nikdy nezvedne SDK nad tvůj skutečný framework, udržuje výrobce koherentní se zbytkem profilu a čte skutečnou verzi z `/system/build.prop`, nikdy z properties, které falšuje. Samoaktualizátor vyžaduje platný podpis ed25519 a odmítá downgrady, kromě těchto volitelných stažení aktualizací WebUI nedělá žádný síťový požadavek. Problémy nahlas podle [SECURITY.md](docs/cs/SECURITY.md).

## Sestavení

Vždy release, nikdy debug. Nativní knihovna a scope helper se v CI sestavují pro všechny čtyři ABI, release workflow sestaví flashovatelný zip, zapíše doprovodné soubory `.sha256` pro každý soubor, znovu vygeneruje podepsanou baseline VDLU a publikuje jako `github-actions[bot]`. Viz [CONTRIBUTING.md](docs/cs/CONTRIBUTING.md).

## Jak se používá?
Nainstaluj modul, restartuj, a dodávaný profil (Pixel) se spoofuje cílovým aplikacím. S funkčním fingerprintem nepotřebuješ PlayIntegrityFix ani GooglePhotosUnlimited.  
Vše se konfiguruje v `/data/adb/COPG-VD/COPG-VD.json` nebo z WebUI. Všechna pole jsou VOLITELNÁ: pole, které není uvedeno, se přeskočí.  

### Scope: kdo spoofing vidí
`scope_mode` rozhoduje, které procesy dostanou spoofovanou identitu. V omezeném režimu dodává identitu Zygisk pro každý proces zvlášť a neuniká do zbytku systému přes globální properties.  
* **Google Play** (`playstore`, výchozí): pouze stack Play (Google Play services, jeho unstable proces a Play Store).  
* **Global**: celé zařízení, vidí ji každý proces.  
* **Bílá listina**: pouze aplikace v `scope_whitelist`.  
* **Černá listina**: každá aplikace kromě těch v `scope_blacklist`.  

### Engines: jak se spoofing dodává
Každý je nezávislý a lze jej vypnout:  
* **Pole Build (JNI)**: přepisuje `android.os.Build.*` v cílových procesech.  
* **Hook property**: předkládá cílovým procesům spoofované systémové properties (čisté přemapování oblasti properties pro každý proces zvlášť, bez hooku funkce).  
* **resetprop**: přepisuje systémové properties, spravované po skupinách: identita, verze, stav bootu, SELinux, adb/usb, anti-emulátor a úklidový průchod. V omezeném režimu zůstávají skupiny identity a verze mimo celozařízový resetprop (Zygisk je dodává pro každý proces), skupiny boot/lock/SELinux zůstávají globální.  
* **DRM / Widevine** (ve výchozím nastavení vypnuto): hlásí aplikacím, které jej čtou, zvolenou úroveň zabezpečení Widevine, L1 nebo L3. Ve výchozím nastavení následuje rozsah výše, nastav `drm_targets` (seznam aplikací), aby se DRM spoofing použil pouze na tyto aplikace, nezávisle na `scope_mode`: modul zůstává načtený v uvedené aplikaci jen kvůli DRM hooku, i když je ta aplikace mimo hlavní rozsah. Prázdné nebo chybějící znamená následovat rozsah. (Vyžaduje režim s rozsahem, ne Global.)  

### Fields: nastavit, vyprázdnit, smazat nebo přeskočit
Uvnitř objektu `COPG-VD` má každé pole Build čtyři stavy:  
* **Set**: `"KEY": "value"` zapíše hodnotu.  
* **Empty**: `"KEY": ""` zapíše prázdnou hodnotu.  
* **Delete**: uveď klíč v `"COPG-VD-Delete": [ ... ]` na nejvyšší úrovni, aby se odstranil (pole Build se změní na null, property se odstraní pomocí `resetprop --delete`).  
* **Skip**: klíč zcela vynech, zachová se vlastní hodnota ROM.  

Seznam `"global_fields": [ ... ]` aplikuje uvedená pole Build na celé zařízení i v omezeném režimu, aby hodnota byla všude konzistentní: pouze pro pole bezpečná z hlediska koherence (například security patch), nikdy identitu a nikdy skupinu verze Androidu.  

### Příklad konfiguračního souboru JSON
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
Dbej na to, abys používal řetězce pouze v dvojitých uvozovkách.  
Blok výše a `module/COPG-VD.json.example` se aktualizují s každým vydáním, přímo z nejnovějšího továrního image Google.  

### Udržování fingerprintu aktuálního
`fingerprint-update.sh` stáhne tento soubor a aktualizuje tvou konfiguraci, z WebUI (**Zkontrolovat aktualizaci** / **Aktualizovat nyní**) nebo sám od sebe **jednou za boot** (**Automaticky aktualizovat JSON při startu**, ve výchozím stavu zapnuto).  
* `/data/adb/COPG-VD/COPG-VD.json` se aktualizuje na místě a předchozí obsah se uchová vedle něj jako `COPG-VD.json.bak`.  
* Přepisují se pouze pole build (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user). Vše ostatní, co sis přizpůsobil, se zachová: další klíče, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, jiné objekty, pořadí klíčů a formátování.  
* Nikdy nejde zpět: upstream build starší než nainstalovaný je odmítnut. To je
  běžné (repo může zaostávat za konfigurací, kterou jsi aktualizoval ručně). Stahování používá `curl`, pokud ho
  zařízení má, jinak busybox `wget` správce rootu, který neumí ověřit TLS
  certifikáty: proto vše stažené nese podpis, který se ověří jako první, a
  každá hodnota je před použitím ověřena.  
* Pokud je tvůj profil **jiný Pixel**, aktualizuje se v rámci vlastního kanálu, který se najde podle přesného buildu. Pokud zařízení nebo build v seznamu není (odlišné `BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT`), nic se neaplikuje: fingerprint Pixelu v jiném profilu je horší než starý fingerprint.  
* Při bootu běží na pozadí a zkouší to znovu po dobu ~10 minut, protože wifi obvykle ještě nenaběhla, když boot skončí. Boot nikdy nezdržuje.  
* `resetprop` se znovu aplikuje hned po aktualizaci, ale `android.os.Build` zapisuje zygisk modul při startu zygoty: **restartuj**, aby nové hodnoty dorazily k aplikacím.  
* Log v `/data/adb/COPG-VD/update.log`.  

### Verze Androidu
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` a `CODENAME` popisují **tvou ROM**, nikoli spoofované zařízení, takže se ve výchozím stavu nemění. Pokud chceš, aby aplikace viděly jinou verzi, rozhoduješ o tom pomocí **Spoofovat verzi Androidu** v záložce Zařízení, která ukáže, co by každá volba udělala, ještě než restartuješ.  
* Nejsou v dodávané konfiguraci a aktualizátor je nikdy nezapisuje.  
* Možnosti:  
  * **Nikdy** (výchozí): použije se vlastní verze ROM.  
  * **Až po tuto ROM**: verze z profilu, pokud je stejná nebo starší. Verze, SDK a kódové jméno se aplikují společně, nebo vůbec: stačí jedna z nich a zbytek se doplní, hodnoty, které k sobě nepatří, se odmítnou.  
  * **Vynutit**: verze a kódové jméno přesně tak, jak jsou v profilu, i novější než tvá ROM. Aplikace si mohou všimnout hodnot, které si odporují, a aplikace Google mohou padat. Zůstane zapnuté, dokud to nezměníš.  
* **Číslo SDK nikdy nepřekročí skutečné**, ať zvolíš cokoli: aplikace by volaly API, která neexistují, aplikace Google spadnou a telefon se restartuje pořád dokola (**softloop**).  
* **Změna se sama vrátí.** Pokud se telefon se změněnou verzí dostane do softloopu nebo nedokončí start, modul se vrátí na **Nikdy** a WebUI to oznámí. Klepni na **Zkusit znovu** a zkus to ještě jednou.  
* Skutečná verze se čte z `/system/build.prop`, nikdy z `getprop`: což je právě to, co tento modul falšuje.  

### Analyzovat
**Analyzovat** ve WebUI (nebo `fingerprint-update.sh analyze`) prověří konfiguraci v aktuálním stavu: verzi proti ROM, zda se soubor vůbec ještě dá naparsovat (poškozený způsobí, že modul nespoofuje **nic**, a řekne to jen logcat), zda fingerprint souhlasí s poli kolem něj, klíče, které modul nečte, data, a zda props už nesou to, co konfigurace požaduje.  

### WebUI
WebUI je volitelné (vše lze upravovat přímo v JSON konfiguraci) ale je to snadný způsob, jak modul ovládat. Má šest záložek: **O aplikaci**, **Zařízení** (každé pole, nastavené po stavech, seskupené podle kategorie), **Spoofing** (scope a engines), **Systém** (skupiny resetprop), **Nástroje** (Analyzovat, Zkontrolovat aktualizaci, Aktualizovat nyní, Stáhnout profil Pixelu, Backup/Restore, auto-update při bootu, živý log a Diagnostika) a **Aktualizace** (aktualizace samotného modulu). Vše, co potřebuje, je součástí modulu, na internet sahají jen jeho aktualizační funkce, když je používáš.  
Pokud jsi uživatel Magisku, použij KsuWebUI od KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). Můžeš také použít WebUI-X Portable od MMRL (https://github.com/MMRLApp/WebUI-X-Portable/releases) nebo STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Nastavení v konfiguraci
`COPG-VD.json` nese svá nastavení hned vedle profilu, takže tvá rozhodnutí cestují se zálohou a dají se upravovat ručně: `scope_mode`, přepínače engines, skupiny resetprop, `global_fields` a objekt `COPG-VD-Settings` (`resetprop`, `autoupdate`, `spoof_version`). Vše je v tomto jediném souboru: boot skripty i WebUI čtou nastavení přímo z něj, takže tvá rozhodnutí přežijí aktualizaci modulu. `"spoof_version": "force"` potřebuje také potvrzení udělené ve WebUI daného telefonu, takže obnovení staré zálohy ho nemůže zapnout za tvými zády.  

## Přírůstkové aktualizace (VDLU)

COPG-VD obsahuje engine **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (vendorovaný v `module/vdlu/`): modul se aktualizuje sám tím, že stahuje pouze soubory, které se změnily (obsahově adresované bloby + podepsaný `manifest.json`), místo opětovného stažení celého `.zip`. Profil **Hardened**: podpis ed25519 je povinný a downgrady jsou blokovány, celý `.zip` zůstává platný jako záloha.

- **`vdlu/`** (přibalený v zipu): `update.sh` (engine) + `vdlu-verify` + `config.default` + `keyring/` (veřejný klíč).
- **Stav** v `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), mimo modul, přežije přeflashnutí.
- **Spouštěč při bootu:** `post-fs-data.sh`, před zygote, COPG-VD má `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), takže nová `.so` je připravena a vyměněna dříve, než ji zygote namapuje.
- **WebUI:** panel **Aktualizace** (`webroot/vdlu.js`) s ukazatelem průběhu a zrušením.
- **Vydání:** viz `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, archivace manifestu, `vdlu-gc` čistí osiřelé bloby, dávkový push na Pages).

<!-- vd-docs -->
## Dokumentace

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/cs-Home)**: kompletní dokumentace, k prohlížení online.
- **[Uživatelská příručka](https://github.com/VD171/COPG-VD/wiki/cs-USER-GUIDE)**: instalace, WebUI a každodenní používání.
- **[Referenční příručka konfigurace](https://github.com/VD171/COPG-VD/wiki/cs-CONFIGURATION)**: každé nastavení v konfiguračním souboru a co dělá.
- **[Architektura](https://github.com/VD171/COPG-VD/wiki/cs-ARCHITECTURE)** a **[Struktura souborů](https://github.com/VD171/COPG-VD/wiki/cs-FILE-STRUCTURE)**: jak spoofing funguje a kde všechno najdete.
- **[AI agenti](https://github.com/VD171/COPG-VD/wiki/cs-AI-AGENTS)**: ovládej konfiguraci a aktualizátor headless.

<!-- /vd-docs -->

## Viz také

- **[VDBackup](https://github.com/VD171/VD-Backup)**: úplné zálohování a obnovení aplikací a dat pomocí root, ovládané výhradně z WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: samostatný rootovaný SSH démon (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: vaše služby Google (RCS, Wallet, atestace Play Integrity), čtené v zařízení přes root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: bezproblémový rootový instalátor pro sideload jednotlivých, dávkových a rozdělených APK, s přepínačem ověřování Play Protect a falšováním zdroje instalace.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: ladicí nástroj metod zařízení, který čte každou položku všemi metodami, jež ji umí přečíst, a porovnává je vedle sebe.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: přírůstkový engine pro samoaktualizaci bez flashování, vložený do modulů KernelSU, APatch a Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: domov a katalog ekosystému Androidu od VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: datová sada otisků `build.prop` z Pixelu (fork od [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: použijte Telegram jako úložiště objektů z drobného Go CLI.

## Kontakty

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

## Licence

**AGPL-3.0-or-later**: viz [LICENSE](LICENSE). COPG-VD je fork od VD171 původního COPG od AlirezaParsi (Apache-2.0), přelicencovaný pod GNU AGPL-3.0-or-later. SÍŤOVÝ COPYLEFT: pokud provozujete upravenou verzi, i jako službu, musíte nabídnout její zdrojový kód. Komponenty třetích stran jsou uvedeny v [NOTICE](NOTICE.md).

## Ochranné známky

COPG-VD je nezávislý, neoficiální projekt. Není spojen s Google LLC, ani jí podporován či sponzorován. „Google", „Google Play", „Pixel", „Android" a související názvy a loga jsou ochranné známky společnosti Google LLC. COPG-VD běží výhradně na tvém zařízení.

## Štítky

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Připojte se ke kanálu pro aktualizace:** @Priv8_VD https://t.me/Priv8_VD
