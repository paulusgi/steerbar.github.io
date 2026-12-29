# Ponerlo en marcha

Un instalador y cinco pasos. Sin cuentas ni claves.

1. Descarga [Steerbar-instalador.exe](https://github.com/steerbar/steerbar/releases/latest/download/Steerbar-instalador.exe) y ábrelo. Se instala solo para ti y no pide permisos de administrador. Windows avisará de que no reconoce el programa, porque su firma es de pago y todavía no la tiene: pulsa **Más información** y **Ejecutar de todas formas**.
2. Al abrirla salen los **Primeros pasos**: con qué trabajas, cómo se ve y cómo la usas. Steerbar no lee nada hasta que enciendes un agente. Puedes saltarlos y repetirlos cuando quieras desde **Ajustes › General**. Después, Steerbar se recoge en una cara flotante. Haz clic en ella para abrirla; si sigues a más de un agente, pasa el ratón por encima para elegir cuál.
3. Enciende **Claude**. Esto copia un plugin en `.claude\skills\steerbar`, dentro de tu carpeta de usuario. No cambia nada más.
4. Abre una conversación nueva en la pestaña **Code** de Claude. Aparecerá sola en Steerbar. De las que ya estaban abiertas verás qué hacen y su plan mientras las tengas en la ventana de Claude. Para contestar aquí también sus permisos, cierra Claude del todo, desde su icono junto al reloj, y vuelve a abrirlo. Solo pasa esta primera vez: cuando Steerbar se actualiza, siguen como si nada.
5. **En una terminal**, sin la aplicación, abre `claude` como siempre y sale sola. Si ya estaba abierta verás cómo se llama, qué va haciendo y lo último que ha contestado; para escribirle y contestar aquí sus permisos, escribe `/reload-plugins` en ella: no hace falta cerrarla. Si aun así no conecta, ciérrala y vuelve a abrirla con `claude --continue`.
6. El chat normal de **ChatGPT**, como Instant, y el de **Claude** salen en su pestaña cuando abres su ventana. Las conversaciones de Codex que corren en tu ordenador salen solas. Para ver cualquiera de ellas, enciende **ChatGPT**. Para contestar aquí los permisos de Codex, entra en **Ajustes › Agentes › ChatGPT** y enciende **Contestar sus permisos**. Después, en los ajustes de ChatGPT, entra en **Hooks** y da por bueno el de Steerbar: hasta entonces, ChatGPT te los pide él.

## Quitarlo

En Windows, entra en **Configuración › Aplicaciones › Aplicaciones instaladas**, busca **Steerbar** y pulsa **Desinstalar**. Antes de irse se desconecta de Claude y de ChatGPT. Para borrar también tus ajustes, tus plugins y el dictado, marca la casilla que sale al desinstalar.
