// La ciudad: diez edificios, uno por pista, con nueve pisos cada uno. Un piso = una lección terminada.
function ciudad(pistas, hechos, ancho) {
  const mov = ancho < 700, W = mov ? 400 : 1160, H = mov ? 330 : 430, suelo = H - (mov ? 30 : 46), pisoMax = mov ? 22 : 31, base = mov ? 14 : 20;
  const margen = mov ? 10 : 40, celda = (W - margen * 2) / 10;
  const anchos = [.78, .66, .86, .62, .8, .7, .88, .64, .76, .7], alturas = [.72, .94, .6, 1, .78, .66, .86, .7, .92, .64];
  // Siluetas lejanas, siempre las mismas
  let lejos = ""; for (let i = 0, x = -10; x < W; i++) { const w = (mov ? 16 : 34) + (i * 37 % 23) * (mov ? .6 : 1.2), h = (mov ? 34 : 60) + (i * 53 % 61) * (mov ? .9 : 1.5); lejos += `<rect x="${x.toFixed(1)}" y="${(suelo - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>`; x += w + 1; }
  const total = pistas.reduce((a, p) => a + hechos(p).length, 0);
  const sigue = pistas.findIndex(p => hechos(p).length < 9);
  const cuerpos = pistas.map((p, i) => {
    const w = celda * anchos[i], x = margen + celda * i + (celda - w) / 2, piso = pisoMax * alturas[i], n = hechos(p).length, y0 = suelo - base, alto = piso * 9, vent = mov ? 2 : 3;
    const vw = w / (vent * 2 + 1);
    let s = `<rect class="c-andamio" x="${x}" y="${y0 - alto}" width="${w}" height="${alto}"/>`;
    for (let k = 1; k < 9; k++) s += `<path class="c-viga" d="M${x} ${y0 - piso * k}h${w}"/>`;
    s += `<rect class="c-muro" x="${x - 2}" y="${y0}" width="${w + 4}" height="${base}"/><rect class="c-puerta" x="${x + w / 2 - vw / 2}" y="${suelo - base * .7}" width="${vw}" height="${base * .7}"/>`;
    for (let k = 0; k < n; k++) {
      const y = y0 - piso * (k + 1);
      s += `<rect class="c-muro" x="${x}" y="${y}" width="${w}" height="${piso + .5}"/>`;
      for (let j = 0; j < vent; j++) s += `<rect class="${(i * 5 + k * 3 + j * 7) % 6 ? "c-luz" : "c-luz apagada"}" x="${x + vw * (j * 2 + 1)}" y="${y + piso * .26}" width="${vw}" height="${piso * .5}"/>`;
    }
    if (n === 9) s += `<path class="c-muro" d="M${x + w * .3} ${y0 - alto}h${w * .4}v${-piso * .5}h${-w * .4}z"/><path class="c-antena" d="M${x + w / 2} ${y0 - alto - piso * .5}v${-piso * .8}"/>`;
    if (i === sigue) {
      const gx = x + w * .5, gy = y0 - alto - (mov ? 6 : 10), br = mov ? 34 : 86;
      s += `<g class="c-grua"><path d="M${gx} ${y0 - piso * n}V${gy - (mov ? 14 : 26)}M${gx - br * .35} ${gy}h${br * 1.35}M${gx} ${gy - (mov ? 14 : 26)}L${gx + br} ${gy}M${gx} ${gy - (mov ? 14 : 26)}L${gx - br * .35} ${gy}"/><g class="c-carga"><path d="M${gx + br * .7} ${gy}v${mov ? 20 : 44}"/><rect x="${gx + br * .7 - (mov ? 7 : 14)}" y="${gy + (mov ? 20 : 44)}" width="${mov ? 14 : 28}" height="${mov ? 6 : 11}"/></g></g>`;
    }
    return `<a href="#academia-${p.id}" aria-label="${esc(p.n)}: ${n} de 9 lecciones">${s}<rect class="c-toque" x="${margen + celda * i}" y="${y0 - alto}" width="${celda}" height="${alto + base}"/></a>`;
  }).join("");
  return `<svg class="ciudad" viewBox="0 0 ${W} ${H}" role="group" aria-label="Tu ciudad: ${total} de 90 pisos construidos">
    <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ci1"/><stop offset=".5" class="ci2"/><stop offset=".86" class="ci3"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#cielo)"/><circle class="c-sol" cx="${W * .8}" cy="${suelo - (mov ? 62 : 96)}" r="${mov ? 34 : 62}"/>
    <g class="c-lejos">${lejos}</g>${cuerpos}<rect class="c-suelo" y="${suelo}" width="${W}" height="${H - suelo}"/></svg>`;
}
