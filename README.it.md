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
  <b>COPG-VD è uno spoofer di dispositivo: riscrive il fingerprint e la build del dispositivo in modo che le app vedano il dispositivo che scegli invece di quello reale.</b><br>
  Funziona su Zygisk (KernelSU, APatch o Magisk) e, per impostazione predefinita, limita lo spoof allo stack di Google Play: quindi è un'alternativa più leggera e più robusta a PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/it-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/it-USER-GUIDE">Guida utente</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/it-CONFIGURATION">Riferimento di configurazione</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/it-ARCHITECTURE">Architettura</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/it-FILE-STRUCTURE">Struttura dei file</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/it-AI-AGENTS">Agenti IA</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · Italiano · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/it/device.png" width="24%" alt="Device"> <img src="docs/screenshots/it/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/it/system.png" width="24%" alt="System"> <img src="docs/screenshots/it/tools.png" width="24%" alt="Tools">
</p>

---

## Perché

Sempre più applicazioni rifiutano di funzionare, o si degradano silenziosamente, quando il dispositivo che vedono non è un telefono pulito e certificato: i controlli di certificazione, i livelli DRM e i controlli del dispositivo specifici di ogni applicazione leggono tutti il build fingerprint e le proprietà di sistema. COPG-VD riscrive quell'identità in modo che le applicazioni vedano un Pixel coerente (o qualsiasi dispositivo tu configuri) invece del tuo reale. Con un fingerprint funzionante di solito non hai bisogno né di PlayIntegrityFix né di GooglePhotosUnlimited: è un'alternativa più leggera e più robusta, e per impostazione predefinita limita l'ambito dello spoofing allo stack Google Play, così il resto del sistema resta intatto.

## Funzionalità

