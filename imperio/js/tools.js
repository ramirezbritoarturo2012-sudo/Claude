// Calculadoras. Cada una: id, nombre, descripción, campos [id, etiqueta, valor inicial] y cálculo puro.
const mensual = r => Math.pow(1 + r / 100, 1 / 12) - 1;
function crece(ini, mes, r, meses) { const i = mensual(r); let v = ini; const pts = [v]; for (let m = 1; m <= meses; m++) { v = v * (1 + i) + mes; if (m % 12 === 0 || m === meses) pts.push(v); } return pts; }
function deudas(lista, extra, orden) {
  let d = lista.map(x => ({ ...x })).filter(x => x.s > 0), meses = 0, interes = 0;
  const pts = [d.reduce((a, x) => a + x.s, 0)];
  while (d.some(x => x.s > 0.005) && meses < 600) {
    meses++;
    let libre = extra + lista.reduce((a, x) => a + (x.s > 0 ? x.m : 0), 0);
    for (const x of d) if (x.s > 0.005) { const i = x.s * x.r / 1200; x.s += i; interes += i; }
    for (const x of d) { const p = Math.min(x.m, x.s); x.s -= p; libre -= p; }
    for (const x of [...d].sort(orden)) { const p = Math.min(libre, x.s); x.s -= p; libre -= p; }
    pts.push(d.reduce((a, x) => a + x.s, 0));
  }
  return { meses, interes, pts, fin: meses < 600 };
}
const tiempo = m => { const a = Math.floor(m / 12), r = Math.round(m % 12); return [a && `${a} ${a === 1 ? "año" : "años"}`, r && `${r} ${r === 1 ? "mes" : "meses"}`].filter(Boolean).join(" y ") || "ya"; };

