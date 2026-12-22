# DETECTIVE — O Caso é Seu | Fusão 1.2.0

Esta versão reúne a campanha de investigação criada no projecto Cloud e a estrutura móvel do primeiro DETECTIVE.

## Identidade visual
- Marca DETECTIVE — O Caso é Seu com emblema próprio, logótipo SVG, ícone de aplicação e assinatura visual no menu e nos ecrãs de investigação.

## O que foi fundido

### Do projecto Cloud
- Campanha Cloud de 30 casos, ampliada com 50 novas investigações originais com exploração, recolha de provas e dossiers.
- Interrogatórios, testemunhas, confrontação de contradições e álibis.
- Detenção, julgamento, apresentação de provas à defesa e decisão judicial.
- Pontuação por caso, desbloqueio progressivo e gravação local.

### Da primeira versão DETECTIVE
- Identidade e identificador Android preservados (`com.detective.game`).
- Sistema de perfil, nome do detective, experiência e seis patentes.
- Migração não destrutiva do nome e XP guardados em `detective-save-v1`.
- O caso original da primeira versão foi preservado como DET-031 — O Colar Desaparecido: Arquivo Clássico.
- Configuração Capacitor 7 e workflow Codemagic baseado em Node 22 / JDK 21.

## Conteúdo
- 81 casos jogáveis.
- Três suspeitos por caso.
- Cenários e evidências próprios de cada investigação.
- Três perguntas de acusação e provas decisivas.
- Interrogatórios, testemunhas, detenção e julgamento.
- Perfil, XP, patentes e progresso guardado localmente.

## Executar no computador

Requisitos: Node.js 22 ou superior e npm.

```bash
npm install
npm start
```

Abrir `http://localhost:3000`.

## Testar e compilar a versão Web

```bash
npm test
npm run build
```

O resultado Web é criado em `www/`.

## Android / Codemagic

1. Enviar o conteúdo desta pasta para a raiz do repositório GitHub, na branch `main`.
2. No Codemagic, seleccionar o workflow `detective-android`.
3. Confirmar a branch `main` e iniciar a compilação.
4. O workflow verifica Java/Javac 21, executa os testes, prepara o conteúdo, sincroniza Capacitor e compila o APK debug.
5. O APK aparece nos artefactos: `android/app/build/outputs/apk/debug/`.

O `appId` mantém-se `com.detective.game` para permitir actualizar a instalação anterior. O workflow define `versionCode 3` e `versionName 1.2.0`; se já tiveres instalado uma compilação com versionCode superior a 2, será necessário aumentar esse número antes de instalar a actualização.

## iOS

O workflow `detective-ios` prepara o projecto e cria um archive sem assinatura. A publicação na App Store requer assinatura, certificados e perfil Apple Developer.

## Dados e privacidade

O jogo guarda o progresso no armazenamento local do dispositivo (`localStorage`). Não existe backend remoto, contas sincronizadas, multiplayer online ou painel administrativo nesta entrega. A migração do save antigo copia o nome e a experiência para o novo perfil e, quando a primeira investigação estava concluída, transfere a pontuação para o DET-031. A chave antiga não é apagada.

## Limitações conhecidas

- As personagens e cenários são ilustrados por SVG e elementos gerados no próprio jogo; ainda não são modelos 3D nem arte cinematográfica final.
- A validação dos casos é executada no dispositivo. Não usar esta versão para torneios com prémios ou rankings invioláveis.
- O multiplayer e sincronização entre dispositivos ficam para uma fase posterior.
