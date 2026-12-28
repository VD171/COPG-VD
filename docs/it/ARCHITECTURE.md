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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · Italiano · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Architettura

COPG-VD è un modulo Zygisk: una piccola libreria nativa (`libspoof.so`) che il loader Zygisk
inietta nello zygote e, da lì, nei processi delle app. Tutto ciò che fa è presentare
un'identità di dispositivo scelta ai processi che prendi di mira. Non c'è alcuna app e, a parte
il fetch opzionale del profilo e degli aggiornamenti, nessuna rete.

## Ciclo di vita

1. **Avvio dello zygote.** Quando lo zygote si avvia, il loader chiama l'`onLoad` del modulo. Esso
   legge `/data/adb/COPG-VD/COPG-VD.json` una volta: la configurazione dello scope e il profilo.
2. **Fork dell'app.** Per ogni app che lo zygote forka, il modulo decide in
   `preAppSpecialize` se questo processo è nello scope:
   - **nello scope principale** (`playstore` / `global` / `whitelist` / `blacklist`), oppure
   - **nello scope DRM** (elencato in `drm_targets`).
   Se non è in nessuno dei due, il modulo si **stacca** da quel processo (`dlclose`) e non lascia
   alcuna traccia in esso.
3. **Specialize.** Per un processo che resta, i motori si applicano in `postAppSpecialize`,
   mentre il processo è ancora privilegiato.

Poiché i fork ereditano la copia della memoria dello zygote in copy-on-write, ogni app parte dalla config
letta al boot. Il modulo rilegge il file per processo interessato solo quando esso è effettivamente
cambiato, così un'app appena avviata o riaperta raccoglie un profilo modificato: ma la decisione
sullo scope stessa viene presa all'avvio dello zygote, quindi **cambiare lo scope, i motori o
`drm_targets` richiede un riavvio**.

## I motori

Ognuno è indipendente e commutabile.

- **Campi Build (`motor_jni`).** Riscrive `android.os.Build.*` (e `Build.VERSION.*`)
  nel processo interessato tramite JNI, così il codice Java legge i valori falsificati.
- **Hook delle proprietà (`motor_prop_hook`).** Presenta le proprietà di sistema falsificate al
  processo tramite un remap clean-room, per processo, dell'area delle proprietà (`prop_virtualizer`).
  È un remap di memoria, non un hook di funzione, quindi non c'è footprint di funzione hookata.
- **resetprop (device-wide).** Scrive le proprietà di sistema per gruppo: identità, versione,
  stato di boot, SELinux, adb/usb, anti-emulatore, più una passata di pulizia. Lo eseguono gli script di boot.
  In una modalità scoped i gruppi identità e versione vengono lasciati fuori (Zygisk li consegna
  per processo), i gruppi boot, lock e SELinux restano globali così il dispositivo è coerente.
- **DRM / Widevine (`motor_drm`).** Hooka i metodi `MediaDrm` che riportano il livello di sicurezza
  Widevine (`getSecurityLevel`, `getPropertyString`) e restituisce il livello configurato.
  Gli hook sono null-checked, così un profilo malformato degrada con grazia invece di
  far crashare l'app. `drm_targets` permette a questo motore di girare sulla propria lista di app, disaccoppiata dallo
  scope principale.

## Lettura della config

Il processo iniettato gira nel dominio SELinux dello zygote, che di default non può raggiungere
`/data/adb`. Il modulo include il proprio `sepolicy.rule` per permetterlo e, come fallback,
può leggere la config tramite la propria directory di modulo aperta (`getModuleDir`), così continua a
funzionare anche se una build Zygisk smette di concedere il path. Il file viene parsato con un piccolo
parser JSON incorporato (`jsmn`), un file che non viene parsato significa che il modulo non falsifica niente.

## Mantenere il profilo aggiornato

`fingerprint-update.sh` aggiorna i campi Build dalla factory image Google più recente,
dalla WebUI o una volta per boot. Usa `curl` quando il dispositivo ne ha uno, altrimenti il `wget` di busybox del
root manager, controlla una firma su tutto ciò che scarica, valida ogni valore
prima dell'uso, non torna mai indietro, e non applica nulla quando il dispositivo o la build del
profilo non sono nell'elenco. `android.os.Build` viene scritto all'avvio dello zygote, così
i nuovi valori raggiungono le app al riavvio successivo. Vedi [USER-GUIDE.md](USER-GUIDE.md) per il lato
utente e [CONFIGURATION.md](CONFIGURATION.md) per i campi.

## Perché la versione Android non viene falsificata di default

Alzare `SDK_INT` / `ANDROID_VERSION` oltre ciò che il framework della ROM è realmente fa sì che le app
chiamino API che non esistono, il che fa crashare le app di Google e riavvia il telefono in un
softloop. Il gruppo versione è quindi disattivato di default e protetto dietro
`spoof_version`, e il numero di SDK non viene mai alzato oltre quello reale, qualunque sia la
policy.

La policy viene decisa una volta per boot, prima di zygote, da `module/version.sh`, che la scrive in
`/data/adb/COPG-VD/version.state`. Sia la libreria sia gli script leggono quella decisione. La
regola che trasforma una policy e un profilo in valori si trova nello stesso file, con una gemella
per la libreria in `zygisk/version_rule.hpp`, e `tests/version-rule-test.sh` controlla che le due
concordino sempre. Un avvio con una versione modificata è in prova: se il processo centrale di
Android deve ripartire, o il boot non si completa mai, la policy torna a `never` finché l'utente non
sceglie di nuovo.

Il modulo legge la versione reale da `/system/build.prop`, mai da `getprop`, perché `getprop` è
esattamente ciò che falsifica. Vedi la trappola in
[USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

<!-- doc-footer -->

---

> _Questa documentazione è stata generata con Claude (Anthropic) ed è gestita da VD171. Correzioni e miglioramenti sono benvenuti, vedi [CONTRIBUTING.md](CONTRIBUTING.md)._