const TOOLS = [
{ id: "interes", n: "Interés compuesto", d: "Cuánto crece tu dinero con el tiempo", c: [["ini", "Dinero inicial", 100], ["mes", "Aportación al mes", 50], ["r", "Rentabilidad anual (%)", 7], ["inf", "Inflación anual (%)", 3], ["a", "Años", 40]],
  run(v) {
    const a = Math.min(70, Math.max(1, Math.round(v.a))), tot = crece(v.ini, v.mes, v.r, a * 12), ap = tot.map((_, y) => v.ini + v.mes * 12 * y), fin = tot.at(-1);
    return { big: ["Tendrías", dinero(fin)], filas: [["Pusiste tú", dinero(ap.at(-1))], ["Lo puso el tiempo", dinero(fin - ap.at(-1))], ["Con el poder de compra de hoy", dinero(fin / Math.pow(1 + v.inf / 100, a))]],
      series: [{ n: "Total", p: tot }, { n: "Aportado", p: ap }], x: "Año", nota: "La rentabilidad real cambia cada año y puede ser negativa. El 7 % es una hipótesis, no una promesa." };
  } },
{ id: "meta", n: "Llegar a una meta", d: "Cuánto falta para un millón, o para mil millones", c: [["obj", "Tu meta", 1000000], ["ini", "Lo que tienes hoy", 0], ["mes", "Aportación al mes", 300], ["r", "Rentabilidad anual (%)", 7]],
  run(v) {
    const i = mensual(v.r); let x = v.ini, m = 0; const pts = [x];
    while (x < v.obj && m < 1200) { x = x * (1 + i) + v.mes; m++; if (m % 12 === 0) pts.push(x); }
    if (m % 12) pts.push(x);
    const ok = x >= v.obj, nec = a => { const n = a * 12, f = Math.pow(1 + i, n); return Math.max(0, i ? (v.obj - v.ini * f) * i / (f - 1) : (v.obj - v.ini) / n); };
    return { big: ["Llegarías en", ok ? tiempo(m) : "más de 100 años"], filas: [["Para lograrlo en 10 años, al mes", dinero(nec(10))], ["Para lograrlo en 20 años, al mes", dinero(nec(20))], ["Para lograrlo en 30 años, al mes", dinero(nec(30))]],
      series: ok ? [{ n: "Tu dinero", p: pts }] : null, x: "Año", nota: "Prueba con 1.000.000.000. Verás que ahorrar no basta: las fortunas de miles de millones salen de poseer empresas que crecen. Ahorrar te da la libertad para construirlas." };
  } },
{ id: "presupuesto", n: "Presupuesto", d: "Reparte tu ingreso antes de gastarlo", c: [["ing", "Ingreso al mes", 200], ["nec", "Necesidades (%)", 50], ["gus", "Gustos (%)", 30]],
  run(v) {
    const fut = 100 - v.nec - v.gus;
    if (fut < 0) return { big: ["Los porcentajes suman", `${num(v.nec + v.gus)} %`], filas: [["Te pasas en", dinero(v.ing * -fut / 100)]], nota: "Baja necesidades o gustos hasta que quede algo para tu futuro." };
    return { big: [`Para tu futuro (${num(fut)} %)`, dinero(v.ing * fut / 100)], filas: [["Necesidades", dinero(v.ing * v.nec / 100)], ["Gustos", dinero(v.ing * v.gus / 100)], ["Futuro en un año", dinero(v.ing * fut / 100 * 12)]], nota: "50-30-20 es solo un punto de partida. Si tienes pocos gastos fijos, aprovecha para guardar más." };
  } },
{ id: "emergencia", n: "Fondo de emergencia", d: "Tu colchón y cuándo lo completas", c: [["g", "Gastos esenciales al mes", 300], ["m", "Meses de colchón", 3], ["t", "Ya tienes", 0], ["a", "Ahorro al mes", 75]],
  run(v) { const o = v.g * v.m, f = Math.max(0, o - v.t); return { big: ["Tu objetivo", dinero(o)], filas: [["Te falta", dinero(f)], ["Lo completas en", f === 0 ? "ya lo tienes" : v.a > 0 ? tiempo(Math.ceil(f / v.a)) : "nunca, sin ahorro mensual"], ["Hoy cubres", `${num(v.g ? v.t / v.g : 0, 1)} meses`]], nota: "Guárdalo en una cuenta segura y disponible, dentro del límite del seguro de depósitos de tu país." }; } },
{ id: "deudas", n: "Salir de deudas", d: "Compara avalancha y bola de nieve", c: [["s1", "Deuda A: saldo", 1000], ["r1", "Deuda A: interés anual (%)", 36], ["m1", "Deuda A: pago mínimo", 40], ["s2", "Deuda B: saldo", 400], ["r2", "Deuda B: interés anual (%)", 18], ["m2", "Deuda B: pago mínimo", 20], ["e", "Extra al mes", 30]],
  run(v) {
    const l = [{ s: v.s1, r: v.r1, m: v.m1 }, { s: v.s2, r: v.r2, m: v.m2 }], a = deudas(l, v.e, (x, y) => y.r - x.r), b = deudas(l, v.e, (x, y) => x.s - y.s), s = deudas(l, 0, () => 0);
    if (!a.fin) return { big: ["Resultado", "No se termina de pagar"], filas: [], nota: "Los pagos no cubren los intereses. Aumenta el pago mensual o negocia el tipo." };
    return { big: ["Libre de deudas en", tiempo(Math.min(a.meses, b.meses))], filas: [["Avalancha: intereses", `${dinero(a.interes)} en ${tiempo(a.meses)}`], ["Bola de nieve: intereses", `${dinero(b.interes)} en ${tiempo(b.meses)}`], ["Sin pago extra", s.fin ? `${dinero(s.interes)} en ${tiempo(s.meses)}` : "no se termina de pagar"]],
      series: [{ n: "Deuda pendiente (avalancha)", p: a.pts }], x: "Mes", nota: "Cuando una deuda se acaba, su pago pasa a la siguiente." };
  } },
{ id: "comisiones", n: "Comisiones", d: "Lo que un 1 % se lleva en décadas", c: [["ini", "Dinero inicial", 1000], ["mes", "Aportación al mes", 100], ["r", "Rentabilidad antes de comisiones (%)", 7], ["c1", "Comisión del fondo barato (%)", 0.2], ["c2", "Comisión del fondo caro (%)", 1.5], ["a", "Años", 30]],
  run(v) { const a = Math.min(70, Math.max(1, Math.round(v.a))), x = crece(v.ini, v.mes, v.r - v.c1, a * 12), y = crece(v.ini, v.mes, v.r - v.c2, a * 12); return { big: ["La diferencia", dinero(x.at(-1) - y.at(-1))], filas: [["Con el barato", dinero(x.at(-1))], ["Con el caro", dinero(y.at(-1))]], series: [{ n: "Fondo barato", p: x }, { n: "Fondo caro", p: y }], x: "Año", nota: "La comisión se resta de la rentabilidad cada año, y lo que se pierde deja de crecer." }; } },
{ id: "inflacion", n: "Inflación", d: "Qué comprará tu dinero en el futuro", c: [["d", "Dinero hoy", 1000], ["i", "Inflación anual (%)", 5], ["a", "Años", 10]],
  run(v) { const a = Math.min(70, Math.max(1, Math.round(v.a))), p = Array.from({ length: a + 1 }, (_, y) => v.d / Math.pow(1 + v.i / 100, y)); return { big: ["Comprará como hoy", dinero(p.at(-1))], filas: [["Poder de compra perdido", `${num((1 - 1 / Math.pow(1 + v.i / 100, a)) * 100, 1)} %`], ["Lo que hoy cuesta eso costará", dinero(v.d * Math.pow(1 + v.i / 100, a))]], series: [{ n: "Poder de compra", p }], x: "Año", nota: "Por eso el dinero de largo plazo necesita rendir más que la inflación." }; } },
{ id: "equilibrio", n: "Punto de equilibrio", d: "Cuánto vender para no perder", c: [["f", "Costes fijos al mes", 600], ["p", "Precio por unidad", 25], ["c", "Coste por unidad", 10], ["v", "Ventas previstas al mes", 60]],
  run(v) { const m = v.p - v.c; if (m <= 0) return { big: ["Resultado", "Pierdes en cada venta"], filas: [["Margen por unidad", dinero(m)]], nota: "Sube el precio o baja el coste. Vender más empeoraría las cosas." }; const e = Math.ceil(v.f / m); return { big: ["Necesitas vender", `${num(e)} al mes`], filas: [["Margen por unidad", dinero(m)], ["Ganancia con tus ventas previstas", dinero(v.v * m - v.f)], ["Margen de seguridad", v.v ? `${num((v.v - e) / v.v * 100)} %` : "sin datos"]], nota: "Incluye en los costes fijos un sueldo para ti, aunque aún no lo cobres." }; } },
{ id: "cliente", n: "Rentabilidad por cliente", d: "LTV, CAC y plazo de recuperación", c: [["p", "Ingreso por cliente al mes", 10], ["m", "Margen (%)", 60], ["b", "Clientes que se van al mes (%)", 5], ["c", "Coste de conseguir un cliente", 30]],
  run(v) { const g = v.p * v.m / 100, l = v.b > 0 ? g / (v.b / 100) : Infinity, r = v.c > 0 ? l / v.c : Infinity; if (!isFinite(l)) return { big: ["Falta un dato", "bajas"], filas: [], nota: "Pon un porcentaje de bajas mayor que cero. Ningún negocio conserva a todos." }; return { big: ["Valor de vida del cliente", dinero(l)], filas: [["Relación LTV / CAC", isFinite(r) ? num(r, 1) : "sin coste"], ["Recuperas el coste en", g > 0 ? `${num(v.c / g, 1)} meses` : "nunca"], ["Lectura", r >= 3 ? "Sano: puedes crecer" : r >= 1 ? "Justo: mejora margen o retención" : "Pierdes dinero con cada cliente"]], nota: "La regla de 3 a 1 es orientativa." }; } },
{ id: "dcf", n: "Valorar un negocio (DCF)", d: "La caja futura, traída a hoy", c: [["f", "Flujo de caja del primer año", 100], ["g", "Crecimiento anual, 5 años (%)", 10], ["r", "Tasa de descuento (%)", 10], ["t", "Crecimiento final (%)", 2], ["p", "Precio que te piden", 1200]],
  run(v) {
    if (v.r <= v.t) return { big: ["Resultado", "No se puede calcular"], filas: [], nota: "La tasa de descuento debe ser mayor que el crecimiento final." };
    const val = r => { let f = v.f, s = 0; for (let i = 1; i <= 5; i++) { s += f / Math.pow(1 + r / 100, i); if (i < 5) f *= 1 + v.g / 100; } const t = f * (1 + v.t / 100) / ((r - v.t) / 100) / Math.pow(1 + r / 100, 5); return { s, t, x: s + t }; };
    const b = val(v.r), alto = val(v.r + 2), bajo = v.r - 2 > v.t ? val(v.r - 2) : null;
    return { big: ["Valor estimado", dinero(b.x)], filas: [["Depende del valor final", `${num(b.t / b.x * 100)} %`], ["Si la tasa sube 2 puntos", dinero(alto.x)], ["Si la tasa baja 2 puntos", bajo ? dinero(bajo.x) : "no calculable"], ["Margen frente al precio", v.p > 0 ? `${num((1 - v.p / b.x) * 100)} %` : "sin precio"]], nota: "Trabaja con un rango, no con una cifra. Pequeños cambios mueven mucho el resultado." };
  } },
{ id: "estudios", n: "Retorno de estudiar", d: "Coste real de una carrera y cuándo se recupera", c: [["m", "Coste al año (matrícula, vivienda, libros)", 5000], ["a", "Años de carrera", 4], ["b", "Becas al año", 1000], ["s", "Sueldo anual sin la carrera", 7000], ["g", "Sueldo anual con la carrera", 13000]],
  run(v) { const c = (v.m - v.b) * v.a, t = c + v.s * v.a, d = v.g - v.s; return { big: ["Coste real", dinero(t)], filas: [["Pagas de tu bolsillo", dinero(c)], ["Sueldo al que renuncias", dinero(v.s * v.a)], ["Ganas de más al año", dinero(d)], ["Recuperas todo en", d > 0 ? `${num(t / d, 1)} años de trabajo` : "no se recupera con estos sueldos"]], nota: "No incluye intereses, impuestos ni subidas de sueldo. Tampoco lo que vale aprender y conocer gente. Usa sueldos reales de tu país." }; } }
];

