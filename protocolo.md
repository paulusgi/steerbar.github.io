# Sin las piezas

Qué se dicen Steerbar y tu programa, para hacerlo en cualquier lenguaje.

Steerbar abre el programa en la carpeta del plugin, sin ventana y con menos prioridad que lo que tengas en pantalla. Se hablan por la entrada y la salida normales, con **una línea de JSON por cada cosa**. Cada línea acaba en `\n` y en nada más: dentro de un texto puede haber otros saltos, como U+2028. Así se puede hacer un plugin en cualquier lenguaje.

Lo que dice tu programa:

| Línea | Qué significa |
| --- | --- |
| `{"type":"session","id":"1","set":{…},"said":"…"}` | Cómo está una conversación. En `set`, solo lo que ha cambiado |
| `{"type":"bye","id":"1"}` | Se ha cerrado |
| `{"type":"ask","session":"1","id":"p1","request":{…}}` | Pide permiso o pregunta. No repitas un `id` que ya hayas usado, ni aunque tu programa se vuelva a abrir |
| `{"type":"closed","id":"p1","by":"app"}` | Eso ya está resuelto. `by` es `steerbar` si le has hecho caso a lo contestado en la tarjeta |
| `{"type":"result","session":"1","id":"m1","status":"delivered"}` | Cómo ha acabado un mensaje: `queued`, `delivered` o `refused`, con `reason` |
| `{"type":"image","session":"1","id":"i1","mime":"image/png","tool":"…","data":"…"}` | Una captura, en base64 |
| `{"type":"usage","limits":[…]}` | Lo gastado de la cuenta |

Lo que le llega:

| Línea | Qué significa |
| --- | --- |
| `{"type":"hello","api":1,"version":"…","language":"es","data":"…"}` | La primera. `language` es el idioma de la tarjeta y `data`, la carpeta donde puede guardar lo suyo |
| `{"type":"language","language":"en"}` | Han cambiado el idioma de la tarjeta. El programa sigue abierto, y no se le saluda otra vez |
| `{"type":"message","session":"1","id":"m1","text":"…"}` | Le han escrito. Se contesta con `result` |
| `{"type":"new","id":"m2","text":"…"}` | Quieren empezar una conversación. Se contesta con `result` y el `session` que le hayas puesto |
| `{"type":"answer","session":"1","request":"p1","answer":{…}}` | La respuesta a lo que pidió. Se confirma con `closed` |
| `now`, `session`, `text`, `gone`, `request`, `closed` | Lo que hacen los demás, si escucha. `now` trae cómo está todo; el resto, cada novedad |

Con el tiempo pueden llegar líneas nuevas. **Las que no conozcas, sáltatelas.**
