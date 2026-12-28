# Cómo funciona

De dónde sale lo que ves, qué se guarda y quién puede aprobar.

- **Todo se queda en tu ordenador.** No usa ninguna API de IA y no gasta tokens: solo se gastan los de los mensajes que tú envías.
- **Claude Code:** un plugin dentro de él manda lo que pasa en cada sesión a Steerbar, por `127.0.0.1`. Antes comprueba que quien escucha es Steerbar. Y en Windows, por una sesión que Claude Code tiene apuntada como abierta solo puede hablar él. Qué terminales hay lo mira en `.claude\sessions`, donde Claude Code lo apunta; de las que no están conectadas lee también su conversación, en `.claude\projects`.
- **Los chats normales** de ChatGPT y de Claude no guardan nada en el ordenador. Steerbar lee su ventana como lo haría un lector de pantalla, y por la misma vía escribe en su cuadro y pulsa enviar. No la pone delante ni te quita el foco. Los proyectos y las sesiones en la nube de Claude, y las de Codex en la nube, igual.
- **Codex en tu ordenador:** lee los archivos donde él apunta cada conversación, en `.codex`. Tus mensajes los deja en su cola, la misma que usa su programa de terminal. Si una versión nueva la cambia, Steerbar no escribe nada y te lo dice.
- **Los plugins** son programas aparte, atados a Steerbar: si se cierra, se cierran. Hablan con ella por su entrada y su salida, sin puertos ni claves.
- **Solo la ventana de Steerbar aprueba permisos.** Su clave vive en la memoria. La del plugin de Claude, que está en el disco, no sirve para eso. Tampoco para cambiar un permiso que ya estás viendo.
- No hace fotos de la pantalla ni cambia nada en las aplicaciones. Mientras un agente mira tu pantalla o mueve el ratón, no sale en su captura, sus clics la atraviesan y lo que teclea no entra en ella.
- El dictado pasa la voz a texto en tu ordenador, sin internet. Ocupa casi 1 GB de memoria mientras lo usas y la suelta a los tres minutos.
- En `.steerbar`, en tu carpeta de usuario, guarda la posición de la ventana, tus ajustes, los plugins y `registro.txt`, un registro técnico sin mensajes, comandos ni títulos.
- Si una ventana enseña algo que Steerbar no entiende, apunta en `.steerbar`, en un archivo que empieza por `ventana-`, qué cajas y botones tiene y cuánto miden los textos, nunca lo que dicen. Sirve para arreglarlo si la aplicación cambia. Con un archivo `mirar.txt` en esa carpeta, lo apunta siempre.
- **Las versiones nuevas** las busca en GitHub cada seis horas, sin mandar nada tuyo. Si hay una, la descarga, comprueba que la ha firmado quien hace Steerbar y se cambia sola cuando no hay nada esperándote. La anterior se guarda en la carpeta `version-anterior`, al lado del programa, por si quieres volver. Si abres otro Steerbar con este en marcha, solo le deja el sitio sin preguntarte si lleva la firma de una versión posterior. Para que no las busque, desmarca **Buscar versiones nuevas** en **Opciones**.
