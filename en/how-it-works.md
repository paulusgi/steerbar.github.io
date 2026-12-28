# How it works

Where everything you see comes from, what’s stored and who can approve.

- **Everything stays on your computer.** It doesn’t use any AI API. The only tokens spent are the ones for the messages you send.
- **Claude Code:** a plugin inside it sends what happens in each session to Steerbar, through `127.0.0.1`.
- **Regular chats** in ChatGPT and Claude don’t store anything on the computer. Steerbar reads their window the way a screen reader would, and writes in their text box and presses send the same way. It doesn’t bring the window to the front or take your focus. Claude projects and cloud sessions work the same.
- **Codex:** it reads the files where Codex keeps each conversation, in `.codex`. Your messages go into its queue, the same one its terminal program uses. If a new version changes that queue, Steerbar writes nothing and tells you.
- **Plugins** are separate programs, tied to Steerbar: if it closes, they close. They talk to it through standard input and output, with no ports or keys.
- **Only the Steerbar window approves permission requests.** Its key lives in memory. The one for the Claude plugin, which is on disk, can’t do that. Nor can it change a request you’re already looking at.
- It doesn’t take pictures of the screen or change anything in the apps. While an agent is looking at your screen or moving the mouse, Steerbar isn’t in its screenshot and its clicks go right through.
- Dictation turns speech into text on your computer, without the internet. It takes up almost 1 GB of memory while you use it and frees it after three minutes.
- In `.steerbar`, in your user folder, it keeps the window’s position, your settings, the plugins and `registro.txt`, a technical log with no messages, commands or titles.
- If a window shows something Steerbar doesn’t understand, it writes down in `.steerbar`, in a file that starts with `ventana-`, which boxes and buttons the window has and how long the texts are, never what they say. It helps fix things if the app changes. With a file called `mirar.txt` in that folder, it always does this.
- **New versions.** Steerbar checks GitHub every six hours, without sending anything of yours. If there’s one, it downloads it, checks that it’s signed by the developer and switches to it on its own when nothing is waiting for you. The previous one is kept in the `version-anterior` folder, next to the program, in case you want to go back. To stop looking for them, uncheck **Check for updates** in **Options**.
