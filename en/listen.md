# Something that listens

Find out what the others are doing: write it down, send a notification or turn on a light.

With `"listens": true`, your program is told what the other agents are doing.

```js
app.on('change', (session, changed) => {
  if (changed.status === 'waiting') notify(session.name + ' is waiting for you')
})
app.on('request', request => console.log('Asking permission for', request.tool))
```

| Event | What you get |
| --- | --- |
| `change` | The whole conversation, and just what has changed |
| `gone` | A conversation that’s no longer there |
| `request` | A permission request or a question that’s waiting for an answer |
| `closed` | The same one, already settled, and where: `steerbar` (on the card) or `app` |

A conversation brings the same things an agent reports, plus `id`, `app` (whose it is), `online` and `text`. `app.sessions` and `app.requests` always hold the current state.

**Listening isn’t giving orders:** from here you can’t answer a permission request or write to an agent that isn’t yours.