/* Gráfico de líneas: se dibuja al ancho real, con cruz y etiqueta al pasar el dedo o el ratón */
function grafico(el, series, xNombre, xs, fmt = dinero) {
  const W = el.clientWidth, H = Math.min(300, Math.max(210, W * 0.42)), M = { t: 14, r: 12, b: 28, l: 12 };
  if (!W) return;
  const n = Math.max(...series.map(s => s.p.length)), todos = series.flatMap(s => s.p), max = Math.max(...todos, 1), min = Math.min(0, ...todos);
  const X = i => M.l + (W - M.l - M.r) * (n > 1 ? i / (n - 1) : 0), Y = v => H - M.b - (H - M.t - M.b) * (v - min) / (max - min);
  const paso = (() => { const b = (max - min) / 3, p = Math.pow(10, Math.floor(Math.log10(b))); return [1, 2, 5, 10].map(k => k * p).find(k => k >= b); })();
  const marcas = []; for (let v = Math.ceil(min / paso) * paso; v <= max; v += paso) marcas.push(v);
  const nom = i => xs ? xs[i] : `${xNombre} ${i}`, et = [...new Set([0, Math.round((n - 1) / 2), n - 1])];
  const corto = v => Math.abs(v) >= 1e6 ? `${num(v / 1e6, 1)} M` : num(v, Math.abs(v) < 10 ? 1 : 0);
  el.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="${esc(series.map(s => s.n).join(" y "))}. Los datos están en la tabla.">
    ${marcas.map(v => `<line class="g-rej" x1="${M.l}" x2="${W - M.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${M.l}" y="${Y(v) - 5}">${corto(v)}</text>`).join("")}
    ${et.map(i => `<text x="${X(i)}" y="${H - 8}" text-anchor="${i === 0 ? "start" : i === n - 1 ? "end" : "middle"}">${esc(nom(i))}</text>`).join("")}
    ${series.map((s, k) => `<path class="g-l s${k}" d="${s.p.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("")}"/><circle class="g-p s${k}" cx="${X(s.p.length - 1)}" cy="${Y(s.p.at(-1))}" r="4"/>`).join("")}
    <line class="g-cruz" y1="${M.t}" y2="${H - M.b}" hidden/></svg><div class="g-tip" hidden></div>`;
  const cruz = $(".g-cruz", el), tip = $(".g-tip", el), svg = $("svg", el);
  const mueve = e => {
    const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.round((e.clientX - r.left - M.l) / (W - M.l - M.r) * (n - 1))));
    cruz.removeAttribute("hidden"); tip.hidden = false; cruz.setAttribute("x1", X(i)); cruz.setAttribute("x2", X(i));
    tip.innerHTML = `<b>${esc(nom(i))}</b>${series.map((s, k) => `<span><i class="s${k}"></i>${esc(s.n)}: ${fmt(s.p[i] ?? s.p.at(-1))}</span>`).join("")}`;
    tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, X(i) + (X(i) > W / 2 ? -tip.offsetWidth - 10 : 10))) + "px";
  };
  svg.onpointermove = svg.onpointerdown = mueve;
  svg.onpointerleave = () => { cruz.setAttribute("hidden", ""); tip.hidden = true; };
}
const bloqueGrafico = (series, x, xs, fmt = dinero) => `<figure class="graf">${series.length > 1 ? `<figcaption>${series.map((s, k) => `<span><i class="s${k}"></i>${esc(s.n)}</span>`).join("")}</figcaption>` : `<figcaption>${esc(series[0].n)}</figcaption>`}<div class="lienzo"></div>
  <details><summary>Ver los datos en tabla</summary><div class="scroll"><table><thead><tr><th>${esc(x)}</th>${series.map(s => `<th>${esc(s.n)}</th>`).join("")}</tr></thead><tbody>${series[0].p.map((_, i) => `<tr><td>${esc(xs ? xs[i] : i)}</td>${series.map(s => `<td>${fmt(s.p[i] ?? 0)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details></figure>`;
