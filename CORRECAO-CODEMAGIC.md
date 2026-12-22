# DETECTIVE v1.0.3 — correcção de selecção do JDK

O erro `invalid source release: 21` significa que o `javac` que efectivamente compila não é JDK 21, mesmo que o Gradle peça source release 21.

Nesta versão, o workflow: 
- selecciona JDK 21 explicitamente em macOS com `/usr/libexec/java_home -v 21`;
- exporta `JAVA_HOME` e antepõe `$JAVA_HOME/bin` ao `PATH`;
- imprime `java -version`, `javac -version` e `JAVA_HOME`;
- exige que `javac` reporte a versão 21 antes de instalar/construir;
- executa Gradle sem daemon para evitar reutilização de um daemon iniciado com outro JDK.

## Importante no Codemagic
1. Substituir o `codemagic.yaml` na raiz do GitHub pelo ficheiro desta versão.
2. Confirmar que a aplicação está a usar a configuração YAML do repositório, não uma configuração antiga criada apenas no Workflow Editor.
3. Fazer uma nova build e abrir o passo `Select and verify JDK 21`.
4. Confirmar que `javac -version` mostra `javac 21.x`.

Se esse passo disser que JDK 21 não está instalado, o log completo desse passo identifica a máquina/stack a corrigir. Não é correcto alterar o sourceCompatibility para 17 num projecto Capacitor 7: o Capacitor 7 requer JDK 21.
