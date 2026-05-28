let translations = {};
let currentLang = localStorage.getItem("lang") || "it";

async function loadLang(lang) {
  try {
    const res = await fetch(`./locales/${lang}.json`);
    translations = await res.json();

    currentLang = lang;
    localStorage.setItem("lang", lang);

    document.documentElement.lang = lang;

    render();
    updateButtons();
  } catch (err) {
    console.error("Errore lingua:", err);
  }
}

function get(key) {
  return key.split(".").reduce((o, i) => o?.[i], translations) || "";
}

function render() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.innerHTML = get(el.dataset.i18n);
  });
}

function updateButtons() {
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === currentLang);
  });
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-lang]");
  if (!btn) return;
  loadLang(btn.dataset.lang);
});

loadLang(currentLang);