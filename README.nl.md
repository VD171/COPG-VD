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
  <b>COPG-VD is een apparaatspoofer: het herschrijft de fingerprint en build van het apparaat zodat apps het apparaat zien dat jij kiest in plaats van het echte.</b><br>
  Het draait op Zygisk (KernelSU, APatch of Magisk) en beperkt de spoof standaard tot de Google Play-stack: zo is het een lichter, robuuster alternatief voor PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/nl-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/nl-USER-GUIDE">Gebruikershandleiding</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/nl-CONFIGURATION">Configuratiereferentie</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/nl-ARCHITECTURE">Architectuur</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/nl-FILE-STRUCTURE">Bestandsstructuur</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/nl-AI-AGENTS">AI-agents</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · Nederlands · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/nl/device.png" width="24%" alt="Device"> <img src="docs/screenshots/nl/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/nl/system.png" width="24%" alt="System"> <img src="docs/screenshots/nl/tools.png" width="24%" alt="Tools">
</p>

---

## Waarom

Apps weigeren steeds vaker te draaien, of schakelen stilletjes terug, wanneer het apparaat dat ze zien geen schoon, gecertificeerd toestel is: certificeringscontroles, DRM-niveaus en app-specifieke apparaatcontroles lezen allemaal de build-fingerprint en de systeemeigenschappen. COPG-VD herschrijft die identiteit zodat apps een coherente Pixel zien (of elk apparaat dat je instelt) in plaats van je echte. Met een werkende fingerprint heb je meestal geen PlayIntegrityFix of GooglePhotosUnlimited nodig: het is een lichter, robuuster alternatief, en standaard beperkt het de spoof tot de Google Play-stack, zodat de rest van je systeem met rust wordt gelaten.

## Functies

- **Scopebeheer:** lever de gespoofte identiteit alleen aan de Google Play-stack (de standaard), aan het hele apparaat, aan een whitelist of aan alles behalve een blacklist. In een scoped modus levert Zygisk de identiteit per proces, zodat die nooit via de globale eigenschappen lekt.
- **Onafhankelijke engines:** Build-velden (een JNI-herschrijving van `android.os.Build.*`), een clean-room eigenschapshook per proces (geen functiehook), gegroepeerde `resetprop`, en een optioneel DRM / Widevine-niveau (L1 of L3) met een eigen doellijst. Elk kan worden uitgeschakeld.
- **Beheer per veld:** elk Build-veld kan worden ingesteld, leeggemaakt, verwijderd of overgeslagen, met een `global_fields`-lijst voor waarden die apparaatbreed consistent moeten blijven.
- **Altijd verse fingerprint:** een Pixel-profiel zit standaard meegeleverd en vernieuwt zichzelf eens per boot vanuit de nieuwste fabrieksimage van Google, je kunt ook een ander Pixel-profiel ophalen vanuit de WebUI. Het gaat nooit terug en weigert een profiel voor een ander apparaat.
- **Veilig Android-versiebeleid:** de SDK wordt onder geen enkel beleid boven je echte framework getild (dat doet alleen de telefoon softloopen).
- **Analyseren:** controleert de config tegen je ROM en props en markeert alles wat incoherent is voordat het apps bereikt.
- **WebUI:** zes tabbladen om alles aan te sturen, ze draaien lokaal, en alleen de update-functies bereiken het internet wanneer je ze gebruikt. Het configuratiebestand draagt alle instellingen, zodat ze een module-update overleven.
- **Incrementele zelfupdate (VDLU)** en een native bibliotheek met **vier ABI's** (arm64-v8a, armeabi-v7a, x86, x86_64).

## AI-agents

