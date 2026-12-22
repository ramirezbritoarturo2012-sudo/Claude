// Aprender jugando: adivina, ¿cuál vale más?, máquina del tiempo y bolsa de práctica
const ACT = [["Bolsa", 1], ["Bonos", 3], ["Oro", 5], ["Vivienda", 4], ["Letras", 2]];
const HECHOS = { 1929: "Se hunde Wall Street", 1931: "Lo peor de la Gran Depresión", 1933: "Empieza la recuperación", 1937: "Recaída de la economía", 1941: "Estados Unidos entra en la guerra", 1945: "Termina la guerra", 1954: "El Dow recupera su nivel de 1929", 1973: "Crisis del petróleo", 1974: "Inflación y caída de la bolsa", 1979: "Segunda crisis del petróleo", 1980: "El oro toca un récord", 1981: "Los tipos de interés superan el 15 %", 1987: "El lunes negro de octubre", 1995: "Nace la era de internet", 1999: "Burbuja puntocom", 2000: "Pincha la burbuja", 2002: "Tercer año de caídas", 2008: "Quiebra Lehman Brothers", 2009: "Rebote tras la crisis", 2013: "Gran año de la bolsa", 2020: "La pandemia", 2022: "Suben los tipos y caen bolsa y bonos a la vez", 2025: "El oro se dispara" };
const TURNOS = 15;
const pildora = n => PILDORAS[((n % PILDORAS.length) + PILDORAS.length) % PILDORAS.length];
function tarjPildora(n) {
  const p = pildora(n), k = "pil" + n, e = UI.quiz[k];
  return `<section class="pil">${imagen(p[4])}<div class="pil-t stack"><p class="sobre-t">Adivina</p><h2>${esc(p[0])}</h2><div class="opc">${p[1].map((o, i) => `<button data-a="pildora" data-id="${k}" data-o="${i}" ${e != null ? "disabled" : ""} class="${e == null ? "" : i === p[2] ? "bien" : e === i ? "mal" : ""}">${esc(o)}</button>`).join("")}</div>${e != null ? `<p role="status"><strong>${e === p[2] ? "Exacto." : "Casi nadie acierta."}</strong> ${esc(p[3])}</p><div class="fila">${Array.isArray(p[5]) ? enlace(p[5][1], p[5][0]) : `<a href="#${p[5]}">Saber más</a>`}<button class="b sec min" data-a="otrapil">Otra</button></div>` : ""}</div></section>`;
}
V.juegos = () => `<div class="pag stack-g"><header class="stack"><h1>Aprender jugando</h1><p class="lee">Todo con datos reales. Perder aquí no cuesta nada, y enseña lo mismo.</p></header>
  <div class="rej">${[["juego-tiempo", "nyc", "Máquina del tiempo", "Invierte 15 años de historia real sin saber en qué año estás."], ["juego-bolsa", "wall", "Bolsa de práctica", "10.000 dólares ficticios con los precios de la última edición."], ["juego-vale", "manhattan", "¿Cuál vale más?", "Dos empresas, una respuesta. ¿Cuántas seguidas?"], ["gimnasio", "ajedrez", "Gimnasio mental", "Lógica, probabilidad y repaso de lo aprendido."]].map(x => `<a class="tar" href="#${x[0]}">${imagen(x[1])}<span class="tar-t"><b>${x[2]}</b><span>${x[3]}</span></span></a>`).join("")}</div>${tarjPildora(nDia(hoy()) + (UI.pil || 0))}</div>`;

