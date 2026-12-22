// Rutina guiada, programa de 12 semanas y constancia
const MIS = SEMANAS.flatMap((s, w) => s[2].map((m, d) => ({ id: `m${w * 7 + d}`, i: w * 7 + d, w, d, t: m[0], x: m[1], min: m[2], a: m[3], sem: s[0] })));
const hechaMis = i => Store.hay("plan", `m${i}`);
const sigMis = () => MIS.find(m => !hechaMis(m.i));
// La misión de hoy: la que se cumplió hoy o la primera pendiente
const misHoy = () => MIS.find(m => Store.uno("plan", m.id).d === hoy()) || sigMis();
const TIEMPOS = [30, 60, 90], tIdx = () => Math.max(0, TIEMPOS.indexOf(yo().tiempo || 60));
const blo = (id, d = hoy()) => !!Store.uno("dias", d)["b_" + id];
const diaActivo = d => Object.values(Store.uno("dias", d)).some(Boolean);
// Constancia: un día libre cada siete no rompe la cadena
function racha() {
  let n = 0, libre = 0, d = hoy(); if (!diaActivo(d)) d = masDias(d, -1);
  for (;;) { if (diaActivo(d)) { n++; libre++; } else if (libre >= 6 && diaActivo(masDias(d, -1))) libre = 0; else break; d = masDias(d, -1); }
  return n;
}
const pasosRutina = compacta => `<ol class="rut">${RUTINA.map(b => `<li class="${blo(b[0]) ? "hecho" : ""}"><button class="marca-ok ${blo(b[0]) ? "si" : ""}" data-a="bloque" data-id="${b[0]}" aria-pressed="${blo(b[0])}" aria-label="${esc(b[1])}">${VISTO}</button><div><b>${b[1]}</b>${compacta ? "" : `<p class="peq">${b[0] === "genera" && misHoy() ? `${esc(misHoy().t)}: ${esc(misHoy().x)}` : esc(b[2])}</p>`}</div><span class="num sua">${b[3][tIdx()]} min</span></li>`).join("")}</ol>`;
V.rutina = () => {
  const m = misHoy(), hechas = MIS.filter(x => hechaMis(x.i)).length, r = racha(), dias = Array.from({ length: 28 }, (_, i) => masDias(hoy(), i - 27));
  return `<div class="pag stack-g"><header class="stack"><h1>Tu rutina</h1><p class="lee">La disciplina no es tener ganas todos los días. Es que el día ya esté decidido antes de despertarte.</p></header>
  <section class="stack"><div class="entre"><h2>El día de hoy</h2><div class="chips" role="group" aria-label="Tiempo disponible">${TIEMPOS.map(t => `<button data-a="tiempo" data-id="${t}" aria-pressed="${TIEMPOS[tIdx()] === t}">${t} min</button>`).join("")}</div></div>${pasosRutina()}<div><button class="b" data-a="reloj">${UI.reloj ? "Seguir con el reloj" : "Empezar mi día con reloj"}</button></div></section>
  ${m ? tarjMision(m) : `<section class="caja"><h2>Terminaste las 12 semanas</h2><p>Repite desde la semana 3 con un reto mayor.</p></section>`}
  <section class="stack"><h2>${r ? `${r} ${r === 1 ? "día activo" : "días activos"} seguidos` : "Empieza la cadena hoy"}</h2><div class="cal" role="img" aria-label="Últimos 28 días: ${dias.filter(diaActivo).length} activos">${dias.map(d => `<i class="${diaActivo(d) ? "x" : ""} ${d === hoy() ? "h" : ""}">${Number(d.slice(8))}</i>`).join("")}</div><p class="peq sua">Tienes un día libre cada siete sin romper la cadena. Si un día fallas, la regla es una: nunca dos seguidos.</p></section>
  <section class="stack"><h2>Las 12 semanas</h2><p>${hechas} de ${MIS.length} misiones. Una al día. Si pierdes un día, la misión te espera.</p>${SEMANAS.map((s, w) => { const ms = MIS.filter(x => x.w === w), n = ms.filter(x => hechaMis(x.i)).length; return `<details ${m?.w === w ? "open" : ""}><summary>Semana ${w + 1}: ${esc(s[0])} (${n} de 7)</summary><p class="sua">${esc(s[1])}</p><ul class="lis">${ms.map(x => `<li><a href="#mision-${x.i + 1}" class="${hechaMis(x.i) ? "si" : ""}"><span class="marca-ok">${VISTO}</span><span class="c"><b>${esc(x.t)}</b><span>${x.min} min</span></span></a></li>`).join("")}</ul></details>`; }).join("")}</section>
  <section class="nota lee"><h3>Tres reglas para no abandonar</h3><p>Pega cada bloque a algo que ya haces: después de lavarme los dientes, abro la app. Los días malos haz la versión de 30 minutos. Y duerme: sin ocho o nueve horas, todo lo demás rinde la mitad.</p></section></div>`;
};
const tarjMision = (m, h = "h2") => { const ok = hechaMis(m.i); return `<section class="mision stack"><p class="sobre-t">Semana ${m.w + 1}, ${esc(m.sem.toLowerCase())}</p><${h}>${esc(m.t)}</${h}><p class="idea">${esc(m.x)}</p><div class="fila"><button class="b claro" data-a="mision" data-id="${m.i}" ${ok ? "disabled" : ""}>${ok ? "Hecha. Mañana, la siguiente" : "La cumplí"}</button><a class="b linea" href="#${m.a}">Ir a hacerla</a><span>${m.min} min</span></div></section>`; };
V.mision = n => { const m = MIS[Number(n) - 1]; return m ? `<div class="pag stack-g"><p class="miga"><a href="#rutina">Tu rutina</a></p>${tarjMision(m, "h1")}<div class="fila">${m.i ? `<a href="#mision-${m.i}">Anterior</a>` : ""}${m.i < MIS.length - 1 ? `<a href="#mision-${m.i + 2}">Siguiente</a>` : ""}</div></div>` : perdido(); };

/* Reloj de la rutina: una barra que acompaña en todas las secciones */
let tic = null;
function relojPaso(i) { UI.reloj = { i, fin: Date.now() + RUTINA[i][3][tIdx()] * 6e4, para: 0 }; pintaReloj(); }
function pintaReloj() {
  const el = $("#reloj"), r = UI.reloj; clearInterval(tic); document.body.classList.toggle("con-reloj", !!r);
  if (!r) { el.hidden = true; el.innerHTML = ""; return; }
  const b = RUTINA[r.i], dest = b[4] === "mision" ? `mision-${(misHoy()?.i ?? 0) + 1}` : b[4];
  el.hidden = false;
  el.innerHTML = `<div class="rel-t"><b>${b[1]}</b><span id="rel-n" class="num" role="timer"></span></div><p>${esc(b[2])}</p><div class="fila">${dest ? `<a class="b claro min" href="#${dest}">Abrir</a>` : ""}<button class="b linea min" data-a="pausa">${r.para ? "Seguir" : "Pausa"}</button><button class="b linea min" data-a="sigbloque">${r.i < RUTINA.length - 1 ? "Listo, siguiente" : "Terminar"}</button><button class="b linea min" data-a="cierrareloj">Cerrar</button></div>`;
  const pon = () => { const s = Math.max(0, Math.round(((r.para || r.fin) - (r.para ? 0 : Date.now())) / 1000)), n = $("#rel-n"); if (n) n.textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "Tiempo cumplido"; };
  pon(); if (!r.para) tic = setInterval(pon, 1000);
}
