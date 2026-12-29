#!/usr/bin/env node
// progress-bar: a live progress bar for Claude Code, with a small rabbit that hops along it.
// Runs locally, sends nothing over the network, has no dependencies.
// MIT License, Copyright (c) 2026 DXTR Dev / ebraind
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const cc = path.join(os.homedir(), '.claude'), dir = path.join(cc, 'progress-bar');
const target = path.join(dir, 'bar.js'), me = target.replace(/\\/g, '/'), MARK = 'progress-bar/bar.js';
const settingsFile = path.join(cc, 'settings.json'), memoryFile = path.join(cc, 'CLAUDE.md');
const savedFile = path.join(dir, 'previous.json'), FLAG = 'CLAUDE_CODE_ENABLE_TODO_TOOLS';
const HEAD = '## Live progress bar\n';
const OLD_NOTE = HEAD + 'For work with 2 or more steps, create one task per step with TaskCreate before starting. Mark a task in_progress when it starts and completed only when it is really finished. Keep task titles short.\n';
const NOTE = HEAD + 'For work with 2 or more steps, create the tasks with TaskCreate before starting. Make each task small: split any part that has several stages (for example write, test, review, commit) into one task per stage. Update a task as soon as its state changes: in_progress when it starts, completed only when it is really finished. Keep task titles short.\n';
const log = id => path.join(dir, 'log-' + String(id).replace(/[^\w-]/g, '') + '.jsonl');
const read = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const mode = process.argv[2];
const stop = text => { console.log('STOPPED: ' + text); process.exit(1); };

function loadSettings() {
  try { return JSON.parse(read(settingsFile).replace(/^\uFEFF/, '').trim() || '{}'); }
  catch (e) { return stop('settings.json is not valid JSON, nothing changed.'); }
}
function saveSettings(s) {
  if (fs.existsSync(settingsFile)) fs.copyFileSync(settingsFile, settingsFile + '.before-progress-bar-' + Date.now());
  fs.writeFileSync(settingsFile, JSON.stringify(s, null, 2) + '\n');
}
// Removes our own hooks and leaves everybody else's as they are.
function dropHooks(s) {
  for (const ev of Object.keys(s.hooks || {})) {
    s.hooks[ev] = s.hooks[ev].filter(g => !JSON.stringify(g).includes(MARK));
    if (!s.hooks[ev].length) delete s.hooks[ev];
  }
  if (s.hooks && !Object.keys(s.hooks).length) delete s.hooks;
}

function install() {
  const s = loadSettings(), ours = s.statusLine && String(s.statusLine.command).includes(MARK);
  if (s.statusLine && !ours && !process.argv.includes('--replace'))
    stop('you already have a status line, nothing changed: ' + s.statusLine.command + '\nRun install again with --replace to swap it. Uninstall brings it back.');
  fs.mkdirSync(dir, { recursive: true });
  if (path.resolve(__filename) !== path.resolve(target)) fs.copyFileSync(__filename, target);
  if (!ours) fs.writeFileSync(savedFile, JSON.stringify({ statusLine: s.statusLine || null, flag: (s.env || {})[FLAG] || null }));
  dropHooks(s);
  s.statusLine = { type: 'command', command: 'node "' + me + '" show', refreshInterval: 1 };
  s.env = Object.assign({}, s.env, { [FLAG]: '1' });
  s.hooks = s.hooks || {};
  const add = (ev, matcher) => {
    const g = { hooks: [{ type: 'command', command: 'node', args: [me, 'event'], timeout: 10 }] };
    if (matcher) g.matcher = matcher;
    s.hooks[ev] = (s.hooks[ev] || []).concat(g);
  };
  add('TaskCreated'); add('PostToolUse', 'TaskUpdate');
  saveSettings(s);
  let old = read(memoryFile);
  if (old.includes(OLD_NOTE)) fs.writeFileSync(memoryFile, old = old.replace(OLD_NOTE, NOTE));
  if (!old.includes(HEAD)) fs.writeFileSync(memoryFile, old + (old ? '\n\n' : '') + NOTE);
  console.log('OK: progress-bar installed. Close Claude Code and open it again.');
}

function uninstall() {
  const s = loadSettings();
  let saved = {};
  try { saved = JSON.parse(read(savedFile) || '{}'); } catch (e) { /* no saved state */ }
  if (s.statusLine && String(s.statusLine.command).includes(MARK)) {
    if (saved.statusLine) s.statusLine = saved.statusLine; else delete s.statusLine;
  }
  dropHooks(s);
  if (s.env && !saved.flag) { delete s.env[FLAG]; if (!Object.keys(s.env).length) delete s.env; }
  saveSettings(s);
  for (const note of [NOTE, OLD_NOTE]) {
    const m = read(memoryFile);
    if (m.includes(note)) fs.writeFileSync(memoryFile, m.replace('\n\n' + note, '').replace(note, ''));
  }
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : [])
    if (/^(log-[\w-]*\.jsonl|bar\.js|previous\.json)$/.test(f)) fs.unlinkSync(path.join(dir, f));
  console.log('OK: progress-bar removed. Close Claude Code and open it again.');
}

