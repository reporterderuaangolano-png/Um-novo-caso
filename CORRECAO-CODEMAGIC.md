# DETECTIVE v1.0.2 — correcção de compilação Android

## Erro observado
`error: invalid source release: 21` durante `compileDebugJavaWithJavac`.

## Causa e correcção
O projecto Android/Capacitor está a compilar código com source release 21, mas o workflow anterior seleccionava Java 17. O workflow Android foi actualizado para utilizar JDK 21 (`java: 21`). Assim, o compilador passa a suportar a versão de linguagem solicitada.

## Como aplicar
1. Substitua os ficheiros do repositório pelos ficheiros deste ZIP (a raiz do ZIP contém `package.json` e `codemagic.yaml`).
2. Confirme que o workflow seleccionado é `detective-android`.
3. Execute uma nova build.
4. Se surgir outro erro, envie o log completo, sobretudo as primeiras linhas após `What went wrong`.

Esta alteração corrige a incompatibilidade JDK/source release identificada na captura. A geração do APK só fica confirmada depois de uma build bem-sucedida no Codemagic.
