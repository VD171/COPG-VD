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
  <b>Um spoofer de dispositivo: ele reescreve o fingerprint e o build do dispositivo para que os apps vejam o dispositivo que você escolher em vez do real.</b><br>
  Ele roda no Zygisk (KernelSU, APatch ou Magisk) e, por padrão, restringe o spoof à stack do Google Play: uma alternativa mais leve e mais robusta ao PlayIntegrityFix.
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/pt-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/pt-USER-GUIDE">Guia do usuário</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/pt-CONFIGURATION">Referência de configuração</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/pt-ARCHITECTURE">Arquitetura</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/pt-FILE-STRUCTURE">Estrutura de arquivos</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/pt-AI-AGENTS">Agentes de IA</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · Português · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/pt/device.png" width="24%" alt="Device"> <img src="docs/screenshots/pt/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/pt/system.png" width="24%" alt="System"> <img src="docs/screenshots/pt/tools.png" width="24%" alt="Tools">
</p>

---

## Por quê

Cada vez mais apps se recusam a rodar, ou silenciosamente se degradam, quando o dispositivo que eles veem não é um telefone limpo e certificado: verificações de certificação, níveis de DRM e verificações de dispositivo específicas do app leem todos o fingerprint do build e as propriedades de sistema. O COPG-VD reescreve essa identidade para que os apps vejam um Pixel coerente (ou qualquer dispositivo que você configurar) em vez do seu real. Com um fingerprint funcional você normalmente não precisa do PlayIntegrityFix nem do GooglePhotosUnlimited: é uma alternativa mais leve e mais robusta e, por padrão, restringe o spoof à stack do Google Play, deixando o resto do seu sistema em paz.

## Recursos

- **Controle de escopo:** entregue a identidade spoofada apenas à stack do Google Play (o padrão), ao dispositivo inteiro, a uma whitelist ou a tudo exceto uma blacklist. Em um modo com escopo, o Zygisk entrega a identidade por processo, então ela nunca vaza pelas propriedades globais.
- **Motores independentes:** campos Build (uma reescrita JNI de `android.os.Build.*`), um hook de propriedade por processo clean-room (sem hook de função), `resetprop` agrupado e um nível opcional de DRM / Widevine (L1 ou L3) com sua própria lista de alvos. Cada um pode ser desligado.
- **Controle por campo:** cada campo Build pode ser definido, esvaziado, removido ou pulado, com uma lista `global_fields` para valores que precisam ficar consistentes em todo o dispositivo.
- **Fingerprint sempre atual:** um perfil Pixel vem incluído e se atualiza uma vez por boot a partir da imagem de fábrica mais recente do Google, você também pode buscar outro perfil Pixel pela WebUI. Ele nunca retrocede e recusa um perfil de outro dispositivo.
- **Política segura de versão do Android:** o SDK nunca é elevado acima do seu framework real (elevá-lo só causa softloop no telefone), sob qualquer política.
- **Analisar:** audita a config em relação à sua ROM e às props e sinaliza qualquer incoerência antes que ela chegue aos apps.
- **WebUI:** seis abas para operar tudo, elas rodam localmente, e só as funções de atualização acessam a internet quando você as usa. O arquivo de configuração carrega todas as configurações, então elas sobrevivem a uma atualização do módulo.
- **Auto-atualização incremental (VDLU)** e uma biblioteca nativa de **quatro ABIs** (arm64-v8a, armeabi-v7a, x86, x86_64).

## Agentes de IA

