# Antes de compartirlo

Lo que hay que mirar para que no moleste a nadie.

## Para que se porte bien

- **Guarda lo tuyo en `app.data`**, nunca en la carpeta del plugin. Si esa carpeta cambia, Steerbar pide a la persona que lo dé por bueno otra vez.
- **Termina cuando se cierre la entrada.** Las piezas ya lo hacen. A los tres segundos, Steerbar lo cierra.
- **No gastes si no pasa nada.** Mira los archivos que cambian, no todos cada segundo.
- **No escribas en la salida normal**: es por donde habláis. `console.log` y `print` ya van a tu registro.
- Hay topes para que un plugin no pueda estropear la tarjeta: 64 conversaciones, 120 líneas por segundo y 8 MB por línea.

## Cuando algo no va

- **El panel de plugins** dice qué le pasa: qué falla en su ficha o con qué error se ha cerrado.
- **`~/.steerbar/plugins-datos/<id>/registro.txt`** guarda lo que imprime tu programa y sus errores.
- Si se cierra solo, Steerbar lo vuelve a abrir al cabo de 1, 5, 15 y 30 segundos. Después lo deja, y se puede abrir a mano.

## Seguridad

- Un plugin nuevo sale **apagado**. Antes de encenderlo se ve qué programa abre y qué podrá hacer.
- El programa de un plugin puede hacer en el ordenador lo mismo que quien lo enciende. **Steerbar no lo encierra**: por eso hay que fiarse de quien lo ha hecho.
- Lo que cuenta un plugin se comprueba, y nunca se pinta como código. No puede hacerse pasar por otro agente, ni aprobar permisos, ni ver la clave con la que se aprueban.
- Una apariencia son solo valores: no ejecuta nada, y no puede tapar un botón ni esconder un comando.