COPG-VD is headless scriptbaar: de hele module wordt aangestuurd door een JSON-bestand (`/data/adb/COPG-VD/COPG-VD.json`) en een enkel shell-startpunt, `fingerprint-update.sh`, met stabiele werkwoorden (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` en meer). Een agent die als root draait kan de config lezen en schrijven en elke actie uitvoeren die de WebUI kan, zonder de WebUI te scrapen. Zie [docs/AI-AGENTS.md](docs/nl/AI-AGENTS.md). Patches van AI worden aan dezelfde reviewlat gehouden als alle andere.

## Installatie

Flash de zip in KernelSU, APatch of Magisk en herstart. Het meegeleverde Pixel-profiel wordt meteen naar de beoogde apps gespooft. Het installatieprogramma draait een `.sha256`-integriteitsgate en breekt af bij een beschadigde of afgekapte zip (en slaat veilig over waar geen checksum-tool aanwezig is). Vereist Zygisk, via KernelSU, APatch of Magisk, en root.

## Beveiliging

De spoof is alleen aan de gebruikerskant: COPG-VD tilt de SDK nooit boven je echte framework, houdt de manufacturer coherent met de rest van het profiel, en leest de echte versie uit `/system/build.prop`, nooit uit de eigenschappen die het vervalst. De zelfupdater vereist een geldige ed25519-handtekening en weigert downgrades, afgezien van die optionele update-ophalingen doet de WebUI geen enkel netwerkverzoek. Meld problemen volgens [SECURITY.md](docs/nl/SECURITY.md).

## Bouwen

Altijd release, nooit debug. De native bibliotheek en de scope-helper worden in CI gebouwd voor alle vier de ABI's, de release-workflow stelt de flashbare zip samen, schrijft de `.sha256`-begeleiders per bestand, genereert de ondertekende VDLU-baseline opnieuw en publiceert als `github-actions[bot]`. Zie [CONTRIBUTING.md](docs/nl/CONTRIBUTING.md).

## Hoe te gebruiken?
Installeer de module, herstart, en het meegeleverde profiel (een Pixel) wordt gespooft naar de beoogde apps. Met een werkende fingerprint heb je PlayIntegrityFix of GooglePhotosUnlimited niet nodig.  
Alles wordt geconfigureerd in `/data/adb/COPG-VD/COPG-VD.json`, of vanuit de WebUI. Alle velden zijn OPTIONEEL: een veld dat niet wordt opgegeven, wordt overgeslagen.  

### Scope: wie de spoof ziet
`scope_mode` bepaalt welke processen de gespoofte identiteit krijgen. In een modus met beperkte scope wordt de identiteit per proces geleverd door Zygisk en lekt deze niet via de globale eigenschappen naar de rest van het systeem.  
* **Google Play** (`playstore`, de standaard): alleen de Play-stack (Google Play services, het bijbehorende unstable-proces en de Play Store).  
* **Global**: het hele apparaat, elk proces ziet het.  
* **Witte lijst**: alleen de apps in `scope_whitelist`.  
* **Zwarte lijst**: elke app behalve die in `scope_blacklist`.  

### Engines: hoe de spoof wordt geleverd
Elk is onafhankelijk en kan worden uitgeschakeld:  
* **Build-velden (JNI)**: herschrijft `android.os.Build.*` in de beoogde processen.  
* **Property-hook**: presenteert de gespoofte systeemeigenschappen aan de beoogde processen (een clean-room herindeling per proces van het eigenschappengebied, zonder functiehook).  
* **resetprop**: herschrijft de systeemeigenschappen, beheerd per groep: identiteit, versie, bootstatus, SELinux, adb/usb, anti-emulator en een opschoonronde. In een modus met beperkte scope blijven de groepen identiteit en versie buiten de apparaatbrede resetprop (Zygisk levert ze per proces), de groepen boot/lock/SELinux blijven globaal.  
* **DRM / Widevine** (standaard uit): rapporteert een gekozen Widevine-beveiligingsniveau, L1 of L3, aan de apps die het lezen. Standaard volgt het het bereik hierboven, stel `drm_targets` (een lijst met apps) in om de DRM-spoof **alleen** op die apps toe te passen, onafhankelijk van `scope_mode`: de module blijft in een vermelde app geladen, alleen voor de DRM-hook, zelfs wanneer die app buiten het hoofdbereik valt. Leeg of afwezig betekent het bereik volgen. (Vereist een bereikmodus, niet Global.)  

### Velden: instellen, leeg, verwijderen of overslaan
Binnen het `COPG-VD`-object heeft elk Build-veld vier toestanden:  
* **Set**: `"KEY": "value"` schrijft de waarde.  
* **Leeg**: `"KEY": ""` schrijft een lege waarde.  
* **Delete**: noem de sleutel in een `"COPG-VD-Delete": [ ... ]` op het hoogste niveau om deze te verwijderen (een Build-veld wordt null, een eigenschap wordt verwijderd met `resetprop --delete`).  
* **Overslaan**: laat de sleutel volledig weg, de eigen waarde van de ROM blijft behouden.  

Een lijst `"global_fields": [ ... ]` past de genoemde Build-velden apparaatbreed toe, zelfs in een modus met beperkte scope, om een waarde overal consistent te houden: alleen voor velden die veilig zijn voor de coherentie (de security patch bijvoorbeeld), nooit de identiteit en nooit de groep van de Android-versie.  

### Voorbeeld van JSON-configuratiebestand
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
Zorg ervoor dat je strings alleen tussen dubbele aanhalingstekens gebruikt.  
Het blok hierboven en `module/COPG-VD.json.example` worden bij elke release bijgewerkt, rechtstreeks uit de nieuwste Google-factory-image.  

### De fingerprint actueel houden
`fingerprint-update.sh` haalt dat bestand op en werkt je configuratie bij, vanuit de WebUI (**Controleer op update** / **Nu bijwerken**) of vanzelf **één keer per boot** (**JSON automatisch bijwerken bij opstarten**, standaard aan).  
* `/data/adb/COPG-VD/COPG-VD.json` wordt ter plekke bijgewerkt, en de vorige inhoud wordt ernaast bewaard als `COPG-VD.json.bak`.  
* Alleen de build-velden worden herschreven (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user). Al het andere dat je hebt aangepast blijft behouden: extra sleutels, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, andere objecten, sleutelvolgorde en opmaak.  
* Het gaat nooit achteruit: een upstream build die ouder is dan de geïnstalleerde wordt geweigerd. Dit is
  routine (de repository kan achterlopen op een configuratie die je met de hand hebt bijgewerkt). Downloads gebruiken `curl` wanneer
  het apparaat er een heeft, anders de busybox `wget` van de rootmanager, die geen
  TLS-certificaten kan valideren: daarom draagt alles wat wordt opgehaald een handtekening die eerst wordt gecontroleerd, en
  wordt elke waarde gevalideerd voor gebruik.  
* Als je profiel **een andere Pixel** is, wordt het bijgewerkt binnen zijn eigen kanaal, gevonden aan de hand van de exacte build. Als het apparaat of de build niet in de lijst staat (andere `BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT`), wordt er niets toegepast: een Pixel-fingerprint op een ander profiel is slechter dan een oude fingerprint.  
* Bij het booten draait het op de achtergrond en blijft het ongeveer 10 minuten opnieuw proberen, omdat wifi meestal nog niet beschikbaar is wanneer het booten klaar is. Het vertraagt het booten nooit.  
* `resetprop` wordt direct na een update opnieuw toegepast, maar `android.os.Build` wordt geschreven door de zygisk-module wanneer zygote start: **herstart** om de nieuwe waarden bij de apps te laten komen.  
* Logboek op `/data/adb/COPG-VD/update.log`.  

### Android-versie
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` en `CODENAME` beschrijven **jouw ROM**, niet het apparaat dat gespooft wordt, dus standaard worden ze niet gewijzigd. Wil je dat apps een andere versie zien, dan beslis je dat zelf met **Android-versie spoofen** in het tabblad Apparaat, dat laat zien wat elke keuze zou doen voordat je herstart.  
* Ze zitten niet in de meegeleverde configuratie en de updater schrijft ze nooit.  
* De keuzes:  
  * **Nooit** (standaard): de eigen versie van de ROM wordt gebruikt.  
  * **Tot deze ROM**: de versie uit het profiel, als die gelijk of ouder is. Versie, SDK en codename worden samen toegepast of helemaal niet: één ervan is genoeg en de rest wordt aangevuld, en waarden die niet bij elkaar horen worden geweigerd.  
  * **Forceren**: de versie en codename precies zoals in het profiel, ook als die nieuwer zijn dan jouw ROM. Apps kunnen tegenstrijdige waarden opmerken, en de apps van Google kunnen crashen. Het blijft aan tot je het wijzigt.  
* **Het SDK-nummer komt nooit boven het echte**, welke keuze je ook maakt: apps zouden API's aanroepen die niet bestaan, de apps van Google crashen, en de telefoon blijft steeds opnieuw herstarten (een **softloop**).  
* **Het draait zichzelf terug.** Als de telefoon met een gewijzigde versie in een softloop raakt of niet klaar komt met opstarten, gaat de module terug naar **Nooit** en meldt de WebUI dat. Tik op **Opnieuw proberen** om het nog eens te proberen.  
* De echte versie wordt gelezen uit `/system/build.prop`, nooit uit `getprop`: dat is namelijk juist wat deze module vervalst.  

### Analyze
**Analyseren** in de WebUI (of `fingerprint-update.sh analyze`) controleert de configuratie zoals die is: de versie ten opzichte van de ROM, of het bestand nog überhaupt parseerbaar is (een kapot bestand zorgt ervoor dat de module **niets** spooft, en alleen logcat zegt dat), of de fingerprint overeenkomt met de velden eromheen, sleutels die de module niet leest, datums, en of de props al dragen wat de configuratie vraagt.  

### WebUI
De WebUI is optioneel (alles kan rechtstreeks in de JSON-configuratie worden bewerkt) maar het is de makkelijke manier om de module aan te sturen. Hij heeft zes tabbladen: **Over**, **Apparaat** (elk veld, ingesteld per toestand, gegroepeerd per categorie), **Spoofing** (scope en engines), **Systeem** (de resetprop-groepen), **Hulpmiddelen** (Analyseren, Controleer op update, Nu bijwerken, Pixel-profiel ophalen, Back-up/Herstel, de auto-update bij het booten, het live logboek en Diagnostiek) en **Updates** (updates van de module zelf). Alles wat hij nodig heeft, zit in de module, alleen de update-functies bereiken het internet wanneer je ze gebruikt.  
Als je een Magisk-gebruiker bent, gebruik dan KsuWebUI van KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). Je kunt ook WebUI-X Portable van MMRL gebruiken (https://github.com/MMRLApp/WebUI-X-Portable/releases) of STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Instellingen in de configuratie
`COPG-VD.json` draagt zijn instellingen naast het profiel, zodat je keuzes met een back-up meereizen en met de hand bewerkt kunnen worden: `scope_mode`, de engine-schakelaars, de resetprop-groepen, `global_fields`, en een `COPG-VD-Settings`-object (`resetprop`, `autoupdate`, `spoof_version`). Alles zit in dit ene bestand: de bootscripts en de WebUI lezen de instellingen er rechtstreeks uit, zodat je keuzes een module-update overleven. `"spoof_version": "force"` heeft ook de bevestiging nodig die in de WebUI van die telefoon is gegeven, dus het herstellen van een oude back-up kan het niet achter je rug om inschakelen.  

## Incrementele updates (VDLU)

COPG-VD bevat de **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)**-engine (meegeleverd in `module/vdlu/`): de module werkt zichzelf bij door alleen de gewijzigde bestanden op te halen (content-geadresseerde blobs + een ondertekende `manifest.json`), in plaats van de hele `.zip` opnieuw te downloaden. Profiel **Hardened**: de ed25519-handtekening is verplicht en downgrades zijn geblokkeerd, de volledige `.zip` blijft geldig als terugval.

