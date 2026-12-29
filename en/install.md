# Get it running

An installer and five steps. No accounts, no keys.

1. Download [Steerbar-instalador.exe](https://github.com/steerbar/steerbar/releases/latest/download/Steerbar-instalador.exe) and open it. It installs just for you and doesn’t ask for administrator rights. Windows will warn you that it doesn’t recognize the app, because code signing costs money and Steerbar doesn’t have it yet: click **More info** and then **Run anyway**.
2. The first time you open it, **Getting started** asks what you work with, how the card should look and how you’ll use it. Steerbar reads nothing until you turn an agent on. You can skip these steps, and go back to them whenever you like from **Settings › General**. After that, Steerbar collapses into a floating face. Click it to open it; if you follow more than one agent, hover over it to choose which.
3. Turn on **Claude**. This copies a plugin to `.claude\skills\steerbar`, inside your user folder. Nothing else changes.
4. Start a new conversation in Claude’s **Code** tab. It’ll appear in Steerbar on its own. For conversations that were already open, you’ll see what they’re doing and their plan while you have them in the Claude window. To answer their permission requests here too, quit Claude completely, from its icon next to the clock, and open it again. You only need to do this once: when Steerbar updates, they keep going as if nothing had happened.
5. **In a terminal**, without the app, open `claude` as usual and it’ll appear on its own. If it was already open, you’ll see its name, what it’s doing and its last reply; to message it and answer its permission requests here, type `/reload-plugins` in it: there’s no need to close it. If it still doesn’t connect, close it and open it again with `claude --continue`.
6. Regular **ChatGPT** chats, such as Instant, and regular **Claude** chats appear in their tab when you open their window. Codex conversations running on your computer appear on their own. To see any of them, turn on **ChatGPT**. To answer Codex permission requests here, go to **Settings › Agents › ChatGPT** and turn on **Answer its permission requests**. Next, open **Hooks** in ChatGPT’s settings and approve the Steerbar hook: until then, ChatGPT will ask you itself.

## Uninstall it

In Windows, go to **Settings › Apps › Installed apps**, find **Steerbar** and click **Uninstall**. Before leaving, it disconnects from Claude and ChatGPT. To delete your settings, your plugins and the voices too, check the box that appears when you uninstall.
