// =========================================================
// ARTICLES — portada de /articles
// Lee la lista de window.ARTICLES (articles/articles-data.js) y pinta:
//   1. Los 3 últimos artículos (tarjetas de papel)
//   2. El buscador
//   3. El botón "All articles" con el listado completo
// =========================================================

const articles = (window.ARTICLES || [])
  .slice()
  .sort((a, b) => b.date.localeCompare(a.date));   // más reciente primero

const latestEl = document.getElementById("latest");
const listEl = document.getElementById("all-list");
const searchEl = document.getElementById("search");
const toggleEl = document.getElementById("toggle-all");
const statusEl = document.getElementById("results-status");

let showingAll = false;

// ---------- Utilidades ----------

// "2026-12-13" → "13 Dec 2026"
function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric"
  });
}

// Quita tildes y pasa a minúsculas para que "Moda" encuentre "moda"
function normalize(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function articleUrl(a) {
  return `/articles/${a.slug}/`;
}

function numberLabel(a) {
  return "No. " + String(a.number).padStart(2, "0");
}

// Crea un elemento con clase y texto (textContent: nunca HTML)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ---------- 1. Últimos artículos ----------
function renderLatest() {
  latestEl.replaceChildren();
  articles.slice(0, 3).forEach(a => {
    const card = el("a", "sheet-card");
    card.href = articleUrl(a);

    const meta = el("p", "meta");
    meta.append(el("span", "", `${formatDate(a.date)} · ${a.readingTime} min read`));
    meta.append(el("span", "read", "Read article →"));

    card.append(
      el("span", "num", `${numberLabel(a)} · ${a.category}`),
      el("h3", "", a.title),
      el("p", "excerpt", a.excerpt),
      meta
    );
    latestEl.append(card);
  });
}

// ---------- 2 y 3. Listado (búsqueda o todos) ----------
function renderList(items) {
  listEl.replaceChildren();
  items.forEach(a => {
    const li = el("li");
    const link = el("a");
    link.href = articleUrl(a);

    const info = el("span");
    info.append(el("span", "title", a.title), el("span", "excerpt", a.excerpt));

    link.append(
      el("span", "num", numberLabel(a)),
      info,
      el("span", "meta", formatDate(a.date))
    );
    li.append(link);
    listEl.append(li);
  });
}

function update() {
  const query = normalize(searchEl.value.trim());

  if (query) {
    const results = articles.filter(a =>
      normalize([a.title, a.excerpt, a.category, ...(a.tags || [])].join(" ")).includes(query)
    );
    renderList(results);
    listEl.hidden = false;
    statusEl.textContent = results.length
      ? `${results.length} result${results.length === 1 ? "" : "s"} for "${searchEl.value.trim()}"`
      : `No articles found for "${searchEl.value.trim()}"`;
  } else if (showingAll) {
    renderList(articles);
    listEl.hidden = false;
    statusEl.textContent = `${articles.length} article${articles.length === 1 ? "" : "s"}`;
  } else {
    listEl.hidden = true;
    statusEl.textContent = "";
  }
}

// Botón "All articles"
toggleEl.addEventListener("click", () => {
  showingAll = !showingAll;
  if (showingAll) searchEl.value = "";
  toggleEl.setAttribute("aria-expanded", String(showingAll));
  toggleEl.textContent = showingAll ? "Hide all articles" : "All articles";
  update();
});

// Buscador: filtra mientras escribes
searchEl.addEventListener("input", update);

renderLatest();
update();
