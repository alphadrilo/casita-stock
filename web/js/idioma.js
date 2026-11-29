/* Casita Stock 2.8 — Idioma (español / English), elegido en cada teléfono.
   La app está escrita en español. En inglés, este módulo traduce lo que se ve en pantalla (textos y atributos
   placeholder, aria-label, title, alt) con un diccionario exacto y reglas para frases con números o nombres.
   Lo que el teléfono dice en voz alta, los avisos del iPhone y los toasts pasan por I18N.tr(). La IA (Lilu, facturas,
   análisis) responde en inglés porque plataforma.js le pide el idioma en cada llamada.
   Los nombres de productos, tiendas y personas son datos de la casa: nunca se traducen. */
const I18N = (() => {
  const KEY = "cs-idioma";
  const leer = () => { try { return localStorage.getItem(KEY) || "es"; } catch (e) { return "es"; } };
  let lang = leer() === "en" ? "en" : "es";
  const EN = {}; const REGLAS = [];   // los llena idioma-en.js
  const hechos = new Set();
  const esEn = () => lang === "en";

  /* Traducir un texto: exacto (conservando espacios de los lados) o por regla */
  function tr(s) {
    if (lang !== "en" || s == null) return s;
    s = String(s);
    const t = s.trim(); if (!t || !/[a-záéíóúñ]/i.test(t)) return s;
    if (hechos.has(t)) return s;   // ya está en inglés (lo tradujimos antes)
    let r = trTexto(t);
    if (r == null) { falta(t); return s; }
    r = hora(r);
    if (hechos.size < 5000) hechos.add(r.trim());
    return s.replace(t, r);
  }
  // Horas al estilo de EE. UU.: "7:00 a. m." → "7:00 AM"
  const hora = (x) => x.replace(/(\d{1,2}:\d\d)\s?([ap])\.\s?m\./gi, (_, h, a) => h + (a.toLowerCase() === "a" ? " AM" : " PM"));
  function trTexto(t, hondo = 0) {
    let r = EN[t];
    if (r != null) return r;
    for (const [re, fn] of REGLAS) { const m = t.match(re); if (m) return typeof fn === "function" ? fn(m) : t.replace(re, fn); }
    if (hondo > 3) return null;
    const h = hora(t); if (h !== t) { const x = trTexto(h, hondo + 1); return x == null ? h : x; }
    // Frases compuestas: "A · B · C" y varias oraciones; se traduce cada parte (lo que no se conoce, p. ej. un nombre, queda igual)
    const juntar = (partes, sep) => { let alguna = false; const out = partes.map((p) => { const x = p.trim() ? trTexto(p.trim(), hondo + 1) : null; if (x != null) { alguna = true; return x; } return p; }); return alguna ? out.join(sep) : null; };
    if (t.includes(" · ")) { const x = juntar(t.split(" · "), " · "); if (x != null) return x; }
    const oraciones = t.split(/(?<=[.!?])\s+(?=[¿¡A-ZÁÉÍÓÚÑ“])/);
    if (oraciones.length > 1) { const x = juntar(oraciones, " "); if (x != null) return x; }
    return null;
  }
  // Solo para el banco de pruebas: anota textos sin traducir
  const vistos = new Set();
  function falta(t) { if (window.__i18nMiss && !vistos.has(t)) { vistos.add(t); try { window.__i18nMiss(t); } catch (e) {} } }

  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  const SALTAR = new Set(["SCRIPT", "STYLE", "TEXTAREA", "CODE", "svg", "SVG"]);
  const datos = (el) => el.closest && el.closest("[data-dato],.no-tr");
  function nodo(n) {
    if (n.nodeType === 3) {
      const p = n.parentElement; if (!p || SALTAR.has(p.tagName) || p.isContentEditable || datos(p)) return;
      const v = n.nodeValue, nv = tr(v); if (nv !== v) n.nodeValue = nv;
    } else if (n.nodeType === 1) {
      if (SALTAR.has(n.tagName) || datos(n)) return;
      for (const a of ATTRS) { const v = n.getAttribute(a); if (v) { const nv = tr(v); if (nv !== v) n.setAttribute(a, nv); } }
      if ((n.tagName === "INPUT" && (n.type === "button" || n.type === "submit")) && n.value) { const nv = tr(n.value); if (nv !== n.value) n.value = nv; }
      const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: (x) => (x.nodeType === 1 && (SALTAR.has(x.tagName) || datos(x)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
      let x; while ((x = w.nextNode())) {
        if (x.nodeType === 3) { const p = x.parentElement; if (p && !p.isContentEditable) { const v = x.nodeValue, nv = tr(v); if (nv !== v) x.nodeValue = nv; } }
        else { for (const a of ATTRS) { const v = x.getAttribute(a); if (v) { const nv = tr(v); if (nv !== v) x.setAttribute(a, nv); } }
          if (x.tagName === "OPTION" && x.textContent) { /* el texto ya lo traduce el nodo de texto */ } }
      }
    }
  }
  let obs = null;
  function vigilar() {
    if (obs || lang !== "en") return;
    nodo(document.body); document.title = tr(document.title);
    obs = new MutationObserver((ms) => { for (const m of ms) {
      if (m.type === "childList") m.addedNodes.forEach(nodo);
      else if (m.type === "characterData") nodo(m.target);
      else if (m.type === "attributes" && ATTRS.includes(m.attributeName)) nodo(m.target);
    } });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  function poner(nuevo) {
    nuevo = nuevo === "en" ? "en" : "es"; if (nuevo === lang) return;
    try { localStorage.setItem(KEY, nuevo); } catch (e) {}
    location.reload();   // la forma más segura de que todo (pantallas, voz, avisos) quede en el idioma nuevo
  }

  document.documentElement.lang = lang;
  // Se empieza cuando ya cargó el diccionario (idioma-en.js va justo después de este archivo)
  if (lang === "en") { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", vigilar); else setTimeout(vigilar, 0); }

  return {
    get lang() { return lang; }, esEn, tr, poner, EN, REGLAS,
    locale: () => (lang === "en" ? "en-US" : "es-US"),
    vozIdioma: () => (lang === "en" ? "en-US" : ""),
    paraIA: () => (lang === "en" ? "\n\nIMPORTANT: The person uses the app in English. Write every text meant for the person in clear, simple American English (keep product, store and people names exactly as they are). Keep JSON keys, ids and any value that must be picked from a given list (categories, places, units) exactly as written in that list." : ""),
  };
})();
window.I18N = I18N;
