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
// Versión 2: fotos, relatos, negocios, plan, ediciones y motor de la mesada
const c2 = vm.createContext({ console, URL, Intl, localStorage: { getItem() {}, setItem() {} }, fetch: async () => ({ ok: false }) });
const n2 = ["data/fuentes", "data/historias", "data/relatos", "data/fotos", "data/academia-1", "data/academia-2", "data/academia-3", "data/extra", "data/negocios", "data/plan", "data/empresas", "data/anuales", "js/core", "js/tools", "js/mundo", "js/dinero", "js/generar", "js/rutina", "js/juegos"];
const v = vm.runInContext("const UI={tools:{},quiz:{},borr:{}};" + n2.map(f => fs.readFileSync(`${dir}${f}.js`, "utf8")).join("\n") + "\n;({RELATOS,FOTOS,NEG,SEMANAS,RUTINA,PILDORAS,EMPRESAS,ANUALES,SOBRES,TACTICAS,REP,reparte,periodo,futuros,compra,formato,leerNum,cuentas,V,MIS,PISTAS,HISTORIAS,quieto,idEmp})", c2);
const fotos = new Set(Object.keys(v.FOTOS)), usa = (k, d) => assert(fotos.has(k), `${d}: falta la foto ${k}`);
for (const [k, f] of Object.entries(v.FOTOS)) { assert(fs.statSync(`${dir}img/${k}.jpg`).size > 3000, k); assert.equal(f.length, 6, k); f.forEach(x => assert(x, `${k} sin crédito completo`)); }
for (const h of v.HISTORIAS) { usa(h.id, h.n); const r = v.RELATOS[h.id]; assert.equal(r.r.length > 3, true, h.id); assert(r.r.map(x => x[1]).join(" ").split(" ").length > 340, h.id); assert(r.r.every(x => x[1].length > 180), h.id); assert.equal(r.d[1].length, 3); assert(r.d[2] >= 0 && r.d[2] < 3 && r.d[3]); }
assert.equal(v.NEG.length, 20); v.NEG.forEach(n => { usa(n.foto, n.id); assert.equal(n.plan.length, 4); assert(n.usd[1] > n.usd[2] && n.ojo && n.para && n.crece && n.msj, n.id); });
Object.values(v.SOBRES).forEach(s => usa(s.f, s.n)); v.TACTICAS.forEach(t => usa(t[2], t[0]));
const negs = new Set(v.NEG.map(n => n.id)), pist = new Set(v.PISTAS.map(p => p.id)), his = new Set(v.HISTORIAS.map(h => h.id));
const vale = a => { const [x, ...r] = a.split("-"), b = r.join("-"); return { negocio: negs, academia: pist, historia: his, juego: new Set(["tiempo", "bolsa", "vale"]), herramienta: new Set(g.TOOLS.map(t => t.id)) }[x]?.has(b) || (!b && ["hoy", "dinero", "generar", "mundo", "academia", "rutina", "historias", "juegos", "mentor", "imperio", "gimnasio", "herramientas", "pais", "fuentes", "mision"].includes(x)); };
assert.equal(v.MIS.length, 84); v.MIS.forEach(m => assert(m.t && m.x && m.min > 0 && vale(m.a), `${m.t}: ${m.a}`));
[0, 1, 2].forEach(i => assert.equal(v.RUTINA.reduce((a, b) => a + b[3][i], 0), [30, 60, 90][i])); v.RUTINA.forEach(b => assert(!b[4] || vale(b[4]), b[4]));
v.PILDORAS.forEach(p => { usa(p[4], p[0]); assert(p[1].length === 3 && p[2] < 3 && p[3]); assert(Array.isArray(p[5]) ? https(p[5][1]) : vale(p[5]), String(p[5])); });
v.TACTICAS.forEach(t => assert(vale(t[3]), t[3]));
assert.equal(v.ANUALES.length, 98); v.ANUALES.forEach((r, i) => assert(r[0] === 1928 + i && r.length === 6 && r.every(Number.isFinite)));
// Reparto: el ejemplo de 7.000 y mil casos al azar suman justo
const eq = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b));
eq(Object.entries(v.reparte({ mesada: 7000 }).v).sort(), [["a", 350], ["c", 1400], ["d", 0], ["g", 2800], ["i", 1050], ["s", 1400]]);
for (let i = 0; i < 1000; i++) { const R = x => Math.round(Math.random() * x), o = { mesada: R(20000), fijos: R(9000), col: R(40000), deuda: i % 3 ? 0 : R(5000) }, r = v.reparte(o); assert.equal(Object.values(r.v).reduce((a, b) => a + b, 0), r.libre); assert(Object.values(r.v).every(x => x >= 0), JSON.stringify(o)); }
eq(v.periodo(15, "2026-12-22"), { ini: "2026-12-15", fin: "2027-01-14", dias: 31, quedan: 24 }); assert.equal(v.periodo(28, "2027-03-01").ini, "2027-02-28"); assert.equal(v.periodo(1, "2026-12-31").quedan, 1);
cerca(v.futuros(100, { r: 7, sube: 0, a: 40 })[1].at(-1), g.crece(0, 100, 7, 480).at(-1)); 
assert.equal(v.leerNum("7,000"), 7000); assert.equal(v.leerNum("7.000"), 7000); assert.equal(v.leerNum("1,234.5"), 1234.5); assert.equal(v.formato(v.formato("7.000")), v.formato("7.000"));
// Mercado y ediciones
const lee = f => JSON.parse(fs.readFileSync(`${dir}ediciones/${f}.json`, "utf8")), M = lee("mercado"), idx = lee("index");
assert(M.emp.length >= 30 && M.top.length >= 100 && M.cri.length && M.fx.MXN > 1); M.emp.forEach(e => { assert(v.EMPRESAS[e.s] && e.cap > 0 && e.p > 0 && e.h.length, e.s); const [, , , , f, h] = v.EMPRESAS[e.s]; if (f) usa(f, e.s); if (h) assert(his.has(h), h); });
assert.equal(new Set(M.emp.map(e => v.idEmp(e.s))).size, M.emp.length);
for (const d of idx) {
  const e = lee(d), ft = k => { if (!fotos.has(k)) { const f = e.fotos?.[k]; assert(f?.length === 6 && f.every(Boolean) && fs.existsSync(`${dir}img/${k}.jpg`), `${d}: foto ${k}`); } };
  assert.equal(e.id, d); ft(e.historia.foto); assert(e.historia.cap.length >= 4 && e.historia.cap.reduce((a, x) => a + x[1].length, 0) > 1500, d); assert(e.historia.fu.length >= 2 && e.historia.fu.every(f => https(f[1])), d);
  assert(e.not.length >= 6, d); e.not.forEach(n => { assert(n.s && n.t && n.x && n.m && n.fu.length && n.fu.every(f => https(f[1])), n.t); if (n.foto) ft(n.foto); }); assert(e.ind.every(x => x.length === 3 && Number.isFinite(x[2])) && https(e.ifu[1]) && e.nuevo.x);
}
assert.equal(new Set(idx.map(d => lee(d).historia.t)).size, idx.length);
console.log("Todo correcto:", lecc.length, "lecciones,", g.HISTORIAS.length, "historias,", g.TOOLS.length, "calculadoras,", fotos.size, "fotos,", idx.length, "ediciones");
