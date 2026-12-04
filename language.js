const chosen = new URLSearchParams(location.search).get("lang");
const preferred = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
document.documentElement.lang = chosen === "it" || chosen === "en"
  ? chosen
  : (/^it(?:-|$)/.test(preferred) ? "it" : "en");

document.addEventListener("DOMContentLoaded", () => {
  const language = document.documentElement.lang;
  document.querySelectorAll("header .brand, footer a").forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set("lang", language);
    link.href = url.href;
  });
  document.querySelector(`.language a[hreflang="${language}"]`).setAttribute("aria-current", "true");
});