// A solid orange bar with a small rabbit that hops on its front edge.
const ORANGE = [246, 151, 0], TRACK = [59, 20, 112], FUR = [200, 147, 255], EYE = [26, 10, 51];
const fg = c => '\x1b[38;2;' + c.join(';') + 'm', bg = c => '\x1b[48;2;' + c.join(';') + 'm', END = '\x1b[0m';
function draw(all, done) {
  const W = 40, total = all.length, tick = Math.floor(Date.now() / 1000), party = total > 0 && done === total;
  const now = all.find(t => t.st === 'in_progress') || all.find(t => t.st === 'pending');
  const full = total ? Math.round(done * W / total) : 0, x0 = Math.min(W - 5, Math.max(0, full - 3));
  // Pixel grid, 6 high: two pixels share one character cell.
  const px = Array.from({ length: 6 }, () => Array(W).fill(null));
  const working = all.some(t => t.st === 'in_progress'), up = (working || party) && tick % 2 ? 2 : 0;
  const ears = up ? ['F...F', '.F.F.'] : ['.F.F.', '.F.F.'];
  const face = !working && !party && tick % 5 === 0 ? 'FFFFF' : 'FEFEF';
  ears.concat(face, 'FFFFF').forEach((row, y) => [...row].forEach((c, x) => {
    if (c !== '.') px[y + 2 - up][x0 + x] = c === 'F' ? FUR : EYE;
  }));
  if (party) for (let i = 0; i < 9; i++) {
    const x = (i * 7 + tick * 3) % W, y = (i * 5 + tick) % 6;
    if (!px[y][x]) px[y][x] = i % 2 ? ORANGE : FUR;
  }
  for (let y = 0; y < 6; y += 2) {
    let s = END;
    for (let x = 0; x < W; x++) {
      const a = px[y][x], b = px[y + 1][x];
      s += a && b ? fg(a) + bg(b) + '\u2580' + END : a ? fg(a) + '\u2580' + END : b ? fg(b) + '\u2584' + END : '\u00a0';
    }
    console.log(s);
  }
  const room = Math.max(10, Math.min(50, (Number(process.env.COLUMNS) || 120) - W - 28));
  const clean = t => String(t).replace(/[\x00-\x1f\x7f-\x9f]/g, ' ').slice(0, room);
  // Time already spent on the current step. Never a guess of the time left.
  const spent = t => t.st === 'in_progress' && t.at ? '  ' + Math.max(0, Math.floor((Date.now() - t.at) / 60000)) + ' min' : '';
  const text = !total ? 'waiting for the steps' : Math.floor(done * 100 / total) + '%  ' + done + '/' + total + '  ' + (party ? 'done!' : clean(now.name) + spent(now));
  console.log(bg(ORANGE) + '\u00a0'.repeat(full) + bg(TRACK) + '\u00a0'.repeat(W - full) + END + ' ' + fg(ORANGE) + text + END);
}

let input = '';
const listen = () => process.stdin.on('data', d => input += d).on('end', () => {
  try {
    const j = JSON.parse(input.replace(/^\uFEFF/, ''));
    if (mode === 'event') {
      const t = j.tool_input || {};
      const e = j.hook_event_name === 'TaskCreated'
        ? { id: String(j.task_id), name: j.task_subject, st: 'pending' }
        : { id: String(t.taskId), name: t.subject, st: t.status };
      e.at = Date.now();
      fs.appendFileSync(log(j.session_id), JSON.stringify(e) + '\n');
      return;
    }
    let tasks = new Map();
    const f = log(j.session_id);
    const lines = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean) : [];
    for (const l of lines) {
      let e; try { e = JSON.parse(l); } catch (x) { continue; }
      const cur = tasks.get(e.id);
      // A new step after everything was finished starts a new bar.
      if (!cur && e.st === 'pending' && tasks.size && [...tasks.values()].every(t => t.st === 'completed')) tasks = new Map();
      if (e.st === 'deleted') { tasks.delete(e.id); continue; }
      if (!cur && e.st !== 'pending') continue;
      const st = e.st || cur.st;
      tasks.set(e.id, { name: e.name || cur.name, st, at: cur && cur.st === st ? cur.at : e.at });
    }
    const all = [...tasks.values()], done = all.filter(t => t.st === 'completed').length;
    draw(all, done);
  } catch (e) { if (mode === 'show') console.log('[progress bar] error: ' + e.message); }
});

if (mode === 'install') install();
else if (mode === 'uninstall') uninstall();
else if (mode === 'event' || mode === 'show') listen();
else console.log('Usage: progress-bar install [--replace] | uninstall');
