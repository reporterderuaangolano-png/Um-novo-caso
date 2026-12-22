# DETECTIVE — O Caso é Seu

Jogo de investigação fictícia, com ambientação inicial em Luanda, Angola. A versão 1.0 inclui o caso DET-001, exploração de quatro locais, oito evidências, três suspeitos, interrogatórios ramificados, acusação, validação, pontuação, perfil e gravação local do progresso.

## Requisitos
- Node.js 22 ou superior
- npm 10 ou superior

## Executar no computador
```bash
npm install
npm run dev
```
Abrir o endereço indicado pelo Vite.

## Testar e compilar a versão Web
```bash
npm test
npm run build
npm run preview
```

## Preparar Android
```bash
npm install
npx cap add android
npm run cap:sync
npx cap open android
```
Para compilar pelo Codemagic, ligar o repositório GitHub e seleccionar o workflow `detective-android` definido em `codemagic.yaml`.

## Preparar iOS
```bash
npm install
npx cap add ios
npm run cap:sync
npx cap open ios
```
A compilação e assinatura iOS requerem ambiente macOS/Xcode e credenciais Apple Developer adequadas.

## Estado funcional desta entrega
- Jogo individual local: implementado.
- Caso DET-001: implementado com solução fixa e validação no cliente.
- Progresso: guardado no armazenamento local do dispositivo/navegador.
- Backend remoto, contas sincronizadas entre dispositivos, multiplayer, painel administrativo remoto e loja: não implementados nesta versão.
- Os recursos visuais usam CSS e elementos de interface; a ligação de arte final cinematográfica, música e efeitos sonoros fica para uma actualização de conteúdo.

## Segurança e arquitectura
Esta versão é um MVP offline. Como não existe backend remoto, a solução do caso está no pacote da aplicação e a validação é executada no cliente. Não utilizar esta versão para torneios com prémios ou rankings competitivos invioláveis. Para isso, será necessário migrar a validação, autenticação e pontuação para um servidor.


## Codemagic — versão 1.0.2
O workflow Android utiliza JDK 21 para corresponder ao source release 21 solicitado pelo projecto Android. Seleccione `detective-android` no Codemagic.


## Correcção de compilação Android — v1.0.3

O workflow `detective-android` selecciona explicitamente o JDK 21 em máquinas macOS através de `/usr/libexec/java_home -v 21`, coloca esse JDK no início do `PATH`, verifica `java` e `javac`, e só depois executa o Gradle. Se o JDK 21 não estiver instalado, o build termina com uma mensagem clara em vez de avançar com um compilador incompatível.

Importante: o `codemagic.yaml` deve estar na raiz do repositório e o workflow deve ser iniciado a partir da configuração YAML actualizada.
