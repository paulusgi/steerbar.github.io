# Antes de compartirlo

Lo que hay que mirar para que no moleste a nadie.

## Para que se porte bien

- **Guarda lo tuyo en `app.data`**, nunca en la carpeta del plugin. Si esa carpeta cambia, Steerbar pide a la persona que lo dé por bueno otra vez.
- **Termina cuando se cierre la entrada.** Las piezas ya lo hacen. A los tres segundos, Steerbar lo cierra.
- **No gastes si no pasa nada.** Mira los archivos que cambian, no todos cada segundo.
- **No escribas en la salida normal**: es por donde habláis. `console.log` y `print` ya van a tu registro.
- Hay topes para que un plugin no pueda estropear la tarjeta: 64 conversaciones, 120 líneas por segundo y 8 MB por línea. Su carpeta puede tener hasta 4000 archivos y 512 MB, su `steerbar.json` puede ocupar 128 KB, y ningún enlace puede llevar fuera de ella.

## En el idioma de la tarjeta

Lo que cuenta tu plugin se lee en la tarjeta, al lado de todo lo demás. `app.language` dice en qué idioma está: el que la persona ha elegido en **Opciones** o, si lo tiene en automático, el de Windows. El nombre y la descripción del plugin se traducen aparte, en `translations`, dentro de `steerbar.json`.

```js
const texts = { es: 'Nada pendiente', en: 'Nothing to do' }
const show = () => app.session('1', { name: texts[app.language] ?? texts.en })

show()
app.on('language', show)     // lo han cambiado: se cuenta otra vez
```

Es un código, como `es`, `en` o `pt-BR`. Hoy la tarjeta está en español y en inglés, pero llegarán más: decide en cuál hablas cuando no tengas el suyo.

**Cambiar de idioma no cierra tu plugin ni lo empieza de nuevo**: sigue con lo que estuviera haciendo. Te llega el aviso `language`, y `app.language` ya dice el nuevo. Lo que habías contado se queda como estaba hasta que lo cuentes otra vez.

En Python se llaman igual. En Rust es `app.language()`, y el cambio llega con las demás noticias, en `News::Heard`. Hasta la 1.0.1, Steerbar dice siempre `es`.

## Cuando algo no va

- **El panel de plugins** dice qué le pasa: qué falla en su ficha o con qué error se ha cerrado.
- **`~/.steerbar/plugins-datos/<id>/registro.txt`** guarda lo que imprime tu programa y sus errores.
- Si se cierra solo, Steerbar lo vuelve a abrir al cabo de 1, 5, 15 y 30 segundos. Después lo deja, y se puede abrir a mano.

## Seguridad

- Un plugin nuevo sale **apagado**. Antes de encenderlo se ve qué programa abre y qué podrá hacer.
- El programa de un plugin puede hacer en el ordenador lo mismo que quien lo enciende. **Steerbar no lo encierra**: por eso hay que fiarse de quien lo ha hecho.
- Lo que cuenta un plugin se comprueba, y nunca se pinta como código. No puede hacerse pasar por otro agente, ni aprobar permisos, ni ver la clave con la que se aprueban.
- Una apariencia son solo valores: no ejecuta nada, y no puede tapar un botón ni esconder un comando.