/* ¿Cuál vale más? */
function nuevoPar() { const n = Math.min(110, MERC.top.length), a = Math.floor(Math.random() * n); let b; do b = Math.floor(Math.random() * n); while (b === a || MERC.top[a][1] === MERC.top[b][1]); return [a, b]; }
function vVale() {
  if (!MERC) return sinMundo();
  const g = UI.vale ||= { par: nuevoPar(), r: 0 }, [a, b] = g.par.map(i => MERC.top[i]), fin = g.e != null, gana = a[1] > b[1] ? 0 : 1;
  return `<p>Racha: <strong>${g.r}</strong>. Tu récord: <strong>${yo().vale || 0}</strong>.</p><div class="duelo">${[a, b].map((x, i) => `<button data-a="vale" data-o="${i}" ${fin ? "disabled" : ""} class="${fin ? (i === gana ? "bien" : g.e === i ? "mal" : "") : ""}"><b>${esc(x[0])}</b><span>${esc(PAISN[x[2]] || x[2])}</span>${fin ? `<strong>US$${grande(x[1])}</strong>` : ""}</button>`).join("")}</div>${fin ? `<p role="status" class="idea">${g.e === gana ? "Bien." : "No."} ${esc([a, b][gana][0])} vale ${num(Math.max(a[1], b[1]) / Math.min(a[1], b[1]), 1)} veces lo que ${esc([a, b][1 - gana][0])}.</p><div><button class="b" data-a="valesig">Siguiente</button></div>` : ""}`;
}
const PAISN = { "United States": "Estados Unidos", "Taiwan": "Taiwán", "Saudi Arabia": "Arabia Saudí", "South Korea": "Corea del Sur", "Netherlands": "Países Bajos", "Switzerland": "Suiza", "United Kingdom": "Reino Unido", "Japan": "Japón", "France": "Francia", "Germany": "Alemania", "Canada": "Canadá", "Spain": "España", "Australia": "Australia", "Ireland": "Irlanda", "Denmark": "Dinamarca", "Italy": "Italia", "Brazil": "Brasil", "UAE": "Emiratos Árabes", "United Arab Emirates": "Emiratos Árabes", "Singapore": "Singapur", "Norway": "Noruega", "Sweden": "Suecia", "Belgium": "Bélgica", "Mexico": "México" };

/* Máquina del tiempo */
const nuevaTM = () => ({ y: Math.floor(Math.random() * (ANUALES.length - TURNOS)), v: [10000], el: [] });
const quieto = (g, col) => ANUALES.slice(g.y, g.y + g.el.length).reduce((a, r) => a * (1 + (col ? r[col] : ACT.reduce((s, x) => s + r[x[1]], 0) / ACT.length) / 100), 10000);
let serTM = null;
function vTiempo() {
  const g = UI.tm ||= nuevaTM(), n = g.el.length, fin = n === TURNOS, ult = n ? ANUALES[g.y + n - 1] : null;
  if (!fin) return `<p class="lee">Tienes 10.000 dólares y estás en algún año entre 1928 y 2025. Cada turno pones todo en una cosa o lo repartes. Al final descubres qué época te tocó.</p>
    <div class="entre"><p class="sobre-t">Año ${n + 1} de ${TURNOS}</p><p class="cifra">${usd(g.v.at(-1), 0)}</p></div>
    ${ult ? `<div class="caja"><p style="margin-bottom:8px"><strong>El año pasado</strong> elegiste ${esc(g.el.at(-1).toLowerCase())}. Esto pasó:</p><dl class="tira">${ACT.map(x => `<div><dt>${x[0]}</dt><dd>${signo(ult[x[1]], 0)}</dd></div>`).join("")}</dl></div>` : ""}
    <p><strong>¿Dónde pones el dinero este año?</strong></p><div class="opc dosc">${[...ACT.map(x => x[0]), "Repartido entre los cinco"].map((o, i) => `<button data-a="turno" data-o="${i}">${o}</button>`).join("")}</div>`;
  const a0 = ANUALES[g.y][0], bol = quieto(g, 1), rep = quieto(g, 0), let_ = quieto(g, 2), yo_ = g.v.at(-1);
  const curva = c => ANUALES.slice(g.y, g.y + TURNOS).reduce((a, r) => [...a, a.at(-1) * (1 + r[c] / 100)], [10000]);
  serTM = [[{ n: "Tú", p: g.v }, { n: "Bolsa sin tocar", p: curva(1) }], "Año", [`${a0 - 1}`, ...ANUALES.slice(g.y, g.y + TURNOS).map(r => String(r[0]))], v => usd(v, 0)];
  const cambios = g.el.filter((x, i) => i && x !== g.el[i - 1]).length;
  return `<h2>Viviste de ${a0} a ${a0 + TURNOS - 1}</h2><p class="cifra">${usd(yo_, 0)}</p>${bloqueGrafico(...serTM)}<dl class="datos"><div><dt>Bolsa sin tocar nada</dt><dd>${usd(bol, 0)}</dd></div><div><dt>Repartido entre los cinco</dt><dd>${usd(rep, 0)}</dd></div><div><dt>Letras, lo más tranquilo</dt><dd>${usd(let_, 0)}</dd></div></dl>
    <p class="idea lee">${yo_ >= bol && yo_ >= rep ? "Le ganaste a quedarte quieto. Juega cinco veces más: lo difícil es repetirlo." : `Cambiaste ${cambios} ${cambios === 1 ? "vez" : "veces"} de sitio. Quien no hizo nada quedó mejor que tú, y no tuvo que adivinar.`}</p>
    <ul class="puntos">${ANUALES.slice(g.y, g.y + TURNOS).filter(r => HECHOS[r[0]]).map(r => `<li><strong>${r[0]}</strong>: ${HECHOS[r[0]]}. La bolsa hizo ${signo(r[1], 0)}</li>`).join("")}</ul>
    <div><button class="b" data-a="tmotra">Viajar otra vez</button></div><p class="peq sua">Rentabilidades anuales reales de <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" target="_blank" rel="noopener">Aswath Damodaran, NYU Stern</a>, sin inflación, comisiones ni impuestos.</p>`;
}

