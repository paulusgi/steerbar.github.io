# Algo que escucha

Entérate de lo que hacen los demás: apúntalo, avisa en otro sitio o enciende una luz.

Con `"listens": true`, a tu programa le llega lo que hacen los demás agentes.

```js
app.on('change', (session, changed) => {
  if (changed.status === 'waiting') avisar(session.name + ' te espera')
})
app.on('request', request => console.log('Pide permiso para', request.tool))
```

| Aviso | Qué te llega |
| --- | --- |
| `change` | La conversación entera y solo lo que ha cambiado |
| `gone` | Una conversación que ya no está |
| `request` | Un permiso o una pregunta que espera respuesta |
| `closed` | El mismo, ya resuelto, y dónde: `steerbar` (en la tarjeta) o `app` |

Una conversación trae lo mismo que cuenta un agente, y además `id`, `app` (de quién es), `online` y `text`. En `app.sessions` y `app.requests` tienes siempre cómo está todo.

**Escuchar no es mandar:** desde aquí no se puede contestar a un permiso ni escribir a un agente que no es el tuyo.