- **`vdlu/`** (meegeleverd in de zip): `update.sh` (engine) + `vdlu-verify` + `config.default` + `keyring/` (publieke sleutel).
- **Status** in `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), buiten de module, overleeft een herflash.
- **Boot-trigger:** `post-fs-data.sh`, vóór zygote, COPG-VD heeft `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), dus de nieuwe `.so` wordt klaargezet en verwisseld voordat zygote hem mapt.
- **WebUI:** een **Updates**-paneel (`webroot/vdlu.js`) met een voortgangsmelding en annuleren.
- **Release:** zie `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, archiveert het manifest, `vdlu-gc` ruimt wees-blobs op, gebundelde Pages-push).

<!-- vd-docs -->
## Documentatie

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/nl-Home)**: de volledige documentatie, online te doorzoeken.
- **[Gebruikershandleiding](https://github.com/VD171/COPG-VD/wiki/nl-USER-GUIDE)**: de installatie, de WebUI en het dagelijks gebruik.
- **[Configuratiereferentie](https://github.com/VD171/COPG-VD/wiki/nl-CONFIGURATION)**: elke instelling in het configuratiebestand en wat ze doet.
- **[Architectuur](https://github.com/VD171/COPG-VD/wiki/nl-ARCHITECTURE)** en **[Bestandsstructuur](https://github.com/VD171/COPG-VD/wiki/nl-FILE-STRUCTURE)**: hoe het spoofing werkt en waar alles staat.
- **[AI-agents](https://github.com/VD171/COPG-VD/wiki/nl-AI-AGENTS)**: stuur de config en de updater headless aan.

<!-- /vd-docs -->

## Zie ook

- **[VDBackup](https://github.com/VD171/VD-Backup)**: volledige back-up en herstel van apps en gegevens als root, volledig aangestuurd vanuit een WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: een zelfstandige SSH-daemon met root (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: je Google-diensten (RCS, Wallet, Play Integrity-attestaties), op je apparaat gelezen via root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: een moeiteloze root-sideload-installer voor losse, batch- en split-APK's, met een schakelaar voor de Play Protect-verifier en spoofing van de installatiebron.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: een methode-debugger voor het apparaat die elk item leest via elke methode die het kan lezen en ze naast elkaar vergelijkt.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: een flashloze, incrementele zelfupdate-engine, ingebed in KernelSU-, APatch- en Magisk-modules.
- **[VDModules](https://github.com/VD171/VD-Modules)**: de thuisbasis en catalogus van het Android-ecosysteem van VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: een dataset met Pixel-`build.prop`-vingerafdrukken (fork van [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: gebruik Telegram als objectopslag vanuit een kleine Go-CLI.

## Contacten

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

## Licentie

**AGPL-3.0-or-later**: zie [LICENSE](LICENSE). COPG-VD is een fork door VD171 van de originele COPG van AlirezaParsi (Apache-2.0), opnieuw gelicentieerd onder de GNU AGPL-3.0-or-later. NETWERK-COPYLEFT: wie een gewijzigde versie draait, ook als dienst, moet de broncode aanbieden. Componenten van derden worden vermeld in [NOTICE](NOTICE.md).

## Handelsmerken

COPG-VD is een onafhankelijk, niet-officieel project. Het is niet geassocieerd met, onderschreven door of gesponsord door Google LLC. "Google", "Google Play", "Pixel", "Android" en gerelateerde namen en logo's zijn handelsmerken van Google LLC. COPG-VD draait volledig op je toestel.

## Labels

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Word lid van het kanaal voor updates:** @Priv8_VD https://t.me/Priv8_VD