O COPG-VD é scriptável de forma headless: o módulo inteiro é controlado por um único arquivo JSON (`/data/adb/COPG-VD/COPG-VD.json`) e um único ponto de entrada shell, `fingerprint-update.sh`, com verbos estáveis (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` e mais). Um agente rodando como root pode ler e escrever a config e executar toda ação que a WebUI faz, sem fazer scraping da WebUI. Veja [docs/AI-AGENTS.md](docs/pt/AI-AGENTS.md). Patches de IA passam pelo mesmo crivo de revisão que qualquer outro.

## Instalação

Faça o flash do zip no KernelSU, APatch ou Magisk e reinicie. O perfil Pixel incluído é spoofado para os apps alvo imediatamente. O instalador roda um gate de integridade `.sha256` e aborta num zip corrompido ou truncado (e pula com segurança onde não há ferramenta de checksum). Requer Zygisk, via KernelSU, APatch ou Magisk, e root.

## Segurança

O spoof é apenas do lado do usuário: o COPG-VD nunca eleva o SDK acima do seu framework real, mantém o manufacturer coerente com o resto do perfil e lê a versão real de `/system/build.prop`, nunca das propriedades em que ele faz spoof. O auto-atualizador exige uma assinatura ed25519 válida e recusa downgrades, além dessas buscas de atualização opcionais, a WebUI não faz nenhuma requisição de rede. Reporte problemas conforme o [SECURITY.md](docs/pt/SECURITY.md).

## Compilação

Sempre release, nunca debug. A biblioteca nativa e o helper de escopo são compilados no CI para todas as quatro ABIs, o workflow de release monta o zip flashável, escreve os companions `.sha256` por arquivo, regenera a baseline VDLU assinada e publica como `github-actions[bot]`. Veja [CONTRIBUTING.md](docs/pt/CONTRIBUTING.md).

## Como usar?
Instale o módulo, reinicie, e o perfil incluído (um Pixel) é spoofado para os apps alvo. Com um fingerprint funcional você não precisa do PlayIntegrityFix nem do GooglePhotosUnlimited.  
Tudo é configurado em `/data/adb/COPG-VD/COPG-VD.json`, ou pela WebUI. Todos os campos são OPCIONAIS: um campo que não for informado é ignorado.  

### Escopo: quem vê o spoof
`scope_mode` decide quais processos recebem a identidade spoofada. Em um modo com escopo, a identidade é entregue por processo pelo Zygisk e não vaza para o resto do sistema pelas propriedades globais.  
* **Google Play** (`playstore`, o padrão): apenas a stack do Play (Google Play services, seu processo unstable e a Play Store).  
* **Global**: o dispositivo inteiro, todo processo a vê.  
* **Lista de permissão**: apenas os apps em `scope_whitelist`.  
* **Lista de bloqueio**: todos os apps exceto os que estão em `scope_blacklist`.  

### Motores: como o spoof é entregue
Cada um é independente e pode ser desligado:  
* **Campos Build (JNI)**: reescreve `android.os.Build.*` nos processos alvo.  
* **Hook de prop**: apresenta as propriedades de sistema spoofadas aos processos alvo (um remapeamento clean-room da área de propriedades por processo, sem hook de função).  
* **resetprop**: reescreve as propriedades de sistema, gerenciadas por grupo: identidade, versão, estado de boot, SELinux, adb/usb, anti-emulador e uma passada de limpeza. Em um modo com escopo, os grupos de identidade e versão ficam de fora do resetprop para o dispositivo inteiro (o Zygisk os entrega por processo), os grupos de boot/lock/SELinux permanecem globais.  
* **DRM / Widevine** (desligado por padrão): reporta um nível de segurança Widevine escolhido, L1 ou L3, aos apps que o leem. Por padrão ele segue o escopo acima, defina `drm_targets` (uma lista de apps) para aplicar o spoof de DRM **apenas** a esses apps, independentemente do `scope_mode`: o módulo permanece carregado num app listado só para o hook de DRM, mesmo quando esse app está fora do escopo principal. Vazia ou ausente significa seguir o escopo. (Exige um modo com escopo, não Global.)  

### Campos: definir, vazio, remover ou pular
Dentro do objeto `COPG-VD`, cada campo Build tem quatro estados:  
* **Definir**: `"KEY": "value"` escreve o valor.  
* **Vazio**: `"KEY": ""` escreve um valor vazio.  
* **Remover**: liste a chave em um `"COPG-VD-Delete": [ ... ]` de nível superior para removê-la (um campo Build vira null, uma propriedade é removida com `resetprop --delete`).  
* **Pular**: deixe a chave totalmente de fora, o valor da própria ROM é mantido.  

Uma lista `"global_fields": [ ... ]` aplica os campos Build nomeados no dispositivo inteiro mesmo em um modo com escopo, para manter um valor consistente em todo lugar: apenas para campos seguros quanto à coerência (o security patch, por exemplo), nunca identidade e nunca o grupo da versão do Android.  

### Exemplo de arquivo de configuração JSON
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
Certifique-se de usar strings apenas com aspas duplas.  
O bloco acima e o `module/COPG-VD.json.example` são atualizados a cada versão, direto da factory image mais recente do Google.  

### Mantendo o fingerprint atualizado
`fingerprint-update.sh` baixa esse arquivo e atualiza sua configuração, pela WebUI (**Verificar atualização** / **Atualizar agora**) ou por conta própria **uma vez por boot** (**Atualizar JSON automaticamente no boot**, ativado por padrão).  
* `/data/adb/COPG-VD/COPG-VD.json` é atualizado no lugar, e o conteúdo anterior é mantido ao lado como `COPG-VD.json.bak`.  
* Apenas os campos de build são reescritos (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user). Todo o resto que você personalizou é preservado: chaves extras, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, outros objetos, ordem das chaves e formatação.  
* Ele nunca retrocede: um build upstream mais antigo do que o instalado é recusado. Isso é rotineiro (o repositório pode ficar atrás de uma configuração que você atualizou à mão). Os downloads usam o `curl` quando o dispositivo tem um, senão o `wget` do busybox do gerenciador de root, que não consegue validar certificados TLS: é por isso que tudo o que é baixado traz uma assinatura que é conferida primeiro, e todo valor é validado antes do uso.  
* Se o seu perfil é de **outro Pixel**, ele é atualizado dentro do próprio canal, encontrado pelo build exato. Se o dispositivo ou o build não está na lista (`BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT` diferentes), nada é aplicado: um fingerprint de Pixel em outro perfil é pior do que um fingerprint antigo.  
* No boot ele roda em segundo plano e segue tentando por ~10 minutos, porque o wifi geralmente ainda não subiu quando o boot termina. Ele nunca atrasa o boot.  
* `resetprop` é reaplicado logo após uma atualização, mas `android.os.Build` é escrito pelo módulo zygisk quando o zygote inicia: **reinicie** para os novos valores chegarem aos apps.  
* Log em `/data/adb/COPG-VD/update.log`.  

### Versão do Android
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` e `CODENAME` descrevem **a sua ROM**, não o dispositivo que está sendo spoofado, então por padrão eles não são alterados. Se você quiser que os apps vejam outra versão, a decisão é sua em **Spoof da versão do Android**, na aba Dispositivo, que mostra o que cada opção faria antes de você reiniciar.  
* Eles não estão na configuração entregue e o atualizador nunca os escreve.  
* As opções:  
  * **Nunca** (padrão): a própria versão da ROM é usada.  
  * **Até esta ROM**: a versão do perfil, quando é igual ou mais antiga. Versão, SDK e codename são aplicados juntos ou nenhum deles é: basta um deles e o resto é preenchido, e valores que não combinam entre si são recusados.  
  * **Forçar**: a versão e o codename exatamente como estão no perfil, mesmo mais novos que os da sua ROM. Os apps podem perceber valores que não combinam, e os apps do Google podem fechar sozinhos. Fica ligado até você mudar.  
* **O número do SDK nunca passa do real**, qualquer que seja a opção: os apps chamariam APIs que não existem, os apps do Google travam, e o celular fica reiniciando em círculos (um **softloop**).  
* **Ele se desfaz sozinho.** Se o celular entrar em softloop ou não terminar de iniciar com uma versão alterada, o módulo volta para **Nunca** e a WebUI avisa. Toque em **Tentar novamente** para tentar outra vez.  
* A versão real é lida de `/system/build.prop`, nunca do `getprop`: que é justamente onde este módulo faz spoof.  

### Analisar
**Analisar** na WebUI (ou `fingerprint-update.sh analyze`) audita a configuração como ela está: a versão em relação à ROM, se o arquivo ainda é interpretável (um arquivo quebrado faz o módulo não spoofar **nada**, e só o logcat avisa), se o fingerprint concorda com os campos ao redor, chaves que o módulo não lê, datas, e se as props já carregam o que a configuração pede.  

### WebUI
A WebUI é opcional (tudo pode ser editado diretamente na configuração JSON) mas é o jeito fácil de operar o módulo. Ela tem seis abas: **Sobre**, **Dispositivo** (todos os campos, definidos por estado, agrupados por categoria), **Spoofing** (escopo e motores), **Sistema** (os grupos do resetprop), **Ferramentas** (Analisar, Verificar atualização, Atualizar agora, Buscar perfil Pixel, Backup/Restauração, o auto-update de boot, o log ao vivo e o Diagnóstico) e **Atualizações** (as atualizações do próprio módulo). Tudo o que ela precisa vem dentro do módulo, só as funções de atualização acessam a internet quando você as usa.  
Se você é usuário de Magisk, use o KsuWebUI do KOW (https://github.com/KOWX712/KsuWebUIStandalone/releases). Você também pode usar o WebUI-X Portable do MMRL (https://github.com/MMRLApp/WebUI-X-Portable/releases) ou STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases).  

### Configurações na config
`COPG-VD.json` carrega suas configurações junto ao perfil, então suas escolhas viajam com um backup e podem ser editadas à mão: `scope_mode`, as chaves dos motores, os grupos do resetprop, `global_fields`, e um objeto `COPG-VD-Settings` (`resetprop`, `autoupdate`, `spoof_version`). Tudo fica nesse único arquivo: os scripts de boot e a WebUI leem as configurações direto dele, então suas escolhas sobrevivem a uma atualização do módulo. `"spoof_version": "force"` também precisa da confirmação dada na WebUI daquele celular, então restaurar um backup antigo não pode ligá-lo sem você saber.  

## Atualizações incrementais (VDLU)

O COPG-VD inclui o motor **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** (incorporado em `module/vdlu/`): o módulo se atualiza sozinho buscando apenas os arquivos que mudaram (blobs endereçados por conteúdo + um `manifest.json` assinado), em vez de baixar o `.zip` inteiro de novo. Perfil **Hardened**: a assinatura ed25519 é obrigatória e os downgrades são bloqueados, o `.zip` completo continua válido como alternativa.

- **`vdlu/`** (incluído no zip): `update.sh` (motor) + `vdlu-verify` + `config.default` + `keyring/` (chave pública).
- **Estado** em `/data/adb/COPG-VD/vdlu/` (config/journal/blobs/staged/rollback), fora do módulo, sobrevive a um reflash.
- **Gatilho de boot:** `post-fs-data.sh`, pré-zygote, o COPG-VD tem `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard), então a nova `.so` é preparada e trocada antes de o zygote mapeá-la.
- **WebUI:** um painel **Atualizações** (`webroot/vdlu.js`) com um aviso de progresso e cancelamento.
- **Lançamento:** veja `module/vdlu/RELEASE.md` (`vdlu-pack` + `vdlu-sign`, arquiva o manifest, o `vdlu-gc` remove os blobs órfãos, push em lote para o Pages).

<!-- vd-docs -->
## Documentação

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/pt-Home)**: a documentação completa, para consultar online.
- **[Guia do usuário](https://github.com/VD171/COPG-VD/wiki/pt-USER-GUIDE)**: como instalar, a WebUI e o uso no dia a dia.
- **[Referência de configuração](https://github.com/VD171/COPG-VD/wiki/pt-CONFIGURATION)**: cada opção do arquivo de configuração e o que faz.
- **[Arquitetura](https://github.com/VD171/COPG-VD/wiki/pt-ARCHITECTURE)** e **[Estrutura de arquivos](https://github.com/VD171/COPG-VD/wiki/pt-FILE-STRUCTURE)**: como o spoofing funciona e onde tudo fica.
- **[Agentes de IA](https://github.com/VD171/COPG-VD/wiki/pt-AI-AGENTS)**: controle a config e o atualizador sem interface.

<!-- /vd-docs -->

## Veja também

- **[VDBackup](https://github.com/VD171/VD-Backup)**: backup e restauração completos de apps e dados como root, tudo por uma WebUI.
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: um daemon SSH independente com root (Dropbear).
- **[VDGoogle](https://github.com/VD171/VD-Google)**: seus serviços Google (RCS, Wallet, atestações do Play Integrity), lidos no seu aparelho via root.
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: um instalador root de sideload sem fricção para APKs únicos, em lote e split, com interruptor do verificador do Play Protect e spoofing da fonte de instalação.
- **[VDInfos](https://github.com/VD171/VD-Infos)**: um depurador de métodos do aparelho que lê cada item por todos os métodos que conseguem lê-lo e compara lado a lado.
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: um motor de autoatualização sem flash e incremental embarcado em módulos KernelSU, APatch e Magisk.
- **[VDModules](https://github.com/VD171/VD-Modules)**: o lar e catálogo do ecossistema Android do VD171.
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: um conjunto de dados de fingerprints de `build.prop` de Pixel (fork de [@T3SL4](https://github.com/0x11DFE)).
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: use o Telegram como object store a partir de um CLI Go pequeno.

## Contatos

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

## Licença

**AGPL-3.0-or-later**: veja [LICENSE](LICENSE). COPG-VD é um fork feito por VD171 do COPG original de AlirezaParsi (Apache-2.0), relicenciado sob a GNU AGPL-3.0-or-later. COPYLEFT DE REDE: se você executar uma versão modificada, mesmo como serviço, deve oferecer o código-fonte. Os componentes de terceiros são creditados em [NOTICE](NOTICE.md).

## Marcas registradas

COPG-VD é um projeto independente e não oficial. Não é afiliado, endossado nem patrocinado pela Google LLC. "Google", "Google Play", "Pixel", "Android" e nomes e logotipos relacionados são marcas registradas da Google LLC. O COPG-VD roda inteiramente no seu dispositivo.

## Etiquetas

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **Entre no canal para receber atualizações:** @Priv8_VD https://t.me/Priv8_VD
