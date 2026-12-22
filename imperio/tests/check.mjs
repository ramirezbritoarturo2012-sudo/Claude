// Comprueba contenido y cálculos: node imperio/tests/check.mjs
import fs from "node:fs"; import vm from "node:vm"; import assert from "node:assert/strict";
const dir = new URL("..", import.meta.url).pathname, c = vm.createContext({ console, URL, localStorage: { getItem() {}, setItem() {} } });
const src = ["data/fuentes", "data/historias", "data/academia-1", "data/academia-2", "data/academia-3", "data/extra", "js/core", "js/tools"].map(f => fs.readFileSync(`${dir}${f}.js`, "utf8")).join("\n");
const g = vm.runInContext(src + "\n;({FUENTES,HISTORIAS,PISTAS,RETOS,CALIBRA,RUTA,PAISES,VERDADES,TOOLS,LISTAS,Store,leerNum,masDias,difDias,md,crece,deudas,sacaJSON})", c);
const lecc = g.PISTAS.flatMap(p => p.mods.flatMap(m => m.ls)), https = u => /^https:\/\/\S+$/.test(u);
assert.equal(g.PISTAS.length, 10); assert.equal(lecc.length, 90); assert.equal(new Set(lecc.map(l => l.n)).size, 90);
for (const p of g.PISTAS) { assert.equal(p.mods.length, 3); p.mods.forEach(m => assert.equal(m.ls.length, 3)); }
for (const l of lecc) { assert.equal(new Set(l.q.o).size, 3, l.n); assert(l.q.w && l.haz && l.ej, l.n); assert.equal(l.ramas.length, 3); l.f.forEach(k => assert(g.FUENTES[k], `${l.n}: ${k}`)); }
assert.equal(g.HISTORIAS.length, 42); assert.equal(new Set(g.HISTORIAS.map(h => h.id)).size, 42);
for (const h of g.HISTORIAS) { assert(h.t.length >= 4 && h.c.length === 3 && h.ojo && h.haz, h.n); assert(h.f.length >= 2 && h.f.every(f => https(f[1])), h.n); }
for (const f of Object.values(g.FUENTES)) assert(f.k === "libro" ? f.u === null : https(f.u), f.t);
assert.equal(g.RETOS.length, 40); g.RETOS.forEach(r => assert.equal(r.length, 4));
[...g.CALIBRA.map(x => x[3]), ...g.VERDADES.map(x => x[2])].forEach(k => assert(g.FUENTES[k], k));
const usadas = new Set([...lecc.flatMap(l => l.f), ...g.CALIBRA.map(x => x[3]), ...g.VERDADES.map(x => x[2])]);
const sobran = Object.keys(g.FUENTES).filter(k => !usadas.has(k)); assert.deepEqual([...sobran], []);
// Números que citan las lecciones
const cerca = (a, b, e = 1) => assert(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
cerca(g.crece(0, 100, 7, 480).at(-1), 247154); cerca(g.crece(0, 100, 7, 120).at(-1), 17105);
let d = g.deudas([{ s: 1000, r: 36, m: 40 }], 0, () => 0); assert.equal(d.meses, 47); cerca(d.interes, 876);
const corre = (id, v = {}) => { const t = g.TOOLS.find(t => t.id === id); return t.run({ ...Object.fromEntries(t.c.map(x => [x[0], x[2]])), ...v }); };
assert.match(corre("dcf").big[1], /1\.61[34]/); assert.match(corre("equilibrio").big[1], /^40 /); assert.match(corre("cliente").big[1], /120/); assert.match(corre("estudios").big[1], /44\.000/);
// Todas las calculadoras aguantan ceros y extremos
for (const t of g.TOOLS) for (const x of [0, 1, 1e6]) { const r = t.run(Object.fromEntries(t.c.map(k => [k[0], x]))); assert(!/NaN|undefined/.test(JSON.stringify(r)), `${t.id} con ${x}: ${JSON.stringify(r).slice(0, 200)}`); }
assert.equal(g.leerNum("1.234,5"), 1234.5); assert.equal(g.leerNum("1234.5"), 1234.5); assert.equal(g.leerNum("1.000"), 1000); assert.equal(g.leerNum("0,2"), .2); assert(Number.isNaN(g.leerNum("abc")));
assert.equal(g.masDias("2026-12-31", 1), "2027-01-01"); assert.equal(g.difDias("2026-03-01", "2026-04-01"), 31);
assert(!g.md('<img src=x onerror=1> [a](https://b.c/"onclick=1)').includes("<img")); assert(!g.md("[x](javascript:alert(1))").includes("<a "));
console.log("Todo correcto:", lecc.length, "lecciones,", g.HISTORIAS.length, "historias,", g.TOOLS.length, "calculadoras");
