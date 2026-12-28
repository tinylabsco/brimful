const pages = [...document.querySelectorAll("article")], menu = document.querySelector("select"), known = pages.map(p => p.lang);
// Telefonun dilini sitedeki en yakın dile çevirir.
function nearest(tag) {
  if (!tag) return;
  const full = tag.toLowerCase(), base = full.split("-")[0];
  if (base == "zh") return /hant|tw|hk|mo/.test(full) ? "zh-Hant" : "zh-Hans";
  if (base == "no" || base == "nn") return "nb";
  if (base == "cnr" || base == "sr") return base == "cnr" || full.endsWith("-me") ? "sr-Latn-ME" : "sr-Latn";
  if (base == "es" && full != "es" && full != "es-es") return full == "es-ar" ? "es-AR" : "es";
  if (base == "pt") return full == "pt-pt" ? "pt-PT" : "pt-BR";
  return known.find(l => l.toLowerCase() == full) || known.find(l => l == base);
}
function show(lang) {
  pages.forEach(p => p.classList.toggle("on", p.lang == lang));
  menu.value = lang;
  document.documentElement.lang = lang;
  document.title = pages.find(p => p.lang == lang).dataset.title + " · Brimful";
}
const start = () => show(nearest(decodeURIComponent(location.hash.slice(1))) || navigator.languages.map(nearest).find(Boolean) || "en");
menu.onchange = () => { location.hash = menu.value };
addEventListener("hashchange", start);
document.addEventListener("click", event => { const link = event.target.closest("nav a, .logo"); if (link) link.hash = menu.value });
start();
