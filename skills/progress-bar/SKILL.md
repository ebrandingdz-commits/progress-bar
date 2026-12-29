---
name: progress-bar
description: Install, update or remove a live progress bar for Claude Code. The bar stays at the bottom of the terminal while Claude works, fills up as each step is finished, and has a small rabbit hopping along it. Use when the user asks for a progress bar, a progress indicator, a status line that shows progress, or a way to see how far the current work has got.
license: MIT
---

# Live progress bar for Claude Code

This skill sets up the open-source status line from https://github.com/ebrandingdz-commits/progress-bar. Answer in the user's language.

## Before you install

Tell the user in a few lines what will change, and wait for their yes:

- `~/.claude/settings.json`: the status line, two hooks and `CLAUDE_CODE_ENABLE_TODO_TOOLS`. A dated backup is saved next to it.
- `~/.claude/CLAUDE.md`: a short section that asks Claude to list its steps first.
- `~/.claude/progress-bar/`: the script and its notes, which hold the titles of the steps.

It needs Node.js 18 or later, Git, and Claude Code 2.1.233 or later. Check with `node --version`, `git --version` and `claude --version`.

## Install or update

```
npx --yes github:ebrandingdz-commits/progress-bar install
```

If it answers `STOPPED: you already have a status line`, nothing was changed. Show the user their current status line and ask whether to replace it. Only on their yes:

```
npx --yes github:ebrandingdz-commits/progress-bar install --replace
```

Then ask the user to close Claude Code and open it again. `claude --continue` brings the same conversation back.

## Remove

```
npx --yes github:ebrandingdz-commits/progress-bar uninstall
```

This brings back the status line they had before.

## What to tell the user

- The percentage is finished steps divided by all steps, not a time estimate. The minutes beside a step are the time already spent on it.
- Drawing the bar uses no tokens. Keeping the list of steps uses a few.
- The bar stays at `waiting for the steps` until Claude creates its first task.

## If the bar does not show

1. Check that Claude Code was closed and opened again after the install.
2. Check that `statusLine` in `~/.claude/settings.json` points to `progress-bar/bar.js`, and that project settings do not set another status line.
3. Run the `statusLine` command by hand with `{"session_id":"test"}` on its input. It should print a bar.

Report what you found. Do not edit the user's other settings to make it work.
