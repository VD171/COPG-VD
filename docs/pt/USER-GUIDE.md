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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · Português · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Guia do usuário

O COPG-VD reescreve o fingerprint e o build do dispositivo para que os apps que você escolher vejam um Pixel
em vez do seu dispositivo real. Este guia leva você da instalação a uma configuração funcional e
pelas escolhas no caminho. Para cada campo e valor, veja [CONFIGURATION.md](CONFIGURATION.md);
para entender como funciona por dentro, veja [ARCHITECTURE.md](ARCHITECTURE.md).

## Instalação

1. Faça o flash do zip no KernelSU, APatch ou Magisk e reinicie.
2. O Zygisk precisa estar ativo (integrado, ou ReZygisk / Zygisk Next). Usuários do Magisk: ativem o Zygisk.
3. O módulo já vem com um perfil Pixel, então logo após a reinicialização a stack do Google Play
   já vê esse Pixel. Com um fingerprint funcional você não precisa do PlayIntegrityFix nem do
   GooglePhotosUnlimited.

Abra a WebUI pelo seu gerenciador de root para controlar o módulo. Usuários do Magisk a abrem com o
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) ou [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) ou [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases). Tudo
também pode ser editado diretamente em `/data/adb/COPG-VD/COPG-VD.json`.

## Quem vê o spoof (escopo)

`scope_mode` decide quais processos recebem a identidade do spoof. Em um modo com escopo, a
identidade é entregue por processo pelo Zygisk e **não** vaza para o resto do
sistema por meio de propriedades globais.

| Modo | Quem recebe o spoof |
|---|---|
| `playstore` (padrão) | Apenas a stack do Play: Google Play services, seu processo instável e a Play Store. |
| `global` | O dispositivo inteiro: todos os processos. |
| `whitelist` | Apenas os apps listados em `scope_whitelist`. |
| `blacklist` | Todos os apps exceto os que estão em `scope_blacklist`. |

Comece com `playstore`. É a opção mais leve e mantém o spoof longe de apps
não relacionados.

## Os motores

Cada motor é independente e pode ser desligado. Os campos de Build e o resetprop vêm ligados por padrão,
o hook de propriedades e o DRM vêm desligados.

- **Campos Build (`motor_jni`)**: reescreve `android.os.Build.*` nos processos
  alvo. É o que a maioria dos apps lê.
- **Hook de prop (`motor_prop_hook`)**: apresenta as propriedades de sistema com spoof aos
  processos alvo, por meio de um remapeamento clean-room da área de propriedades por processo (sem
  hook de função). Desligado por padrão: ligue na aba Spoofing (`"prop_method": "mmap"`).
- **resetprop**: reescreve as propriedades de sistema em todo o dispositivo, por grupo (identidade,
  versão, estado de boot, SELinux, adb/usb, anti-emulador e uma passada de limpeza). Em um modo com
  escopo, os grupos de identidade e versão ficam de fora da passada em todo o dispositivo (o Zygisk os entrega
  por processo), os grupos boot, lock e SELinux permanecem globais. Alterne em
  `COPG-VD-Settings.resetprop`.
- **DRM / Widevine (`motor_drm`, desligado por padrão)**: reporta um nível de segurança Widevine
  escolhido (L1 ou L3) aos apps que o leem. Veja a seção DRM abaixo.

## Mantendo o fingerprint atualizado

Um fingerprint envelhece: o Google rotaciona as imagens de fábrica, e um antigo vai perdendo valor.
O `fingerprint-update.sh` mantém o seu atual, a partir da imagem de fábrica Google mais recente.

- Pela WebUI (aba Ferramentas): **Verificar atualização** e **Atualizar agora**.
- Sozinho, **uma vez por boot**: **Atualizar JSON automaticamente no boot** (ligado por padrão). Roda em
  segundo plano, segue tentando por cerca de dez minutos porque o wifi geralmente ainda não está ativo
  no boot, e nunca atrasa o boot.
- Reescreve apenas os campos de build (fingerprint, ID, display, incremental, timestamp, security
  patch, preview SDK, SDK fingerprint, UUID, host, user). Tudo o que você personalizou é mantido, e o conteúdo anterior
  é salvo como `.bak`.
- Nunca retrocede (um build de upstream mais antigo é recusado). Um perfil de outro Pixel
  é atualizado dentro do próprio canal, encontrado pelo build exato. Se o dispositivo ou o build
  não está na lista, nada é aplicado: um fingerprint Pixel em outro perfil é pior
  do que um antigo.
- O `resetprop` é reaplicado logo após uma atualização, mas `android.os.Build` é escrito quando o
  zygote inicia, então **reinicie** para que os novos valores cheguem aos apps. Log:
  `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## A armadilha da versão do Android

A coisa mais difícil de acertar. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` e `CODENAME`
descrevem **a sua ROM**, não o dispositivo do spoof. Dizer aos apps que o SDK é mais novo do que o
framework realmente é faz com que eles chamem APIs que não existem: os apps do Google travam, o
telefone reinicia, e tudo recomeça. O boot em si se completa, então é um **softloop** que
não deixa nada nos logs de boot.

