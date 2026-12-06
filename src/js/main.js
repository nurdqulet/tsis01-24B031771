// Language switching, mobile menu and scroll animation.

// Tell the CSS that JavaScript works. Without this class nothing is hidden.
document.documentElement.classList.add("js");

const SUPPORTED = ["kk", "ru", "en"];
const DEFAULT_LANG = "en";
const STORAGE_KEY = "lang";

function getSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(saved) ? saved : null;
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

function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) lang = DEFAULT_LANG;
  const dict = TRANSLATIONS[lang];

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  // attributes, format "attr:key"
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.getAttribute("data-i18n-attr").split(":");
    if (dict[key] !== undefined) el.setAttribute(attr, dict[key]);
  });

  document.title = dict["meta.title"];

  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
  });

  saveLang(lang);
}

document.querySelectorAll(".lang button").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("nav--open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav--open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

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
  }, { threshold: 0.1 });
  sections.forEach((s) => observer.observe(s));
} else {
  sections.forEach((s) => s.classList.add("visible"));
}

setLanguage(getSavedLang() || DEFAULT_LANG);
