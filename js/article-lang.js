// =========================================================
// SELECTOR DE IDIOMA DE UN ARTÍCULO (EN / ES)
//
// En el HTML del artículo:
//   · Botones:  <button data-set-lang="en">  y  <button data-set-lang="es">
//   · Bloques:  <div data-lang-block="en">  y  <div data-lang-block="es" hidden>
//
// El script:
//   1. Muestra el bloque del idioma elegido y oculta el otro.
//   2. Marca el botón activo (aria-pressed).
//   3. Cambia el idioma de la página (<html lang>) y el título de la pestaña.
//   4. Recuerda la elección para los demás artículos.
//   5. Añade ?lang=es o ?lang=en a la dirección, para compartir el enlace
//      directamente en un idioma.
// =========================================================

(() => {
  const blocks = document.querySelectorAll("[data-lang-block]");
  const buttons = document.querySelectorAll("[data-set-lang]");
  if (!blocks.length || !buttons.length) return;   // artículo en un solo idioma

  const available = [...blocks].map(block => block.dataset.langBlock);
  const STORAGE_KEY = "article-lang";

  // Guardar / leer la preferencia (protegido por si el navegador lo bloquea)
  function getSaved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  }
  function save(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* sin memoria, no pasa nada */ }
  }

  function setLang(lang, store = true) {
    if (!available.includes(lang)) lang = available[0];

    // 1. Mostrar un bloque y ocultar el otro
    blocks.forEach(block => {
      block.hidden = block.dataset.langBlock !== lang;
    });

    // 2. Botón activo
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });

    // 3. Idioma de la página y título de la pestaña
    document.documentElement.lang = lang;
    const active = document.querySelector(`[data-lang-block="${lang}"]`);
    if (active.dataset.title) document.title = active.dataset.title;

    // 5. ?lang=... en la dirección (sin recargar la página)
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);

    // 4. Recordar la elección
    if (store) save(lang);
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => setLang(button.dataset.setLang));
  });

  // Idioma inicial, por orden de prioridad:
  //   1. El de la dirección (?lang=es)
  //   2. El último que eligió esta persona
  //   3. El idioma de su navegador, si está disponible
  //   4. El primero del HTML
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const fromBrowser = (navigator.language || "").slice(0, 2);
  const initial =
    fromUrl ||
    getSaved() ||
    (available.includes(fromBrowser) ? fromBrowser : available[0]);

  setLang(initial, false);
})();