Esses campos não estão na configuração que vem com o módulo e o atualizador nunca os escreve. **Spoof
da versão do Android** (`COPG-VD-Settings.spoof_version`) decide se eles são aplicados:

- `never` (padrão): a própria versão da ROM é usada.
- `rom`: aplica a versão do perfil quando ela é igual ou mais antiga que a da ROM. Os quatro campos
  são aplicados juntos ou nenhum deles é. Basta um deles, o resto é preenchido, e valores que não
  combinam entre si (Android 15 com SDK 33) são recusados.
- `force`: aplica a versão e o codename exatamente como estão no perfil, mesmo mais novos que os da
  ROM. Os apps podem perceber valores que não combinam, e os apps do Google podem fechar sozinhos. Fica
  ligado até você mudar.

O número do SDK nunca passa do da ROM, qualquer que seja a opção. A aba Dispositivo mostra o que cada
opção faria antes de você reiniciar, e o **Analisar** explica por que uma versão não é aplicada.

**Ele se desfaz sozinho.** Uma inicialização com a versão alterada fica em teste nos primeiros
minutos. Se o telefone entrar em softloop ou não terminar de iniciar, o módulo volta para `never` e
a WebUI avisa. Toque em **Tentar novamente** para tentar outra vez.

A versão real é lida de `/system/build.prop`, nunca do `getprop` (que é justamente aquilo que este
módulo altera com spoof). `force` também precisa da confirmação dada na WebUI daquele telefone, de modo que
restaurar um backup antigo não possa ligá-lo pelas suas costas.

## DRM / Widevine

Desligado por padrão (`motor_drm`). Quando ligado, reporta um nível Widevine escolhido,
`DRM_SECURITY_LEVEL` (`L1` ou `L3`), aos apps que o leem.

Por padrão, o spoof de DRM segue o `scope_mode`. Para aplicá-lo a um conjunto específico de apps
em vez disso, independentemente do escopo principal, liste-os em `drm_targets`. O módulo então
permanece carregado em um app listado **apenas** para o hook de DRM, mesmo quando esse app está fora do
escopo principal, uma lista vazia ou ausente significa seguir o escopo. Isso requer um modo com escopo (não
`global`), e passa a valer na próxima **reinicialização**.

## Analisar: verifique sua configuração

**Analisar** na WebUI (ou `fingerprint-update.sh analyze`) audita a configuração como ela
está e diz o que está errado antes que um app o faça:

- a versão em relação à ROM (ela causaria softloop?),
- se o arquivo ainda faz parse (um quebrado faz o módulo não fazer spoof de **nada**, e só o
  logcat avisaria),
- se o fingerprint concorda com os campos ao seu redor,
- chaves que o módulo não lê, datas suspeitas e se as propriedades ativas já
  carregam o que a configuração pede.

Rode sempre que editar a configuração à mão.

## A WebUI

Opcional, mas a forma fácil de controlar tudo. Seis abas:

- **Sobre**: informações de módulo e versão.
- **Dispositivo**: cada campo de build, definido por estado e agrupado por categoria.
- **Spoofing**: modo de escopo e as chaves dos motores.
- **Sistema**: os grupos do resetprop.
- **Ferramentas**: Analisar, Verificar atualização, Atualizar agora, Buscar perfil Pixel, Backup / Restauração, a
  auto-atualização no boot, o log ao vivo e o relatório de Diagnóstico (um botão para ler e exportar tudo que é útil para um report de
  bug).
- **Atualizações**: as atualizações do próprio módulo, buscadas e aplicadas aqui.

Tudo de que ela precisa vem dentro do módulo. Só as funções de atualização acessam a internet quando você as usa.

## Solução de problemas

- **Um app ainda vê o dispositivo real.** Verifique o escopo: em `playstore` só a stack do Play
  é coberta. Confirme que a configuração faz parse (rode o Analisar). Depois de mudar motores,
  `drm_targets` ou o perfil, **reinicie**: o Zygisk lê o escopo quando o zygote inicia.
- **O Google Play ainda vê o perfil antigo.** Garanta que o fingerprint esteja atualizado (Verificar atualização) e
  que o `SECURITY_PATCH` esteja em `global_fields` para que ele fique coerente em todo o dispositivo. Reinicie o
  Google Play services para que ele leia o perfil de novo.
- **O telefone entra em softloop depois de ativar o spoofing de versão.** Essa é a armadilha da
  versão do Android acima. O módulo percebe e volta para `never` sozinho. Em uma versão mais antiga
  do módulo, volte o `spoof_version` para `never` à mão.
- **A WebUI não abre no Magisk.** Use o [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) ou [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) ou [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases).

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
