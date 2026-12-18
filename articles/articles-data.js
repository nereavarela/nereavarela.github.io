// =========================================================
// LISTA DE ARTÍCULOS
// Cada vez que publiques uno, añade un bloque { ... } aquí.
// El orden da igual: la página los ordena por fecha.
//
//   slug        → nombre de la carpeta del artículo (minúsculas y guiones)
//   number      → número de "edición" (No. 01, No. 02...)
//   title       → titulo
//   date        → fecha en formato AAAA-MM-DD
//   category    →  fashion, marketing,...
//   readingTime → minutos de lectura (palabras ÷ 200)
//   excerpt     → 1 linea que invita a leer el articulo  
//   tags        → palabras extra para el buscador
// =========================================================

window.ARTICLES = [
  {
    slug: "articulo1",
    number: 1,
    title: "La moda como forma de expresión",
    date: "2026-12-13",
    category: "Fashion",
    readingTime: 10,
    excerpt: "No hace falta decir ninguna palabra para transmitir un mensaje. La moda puede servir como medio de comunicación que sustituye a una voz silenciada.",
    tags: ["luxury", "retail", "technology"]
  },
  {
    slug: "articulo2",
    number: 2,
    title: "¿El marketing masivo en las redes sociales nos infoxica?",
    date: "2026-12-13",
    category: "Fashion",
    readingTime: 5,
    excerpt: "Un análisis del marketing en la era digital en un contexto que premia más la inmediatez que la calidad del contenido.",
    tags: ["marketing", "retail", "technology"]    
  }
];
