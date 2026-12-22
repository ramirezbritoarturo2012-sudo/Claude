// Utilidades, fechas, guardado y acceso a Claude
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const V = {};                                                // vistas
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// Fechas siempre en hora local, como AAAA-MM-DD
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hoy = () => ymd(new Date());
const aFecha = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const masDias = (s, n) => { const d = aFecha(s); d.setDate(d.getDate() + n); return ymd(d); };
const difDias = (a, b) => Math.round((aFecha(b) - aFecha(a)) / 864e5);
const fechaLarga = s => aFecha(s).toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" });
const fechaCorta = s => aFecha(s).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });

// Todo se escribe como 1.234,5. Donde se usa 1,234.5, un observador cambia el texto visible (nunca lo que se escribe en un campo)
const PUNTO = ["EUR", "COP", "ARS", "CLP", "UYU", "PYG", "BOB", "CRC", "VES"];
const formato = t => PUNTO.includes(Store.uno("perfil", "yo").mon) ? t : t.replace(/\d{1,3}(?:\.\d{3})+(?:,\d+)?(?![\d])|\d+,\d{1,2}(?!\d)/g, x => x.replace(/[.,]/g, c => c === "." ? "," : "."));
const num = (n, dec = 0) => Number(n).toLocaleString("es", { maximumFractionDigits: dec, useGrouping: "always" });
const dinero = n => {
  const abs = Math.abs(n), dec = abs < 100 && abs % 1 > 0.004 ? 2 : 0;
  const mon = Store.uno("perfil", "yo").mon || "MXN", v = abs.toLocaleString("es", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });
  const sim = new Intl.NumberFormat("es", { style: "currency", currency: mon, currencyDisplay: "narrowSymbol" }).formatToParts(0).find(p => p.type === "currency").value;
  return (n < 0 && Number(abs.toFixed(dec)) ? "−" : "") + (mon === "EUR" ? `${v} €` : `${sim}${sim.length > 1 ? " " : ""}${v}`);
};
// Acepta 1234,5 · 1.234,5 · 1234.5 · 1,234.5
const leerNum = v => {
  let s = String(v).trim().replace(/[^\d.,-]/g, "");
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  return s === "" ? NaN : Number(s);
};

// Texto de Claude: se escapa todo y luego se da formato mínimo
function md(t) {
  const linea = s => esc(s)
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|\s)\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
  let html = "", lista = "";
  const cerrar = () => { if (lista) { html += `</${lista}>`; lista = ""; } };
  for (const cruda of String(t).split("\n")) {
    const l = cruda.trim();
    const li = l.match(/^(?:[-*•]|(\d+)[.)])\s+(.*)/), h = l.match(/^#{1,6}\s+(.*)/);
    if (li) {
      const tipo = li[1] ? "ol" : "ul";
      if (lista !== tipo) { cerrar(); html += `<${tipo}>`; lista = tipo; }
      html += `<li>${linea(li[2])}</li>`;
    } else if (h) { cerrar(); html += `<h3>${linea(h[1])}</h3>`; }
    else if (l && !/^-{3,}$/.test(l)) { cerrar(); html += `<p>${linea(l)}</p>`; }
  }
  cerrar();
  return html;
}

/* Guardado. Cada lista es privada de la persona: data/users/<id>/lists/<lista>.
   Lo que se ve = lo guardado en el servidor + los cambios pendientes de enviar. */
