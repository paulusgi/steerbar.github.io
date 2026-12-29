# Un fondo

Pinta lo que quieras detrás de la tarjeta: un cristal, un vídeo o una escena.

Con `"backdrop": true`, tu programa pinta detrás de la tarjeta lo que quieras: un cristal, un vídeo, una escena en 3D. Steerbar no lleva dentro ningún motor gráfico. Te dice dónde está la tarjeta, tú pones ahí tu ventana y ella se transparenta para que se vea. Solo funciona en Windows.

El plugin trae además [una apariencia](https://steer.bar/apariencias.md), en `skins`: la de la tarjeta cuando el fondo no está. En `veil` dice cuánto se transparenta.

La mejor plantilla es [`ejemplos/aurora`](https://github.com/steerbar/steerbar/tree/main/plugins/ejemplos/aurora): un fondo entero en Python, con lo que ya trae Windows. Copia su carpeta, mete dentro `kit/steerbar.py` y cambia `draw`.

## Saber dónde está la tarjeta

Mientras la persona lleve puesta tu apariencia y tu plugin esté encendido, te llega el aviso `backdrop`:

```python
@app.on('backdrop')
def backdrop(frame):
    if not frame['pieces']:
        quitar()             # se ha escondido, o lleva otra apariencia
        return False
    return colocar(frame['hwnd'], frame['pieces'])
```

| Campo | Qué es |
| --- | --- |
| `hwnd`, `pid` | La ventana de Steerbar, y su proceso. La tuya va justo detrás |
| `skin` | El `id` de la apariencia que lleva puesta |
| `captured` | `true` si la tarjeta sale ahora mismo en las capturas de pantalla. Tu ventana tiene que hacer lo mismo |
| `pieces` | Las partes de la tarjeta que se ven ahora mismo, de delante a atrás y 12 como mucho: `[{ part, x, y, width, height, radius, opacity }]` |

`part` es `card`, la tarjeta; `rail`, la barra de los agentes; `panel`, la isla; `bar`, la barra de abajo, o `tab`, una pestaña. Las medidas van en píxeles de la pantalla, desde la esquina de la ventana de Steerbar. `radius` es lo redondas que son las esquinas, y `opacity`, de 0 a 1, cuánto se ve mientras sale o se va.

Quieta, la tarjeta te habla dos veces por segundo; mientras algo se mueve, en cada fotograma. Si lo tuyo tiene movimiento, píntalo a tu ritmo y usa el aviso solo para saber dónde.

En JavaScript se llama igual. En Rust llega en `News::Heard`, y se contesta con `app.backdrop(true, captured)`.

## Decir que ya se ve

**Devuelve `true` solo cuando lo tuyo ya se vea.** La tarjeta se transparenta mientras lo digas. Si dices que no, si tu programa falla o si pasa dos segundos sin contestar, vuelve sola a su color y se sigue leyendo. A los cinco segundos sin contestar, Steerbar lo cierra y lo abre otra vez.

## Que no moleste

Tu ventana está en la pantalla de alguien que trabaja o que juega:

- **Ni el foco ni los clics.** Ponle `WS_EX_NOACTIVATE`, `WS_EX_TRANSPARENT` y `WS_EX_LAYERED`, y muévela con `SWP_NOACTIVATE`. Con `WS_EX_TOOLWINDOW` no sale en la barra de tareas.
- **Justo detrás de la tarjeta.** Con `WS_EX_TOPMOST` y el `hwnd` que te llega como segundo dato de `SetWindowPos`.
- **En las capturas, lo mismo que la tarjeta.** Con `captured` en `false`, tu ventana no puede salir en ninguna: quítala con `SetWindowDisplayAffinity` y `WDA_EXCLUDEFROMCAPTURE` **antes de contestar**, porque puede que un agente vaya a mirar la pantalla. Con `true`, vuelve a ponerla con `WDA_NONE`.
- **Sin verte a ti mismo.** Si miras la pantalla, deja fuera de tu imagen tu ventana y la tarjeta. Desde Windows 11 24H2 se puede con `SetWindowExclusionList`, y siguen saliendo en las demás capturas.
- **En píxeles de verdad.** Tu programa tiene que ser `PER_MONITOR_AWARE_V2`, o Windows le cambiará las medidas.
- **Pegada a ella.** Al arrastrar la tarjeta se mueve su ventana, y las medidas no cambian: mira dónde está con `ClientToScreen`, o que te avise `SetWinEventHook`.
- **Sin quedarte solo.** Quítalo todo si te llega `pieces` vacío, si se cierra la entrada o si pasan tres segundos sin noticias. De lo último ya avisan las piezas de JavaScript y de Python, con un `backdrop` vacío.
- **Sin gastar cuando no se ve.** Con la tarjeta escondida, ni pintes ni mires la pantalla.
