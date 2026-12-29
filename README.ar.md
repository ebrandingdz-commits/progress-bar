<div dir="rtl">

# progress-bar

[English](README.md) | **العربية** | [Français](README.fr.md)

شريط تقدّم حيّ لـ Claude Code. يبقى ظاهرًا أسفل الطرفية أثناء العمل، ويمتلئ كلما انتهت خطوة، وفوقه أرنب صغير يقفز.

![شريط تقدّم برتقالي وفوقه أرنب بنفسجي يقفز](assets/preview.gif)

## التثبيت

تحتاج إلى Node.js 18 أو أحدث، وGit، وClaude Code 2.1.233 أو أحدث.

</div>

```
npx github:ebrandingdz-commits/progress-bar install
```

<div dir="rtl">

أغلق Claude Code ثم افتحه من جديد. إذا كان لديك شريط حالة (status line) من قبل، يتوقف المثبّت ولا يغيّر شيئًا. لاستبداله:

</div>

```
npx github:ebrandingdz-commits/progress-bar install --replace
```

<div dir="rtl">

يمكنك أيضًا إضافته كمهارة (skill)، ثم اطلب من Claude أن يثبّت الشريط:

</div>

```
npx skills add ebrandingdz-commits/progress-bar
```

<div dir="rtl">

## الإزالة

</div>

```
npx github:ebrandingdz-commits/progress-bar uninstall
```

<div dir="rtl">

يعود شريط الحالة الذي كان لديك من قبل.

## ماذا يغيّر في حاسوبك

- الملف `~/.claude/settings.json`: شريط الحالة، واثنان من الـ hooks، والمتغيّر `CLAUDE_CODE_ENABLE_TODO_TOOLS`. تُحفظ نسخة احتياطية بجانبه.
- الملف `~/.claude/CLAUDE.md`: فقرة قصيرة تطلب من Claude أن يكتب قائمة الخطوات أولًا.
- المجلد `~/.claude/progress-bar/`: البرنامج وسجلّه، وفيه عناوين الخطوات.

النسبة هي عدد الخطوات المنتهية على مجموع الخطوات، وليست تقديرًا للوقت. الدقائق بجانب الخطوة هي الوقت الذي مضى عليها. لا يرسل شيئًا عبر الشبكة. رسم الشريط لا يستهلك توكنز، أما قائمة الخطوات فتستهلك القليل.

## الرخصة

[MIT](LICENSE). مشروع مستقل، ليس من إنتاج Anthropic ولا معتمدًا منها.

</div>

---

<p align="center">
  تصميم وتطوير
  <a href="https://freelance.ebraind.com/portfolio/benfettouma-wail-abderrahmane/"><img alt="DXTR Dev" src="https://img.shields.io/badge/DXTR%20Dev-3B1470?style=for-the-badge"></a>
  <img alt="" src="assets/ebraind-icon.svg" height="28">
  <a href="https://ebraind.com"><img alt="ebraind.com" src="https://img.shields.io/badge/ebraind.com-F69700?style=for-the-badge"></a>
</p>
