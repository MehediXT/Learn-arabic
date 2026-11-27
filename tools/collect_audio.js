// Lists every Arabic string the site can speak, grouped into audio packs.
// Usage: node tools/collect_audio.js > texts.json
const fs = require("fs"), path = require("path");
const SRC = path.join(__dirname, "..", "src");
global.window = {};
for (const f of ["letters","book1","book2","book3","grammar","grammar_book1","grammar_book2","grammar_book3","vocab","hadith","kidwords","qcore"]) require(path.join(SRC, f + ".js"));
const W = window;
const app = fs.readFileSync(path.join(SRC, "app.js"), "utf8");

const AR = /[؀-ۿ]/;
const norm = t => String(t).replace(/_+/g, " ").replace(/\s+/g, " ").trim();
const out = new Map();                       // text -> group (first group wins)
const add = (t, g) => { t = norm(t); if (t && AR.test(t) && !out.has(t)) out.set(t, g); };
const braces = (s, g) => { for (const m of String(s).matchAll(/\{\{([^}|]+)(?:\|[gbop])?\}\}/g)) add(m[1], g); };

// interface strings written in app.js
for (const m of app.matchAll(/data-say="([^"$<>{}]+)"/g)) add(m[1], "ui");
braces(app, "ui");

// letters, vowel marks, reading
for (const L of W.LETTERS) { add(L[1], "letters"); add(L[5], "letters"); }
for (const L of W.LETTERS) for (const M of W.MARKS) add(L[0] + M.m, "letters");
for (const R of W.READING) for (const w of R.w) add(w[0], "reading");

// lessons
for (const b of [W.BOOK1, W.BOOK2, W.BOOK3]) for (const L of b) {
  const g = "l-" + L.id;
  add(L.ar, g); L.words.forEach(w => add(w[0], g)); braces(L.rule, g);
  L.ex.forEach(e => add(e[0], g)); L.build.forEach(e => add(e[0], g)); (L.qs || []).forEach(q => braces(q.q, g));
}

// grammar book chapters (3 per pack) and quick tables
W.GBOOK.forEach((c, i) => {
  const g = "g-" + Math.floor(i / 3);
  add(c.ar, g); braces(c.body, g); c.ex.forEach(e => add(e[0], g)); braces(c.warn || "", g); c.qs.forEach(q => braces(q.q, g));
});
W.GRAMMAR.forEach(x => braces(x.html, "gt"));

// verb machine: same conjugation code as the app
const s0 = app.indexOf("const PAST ="), s1 = app.indexOf("VIEWS.verbs");
const conj = new Function(app.slice(s0, s1) + "; return conj;")();
const TENSES = ["past", "pres", "amr", "nahy", "lan", "lam"];
W.VERBS.forEach((v, i) => TENSES.forEach(t => W.PERSONS.forEach(p => { const f = conj(v, t, p[3]); if (f) add(p[0] + " " + f, "v-" + i); })));

// word bank: packs of 150 in list order
W.QWORDS.forEach((r, i) => add(r[0], "q-" + Math.floor(i / 150)));
W.EWORDS.forEach((r, i) => add(r[0], "e-" + Math.floor(i / 150)));

W.HWORDS.forEach((r, i) => add(r[0], "h-" + Math.floor(i / 150)));
// picture words and the Qur'an core words (verses use a real recitation instead)
W.KWORDS.forEach((r, i) => add(r[0], "k-" + Math.floor(i / 150)));
W.QCORE.forEach((r, i) => add(r[0], "qc-" + Math.floor(i / 100)));
W.HADITHS.forEach(r => add(r[0], "hs"));

process.stdout.write(JSON.stringify([...out].map(([t, g]) => ({ t, g }))));
process.stderr.write(`texts ${out.size}, packs ${new Set(out.values()).size}\n`);
