# progress-bar

[English](README.md) | [العربية](README.ar.md) | **Français**

Une barre de progression en direct pour Claude Code. Elle reste en bas du terminal pendant le travail, se remplit à chaque étape terminée, et un petit lapin saute dessus.

![Une barre orange avec un lapin violet qui saute dessus](assets/preview.gif)

## Installation

Il faut Node.js 18 ou plus, Git, et Claude Code 2.1.233 ou plus.

```
npx github:ebrandingdz-commits/progress-bar install
```

Fermez Claude Code puis rouvrez-le. Si vous avez déjà une barre d'état (status line), l'installateur s'arrête sans rien changer. Pour la remplacer :

```
npx github:ebrandingdz-commits/progress-bar install --replace
```

Vous pouvez aussi l'ajouter comme skill, puis demander à Claude d'installer la barre :

```
npx skills add ebrandingdz-commits/progress-bar
```

## Désinstallation

```
npx github:ebrandingdz-commits/progress-bar uninstall
```

Votre ancienne barre d'état revient.

## Ce qui change sur votre ordinateur

- `~/.claude/settings.json` : la barre d'état, deux hooks et `CLAUDE_CODE_ENABLE_TODO_TOOLS`. Une sauvegarde datée est créée à côté.
- `~/.claude/CLAUDE.md` : une courte section qui demande à Claude de lister ses étapes d'abord.
- `~/.claude/progress-bar/` : le script et son journal, qui contient les titres des étapes.

Le pourcentage est le nombre d'étapes terminées sur le total, pas une estimation de durée. Les minutes affichées à côté d'une étape sont le temps déjà passé dessus. Rien n'est envoyé sur le réseau. Dessiner la barre ne consomme aucun token ; tenir la liste des étapes en consomme un peu.

## Licence

[MIT](LICENSE). Projet indépendant, ni créé ni approuvé par Anthropic.

---

<p align="center">
  Conçu et développé par
  <a href="https://freelance.ebraind.com/portfolio/benfettouma-wail-abderrahmane/"><img alt="DXTR Dev" src="https://img.shields.io/badge/DXTR%20Dev-3B1470?style=for-the-badge"></a>
  <img alt="" src="assets/ebraind-icon.svg" height="28">
  <a href="https://ebraind.com"><img alt="ebraind.com" src="https://img.shields.io/badge/ebraind.com-F69700?style=for-the-badge"></a>
</p>
