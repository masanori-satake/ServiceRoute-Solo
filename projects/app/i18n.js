/**
 * ServiceRoute-Solo: i18n.js
 * Localizes static page text via chrome.i18n (data-i18n attributes),
 * following the same approach as the other Solo extensions.
 */

function localizePage() {
  document.documentElement.lang = chrome.i18n.getUILanguage();

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const message = chrome.i18n.getMessage(el.getAttribute("data-i18n"));
    if (message) el.textContent = message;
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const message = chrome.i18n.getMessage(el.getAttribute("data-i18n-title"));
    if (message) {
      el.title = message;
      el.setAttribute("aria-label", message);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const message = chrome.i18n.getMessage(
      el.getAttribute("data-i18n-placeholder"),
    );
    if (message) el.placeholder = message;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const arg = el.getAttribute("data-i18n-arg");
    const message = chrome.i18n.getMessage(
      el.getAttribute("data-i18n-aria-label"),
      arg ? [arg] : undefined,
    );
    if (message) el.setAttribute("aria-label", message);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const message = chrome.i18n.getMessage(el.getAttribute("data-i18n-alt"));
    if (message) el.alt = message;
  });
}

// Scripts are loaded at the end of <body>, so the static DOM above is ready.
// Localize immediately to avoid a flash of the fallback (Japanese) text.
localizePage();
