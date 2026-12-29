# Plugins and themes

It comes with just the essentials. The rest you add, and anyone can make it.

**Settings › Plugins** shows the ones you have. To add one of Steerbar’s, click **Add plugin** and then **Add** next to its name. For one made by someone else, click **Open plugins folder** in that same place, copy its folder there and it’ll appear in the list. To remove one, click its name and then **Remove this plugin**: its folder and what it saved go to the Recycle Bin.

- **A new one starts turned off.** Before you turn it on, you see which program it runs and what you’ll be able to do with it. A plugin can do anything on your computer that you can: only turn it on if you trust whoever made it.
- **If its folder changes**, Steerbar asks you to approve it again. It looks at what’s inside each file, not just its date, and checks every time it opens the plugin.
- **A plugin can’t approve permission requests or send messages** to Claude or ChatGPT. If it brings an agent, you can write to that agent and answer it from the card, if it allows that. If it listens to the others, that’s made clear before you turn it on.
- **Themes** are chosen under **Settings › Look**. They only change colors, fonts, sizes and backgrounds: they don’t run anything.

Steerbar makes four. **Add** downloads them from GitHub, and Steerbar only accepts them if they’re exactly the ones it was released with. They’re also in [Steerbar-plugins.zip](https://github.com/steerbar/steerbar/releases/latest/download/Steerbar-plugins.zip), in case you’d rather copy them yourself.

| Plugin | What it does |
| --- | --- |
| **Hermes** | Shows the Hermes conversations on this computer in real time, across all its profiles. View only |
| **Pi** | The same for Pi. View only |
| **Mati’s themes** | Warm paper for Claude, graphite for ChatGPT and black with a spectrum for Hermes |
| **HyperGlass Live** | Turns the card into glass: it refracts whatever is behind it in real time. It’s the glass from [RustyFiles](https://github.com/gelenmedya/rustyfiles) |

To get the glass, turn on **HyperGlass Live** and choose **Smoke** or **Ice** under **Settings › Look**. Smoke is dark, and gets darker if there’s something light behind it; Ice is light. Permission requests and questions always show on their own color, so they’re easy to read. The plugin looks at your screen to refract it, but it doesn’t save or send anything, and it stops looking when you hide the card, change themes or turn it off. It shows up in your screenshots whenever the card does. That takes Windows 11 24H2 or later: on anything older, there’s no glass while **General › Include Steerbar in my screenshots** is on, because it would reflect itself.

Want to make one? The [guide](https://steer.bar/en/make-a-plugin.md) starts with a complete agent in 40 lines, and the one for [themes](https://steer.bar/en/make-a-theme.md), with two files.
