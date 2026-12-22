// El motor de la mesada: reparte, pone límites, protege, invierte y proyecta
const SOBRES = {
  g: { n: "Gastar", f: "cafe", d: "Comida fuera, salidas, ropa, antojos. Es tuyo y sin culpa, pero cuando se acaba, se acaba." },
  c: { n: "Colchón", f: "cerdito", d: "Dinero que te protege. Va a una cuenta supervisada y solo se toca en una emergencia de verdad." },
  s: { n: "Semilla", f: "vivero", d: "Capital para tu negocio pequeño. Es el sobre que puede multiplicarse más rápido, porque le sumas tu trabajo." },
  i: { n: "Inversión", f: "bolsa2", d: "Dinero que no necesitas en cinco años o más. Crece despacio y casi solo." },
  a: { n: "Aprender", f: "libro", d: "Libros, un curso, materiales de práctica. Lo que aprendes sube el precio de tu hora." },
  d: { n: "Deuda", f: "caja", d: "Quitar una deuda cara es la inversión más segura que existe: ganas justo el interés que dejas de pagar." }
};
const REP = { g: 40, c: 20, s: 20, i: 15, a: 5 };
const EXTRA = { g: .2, i: .3, s: .5 };                       // de cada ingreso que generas tú
const yo = () => Store.uno("perfil", "yo");
const listo = () => yo().mesada > 0;                          // false = se enseña el ejemplo de 7.000
const mas0 = x => isFinite(x) && x > 0 ? x : 0;

// Reparto puro: siempre suma exactamente lo que queda tras los gastos fijos
function reparte({ mesada, fijos = 0, rep = REP, col = 0, deuda = 0 }) {
  const libre = Math.max(0, Math.round(mesada - fijos)), pct = { ...REP, ...rep, d: 0 };
  const meta = 3 * (Math.min(fijos, mesada) + libre * pct.g / 100);   // tres meses de vida
  if (deuda > 0) { pct.d = pct.i; pct.i = 0; }
  else if (col >= meta && meta > 0) { pct.i += pct.c; pct.c = 0; }
  const v = {}; for (const k of ["c", "s", "i", "a", "d"]) v[k] = Math.round(libre * pct[k] / 100);
  if (deuda > 0) v.d = Math.min(v.d, Math.ceil(deuda));
  v.g = libre - v.c - v.s - v.i - v.a - v.d;
  return { libre, v, pct, meta, falta: mesada < fijos };
}
// Periodo de mesada: del día en que te pagan al día anterior del mes siguiente
function periodo(dia = 1, h = hoy()) {
  const f = aFecha(h), ini = ymd(new Date(f.getFullYear(), f.getMonth() - (f.getDate() < dia ? 1 : 0), dia)), i = aFecha(ini), sig = ymd(new Date(i.getFullYear(), i.getMonth() + 1, dia));
  return { ini, fin: masDias(sig, -1), dias: difDias(ini, sig), quedan: difDias(h, sig) };
}
const sumaV = (l, f) => l.filter(f).reduce((a, m) => a + m.v, 0);
function estadoDinero() {
  const y = yo(), m = Store.items("movs"), ap = s => sumaV(m, x => x.tipo === "aparta" && x.s === s) - sumaV(m, x => x.tipo === "gasto" && x.s === s);
  const col = Math.max(0, (y.col || 0) + ap("c")), inv = Math.max(0, ap("i")), deuda = Math.max(0, (y.deuda || 0) - sumaV(m, x => x.tipo === "aparta" && x.s === "d"));
  const per = periodo(y.dia || 1), mio = m.filter(x => x.d >= per.ini && x.d <= per.fin);
  // Lo apartado en este periodo no cambia el reparto de este periodo
  const r = reparte({ mesada: y.mesada || 7000, fijos: y.fijos || 0, rep: y.rep, col: col - sumaV(mio, x => x.tipo === "aparta" && x.s === "c"), deuda: deuda + sumaV(mio, x => x.tipo === "aparta" && x.s === "d") });
  const extra = sumaV(mio, x => x.tipo === "ingreso"), tope = { ...r.v }; for (const k in EXTRA) tope[k] += extra * EXTRA[k];
  const usado = Object.fromEntries(Object.keys(SOBRES).map(k => [k, sumaV(mio, x => x.tipo !== "ingreso" && (x.s || "g") === k)]));
  const gHoy = sumaV(mio, x => x.d === hoy() && x.tipo === "gasto" && (x.s || "g") === "g"), quedaMes = tope.g - usado.g;
  const topeHoy = Math.max(0, (quedaMes + gHoy) / per.quedan);
  return { ...r, y, per, col, inv, deuda, extra, tope, usado, gHoy, quedaMes, topeHoy, quedaHoy: topeHoy - gHoy, semana: Math.max(0, quedaMes / per.quedan * Math.min(7, per.quedan)) };
}
// ¿Puedo comprarlo?
function compra(precio, e) {
  const dias = e.topeHoy > 0 ? precio / (e.tope.g / e.per.dias || 1) : Infinity, luego = precio * Math.pow(1.07, 10);
  const despues = (e.quedaMes - precio) / e.per.quedan, meses = e.tope.g > 0 ? Math.ceil(precio / (e.tope.g * .4)) : 0;
  const v = precio <= e.quedaHoy ? "si" : precio <= e.quedaMes ? "piensa" : "no";
  return { v, dias, luego, despues, meses };
}
// Tres futuros: guardar, invertir, e invertir subiendo cada año lo que aportas
function futuros(mes, { r = 7, sube = 20, a = 30, ini = 0 }) {
  const i = mensual(r), g = [ini], v = [ini], c = [ini]; let x = ini, y = ini, ap = mes;
  for (let n = 1; n <= a; n++) { for (let m = 0; m < 12; m++) { x = x * (1 + i) + mes; y = y * (1 + i) + ap; } g.push(g[n - 1] + mes * 12); v.push(x); c.push(y); if (n < 15) ap *= 1 + sube / 100; }
  return [g, v, c];
}
const cuando = (serie, obj) => { const k = serie.findIndex(v => v >= obj); return k < 0 ? null : k; };

