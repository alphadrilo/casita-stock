/* Casita Stock 2.10 — Revisar con una foto (nevera, congelador o despensa), que aprende en cada revisión.
   Paso 1 (ver): cada foto va sola a la IA, con todo su detalle (hasta 2576 px), y la IA anota UNA POR UNA las cosas
     que ve, con cómo se ven, cuántas hay y dónde están. Las 3 fotos se analizan al mismo tiempo.
   Paso 2 (emparejar): la app une lo que vio con el inventario de toda la casa (por lo aprendido, el nombre o el
     recorte de referencia) y solo lo dudoso se le pregunta a la IA rápida, con texto.
   Decidir: la app, con las reglas de la persona ("Avisar cuando queden" y Consumo Inteligente). Nada se guarda sin confirmar.
   Aprender: al confirmar, cada producto guarda en p.vision cómo se ve, dónde suele estar, sus nombres en la foto, sus
     errores de conteo, si suele quedar tapado y (si está encendido) un recorte pequeño. La casa guarda lo que no se
     cuenta y el acierto de cada revisión en ajustes/revisar. Las fotos completas nunca se guardan.
   Qué mostrar (2.10): la IA dice de qué tipo es cada cosa (marca, suelto, preparado o nose). Con "Lo que compro" (por
     defecto) las sobras y recipientes sin etiqueta no se preguntan: quedan en "Otras cosas que vi". Ajustes → Qué mostrar. */
