# A backdrop

Paint whatever you like behind the card: glass, a video or a scene.

With `"backdrop": true`, your program paints whatever you like behind the card: glass, a video, a 3D scene. Steerbar has no graphics engine inside. It tells you where the card is, you put your window there, and the card turns see-through to show it. It only works on Windows.

The plugin also brings [a theme](https://steer.bar/en/make-a-theme.md), in `skins`: the one the card wears when the backdrop isn’t there. Its `veil` says how see-through the card gets.

The best template is [`ejemplos/aurora`](https://github.com/steerbar/steerbar/tree/main/plugins/ejemplos/aurora): a complete backdrop in Python, using only what comes with Windows. Copy its folder, put `kit/steerbar.py` inside it and change `draw`.

## Find out where the card is

While the person has your theme on and your plugin is turned on, you get the `backdrop` event:

```python
@app.on('backdrop')
def backdrop(frame):
    if not frame['pieces']:
        remove()             # the card is hidden, or has another theme on
        return False
    return place(frame['hwnd'], frame['pieces'])
```

| Field | What it is |
| --- | --- |
| `hwnd`, `pid` | Steerbar’s window, and its process. Yours goes right behind it |
| `skin` | The `id` of the theme it has on |
| `captured` | `true` if the card shows up in screenshots right now. Your window has to do the same |
| `pieces` | The parts of the card you can see right now, front to back and 12 at most: `[{ part, x, y, width, height, radius, opacity }]` |

`part` is `card`, the card itself; `rail`, the bar with the agents; `panel`, the panel beside the card; `bar`, the bar at the bottom; or `tab`, a tab. Measurements are in screen pixels, from the corner of Steerbar’s window. `radius` is how round the corners are, and `opacity`, from 0 to 1, is how visible the part is while it appears or goes away.

When it’s still, the card talks to you twice a second; while something is moving, on every frame. If yours moves, paint it at your own pace and only use the event to know where.

In JavaScript it has the same name. In Rust it arrives in `News::Heard`, and you answer with `app.backdrop(true, captured)`.

## Say when it can be seen

**Return `true` only once yours can be seen.** The card stays see-through for as long as you say so. If you say no, if your program fails or if it goes two seconds without answering, the card goes back to its own color and can still be read. After five seconds without an answer, Steerbar closes it and opens it again.

## Stay out of the way

Your window is on the screen of someone who’s working or playing:

- **No focus, no clicks.** Give it `WS_EX_NOACTIVATE`, `WS_EX_TRANSPARENT` and `WS_EX_LAYERED`, and move it with `SWP_NOACTIVATE`. With `WS_EX_TOOLWINDOW` it stays off the taskbar.
- **Right behind the card.** Use `WS_EX_TOPMOST`, and pass the `hwnd` you get as the second argument of `SetWindowPos`.
- **In screenshots, do what the card does.** While `captured` is `false`, your window can’t appear in any: take it out with `SetWindowDisplayAffinity` and `WDA_EXCLUDEFROMCAPTURE` **before you answer**, because an agent may be about to look at the screen. When it’s `true`, put it back with `WDA_NONE`.
- **Don’t look at yourself.** If you look at the screen, keep your window and the card out of your picture. From Windows 11 24H2 on, `SetWindowExclusionList` does that, and they still show up in every other screenshot.
- **In real pixels.** Your program has to be `PER_MONITOR_AWARE_V2`, or Windows will change its measurements.
- **Stuck to it.** Dragging the card moves its window, and the measurements don’t change: check where it is with `ClientToScreen`, or have `SetWinEventHook` tell you.
- **Never left behind.** Remove everything if `pieces` arrives empty, if the input closes or if three seconds go by with no news. The JavaScript and Python kits already tell you about that last one, with an empty `backdrop`.
- **Idle when it can’t be seen.** While the card is hidden, don’t paint or look at the screen.