/* Bolsa de práctica */
const cartera = () => { const s = Store.uno("sim", "yo"); return { caja: s.caja ?? 10000, pos: s.pos || [], d: s.d }; };
const valorPos = p => p.q * (MERC.emp.find(e => e.s === p.s)?.p || 0);
function vBolsa() {
  if (!MERC) return sinMundo();
  const c = cartera(), tot = c.caja + c.pos.reduce((a, p) => a + valorPos(p), 0), g = (tot / 10000 - 1) * 100;
  return `<div><p class="sobre-t">Tu cartera ficticia</p><p class="cifra">${usd(tot, 0)}</p><p>${signo(g)} desde los 10.000 iniciales${c.d ? `, el ${esc(fechaCorta(c.d))}` : ""}. Te quedan ${usd(c.caja, 0)} sin invertir.</p></div>
  ${c.pos.length ? `<ul class="lis">${c.pos.map(p => { const e = MERC.emp.find(x => x.s === p.s), v = valorPos(p); return `<li class="lin"><span class="c"><b>${esc(e?.n || p.s)}</b><span>Pagaste ${usd(p.c, 0)}, vale ${usd(v, 0)}${p.w ? `. «${esc(p.w)}»` : ""}</span></span>${signo((v / p.c - 1) * 100)}<button class="b sec min" data-a="vende" data-id="${esc(p.s)}">Vender</button></li>`; }).join("")}</ul>` : ""}
  <form data-f="simcompra" class="caja stack"><h2>Comprar</h2><div class="campos"><label>Empresa<select name="s">${MERC.emp.map(e => `<option value="${esc(e.s)}" ${UI.borr.simcompra?.s === e.s ? "selected" : ""}>${esc(e.n)}</option>`).join("")}</select></label><label>Cantidad en dólares<input name="v" inputmode="decimal" required value="${enc("simcompra", "v")}"></label></div><label>¿Por qué crees que valdrá más dentro de cinco años?<input name="w" required maxlength="140" value="${enc("simcompra", "w")}"></label><button class="b">Comprar con dinero ficticio</button></form>
  <p class="lee">Los precios cambian con cada edición. La regla del juego: escribe tu razón antes de comprar y vuelve a leerla antes de vender. Si la razón sigue en pie, el precio de hoy no es motivo.</p>${c.pos.length ? `<div><button class="b txt" data-a="simcero">${UI.seguro === "sim" ? "¿Seguro? Empezar de cero" : "Empezar de cero"}</button></div>` : ""}`;
}
V.juego = id => { const j = { tiempo: ["Máquina del tiempo", vTiempo], bolsa: ["Bolsa de práctica", vBolsa], vale: ["¿Cuál vale más?", vVale] }[id]; return j ? `<div class="pag stack-g"><header class="stack"><p class="miga"><a href="#juegos">Aprender jugando</a></p><h1>${j[0]}</h1></header>${j[1]()}</div>` : perdido(); };
