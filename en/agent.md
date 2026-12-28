# An agent

Give yours an icon on the bar, with its plan, its messages and its permission requests.

## Report a conversation

Say how it’s going whenever it changes, or every so often. Repeating the same thing costs nothing: only what has changed gets sent.

```js
import { open } from './steerbar.mjs'

const app = await open()
app.session('1', { name: 'Fix the home page', project: 'my-game', status: 'busy' }, 'Let me take a look.')
app.session('1', { status: 'idle' }, 'Done: a comma was missing.')
app.bye('1')                 // it has closed
```

```python
from steerbar import Steerbar

app = Steerbar()
app.session('1', {'name': 'Fix the home page', 'project': 'my-game', 'status': 'busy'}, 'Let me take a look.')
app.session('1', {'status': 'idle'}, 'Done: a comma was missing.')
app.run()                    # keeps listening
```

```rust
use serde_json::json;
use steerbar_kit::Steerbar;

let (mut app, news) = Steerbar::open();
app.session("1", json!({ "name": "Fix the home page", "status": "busy" }), "Let me take a look.");
```

The first argument is the ID you give the conversation. The last one is **everything your agent has written**: if it grows, it grows on the card; if it’s a different text, it’s added below. Markdown works.

**Everything is optional, and what you don’t say is worked out.** Say that it’s working, what it writes and that it has finished, and the card already shows the time, the speed, the final reply and the notice that it’s done.

| Field | What it is |
| --- | --- |
| `name` | The title |
| `project`, `cwd` | What it’s working on, and in which folder |
| `model` | The model |
| `status` | `idle`, not doing anything; `busy`, working; `waiting`, waiting for you |
| `tasks` | The plan: `[{ id, subject, active, status }]`. `status` is `pending`, `in_progress` or `completed`. `active` is how you say it while it’s happening (“Reading the map”) |
| `tools` | What it’s doing: `[{ id, name, input, status }]`. `status` is `running`, `ok`, `error`, `denied` or `stopped`. The time is recorded for you |
| `agents` | Its helpers: `[{ id, name, type, status }]`. `status` is `running`, `completed`, `failed` or `stopped` |
| `context` | How full its memory is: `{ percent, tokens, window }` |
| `pace` | The tokens it has written so far: `{ tokens }` |
| `asking` | What it has asked in its own window, so it can be read here: `[{ question, options: [{ label }] }]` |
| `turn` | Only if you know when the task started and ended: `{ id, at, end, reason }`, with the times in milliseconds. `reason` is `answer`, `aborted`, `error` or `refusal` |
| `final` | Only if the final reply isn’t the last thing it wrote: `{ text, at }` |

The card can describe these tools in a few words. The others appear under their own name.

| Tool | `input` | It reads |
| --- | --- | --- |
| `Bash`, `PowerShell` | `command`, `description` | The description or, if there isn’t one, the command |
| `Read`, `Write`, `Edit` | `file_path` | Read map.png |
| `Grep`, `Glob` | `pattern` | Search for setIcon |
| `WebSearch`, `WebFetch` | `query`, `url` | Search the web for … |
| `Agent` | `description` | Subagent · … |
| `Paso` | `description` | Whatever you say, word for word |

## Receive messages

With `"can": ["write"]` people can write to it, and with `"new"`, start conversations.

```js
app.on('message', async ({ session, text }) => {
  app.session(session, { status: 'busy' })
  const answer = await myAgent(text)
  app.session(session, { status: 'idle' }, answer)
})

app.on('new', ({ text }) => {
  const session = start(text)
  return session             // so the card knows which one it is
})
```

The message counts as delivered when your function finishes, or after a second and a half. If it fails before that, the card says it didn’t arrive and why: `throw new Error('No connection right now')`.

## Ask for permission and ask questions

With `"can": ["ask"]`. Your program waits for the person to answer.

```js
const answer = await app.ask('1', { tool: 'Bash', input: { command: 'npm test', description: 'Run the tests' } })
if (['once', 'session', 'always'].includes(answer?.action)) await run('npm test')
```

The answer comes with an `action`: `once`, `session` or `always` if you’re allowed to; `deny` if you aren’t, sometimes with a `text`; and `app` if they want to answer in your agent instead. If you get `null`, it couldn’t be shown or was no longer needed: **don’t do it**.

The command or the file is shown **in full**, because nobody should approve something without seeing it. To show a change, use `Edit` with `file_path`, `old_string` and `new_string`, or `Write` with `file_path` and `content`.

You can also ask a question or propose a plan:

```js
await app.ask('1', { kind: 'question', input: { questions: [{ question: 'What do I do with the map?', options: [{ label: 'Redo it' }, { label: 'Leave it' }] }] } })
// → { action: 'answer', answers: { 'What do I do with the map?': 'Redo it' } }

await app.ask('1', { kind: 'plan', input: { plan: '## The plan\n1. Read the map\n2. Move the icon' } })
```

If it gets settled somewhere else, say so with `app.closed(id)`. The `id` is the third argument of `ask`. If you set it yourself, don’t reuse one you’ve already used.

## Screenshots and account usage

```js
app.image('1', fs.readFileSync('screenshot.png'), { tool: 'Screenshot' })
app.usage([{ kind: 'five_hour', percentUsed: 40, resetsAt: '2027-01-01T10:00:00Z' }])
```

Screenshots can be png, jpg, gif or webp. `kind` can be `five_hour` or `seven_day`.
