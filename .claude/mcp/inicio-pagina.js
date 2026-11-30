// Script de inicio de Playwright MCP (se evalúa en cada página ANTES de los scripts del sitio).
// Objetivo: que probar formularios y enlaces NO abra WhatsApp, correo ni teléfono.
// En vez de salir, deja escrita en la consola (nivel "warning") la URL que se habría abierto:
// se lee con browser_console_messages. No cambia nada del sitio ni del repositorio.
(() => {
  if (window.__ljGuardia) return;
  window.__ljGuardia = true;

  const aviso = (tipo, url) => console.warn('[LJ-GUARDIA] ' + tipo + ' -> ' + url);
  const absoluta = (u) => {
    try { return new URL(String(u), location.href).href; } catch (e) { return String(u); }
  };
  const esExterna = (href) => {
    try {
      const u = new URL(href, location.href);
      if (u.protocol === 'mailto:' || u.protocol === 'tel:') return true;
      return /^https?:$/.test(u.protocol) && u.origin !== location.origin;
    } catch (e) { return true; }
  };

  // window.open: no abre nada. Devuelve un objeto "verdadero" para que el código del sitio
  // no caiga en su alternativa (window.location.href = url), que sí saldría de la página.
  window.open = function (url) {
    aviso('window.open', absoluta(url));
    return { closed: false, opener: null, close() {}, focus() {}, blur() {}, location: { href: '' } };
  };

  // Clic en enlaces externos, mailto: y tel: (fase de captura: corre antes que el código del sitio).
  const alHacerClic = (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a && esExterna(a.href)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      aviso('enlace', a.href);
    }
  };
  document.addEventListener('click', alHacerClic, true);
  document.addEventListener('auxclick', alHacerClic, true); // clic del medio

  // Formularios cuyo destino sea otro origen.
  document.addEventListener('submit', (e) => {
    const f = e.target;
    const destino = absoluta((f.getAttribute && f.getAttribute('action')) || location.href);
    if (esExterna(destino)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      aviso('formulario', destino);
    }
  }, true);
})();
