# Before you share it

What to check so that it doesn’t bother anyone.

## Good manners

- **Keep your own things in `app.data`**, never in the plugin’s folder. If that folder changes, Steerbar asks the person to approve it again.
- **Finish when the input closes.** The kit files already do. After three seconds, Steerbar closes your program.
- **Don’t keep the computer busy when nothing is happening.** Look at the files that change, not at all of them every second.
- **Don’t write to standard output**: that’s where you talk to each other. `console.log` and `print` already go to your log.
- There are limits so that a plugin can’t ruin the card: 64 conversations, 120 lines per second and 8 MB per line.

## When something doesn’t work

- **The plugins panel** says what’s wrong: what fails in its `steerbar.json`, or the error it closed with.
- **`~/.steerbar/plugins-datos/<id>/registro.txt`** keeps what your program prints and its errors.
- If it closes on its own, Steerbar opens it again after 1, 5, 15 and 30 seconds. After that it stops trying, and it can be reopened by hand.

## Security

- A new plugin starts **off**. Before you turn it on, you see which program it runs and what it’ll be able to do.
- A plugin’s program can do anything on the computer that the person who turns it on can do. **Steerbar doesn’t sandbox it**: that’s why you need to trust whoever made it.
- What a plugin reports is checked, and never treated as code. It can’t pass itself off as another agent, approve permission requests or see the key they’re approved with.
- A theme is only values: it doesn’t run anything, and it can’t cover a button or hide a command.