const Revisar = (() => {
  const LUGARES = {
    Nevera: { de: "la nevera", tu: "tu nevera", slots: ["Estantes", "Puerta", "Cajones"], tips: ["", "Abre bien la puerta", "Con los cajones abiertos"] },
    Congelador: { de: "el congelador", tu: "tu congelador", slots: ["Arriba", "Abajo", "Puerta"], tips: ["", "", ""] },
    Despensa: { de: "la despensa", tu: "tu despensa", slots: ["Estantes", "Abajo", "Otro lado"], tips: ["", "", ""] },
  };
  const MAX_LADO = 2576, MAX_BYTES = 2400000, MAX_NUEVOS = 20, MAX_REFS = 12, MAX_PISTAS = 40, RECORTE = 200;
  const COMIDA = ["Nevera", "Congelador", "Despensa", "Otro", ""];
  const UBI_CAT = { Nevera: "Otros", Congelador: "Congelados", Despensa: "Despensa" };
  let st = null;     // { lugar, fotos:[{blob,url,img,aviso}|null x3], estado, err, res, act, mover, ctl, abierto, ver }
  let casa = null;   // ajustes/revisar: { recortes, ignorar:[], historial:[{f,lugar,total,ok}] }

  const enLugar = (l) => inventory.filter((p) => (p.ubicacion || "") === l);
  const otrosLugares = (l) => inventory.filter((p) => (p.ubicacion || "") !== l && COMIDA.includes(p.ubicacion || ""));
  const unidadDe = (p) => { try { return uni(p, 2); } catch (e) { return p.unidad || ""; } };
  const clave = (s) => plain(String(s || "")).replace(/[^a-z0-9ñ ]/g, " ").replace(/\s+/g, " ").trim();
  const V = (p) => (p && p.vision) || {};

  /* ---------- Lo que aprendió la casa (ajustes/revisar) ---------- */
  const CASA0 = () => ({ recortes: true, mostrar: "compro", ignorar: [], historial: [] });
  const TIPOS = ["marca", "suelto", "preparado", "nose"];
  const MOSTRAR = { compro: ["Lo que compro", "Lo que tiene marca, frutas, verduras, huevos y carne. Las sobras y recipientes sin etiqueta no se preguntan."], marca: ["Solo con marca", "Solo lo que tiene etiqueta o marca."], todo: ["Todo", "Todo lo que se ve en la foto."] };
  const modo = () => (casa && MOSTRAR[casa.mostrar] ? casa.mostrar : "compro");
  // Lo que no está registrado ni elegido por la persona y, según "Qué mostrar", no se pregunta
  function oculto(d) {
    if (d.id || ["nuevo", "ignorar", "error"].includes(d.como)) return false;
    const m = modo(); if (m === "todo") return false;
    if (d.tipo === "preparado") return true;
    return m === "marca" && !d.tapado && d.tipo !== "marca" && !(d.tipo === "" && d.marca);
  }
  async function leerCasa() {
    if (casa) return casa;
    try {
      if (mode === "db" && db) { const s = await db.doc("ajustes/revisar").get(); casa = { ...CASA0(), ...(s.exists ? s.data() : {}) }; }
      else casa = { ...CASA0(), ...(LS.get("cs-revisar", {}) || {}) };
    } catch (e) { casa = CASA0(); }
    return casa;
  }
  async function guardarCasa() {
    if (!casa) return;
    casa.ignorar = casa.ignorar.slice(-60); casa.historial = casa.historial.slice(-30);
    try { if (mode === "db" && db) await db.doc("ajustes/revisar").set(JSON.parse(JSON.stringify(casa))); else LS.set("cs-revisar", casa); } catch (e) {}
  }
  function acierto(lugar) {
    const h = ((casa && casa.historial) || []).filter((x) => !lugar || x.lugar === lugar);
    if (!h.length) return null;
    const pct = (xs) => { const t = xs.reduce((a, x) => a + x.total, 0); return t ? Math.round((100 * xs.reduce((a, x) => a + x.ok, 0)) / t) : null; };
    return { ahora: pct(h.slice(-3)), antes: h.length > 3 ? pct(h.slice(0, 3)) : null, n: h.length };
  }

  /* ---------- Tarjeta de entrada en Inventario ---------- */
  function tarjetaHTML() {
    if (!canWrite) return "";
    const a = acierto(); if (!casa) leerCasa().then(() => { if (tab === "inv" && !screen && acierto()) render(); });
    return `<section class="card rv-ent"><div class="rv-ent-h"><span class="rv-ic">${icon("cam")}</span><span><b>Revisar con una foto</b><span>${a && a.ahora != null ? `Acierto de tus revisiones: ${a.ahora} %${a.antes != null && a.antes !== a.ahora ? ` (antes ${a.antes} %)` : ""}` : "Toma una foto y te digo qué falta comprar"}</span></span></div>
      <div class="rv-lug" role="group" aria-label="Qué lugar revisar">${Object.keys(LUGARES).map((l) => `<button class="rv-b" data-rvl="${l}">${l}</button>`).join("")}</div></section>`;
  }
  function enlazar() { $$("[data-rvl]").forEach((b) => (b.onclick = () => abrir(b.dataset.rvl))); }

  function abrir(lugar) {
    if (!LUGARES[lugar]) lugar = "Nevera";
    limpiarFotos();
    st = { lugar, fotos: [null, null, null], estado: "fotos", err: "", res: null, act: false, mover: true, ctl: null, abierto: -1, ver: false };
    leerCasa();
    openScreen("revisar", tab);
  }
  function limpiarFotos() { if (st) st.fotos.forEach((f) => f && URL.revokeObjectURL(f.url)); }
  function salir() { if (st && st.ctl) st.ctl.abort(); limpiarFotos(); st = null; closeScreen(); }

  /* ---------- Pantalla de fotos ---------- */
  function pintar(v, bar) {
    if (!st) { closeScreen(); return; }
    const L = LUGARES[st.lugar];
    if (st.estado === "res") return renderRes(v, bar, L);
    const n = st.fotos.filter(Boolean).length, prods = enLugar(st.lugar).length + otrosLugares(st.lugar).length;
    const ocupado = st.estado === "busy";
    v.innerHTML = `<div class="rv-top"><h2 class="rv-h">Revisar ${esc(L.de)}</h2><button class="rv-x" id="rv-x" aria-label="Cerrar">${icon("close")}</button></div>
      ${ocupado ? `<div class="rv-an"><div class="rv-ph">${st.fotos.filter(Boolean)[0] ? `<img src="${st.fotos.filter(Boolean)[0].url}" alt="">` : ""}<div class="rv-scan"></div></div>
        <b>${st.paso === 2 ? "Comparando con tu inventario…" : "Mirando cada foto…"}</b><span>${st.paso === 2 ? "Uso lo que aprendí en otras revisiones" : "Anoto una por una lo que veo"}</span>
        <button class="btn" id="rv-can">Cancelar</button></div>` : `
      <div class="rv-lug" role="tablist" aria-label="Lugar">${Object.keys(LUGARES).map((l) => `<button class="rv-b" role="tab" aria-selected="${l === st.lugar}" data-rvc="${l}">${l}</button>`).join("")}</div>
      <p class="lead" style="margin:10px 0 0">Abre ${esc(L.de)} y toma una foto de cada parte. Mientras más se vea, mejor cuento.</p>
      <div class="rv-fotos">${L.slots.map((s, i) => { const f = st.fotos[i];
        return `<label class="rv-f${f ? " on" : ""}${f && f.aviso ? " warn" : ""}">${f ? `<img src="${f.url}" alt="Foto ${i + 1}"><span class="rv-ok">${icon(f.aviso ? "alert" : "check")}</span>` : `${icon("cam")}<span>${esc(s)}${L.tips[i] ? `<small>${esc(L.tips[i])}</small>` : i ? `<small>opcional</small>` : ""}</span>`}
          <input type="file" accept="image/*" capture="environment" data-rvf="${i}" aria-label="Foto: ${esc(s)}"></label>`; }).join("")}</div>
      ${st.fotos.some((f) => f && f.aviso) ? `<div class="notice warn" role="status">${icon("alert")}<span>${esc(st.fotos.find((f) => f && f.aviso).aviso)} Tócala para tomarla otra vez, o sigue así.</span></div>` : ""}
      ${n ? `<button class="linkbtn" id="rv-borrar">Borrar las fotos</button>` : ""}
      ${st.err ? `<div class="notice bad" role="alert">${icon("alert")}<span>${esc(st.err)}</span></div>` : `<div class="notice ok">${icon("check")}<span><b>Consejos:</b> buena luz, que se vean las etiquetas y mueve lo que tape otras cosas.</span></div>`}
      <p class="hint" style="margin:10px 0 0">Comparo lo que veo con tu inventario y con tu regla “Avisar cuando queden”, y aprendo de lo que me corrijas. Las fotos no se guardan.</p>`}`;
    bar.innerHTML = ocupado ? "" : `<button class="btn primary" id="rv-ir" ${n ? "" : "disabled"}>${icon("scan")}${n ? `Revisar con IA (${plural(n, "foto")})` : "Toma al menos una foto"}</button>`;
    $("#rv-x").onclick = salir;
    if (ocupado) { $("#rv-can").onclick = () => { if (st.ctl) st.ctl.abort(); }; return; }
    $$("[data-rvc]").forEach((b) => (b.onclick = () => { st.lugar = b.dataset.rvc; st.err = ""; pintar(v, bar); }));
    $$("[data-rvf]").forEach((inp) => (inp.onchange = async (e) => {
      const file = e.target.files && e.target.files[0]; e.target.value = ""; if (!file) return;
      try { const f = await prepararFoto(file); const i = +inp.dataset.rvf; if (st.fotos[i]) URL.revokeObjectURL(st.fotos[i].url); st.fotos[i] = f; st.err = ""; }
      catch (err) { st.err = "No pude abrir esa foto. Intenta con otra."; }
      pintar(v, bar);
    }));
    if ($("#rv-borrar")) $("#rv-borrar").onclick = () => { limpiarFotos(); st.fotos = [null, null, null]; pintar(v, bar); };
    if ($("#rv-ir")) $("#rv-ir").onclick = revisar;
  }

  // Foto con todo el detalle que la IA puede ver (hasta 2576 px), sin pasar de ~2,4 MB, y revisión de nitidez y luz
  async function prepararFoto(file) {
    const img = await loadImg(file);
    let lado = MAX_LADO, q = 0.86, blob = null;
    for (let i = 0; i < 5; i++) { blob = await new Promise((r) => resize(img, lado).toBlob(r, "image/jpeg", q)); if (blob.size <= MAX_BYTES) break; lado = Math.round(lado * 0.85); q = Math.max(0.7, q - 0.04); }
    return { blob, url: URL.createObjectURL(blob), img, aviso: calidad(img) };
  }
  // Nitidez (varianza del laplaciano) y luz, en una copia de 512 px. Calibrado con fotos reales de nevera:
  // nítida ≈ 1000, movida ≈ 220, muy movida ≈ 35; oscura: brillo medio < 45.
  function calidad(img) {
    try {
      const c = resize(img, 512), w = c.width, h = c.height, d = c.getContext("2d").getImageData(0, 0, w, h).data;
      const g = new Float32Array(w * h); let suma = 0;
      for (let i = 0; i < w * h; i++) { g[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]; suma += g[i]; }
      if (suma / (w * h) < 45) return "Esa foto salió muy oscura.";
      let s = 0, s2 = 0, n = 0;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, l = g[i - 1] + g[i + 1] + g[i - w] + g[i + w] - 4 * g[i]; s += l; s2 += l * l; n++; }
      const vari = s2 / n - (s / n) ** 2;
      return vari < 120 ? "Esa foto salió movida." : "";
    } catch (e) { return ""; }
  }

  /* ---------- Paso 1: ver (una llamada por foto, al mismo tiempo) ---------- */
  function pistas(lugar) {
    // Lo que la casa ya enseñó: primero lo de este lugar y lo que se ha visto aquí
    const aqui = (p) => (p.ubicacion || "") === lugar || V(p).lugar === lugar;
    const lista = [...inventory.filter(aqui), ...inventory.filter((p) => !aqui(p) && V(p).desc && COMIDA.includes(p.ubicacion || ""))].slice(0, MAX_PISTAS);
    return lista.map((p) => {
      const v = V(p), partes = [`id "${p.id}": ${p.nombre}${p.marca ? " " + p.marca : ""}`];
      if (v.desc) partes.push(v.desc);
      const u = unidadDe(p); if (u) partes.push(`se cuenta en ${u}`);
      if (ppOf(p) > 1) partes.push(`viene en ${packDesc(p, ppOf(p))}`);
      if (v.zona && v.lugar === lugar) partes.push(`suele estar en ${v.zona}`);
      if (v.conteo && v.conteo.real !== v.conteo.ia) partes.push(`la última vez contaste ${v.conteo.ia} y había ${v.conteo.real}`);
      return "- " + partes.join(" · ");
    }).join("\n");
  }
  function referencias(lugar) {
    return inventory.filter((p) => V(p).recorte && (V(p).lugar === lugar || (p.ubicacion || "") === lugar))
      .sort((a, b) => String(V(b).vista || "").localeCompare(String(V(a).vista || ""))).slice(0, MAX_REFS);
  }
  function promptVer(lugar, zona, i, total, refs) {
    const L = LUGARES[lugar], ps = pistas(lugar);
    return `FOTO ${i + 1} de ${total}: la zona "${zona}" de ${L.de} de una casa.
PASO 1 — VER. Eres muy observador y cuidadoso. Anota TODO lo que se ve en esta foto que se guarda o se come en una casa: comida, bebidas, salsas, condimentos y recipientes con comida. No decidas qué comprar.
Hazlo así: recorre la foto de arriba abajo y de izquierda a derecha, revisa cada cosa una por una (también lo del fondo y lo que se ve a medias) y al final junta lo idéntico con su total.
Para cada cosa:
- "nombre": nombre corto y común en español (por ejemplo "Mostaza", "Cottage cheese con piña"). "marca" si se lee.
- "envase": cómo se ve, en pocas palabras (por ejemplo "botella amarilla de apretar, tapa roja").
- "cantidad": cuántas unidades ves. Si viene en un paquete cerrado y no se puede saber, cuenta paquetes y dilo en "nota". Si son muchas iguales (más de 8) y no puedes contarlas bien, da tu mejor número y pon "aprox": true.
- "confianza": "alta" si se ve claro, "media" si casi seguro, "baja" si está tapado, borroso o no sabes qué es.
- "tipo": "marca" si es un producto comprado con etiqueta o marca (aunque no se lea bien); "suelto" si es un alimento que se compra sin etiqueta (frutas, verduras, huevos, carne, pan); "preparado" si es comida hecha en casa o sobras, o un recipiente o bolsa sin etiqueta con algo guardado (tupper, olla, papel aluminio, frasco casero); "nose" si no puedes saberlo.
- "tapado": true si no se puede ver qué hay dentro (olla con tapa, bolsa negra, papel aluminio, recipiente opaco). Anótalo igual, con lo que se ve (por ejemplo "Olla tapada").
- "caja": [x1,y1,x2,y2], dónde está en la foto, de 0 a 1000 (0,0 es arriba a la izquierda).
- "ref": si es uno de los productos de esta casa de abajo, su id.
No inventes: si dudas qué es, dilo con confianza baja. No anotes la nevera, los estantes ni trastes o bolsas vacías.
${ps ? `Productos que esta casa ya te enseñó (úsalos para reconocer y nombrar, pero anota TODO lo que veas aunque no esté aquí):\n${ps}\n` : ""}${refs.length ? `Después de la foto van ${refs.length} recortes de referencia de esta casa, en este orden: ${refs.map((p, k) => `R${k + 1} = id "${p.id}" (${p.nombre})`).join(", ")}. Si algo de la foto es igual a una referencia, pon su id en "ref".\n` : ""}Responde solo JSON: {"esLugar":true,"items":[{"nombre":"","marca":"","envase":"","tipo":"marca","cantidad":1,"confianza":"alta","tapado":false,"aprox":false,"caja":[0,0,0,0],"ref":"","nota":""}]}
Si la foto no muestra ${L.de} ni comida, responde {"esLugar":false,"items":[]}.`;
  }
  const deDataURL = (u) => { const [h, b] = String(u).split(","), bin = atob(b), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: (h.match(/:(.*?);/) || [])[1] || "image/jpeg" }); };

  async function revisar() {
    if (!st || st.estado === "busy") return;
    if (aiState !== "ready") { st.err = "La IA no está conectada. Revisa la guía de instalación."; pintar($("#view"), $("#bar")); return; }
    await leerCasa();
    const L = LUGARES[st.lugar], fotos = st.fotos.map((f, i) => f && { ...f, i, zona: L.slots[i] }).filter(Boolean);
    const refs = casa.recortes !== false ? referencias(st.lugar) : [], refBlobs = refs.map((p) => deDataURL(V(p).recorte));
    st.estado = "busy"; st.paso = 1; st.err = ""; st.ctl = new AbortController(); pintar($("#view"), $("#bar"));
    try {
      const vistas = await Promise.all(fotos.map((f, k) => sample.json(promptVer(st.lugar, f.zona, k, fotos.length, refs), { files: [f.blob, ...refBlobs], modelTier: "default", maxTokens: 5000, signal: st.ctl.signal })
        .then((r) => ({ ok: true, r, f })).catch((e) => ({ ok: false, e, f }))));
      if (!st) return;
      const buenas = vistas.filter((x) => x.ok && x.r && x.r.esLugar !== false);
      if (!buenas.length) { const mala = vistas.find((x) => !x.ok); throw mala ? mala.e : { code: "no_lugar" }; }
      const dets = [];
      for (const x of buenas) for (const it of Array.isArray(x.r.items) ? x.r.items : []) {
        const d = detDe(it, x.f); if (d) dets.push(d);
      }
      st.paso = 2; if (screen === "revisar") pintar($("#view"), $("#bar"));
      await emparejar(dets);
      if (!st) return;
      st.res = armar(dets); st.res.fallaron = vistas.length - buenas.length; st.estado = "res";
      recortarMiniaturas(dets);
    } catch (e) {
      if (!st) return;
      st.estado = "fotos";
      st.err = e && e.code === "cancelled" ? "" : e && e.code === "no_lugar" ? `No veo ${LUGARES[st.lugar].de} en la foto. Abre la puerta y toma la foto de frente.` : (aiHardOff(e) && (aiState = "off"), aiMsg(e));
    }
    if (st) st.ctl = null;
    if (screen === "revisar") { render(); scrollTo(0, 0); }
  }
  function detDe(it, f) {
    if (!it || typeof it !== "object") return null;
    const nombre = String(it.nombre || "").trim().slice(0, 50); if (!nombre) return null;
    const n = Math.max(1, Math.round(+it.cantidad || 1));
    const caja = Array.isArray(it.caja) && it.caja.length === 4 && it.caja.every((x) => isFinite(+x)) ? it.caja.map((x) => Math.max(0, Math.min(1000, +x))) : null;
    return { nombre, marca: String(it.marca || "").trim().slice(0, 40), envase: String(it.envase || "").trim().slice(0, 80), n, n0: n,
      conf: ["alta", "media", "baja"].includes(it.confianza) ? it.confianza : "media", tapado: !!it.tapado, aprox: !!it.aprox, tipo: TIPOS.includes(it.tipo) ? it.tipo : "",
      caja: caja && caja[2] > caja[0] && caja[3] > caja[1] ? caja : null, ref: String(it.ref || ""), nota: String(it.nota || "").slice(0, 80),
      foto: f.i, zona: f.zona, id: "", como: "", categoria: "", toque: false };
  }

  /* ---------- Paso 2: emparejar con el inventario (primero lo aprendido; lo dudoso, a la IA rápida) ---------- */
  async function emparejar(dets) {
    const porId = new Map(inventory.map((p) => [p.id, p]));
    const ign = new Set(((casa && casa.ignorar) || []).map(clave));
    for (const d of dets) {
      const k = clave(d.nombre), km = clave((d.marca ? d.marca + " " : "") + d.nombre), ke = clave(d.envase);
      if (d.ref && porId.has(d.ref)) { d.id = d.ref; d.como = "ref"; continue; }
      const p = inventory.find((x) => clave(x.nombre) === k || clave(x.nombre) === km || (V(x).alias || []).some((a) => a === k || a === km));
      if (p) { d.id = p.id; d.como = (V(p).alias || []).includes(k) || (V(p).alias || []).includes(km) ? "aprendido" : "nombre"; continue; }
      if (ign.has(k) || (d.tapado && ign.has(ke))) { d.como = "ignorar"; continue; }
    }
    const dudosos = dets.filter((d) => !d.id && d.como !== "ignorar" && !d.tapado && d.tipo !== "preparado");
    if (!dudosos.length) return;
    const inv = inventory.filter((p) => COMIDA.includes(p.ubicacion || "")).slice(0, 150).map((p) => {
      const o = { id: p.id, nombre: p.nombre }; if (p.marca) o.marca = p.marca; if (p.tamano) o.tamano = p.tamano; if (p.ubicacion) o.lugar = p.ubicacion; if (V(p).desc) o.seVe = V(p).desc; return o;
    });
    const lista = dudosos.map((d, i) => ({ i, nombre: d.nombre, marca: d.marca || undefined, envase: d.envase || undefined }));
    try {
      const r = await sample.json(`PASO 2 — EMPAREJAR. En una foto de ${LUGARES[st.lugar].de} se vieron estas cosas. Para cada una, dime si es uno de los productos del inventario de esta casa (mismo producto, aunque el nombre o el tamaño cambie un poco; distinto sabor o tipo es otro producto). Si no está, pon "id": null y su "categoria" (una de: ${CATS.join(", ")}).
INVENTARIO: ${JSON.stringify(inv)}
DETECCIONES: ${JSON.stringify(lista)}
Responde solo JSON: {"m":[{"i":0,"id":"...","categoria":"..."}]}`, { modelTier: "quick", maxTokens: 2500, signal: st && st.ctl ? st.ctl.signal : undefined });
      const ids = new Set(inv.map((p) => p.id));
      for (const m of (r && Array.isArray(r.m) ? r.m : [])) {
        const d = dudosos[+m.i]; if (!d) continue;
        if (m.id && ids.has(m.id)) { d.id = m.id; d.como = "ia"; } else if (CATS.includes(m.categoria)) d.categoria = m.categoria;
      }
    } catch (e) { if (e && e.code === "cancelled") throw e; /* sin el paso 2 sigue: lo no emparejado sale como nuevo */ }
  }

  /* ---------- Juntar lo visto y decidir (lo decide la app, no la IA) ---------- */
  function armar(dets) {
    const productos = new Map(), nuevos = new Map();
    const orden = { alta: 2, media: 1, baja: 0 };
    for (const d of dets) {
      if (d.como === "ignorar" || d.como === "error" || oculto(d)) continue;
      if (d.id) {
        const x = productos.get(d.id) || { id: d.id, vistos: 0, confianza: "alta", aprox: false };
        x.vistos += d.n; if (orden[d.conf] < orden[x.confianza]) x.confianza = d.conf; x.aprox = x.aprox || d.aprox;
        productos.set(d.id, x);
      } else if (!d.tapado || d.como === "nuevo") {
        const k = clave(d.nombre), x = nuevos.get(k) || { nombre: d.nombre, cantidad: 0, categoria: d.categoria };
        x.cantidad += d.n; nuevos.set(k, x);
      }
    }
    const R = analizar(st.lugar, { esLugar: true, productos: [...productos.values()], nuevos: [...nuevos.values()] });
    R.dets = dets; R.tapados = dets.filter((d) => d.tapado && !d.id && !["ignorar", "nuevo", "error"].includes(d.como) && !oculto(d));
    R.otras = dets.filter(oculto);
    return R;
  }

  function analizar(lugar, r) {
    const prods = enLugar(lugar), otros = otrosLugares(lugar), porId = new Map([...prods, ...otros].map((p) => [p.id, p]));
    const vistos = new Map();
    for (const it of Array.isArray(r.productos) ? r.productos : []) {
      if (!it || !porId.has(it.id)) continue;
      const n = Math.max(0, Math.round(+it.vistos || 0)), prev = vistos.get(it.id);
      if (!prev || n > prev.n) vistos.set(it.id, { n, conf: ["alta", "media", "baja"].includes(it.confianza) ? it.confianza : "media", aprox: !!it.aprox, nivel: it.nivel || "", nota: String(it.nota || "").slice(0, 80) });
    }
    const enLista = new Set(lista.filter((x) => x.productoId && !x.marcado).map((x) => x.productoId));
    const res = { comprar: [], dudas: [], difs: [], bien: [], yaLista: [], nuevos: [], mover: [], callados: [] };
    const evaluar = (p, n, v) => {
      const pc = { ...p, cantidad: n }; const [s] = status(pc);
      if (s === "ok") return res.bien.push({ p, n });
      if (enLista.has(p.id)) return res.yaLista.push({ p, n });
      const dl = daysLeft(pc), vi = `Vi ${v && v.aprox ? "unos " : ""}${n}`;
      const motivo = n <= (p.minimo || 0) ? `${vi}${p.minimo ? ` · avisas cuando ${p.minimo === 1 ? "queda" : "quedan"} ${p.minimo}` : ""}`
        : dl != null ? `${vi} · se acaba en ${Math.max(1, Math.round(dl))} ${Math.round(dl) === 1 ? "día" : "días"} según tu consumo` : `${vi} · queda poco`;
      const otroLugar = (p.ubicacion || "") !== lugar ? ` · estaba en ${p.ubicacion || "ningún lugar"}` : "";
      res.comprar.push({ p, n, q: recBuy(pc), motivo: motivo + otroLugar + (v && v.conf === "baja" ? " · no estoy segura" : ""), on: !v || v.conf !== "baja" });
    };
    for (const p of prods) {
      const v = vistos.get(p.id);
      if (!v) {
        // Aprendido: lo que suele quedar tapado no se pregunta mientras tu inventario diga que alcanza
        if ((V(p).escondido || 0) >= 2 && status(p)[0] === "ok") { res.callados.push(p); continue; }
        if ((p.cantidad || 0) > 0 || enUso(p)) res.dudas.push({ p, elige: "acabo" });
        else if (!enLista.has(p.id)) res.comprar.push({ p, n: 0, q: recBuy(p), motivo: "No lo vi · ya estaba en 0", on: true });
        else res.yaLista.push({ p, n: 0 });
        continue;
      }
      if ((p.cantidad || 0) - v.n >= 2 && v.conf !== "baja") { res.difs.push({ p, n: v.n, v, elige: "corregir" }); continue; }
      evaluar(p, v.n, v);
    }
    for (const p of otros) {
      const v = vistos.get(p.id); if (!v) continue;
      res.mover.push(p);
      if ((p.cantidad || 0) - v.n >= 2 && v.conf !== "baja") { res.difs.push({ p, n: v.n, v, elige: "corregir" }); continue; }
      evaluar(p, v.n, v);
    }
    const nombres = new Set(inventory.map((p) => norm(p.nombre)));
    const vistosNuevo = new Set();
    res.nuevos = (Array.isArray(r.nuevos) ? r.nuevos : []).map((x) => ({ nombre: String((x && x.nombre) || "").trim().slice(0, 40), n: Math.max(1, Math.round(+x.cantidad || 1)), categoria: CATS.includes(x && x.categoria) ? x.categoria : "", on: true }))
      .filter((x) => { const k = norm(x.nombre); if (!x.nombre || nombres.has(k) || vistosNuevo.has(k)) return false; vistosNuevo.add(k); return true; }).slice(0, MAX_NUEVOS);
    res.vistos = vistos; res.evaluar = evaluar;
    return res;
  }

  // Al corregir algo de "Todo lo que vi", se vuelve a decidir sin perder lo que la persona ya eligió
  function recalcular() {
    const R0 = st.res, on = new Map(R0.comprar.map((c) => [c.p.id, c.on])), du = new Map(R0.dudas.map((d) => [d.p.id, d.elige])), di = new Map(R0.difs.map((d) => [d.p.id, d.elige])), nu = new Map(R0.nuevos.map((x) => [norm(x.nombre), x.on]));
    const R = armar(R0.dets); R.fallaron = R0.fallaron;
    R.comprar.forEach((c) => on.has(c.p.id) && (c.on = on.get(c.p.id))); R.dudas.forEach((d) => du.has(d.p.id) && (d.elige = du.get(d.p.id)));
    R.difs.forEach((d) => di.has(d.p.id) && (d.elige = di.get(d.p.id))); R.nuevos.forEach((x) => nu.has(norm(x.nombre)) && (x.on = nu.get(norm(x.nombre))));
    st.res = R;
  }

  /* ---------- Recortes: miniaturas para ver y referencias para aprender ---------- */
  function recortar(d, lado) {
    const f = st && st.fotos[d.foto]; if (!f || !f.img || !d.caja) return "";
    try {
      const W = f.img.naturalWidth || f.img.width, H = f.img.naturalHeight || f.img.height;
      let [x1, y1, x2, y2] = d.caja.map((v, k) => (v / 1000) * (k % 2 ? H : W));
      const mx = (x2 - x1) * 0.08, my = (y2 - y1) * 0.08; x1 = Math.max(0, x1 - mx); y1 = Math.max(0, y1 - my); x2 = Math.min(W, x2 + mx); y2 = Math.min(H, y2 + my);
      const w = x2 - x1, h = y2 - y1; if (w < 8 || h < 8) return "";
      const s = Math.min(1, lado / Math.max(w, h)), c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
      c.getContext("2d").drawImage(f.img, x1, y1, w, h, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", 0.72);
    } catch (e) { return ""; }
  }
  function recortarMiniaturas(dets) { for (const d of dets) d.mini = recortar(d, 120); }

  /* ---------- Pantalla de resultados ---------- */
  const COMO = { ref: "por su foto", aprendido: "lo aprendí antes", nombre: "por su nombre", ia: "por su parecido" };
  const CONF = { alta: "seguro", media: "casi seguro", baja: "no estoy segura" };
  function etiqueta(d) {
    if (d.como === "ignorar") return "No llevo inventario de esto";
    if (d.como === "error") return "No hay esto";
    if (d.id) { const p = inventory.find((x) => x.id === d.id); return p ? p.nombre : d.nombre; }
    if (d.tapado && d.como !== "nuevo") return `¿Qué es? ${d.nombre}`;
    return `Nuevo: ${d.nombre}`;
  }
  function filaDet(d, i) {
    const abierto = st.abierto === i;
    const sub = d.como === "ignorar" || d.como === "error" ? d.nombre : `Vi ${d.aprox ? "unos " : ""}${d.n} · ${d.zona} · ${CONF[d.conf]}${d.id && COMO[d.como] ? ` · ${COMO[d.como]}` : ""}`;
    const opts = [...inventory].filter((p) => COMIDA.includes(p.ubicacion || "")).sort((a, b) => a.nombre.localeCompare(b.nombre));
    const val = d.como === "ignorar" ? "ignorar" : d.como === "error" ? "error" : d.id ? "p:" + d.id : d.tapado && d.como !== "nuevo" ? "nada" : "nuevo";
    return `<div class="rv-dt${abierto ? " on" : ""}"><button class="rv-r rv-dr" data-rvt="${i}" aria-expanded="${abierto}">
        ${d.mini ? `<img class="rv-th" src="${d.mini}" alt="">` : `<span class="rv-th rv-ini">${esc(d.nombre.charAt(0).toUpperCase())}</span>`}
        <span class="rv-tx"><b>${esc(etiqueta(d))}</b><span>${esc(sub)}</span></span><span class="rv-chev" aria-hidden="true">${icon("edit")}</span></button>
      ${abierto ? `<div class="rv-ed2">
        <label class="rv-sel"><span>Esto es</span><select data-rvs="${i}">
          ${d.tapado ? `<option value="nada"${val === "nada" ? " selected" : ""}>Elige qué es (si no, no se cuenta)</option>` : ""}
          <option value="nuevo"${val === "nuevo" ? " selected" : ""}>Algo nuevo: ${esc(d.nombre)}</option>
          ${opts.map((p) => `<option value="p:${p.id}"${val === "p:" + p.id ? " selected" : ""}>${esc(p.nombre)}${p.ubicacion ? " · " + esc(p.ubicacion) : ""}</option>`).join("")}
          <option value="ignorar"${val === "ignorar" ? " selected" : ""}>No llevar inventario de esto</option>
          <option value="error"${val === "error" ? " selected" : ""}>No hay esto (la IA se equivocó)</option></select></label>
        ${val !== "ignorar" && val !== "error" && val !== "nada" ? `<div class="rv-cant"><span>Cuántos hay</span><div class="stepper sm"><button data-rvm="${i}" aria-label="Quitar uno">−</button><output>${d.n}</output><button data-rvp="${i}" aria-label="Agregar uno">+</button></div></div>` : ""}
      </div>` : ""}</div>`;
  }
  function fila(c, on, i, tipo) {
    const p = c.p;
    return `<div class="rv-r">${tipo === "comprar" ? `<button class="rv-ck${on ? " on" : ""}" data-rvk="${i}" role="checkbox" aria-checked="${on}" aria-label="Comprar ${esc(p.nombre)}">${on ? icon("check") : ""}</button>` : ""}
      ${p.foto ? `<img class="rv-th" src="${esc(p.foto)}" alt="">` : V(p).recorte ? `<img class="rv-th" src="${V(p).recorte}" alt="">` : `<span class="rv-th rv-ini">${esc((p.nombre || "?").charAt(0).toUpperCase())}</span>`}
      <span class="rv-tx"><b>${esc(p.nombre)}</b><span>${esc(c.motivo || "")}</span></span>${tipo === "comprar" ? `<span class="rv-q">+ ${c.q}</span>` : ""}</div>`;
  }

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

  function renderRes(v, bar, L) {
    const R = st.res, sec = (t, n, cl) => `<h3 class="rv-sec">${t} <span class="rv-n ${cl}">${n}</span></h3>`;
    const { items } = plan(), a = acierto(st.lugar), dets = R.dets || [];
    v.innerHTML = `<div class="rv-top"><h2 class="rv-h">Lo que vi en ${esc(L.tu)}</h2><button class="rv-x" id="rv-x" aria-label="Cerrar">${icon("close")}</button></div>
      ${R.fallaron ? `<div class="notice warn">${icon("alert")}<span>No pude revisar ${R.fallaron === 1 ? "una de las fotos" : `${R.fallaron} fotos`}. Te muestro lo de las demás.</span></div>` : ""}
      ${R.difs.length ? sec("Revisa esto", R.difs.length, "w") + `<div class="rv-lst">${R.difs.map((d, i) => `<div class="rv-dud">${fila({ p: d.p, motivo: `El inventario dice ${d.p.cantidad} y en la foto vi ${d.n}` }, false, i, "dif")}
        <div class="rv-ch col"><button data-rvd="${i}" data-o="corregir" aria-pressed="${d.elige === "corregir"}">Hay ${d.n}: corregir${status({ ...d.p, cantidad: d.n })[0] !== "ok" ? " y comprar" : ""}</button><button data-rvd="${i}" data-o="otro" aria-pressed="${d.elige === "otro"}">Las otras están en otro lado</button></div></div>`).join("")}</div>` : ""}
      ${R.comprar.length ? sec("Hay que comprar", R.comprar.length, "b") + `<div class="rv-lst">${R.comprar.map((c, i) => fila(c, c.on, i, "comprar")).join("")}</div>` : ""}
      ${R.dudas.length ? sec("¿Se acabó o está escondido?", R.dudas.length, "w") + `<div class="rv-lst">${R.dudas.map((d, i) => `<div class="rv-dud">${fila({ p: d.p, motivo: `No lo vi · el inventario dice ${d.p.cantidad || "que hay uno abierto"}` }, false, i, "duda")}
        <div class="rv-ch"><button data-rvu="${i}" data-o="acabo" aria-pressed="${d.elige === "acabo"}">Se acabó: comprar</button><button data-rvu="${i}" data-o="esc" aria-pressed="${d.elige === "esc"}">Está escondido</button></div></div>`).join("")}</div>` : ""}
      ${!R.comprar.length && !R.dudas.length && !R.difs.length ? `<section class="card done-card"><div class="ring">${icon("check")}</div><h3>No falta nada en ${esc(L.tu)}</h3><p class="lead">Todo está por encima de lo que pusiste en “Avisar cuando queden”.</p></section>` : ""}
      ${R.callados.length ? `<p class="hint" style="margin:10px 2px 0">No pregunté por ${esc(R.callados.map((p) => p.nombre).join(", "))}: suele quedar tapado y tu inventario dice que alcanza.</p>` : ""}
      ${R.yaLista.length ? `<p class="hint" style="margin:10px 2px 0">Ya estaban en tu lista: ${esc(R.yaLista.map((x) => x.p.nombre).join(", "))}.</p>` : ""}
      ${R.bien.length ? sec("Hay suficiente", R.bien.length, "g") + `<div class="rv-lst"><div class="rv-r"><span class="rv-tx"><span>${esc(R.bien.map((x) => `${x.p.nombre} (${x.n})`).join(" · "))}</span></span></div></div>` : ""}
      ${R.tapados.length ? sec("No sé qué hay aquí", R.tapados.length, "w") + `<p class="hint" style="margin:-2px 2px 8px">Dime qué es y la próxima vez lo sabré. Si no me dices, no lo cuento.</p><div class="rv-lst">${R.tapados.map((d) => filaDet(d, dets.indexOf(d))).join("")}</div>` : ""}
      ${R.nuevos.length ? sec("Vi algo que no tienes registrado", R.nuevos.length, "w") + `<div class="rv-lst">${R.nuevos.map((x, i) => { const d = dets.find((y) => !y.id && clave(y.nombre) === clave(x.nombre));
        return `<div class="rv-r"><button class="rv-ck${x.on ? " on" : ""}" data-rvnk="${i}" role="checkbox" aria-checked="${x.on}" aria-label="Registrar ${esc(x.nombre)}">${x.on ? icon("check") : ""}</button>${d && d.mini ? `<img class="rv-th" src="${d.mini}" alt="">` : `<span class="rv-th rv-ini" style="background:var(--warn-soft);color:var(--warn)">${esc(x.nombre.charAt(0).toUpperCase())}</span>`}<span class="rv-tx"><b>${esc(x.nombre)}</b><span>Vi ${x.n}${x.categoria ? " · " + esc(x.categoria) : ""}</span></span><button class="rv-ed" data-rvn="${i}" aria-label="Editar ${esc(x.nombre)}">${icon("edit")}</button><button class="rv-ed rv-no" data-rvi="${i}" aria-label="No volver a mostrar ${esc(x.nombre)}">${icon("close")}</button></div>`; }).join("")}</div>
        <p class="hint" style="margin:6px 2px 0">Toca ✕ en lo que no quieres contar y no te lo vuelvo a mostrar.</p>
        <button class="btn rv-reg" id="rv-reg"${R.nuevos.some((x) => x.on) ? "" : " disabled"}>${icon("plus")}Registrar ${plural(R.nuevos.filter((x) => x.on).length, "producto")} en ${esc(L.tu)}</button>` : ""}
      ${R.otras.length ? `<button class="rv-todo" id="rv-otr" aria-expanded="${!!st.otras}"><span class="rv-tx"><b>Otras cosas que vi (${R.otras.length})</b><span>${modo() === "marca" ? "Sin etiqueta ni marca" : "Sobras y recipientes sin etiqueta"}: no las cuento${st.otras ? "" : ` · ${esc(R.otras.slice(0, 3).map((d) => d.nombre).join(", "))}${R.otras.length > 3 ? "…" : ""}`}</span></span>${icon(st.otras ? "close" : "edit")}</button>
        ${st.otras ? `<div class="rv-lst">${R.otras.map((d) => `<div class="rv-r">${d.mini ? `<img class="rv-th" src="${d.mini}" alt="">` : `<span class="rv-th rv-ini">${esc(d.nombre.charAt(0).toUpperCase())}</span>`}<span class="rv-tx"><b>${esc(d.nombre)}</b><span>Vi ${d.n} · ${esc(d.zona)}</span></span><button class="btn sm rv-cont" data-rvo="${dets.indexOf(d)}">Contar</button></div>`).join("")}</div>
          <p class="hint" style="margin:6px 2px 0">Toca “Contar” si sí quieres llevar inventario de algo. Lo cambias en Ajustes → Revisar con una foto.</p>` : ""}` : ""}
      <button class="rv-sw" id="rv-act" role="switch" aria-checked="${st.act}"><span class="rv-tx"><b>Actualizar también el inventario</b><span>Pone las cantidades que vi (cuenta como corrección, no como consumo)</span></span><span class="rv-tg${st.act ? " on" : ""}" aria-hidden="true"></span></button>
      ${R.mover.length ? `<button class="rv-sw" id="rv-mov" role="switch" aria-checked="${st.mover}"><span class="rv-tx"><b>Cambiar a ${esc(st.lugar)} ${R.mover.length === 1 ? "el que estaba" : `los ${R.mover.length} que estaban`} en otro lugar</b><span>${esc(R.mover.map((p) => p.nombre).join(", "))}</span></span><span class="rv-tg${st.mover ? " on" : ""}"></span></button>` : ""}
      ${dets.length ? `<button class="rv-todo" id="rv-ver" aria-expanded="${st.ver}"><span class="rv-tx"><b>Todo lo que vi (${dets.length})</b><span>Corrige lo que vi mal: así aprendo para la próxima${a && a.ahora != null ? ` · acierto reciente ${a.ahora} %` : ""}</span></span>${icon(st.ver ? "close" : "edit")}</button>
        ${st.ver ? `<div class="rv-lst">${dets.map((d, i) => (R.tapados.includes(d) ? "" : filaDet(d, i))).join("")}</div>` : ""}` : ""}
      <p class="hint" style="margin:14px 2px 0">Lo que no veo no lo borro: te pregunto. Nada cambia hasta que tocas el botón de abajo.</p>`;
    const n = items.length;
    bar.innerHTML = `<button class="btn primary" id="rv-ok">${n ? `${icon("cart")}Agregar ${plural(n, "producto")} a la lista` : st.act ? `${icon("check")}Actualizar el inventario` : `${icon("check")}Listo`}</button>`;
    $("#rv-x").onclick = salir;
    $$("[data-rvk]").forEach((b) => (b.onclick = () => { const c = R.comprar[+b.dataset.rvk]; c.on = !c.on; render(); }));
    $$("[data-rvu]").forEach((b) => (b.onclick = () => { R.dudas[+b.dataset.rvu].elige = b.dataset.o; render(); }));
    $$("[data-rvd]").forEach((b) => (b.onclick = () => { R.difs[+b.dataset.rvd].elige = b.dataset.o; render(); }));
    $("#rv-act").onclick = () => { st.act = !st.act; render(); };
    $$("[data-rvn]").forEach((b) => (b.onclick = () => nuevoProducto(R.nuevos[+b.dataset.rvn])));
    $$("[data-rvnk]").forEach((b) => (b.onclick = () => { const x = R.nuevos[+b.dataset.rvnk]; x.on = !x.on; render(); }));
    if ($("#rv-mov")) $("#rv-mov").onclick = () => { st.mover = !st.mover; render(); };
    if ($("#rv-reg")) $("#rv-reg").onclick = registrarNuevos;
    if ($("#rv-otr")) $("#rv-otr").onclick = () => { st.otras = !st.otras; render(); };
    $$("[data-rvo]").forEach((b) => (b.onclick = () => { const d = dets[+b.dataset.rvo]; d.como = "nuevo"; recalcular(); render(); }));
    $$("[data-rvi]").forEach((b) => (b.onclick = () => noMostrar(R.nuevos[+b.dataset.rvi])));
    if ($("#rv-ver")) $("#rv-ver").onclick = () => { st.ver = !st.ver; st.abierto = -1; render(); };
    $$("[data-rvt]").forEach((b) => (b.onclick = () => { const i = +b.dataset.rvt; st.abierto = st.abierto === i ? -1 : i; render(); }));
    $$("[data-rvs]").forEach((s) => (s.onchange = () => { const d = dets[+s.dataset.rvs], v2 = s.value; d.toque = true;
      if (v2.startsWith("p:")) { d.id = v2.slice(2); d.como = "tú"; } else { d.id = ""; d.como = v2 === "nada" ? "" : v2; if (v2 === "nada") d.toque = false; }
      recalcular(); render(); }));
    $$("[data-rvm]").forEach((b) => (b.onclick = () => { const d = dets[+b.dataset.rvm]; if (d.n > 1) { d.n--; d.toque = true; d.aprox = false; recalcular(); render(); } }));
    $$("[data-rvp]").forEach((b) => (b.onclick = () => { const d = dets[+b.dataset.rvp]; d.n++; d.toque = true; d.aprox = false; recalcular(); render(); }));
    $("#rv-ok").onclick = aplicar;
  }

  // "No volver a mostrar": se guarda ya en la lista de la casa (con Deshacer)
  async function noMostrar(x) {
    if (!x || !st) return;
    const ds = (st.res.dets || []).filter((d) => !d.id && clave(d.nombre) === clave(x.nombre)), antes = ds.map((d) => d.como);
    ds.forEach((d) => (d.como = "ignorar"));
    await leerCasa(); casa.ignorar.push(x.nombre); await guardarCasa();
    recalcular(); render();
    toast(`No volveré a mostrar ${x.nombre}`, async () => {
      const k = clave(x.nombre); casa.ignorar = casa.ignorar.filter((n) => clave(n) !== k); await guardarCasa();
      if (st && st.res) { ds.forEach((d, j) => (d.como = antes[j])); recalcular(); if (screen === "revisar") render(); }
    });
  }

  /* ---------- Registrar lo nuevo de una vez ---------- */
  async function registrarNuevos() {
    const R = st.res, L = LUGARES[st.lugar], elegidos = R.nuevos.filter((x) => x.on);
    if (!elegidos.length) return;
    const b = $("#rv-reg"); if (b) b.disabled = true;
    const creados = [];
    try {
      for (const x of elegidos) {
        const h = { t: "a", n: x.n, f: today() }; if (me) h.u = me;
        const np = { ...newProduct({ nombre: x.nombre, categoria: x.categoria || UBI_CAT[st.lugar] || "Otros", ubicacion: st.lugar, minimo: 1 }), cantidad: x.n, historial: [h] };
        // Lo que se vio de este producto queda aprendido desde ya
        const ds = (R.dets || []).filter((d) => !d.id && clave(d.nombre) === clave(x.nombre));
        for (const d of ds) { d.id = np.id; d.como = "nuevo-registrado"; }
        if (ds[0]) np.vision = aprendido(np, ds, true);
        await saveP(np); creados.push(np);
      }
      recalcular();
      render();
      toast(`Registré ${plural(creados.length, "producto")} en ${L.tu}`, async () => { for (const p of creados) await store.del("productos", p.id); });
    } catch (e) { if (b) b.disabled = false; writeErr(e); }
  }

  function nuevoProducto(x) {
    const lugar = st.lugar; salir();
    reset(); Object.assign(draft, { nombre: x.nombre, ubicacion: lugar, ubiManual: true, cantidad: x.n });
    if (x.categoria) draft.categoria = x.categoria;
    step = 1; go("add");
  }

  /* ---------- Aprender ---------- */
  // Lo que se guarda en p.vision a partir de lo visto (ds = detecciones de ese producto en esta revisión)
  function aprendido(p, ds, confirmado) {
    const v = { ...V(p) }, d = [...ds].sort((a, b) => ({ alta: 2, media: 1, baja: 0 }[b.conf] - { alta: 2, media: 1, baja: 0 }[a.conf]))[0];
    if (d.envase) v.desc = d.envase;
    v.zona = d.zona; v.lugar = st.lugar; v.vista = today(); v.escondido = 0; v.veces = (v.veces || 0) + 1;
    const alias = new Set(v.alias || []), kp = clave(p.nombre);
    for (const x of ds) { const k = clave(x.nombre); if (k && k !== kp) alias.add(k); const km = clave((x.marca ? x.marca + " " : "") + x.nombre); if (x.marca && km !== kp) alias.add(km); }
    v.alias = [...alias].slice(-8);
    const n0 = ds.reduce((a, x) => a + x.n0, 0), n = ds.reduce((a, x) => a + x.n, 0);
    if (ds.some((x) => x.toque) && n0 !== n) v.conteo = { ia: n0, real: n, f: today() };
    else if (v.conteo && v.conteo.f && v.conteo.f < today()) delete v.conteo;   // ya contó bien: se olvida el error
    if (confirmado && casa && casa.recortes !== false && d.caja && (!v.recorte || ds.some((x) => x.toque) || !v.recorteF || (Date.now() - new Date(v.recorteF).getTime()) > 90 * 864e5)) {
      const r = recortar(d, RECORTE); if (r && r.length < 40000) { v.recorte = r; v.recorteF = today(); }
    }
    return v;
  }
  async function aprender(R) {
    const dets = R.dets || [], porProd = new Map();
    for (const d of dets) if (d.id && d.como !== "ignorar" && d.como !== "error" && d.como !== "nuevo-registrado") { const a = porProd.get(d.id) || []; a.push(d); porProd.set(d.id, a); }
    for (const [id, ds] of porProd) {
      const p = inventory.find((x) => x.id === id); if (!p) continue;
      const v = aprendido(p, ds, true);
      if (JSON.stringify(v) !== JSON.stringify(V(p))) await saveP({ ...inventory.find((x) => x.id === id), vision: v });
    }
    for (const d of R.dudas) {
      const p = inventory.find((x) => x.id === d.p.id); if (!p) continue;
      const v = { ...V(p), escondido: d.elige === "esc" ? (V(p).escondido || 0) + 1 : 0 };
      if (v.escondido !== (V(p).escondido || 0)) await saveP({ ...p, vision: v });
    }
    // Lo que la casa no quiere contar
    for (const d of dets) if (d.como === "ignorar" && d.toque) { casa.ignorar.push(d.nombre); if (d.tapado && d.envase) casa.ignorar.push(d.envase); }
    // Acierto: lo que la persona no tuvo que corregir
    const total = dets.filter((d) => !(d.como === "ignorar" && !d.toque) && !oculto(d)).length;
    if (total) casa.historial.push({ f: today(), lugar: st.lugar, total, ok: total - dets.filter((d) => d.toque).length });
    await guardarCasa();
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
      if (st.mover) for (const m of st.res.mover) {
        const p = inventory.find((x) => x.id === m.id); if (!p || p.ubicacion === st.lugar) continue;
        if (!antes.some((a) => a.id === p.id)) antes.push({ ...p });
        await saveP({ ...p, ubicacion: st.lugar });
      }
      try { await aprender(st.res); } catch (e) { console.error("[Casita Stock] revisar aprender:", e && e.message); }
      const hechos = items.length ? await Recomendar.agregarALista(items) : [];
      const deshacer = async () => { await Recomendar.deshacerLista(hechos); for (const p of antes) { const ahora = inventory.find((x) => x.id === p.id); await saveP(ahora && ahora.cantidad !== p.cantidad && !correcciones.some((c) => c.p.id === p.id) ? { ...p, cantidad: ahora.cantidad, vision: ahora.vision } : { ...p, vision: ahora ? ahora.vision : p.vision }); } };
      salir();
      if (hechos.length) { go("list"); toast(`Agregué ${plural(hechos.length, "producto")} a la lista desde ${L.de}`, deshacer); }
      else if (antes.length) toast(`Actualicé ${plural(antes.length, "producto")} de ${L.de}`, deshacer);
      else if (items.length) toast("Eso ya estaba en tu lista");
      else toast("Listo, aprendí de esta revisión");
    } catch (e) { if (b) b.disabled = false; writeErr(e); }
  }

  /* ---------- Ficha del producto y Ajustes ---------- */
  function fichaHTML(p) {
    const v = V(p); if (!v.desc && !v.recorte) return "";
    return `<section class="card rv-fi"><div class="top"><span class="aitag">${icon("scan")}Cómo se ve en ${esc(LUGARES[v.lugar] ? LUGARES[v.lugar].tu : "tu casa")}</span></div>
      <div class="rv-fi-b">${v.recorte ? `<img src="${v.recorte}" alt="Recorte de ${esc(p.nombre)}">` : ""}<p class="hint" style="margin:0">${esc([v.desc, v.zona ? `suele estar en ${v.zona}` : "", v.vista ? `visto ${fmtDate(v.vista)}` : ""].filter(Boolean).join(" · "))}</p></div>
      ${canWrite ? `<button class="linkbtn danger" id="rv-olv">${icon("trash")}Olvidar cómo se ve</button>` : ""}</section>`;
  }
  function enlazarFicha(p) {
    if ($("#rv-olv")) $("#rv-olv").onclick = async () => { const copia = { ...p }; try { await saveP({ ...p, vision: {} }); toast(`Olvidé cómo se ve ${p.nombre}`, () => saveP(copia)); } catch (e) { writeErr(e); } };
  }
  function ajustesHTML() {
    if (!casa) { leerCasa().then(() => { const h = $("#rv-aj"); if (h) { h.outerHTML = ajustesHTML(); enlazarAjustes(); } }); return `<div id="rv-aj"></div>`; }
    const n = inventory.filter((p) => V(p).desc || V(p).recorte).length, r = inventory.filter((p) => V(p).recorte).length, a = acierto();
    return `<section class="card" id="rv-aj"><span class="aitag">${icon("scan")}Revisar con una foto</span>
      <p class="hint" style="margin:8px 0 0">${n ? `Aprendió cómo se ven ${plural(n, "producto")}${r ? ` (${r} con recorte)` : ""}.` : "Todavía no ha aprendido nada. Aprende cada vez que confirmas una revisión."}${a && a.ahora != null ? ` Acierto reciente: ${a.ahora} %.` : ""}</p>
      <p class="rv-aj-t"><b>Qué mostrar después de revisar</b></p>
      <div class="rv-ch col rv-mos" role="radiogroup" aria-label="Qué mostrar">${Object.entries(MOSTRAR).map(([k, [t, d]]) => `<button role="radio" data-rvmo="${k}" aria-checked="${modo() === k}" aria-pressed="${modo() === k}"><b>${t}</b><span>${d}</span></button>`).join("")}</div>
      <button class="rv-sw" id="rv-rec" role="switch" aria-checked="${casa.recortes !== false}"><span class="rv-tx"><b>Guardar recortes de referencia</b><span>Una miniatura de cada producto, solo cuando lo confirmas. Ayuda a distinguir envases parecidos. Para toda la casa.</span></span><span class="rv-tg${casa.recortes !== false ? " on" : ""}" aria-hidden="true"></span></button>
      ${n || (casa.ignorar || []).length ? `<button class="linkbtn danger" id="rv-borra">${icon("trash")}Borrar todo lo aprendido</button>` : ""}</section>`;
  }
  function enlazarAjustes() {
    $$("[data-rvmo]").forEach((b) => (b.onclick = async () => { casa.mostrar = b.dataset.rvmo; await guardarCasa(); const h = $("#rv-aj"); if (h) { h.outerHTML = ajustesHTML(); enlazarAjustes(); } }));
    if ($("#rv-rec")) $("#rv-rec").onclick = async () => { casa.recortes = casa.recortes === false; await guardarCasa(); const h = $("#rv-aj"); if (h) { h.outerHTML = ajustesHTML(); enlazarAjustes(); } };
    if ($("#rv-borra")) $("#rv-borra").onclick = async () => {
      const b = $("#rv-borra"); if (b.dataset.ok !== "1") { b.dataset.ok = "1"; b.textContent = "Toca otra vez para borrar todo lo aprendido"; return; }
      try { for (const p of inventory.filter((x) => x.vision)) await saveP({ ...p, vision: {} }); casa = { ...CASA0(), recortes: casa.recortes, mostrar: casa.mostrar }; await guardarCasa(); toast("Borré todo lo aprendido"); const h = $("#rv-aj"); if (h) { h.outerHTML = ajustesHTML(); enlazarAjustes(); } } catch (e) { writeErr(e); }
    };
  }

  /* ---------- Lilu: "revisa la nevera" ---------- */
  function deTexto(t) {
    const x = plain(t);
    if (!/\b(revis|mira|chequea|checa|fijate|ve que falta|check|look|scan|see what|what s missing|whats missing)/.test(x)) return "";
    if (/\bcongelador|freezer\b/.test(x)) return "Congelador";
    if (/\bdespensa|alacena|gabinete|pantry|cupboard|cabinet\b/.test(x)) return "Despensa";
    if (/\bnevera|refri|refrigerador|heladera|frigorifico|fridge|refrigerator\b/.test(x)) return "Nevera";
    return "";
  }

  return { tarjetaHTML, enlazar, abrir, render: pintar, deTexto, analizar, LUGARES, fichaHTML, enlazarFicha, ajustesHTML, enlazarAjustes, calidad,
    get estado() { return st; }, get casa() { return casa; }, _reset() { casa = null; } };
})();
window.Revisar = Revisar;