const tarjFoto = (k, dentro, cls = "") => `<div class="sob ${cls}">${imagen(k, "sob-f")}<div class="sob-t">${dentro}</div></div>`;
const barra = (v, t, nom) => `<span class="bar ${v > t + .5 ? "pasa" : ""}" role="img" aria-label="${esc(nom)}: ${num(t > 0 ? v / t * 100 : 0)} %"><i style="width:${t > 0 ? Math.min(100, v / t * 100) : 0}%"></i></span>`;
const NOMMON = c => { const n = new Intl.DisplayNames("es", { type: "currency" }).of(c); return n[0].toUpperCase() + n.slice(1); };
const selMon = (n, sel) => `<select ${n}><option value="">Elige tu moneda</option>${MONEDAS.map(m => `<option value="${m}" ${m === sel ? "selected" : ""}>${esc(NOMMON(m))}</option>`).join("")}</select>`;

function formMesada() {
  const y = yo(), b = (k, d) => enc("mesada", k) || esc(d ?? "");
  return `<form data-f="mesada" class="stack"><div class="campos"><label>¿Cuánto recibes al mes?<input name="mesada" inputmode="decimal" required value="${b("mesada", y.mesada || 7000)}"></label><label>Moneda${selMon('name="mon" required', UI.borr.mesada?.mon ?? y.mon)}</label><label>Día del mes en que te lo dan<input name="dia" inputmode="numeric" required value="${b("dia", y.dia || 1)}"></label></div>
  <details ${y.fijos || y.col || y.deuda || UI.borr.mesada?.fijos ? "open" : ""}><summary>Gastos fijos, ahorro y deudas (opcional)</summary><div class="campos"><label>Fijos al mes <span class="sua">(transporte, teléfono)</span><input name="fijos" inputmode="decimal" value="${b("fijos", y.fijos)}"></label><label>Ya tienes ahorrado<input name="col" inputmode="decimal" value="${b("col", y.col)}"></label><label>Debes a alguien<input name="deuda" inputmode="decimal" value="${b("deuda", y.deuda)}"></label></div></details>
  <button class="b">${listo() ? "Guardar cambios" : "Hacer mi plan"}</button></form>`;
}
const formGasto = () => `<form data-f="mov" class="stack"><div class="campos tres"><label>Qué fue<select name="tipo"><option value="gasto">Gasté</option><option value="ingreso" ${UI.borr.mov?.tipo === "ingreso" ? "selected" : ""}>Gané</option></select></label><label>Cantidad<input name="v" inputmode="decimal" required value="${enc("mov", "v")}"></label><label>En qué<input name="n" required maxlength="60" value="${enc("mov", "n")}"></label><label>Sobre<select name="s">${Object.entries(SOBRES).filter(([k]) => k !== "d").map(([k, s]) => `<option value="${k}" ${(UI.borr.mov?.s || "g") === k ? "selected" : ""}>${s.n}</option>`).join("")}</select></label></div><div class="fila"><button class="b">Anotar</button><button type="button" class="b sec" data-a="nada">Hoy no moví dinero</button></div></form>`;

