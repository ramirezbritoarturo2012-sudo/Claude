// La edición del día, los mercados y las empresas. Todo sale de archivos propios en ediciones/
let MERC = null, EDS = [], ED = {}, cargaMundo = "cargando";
const leeJSON = async f => { const r = await fetch(f, { cache: "no-cache" }); if (!r.ok) throw new Error(f); return r.json(); };
async function abreMundo() {
  try {
    [MERC, EDS] = await Promise.all([leeJSON("ediciones/mercado.json"), leeJSON("ediciones/index.json")]);
    EDS.sort().reverse(); ED[EDS[0]] = await leeJSON(`ediciones/${EDS[0]}.json`); cargaMundo = "listo";
  } catch { cargaMundo = "error"; }
}
const traeEd = d => { if (ED[d] || ED["_" + d]) return; ED["_" + d] = 1; leeJSON(`ediciones/${d}.json`).then(j => { ED[d] = j; refresca(); }).catch(() => { ED["_" + d] = 2; refresca(); }); };
const edHoy = () => ED[EDS[0]];
const fresca = () => EDS[0] >= masDias(hoy(), -1);            // la edición se escribe de madrugada en UTC

/* Fotos: las fijas están en FOTOS; cada edición puede traer las suyas en «fotos» */
const datoFoto = k => FOTOS[k] || Object.values(ED).map(e => e?.fotos?.[k]).find(Boolean);
const imagen = (k, cls = "") => { const f = datoFoto(k); return f ? `<img class="${cls}" src="img/${esc(k)}.jpg" width="${f[4]}" height="${f[5]}" alt="${esc(f[0])}" loading="lazy" decoding="async">` : ""; };
const foto = (k, cls = "") => { const f = datoFoto(k); return f ? `<figure class="foto ${cls} ${f[5] > f[4] ? "alta" : ""}">${imagen(k)}<figcaption>${esc(f[0])}. <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f[3])}" target="_blank" rel="noopener">Foto: ${esc(f[1])}, ${esc(f[2])}</a></figcaption></figure>` : ""; };

const signo = (v, dec = 2) => v == null ? '<span class="sua">sin dato</span>' : `<span class="num ${v > 0 ? "mas" : v < 0 ? "men" : ""}">${v > 0 ? "▲ " : v < 0 ? "▼ " : ""}${num(Math.abs(v), dec)} %</span>`;
const usd = (v, dec = 2) => `US$${num(v, dec)}`;
// 4958 (miles de millones) → «4,96 billones»
const grande = b => b >= 1000 ? `${num(b / 1000, 2)} billones` : `${num(b)} mil millones`;
const chispa = h => { const p = h.slice(-13).map(x => x[1]); if (p.length < 3) return ""; const a = Math.min(...p), b = Math.max(...p), y = v => 26 - 24 * (v - a) / (b - a || 1); return `<svg class="chi ${p.at(-1) >= p[0] ? "sube" : "baja"}" viewBox="0 0 84 28" width="84" height="28" aria-hidden="true"><path d="${p.map((v, i) => `${i ? "L" : "M"}${(i * 84 / (p.length - 1)).toFixed(1)} ${y(v).toFixed(1)}`).join("")}"/></svg>`; };
const idEmp = s => s.replace(/[^A-Za-z0-9]/g, "-"), emp = id => MERC?.emp.find(e => idEmp(e.s) === id);

