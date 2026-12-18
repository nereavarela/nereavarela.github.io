// =========================================================
// LIGHTBOX DE LOS ARTÍCULOS
// Al hacer clic en una foto del artículo (.side-photo img), se abre
// en grande sobre la página, con una X para cerrarla.
// Se cierra con la X, con la tecla Esc o pinchando fuera de la foto.
//
// No hace falta tocar el HTML de las fotos: el script las detecta solo.
// Si quieres que en grande se abra una versión con más resolución,
// añade a la <img> el atributo data-full="foto-grande.jpg".
// Usa los estilos .lightbox que ya tienes en styles.css.
// =========================================================

(() => {
  const photos = document.querySelectorAll(".paper .side-photo img");
  if (!photos.length) return;

  // 1. Crear la ventana una sola vez
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Image viewer");
  dialog.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close">×</button>
    <img class="lightbox-img" src="" alt="">
    <p class="lightbox-caption"></p>`;
  document.body.append(dialog);

  const bigImg = dialog.querySelector(".lightbox-img");
  const caption = dialog.querySelector(".lightbox-caption");

  // Texto del pie de foto, sin la línea de créditos
  function captionOf(img) {
    const figcaption = img.closest("figure")?.querySelector("figcaption");
    if (!figcaption) return "";
    const copy = figcaption.cloneNode(true);
    copy.querySelectorAll(".credit").forEach(el => el.remove());
    return copy.textContent.trim();
  }

  function open(img) {
    bigImg.src = img.dataset.full || img.currentSrc || img.src;
    bigImg.alt = img.alt;
    caption.textContent = captionOf(img);
    dialog.showModal();
  }

  // 2. Cada foto se puede abrir con clic o con el teclado (Enter / espacio)
  photos.forEach(img => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", `Open image: ${img.alt || "photo"}`);

    img.addEventListener("click", () => open(img));
    img.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(img);
      }
    });
  });

  // 3. Cerrar: con la X, pinchando fuera de la foto (Esc ya lo hace <dialog>)
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
})();
