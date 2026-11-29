/* Casita Stock 2.7 — Revisar con una foto (nevera, congelador o despensa).
   La IA solo VE y CUENTA los productos de ese lugar. Quién decide qué comprar es la app, con las reglas de la
   persona: "Avisar cuando queden" (p.minimo) y Consumo Inteligente (status / recBuy). Nada se guarda sin confirmar.
   Las fotos no se guardan: se envían una sola vez a la IA (por /api/ia) y se descartan. */
const Revisar = (() => {
  const LUGARES = {
    Nevera: { de: "la nevera", tu: "tu nevera", slots: ["Estantes", "Puerta", "Cajones"] },
    Congelador: { de: "el congelador", tu: "tu congelador", slots: ["Arriba", "Abajo", "Puerta"] },
    Despensa: { de: "la despensa", tu: "tu despensa", slots: ["Estantes", "Abajo", "Otro lado"] },
  };
  const MAX_LADO = 1568;
  let st = null;   // { lugar, fotos:[{blob,url}|null x3], estado:"fotos"|"busy"|"res", err, res, act, ctl }

  const enLugar = (l) => inventory.filter((p) => (p.ubicacion || "") === l);
  const unidadDe = (p) => { try { return uni(p, 2); } catch (e) { return p.unidad || ""; } };

  /* ---------- Tarjeta de entrada en Inventario ---------- */
  function tarjetaHTML() {
    if (!canWrite) return "";
    return `<section class="card rv-ent"><div class="rv-ent-h"><span class="rv-ic">${icon("cam")}</span><span><b>Revisar con una foto</b><span>Toma una foto y te digo qué falta comprar</span></span></div>
      <div class="rv-lug" role="group" aria-label="Qué lugar revisar">${Object.keys(LUGARES).map((l) => `<button class="rv-b" data-rvl="${l}">${l}</button>`).join("")}</div></section>`;
  }
  function enlazar() { $$("[data-rvl]").forEach((b) => (b.onclick = () => abrir(b.dataset.rvl))); }

  function abrir(lugar) {
    if (!LUGARES[lugar]) lugar = "Nevera";
    limpiarFotos();
    st = { lugar, fotos: [null, null, null], estado: "fotos", err: "", res: null, act: false, ctl: null };
    openScreen("revisar", tab);
  }
  function limpiarFotos() { if (st) st.fotos.forEach((f) => f && URL.revokeObjectURL(f.url)); }
  function salir() { if (st && st.ctl) st.ctl.abort(); limpiarFotos(); st = null; closeScreen(); }

  /* ---------- Pantalla ---------- */
  function pintar(v, bar) {
    if (!st) { closeScreen(); return; }
    const L = LUGARES[st.lugar];
    if (st.estado === "res") return renderRes(v, bar, L);
    const n = st.fotos.filter(Boolean).length, prods = enLugar(st.lugar).length;
    const ocupado = st.estado === "busy";
    v.innerHTML = `<div class="rv-top"><h2 class="rv-h">Revisar ${esc(L.de)}</h2><button class="rv-x" id="rv-x" aria-label="Cerrar">${icon("close")}</button></div>
      ${ocupado ? `<div class="rv-an"><div class="rv-ph">${st.fotos.filter(Boolean)[0] ? `<img src="${st.fotos.filter(Boolean)[0].url}" alt="">` : ""}<div class="rv-scan"></div></div>
        <b>Contando lo que hay…</b><span>Comparando con tu inventario y tus reglas</span>
        <button class="btn" id="rv-can">Cancelar</button></div>` : `
      <div class="rv-lug" role="tablist" aria-label="Lugar">${Object.keys(LUGARES).map((l) => `<button class="rv-b" role="tab" aria-selected="${l === st.lugar}" data-rvc="${l}">${l}</button>`).join("")}</div>
      <p class="lead" style="margin:10px 0 0">Abre ${esc(L.de)} y toma una foto de cada parte. Mientras más se vea, mejor cuento.</p>
      <div class="rv-fotos">${L.slots.map((s, i) => { const f = st.fotos[i];
        return `<label class="rv-f${f ? " on" : ""}">${f ? `<img src="${f.url}" alt="Foto ${i + 1}"><span class="rv-ok">${icon("check")}</span>` : `${icon("cam")}<span>${esc(s)}${i ? `<small>opcional</small>` : ""}</span>`}
          <input type="file" accept="image/*" capture="environment" data-rvf="${i}" aria-label="Foto: ${esc(s)}"></label>`; }).join("")}</div>
      ${n ? `<button class="linkbtn" id="rv-borrar">Borrar las fotos</button>` : ""}
      ${st.err ? `<div class="notice bad" role="alert">${icon("alert")}<span>${esc(st.err)}</span></div>` : `<div class="notice ok">${icon("check")}<span><b>Consejos:</b> buena luz, que se vean las etiquetas y mueve lo que tape otras cosas.</span></div>`}
      <p class="hint" style="margin:10px 0 0">${prods ? `Comparo lo que veo con los <b>${plural(prods, "producto")}</b> que guardas en ${esc(L.de)} y con tu regla “Avisar cuando queden”.` : `Todavía no tienes productos guardados en ${esc(L.de)}. En su ficha, elige “${esc(st.lugar)}” en “Dónde se guarda”.`} La foto no se guarda.</p>`}`;
    bar.innerHTML = ocupado ? "" : `<button class="btn primary" id="rv-ir" ${n && prods ? "" : "disabled"}>${icon("scan")}${n ? `Revisar con IA (${plural(n, "foto")})` : "Toma al menos una foto"}</button>`;
    $("#rv-x").onclick = salir;
    if (ocupado) { $("#rv-can").onclick = () => { if (st.ctl) st.ctl.abort(); }; return; }
    $$("[data-rvc]").forEach((b) => (b.onclick = () => { st.lugar = b.dataset.rvc; st.err = ""; pintar(v, bar); }));
    $$("[data-rvf]").forEach((inp) => (inp.onchange = async (e) => {
      const file = e.target.files && e.target.files[0]; e.target.value = ""; if (!file) return;
      try { const blob = await achicar(file); const i = +inp.dataset.rvf; if (st.fotos[i]) URL.revokeObjectURL(st.fotos[i].url); st.fotos[i] = { blob, url: URL.createObjectURL(blob) }; st.err = ""; }
      catch (err) { st.err = "No pude abrir esa foto. Intenta con otra."; }
      pintar(v, bar);
    }));
    if ($("#rv-borrar")) $("#rv-borrar").onclick = () => { limpiarFotos(); st.fotos = [null, null, null]; pintar(v, bar); };
    if ($("#rv-ir")) $("#rv-ir").onclick = revisar;
  }

  async function achicar(file) {
    const img = await loadImg(file);
    // Máximo unos 900 KB por foto: 3 fotos caben en el límite del servidor (4,4 MB) y cuestan menos
    let lado = MAX_LADO, q = 0.82, blob = null;
    for (let i = 0; i < 4; i++) { blob = await new Promise((r) => resize(img, lado).toBlob(r, "image/jpeg", q)); if (blob.size <= 900000) break; lado = Math.round(lado * 0.82); q = Math.max(0.6, q - 0.06); }
    return blob;
  }

  /* ---------- Llamada a la IA ---------- */
  function prompt(lugar, prods, nFotos) {
    const inv = prods.slice(0, 150).map((p) => {
      const o = { id: p.id, nombre: p.nombre };
      if (p.marca) o.marca = p.marca; if (p.tamano) o.tamano = p.tamano;
      const u = unidadDe(p); if (u) o.contarEn = u;
      if (ppOf(p) > 1) o.vieneEn = packDesc(p, ppOf(p));
      return o;
    });
    return `Estas ${nFotos > 1 ? `${nFotos} fotos son` : "foto es"} de ${LUGARES[lugar].de} de una casa. Tu único trabajo es VER y CONTAR: no decidas qué comprar.
Para cada producto de esta lista que veas en las fotos, cuenta cuántas unidades hay, en la unidad de "contarEn" si la tiene (si viene en paquete cerrado, cuenta las unidades que trae el paquete; si no se puede saber, cuenta paquetes y explícalo en "nota").
Si una misma cosa sale en varias fotos, cuéntala una sola vez. No incluyas productos que no ves: no los inventes ni los adivines.
Envase abierto o a medias: cuéntalo como 1 y pon "nivel": "lleno", "medio" o "poco" solo si se ve el contenido (botella transparente); si es opaco, no pongas nivel.
"confianza": "alta" si lo ves claro, "media" si casi seguro, "baja" si está tapado o borroso.
Además, lista en "nuevos" (máximo 6) los alimentos claros que ves y que NO están en la lista.
Productos de ${LUGARES[lugar].de}: ${JSON.stringify(inv)}
Responde solo JSON: {"esLugar":true,"productos":[{"id":"...","vistos":2,"confianza":"alta","nivel":"medio","nota":""}],"nuevos":[{"nombre":"Limones","cantidad":3}]}
Si las fotos no muestran ${LUGARES[lugar].de} ni comida, responde {"esLugar":false,"productos":[],"nuevos":[]}.`;
  }

  async function revisar() {
    if (!st || st.estado === "busy") return;
    if (aiState !== "ready") { st.err = "La IA no está conectada. Revisa la guía de instalación."; pintar($("#view"), $("#bar")); return; }
    const prods = enLugar(st.lugar), files = st.fotos.filter(Boolean).map((f) => f.blob);
    st.estado = "busy"; st.err = ""; st.ctl = new AbortController(); pintar($("#view"), $("#bar"));
    try {
      const r = await sample.json(prompt(st.lugar, prods, files.length), { files, modelTier: "default", maxTokens: 3000, signal: st.ctl.signal });
      if (!st) return;
      if (!r || r.esLugar === false) throw { code: "no_lugar" };
      st.res = analizar(st.lugar, r); st.estado = "res";
    } catch (e) {
      if (!st) return;
      st.estado = "fotos";
      st.err = e && e.code === "cancelled" ? "" : e && e.code === "no_lugar" ? `No veo ${LUGARES[st.lugar].de} en la foto. Abre la puerta y toma la foto de frente.` : (aiHardOff(e) && (aiState = "off"), aiMsg(e));
    }
    if (st) st.ctl = null;
    if (screen === "revisar") { render(); scrollTo(0, 0); }
  }

  /* ---------- Comparar con el inventario y las reglas (lo decide la app, no la IA) ---------- */
  function analizar(lugar, r) {
    const prods = enLugar(lugar), porId = new Map(prods.map((p) => [p.id, p]));
    const vistos = new Map();
    for (const it of Array.isArray(r.productos) ? r.productos : []) {
      if (!it || !porId.has(it.id)) continue;
      const n = Math.max(0, Math.round(+it.vistos || 0)), prev = vistos.get(it.id);
      if (!prev || n > prev.n) vistos.set(it.id, { n, conf: ["alta", "media", "baja"].includes(it.confianza) ? it.confianza : "media", nivel: it.nivel || "", nota: String(it.nota || "").slice(0, 80) });
    }
    const enLista = new Set(lista.filter((x) => x.productoId && !x.marcado).map((x) => x.productoId));
    const res = { comprar: [], dudas: [], difs: [], bien: [], yaLista: [], nuevos: [] };
    const evaluar = (p, n, v) => {
      const pc = { ...p, cantidad: n }; const [s] = status(pc);
      if (s === "ok") return res.bien.push({ p, n });
      if (enLista.has(p.id)) return res.yaLista.push({ p, n });
      const dl = daysLeft(pc);
      const motivo = n <= (p.minimo || 0) ? `Vi ${n}${p.minimo ? ` · avisas cuando ${p.minimo === 1 ? "queda" : "quedan"} ${p.minimo}` : ""}`
        : dl != null ? `Vi ${n} · se acaba en ${Math.max(1, Math.round(dl))} ${Math.round(dl) === 1 ? "día" : "días"} según tu consumo` : `Vi ${n} · queda poco`;
      res.comprar.push({ p, n, q: recBuy(pc), motivo: motivo + (v && v.conf === "baja" ? " · no estoy segura" : ""), on: !v || v.conf !== "baja" });
    };
    for (const p of prods) {
      const v = vistos.get(p.id);
      if (!v) {
        if ((p.cantidad || 0) > 0 || enUso(p)) res.dudas.push({ p, elige: "acabo" });
        else if (!enLista.has(p.id)) res.comprar.push({ p, n: 0, q: recBuy(p), motivo: "No lo vi · ya estaba en 0", on: true });
        else res.yaLista.push({ p, n: 0 });
        continue;
      }
      if ((p.cantidad || 0) - v.n >= 2 && v.conf !== "baja") { res.difs.push({ p, n: v.n, v, elige: "corregir" }); continue; }
      evaluar(p, v.n, v);
    }
    const nombres = new Set(inventory.map((p) => norm(p.nombre)));
    res.nuevos = (Array.isArray(r.nuevos) ? r.nuevos : []).map((x) => ({ nombre: String((x && x.nombre) || "").trim().slice(0, 40), n: Math.max(1, Math.round(+x.cantidad || 1)) }))
      .filter((x) => x.nombre && !nombres.has(norm(x.nombre))).slice(0, 6);
    res.vistos = vistos; res.evaluar = evaluar;
    return res;
  }

  // Lo que se va a agregar según lo que la persona eligió
  function plan() {
    const R = st.res, items = [], correcciones = [];
    for (const c of R.comprar) if (c.on) items.push({ productoId: c.p.id, cantidad: c.q });
    for (const d of R.dudas) if (d.elige === "acabo") { items.push({ productoId: d.p.id, cantidad: recBuy({ ...d.p, cantidad: 0 }) }); if (st.act) correcciones.push({ p: d.p, n: 0 }); }
    for (const d of R.difs) if (d.elige === "corregir") {
      correcciones.push({ p: d.p, n: d.n });
      const pc = { ...d.p, cantidad: d.n }; if (status(pc)[0] !== "ok") items.push({ productoId: d.p.id, cantidad: recBuy(pc) });
    }
    if (st.act) for (const x of [...R.comprar, ...R.bien, ...R.yaLista]) if (R.vistos.has(x.p.id) && x.n !== x.p.cantidad) correcciones.push({ p: x.p, n: x.n });
    return { items, correcciones };
  }

  function fila(c, on, i, tipo) {
    const p = c.p;
    return `<div class="rv-r">${tipo === "comprar" ? `<button class="rv-ck${on ? " on" : ""}" data-rvk="${i}" role="checkbox" aria-checked="${on}" aria-label="Comprar ${esc(p.nombre)}">${on ? icon("check") : ""}</button>` : ""}
      ${p.foto ? `<img class="rv-th" src="${esc(p.foto)}" alt="">` : `<span class="rv-th rv-ini">${esc((p.nombre || "?").charAt(0).toUpperCase())}</span>`}
      <span class="rv-tx"><b>${esc(p.nombre)}</b><span>${esc(c.motivo || "")}</span></span>${tipo === "comprar" ? `<span class="rv-q">+ ${c.q}</span>` : ""}</div>`;
  }

  function renderRes(v, bar, L) {
    const R = st.res, sec = (t, n, cl) => `<h3 class="rv-sec">${t} <span class="rv-n ${cl}">${n}</span></h3>`;
    const { items } = plan();
    v.innerHTML = `<div class="rv-top"><h2 class="rv-h">Lo que vi en ${esc(L.tu)}</h2><button class="rv-x" id="rv-x" aria-label="Cerrar">${icon("close")}</button></div>
      ${R.difs.length ? sec("Revisa esto", R.difs.length, "w") + `<div class="rv-lst">${R.difs.map((d, i) => `<div class="rv-dud">${fila({ p: d.p, motivo: `El inventario dice ${d.p.cantidad} y en la foto vi ${d.n}` }, false, i, "dif")}
        <div class="rv-ch col"><button data-rvd="${i}" data-o="corregir" aria-pressed="${d.elige === "corregir"}">Hay ${d.n}: corregir${status({ ...d.p, cantidad: d.n })[0] !== "ok" ? " y comprar" : ""}</button><button data-rvd="${i}" data-o="otro" aria-pressed="${d.elige === "otro"}">Las otras están en otro lado</button></div></div>`).join("")}</div>` : ""}
      ${R.comprar.length ? sec("Hay que comprar", R.comprar.length, "b") + `<div class="rv-lst">${R.comprar.map((c, i) => fila(c, c.on, i, "comprar")).join("")}</div>` : ""}
      ${R.dudas.length ? sec("¿Se acabó o está escondido?", R.dudas.length, "w") + `<div class="rv-lst">${R.dudas.map((d, i) => `<div class="rv-dud">${fila({ p: d.p, motivo: `No lo vi · el inventario dice ${d.p.cantidad || "que hay uno abierto"}` }, false, i, "duda")}
        <div class="rv-ch"><button data-rvu="${i}" data-o="acabo" aria-pressed="${d.elige === "acabo"}">Se acabó: comprar</button><button data-rvu="${i}" data-o="esc" aria-pressed="${d.elige === "esc"}">Está escondido</button></div></div>`).join("")}</div>` : ""}
      ${!R.comprar.length && !R.dudas.length && !R.difs.length ? `<section class="card done-card"><div class="ring">${icon("check")}</div><h3>No falta nada en ${esc(L.tu)}</h3><p class="lead">Todo está por encima de lo que pusiste en “Avisar cuando queden”.</p></section>` : ""}
      ${R.yaLista.length ? `<p class="hint" style="margin:10px 2px 0">Ya estaban en tu lista: ${esc(R.yaLista.map((x) => x.p.nombre).join(", "))}.</p>` : ""}
      ${R.bien.length ? sec("Hay suficiente", R.bien.length, "g") + `<div class="rv-lst"><div class="rv-r"><span class="rv-tx"><span>${esc(R.bien.map((x) => `${x.p.nombre} (${x.n})`).join(" · "))}</span></span></div></div>` : ""}
      <button class="rv-sw" id="rv-act" role="switch" aria-checked="${st.act}"><span class="rv-tx"><b>Actualizar también el inventario</b><span>Pone las cantidades que vi (cuenta como corrección, no como consumo)</span></span><span class="rv-tg${st.act ? " on" : ""}" aria-hidden="true"></span></button>
      ${R.nuevos.length ? `<h3 class="rv-sec">Vi algo que no tienes registrado</h3><div class="rv-lst">${R.nuevos.map((x, i) => `<div class="rv-r"><span class="rv-th rv-ini" style="background:var(--warn-soft);color:var(--warn)">${icon("plus")}</span><span class="rv-tx"><b>${esc(x.nombre)}</b><span>Vi ${x.n}</span></span><button class="btn sm" data-rvn="${i}">Agregar</button></div>`).join("")}</div>` : ""}
      <p class="hint" style="margin:14px 2px 0">Lo que no veo no lo borro: te pregunto. Nada cambia hasta que tocas el botón de abajo.</p>`;
    const n = items.length;
    bar.innerHTML = `<button class="btn primary" id="rv-ok">${n ? `${icon("cart")}Agregar ${plural(n, "producto")} a la lista` : st.act ? `${icon("check")}Actualizar el inventario` : `${icon("check")}Listo`}</button>`;
    $("#rv-x").onclick = salir;
    $$("[data-rvk]").forEach((b) => (b.onclick = () => { const c = R.comprar[+b.dataset.rvk]; c.on = !c.on; render(); }));
    $$("[data-rvu]").forEach((b) => (b.onclick = () => { R.dudas[+b.dataset.rvu].elige = b.dataset.o; render(); }));
    $$("[data-rvd]").forEach((b) => (b.onclick = () => { R.difs[+b.dataset.rvd].elige = b.dataset.o; render(); }));
    $("#rv-act").onclick = () => { st.act = !st.act; render(); };
    $$("[data-rvn]").forEach((b) => (b.onclick = () => nuevoProducto(R.nuevos[+b.dataset.rvn])));
    $("#rv-ok").onclick = aplicar;
  }

  function nuevoProducto(x) {
    const lugar = st.lugar; salir();
    reset(); Object.assign(draft, { nombre: x.nombre, ubicacion: lugar, ubiManual: true, cantidad: x.n });
    step = 1; go("add");
  }

  /* ---------- Guardar lo confirmado (con Deshacer) ---------- */
  async function aplicar() {
    const b = $("#rv-ok"); if (b) b.disabled = true;
    const { items, correcciones } = plan(), L = LUGARES[st.lugar];
    const antes = [];
    try {
      for (const c of correcciones) {
        const p = inventory.find((x) => x.id === c.p.id) || c.p; if ((p.cantidad || 0) === c.n) continue;
        antes.push({ ...p });
        let np;
        if (window.Consumo && Consumo.activo(p)) np = Consumo.corregir(p, { sinAbrir: Math.max(0, c.n - (enUso(p) ? 1 : 0)), hayAbierto: enUso(p) && c.n > 0, u: me || "" });
        else { const h = { t: "a", n: c.n - (p.cantidad || 0), f: today() }; if (me) h.u = me; np = { ...p, cantidad: c.n, historial: [...(p.historial || []), h].slice(-40) }; if (c.n === 0) np.vence = ""; }
        await saveP(np);
      }
      const hechos = items.length ? await Recomendar.agregarALista(items) : [];
      const deshacer = async () => { await Recomendar.deshacerLista(hechos); for (const p of antes) await saveP(p); };
      salir();
      if (hechos.length) { go("list"); toast(`Agregué ${plural(hechos.length, "producto")} a la lista desde ${L.de}`, deshacer); }
      else if (antes.length) toast(`Actualicé ${plural(antes.length, "producto")} de ${L.de}`, deshacer);
      else if (items.length) toast("Eso ya estaba en tu lista");
    } catch (e) { if (b) b.disabled = false; writeErr(e); }
  }

  /* ---------- Lilu: "revisa la nevera" ---------- */
  function deTexto(t) {
    const x = plain(t);
    // 2.8: también en inglés ("check the fridge", "what's missing in the pantry")
    if (!/\b(revis|mira|chequea|checa|fijate|ve que falta|check|look|scan|see what|what s missing|whats missing)/.test(x)) return "";
    if (/\bcongelador|freezer\b/.test(x)) return "Congelador";
    if (/\bdespensa|alacena|gabinete|pantry|cupboard|cabinet\b/.test(x)) return "Despensa";
    if (/\bnevera|refri|refrigerador|heladera|frigorifico|fridge|refrigerator\b/.test(x)) return "Nevera";
    return "";
  }

  return { tarjetaHTML, enlazar, abrir, render: pintar, deTexto, analizar, LUGARES, get estado() { return st; } };
})();
window.Revisar = Revisar;
