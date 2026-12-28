# Ponerlo en marcha

Una carpeta, dos archivos y un clic para conectar Claude. Sin cuentas ni claves.

1. Descomprime la carpeta `MiniHUD` donde quieras. `MiniHUD.exe` y `WebView2Loader.dll` tienen que estar juntos.
2. Abre `MiniHUD.exe`. Aparece una cara flotante. Pasa el ratón por ella para abrir la barra. Si Windows avisa de que no reconoce el programa, es porque no está firmado: pulsa **Más información** y **Ejecutar de todas formas**.
3. Elige Claude y pulsa **Conectar Claude**. Esto copia un plugin en `.claude\skills\minihud`, dentro de tu carpeta de usuario. No cambia nada más.
4. Abre una conversación nueva en la pestaña **Code** de Claude. Aparecerá sola en Steerbar. Las que ya estaban abiertas no se conectan hasta que las cierres y las vuelvas a abrir. Solo pasa esta primera vez: cuando Steerbar se actualiza, siguen como si nada.
5. El chat normal de **ChatGPT**, como Instant, y el de **Claude** salen en su pestaña cuando abres su ventana. Las conversaciones de Codex que corren en tu ordenador salen solas. Para contestar aquí los permisos de Codex, pulsa **＋** y **Contestar aquí sus permisos**. Después, en los ajustes de ChatGPT, entra en **Hooks** y da por bueno el de MiniHUD: hasta entonces, ChatGPT te los pide él.

> Antes se llamaba MiniHUD. El programa, `MiniHUD.exe`, y su carpeta de ajustes, `.minihud`, conservan de momento ese nombre.

## Quitarlo

En **＋**, pulsa **Desconectar Claude** y, si los pusiste, **Contestarlos solo en ChatGPT** y **Dejar de apuntar su plan**. Luego sal de Steerbar y borra su carpeta y `.minihud`.
