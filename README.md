# progress-bar

**English** | [العربية](README.ar.md) | [Français](README.fr.md)

A live progress bar for [Claude Code](https://code.claude.com/docs/en/overview). It stays at the bottom of the terminal while Claude works, fills up as each step is finished, and has a small rabbit that hops along it.

![An orange progress bar with a purple rabbit hopping on it](assets/preview.gif)

## Install

You need Node.js 18 or later, Git, and Claude Code 2.1.233 or later.

```
npx github:ebrandingdz-commits/progress-bar install
```

Close Claude Code and open it again. If you already have a status line, the installer stops and changes nothing. To swap it:

```
npx github:ebrandingdz-commits/progress-bar install --replace
```

You can also add it as a skill, then ask Claude to install the bar for you:

```
npx skills add ebrandingdz-commits/progress-bar
```

## Remove

```
npx github:ebrandingdz-commits/progress-bar uninstall
```

This brings back the status line you had before.

## How it works

- Claude Code can keep a list of the steps it is working on. The installer turns that list on.
- Two hooks note when a step is created, started or finished.
- The status line reads those notes and draws the bar, once a second.

The percentage is finished steps divided by all steps. It is not a time estimate. The minutes shown beside a step are the time already spent on it.

## What it changes on your computer

- `~/.claude/settings.json`: the status line, two hooks and `CLAUDE_CODE_ENABLE_TODO_TOOLS`. A dated backup is saved next to it.
- `~/.claude/CLAUDE.md`: a short section that asks Claude to list its steps first.
- `~/.claude/progress-bar/`: the script and its notes, which hold the titles of the steps.

It sends nothing over the network and has no dependencies. Drawing the bar uses no tokens. Keeping the list of steps uses a few.

## License

[MIT](LICENSE). This is an independent project, not made or endorsed by Anthropic.

---

<p align="center">
  Designed and developed by
  <a href="https://freelance.ebraind.com/portfolio/benfettouma-wail-abderrahmane/"><img alt="DXTR Dev" src="https://img.shields.io/badge/DXTR%20Dev-3B1470?style=for-the-badge"></a>
  <img alt="" src="assets/ebraind-icon.svg" height="28">
  <a href="https://ebraind.com"><img alt="ebraind.com" src="https://img.shields.io/badge/ebraind.com-F69700?style=for-the-badge"></a>
</p>
