# Un agente

Que el tuyo tenga su icono en la barra, con su plan, sus mensajes y sus permisos.

## Contar una conversación

Di cómo está cuando cambie, o cada poco. Repetir lo mismo no cuesta nada: solo sale lo que ha cambiado.

```js
import { open } from './steerbar.mjs'

const app = await open()
app.session('1', { name: 'Arregla el inicio', project: 'mi-juego', status: 'busy' }, 'Voy a mirarlo.')
app.session('1', { status: 'idle' }, 'Ya está: faltaba una coma.')
app.bye('1')                 // se ha cerrado
```

```python
from steerbar import Steerbar

app = Steerbar()
app.session('1', {'name': 'Arregla el inicio', 'project': 'mi-juego', 'status': 'busy'}, 'Voy a mirarlo.')
app.session('1', {'status': 'idle'}, 'Ya está: faltaba una coma.')
app.run()                    # se queda escuchando
```

```rust
use serde_json::json;
use steerbar_kit::Steerbar;

let (mut app, news) = Steerbar::open();
app.session("1", json!({ "name": "Arregla el inicio", "status": "busy" }), "Voy a mirarlo.");
```

Lo primero es el nombre que tú le das a la conversación. Lo último es **lo que ha escrito tu agente, entero**: si crece, en la tarjeta crece; si es otro texto, se añade debajo. Admite Markdown.

**Todo es opcional, y lo que no digas se deduce.** Con decir que trabaja, lo que escribe y que ha terminado, la tarjeta ya enseña el tiempo, el ritmo, la respuesta final y el aviso de que ha acabado.

| Campo | Qué es |
| --- | --- |
| `name` | El título |
| `project`, `cwd` | En qué trabaja y en qué carpeta |
| `model` | El modelo |
| `status` | `idle`, quieta; `busy`, trabajando; `waiting`, te espera |
| `tasks` | El plan: `[{ id, subject, active, status }]`. `status` es `pending`, `in_progress` o `completed`. `active` es cómo se dice mientras lo hace («Leyendo el mapa») |
| `tools` | Lo que va haciendo: `[{ id, name, input, status }]`. `status` es `running`, `ok`, `error`, `denied` o `stopped`. La hora se apunta sola |
| `agents` | Sus ayudantes: `[{ id, name, type, status }]`. `status` es `running`, `completed`, `failed` o `stopped` |
| `context` | Lo llena que está su memoria: `{ percent, tokens, window }` |
| `pace` | Los tokens que lleva escritos: `{ tokens }` |
| `asking` | Lo que ha preguntado en su propia ventana, para leerlo aquí: `[{ question, options: [{ label }] }]` |
| `turn` | Solo si sabes cuándo empezó y acabó el encargo: `{ id, at, end, reason }`, con las horas en milisegundos. `reason` es `answer`, `aborted`, `error` o `refusal` |
| `final` | Solo si la respuesta final no es lo último que ha escrito: `{ text, at }` |

La tarjeta sabe contar estas herramientas en pocas palabras. Las demás salen con su nombre.

| Herramienta | `input` | Se lee |
| --- | --- | --- |
| `Bash`, `PowerShell` | `command`, `description` | La descripción o, si no hay, el comando |
| `Read`, `Write`, `Edit` | `file_path` | Leer mapa.png |
| `Grep`, `Glob` | `pattern` | Buscar setIcon |
| `WebSearch`, `WebFetch` | `query`, `url` | Buscar en internet: … |
| `Agent` | `description` | Subagente: … |
| `Paso` | `description` | Lo que tú digas, tal cual |

## Recibir mensajes

Con `"can": ["write"]` se le puede escribir, y con `"new"`, empezar conversaciones.

```js
app.on('message', async ({ session, text }) => {
  app.session(session, { status: 'busy' })
  const answer = await miAgente(text)
  app.session(session, { status: 'idle' }, answer)
})

app.on('new', ({ text }) => {
  const session = empezar(text)
  return session             // así la tarjeta sabe cuál es
})
```

El mensaje se da por entregado cuando tu función termina o al segundo y medio. Si antes falla, la tarjeta dice que no ha llegado y por qué: `throw new Error('Ahora mismo no hay conexión')`.

## Pedir permiso y preguntar

Con `"can": ["ask"]`. Tu programa espera a que la persona conteste.

```js
const answer = await app.ask('1', { tool: 'Bash', input: { command: 'npm test', description: 'Pasar las pruebas' } })
if (['once', 'session', 'always'].includes(answer?.action)) await ejecutar('npm test')
```

La respuesta trae `action`: `once`, `session` o `always` si te deja; `deny` si no, a veces con `text`; y `app` si prefiere contestar en tu agente. Si llega `null`, no se le ha podido enseñar o ya no hacía falta: **no lo hagas**.

El comando o el archivo se enseñan **enteros**, porque nadie debe aprobar algo sin verlo. Para enseñar un cambio, usa `Edit` con `file_path`, `old_string` y `new_string`, o `Write` con `file_path` y `content`.

También puedes hacer una pregunta o proponer un plan:

```js
await app.ask('1', { kind: 'question', input: { questions: [{ question: '¿Qué hago con el mapa?', options: [{ label: 'Rehacerlo' }, { label: 'Dejarlo' }] }] } })
// → { action: 'answer', answers: { '¿Qué hago con el mapa?': 'Rehacerlo' } }

await app.ask('1', { kind: 'plan', input: { plan: '## El plan\n1. Leer el mapa\n2. Mover el icono' } })
```

Si se resuelve en otra parte, dilo con `app.closed(id)`. El `id` es lo tercero que le pasas a `ask`. Si lo pones tú, no repitas uno que ya hayas usado.

## Capturas y uso de la cuenta

```js
app.image('1', fs.readFileSync('captura.png'), { tool: 'Captura' })
app.usage([{ kind: 'five_hour', percentUsed: 40, resetsAt: '2027-01-01T10:00:00Z' }])
```

Las capturas pueden ser png, jpg, gif o webp. `kind` puede ser `five_hour` o `seven_day`.