// Qué hacer con cada sobre, con las cantidades de la persona
function accion(k, e) {
  const v = e.tope[k];
  if (k === "g") return `Límite: ${dinero(v)} al mes, unos ${dinero(Math.floor(v / e.per.dias))} al día.`;
  if (k === "c") return v ? `Llevas ${dinero(e.col)} de ${dinero(e.meta)}. A este ritmo lo completas en ${tiempo(Math.max(1, Math.ceil(Math.max(0, e.meta - e.col) / v)))}. Después, este dinero pasa a Inversión.` : `Completo: tienes ${dinero(e.col)}. Su parte ya va a Inversión.`;
  if (k === "s") { const n = NEG.filter(x => local(x.usd[0]) <= v).length; return n ? `Con ${dinero(v)} puedes arrancar ${n} de los ${NEG.length} negocios de la sección Generar.` : "Júntalo dos o tres meses o empieza por un negocio sin inversión."; }
  if (k === "i") return v ? (e.col < e.meta / 3 ? "Hasta tener un mes de colchón, guárdalo también en la cuenta segura. Después, inversión diversificada." : "Ya puede ir a un producto diversificado y regulado. Abajo tienes el orden.") : e.deuda > 0 ? "En pausa hasta quitar la deuda." : "Sin asignar.";
  if (k === "d") return `Te quedan ${dinero(e.deuda)} por pagar.`;
  return "Un libro de la biblioteca es gratis: guarda este sobre para lo que de verdad cueste.";
}
function sobres(e) {
  return `<div class="sobres">${Object.entries(SOBRES).filter(([k]) => e.tope[k] > 0 || k === "c").map(([k, s]) => tarjFoto(s.f, `<h3>${s.n}</h3><p class="cifra-m">${dinero(e.tope[k])}</p>${barra(e.usado[k], e.tope[k], s.n)}<p class="peq">${k === "g" ? `Gastado ${dinero(e.usado.g)}` : ["c", "i", "d"].includes(k) ? `Apartado ${dinero(e.usado[k])}` : `Usado ${dinero(e.usado[k])}`}</p><p class="peq">${esc(s.d)}</p><p class="peq"><strong>${accion(k, e)}</strong></p>${listo() && ["c", "i", "d"].includes(k) && e.tope[k] - e.usado[k] > .5 ? `<button class="b sec min" data-a="aparta" data-id="${k}" data-v="${e.tope[k] - e.usado[k]}">Ya aparté ${dinero(e.tope[k] - e.usado[k])}</button>` : ""}`)).join("")}</div>`;
}
const ESCALA = [
  ["Un mes de colchón", "Cuenta de ahorro en una entidad supervisada, separada de la que usas para gastar.", e => e.col >= e.meta / 3],
  ["Adiós a las deudas caras", "Todo lo que cobre más de un 10 % al año se paga antes de invertir.", e => e.deuda <= 0],
  ["Tres meses de colchón", "Mismo sitio, sin prisa. Es lo que evita que vendas en el peor momento.", e => e.col >= e.meta],
  ["Deuda pública de tu país", "Prestas al Gobierno a plazo corto y cobras un interés. Suele ser lo más estable en tu moneda.", e => e.inv > 0],
  ["Un fondo global de bajo coste", "Un solo producto con miles de empresas. Mira la comisión anual: por debajo del 0,5 % es razonable. Plazo: más de cinco años.", e => e.inv >= e.y.mesada * 3],
  ["Ser dueño de algo tuyo", "Tu negocio. Aquí nacen casi todas las fortunas de la sección Historias, y también la mayoría de los fracasos: por eso viene con los cinco pasos anteriores hechos.", () => false]
];
let serFut = null;
V.dinero = () => {
  const e = estadoDinero(), ok = listo(), f = { ...UI.fut }, aporta = e.v.i + e.v.c, r = f.r ?? 7, sube = f.sube ?? 20, an = f.a ?? 30, F = futuros(aporta, { r, sube, a: an, ini: ok ? e.col + e.inv : 0 });
  serFut = [[{ n: "Invertir y ganar más cada año", p: F[2] }, { n: "Invertir siempre lo mismo", p: F[1] }, { n: "Solo guardar", p: F[0] }], "Año"];
  const movs = Store.items("movs").sort((a, b) => b.d.localeCompare(a.d) || b.id.localeCompare(a.id)), vm = UI.todos ? movs : movs.slice(0, 8), des = Store.items("deseos").sort((a, b) => a.d.localeCompare(b.d)), c = UI.compra && compra(UI.compra.v, e), base = e.y.mesada || 7000;
  const hitos = [[base, "Una mesada completa ahorrada"], [e.meta, "Tres meses de vida cubiertos"], [base * 12, "Un año entero de mesada"], [base * 100, "Cien mesadas"], [base * 1000, "Mil mesadas"]], pas = ESCALA.findIndex(x => !x[2](e));
  return `<div class="pag stack-g">
  <header class="hero-d">${ok ? `<p class="sobre-t">Hoy puedes gastar</p><h1 class="cifra ${e.quedaHoy < 0 ? "men" : ""}">${dinero(e.quedaHoy)}</h1>${barra(e.gHoy, e.topeHoy, "Gastado hoy")}<p>${e.quedaHoy < 0 ? `Hoy te pasaste ${dinero(-e.quedaHoy)}. No pasa nada: mañana el límite baja solo a ${dinero(Math.max(0, e.quedaMes / Math.max(1, e.per.quedan - 1)))}.` : `Te quedan ${dinero(e.quedaMes)} para gastar en ${e.per.quedan} ${e.per.quedan === 1 ? "día" : "días"}. Esta semana, como máximo ${dinero(e.semana)}.`}</p>` : `<h1>Tu mesada, con un plan para cada peso</h1><p class="idea">Este es el ejemplo con 7.000 al mes. Escribe tus números y todo se recalcula.</p>`}</header>
  ${ok ? `<section class="caja" aria-label="Anotar">${formGasto()}</section>` : `<section class="caja">${formMesada()}</section>`}
  <section class="stack"><div class="entre"><h2>Cinco sobres para ${dinero(e.libre + e.extra)}</h2>${ok ? `<span class="sua">Del ${esc(fechaCorta(e.per.ini))} al ${esc(fechaCorta(e.per.fin))}</span>` : ""}</div>${e.falta ? '<p class="nota al">Tus gastos fijos superan lo que recibes. Lo primero no es ahorrar: es bajar un gasto fijo o subir ingresos. Háblalo con alguien de confianza esta semana.</p>' : ""}${sobres(e)}
    ${ok ? `<details><summary>Cambiar los porcentajes</summary><form data-f="rep" class="stack"><p>Tienen que sumar 100. Un buen plan es el que cumples: si 40 % para gastar te ahoga, sube a 50 % y baja otro.</p><div class="campos">${Object.keys(REP).map(k => `<label>${SOBRES[k].n} (%)<input name="${k}" inputmode="numeric" required value="${enc("rep", k) || (e.y.rep || REP)[k]}"></label>`).join("")}</div><button class="b sec">Guardar reparto</button></form></details><details><summary>Cambiar mesada, fijos o deudas</summary>${formMesada()}</details>` : ""}</section>
  <section class="caja stack"><h2>¿Puedo comprarlo?</h2><form data-f="compra" class="campos"><label>Qué quieres<input name="n" required maxlength="60" value="${enc("compra", "n")}"></label><label>Precio<input name="v" inputmode="decimal" required value="${enc("compra", "v")}"></label><button class="b">Preguntar</button></form>
    ${c ? `<div class="stack" role="status"><p class="idea"><strong>${esc(UI.compra.n)}, ${dinero(UI.compra.v)}.</strong> ${c.v === "si" ? "Sí. Cabe en lo que puedes gastar hoy." : c.v === "piensa" ? `Puedes, pero te deja ${dinero(Math.max(0, c.despues))} al día hasta que vuelvas a recibir dinero.` : `Ahora no. Si guardas el 40 % de tu sobre de gastar, lo tienes en ${tiempo(c.meses)}.`}</p><ul class="puntos"><li>Equivale a ${isFinite(c.dias) ? num(Math.max(.1, c.dias), 1) : "todos los"} días de tu límite de gasto.</li><li>Ese dinero invertido al 7 % sería ${dinero(c.luego)} dentro de diez años.</li></ul>${c.v === "si" ? "" : '<div class="fila"><button class="b sec" data-a="deseo">Esperar 72 horas y decidir</button></div>'}</div>` : ""}
    ${des.length ? `<h3>En espera</h3><ul class="lis">${des.map(x => { const q = 3 - difDias(x.d, hoy()); return `<li class="lin"><span class="c"><b>${esc(x.n)}, ${dinero(x.v)}</b><span>${q > 0 ? `Faltan ${q} ${q === 1 ? "día" : "días"} para decidir` : "Ya pasaron 72 horas. ¿Aún lo quieres?"}</span></span>${btnBorra("deseos", x.id, x.n)}</li>`; }).join("")}</ul>` : ""}</section>
  <section class="stack"><h2>Cómo invertirlo, en este orden</h2>${foto("bolsa2")}<ol class="pasos">${ESCALA.map((x, i) => `<li class="${ok && x[2](e) ? "hecho" : ok && i === pas ? "ahora" : ""}"><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p>${ok && i === pas ? "<p><strong>Tú estás aquí.</strong></p>" : ""}</li>`).join("")}</ol>
    <p class="nota al"><strong>Lo que este plan nunca te dirá que hagas:</strong> forex o cripto con «señales», cuentas que prometen un porcentaje fijo, apuestas, pedir prestado para invertir ni meter dinero que necesitas este año. Si eres menor de edad, las cuentas de inversión se abren con un adulto responsable.</p>
    <div class="fila"><a class="b sec" href="#pais">Cómo está protegido el dinero en tu país</a><button class="b sec" data-a="hablar" data-t="${esc(`Recibo ${num(base)} al mes${e.y.mon ? ` (${NOMMON(e.y.mon)})` : ""}. Mi plan: gastar ${num(e.v.g)}, colchón ${num(e.v.c)}, negocio ${num(e.v.s)}, inversión ${num(e.v.i)}, aprender ${num(e.v.a)}. ¿Qué cambiarías y qué producto real y regulado de mi país usarías para el colchón?`)}">Revisar mi plan con el mentor</button></div></section>
  <section class="stack"><h2>Lo que pasa si no paras</h2><p class="lee">Apartas ${dinero(aporta)} al mes entre colchón e inversión. Mira la diferencia entre guardar, invertir, y además ganar más cada año.</p>${bloqueGrafico(...serFut)}
    <div class="campos"><label>Rentabilidad anual: ${num(r, 1)} %<input type="range" min="0" max="12" step="0.5" value="${r}" data-r="r"></label><label>Cada año aportas un ${num(sube)} % más<input type="range" min="0" max="50" step="5" value="${sube}" data-r="sube"></label><label>Años: ${an}<input type="range" min="5" max="50" step="5" value="${an}" data-r="a"></label></div>
    <p class="peq sua">La subida se aplica durante los primeros 15 años. Es una simulación con rentabilidad constante: la bolsa real sube y baja, y no descuenta inflación ni impuestos. La bolsa de Estados Unidos ha rendido de media un 10 % anual desde 1928 antes de la inflación, según <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" target="_blank" rel="noopener">NYU Stern</a>.</p></section>
  <section class="stack"><h2>Camino a la fortuna</h2><p class="lee">Nadie se hace millonario ahorrando una mesada. La mesada sirve para aprender el sistema. Lo que cambia la última columna es ganar más: por eso existe la sección <a href="#generar">Generar</a>.</p><div class="scroll"><table><thead><tr><th>Meta</th><th>Solo mesada</th><th>Mesada y más ingresos</th></tr></thead><tbody>${hitos.map(([v, n]) => { const t = s => { const k = cuando(futuros(aporta, { r, sube, a: 60, ini: ok ? e.col + e.inv : 0 })[s], v); return k == null ? "más de 60 años" : k === 0 ? "ya" : `${k} ${k === 1 ? "año" : "años"}`; }; return `<tr><td>${esc(n)}<br><span class="sua">${dinero(v)}</span></td><td>${t(1)}</td><td>${t(2)}</td></tr>`; }).join("")}</tbody></table></div></section>
  <section class="stack"><h2>La regla de lo que ganas tú</h2><p class="lee">De cada ingreso que generes fuera de la mesada: <strong>50 %</strong> vuelve a tu negocio, <strong>30 %</strong> se invierte y <strong>20 %</strong> es para disfrutar. Cuando anotas «Gané», la app reparte sola.</p></section>
  ${ok ? `<section class="stack"><h2>Movimientos</h2>${movs.length ? `<ul class="lis">${vm.map(m => `<li class="lin"><span class="c"><b>${esc(m.n)}</b><span>${esc(fechaCorta(m.d))}, ${m.tipo === "ingreso" ? "ganado" : SOBRES[m.s || "g"].n}</span></span><span class="num ${m.tipo === "ingreso" ? "mas" : ""}">${m.tipo === "ingreso" ? "+" : "−"}${dinero(m.v)}</span>${btnBorra("movs", m.id, m.n)}</li>`).join("")}</ul>${movs.length > 8 ? `<button class="b txt" data-a="todos">${UI.todos ? "Ver menos" : `Ver los ${movs.length}`}</button>` : ""}` : '<p class="sua">Todavía no hay movimientos. Anota el primero arriba.</p>'}</section>` : ""}</div>`;
};
