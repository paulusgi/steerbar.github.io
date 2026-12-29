# Plugins y apariencias

Dentro va lo justo. Lo demás se añade, y puede hacerlo cualquiera.

En **Ajustes › Plugins** se ven los que tienes. Para poner uno de los de Steerbar, pulsa **Añadir plugin** y luego **Añadir** junto a su nombre. Si es de otra gente, pulsa ahí mismo **Abrir la carpeta de los plugins**, copia dentro la suya y saldrá en la lista. Para quitar uno, pulsa su nombre y **Quitar este plugin**: su carpeta y lo que guarda van a la papelera.

- **Uno nuevo sale apagado.** Antes de encenderlo se ve qué programa abre y qué podrás hacer con él. Un plugin puede hacer en tu ordenador lo mismo que tú: enciéndelo solo si te fías de quien lo hace.
- **Si su carpeta cambia**, Steerbar te pide que lo des por bueno otra vez. Mira lo que hay dentro de cada archivo, no solo su fecha, y lo comprueba cada vez que lo abre.
- **Un plugin no aprueba permisos ni manda mensajes** a Claude ni a ChatGPT. Si trae un agente, tú le escribes y le contestas a él desde la tarjeta, si él lo admite. Si escucha a los demás, se dice claramente antes de encenderlo.
- **Las apariencias** se eligen en **Ajustes › Aspecto**. Solo cambian colores, letra, tamaños y fondos: no ejecutan nada.

Hay cuatro hechos por Steerbar. **Añadir** los descarga de GitHub, y Steerbar solo los acepta si son exactamente los que salieron con su versión. También están en [Steerbar-plugins.zip](https://github.com/steerbar/steerbar/releases/latest/download/Steerbar-plugins.zip), por si prefieres copiarlos tú.

| Plugin | Qué hace |
| --- | --- |
| **Hermes** | Enseña en directo las conversaciones de Hermes de este ordenador, en todos sus perfiles. Solo mira |
| **Pi** | Lo mismo con las de Pi. Solo mira |
| **Apariencias de Mati** | Papel cálido para Claude, grafito para ChatGPT y negro con espectro para Hermes |
| **HyperGlass Live** | Convierte la tarjeta en cristal: refracta en directo lo que tengas detrás. Es el cristal de [RustyFiles](https://github.com/gelenmedya/rustyfiles) |

Para poner el cristal, enciende **HyperGlass Live** y elige **Humo** o **Hielo** en **Ajustes › Aspecto**. Humo es oscuro, y se oscurece más si detrás hay algo claro; Hielo es claro. Los permisos y las preguntas salen siempre sobre su color, para que se lean bien. El plugin mira tu pantalla para refractarla, pero no guarda ni envía nada, y deja de mirar al esconder la tarjeta, al cambiar de apariencia o al apagarlo. En tus capturas sale cuando sale la tarjeta. Para eso hace falta Windows 11 24H2 o uno más nuevo: en los anteriores, con **General › Salir en mis capturas de pantalla** encendido no hay cristal, porque se reflejaría a sí mismo.

¿Quieres hacer uno? La [guía](https://steer.bar/hacer-un-plugin.md) empieza con un agente entero en 40 líneas, y la de [apariencias](https://steer.bar/apariencias.md), con dos archivos.
