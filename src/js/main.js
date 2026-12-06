// Language switching, mobile menu and scroll animation.

// Tell the CSS that JavaScript works. Without this class nothing is hidden.
document.documentElement.classList.add("js");

const SUPPORTED_LANGS = ["kk", "ru", "en"];
const DEFAULT_LANG = "en";
const STORAGE_KEY = "lang";

const langButtons = document.querySelectorAll(".lang button");
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");

// ---------- language ----------

function getSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LANGS.includes(saved) ? saved : null;
  } catch (e) {
    return null; // storage can be blocked, then we just use the default
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    // ignore, the page still works without saving
  }
}

// Text inside elements: <p data-i18n="key">
// This also updates <title>, because it has data-i18n="meta.title".
function translateTexts(dict) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
}

// Attributes: <img data-i18n-attr="alt:key">, format "attr:key"
function translateAttributes(dict) {
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.getAttribute("data-i18n-attr").split(":");
    if (dict[key] !== undefined) el.setAttribute(attr, dict[key]);
  });
}

// Mark the active language button, so it is highlighted and screen readers know it
function markActiveButton(lang) {
  langButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
  });
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
  const dict = TRANSLATIONS[lang];

  document.documentElement.lang = lang;
  translateTexts(dict);
  translateAttributes(dict);
  markActiveButton(lang);
}

// Visitor clicked a language button: show it and remember it
function chooseLanguage(lang) {
  setLanguage(lang);
  saveLang(lang);
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => chooseLanguage(btn.dataset.lang));
});

// ---------- mobile menu ----------

function closeMenu() {
  nav.classList.remove("nav--open");
  menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav--open");
  menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// after a link is clicked, close the menu so the section is visible
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// the Escape key also closes the menu
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// ---------- scroll animation ----------

// show sections when they appear on screen
const sections = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 }); // 0.1 = when 10% of the section is visible
  sections.forEach((section) => observer.observe(section));
} else {
  // old browsers: just show everything
  sections.forEach((section) => section.classList.add("visible"));
}

setLanguage(getSavedLang() || DEFAULT_LANG);
