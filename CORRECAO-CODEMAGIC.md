# Correcao da compilacao Android — DETECTIVE v1.0.1

Foi adicionada a dependencia `typescript` em `devDependencies`, exigida pelo ficheiro `capacitor.config.ts`.

O workflow Codemagic agora instala explicitamente as dependencias de desenvolvimento com `npm install --include=dev` antes de executar o Capacitor.

## Como utilizar
1. Substitua o conteudo do repositorio pelo conteudo deste ZIP (ou envie este ZIP para um novo repositorio).
2. No Codemagic, seleccione o workflow `detective-android`.
3. Execute uma nova compilacao.

Os quatro testes automatizados da logica do jogo foram executados localmente e passaram. A compilacao Android efectiva ainda precisa de ser confirmada pelo Codemagic.