const portadaEd = (e, h = "h2") => `<a class="portada" href="#portada-${e.id}">${imagen(e.historia.foto)}<div class="portada-t"><${h}>${esc(e.historia.t)}</${h}><p>${esc(e.historia.b)}</p></div></a>`;
const tarjNot = n => `<article class="not ${n.foto ? "" : "sinf"}">${n.foto ? foto(n.foto) : ""}<div><p class="et">${esc(n.s)}</p><h3>${esc(n.t)}</h3><p>${esc(n.x)}</p><p class="tuyo"><strong>Para tu dinero:</strong> ${esc(n.m)}</p><p class="peq">${n.fu.map(f => enlace(f[1], f[0])).join(", ")}</p></div></article>`;
const tiras = e => `<dl class="tira">${e.ind.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])} ${signo(x[2])}</dd></div>`).join("")}</dl><p class="peq sua">${enlace(e.ifu[1], e.ifu[0])}. ${esc(e.hora)}.</p>`;
const sinMundo = () => cargaMundo === "cargando" ? '<p role="status">Abriendo la edición…</p>' : `<div class="caja stack"><p>No pude abrir la edición de hoy. Comprueba tu conexión.</p><div><button class="b" data-a="mundo">Volver a intentar</button></div></div>`;

V.mundo = () => {
  const e = edHoy(); if (!e || !MERC) return `<div class="pag stack-g"><h1>Mundo</h1>${sinMundo()}</div>`;
  const secs = [...new Set(e.not.map(n => n.s))], s = secs.includes(UI.sec) ? UI.sec : "";
  return `<div class="pag stack-g"><header class="entre"><h1>El dinero en el mundo</h1><span class="sua">Edición del ${esc(fechaLarga(e.id))}</span></header>
  ${portadaEd(e)}
  <section class="stack"><h2>Los mercados</h2>${tiras(e)}</section>
  <section class="stack"><div class="entre"><h2>Noticias</h2></div><div class="chips" role="group" aria-label="Sección"><button data-a="sec" data-id="" aria-pressed="${!s}">Todas</button>${secs.map(x => `<button data-a="sec" data-id="${esc(x)}" aria-pressed="${s === x}">${esc(x)}</button>`).join("")}</div>${e.not.filter(n => !s || n.s === s).map(tarjNot).join("")}</section>
  ${e.nuevo ? `<section class="caja stack lee"><p class="sobre-t">Aprende una palabra</p><h2>${esc(e.nuevo.t)}</h2><p>${esc(e.nuevo.x)}</p></section>` : ""}
  <section class="stack"><h2>Cuánto vale cada empresa</h2><p class="lee">Toca una para ver cómo gana dinero y qué ha pasado con ella en diez años.</p><div class="scroll alto"><table class="emp"><thead><tr><th>Empresa</th><th>Valor</th><th>Precio</th><th>Hoy</th><th>Un año</th><th class="solo-a">Doce meses</th></tr></thead><tbody>${MERC.emp.map(x => `<tr><td><a href="#empresa-${idEmp(x.s)}">${esc(x.n)}</a></td><td>${grande(x.cap)}</td><td>${usd(x.p)}</td><td>${signo(x.d)}</td><td>${signo(x.a, 0)}</td><td class="solo-a">${chispa(x.h)}</td></tr>`).join("")}</tbody></table></div><p class="peq sua">En dólares. Un billón son un millón de millones. Datos de <a href="https://companiesmarketcap.com" target="_blank" rel="noopener">CompaniesMarketCap</a>, ${esc(horaMerc())}. Pueden llevar retraso.</p></section>
  <section class="stack"><h2>Cripto</h2><dl class="tira">${MERC.cri.map(x => `<div><dt>${esc(x[0])}</dt><dd>${usd(x[1])} ${signo(x[2])}</dd></div>`).join("")}</dl><p class="peq sua"><a href="https://www.coingecko.com" target="_blank" rel="noopener">CoinGecko</a>, cambio en 24 horas. No producen beneficios: solo valen lo que otro quiera pagar.</p></section>
  <section class="stack lee"><h2>Trading: la verdad completa</h2>${foto("bolsa")}<p>Hacer trading es comprar y vender en minutos, horas o días para ganar con el cambio de precio. Al otro lado de cada operación hay alguien, y a menudo es un programa que decide en milésimas de segundo.</p><p>Un estudio siguió a todas las personas que empezaron con futuros en Brasil entre 2013 y 2015. De quienes insistieron más de 300 días, <strong>el 97 % perdió</strong> y solo el 1,1 % ganó más que el salario mínimo. ${enlace("https://econpapers.repec.org/RePEc:spa:wpaper:2019wpecon47", "Fuente")}</p><p>Aprende cómo funciona, con dinero que no existe. Si algún día quieres probar con el real, que sea después de meses de resultados anotados y con lo que puedas perder entero.</p><div class="fila"><a class="b" href="#juego-bolsa">Abrir la bolsa de práctica</a><a class="b sec" href="#juego-tiempo">Jugar a la Máquina del tiempo</a></div></section>
  ${noticias()}
  ${EDS.length > 1 ? `<section class="stack"><h2>Ediciones anteriores</h2><ul class="lis">${EDS.slice(1).map(d => `<li><a href="#edicion-${d}"><span class="c"><b>${esc(fechaLarga(d))}</b></span></a></li>`).join("")}</ul></section>` : ""}</div>`;
};
const horaMerc = () => new Date(MERC.t).toLocaleString("es", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
const deFecha = (d, f) => { if (!/^\d{4}-\d\d-\d\d$/.test(d) || (EDS.length && !EDS.includes(d))) return perdido(); if (ED[d]) return f(ED[d]); if (EDS.length) traeEd(d); return `<div class="pag stack-g">${ED["_" + d] === 2 ? "<p>No pude abrir esta edición.</p>" : sinMundo()}</div>`; };
V.edicion = d => deFecha(d, e => `<div class="pag stack-g"><header class="stack"><p class="miga"><a href="#mundo">Mundo</a></p><h1>Edición del ${esc(fechaLarga(d))}</h1></header>${portadaEd(e)}${tiras(e)}<section>${e.not.map(tarjNot).join("")}</section></div>`);
V.portada = d => deFecha(d, e => { const h = e.historia, leida = blo("mundo", d); return `<article class="pag stack-g"><header class="stack lee"><p class="miga"><a href="#mundo">Mundo</a>, ${esc(fechaLarga(d))}</p><h1>${esc(h.t)}</h1><p class="idea">${esc(h.b)}</p></header>${foto(h.foto, "grande")}
  ${h.cif?.length ? `<dl class="tres-d">${h.cif.map(c => `<div><dt>${esc(c[1])}</dt><dd>${esc(c[0])}</dd></div>`).join("")}</dl>` : ""}
  ${h.cap.map((c, i) => `<section class="lee stack"><h2>${esc(c[0])}</h2><p>${esc(c[1])}</p></section>${h.fotos2?.[i] ? foto(h.fotos2[i]) : ""}`).join("")}
  <div class="fila"><button class="b" data-a="leidaed" data-id="${d}" ${leida ? "disabled" : ""}>${leida ? "Leída" : "Marcar como leída"}</button><button class="b sec" data-a="hablar" data-t="${esc(`Acabo de leer: «${h.t}». Hazme tres preguntas para comprobar si entendí la lección de negocio.`)}">Ponme a prueba</button></div>
  <section class="stack"><h2>Fuentes</h2>${lisFuentes(h.fu.map(f => ({ t: f[0], u: f[1] })))}</section></article>`; });

let serEmp = null;
V.empresa = id => {
  if (!MERC) return `<div class="pag">${sinMundo()}</div>`;
  const e = emp(id), i = e && EMPRESAS[e.s]; if (!i) return perdido();
  const h = e.h, m10 = h.length > 118, x = m10 ? e.p / h[0][1] : 0, p0 = h.length > 1 ? Math.min(...h.slice(1).map((v, k) => v[1] / Math.max(...h.slice(0, k + 1).map(z => z[1])) - 1)) * 100 : 0;
  serEmp = h.length > 5 ? [[{ n: "Precio de la acción en dólares", p: h.map(v => v[1]) }], "Mes", h.map(v => v[0]), usd] : null;
  return `<article class="pag stack-g"><header class="stack"><p class="miga"><a href="#mundo">Mundo</a></p><h1>${esc(e.n)}</h1><p class="idea">${esc(i[1])}. ${esc(i[0])}.</p></header>${i[4] ? foto(i[4]) : ""}
  <dl class="tres-d"><div><dt>Vale en total</dt><dd>${grande(e.cap)}</dd></div><div><dt>Una acción</dt><dd>${usd(e.p)}</dd></div><div><dt>Hoy</dt><dd>${signo(e.d)}</dd></div><div><dt>Un año</dt><dd>${signo(e.a, 0)}</dd></div></dl>
  <section class="lee stack"><h2>Cómo gana dinero</h2><p>${esc(i[2])}</p><p class="nota"><strong>Qué aprender:</strong> ${esc(i[3])}</p></section>
  ${serEmp ? `<section class="stack"><h2>${m10 ? "Diez años de precio" : "Su precio en bolsa"}</h2>${bloqueGrafico(...serEmp)}<p class="lee">${m10 ? `1.000 dólares puestos en ${esc(fechaMes(h[0][0]))} serían hoy unos ${usd(1000 * x, 0)}, sin contar dividendos. ` : ""}En su peor caída de este periodo perdió un ${num(-p0)} % desde el máximo${p0 < -30 ? ", y había que aguantarla sin vender" : ""}.</p><p class="peq sua">Miras una empresa que hoy es famosa. Las que quebraron no salen en esta lista, y por eso el pasado siempre parece más fácil de lo que fue.</p></section>` : `<p class="nota lee">Lleva muy poco tiempo en bolsa. No hay historia suficiente para sacar conclusiones.</p>`}
  <div class="fila">${i[5] ? `<a class="b" href="#historia-${i[5]}">Leer la historia de quien la construyó</a>` : ""}<a class="b sec" href="#juego-bolsa">Practicar con dinero ficticio</a></div><p class="peq sua">Información para aprender, no una recomendación de compra.</p></article>`;
};
const fechaMes = s => aFecha(s + "-15").toLocaleDateString("es", { month: "long", year: "numeric" });
