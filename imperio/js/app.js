// Vistas, rutas y acciones
const ICO = {
  dinero: '<path d="M3 7h18v12H3zM3 7l3-3h12l3 3M12 10.500v5M10 11.500h3a1 1 0 0 1 0 2h-2a1 1 0 0 0 0 2h3"/>', generar: '<path d="M12 21v-9M12 12C12 7 8 5 4 5c0 4 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 7-8 7"/>', mundo: '<path d="M4 4h13v16H6a2 2 0 0 1-2-2zM17 8h3v10a2 2 0 0 1-2 2M7 8h7M7 12h7M7 16h4"/>',
  rutina: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2"/>', juegos: '<path d="M4 4h16v16H4zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>',
  hoy: '<path d="M4 21V9l8-6 8 6v12M9 21v-7h6v7"/>', historias: '<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM18 20h2V8M8 9h6M8 13h6"/>', academia: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V17c3 2.5 9 2.5 12 0v-5.500M22 9v6"/>',
  herramientas: '<path d="M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>', gimnasio: '<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>', mentor: '<path d="M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5"/>',
  imperio: '<path d="M3 21h18M5 21V11h5v10M10 21V4h6v17M16 21v-8h4v8M13 8h.01M13 12h.01M13 16h.01"/>', pais: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', fuentes: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>', mas: '<path stroke-width="4" d="M5 12h.01M12 12h.01M19 12h.01"/>'
};
const SECC = [["hoy", "Hoy"], ["dinero", "Dinero"], ["generar", "Generar"], ["mundo", "Mundo"], ["academia", "Aprender"], ["rutina", "Tu rutina", 1], ["historias", "Historias", 1], ["juegos", "Juegos", 1], ["mentor", "Mentor", 1], ["imperio", "Mi imperio", 1], ["gimnasio", "Gimnasio mental", 1], ["herramientas", "Calculadoras", 1], ["pais", "Tu país", 1], ["fuentes", "Fuentes", 1], ["mas", "Más", 2]];
const FPISTA = { mente: "ajedrez", aprender: "biblioteca", dinero: "libro", invertir: "bolsa2", elite: "empire", negocio: "taller", ganar: "manos", carrera: "universidad", legado: "carnegie2", mundo: "barco" };
const VISTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>';
const LECC = PISTAS.flatMap(p => p.mods.flatMap((m, i) => m.ls.map((l, j) => ({ ...l, id: `${p.id}-${i + 1}-${j + 1}`, par: l.p, p, m, i }))));
const LMAP = Object.fromEntries(LECC.map(l => [l.id, l]));
// Orden recomendado: primero la base de todas las pistas, después el segundo módulo…
const ORDEN = [0, 1, 2].flatMap(i => LECC.filter(l => l.i === i));
const hechos = p => LECC.filter(l => l.p === p && Store.hay("les", l.id)).map(l => l.id);
const INICIO = "2026-12-22", PASOS = [1, 3, 7, 16, 35, 90];
const mezcla = (arr, sem) => arr.map((x, i) => [[...(sem + i)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

const UI = { borr: {}, tools: {}, modo: "mentor", web: false, numeros: false, quiz: {}, buscar: "" };
const enc = (f, k) => esc(UI.borr[f]?.[k] ?? "");
const enlace = (u, t) => /^https:\/\//.test(u || "") ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t);
const lisFuentes = fs => `<ul class="fu">${fs.map(f => `<li>${enlace(f.u, f.t)}${f.u ? "" : " (libro)"}</li>`).join("")}</ul>`;
const claves = ks => lisFuentes(ks.map(k => FUENTES[k]));
let tAviso; const avisa = t => { const a = $("#aviso"); a.textContent = t; a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => a.hidden = true, 3800); };
const marcaDia = k => { if (!Store.uno("dias", hoy())[k]) Store.pon("dias", hoy(), { [k]: 1 }); };

/* Historia del día */
const nDia = d => Math.max(0, difDias(INICIO, d));
const idHistoria = d => { const n = nDia(d); return n < HISTORIAS.length || !Store.hay("historias", d) ? HISTORIAS[n % HISTORIAS.length].id : d; };
const laHistoria = id => {
  const h = HISTORIAS.find(x => x.id === id); if (h || !Store.hay("historias", id)) return h;
  const g = Store.uno("historias", id); return { ...g, id, ia: 1, t: JSON.parse(g.tj), f: JSON.parse(g.fj), cap: g.capj ? JSON.parse(g.capj) : null };
};

/* Vistas */
V.hoy = () => {
  const d = hoy(), h = laHistoria(idHistoria(d)), ok = listo(), e = estadoDinero(), ed = edHoy(), r = racha(), m = misHoy(), n = RUTINA.filter(b => blo(b[0])).length, rep = porRepasar().length;
  return `<div class="pag stack-g">
  <div class="inicio"><section class="panel stack">${ok ? `<p class="sobre-t">Hoy puedes gastar</p><h1 class="cifra ${e.quedaHoy < 0 ? "men" : ""}">${dinero(e.quedaHoy)}</h1>${barra(e.gHoy, e.topeHoy, "Gastado hoy")}<p>Te quedan ${dinero(e.quedaMes)} para gastar en ${e.per.quedan} ${e.per.quedan === 1 ? "día" : "días"}.</p><div class="fila"><a class="b claro" href="#dinero">Anotar un gasto</a></div>`
    : `<h1>Con 7.000 al mes, este es tu plan</h1><dl class="lisob">${["g", "c", "s", "i", "a"].map(k => `<div><dt>${SOBRES[k].n}</dt><dd>${dinero(e.v[k])}</dd></div>`).join("")}</dl><p>Máximo para gastar: ${dinero(Math.floor(e.v.g / e.per.dias))} al día. El resto te protege, crece o se convierte en tu primer negocio.</p><div class="fila"><a class="b claro" href="#dinero">Poner mis números</a></div>`}</section>
    ${ed ? portadaEd(ed) : `<div class="caja">${sinMundo()}</div>`}</div>
  <section class="stack"><div class="entre"><h2>${n === RUTINA.length ? "Día completo" : "Tu día"}</h2><span class="sua">${r > 1 ? `${r} días seguidos` : esc(fechaLarga(d))}</span></div>${pasosRutina(true)}<div class="fila"><button class="b" data-a="reloj">${n ? "Seguir mi día" : "Empezar mi día"}</button><a href="#rutina">Ver la rutina completa</a>${rep ? `<a href="#gimnasio">${rep} ${rep === 1 ? "repaso" : "repasos"} por hacer</a>` : ""}</div></section>
  ${m ? tarjMision(m) : ""}
  ${tarjPildora(nDia(d) + (UI.pil || 0))}
  <section class="stack"><h2>La historia de hoy</h2><a class="vida" href="#historia-${h.id}">${imagen(h.id)}<div><h3>${esc(h.n)}</h3><p class="idea">${esc(h.o)}.</p><p>${esc((RELATOS[h.id]?.r[0] || h.cap?.[0] || h.t[0])[1]).slice(0, 260)}…</p><span class="b sec">Leer la historia completa</span></div></a></section>
  ${ed ? `<section class="stack"><div class="entre"><h2>Lo que mueve el dinero hoy</h2><a href="#mundo">Todas las noticias</a></div>${tiras(ed)}${ed.not.slice(0, 3).map(tarjNot).join("")}</section>` : ""}</div>`;
};

function noticias() {
  const d = hoy(), n = Store.uno("noticias", d), auto = Store.uno("perfil", "yo").auto, previas = Store.items("noticias").filter(x => x.id !== d && x.items).sort((a, b) => b.id.localeCompare(a.id));
  let cuerpo;
  if (UI.carga === "noticias") cuerpo = `<p role="status">Claude está buscando y contrastando las noticias de hoy. Suele tardar uno o dos minutos.</p><button class="b sec" data-a="para">Detener</button>`;
  else if (n.items) cuerpo = listaNoticias(n.items) + `<div class="fila" style="margin-top:14px"><button class="b sec min" data-a="noticias">Buscar otra vez</button></div>`;
  else if (!IA.lista) cuerpo = `<p class="sua">Conectando con Claude…</p>`;
  else if (!IA.s) cuerpo = `<p>Las noticias en vivo las busca Claude cuando abres la app en claude.ai con tu cuenta. El resto funciona aquí igual.</p>`;
  else if (!IA.web) cuerpo = `<p>Esta sesión no permite buscar en la web, así que no hay noticias. Prefiero no mostrarte nada a inventarlo.</p>`;
  else cuerpo = `<p>La edición se renueva cada mañana. Si quieres algo de este momento, Claude busca en la web cinco noticias: cómo alguien construyó su empresa, mercados, inteligencia artificial, América Latina y España, y una alerta de estafa. Cada una llega con su enlace.</p><button class="b" data-a="noticias">Buscar las noticias de hoy</button>`;
  return `<section class="stack" aria-labelledby="t-not"><div class="entre"><h2 id="t-not">Buscar noticias ahora mismo</h2>${n.items ? `<span class="et">Buscadas por Claude</span>` : ""}</div>${UI.error === "noticias" ? `<p class="nota al">${esc(UI.msj)}</p>` : ""}<div>${cuerpo}</div>
    ${IA.s && IA.web ? `<label class="tog"><input type="checkbox" data-c="auto" ${auto ? "checked" : ""}><span>Buscar solas al abrir la app si falta la edición del día</span></label>` : ""}
    ${previas.length ? `<details><summary>Días anteriores</summary>${previas.slice(0, 14).map(p => `<h3 style="margin-top:12px">${esc(fechaLarga(p.id))}</h3>${listaNoticias(p.items)}`).join("")}</details>` : ""}</section>`;
}
const listaNoticias = it => it.map(x => `<article class="not"><p class="et">${esc(x.tema)}${x.fecha ? `, ${esc(x.fecha)}` : ""}</p><h3>${esc(x.titular)}</h3><p>${esc(x.resumen)}</p><p><strong>Qué aprendes:</strong> ${esc(x.leccion)}</p><p class="et">${enlace(x.url, x.fuente || host(x.url))}${x.ok ? "" : ". Enlace sin confirmar: ábrelo antes de fiarte."}</p></article>`).join("");

V.historias = () => {
  const hoyId = idHistoria(hoy()), propias = Store.items("historias").sort((a, b) => b.id.localeCompare(a.id)), leidas = yo().leidas || [];
  const fila = h => `<li><a href="#historia-${h.id}" class="${leidas.includes(h.id) ? "si" : ""}"><span class="marca-ok">${VISTO}</span><span class="c"><b>${esc(h.n)}</b><span>${esc(h.o)}</span></span></a></li>`;
  return `<div class="pag stack-g"><header class="stack"><h1>Cómo lo hicieron</h1><p class="lee">Cuarenta fortunas y dos fraudes, contados de principio a fin. ${leidas.length} de ${HISTORIAS.length} leídas.</p></header>
  <div class="rej retratos">${HISTORIAS.map(h => `<a class="tar" href="#historia-${h.id}">${imagen(h.id)}<span class="tar-t"><b>${esc(h.n)}</b><span>${esc(h.o)}</span>${h.id === hoyId ? '<span class="num">La de hoy</span>' : leidas.includes(h.id) ? '<span class="num mas">Leída</span>' : ""}</span></a>`).join("")}</div>
  <section class="caja stack"><h2>Investigar a otra persona</h2>${UI.error === "historia" ? `<p class="nota al">${esc(UI.msj)}</p>` : ""}${UI.carga === "historia" ? '<p role="status">Claude está investigando y contrastando fuentes. Suele tardar uno o dos minutos.</p><button class="b sec" data-a="para">Detener</button>' : `<form data-f="historia" class="stack"><label>Nombre <span class="sua">(déjalo vacío para una sorpresa)</span><input name="n" maxlength="80" value="${enc("historia", "n")}" autocomplete="off"></label><button class="b" ${IA.s && IA.web ? "" : "disabled"}>Investigar con Claude</button></form>${IA.lista && !(IA.s && IA.web) ? '<p class="peq sua">Disponible al abrir la app en claude.ai con búsqueda web.</p>' : ""}`}</section>
  ${propias.length ? `<section class="stack"><h2>Investigadas por Claude</h2><ul class="lis">${propias.map(fila).join("")}</ul></section>` : ""}</div>`;
};
V.historia = id => {
  const h = laHistoria(id); if (!h) return perdido();
  const leida = (yo().leidas || []).includes(id), R = RELATOS[id], cap = R?.r || h.cap || [], fs = [2, 3, 4].map(k => id + k).filter(datoFoto), q = UI.quiz["d-" + id], corte = Math.max(1, cap.length - 1);
  const juego = R ? `<section class="caja stack lee"><p class="sobre-t">¿Qué habrías hecho?</p><h2>${esc(R.d[0])}</h2><div class="opc">${R.d[1].map((o, i) => `<button data-a="decide" data-id="d-${id}" data-o="${i}" ${q != null ? "disabled" : ""} class="${q == null ? "" : i === R.d[2] ? "bien" : q === i ? "mal" : ""}">${esc(o)}</button>`).join("")}</div>${q != null ? `<p role="status">${esc(R.d[3])}</p>` : ""}</section>` : "";
  return `<article class="pag stack-g"><header class="stack lee"><p class="miga"><a href="#historias">Historias</a></p><h1>${esc(h.n)}</h1><p class="idea">${esc(h.o)}.</p><p class="sua">${esc(h.p)}. ${esc(h.s)}.${h.ia ? " Historia investigada por Claude: revisa las fuentes." : ""}</p></header>
  ${foto(id, "grande")}
  ${cap.map((c, i) => `${i === corte ? juego : ""}<section class="lee stack"><h2>${esc(c[0])}</h2><p>${esc(c[1])}</p></section>${i % 2 && fs[(i - 1) / 2] ? foto(fs[(i - 1) / 2]) : ""}`).join("")}
  <section class="stack lee"><h2>${cap.length ? "Fechas y cifras" : "Paso a paso"}</h2><ol class="crono">${h.t.map(x => `<li><b>${esc(x[0])}</b><p>${esc(x[1])}</p></li>`).join("")}</ol></section>
  <section class="stack lee"><h2>${h.mal ? "Qué falló" : "Qué puedes copiar"}</h2><ul>${h.c.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>
  <section class="nota al lee"><h3>Lo que el relato no cuenta</h3><p>${esc(h.ojo)}</p></section>
  <section class="nota lee"><h3>Hazlo tú</h3><p>${esc(h.haz)}</p></section>
  <div class="fila"><button class="b" data-a="leida" data-id="${esc(id)}" ${leida ? "disabled" : ""}>${leida ? "Leída" : "Marcar como leída"}</button><button class="b sec" data-a="hablar" data-t="Quiero analizar la historia de ${esc(h.n)}. ¿Qué parte fue decisión suya y qué parte fue contexto o suerte?">Analizar con el mentor</button></div>
  <section class="stack"><h2>Fuentes</h2>${lisFuentes([...h.f.map(f => ({ t: f[0], u: f[1] })), ...(R?.w ? [{ t: "Wikipedia, artículo completo", u: R.w }] : [])])}</section></article>`;
};

V.academia = () => {
  const q = UI.buscar.trim(), sig = ORDEN.find(l => !Store.hay("les", l.id));
  return `<div class="pag stack-g"><header class="stack"><h1>Aprender</h1><p class="lee">Diez pistas, treinta módulos, noventa lecciones. Cada lección se abre en tres subtemas, y cada subtema en otros tres, hasta donde quieras llegar.</p>${sig ? `<p><a class="b" href="#leccion-${sig.id}">Seguir: ${esc(sig.n)}</a></p>` : ""}<div class="fila"><a href="#juegos">Aprender jugando</a><a href="#historias">Historias completas</a><a href="#gimnasio">Gimnasio mental</a><a href="#herramientas">Calculadoras</a></div></header>
  <label>Buscar un tema<input type="search" data-b="buscar" value="${esc(q)}" placeholder="Por ejemplo, impuestos" autocomplete="off"></label><div id="res">${resultados()}</div></div>`;
};
const norma = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function resultados() {
  const q = norma(UI.buscar.trim());
  if (q.length > 1) { const r = LECC.filter(l => norma([l.n, l.idea, l.m.n, l.p.n, ...l.ramas].join(" ")).includes(q)); return r.length ? `<ul class="lis">${r.map(filaLec).join("")}</ul>` : `<p>No hay lecciones con «${esc(UI.buscar)}». Pregúntale al <a href="#mentor">mentor</a>.</p>`; }
  return `<div class="rej">${PISTAS.map(p => { const n = hechos(p).length; return `<a class="tar" href="#academia-${p.id}">${imagen(FPISTA[p.id])}<span class="tar-t"><b>${esc(p.n)}</b><span>${esc(p.d)}</span><span class="num">${n} de 9 lecciones</span></span></a>`; }).join("")}</div>`;
}
const filaLec = l => `<li><a href="#leccion-${l.id}" class="${Store.hay("les", l.id) ? "si" : ""}"><span class="marca-ok">${VISTO}</span><span class="c"><b>${esc(l.n)}</b><span>${esc(l.idea)}</span></span></a></li>`;
V.pista = id => {
  const p = PISTAS.find(x => x.id === id); if (!p) return perdido();
  return `<div class="pag stack-g"><header class="stack"><p class="miga"><a href="#academia">Academia</a></p><h1>${esc(p.n)}</h1><p class="lee">${esc(p.d)}. ${hechos(p).length} de 9 lecciones terminadas.</p></header>${foto(FPISTA[id])}${p.mods.map((m, i) => `<section class="stack"><h2>${esc(m.n)}</h2><ul class="lis">${LECC.filter(l => l.p === p && l.i === i).map(filaLec).join("")}</ul></section>`).join("")}</div>`;
};
function quiz(l, repaso) {
  const e = UI.quiz[l.id], ops = mezcla(l.q.o.map((t, i) => ({ t, i })), l.id);
  return `<p class="idea" style="margin-bottom:14px">${esc(l.q.t)}</p><div class="opc">${ops.map(o => `<button data-a="${repaso ? "repasa" : "responde"}" data-id="${l.id}" data-o="${o.i}" ${e != null ? "disabled" : ""} class="${e == null ? "" : o.i === 0 ? "bien" : e === o.i ? "mal" : ""}">${esc(o.t)}</button>`).join("")}</div>${e != null ? `<p style="margin-top:14px" role="status"><strong>${e === 0 ? "Correcto." : "No es esa."}</strong> ${esc(l.q.w)}</p>` : ""}`;
}
V.leccion = id => {
  const l = LMAP[id]; if (!l) return perdido();
  const hecha = Store.hay("les", id), sig = ORDEN.find(x => x.id !== id && !Store.hay("les", x.id));
  return `<article class="pag stack-g"><header class="stack lee"><p class="miga"><a href="#academia">Academia</a> / <a href="#academia-${l.p.id}">${esc(l.p.n)}</a> / ${esc(l.m.n)}</p><h1>${esc(l.n)}</h1><p class="idea">${esc(l.idea)}</p></header>
  <section class="lee">${l.par.map(t => `<p>${esc(t)}</p>`).join("")}</section>
  <section class="nota lee"><h3>Con números o en la vida real</h3><p>${esc(l.ej)}</p></section>
  <section class="stack lee"><h2>Hazlo hoy</h2><p>${esc(l.haz)}</p></section>
  <section class="caja lee"><h2 style="margin-bottom:12px">Compruébalo</h2>${quiz(l)}${UI.quiz[id] != null || hecha ? `<div class="fila" style="margin-top:18px"><strong>${hecha ? "Lección terminada." : ""}</strong>${sig ? `<a class="b" href="#leccion-${sig.id}">Siguiente: ${esc(sig.n)}</a>` : '<a class="b" href="#hoy">Volver a hoy</a>'}</div>` : ""}</section>
  <section class="stack"><h2>Baja un nivel más</h2><p class="lee">Claude investiga cada subtema en la web y te lo explica con fuentes. Se guarda para siempre.</p><ul class="lis">${l.ramas.map((r, i) => filaRama(`${id}-${i}`, r)).join("")}</ul>
  <div><button class="b sec" data-a="hablar" data-t="Quiero profundizar en la lección «${esc(l.n)}». Hazme una pregunta para comprobar si la entendí.">Conversar con el mentor</button></div></section>
  <section class="stack"><h2>Fuentes</h2>${claves(l.f)}</section></article>`;
};
const filaRama = (id, t) => `<li><a href="#rama-${id}" class="${Store.hay("ramas", id) ? "si" : ""}"><span class="marca-ok">${VISTO}</span><span class="c"><b>${esc(t)}</b><span>${Store.hay("ramas", id) ? "Guardado" : "Sin explorar"}</span></span></a></li>`;
function datosRama(id) {
  const s = id.split("-"), l = LMAP[s.slice(0, 3).join("-")]; if (!l || s.length < 4) return null;
  const cam = [l.n]; let t = l.ramas[s[3]], pad = `leccion-${l.id}`;
  for (let k = 4; k < s.length; k++) { cam.push(t); const a = s.slice(0, k).join("-"); pad = `rama-${a}`; t = (Store.uno("ramas", a).sub || [])[s[k]]; }
  return t ? { t, l, cam, pad } : null;
}
V.rama = id => {
  const r = datosRama(id); if (!r) return perdido();
  const g = Store.uno("ramas", id), act = UI.carga === "rama-" + id;
  return `<article class="pag stack-g"><header class="stack lee"><p class="miga"><a href="#${r.pad}">${esc(r.cam.at(-1))}</a></p><h1>${esc(r.t)}</h1><p class="sua">${esc([r.l.p.n, r.l.m.n, ...r.cam].join(" / "))}</p></header>${UI.error === "rama-" + id ? `<p class="nota al">${esc(UI.msj)}</p>` : ""}
  ${g.txt ? `<section class="lee">${md(g.txt)}</section>${g.sub?.length ? `<section class="stack"><h2>Sigue bajando</h2><ul class="lis">${g.sub.map((t, i) => filaRama(`${id}-${i}`, t)).join("")}</ul></section>` : ""}<section class="stack"><h2>Fuentes consultadas</h2>${g.fs?.length ? lisFuentes(g.fs) : "<p>Claude respondió sin enlaces. Trata las cifras con cautela.</p>"}<p class="peq sua">Escrito por Claude el ${esc(fechaCorta(g.d))}. Puede contener errores.</p><div><button class="b sec min" data-a="rama" data-id="${id}">Investigar otra vez</button></div></section>`
    : act ? `<section class="lee" id="flujo" aria-live="off"><p>Claude está investigando…</p></section><div><button class="b sec" data-a="para">Detener</button></div>`
    : `<section class="stack lee"><p>Esta lección se crea a petición tuya: qué es, cómo funciona, un ejemplo con números, errores comunes y qué hacer.</p>${IA.s ? `<button class="b" data-a="rama" data-id="${id}">Investigar este subtema</button>` : `<p class="nota">${IA.lista ? "Abre la app en claude.ai con tu cuenta para que Claude pueda investigar." : "Conectando con Claude…"}</p>`}</section>`}</article>`;
};

V.herramientas = () => `<div class="pag stack-g"><header class="stack"><h1>Calculadoras</h1><p class="lee">Cambia los números y mira qué pasa. Aquí se entrena la intuición.</p></header><ul class="lis pistas">${TOOLS.map(t => `<li><a href="#herramienta-${t.id}"><span class="c"><b>${esc(t.n)}</b><span>${esc(t.d)}</span></span></a></li>`).join("")}</ul></div>`;
const valTool = t => Object.fromEntries(t.c.map(([k, , d]) => { const n = leerNum(UI.tools[t.id]?.[k] ?? d); return [k, isFinite(n) ? Math.max(0, n) : 0]; }));
V.herramienta = id => {
  const t = TOOLS.find(x => x.id === id); if (!t) return perdido();
  return `<div class="pag stack-g"><header class="stack"><p class="miga"><a href="#herramientas">Calculadoras</a></p><h1>${esc(t.n)}</h1><p>${esc(t.d)}.</p></header><div class="campos">${t.c.map(([k, e, d]) => `<label>${esc(e)}<input inputmode="decimal" id="t-${k}" data-t="${t.id}" data-k="${k}" value="${esc(UI.tools[t.id]?.[k] ?? String(d).replace(".", ","))}"></label>`).join("")}</div><div id="sal">${salTool(t)}</div></div>`;
};
let serTool = null;
function salTool(t) {
  const r = t.run(valTool(t)); serTool = r.series ? [r.series, r.x] : null;
  return `<div class="stack-g"><div aria-live="polite"><p class="sua">${esc(r.big[0])}</p><p class="cifra">${esc(r.big[1])}</p></div><dl class="datos">${r.filas.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join("")}</dl>${r.series ? bloqueGrafico(r.series, r.x) : ""}<p class="nota">${esc(r.nota)}</p></div>`;
}

const porRepasar = () => Store.items("les").filter(x => LMAP[x.id] && x.sig <= hoy());
V.gimnasio = () => {
  const i = (nDia(hoy()) + (UI.reto || 0)) % RETOS.length, r = RETOS[i], cola = porRepasar(), l = LMAP[UI.repaso] || LMAP[cola[0]?.id], cal = Store.uno("perfil", "yo").cal, res = UI.cal;
  return `<div class="pag stack-g"><header class="stack"><h1>Gimnasio mental</h1><p class="lee">Lógica, probabilidad, estimación y sesgos. Piensa tu respuesta antes de abrirla: el esfuerzo es lo que entrena.</p></header>
  <section class="caja stack"><p class="sua">${esc(r[0])}</p><h2>${esc(r[1])}</h2><details><summary>Dame una pista</summary><p>${esc(r[2])}</p></details>${UI.abierto === i ? `<p class="idea" role="status">${esc(r[3])}</p>` : ""}<div class="fila">${UI.abierto === i ? "" : '<button class="b" data-a="reto">Ya lo pensé: ver respuesta</button>'}<button class="b sec" data-a="otro">Otro reto</button></div></section>
  <section class="stack"><h2>Repaso espaciado</h2>${l ? `<p class="sua">${cola.length ? `${cola.length} pendientes. ` : ""}De la lección <a href="#leccion-${l.id}">${esc(l.n)}</a></p><div class="lee">${quiz(l, 1)}</div>${UI.quiz[l.id] != null ? '<div><button class="b" data-a="sigrep">Continuar</button></div>' : ""}` : `<p>${Object.keys(Store.todo("les")).length ? "Nada pendiente hoy. Las preguntas vuelven a los 1, 3, 7, 16, 35 y 90 días." : 'Termina una lección en la <a href="#academia">academia</a> y mañana volverá aquí su pregunta.'}</p>`}</section>
  <section class="stack"><h2>¿Sabes cuánto sabes?</h2><p class="lee">Para cada pregunta escribe un rango en el que estés seguro al 90 % de que está la respuesta. No busques nada. Si estás bien calibrado, acertarás unas nueve de diez.</p>${cal ? `<p>Tu último resultado: <strong>${cal.h} de ${cal.n}</strong>, el ${esc(fechaCorta(cal.d))}.</p>` : ""}
  ${res ? `<ul class="lis">${CALIBRA.map((c, k) => `<li class="lin"><span class="c"><b>${esc(c[0])}</b><span>Respuesta: ${num(c[1], 2)} ${esc(c[2])}. Tu rango: ${esc(res[k][0])} a ${esc(res[k][1])}. ${enlace(FUENTES[c[3]].u, "Fuente")}</span></span><strong class="${res[k][2] ? "mas" : "men"}">${res[k][2] ? "Dentro" : "Fuera"}</strong></li>`).join("")}</ul><p class="nota">${cal && cal.h >= 9 ? "Excelente calibración, o rangos muy anchos. Prueba a estrecharlos." : "Casi todo el mundo falla más de lo que espera. La cura: rangos más anchos y más dudas antes de apostar."}</p><div><button class="b sec" data-a="calotra">Repetir</button></div>`
    : `<details ${UI.borr.cal ? "open" : ""}><summary>Empezar las diez preguntas</summary><form data-f="cal" class="stack">${CALIBRA.map((c, k) => `<fieldset style="border:0;padding:0;margin:0 0 6px"><legend style="font-weight:600;padding:0">${esc(c[0])} <span class="sua">(${esc(c[2])})</span></legend><div class="campos" style="max-width:420px;grid-template-columns:1fr 1fr"><label>Entre<input name="a${k}" inputmode="decimal" required value="${enc("cal", "a" + k)}"></label><label>y<input name="b${k}" inputmode="decimal" required value="${enc("cal", "b" + k)}"></label></div></fieldset>`).join("")}<button class="b">Corregir</button></form></details>`}</section></div>`;
};

const MODOS = {
  mentor: ["Mentor", "Eres un mentor sabio y directo. Da consejos concretos, di qué harías primero y por qué."],
  socratico: ["Socrático", "Usa el método socrático: haz una sola pregunta cada vez, no des la respuesta hasta que la persona lo intente, y señala contradicciones con amabilidad."],
  diablo: ["Abogado del diablo", "Busca con rigor los fallos de la idea. Da las objeciones más fuertes, ordénalas por gravedad y di qué prueba barata resolvería cada una."],
  profesor: ["Profesor", "Enseña como un gran profesor universitario: intuición, ejemplo con números, matiz técnico y un ejercicio al final. Ajusta el nivel a lo que ya sabe."],
  negocio: ["Analista de negocio", "Analiza ideas de negocio: cliente, problema, alternativas, precio, coste, canal, ventaja y el experimento más barato para validarla esta semana."]
};
V.mentor = () => {
  const ms = Store.items("chat").sort((a, b) => a.id.localeCompare(b.id));
  return `<div class="pag stack-g"><header class="stack"><h1>Mentor</h1><p class="lee">Habla con Claude sobre tus ideas, tus dudas y tus números. Elige cómo quieres que te trate.</p><div class="chips" role="group" aria-label="Modo">${Object.entries(MODOS).map(([k, m]) => `<button data-a="modo" data-id="${k}" aria-pressed="${UI.modo === k}">${esc(m[0])}</button>`).join("")}</div></header>
  <section class="chat" aria-label="Conversación">${ms.map(m => `<div class="msg ${m.r === "user" ? "yo" : "el"}">${m.r === "user" ? esc(m.t) : md(m.t) + (m.fs?.length ? lisFuentes(m.fs) : "")}</div>`).join("")}${UI.carga === "chat" ? '<div class="msg el" id="flujo"><p>Pensando…</p></div>' : ""}${!ms.length && UI.carga !== "chat" ? `<div class="chips">${["Tengo 100 ahorrados. ¿Qué hago primero?", "Ayúdame a encontrar una idea de negocio con lo que sé hacer", "¿Debería ir a la universidad?", "Ponme un caso práctico de finanzas"].map(t => `<button data-a="sugerir" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>` : ""}</section>
  ${UI.error === "chat" ? `<p class="nota al">${esc(UI.msj)}</p>` : ""}
  <form data-f="chat" class="stack"><label>Tu mensaje<textarea name="t" required maxlength="4000" id="chat-t">${enc("chat", "t")}</textarea></label><div class="fila">${UI.carga === "chat" ? '<button type="button" class="b sec" data-a="para">Detener</button>' : `<button class="b" ${IA.s ? "" : "disabled"}>Enviar</button>`}${ms.length ? '<button type="button" class="b txt" data-a="vaciar">Borrar conversación</button>' : ""}</div>
  ${IA.web ? `<label class="tog"><input type="checkbox" data-c="web" ${UI.web ? "checked" : ""}><span>Buscar en la web (más lento, con fuentes)</span></label>` : ""}
  <label class="tog"><input type="checkbox" data-c="numeros" ${UI.numeros ? "checked" : ""}><span>Compartir un resumen de mi patrimonio, ahorro y metas con el mentor. No se envía si buscas en la web.</span></label>${IA.lista && !IA.s ? `<p class="nota">${esc(IA.mensaje({ code: "sin_claude" }))}</p>` : ""}</form>
  <p class="peq sua">El mentor educa y se equivoca a veces. No sustituye a un asesor titulado. Para decisiones grandes, habla también con tu familia o con un profesional.</p></div>`;
};

const suma = (a, f) => a.reduce((x, y) => x + f(y), 0);
const deMesada = () => { if (!listo()) return []; const e = estadoDinero(); return [["Colchón", e.col], ["Inversión", e.inv], ["Deuda", -e.deuda]].filter(x => x[1]); };
const patrimonio = () => suma(Store.items("activos"), a => a.tipo === "deuda" ? -a.v : a.v) + suma(deMesada(), x => x[1]);
const movsMes = () => { const m = hoy().slice(0, 7), l = Store.items("movs").filter(x => x.d.startsWith(m)); return { ing: (yo().mesada || 0) + suma(l.filter(x => x.tipo === "ingreso"), x => x.v), gas: suma(l.filter(x => x.tipo === "gasto"), x => x.v) }; };
const btnBorra = (l, id, que) => `<button class="b txt min" data-a="borra" data-l="${l}" data-id="${esc(id)}" aria-label="Borrar ${esc(que)}">${UI.seguro === l + id ? "¿Seguro?" : "Borrar"}</button>`;
let serHist = null;
V.imperio = () => {
  const act = Store.items("activos"), pat = patrimonio(), mm = movsMes(), mes_ = deMesada(), metas = Store.items("metas"), hab = Store.items("habitos"), dec = Store.items("decisiones").sort((a, b) => (a.r != null) - (b.r != null) || a.f.localeCompare(b.f)), ruta = Store.todo("ruta");
  const tasa = mm.ing > 0 ? (mm.ing - mm.gas) / mm.ing * 100 : null, his = Store.items("hist").sort((a, b) => a.id.localeCompare(b.id)), cerr = dec.filter(x => x.r != null), brier = cerr.length ? suma(cerr, x => (x.p / 100 - x.r) ** 2) / cerr.length : null;
  serHist = his.length > 1 ? [[{ n: "Patrimonio neto", p: his.map(h => h.v) }], "Mes", his.map(h => h.id)] : null;
  return `<div class="pag stack-g"><header><p class="sua">Patrimonio neto</p><h1 class="cifra">${dinero(pat)}</h1><p>${tasa == null ? "Anota ingresos y gastos para ver tu tasa de ahorro." : `Este mes ahorras el <strong>${num(tasa)} %</strong> de lo que recibes: ${dinero(mm.ing)} de ingresos y ${dinero(mm.gas)} de gastos.`}</p></header>
  ${serHist ? bloqueGrafico(...serHist) : ""}
  <section class="stack"><h2>Lo que tienes y debes</h2><p>El día a día y los sobres están en <a href="#dinero">Dinero</a>. Aquí va lo demás: objetos de valor, cuentas y préstamos.</p>${act.length || mes_.length ? `<ul class="lis">${mes_.map(x => `<li class="lin"><span class="c"><b>${x[0]}</b><span>De tus sobres</span></span><span class="num ${x[1] < 0 ? "men" : ""}">${dinero(x[1])}</span></li>`).join("")}${act.map(a => `<li class="lin"><span class="c"><b>${esc(a.n)}</b><span>${a.tipo === "deuda" ? "Deuda" : "Activo"}</span></span><span class="num ${a.tipo === "deuda" ? "men" : ""}">${a.tipo === "deuda" ? "−" : ""}${dinero(a.v)}</span>${btnBorra("activos", a.id, a.n)}</li>`).join("")}</ul>` : ""}<form data-f="activo" class="stack"><div class="campos"><label>Tipo<select name="tipo"><option value="activo">Activo (tengo)</option><option value="deuda" ${UI.borr.activo?.tipo === "deuda" ? "selected" : ""}>Deuda (debo)</option></select></label><label>Nombre<input name="n" required maxlength="60" value="${enc("activo", "n")}"></label><label>Valor<input name="v" inputmode="decimal" required value="${enc("activo", "v")}"></label></div><button class="b sec">Guardar</button><p class="peq sua">Para actualizar un valor, guarda otra vez con el mismo nombre.</p></form></section>
  <section class="stack"><h2>Metas</h2>${metas.map(m => { const falta = Math.max(0, m.obj - m.v), meses = Math.max(1, difDias(hoy(), m.f) / 30.44); return `<div class="stack" style="border-top:1px solid var(--lin);padding-top:14px"><div class="entre"><h3>${esc(m.n)}</h3><span class="num">${dinero(m.v)} de ${dinero(m.obj)}</span></div><progress max="${m.obj}" value="${Math.min(m.v, m.obj)}" style="width:100%;height:12px;accent-color:var(--s0)" aria-label="${esc(m.n)}"></progress><p>${falta ? `Necesitas ${dinero(falta / meses)} al mes hasta el ${esc(fechaCorta(m.f))}.` : "Meta cumplida."}</p><form data-f="aporta-${esc(m.id)}" class="fila"><label style="flex:1;max-width:220px">Añadir<input name="v" inputmode="decimal" required value="${enc("aporta-" + m.id, "v")}"></label><button class="b sec" style="align-self:end">Sumar</button>${btnBorra("metas", m.id, m.n)}</form></div>`; }).join("")}
    <form data-f="meta" class="stack"><div class="campos"><label>Nueva meta<input name="n" required maxlength="80" value="${enc("meta", "n")}"></label><label>Cantidad<input name="obj" inputmode="decimal" required value="${enc("meta", "obj")}"></label><label>Fecha límite<input type="date" name="f" required min="${hoy()}" value="${enc("meta", "f")}"></label></div><button class="b sec">Crear meta</button></form></section>
  <section class="stack"><h2>Hábitos</h2><p class="lee">De media tardan 66 días en hacerse automáticos. Fallar uno no importa. No volver, sí.</p>${hab.length ? `<ul class="lis">${hab.map(h => { const ok = h.dias.includes(hoy()); return `<li class="lin"><button class="marca-ok ${ok ? "si" : ""}" data-a="habito" data-id="${esc(h.id)}" aria-pressed="${ok}" aria-label="Hoy: ${esc(h.n)}">${VISTO}</button><span class="c"><b>${esc(h.n)}</b><span>${h.dias.length} de 66 días</span><span class="punt" aria-hidden="true">${Array.from({ length: 21 }, (_, i) => `<i class="${h.dias.includes(masDias(hoy(), i - 20)) ? "x" : ""}"></i>`).join("")}</span></span>${btnBorra("habitos", h.id, h.n)}</li>`; }).join("")}</ul>` : ""}<form data-f="habito" class="stack"><label>Nuevo hábito <span class="sua">(si…, entonces…)</span><input name="n" required maxlength="120" placeholder="Si termino de cenar, entonces leo 10 minutos" value="${enc("habito", "n")}"></label><button class="b sec">Añadir</button></form></section>
  <section class="stack"><h2>Diario de decisiones</h2><p class="lee">Escribe qué esperas y con qué seguridad. Vuelve cuando sepas el resultado.${brier != null ? ` Tu puntuación de Brier es <strong>${num(brier, 2)}</strong> en ${cerr.length} ${cerr.length === 1 ? "decisión" : "decisiones"}: 0 es perfecto y 0,25 es decir siempre 50 %.` : ""}</p>${dec.length ? `<ul class="lis">${dec.map(x => `<li class="lin" style="flex-wrap:wrap"><span class="c" style="min-width:220px"><b>${esc(x.n)}</b><span>${num(x.p)} % de seguridad. ${x.r == null ? `Revisar el ${esc(fechaCorta(x.f))}` : x.r ? "Ocurrió" : "No ocurrió"}.${x.w ? ` ${esc(x.w)}` : ""}</span></span>${x.r == null ? `<button class="b sec min" data-a="cierra" data-id="${esc(x.id)}" data-r="1">Ocurrió</button><button class="b sec min" data-a="cierra" data-id="${esc(x.id)}" data-r="0">No ocurrió</button>` : ""}${btnBorra("decisiones", x.id, x.n)}</li>`).join("")}</ul>` : ""}
    <form data-f="decision" class="stack"><label>Creo que ocurrirá esto<input name="n" required maxlength="160" value="${enc("decision", "n")}"></label><div class="campos"><label>Seguridad (%)<input name="p" inputmode="numeric" required value="${enc("decision", "p")}"></label><label>Revisar el<input type="date" name="f" required min="${hoy()}" value="${enc("decision", "f")}"></label></div><label>Por qué lo creo<textarea name="w" maxlength="600">${enc("decision", "w")}</textarea></label><button class="b sec">Registrar decisión</button></form></section>
  <section class="stack"><h2>Tu ruta</h2>${RUTA.map((e, i) => { const n = e.t.filter(t => ruta[t[0]]?.ok).length; return `<details ${i === (UI.etapa ?? RUTA.findIndex(x => x.t.some(t => !ruta[t[0]]?.ok))) ? "open" : ""}><summary>${esc(e.n)}: ${esc(e.d.toLowerCase())} (${n} de ${e.t.length})</summary><ul class="lis">${e.t.map(t => `<li class="lin"><button class="marca-ok ${ruta[t[0]]?.ok ? "si" : ""}" data-a="ruta" data-id="${t[0]}" data-e="${i}" aria-pressed="${!!ruta[t[0]]?.ok}" aria-label="${esc(t[1])}">${VISTO}</button><span class="c"><b>${esc(t[1])}</b></span><a href="#${t[2]}" aria-label="Ayuda para: ${esc(t[1])}">Ayuda</a></li>`).join("")}</ul></details>`; }).join("")}</section>
  <section class="stack"><h2>La verdad en números</h2><p class="lee">Para construir algo enorme conviene saber cómo son las probabilidades.</p><dl>${VERDADES.map(v => `<div style="border-top:1px solid var(--lin);padding:14px 0"><dt class="cifra" style="font-size:36px">${esc(v[0])}</dt><dd class="lee"><p>${esc(v[1])} ${enlace(FUENTES[v[2]].u, "Fuente")}</p></dd></div>`).join("")}</dl></section></div>`;
};

const MONEDAS = ["USD", "EUR", "MXN", "COP", "ARS", "CLP", "PEN", "DOP", "GTQ", "BOB", "UYU", "PYG", "CRC", "HNL", "NIO", "VES", "GBP", "CAD"];
V.pais = () => {
  const y = Store.uno("perfil", "yo"), p = PAISES[y.pais];
  return `<div class="pag stack-g"><header class="stack"><h1>Tu país</h1><p class="lee">Dónde está protegido tu ahorro y a quién preguntar antes de entregar dinero a nadie.</p></header><div class="campos" style="max-width:560px"><label>País<select data-s="pais"><option value="">Elige uno</option>${Object.entries(PAISES).map(([k, v]) => `<option value="${k}" ${y.pais === k ? "selected" : ""}>${esc(v.n)}</option>`).join("")}</select></label><label>Moneda de la app<select data-s="mon">${MONEDAS.map(m => `<option ${m === (y.mon || "USD") ? "selected" : ""}>${m}</option>`).join("")}</select></label></div>
  ${p ? `<section class="stack lee"><h2>${esc(p.n)}</h2><h3>Hasta cuánto está protegido tu dinero en el banco</h3><p>${esc(p.dep)}</p><h3>Comprueba antes de invertir</h3><p>${esc(p.ver)}</p><h3>Si eres menor de edad</h3><p>${esc(p.men)}</p>${p.l.length ? lisFuentes(p.l.map(x => ({ t: x[0], u: x[1] }))) : ""}<p class="nota">Datos consultados en diciembre de 2026. Los límites y requisitos cambian: consulta el monto vigente en la web oficial.</p></section>` : ""}</div>`;
};
V.fuentes = () => {
  const G = { oficial: "Organismos oficiales", estudio: "Estudios y datos", curso: "Libros de texto y cursos gratuitos", libro: "Libros que vale la pena leer", prensa: "Prensa", referencia: "Obras de referencia" };
  return `<div class="pag stack-g"><header class="stack"><h1>Fuentes</h1><p class="lee">Las lecciones y las historias de la colección salen de aquí. Los precios de los negocios son estimaciones de partida, no datos. Consultadas en diciembre de 2026. Los ejemplos con cifras redondas son cálculos de la propia app.</p><p class="nota lee">Las noticias, los subtemas y las historias nuevas los escribe Claude en el momento, con sus enlaces. Son útiles y pueden tener errores: abre la fuente antes de decidir algo importante.</p></header>${Object.entries(G).map(([k, n]) => `<section class="stack"><h2>${n}</h2>${lisFuentes(Object.values(FUENTES).filter(f => f.k === k))}</section>`).join("")}<section class="stack"><h2>Historias</h2>${lisFuentes(HISTORIAS.flatMap(h => h.f.map(f => ({ t: `${h.n}: ${f[0]}`, u: f[1] }))))}</section>
  <section class="stack"><h2>Fotografías</h2><p class="lee">Todas son fotos reales de Wikimedia Commons, sin imágenes generadas. Solo se ha cambiado su tamaño.</p>${lisFuentes(Object.values(FOTOS).map(f => ({ t: `${f[0]}. ${f[1]}, ${f[2]}`, u: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f[3]) })))}</section></div>`;
};
V.mas = () => `<div class="pag stack-g"><h1>Más</h1><ul class="lis">${SECC.filter(s => s[2] === 1).map(s => `<li><a href="#${s[0]}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[s[0]]}</svg><span class="c"><b>${s[1]}</b></span></a></li>`).join("")}</ul></div>`;
const perdido = () => `<div class="pag stack"><h1>No encuentro esa página</h1><p><a class="b" href="#hoy">Volver a hoy</a></p></div>`;

/* Rutas y pintado */
function ruta() {
  const h = decodeURIComponent(location.hash.slice(1)) || "hoy", c = h.indexOf("-"), a = c < 0 ? h : h.slice(0, c), b = c < 0 ? "" : h.slice(c + 1);
  if (b) return { academia: ["academia", () => V.pista(b)], historia: ["historias", () => V.historia(b)], leccion: ["academia", () => V.leccion(b)], rama: ["academia", () => V.rama(b)], herramienta: ["herramientas", () => V.herramienta(b)], negocio: ["generar", () => V.negocio(b)], mision: ["rutina", () => V.mision(b)], juego: ["juegos", () => V.juego(b)], empresa: ["mundo", () => V.empresa(b)], edicion: ["mundo", () => V.edicion(b)], portada: ["mundo", () => V.portada(b)] }[a] || ["", perdido];
  return SECC.some(s => s[0] === a) ? [a, V[a]] : ["", perdido];
}
function pinta() {
  const [s, f] = ruta(), sec = SECC.find(x => x[0] === s);
  $("#nav").innerHTML = `<a class="marca" href="#hoy">Mi imperio</a>` + SECC.map(x => `<a href="#${x[0]}" class="${x[2] === 1 ? "solo-g" : x[2] === 2 ? "solo-m" : ""}" ${x[0] === s || (x[2] === 2 && sec?.[2] === 1) ? 'aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[x[0]]}</svg>${x[1]}</a>`).join("");
  const est = Store.fallo ? '<div class="pag" style="padding-bottom:0"><div class="nota al entre"><p>Hay cambios sin guardar. Comprueba tu conexión.</p><button class="b sec min" data-a="reintenta">Reintentar</button></div></div>'
    : Store.estado === "lento" || Store.estado === "error" ? '<div class="pag" style="padding-bottom:0"><p class="nota al">Aún no puedo leer tus datos guardados. No se han perdido: lo que ves puede estar incompleto hasta que conecte.</p></div>' : "";
  $("#main").innerHTML = est + f();
  dibuja();
}
function dibuja() {
  const g = $("#main .lienzo"); if (g) { const k = location.hash.slice(1).split("-")[0], d = { herramienta: serTool, dinero: serFut, empresa: serEmp, juego: serTM }[k] || serHist; if (d) grafico(g, ...d); }
  const f = $("#flujo"); if (f && UI.texto) f.innerHTML = md(UI.texto);
}
// Si alguien está escribiendo, el repintado espera a que salga del campo
let espera = false;
const escribiendo = () => $("#main").contains(document.activeElement) && document.activeElement.matches("input:not([type=checkbox]),textarea,select");
function refresca() { if (escribiendo()) { espera = true; return; } espera = false; const e = document.activeElement, d = $("#main").contains(e) && e !== $("#main") ? e.dataset : null; pinta(); if (d?.a) [...document.querySelectorAll(`#main [data-a="${d.a}"]`)].find(x => x.dataset.id === d.id && x.dataset.o === d.o)?.focus({ preventScroll: true }); }
document.addEventListener("focusout", () => setTimeout(() => { if (espera && !escribiendo()) refresca(); }, 150));
Store.alCambiar = m => { if (m === "guardado" && !Store.fallo && !UI.hubo) return; UI.hubo = Store.fallo; refresca(); auto(); };
addEventListener("hashchange", () => { UI.quiz = {}; UI.seguro = UI.error = null; UI.repaso = null; pinta(); scrollTo(0, 0); $("#main").focus({ preventScroll: true }); });
let ancho = innerWidth; addEventListener("resize", () => { if (innerWidth !== ancho) { ancho = innerWidth; dibuja(); } });

/* Trabajo con Claude */
let corta = null;
async function trabajo(k, f) {
  if (UI.carga) { avisa("Claude ya está trabajando. Espera a que termine."); return; }
  UI.carga = k; UI.error = null; UI.texto = ""; corta = new AbortController(); refresca();
  try { await f(corta.signal); } catch (e) { UI.error = k; UI.msj = e instanceof SyntaxError ? "La respuesta llegó incompleta. Inténtalo otra vez." : IA.mensaje(e); }
  UI.carga = null; UI.texto = ""; refresca();
}
const flujo = t => { UI.texto = t; const f = $("#flujo"); if (f) f.innerHTML = md(t); };
const REGLA = "Escribe en español claro y neutro, tuteando. No inventes datos, citas ni enlaces: si algo no está confirmado, dilo. No prometas riqueza ni recomiendes comprar un activo concreto.";
const buscaNoticias = () => trabajo("noticias", async senal => {
  const r = await IA.pide(`Hoy es ${hoy()}. Busca en la web noticias publicadas en los últimos 5 días y elige cinco, una por tema:
1. "Cómo se construyó": una persona o empresa que haya crecido mucho, y cómo lo hizo.
2. "Mercados y economía": algo que afecte al dinero de la gente.
3. "Inteligencia artificial": tecnología con efecto en negocios o empleo.
4. "América Latina y España": empresas o emprendimiento.
5. "Alerta": una estafa, burbuja o riesgo del que protegerse.
Usa medios fiables u organismos oficiales. ${REGLA}
Responde solo con JSON válido, sin texto alrededor:
{"items":[{"tema":"","titular":"","resumen":"2 o 3 frases con los datos principales","leccion":"1 o 2 frases aplicables","fuente":"nombre del medio","url":"https://enlace exacto de la noticia encontrada","fecha":"día y mes de publicación"}]}`, { web: true, senal });
  const vistos = new Set(fuentesDe({ sources: r.sources }).map(s => s.u)), hosts = new Set((r.sources || []).map(s => host(s.url)));
  const items = (sacaJSON(r.text).items || []).filter(x => x && x.titular && x.resumen).slice(0, 5).map(x => ({ tema: String(x.tema || ""), titular: String(x.titular), resumen: String(x.resumen), leccion: String(x.leccion || ""), fuente: String(x.fuente || ""), fecha: String(x.fecha || ""), url: /^https:\/\//.test(x.url) ? x.url : "", ok: vistos.has(x.url) || hosts.has(host(x.url || "")) && !!x.url }));
  if (!items.length) throw new SyntaxError();
  Store.pon("noticias", hoy(), { items });
});
const buscaHistoria = (nombre, id, abrir = true) => trabajo("historia", async senal => {
  const ya = [...HISTORIAS, ...Store.items("historias")].map(h => h.n).join(", ");
  const r = await IA.pide(`Investiga en la web la vida de ${nombre ? `«${nombre}»` : "una persona que haya construido una gran fortuna o empresa desde un origen modesto. Busca variedad de países, épocas y sectores. No elijas a ninguna de estas: " + ya} y cuenta cómo llegó a donde está. Solo personas públicas con fuentes periodísticas o académicas. Contrasta cada dato en al menos dos fuentes y descarta los mitos. ${REGLA}
Responde solo con JSON válido, sin texto alrededor:
{"n":"nombre","p":"país","s":"sector","o":"una frase concreta que resuma su historia, sin punto final","cap":[["título del capítulo","relato de 90 a 130 palabras"]],"t":[["año o etapa","qué pasó"]],"c":["tres claves que se pueden copiar"],"ojo":"ventajas de partida, suerte, críticas o zonas oscuras","haz":"una acción pequeña para hoy","f":[["título de la fuente","https://enlace exacto"]]}
Escribe de 4 a 6 capítulos que cuenten la vida completa: origen, primeros trabajos, el momento de decisión, el crecimiento, los errores y dónde está hoy. Incluye 4 o 5 etapas y de 2 a 4 fuentes. Si no hay fuentes fiables sobre esa persona, responde {"error":"motivo breve"}.`, { web: true, senal });
  const h = sacaJSON(r.text);
  if (h.error || !h.n || !Array.isArray(h.t) || !Array.isArray(h.c)) { UI.error = "historia"; UI.msj = String(h.error || "No encontré fuentes suficientes."); return; }
  let f = (Array.isArray(h.f) ? h.f : []).filter(x => /^https:\/\//.test(x?.[1])).map(x => ({ t: String(x[0]), u: x[1] }));
  if (!f.length) f = fuentesDe(r);
  // Las listas de pares se guardan como texto
  Store.pon("historias", id, { n: String(h.n), p: String(h.p || ""), s: String(h.s || ""), o: String(h.o || "").replace(/\.$/, ""), capj: JSON.stringify((Array.isArray(h.cap) ? h.cap : []).map(x => [String(x[0]), String(x[1])])), tj: JSON.stringify(h.t.map(x => [String(x[0]), String(x[1])])), c: h.c.map(String), ojo: String(h.ojo || ""), haz: String(h.haz || ""), fj: JSON.stringify(f.map(x => [x.t, x.u])), d: hoy() });
  if (abrir) location.hash = `historia-${id}`;
});
const investigaRama = id => trabajo("rama-" + id, async senal => {
  const x = datosRama(id);
  const r = await IA.pide(`Escribe una lección de nivel universitario, clara para alguien que empieza, sobre: «${x.t}». Contexto: ${[x.l.p.n, x.l.m.n, ...x.cam].join(" > ")}.
Busca fuentes fiables (académicas, oficiales o prensa seria) para los datos. Entre 450 y 700 palabras, con estos apartados en formato «## Título»: qué es, cómo funciona, ejemplo con números, errores comunes, qué puedes hacer esta semana. ${REGLA}
Empieza directamente con la lección. Termina con una última línea con este formato exacto: SUBTEMAS: subtema uno | subtema dos | subtema tres`, { web: true, senal, alTexto: t => flujo(t.replace(/SUBTEMAS:.*$/s, "")) });
  const m = r.text.match(/SUBTEMAS:\s*(.+)/), sub = m ? m[1].split("|").map(s => s.replace(/[*.\]]+$/g, "").replace(/^[\s*[]+/, "").trim()).filter(Boolean).slice(0, 3) : [];
  Store.pon("ramas", id, { txt: r.text.replace(/\**SUBTEMAS:.*$/s, "").trim(), sub, fs: fuentesDe(r), d: hoy() });
});
function resumenMio() {
  const m = movsMes();
  return `Datos que la persona ha querido compartir:${listo() ? ` recibe ${dinero(yo().mesada)} al mes; este mes le quedan ${dinero(estadoDinero().quedaMes)} para gastar, tiene ${dinero(estadoDinero().col)} de colchón y ${dinero(estadoDinero().tope.s)} para negocio;` : ""} patrimonio neto ${dinero(patrimonio())}; este mes ingresos ${dinero(m.ing)} y gastos ${dinero(m.gas)}; metas: ${Store.items("metas").map(x => `${x.n} (${dinero(x.v)} de ${dinero(x.obj)}, para ${x.f})`).join("; ") || "ninguna"}; lecciones terminadas: ${Object.keys(Store.todo("les")).length} de 90.`;
}
function habla(texto) {
  const id = () => String(Date.now()).padStart(15, "0"), previos = Store.items("chat").sort((a, b) => a.id.localeCompare(b.id));
  if (UI.carga) { avisa("Claude ya está respondiendo."); return false; }
  Store.pon("chat", id(), { r: "user", t: texto });
  previos.slice(0, Math.max(0, previos.length - 38)).forEach(m => Store.quita("chat", m.id));
  const web = UI.web && IA.web;
  const sis = `${MODOS[UI.modo][1]} Hablas con una persona que aprende finanzas, negocios y pensamiento para construir su patrimonio a largo plazo. ${REGLA}
Sé honesto con las probabilidades y con la suerte. No animes a endeudarse para invertir, a apostar, al trading ni a dejar los estudios por una promesa. Si la persona es o parece menor de edad, o si el paso requiere edad legal, sugiere hacerlo con un adulto de confianza. En temas legales, fiscales o de inversión personal, explica las opciones y recomienda consultar a un profesional. Si notas angustia, atiéndela antes que el dinero. Respuestas de menos de 300 palabras salvo que pidan más.${!web && UI.numeros ? "\n" + resumenMio() : ""}`;
  // Con búsqueda web solo viaja el mensaje actual: la conversación puede tener datos privados
  const antes = web ? "" : previos.slice(-14).map(m => `${m.r === "user" ? "Persona" : "Tú"}: ${m.t}`).join("\n");
  const entrada = `${sis}${antes ? `\n\nConversación anterior:\n${antes}` : ""}\n\nPersona: ${texto}\n\nResponde a este último mensaje.`;
  trabajo("chat", async senal => { const r = await IA.pide(entrada, { web, senal, alTexto: flujo }); Store.pon("chat", id(), { r: "assistant", t: r.text, fs: fuentesDe(r) }); });
  return true;
}
// Modo automático: una vez por apertura, y solo si aún falta lo de hoy
let intentado = false;
function auto() {
  if (intentado || UI.carga || document.hidden || !IA.s || !IA.web || !Store.lee("noticias") || !Store.lee("perfil") || !Store.lee("historias") || !Store.uno("perfil", "yo").auto || cargaMundo === "cargando") return;
  const d = hoy(), faltaN = !(EDS.length && fresca()) && !Store.hay("noticias", d), faltaH = nDia(d) >= HISTORIAS.length && !Store.hay("historias", d);
  if (!faltaN && !faltaH) return;
  intentado = true;
  (async () => { if (faltaN) await buscaNoticias(); if (faltaH && !UI.error) await buscaHistoria("", d, false); })();
}

/* Acciones */
const A = {
  salta() { $("#main").focus(); }, para() { corta?.abort(); }, noticias: () => buscaNoticias(), rama: b => investigaRama(b.id), reintenta() { Store.fallo = false; Store.envia(); },
  leida(b) { Store.pon("perfil", "yo", { leidas: [...new Set([...(Store.uno("perfil", "yo").leidas || []), b.id])] }); marcaDia("h"); marcaDia("b_mundo"); avisa("Historia leída."); },
  responde(b) { UI.quiz[b.id] = +b.o; const nueva = !Store.hay("les", b.id); if (nueva) { Store.pon("les", b.id, { d: hoy(), caja: 0, sig: masDias(hoy(), 1) }); avisa("Lección terminada. Mañana repasamos la pregunta."); } marcaDia("l"); marcaDia("b_aprende"); refresca(); },
  repasa(b) { UI.quiz[b.id] = +b.o; UI.repaso = b.id; const x = Store.uno("les", b.id), caja = +b.o === 0 ? Math.min((x.caja || 0) + 1, PASOS.length - 1) : 0; Store.pon("les", b.id, { caja, sig: masDias(hoy(), PASOS[caja]) }); },
  sigrep() { UI.quiz = {}; UI.repaso = null; refresca(); },
  reto() { UI.abierto = (nDia(hoy()) + (UI.reto || 0)) % RETOS.length; marcaDia("r"); refresca(); }, otro() { UI.reto = (UI.reto || 0) + 1; UI.abierto = null; refresca(); }, calotra() { UI.cal = null; refresca(); },
  modo(b) { UI.modo = b.id; refresca(); }, sugerir(b) { UI.borr.chat = { t: b.t }; refresca(); $("#chat-t").focus(); }, hablar(b) { UI.borr.chat = { t: b.t }; location.hash = "mentor"; },
  vaciar(b, el) { if (UI.seguro !== "chat") { UI.seguro = "chat"; el.textContent = "¿Seguro? Borrar todo"; return; } UI.seguro = null; Store.items("chat").forEach(m => Store.quita("chat", m.id)); },
  borra(b) { const k = b.l + b.id; if (UI.seguro !== k) { UI.seguro = k; refresca(); return; } UI.seguro = null; Store.quita(b.l, b.id); if (b.l === "activos") guardaHist(); },
  nada() { marcaDia("m"); marcaDia("b_dinero"); avisa("Anotado."); }, todos() { UI.todos = !UI.todos; refresca(); },
  habito(b) { const h = Store.uno("habitos", b.id), d = hoy(); Store.pon("habitos", b.id, { dias: h.dias.includes(d) ? h.dias.filter(x => x !== d) : [...h.dias, d] }); },
  cierra(b) { Store.pon("decisiones", b.id, { r: +b.r }); }, ruta(b) { if (b.e) UI.etapa = +b.e; Store.pon("ruta", b.id, { ok: !Store.uno("ruta", b.id).ok }); },
  aparta(b) { Store.pon("movs", uid(), { tipo: "aparta", s: b.id, v: +b.v, n: { c: "Al colchón", i: "A inversión", d: "Pago de deuda" }[b.id], d: hoy() }); marcaDia("m"); marcaDia("b_dinero"); avisa("Apartado. Ese dinero ya trabaja para ti."); },
  deseo() { const c = UI.compra; Store.pon("deseos", uid(), { n: c.n, v: c.v, d: hoy() }); UI.compra = null; avisa("Guardado. Vuelve en 72 horas y decide con la cabeza fría."); },
  filtro(b) { UI.filtro = b.id; refresca(); }, sec(b) { UI.sec = b.id; refresca(); }, precios: b => buscaPrecios(b.id), mundo() { cargaMundo = "cargando"; refresca(); abreMundo().then(refresca); },
  empieza(b) { const n = NEG.find(x => x.id === b.id); Store.pon("exp", uid(), { n: n.n, neg: n.id, inv: 0, ven: 0, hrs: 0, d: hoy() }); marcaDia("b_genera"); avisa("Experimento en marcha. Tu primer paso está en el plan de 14 días."); },
  async copia(b) { try { await navigator.clipboard.writeText(b.t); avisa("Mensaje copiado."); } catch { avisa("No pude copiarlo. Selecciona el texto y cópialo a mano."); } },
  bloque(b) { Store.pon("dias", hoy(), { ["b_" + b.id]: blo(b.id) ? 0 : 1 }); }, tiempo(b) { Store.pon("perfil", "yo", { tiempo: +b.id }); },
  mision(b) { Store.pon("plan", "m" + b.id, { d: hoy() }); marcaDia("b_genera"); avisa("Misión cumplida."); },
  reloj() { if (!UI.reloj) relojPaso(Math.max(0, RUTINA.findIndex(x => !blo(x[0])))); else $("#reloj button")?.focus(); refresca(); },
  pausa() { const r = UI.reloj; if (r.para) { r.fin = Date.now() + r.para; r.para = 0; } else r.para = Math.max(1, r.fin - Date.now()); pintaReloj(); },
  sigbloque() { const i = UI.reloj.i; marcaDia("b_" + RUTINA[i][0]); if (i < RUTINA.length - 1) relojPaso(i + 1); else { UI.reloj = null; pintaReloj(); avisa("Día completo. Mañana, igual."); } refresca(); },
  cierrareloj() { UI.reloj = null; pintaReloj(); refresca(); },
  leidaed(b) { Store.pon("dias", b.id, { b_mundo: 1 }); marcaDia("b_mundo"); }, decide(b) { UI.quiz[b.id] = +b.o; refresca(); }, pildora(b) { UI.quiz[b.id] = +b.o; marcaDia("r"); refresca(); }, otrapil() { UI.pil = (UI.pil || 0) + 1; refresca(); },
  vale(b) { const g = UI.vale, [x, y] = g.par.map(i => MERC.top[i][1]); g.e = +b.o; const bien = g.e === (x > y ? 0 : 1); g.r = bien ? g.r + 1 : 0; if (g.r > (yo().vale || 0)) Store.pon("perfil", "yo", { vale: g.r }); refresca(); }, valesig() { UI.vale = { par: nuevoPar(), r: UI.vale.r }; refresca(); },
  turno(b) { const g = UI.tm, r = ANUALES[g.y + g.el.length], x = ACT[+b.o]; g.v.push(g.v.at(-1) * (1 + (x ? r[x[1]] : ACT.reduce((s, z) => s + r[z[1]], 0) / ACT.length) / 100)); g.el.push(x ? x[0] : "Repartido"); refresca(); }, tmotra() { UI.tm = nuevaTM(); refresca(); scrollTo(0, 0); },
  vende(b) { const c = cartera(), p = c.pos.find(x => x.s === b.id); Store.pon("sim", "yo", { caja: c.caja + valorPos(p), pos: c.pos.filter(x => x !== p) }); avisa("Vendido."); },
  simcero() { if (UI.seguro !== "sim") { UI.seguro = "sim"; refresca(); return; } UI.seguro = null; Store.quita("sim", "yo"); }
};
const guardaHist = () => Store.pon("hist", hoy().slice(0, 7), { v: patrimonio() });
const pide = (v, min = 0) => { const n = leerNum(v); if (!isFinite(n) || n < min) { avisa("Escribe una cantidad válida."); return null; } return n; };
const F = {
mov(d) { const v = pide(d.v, 0.01); if (v == null) return false; const e = estadoDinero(), g = d.tipo === "gasto" && d.s === "g"; Store.pon("movs", uid(), { tipo: d.tipo, v, n: d.n.trim(), d: hoy(), ...(d.tipo === "gasto" ? { s: d.s } : {}) }); marcaDia("m"); marcaDia("b_dinero"); avisa(d.tipo === "ingreso" ? `Bien ganado. ${formato(dinero(v * .5))} al negocio, ${formato(dinero(v * .3))} a invertir y ${formato(dinero(v * .2))} para ti.` : g && v > e.quedaHoy ? "Anotado. Pasaste el límite de hoy: el de mañana se ajusta solo." : "Anotado."); },
  mesada(d) { const v = pide(d.mesada, 1), o = k => mas0(leerNum(d[k] || 0)), dia = Math.round(leerNum(d.dia)); if (v == null) return false; if (!(dia >= 1 && dia <= 28)) { avisa("El día debe estar entre 1 y 28."); return false; } const p = Object.entries(PAISES).find(([, x]) => x.mon === d.mon)?.[0]; Store.pon("perfil", "yo", { mesada: v, mon: d.mon, dia, fijos: o("fijos"), col: o("col"), deuda: o("deuda"), ...(p && !yo().pais ? { pais: p } : {}) }); avisa("Tu plan está listo."); scrollTo(0, 0); },
  rep(d) { const r = Object.fromEntries(Object.keys(REP).map(k => [k, mas0(leerNum(d[k]))])), t = Object.values(r).reduce((a, b) => a + b, 0); if (Math.abs(t - 100) > .01) { avisa(`Suman ${num(t)}. Tienen que sumar 100.`); return false; } Store.pon("perfil", "yo", { rep: r }); avisa("Reparto guardado."); },
  compra(d) { const v = pide(d.v, .01); if (v == null) return false; UI.compra = { n: d.n.trim(), v }; },
  exp(d) { Store.pon("exp", uid(), { n: d.n.trim(), inv: 0, ven: 0, hrs: 0, d: hoy() }); marcaDia("b_genera"); },
  simcompra(d) { const v = pide(d.v, 1), c = cartera(); if (v == null) return false; if (v > c.caja) { avisa("No te queda tanto dinero ficticio."); return false; } const p = MERC.emp.find(e => e.s === d.s).p, ya = c.pos.find(x => x.s === d.s), n = { s: d.s, q: (ya?.q || 0) + v / p, c: (ya?.c || 0) + v, w: d.w.trim() }; Store.pon("sim", "yo", { caja: c.caja - v, pos: [...c.pos.filter(x => x !== ya), n], d: c.d || hoy() }); avisa("Comprado con dinero ficticio."); },
  activo(d) { const v = pide(d.v); if (v == null) return false; const n = d.n.trim(), ya = Store.items("activos").find(a => a.tipo === d.tipo && norma(a.n) === norma(n)); Store.pon("activos", ya?.id || uid(), { tipo: d.tipo, n, v }); guardaHist(); },
  meta(d) { const obj = pide(d.obj, 0.01); if (obj == null) return false; Store.pon("metas", uid(), { n: d.n.trim(), obj, v: 0, f: d.f }); },
  habito(d) { Store.pon("habitos", uid(), { n: d.n.trim(), dias: [] }); },
  decision(d) { const p = pide(d.p); if (p == null) return false; if (p > 100) { avisa("La seguridad va de 0 a 100."); return false; } Store.pon("decisiones", uid(), { n: d.n.trim(), p, f: d.f, w: d.w.trim(), d: hoy() }); },
  cal(d) { UI.cal = CALIBRA.map((c, k) => { const a = leerNum(d["a" + k]), b = leerNum(d["b" + k]); return [d["a" + k], d["b" + k], Math.min(a, b) <= c[1] && c[1] <= Math.max(a, b)]; }); Store.pon("perfil", "yo", { cal: { h: UI.cal.filter(x => x[2]).length, n: CALIBRA.length, d: hoy() } }); },
  historia(d) { const n = d.n.trim(), h = hoy(); buscaHistoria(n, Store.hay("historias", h) || nDia(h) < HISTORIAS.length || n ? uid() : h); },
  chat(d) { return habla(d.t.trim()); }
};
document.addEventListener("click", e => { const el = e.target.closest("[data-a]"); if (!el) return; if (el.tagName !== "BUTTON") e.preventDefault(); A[el.dataset.a](el.dataset, el); });
document.addEventListener("submit", e => {
  const f = e.target, k = f.dataset.f; e.preventDefault();
  const d = Object.fromEntries(new FormData(f)), [base, ...id] = k.split("-");
  document.activeElement?.blur();
  if (base === "suma") { const x = Store.uno("exp", id.join("-")), o = c => d[c] ? leerNum(d[c]) : 0, v = { inv: o("inv"), ven: o("ven"), hrs: o("hrs") }; if (Object.values(v).some(n => !isFinite(n) || n < 0)) { avisa("Escribe cantidades válidas."); return; } delete UI.borr[k]; Store.pon("exp", id.join("-"), { inv: x.inv + v.inv, ven: x.ven + v.ven, hrs: x.hrs + v.hrs }); [["inv", "gasto"], ["ven", "ingreso"]].forEach(([c, tipo]) => v[c] && Store.pon("movs", uid(), { tipo, v: v[c], n: x.n, d: hoy(), ...(tipo === "gasto" ? { s: "s" } : {}) })); marcaDia("b_genera"); avisa(v.inv || v.ven ? "Sumado aquí y en Dinero." : "Sumado."); return; }
  if (base === "aporta") { const v = pide(d.v, 0.01), m = Store.uno("metas", id.join("-")); if (v == null) return; delete UI.borr[k]; Store.pon("metas", id.join("-"), { v: m.v + v }); return; }
  const antes = UI.borr[k]; delete UI.borr[k];
  if (F[base](d) === false) UI.borr[k] = antes || d;
  refresca();
});
document.addEventListener("input", e => {
  const x = e.target, f = x.closest("form[data-f]");
  if (f && x.name) (UI.borr[f.dataset.f] ||= {})[x.name] = x.value;
  if (x.dataset.t) { (UI.tools[x.dataset.t] ||= {})[x.dataset.k] = x.value; $("#sal").innerHTML = salTool(TOOLS.find(t => t.id === x.dataset.t)); dibuja(); }
  if (x.dataset.n) { (UI.tools["neg-" + x.dataset.n] ||= {})[x.dataset.k] = x.value; $("#saln").innerHTML = salNeg(NEG.find(n => n.id === x.dataset.n)); }
  if (x.dataset.b) { UI.buscar = x.value; $("#res").innerHTML = resultados(); }
});
document.addEventListener("change", e => {
  const x = e.target;
  if (x.dataset.c === "auto") { Store.pon("perfil", "yo", { auto: x.checked }); return; }
  if (x.dataset.r) { (UI.fut ||= {})[x.dataset.r] = +x.value; pinta(); document.querySelector(`[data-r="${x.dataset.r}"]`)?.focus({ preventScroll: true }); return; }
  if (x.dataset.c) UI[x.dataset.c] = x.checked;
  if (x.dataset.s) { x.blur(); Store.pon("perfil", "yo", x.dataset.s === "pais" && PAISES[x.value] ? { pais: x.value, mon: PAISES[x.value].mon } : { [x.dataset.s]: x.value }); }
});

// Pasa 1.234,5 a 1,234.5 en el texto visible cuando la moneda de la persona lo usa así
const numeros = n => { if (n.nodeType === 3) { const t = /\d[.,]\d/.test(n.data) ? formato(n.data) : n.data; if (t !== n.data) n.data = t; } else if (n.nodeType === 1 && !n.matches("textarea,script,style")) n.childNodes.forEach(numeros); };
function arranca(previo) {
  Object.assign(UI, previo.ui || {});
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(numeros))).observe(document.body, { childList: true, subtree: true });
  pinta(); pintaReloj(); Store.abre(); abreMundo().then(() => { refresca(); auto(); }); IA.abre().then(() => { refresca(); auto(); });
}
window.claude?.hot?.snapshot?.(() => ({ ui: { borr: UI.borr, tools: UI.tools, modo: UI.modo, web: UI.web, numeros: UI.numeros, reloj: UI.reloj, fut: UI.fut, tm: UI.tm } }));
window.claude?.hot?.ready ? window.claude.hot.ready(d => arranca(d || {})) : arranca(window.claude?.hot?.data ?? {});