const LISTAS = ["perfil", "les", "dias", "movs", "activos", "hist", "metas", "decisiones", "habitos", "historias", "noticias", "ramas", "ruta", "chat", "exp", "plan", "sim", "deseos"];
const Store = {
  serv: Object.fromEntries(LISTAS.map(l => [l, {}])), lista: {}, pend: [], db: null, base: "", estado: "cargando", alCambiar: () => {},
  todo(l) {
    const r = { ...this.serv[l] };
    for (const p of this.pend) if (p.l === l) { if (p.borra) delete r[p.id]; else r[p.id] = { ...r[p.id], ...p.v }; }
    return r;
  },
  uno(l, id) { return this.todo(l)[id] || {}; },
  hay(l, id) { return id in this.todo(l); },
  items(l) { return Object.entries(this.todo(l)).map(([id, v]) => ({ ...v, id })); },
  lee(l) { return this.estado === "local" || !!this.lista[l]; },
  pon(l, id, v) { this.pend.push({ l, id, v }); this.envia(); this.alCambiar(); },
  quita(l, id) { this.pend.push({ l, id, borra: true }); this.envia(); this.alCambiar(); },
  async envia() {
    if (this.estado === "local") {
      for (const l of new Set(this.pend.map(p => p.l))) this.serv[l] = this.todo(l);
      this.pend = [];
      try { localStorage.setItem("imperio", JSON.stringify(this.serv)); } catch { this.aviso = "Este navegador no permite guardar datos."; }
      return;
    }
    if (!this.db || this.enviando) return;
    this.enviando = true;
    let p;
    // Un cambio espera a que su lista se haya leído del servidor, para no pisar datos de otro dispositivo
    while ((p = this.pend.find(x => this.lista[x.l]))) {
      const ref = this.db.doc(`${this.base}${p.l}/${p.id}`), antes = this.serv[p.l][p.id];
      try {
        if (p.borra) await ref.delete();
        else if (antes) await ref.update(p.v);
        else await ref.set(p.v);
        if (p.borra) delete this.serv[p.l][p.id]; else this.serv[p.l][p.id] = { ...this.serv[p.l][p.id], ...p.v };
        this.pend.splice(this.pend.indexOf(p), 1);
        this.fallo = false;
      } catch (e) { this.fallo = true; break; }
    }
    this.enviando = false;
    this.alCambiar("guardado");
  },
  local() {
    try { Object.assign(this.serv, JSON.parse(localStorage.getItem("imperio") || "{}")); } catch { /* sin almacenamiento */ }
    this.estado = "local"; this.envia(); this.alCambiar();
  },
  async abre() {
    if (!window.claude?.use) return this.local();
    const lento = setTimeout(() => { if (this.estado === "cargando") { this.estado = "lento"; this.alCambiar(); } }, 10000);
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    const id = db && user ? await user.id() : null;
    if (!id) { clearTimeout(lento); return this.local(); }
    this.db = db; this.base = `data/users/${id}/lists/`;
    for (const l of LISTAS) db.collection(this.base + l).onSnapshot(s => {
      clearTimeout(lento);
      const nuevo = Object.fromEntries(s.docs.map(d => [d.id, d.data()])), igual = JSON.stringify(nuevo) === JSON.stringify(this.serv[l]);
      this.serv[l] = nuevo;
      const primera = !s.metadata?.fromCache && !this.lista[l];
      if (primera) { this.lista[l] = true; this.envia(); }
      if (LISTAS.every(x => this.lista[x])) this.estado = "listo";
      if (!igual || primera) this.alCambiar();
    }, () => { clearTimeout(lento); this.estado = "error"; this.alCambiar(); });
  }
};

/* Claude dentro de la página */
const IA = {
  s: null, web: false, lista: false,
  async abre() {
    this.s = window.claude?.use ? await claude.use("sample") : null;
    if (this.s) try { this.web = !!(await this.s.limits()).webSearch; } catch { /* sin búsqueda */ }
    this.lista = true;
  },
  async pide(entrada, { web = false, alTexto, senal } = {}) {
    if (!this.s) throw { code: "sin_claude" };
    return this.s(entrada, { webSearch: web && this.web, cache: false, signal: senal, onText: alTexto ? ({ text }) => alTexto(text) : undefined });
  },
  mensaje(e) {
    return ({
      not_granted: "No diste permiso para usar Claude en esta página. Puedes permitirlo y volver a intentarlo.",
      rate_limited: "Has llegado al límite de uso por ahora. Prueba más tarde.",
      sin_claude: "Claude solo responde cuando abres esta app desde claude.ai con tu cuenta."
    })[e?.code] || (e?.name === "AbortError" || e?.code === "aborted" ? "Detenido." : "Claude no pudo responder. Inténtalo otra vez en un momento.");
  }
};
const sacaJSON = t => { const a = t.indexOf("{"), b = t.lastIndexOf("}"); return JSON.parse(t.slice(a, b + 1)); };
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const fuentesDe = r => (r.sources || []).filter(s => /^https:\/\//.test(s.url)).slice(0, 8).map(s => ({ t: String(s.title || host(s.url)).slice(0, 160), u: s.url }));
