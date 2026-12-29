'use strict'
/* Steerbar · la tarjeta como protagonista de la landing
   Es la de la app con datos inventados. La página le dice qué estado enseñar, con el mismo nombre que
   en Figma («Permiso · Comando corto»), y ella cuenta cuánto ocupa, qué cara pone y qué se le contesta. */
{
  const { STATES, open, set, ask, say, finish, tool, later } = DEMO
  const t = (es, en) => locale === 'en' ? en : es      // muestra-en.js ya la ha puesto en inglés
  const listeners = new Set(), tell = (kind, data) => { for (const fn of listeners) fn(kind, data) }

  /* ---------- Los estados ---------- */

  const byName = new Map()
  for (const rows of Object.values(STATES)) for (const [, row, cases] of rows) for (const [label, act] of Object.entries(cases)) if (typeof act === 'function') byName.set(`${row} · ${label}`, act)
  // En estos la tarjeta va recogida: solo se ve la cara, o la cara y un botón
  const small = name => /^(La cara|Los dibujos) ·/.test(name) || name === 'Ocultar y barra · Ocultar'

  /* Cada día es un solo encargo, y los estados de la muestra son de conversaciones distintas. Estos siguen
     el hilo de una escena a la siguiente. El primer día, «Haz el salto más alto» */
  const POINTS = t(['Leer cómo salta ahora', 'Subir la fuerza del salto', 'Pasar las pruebas', 'Contar el cambio'], ['Read how it jumps now', 'Raise the jump force', 'Run the tests', 'Explain the change'])
  const plan = (done, points = POINTS) => points.map((subject, i) => ({ id: String(i), subject, status: i < done ? 'completed' : i === done ? 'in_progress' : 'pending' }))
  const PLAYER = t('D:\\juego\\jugador.js', 'D:\\game\\player.js'), TEST = { command: 'npm test', description: t('Pasa las pruebas', 'Run the tests') }
  let steps = 0
  const step = (name, input) => ({ ...tool('dia' + ++steps, name, input, 'running'), at: Date.now() })
  const facts = (done, more) => ({ tasks: plan(done), tools: [], agents: [], images: [], context: { percent: 12 + done * 6 }, limitsAt: Date.now(), turn: { id: 'a', at: Date.now() - 20e3 - done * 64e3, end: 0, reason: '' }, ...more })
  const errand = (done, more) => open({ juego: facts(done, more) })
  const other = (more = {}) => ({ tasks: [], agents: [], images: [], ...more })
  const SCENES = {
    'Escena · Se lo pides': () => {
      const text = t('Haz el salto más alto', 'Make the jump higher')
      errand(0, { tasks: [], context: { percent: 8 }, tools: [step('Read', { file_path: PLAYER })] })
      opened = out = true      // para escribir salen las barras; enviado, se recogen
      refresh()
      Array.from(text).forEach((_, i) => later(() => { input.value = text.slice(0, i + 1); input.dispatchEvent(new Event('input')) }, 420 + i * 42))
      later(() => $('chat').requestSubmit(), 900 + text.length * 42)
      later(() => { opened = out = false; refresh() }, 1500 + text.length * 42)
    },
    'Escena · Sale el plan': () => { errand(0); later(() => set('juego', { tools: [step('Read', { file_path: PLAYER })] }), 700) },
    'Escena · Encargo a medias': () => { errand(1); later(() => set('juego', { tools: [step('Edit', { file_path: PLAYER })] }), 300) },
    'Escena · Acaba un punto': () => { errand(1, { tools: [step('Edit', { file_path: PLAYER })] }); later(() => set('juego', { tasks: plan(2), tools: [step('Read', { file_path: PLAYER })] }), 800) },
    'Escena · Te lo cuenta': () => { errand(2, { tools: [step('Read', { file_path: PLAYER })] }); later(() => say('juego', t('Ya salta más. Antes de seguir, miro que no atraviese el techo.', 'It jumps higher now. Before moving on, I’m checking it doesn’t go through the ceiling.')), 500) },
    'Escena · Le hablas': () => { errand(2, { tools: [step('Read', { file_path: PLAYER })] }); receive({ type: 'voice', state: 'ready', size: 522e6 }); later(() => speak(true), 500) },
    'Escena · Pide pasar las pruebas': () => { errand(2, { tools: [step('Read', { file_path: PLAYER })] }); later(() => ask('juego', 'permission', 'Bash', TEST, [{ toolName: 'Bash', ruleContent: 'npm test' }]), 250) },
    'Escena · Cinco conversaciones': () => {
      open({ juego: facts(2, { tools: [step('Bash', TEST)] }), tienda: {}, notas: {}, codex: other({ tasks: plan(1) }), 'ventana-1': {} })
      later(() => ask('codex', 'permission', 'Bash', { command: 'npm run build', description: t('Compila el proyecto', 'Build the project') }, []), 1600)
    },
    'Escena · ChatGPT a medias': () => { open({ codex: facts(1) }); go(appOfId('codex'), keyOf(sessions.get('codex'))); later(() => set('codex', { tools: [step('Edit', { file_path: PLAYER })] }), 300) },
    'Escena · Encargo hecho': () => {
      errand(4, { tools: [step('Bash', TEST)] })
      later(() => finish('juego', 'answer', t('El salto ya sube **un 20 % más** y las pruebas pasan.\n\nHe tocado un archivo:\n\n- `jugador.js`: la fuerza del salto pasa de 9 a 10,8.', 'The jump now goes **20% higher** and the tests pass.\n\nI changed one file:\n\n- `player.js`: the jump force goes from 9 to 10.8.')), 350)
    },
  }

  /* El segundo, «Hazme un nivel con colinas». Lo que se ve detrás de la tarjeta es lo que está haciendo */
  const HILLS = t(['Dibujar las colinas', 'Plantar la hierba', 'Que el viento la mueva', 'Enseñártelo'], ['Draw the hills', 'Plant the grass', 'Make the wind move it', 'Show it to you'])
  const GRASS = t('D:\\juego\\hierba.js', 'D:\\game\\grass.js')
  const level = (done, more) => open({ juego: facts(done, { name: t('Un nivel con colinas', 'A level with hills'), tasks: plan(done, HILLS), tools: [step('Edit', { file_path: GRASS })], ...more }) })
  Object.assign(SCENES, {
    'Colinas · A medias': () => { level(1) },
    'Colinas · Cuánto te queda': () => {
      level(1)
      openPanel('usage')
      // Los límites están al final del panel: se baja hasta ellos
      later(() => { for (const node of detail.querySelectorAll('*')) if (node.scrollHeight - node.clientHeight > 4 && /auto|scroll/.test(getComputedStyle(node).overflowY)) node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' }) }, 900)
    },
    'Colinas · Otro punto': () => { level(1); later(() => set('juego', { tasks: plan(2, HILLS), tools: [step('Edit', { file_path: t('D:\\juego\\viento.js', 'D:\\game\\wind.js') })] }), 900) },
    'Colinas · Te lo cuenta': () => { level(2); later(() => say('juego', t('La hierba ya se mueve con el viento. Ahora, que las nubes den sombra.', 'The grass now moves in the wind. Next, the clouds need to cast shadows.')), 300) },
    // El truco de siempre: con U+202E, el nombre se lee del revés y un .exe parece un .txt
    'Colinas · Esconde algo': () => { level(2, { tools: [step('Read', { file_path: GRASS })] }); later(() => ask('juego', 'permission', 'Bash', { command: t('start semillas\u202etxt.exe', 'start seeds\u202etxt.exe'), description: t('Abre el archivo de las semillas', 'Open the seeds file') }, []), 250) },
    'Colinas · Casi': () => { level(3, { tools: [step('Read', { file_path: GRASS })] }) },
  })
  for (const [name, act] of Object.entries(SCENES)) byName.set(name, act)

  /* ---------- La apariencia ---------- */

  let wearing = null
  function dressUp() {
    if (skin?.id === 'landing' || wearing) { skin = wearing; for (const node of [stage, detail]) wear(node, app === 1 ? 'chatgpt' : 'claude') }
  }

  /* ---------- Las barras ---------- */

  // Las lleva fuera o recogidas según lo que pida la página. El ratón también las saca, como en la app, y al
  // irse vuelven a como estaban
  let out = false, mouse = false
  const near = hover
  hover = inside => near(inside || out)
  stage.addEventListener('pointerenter', () => { mouse = true })

  /* ---------- Cuánto ocupa ---------- */

  let last = ''
  function box() {
    const closed = stage.classList.contains('closed'), seen = closed ? [$('rail')] : [$('tabs'), core, $('rail')]
    if (!detail.hidden) seen.push(detail)
    if (!closed && stage.classList.contains('open')) seen.push($('lower'))
    if (!opened) mouse = stage.matches(':hover')
    const all = seen.map(e => e.getBoundingClientRect()).filter(r => r.width && r.height)
    if (!all.length) return
    const x = Math.min(...all.map(r => r.left)), y = Math.min(...all.map(r => r.top)), right = Math.max(...all.map(r => r.right)), bottom = Math.max(...all.map(r => r.bottom))
    const part = e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: r.height } }
    const parts = { core: part(core), rail: part($('rail')), tabs: part($('tabs')) }
    const sign = [x, y, right, bottom, closed, opened !== out, parts.rail.x, parts.rail.y, parts.core.x, parts.core.height].map(v => Math.round(Number(v))).join()
    if (sign === last) return
    last = sign
    tell('box', { x, y, width: right - x, height: bottom - y, closed, near: opened && !out && mouse, parts })
  }
  // Al cambiar de estado, las piezas llegan a su sitio con una animación, y nadie avisa cuando acaba: se
  // sigue midiendo un poco más de lo que dura la más larga
  let until = 0
  const follow = () => { box(); if (performance.now() < until) requestAnimationFrame(follow) }
  const stir = () => { const idle = performance.now() >= until; until = performance.now() + 1500; if (idle) follow() }
  const watch = new ResizeObserver(stir)
  for (const e of [core, detail, $('lower'), $('rail'), $('tabs'), document.documentElement]) watch.observe(e)
  new MutationObserver(stir).observe(stage, { attributes: true, attributeFilter: ['class'] })

  const face = $('face')
  let mood = ''
  const feel = () => { if (mood !== (mood = face.dataset.mood ?? '')) tell('mood', mood) }
  new MutationObserver(feel).observe(face, { attributes: true, attributeFilter: ['data-mood'] })

  /* ---------- Lo que hace quien mira ---------- */

  const send = api
  api = (path, body) => {
    if (path === '/ui/answer') tell('answer', body.answer.action ?? (body.answer.answers ? 'answers' : ''))
    return send(path, body)
  }
  // Encima de la tarjeta, la rueda sigue moviendo el día. Solo se la queda lo que aún puede bajar dentro
  addEventListener('wheel', e => {
    for (let node = e.target; node instanceof Element; node = node.parentElement) {
      const room = node.scrollHeight - node.clientHeight
      if (room > 1 && /auto|scroll/.test(getComputedStyle(node).overflowY) && (e.deltaY > 0 ? node.scrollTop < room - 1 : node.scrollTop > 1)) return
    }
    e.preventDefault()
    tell('wheel', e)
  }, { passive: false })
  addEventListener('keydown', e => { if (!/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && ['PageDown', 'PageUp', 'Escape'].includes(e.key)) tell('key', e) })

  window.steerbar = {
    names: [...byName.keys()],
    show(name, bars = false) {
      const act = byName.get(name)
      if (!act) throw new Error(`La tarjeta no tiene el estado «${name}»`)
      opened = out = bars
      act()
      if (!small(name)) kept = true
      dressUp()
      refresh()
      hover(stage.matches(':hover'))      // si venía de dictar, aún las está pidiendo fuera
      stir()
    },
    /** Una apariencia completa, con la misma forma que la que da el núcleo. Sin nada, la de siempre */
    dress(values) { wearing = values && { id: 'landing', plugin: '', print: '', rest: values, apps: {} }; skin = wearing; for (const node of [stage, detail]) wear(node, app === 1 ? 'chatgpt' : 'claude'); refresh() },
    /** Los anchos de la app: de 294 a 400 */
    size(px) { preferences.width = px; stage.style.setProperty('--card', px + 'px'); refresh() },
    sides({ left, up }) { cross(() => { stage.classList.toggle('izquierda', !!left); stage.classList.toggle('arriba', !!up) }); stir() },
    /** Le llega un recorte de la pantalla, como cuando la app lo acaba de copiar */
    crop(detail) { shell = true; cropProvider = app; previewCrop(detail); dressUp(); stir() },
    calm(on) { document.documentElement.classList.toggle('calm', on) },
    /** Quien va con el teclado entra por la primera respuesta. Dice si la hay */
    enter() { const first = document.querySelector('#msg button:not(:disabled)'); if (first) { window.focus(); first.focus() } return !!first },
    listen(fn) { listeners.add(fn); last = ''; box(); fn('mood', mood); return () => listeners.delete(fn) },
  }
  open()
  kept = true
  refresh()
  requestAnimationFrame(stir)
}