- **Controllo dell'ambito:** consegna l'identità contraffatta solo allo stack Google Play (l'impostazione predefinita), all'intero dispositivo, a una whitelist, o a tutto tranne una blacklist. In una modalità con ambito ristretto Zygisk consegna l'identità per processo, così non trapela mai attraverso le proprietà globali.
- **Motori indipendenti:** i campi Build (una riscrittura JNI di `android.os.Build.*`), un property hook clean-room per processo (senza hook di funzione), un `resetprop` raggruppato, e un livello DRM / Widevine opzionale (L1 o L3) con la propria lista di bersagli. Ciascuno può essere disattivato.
- **Controllo per campo:** ogni campo Build può essere impostato, svuotato, eliminato o saltato, con una lista `global_fields` per i valori che devono restare coerenti su tutto il dispositivo.
- **Fingerprint sempre aggiornato:** un profilo Pixel è incluso nella confezione e si aggiorna una volta per avvio dalla più recente immagine di fabbrica Google, puoi anche recuperare un altro profilo Pixel dalla WebUI. Non torna mai indietro e rifiuta un profilo destinato a un altro dispositivo.
- **Politica di versione di Android sicura:** il SDK non viene mai alzato al di sopra del tuo framework reale (alzarlo provoca solo un softloop del telefono), sotto ogni politica.
- **Analizza:** verifica la config rispetto alla tua ROM e alle tue props e segnala qualsiasi incoerenza prima che raggiunga le applicazioni.
- **WebUI:** sei schede per pilotare tutto, vengono eseguite localmente, e solo le funzioni di aggiornamento accedono a internet quando le usi. Il file di configurazione porta tutte le impostazioni, così sopravvivono a un aggiornamento del modulo.
- **Aggiornamento automatico incrementale (VDLU)** e una libreria nativa a **quattro ABI** (arm64-v8a, armeabi-v7a, x86, x86_64).

## Agenti IA

COPG-VD è programmabile senza interfaccia: l'intero modulo è pilotato da un unico file JSON (`/data/adb/COPG-VD/COPG-VD.json`) e da un singolo punto di ingresso shell, `fingerprint-update.sh`, con verbi stabili (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` e altri). Un agente in esecuzione come root può leggere e scrivere la config e pilotare ogni azione che la WebUI consente, senza scrapare la WebUI. Vedi [docs/AI-AGENTS.md](docs/it/AI-AGENTS.md). Le patch provenienti da un'IA sono tenute allo stesso livello di revisione di qualsiasi altra.

## Installazione

Flasha lo zip in KernelSU, APatch o Magisk e riavvia. Il profilo Pixel incluso viene applicato alle applicazioni bersaglio immediatamente. L'installer esegue un controllo di integrità `.sha256` e si interrompe su uno zip corrotto o troncato (e salta in sicurezza dove non è presente alcuno strumento di checksum). Richiede Zygisk, tramite KernelSU, APatch o Magisk, e i permessi di root.

## Sicurezza

Lo spoofing è solo lato utente: COPG-VD non alza mai il SDK al di sopra del tuo framework reale, mantiene il produttore coerente con il resto del profilo e legge la versione reale da `/system/build.prop`, mai dalle proprietà che falsifica. L'auto-aggiornatore richiede una firma ed25519 valida e rifiuta i downgrade, oltre a quei recuperi di aggiornamento facoltativi, la WebUI non effettua alcuna richiesta di rete. Segnala i problemi secondo [SECURITY.md](docs/it/SECURITY.md).

## Compilazione

Sempre in release, mai in debug. La libreria nativa e l'helper dell'ambito sono compilati in CI per tutte e quattro le ABI, il workflow di release assembla lo zip flashabile, scrive i compagni `.sha256` per ogni file, rigenera la baseline VDLU firmata e pubblica come `github-actions[bot]`. Vedi [CONTRIBUTING.md](docs/it/CONTRIBUTING.md).

## Come si usa?
Installa il modulo, riavvia, e il profilo distribuito (un Pixel) viene spoofato verso le app interessate. Con un fingerprint funzionante non hai bisogno di PlayIntegrityFix o GooglePhotosUnlimited.  
Tutto si configura in `/data/adb/COPG-VD/COPG-VD.json`, oppure dalla WebUI. Tutti i campi sono OPZIONALI: un campo non fornito viene saltato.  

### Ambito: chi vede lo spoof
`scope_mode` decide quali processi ricevono l'identità spoofata. In una modalità con ambito limitato l'identità viene consegnata per processo da Zygisk e non trapela al resto del sistema attraverso le proprietà globali.  
* **Google Play** (`playstore`, il valore predefinito): solo lo stack di Play (Google Play services, il suo processo unstable e il Play Store).  
* **Global**: l'intero dispositivo, ogni processo lo vede.  
* **Whitelist**: solo le app in `scope_whitelist`.  
* **Blacklist**: tutte le app tranne quelle in `scope_blacklist`.  

### Motori: come viene consegnato lo spoof
Ognuno è indipendente e può essere disattivato:  
* **Campi Build (JNI)**: riscrive `android.os.Build.*` nei processi interessati.  
* **Hook prop**: presenta le proprietà di sistema spoofate ai processi interessati (una rimappatura clean-room per processo dell'area delle proprietà, senza hook di funzione).  
* **resetprop**: riscrive le proprietà di sistema, gestite per gruppo: identità, versione, stato di avvio, SELinux, adb/usb, anti-emulatore e una passata di pulizia. In una modalità con ambito limitato i gruppi identità e versione restano fuori dal resetprop applicato a tutto il dispositivo (Zygisk li consegna per processo), i gruppi boot/lock/SELinux restano globali.  
* **DRM / Widevine** (disattivato per impostazione predefinita): riporta un livello di sicurezza Widevine scelto, L1 o L3, alle app che lo leggono. Per impostazione predefinita segue l'ambito sopra, imposta `drm_targets` (un elenco di app) per applicare lo spoof DRM **solo** a quelle app, indipendentemente da `scope_mode`: il modulo resta caricato in un'app elencata solo per l'hook DRM, anche quando quell'app è fuori dall'ambito principale. Vuoto o assente significa seguire l'ambito. (Richiede una modalità con ambito limitato, non Global.)  

### Campi: impostare, vuoto, eliminare o saltare
All'interno dell'oggetto `COPG-VD` ogni campo Build ha quattro stati:  
* **Imposta**: `"KEY": "value"` scrive il valore.  
* **Vuoto**: `"KEY": ""` scrive un valore vuoto.  
* **Elimina**: elenca la chiave in un `"COPG-VD-Delete": [ ... ]` di primo livello per rimuoverla (un campo Build diventa null, una proprietà viene rimossa con `resetprop --delete`).  
* **Salta**: ometti del tutto la chiave, viene mantenuto il valore proprio della ROM.  

Una lista `"global_fields": [ ... ]` applica i campi Build indicati a tutto il dispositivo anche in una modalità con ambito limitato, per mantenere un valore coerente ovunque: solo per campi sicuri dal punto di vista della coerenza (la security patch, ad esempio), mai l'identità e mai il gruppo della versione di Android.  

### Esempio di file di configurazione JSON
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
Assicurati di usare le stringhe solo tra virgolette doppie.  
Il blocco qui sopra e `module/COPG-VD.json.example` vengono aggiornati a ogni rilascio, direttamente dalla factory image di Google più recente.  

### Mantenere aggiornato il fingerprint
`fingerprint-update.sh` scarica quel file e aggiorna la tua configurazione, dalla WebUI (**Controlla aggiornamento** / **Aggiorna ora**) oppure da solo **una volta per avvio** (**Aggiorna JSON all'avvio**, attivo per impostazione predefinita).  
* `/data/adb/COPG-VD/COPG-VD.json` viene aggiornato sul posto, e il contenuto precedente viene conservato accanto come `COPG-VD.json.bak`.  
* Vengono riscritti solo i campi di build (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user). Tutto il resto che hai personalizzato viene preservato: chiavi extra, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, altri oggetti, ordine delle chiavi e formattazione.  
* Non torna mai indietro: una build upstream più vecchia di quella installata viene rifiutata. Questo è normale (il repository può restare indietro rispetto a una configurazione che hai aggiornato a mano). I download usano `curl` quando il dispositivo ne ha uno, altrimenti il `wget` di busybox del root manager, che non può validare i certificati TLS: per questo tutto ciò che viene scaricato porta una firma che viene controllata per prima, e ogni valore viene validato prima dell'uso.  
* Se il tuo profilo è **un altro Pixel**, viene aggiornato all'interno del proprio canale, individuato dalla sua build esatta. Se il dispositivo o la build non sono nell'elenco (`BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT` diversi), non viene applicato nulla: un fingerprint Pixel su un altro profilo è peggio di un fingerprint vecchio.  
* All'avvio viene eseguito in background e continua a riprovare per circa 10 minuti, perché di solito il wifi non è ancora attivo quando l'avvio finisce. Non ritarda mai l'avvio.  
* `resetprop` viene riapplicato subito dopo un aggiornamento, ma `android.os.Build` viene scritto dal modulo zygisk quando zygote si avvia: **riavvia** affinché i nuovi valori raggiungano le app.  
* Log in `/data/adb/COPG-VD/update.log`.  

### Versione di Android
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` e `CODENAME` descrivono **la tua ROM**, non il dispositivo di cui si fa lo spoofing, quindi per impostazione predefinita non vengono modificati. Se vuoi che le app vedano un'altra versione, decidi tu con **Spoof versione Android** nella scheda Dispositivo, che mostra cosa farebbe ogni scelta prima del riavvio.  
* Non sono nella configurazione distribuita e l'updater non li scrive mai.  
* Le scelte:  
  * **Mai** (predefinito): viene usata la versione propria della ROM.  
  * **Fino a questa ROM**: la versione del profilo, quando è uguale o più vecchia. Versione, SDK e codename vengono applicati insieme o non viene applicato nulla: ne basta uno e il resto viene completato, e i valori che non corrispondono tra loro vengono rifiutati.  
  * **Forza**: la versione e il codename esattamente come nel profilo, anche più recenti di quelli della tua ROM. Le app possono notare valori discordanti, e le app di Google possono bloccarsi. Resta attivo finché non lo cambi.  
* **Il numero di SDK non supera mai quello reale**, qualunque sia la scelta: le app chiamerebbero API che non esistono, le app di Google si bloccano e il telefono continua a riavviarsi in circolo (un **softloop**).  
* **Si annulla da sola.** Se il telefono va in softloop o non finisce di avviarsi con una versione modificata, il modulo torna a **Mai** e la WebUI lo segnala. Tocca **Riprova** per fare un altro tentativo.  
* La versione reale viene letta da `/system/build.prop`, mai da `getprop`: che è proprio la cosa che questo modulo falsifica.  

### Analizza
**Analizza** nella WebUI (o `fingerprint-update.sh analyze`) verifica la configurazione così com'è: la versione rispetto alla ROM, se il file è ancora analizzabile (uno rotto fa sì che il modulo non faccia lo spoofing di **nulla**, e solo logcat lo segnala), se il fingerprint concorda con i campi circostanti, le chiavi che il modulo non legge, le date e se le props contengono già ciò che la configurazione richiede.  

### WebUI
La WebUI è opzionale (tutto può essere modificato direttamente nella configurazione JSON) ma è il modo più semplice per gestire il modulo. Ha sei schede: **Informazioni**, **Dispositivo** (ogni campo, impostato per stato, raggruppato per categoria), **Spoofing** (ambito e motori), **Sistema** (i gruppi resetprop), **Strumenti** (Analizza, Controlla aggiornamento, Aggiorna ora, Scarica profilo Pixel, Backup/Ripristino, l'auto-aggiornamento all'avvio, il log live e la Diagnostica) e **Aggiornamenti** (gli aggiornamenti del modulo stesso). Tutto ciò di cui ha bisogno è incluso nel modulo, solo le sue funzioni di aggiornamento accedono a internet quando le usi.  
Se sei un utente Magisk, usa KsuWebUI di KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). Puoi anche usare WebUI-X Portable di MMRL (https://github.com/MMRLApp/WebUI-X-Portable/releases) o STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Impostazioni nella configurazione
`COPG-VD.json` porta le sue impostazioni accanto al profilo, così le tue scelte viaggiano con un backup e possono essere modificate a mano: `scope_mode`, gli interruttori dei motori, i gruppi resetprop, `global_fields` e un oggetto `COPG-VD-Settings` (`resetprop`, `autoupdate`, `spoof_version`). Tutto risiede in questo unico file: gli script di avvio e la WebUI leggono le impostazioni direttamente da esso, così le tue scelte sopravvivono a un aggiornamento del modulo. `"spoof_version": "force"` richiede anche la conferma data nella WebUI di quel telefono, quindi ripristinare un vecchio backup non può attivarlo a tua insaputa.  

## Aggiornamenti incrementali (VDLU)

COPG-VD include il motore **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (incorporato in `module/vdlu/`): il modulo si aggiorna da solo scaricando solo i file che sono cambiati (blob indirizzati per contenuto + un `manifest.json` firmato), invece di riscaricare l'intero `.zip`. Profilo **Hardened**: la firma ed25519 è obbligatoria e i downgrade sono bloccati, il `.zip` completo resta valido come fallback.

- **`vdlu/`** (incluso nello zip): `update.sh` (motore) + `vdlu-verify` + `config.default` + `keyring/` (chiave pubblica).
- **Stato** in `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), fuori dal modulo, sopravvive a un riflash.
- **Trigger all'avvio:** `post-fs-data.sh`, prima di zygote, COPG-VD ha `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), quindi la nuova `.so` viene preparata e scambiata prima che zygote la mappi.
- **WebUI:** un pannello **Aggiornamenti** (`webroot/vdlu.js`) con un toast di avanzamento e annullamento.
- **Rilascio:** vedi `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, archivia il manifest, `vdlu-gc` rimuove i blob orfani, push su Pages in batch).

<!-- vd-docs -->
## Documentazione

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/it-Home)**: la documentazione completa, consultabile online.
- **[Guida utente](https://github.com/VD171/COPG-VD/wiki/it-USER-GUIDE)**: l'installazione, la WebUI e l'uso quotidiano.
- **[Riferimento di configurazione](https://github.com/VD171/COPG-VD/wiki/it-CONFIGURATION)**: ogni impostazione del file di configurazione e cosa fa.
- **[Architettura](https://github.com/VD171/COPG-VD/wiki/it-ARCHITECTURE)** e **[Struttura dei file](https://github.com/VD171/COPG-VD/wiki/it-FILE-STRUCTURE)**: come funziona lo spoofing e dove si trova tutto.
- **[Agenti IA](https://github.com/VD171/COPG-VD/wiki/it-AI-AGENTS)**: pilota la config e l'updater senza interfaccia.

<!-- /vd-docs -->

## Vedi anche

- **[VDBackup](https://github.com/VD171/VD-Backup)**: backup e ripristino completi di app e dati come root, gestiti interamente da una WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: un demone SSH autonomo con root (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: i tuoi servizi Google (RCS, Wallet, attestazioni Play Integrity), letti sul tuo dispositivo tramite root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: un installer root via sideload senza attriti per APK singoli, in batch e split, con un interruttore per il verificatore Play Protect e spoofing dell'origine di installazione.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: un debugger di metodi per il dispositivo che legge ogni voce tramite ogni metodo in grado di leggerla e li confronta fianco a fianco.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: un motore di autoaggiornamento incrementale e senza flash, integrato nei moduli KernelSU, APatch e Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: la casa e il catalogo dell'ecosistema Android di VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: un dataset di fingerprint `build.prop` di Pixel (fork di [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: usa Telegram come archivio di oggetti da un piccolo CLI Go.

## Contatti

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

## Licenza

**AGPL-3.0-or-later**: vedi [LICENSE](LICENSE). COPG-VD è un fork di VD171 dell'originale COPG di AlirezaParsi (Apache-2.0), rilicenziato sotto la GNU AGPL-3.0-or-later. COPYLEFT DI RETE: se esegui una versione modificata, anche come servizio, devi offrirne il codice sorgente. I componenti di terze parti sono accreditati in [NOTICE](NOTICE.md).

## Marchi

COPG-VD è un progetto indipendente e non ufficiale. Non è affiliato, approvato o sponsorizzato da Google LLC. "Google", "Google Play", "Pixel", "Android" e i nomi e i loghi correlati sono marchi di Google LLC. COPG-VD funziona interamente sul tuo dispositivo.

## Etichette

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Unisciti al canale per gli aggiornamenti:** @Priv8_VD https://t.me/Priv8_VD
