(function () {
  "use strict";

  function detectInitialLang() {
    var allowed = ["de", "en", "pl"];
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase();
    if (allowed.indexOf(q) !== -1) {
      return q;
    }
    var hash = (window.location.hash || "").replace("#", "").toLowerCase();
    if (allowed.indexOf(hash) !== -1) {
      return hash;
    }
    var defaultLang = (document.body.getAttribute("data-default-lang") || "").toLowerCase();
    if (allowed.indexOf(defaultLang) !== -1) {
      return defaultLang;
    }
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (allowed.indexOf(nav) !== -1) {
      return nav;
    }
    return "en";
  }

  function applyLang(lang) {
    var dict = window.KOLTUM_I18N || {};
    var pack = dict[lang] || dict["en"] || dict["de"];
    if (!pack) return;

    document.documentElement.setAttribute("lang", lang);
    if (pack._title) {
      document.title = pack._title;
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(pack, key)) {
        textNodes[i].textContent = pack[key];
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var hKey = htmlNodes[j].getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(pack, hKey)) {
        htmlNodes[j].innerHTML = pack[hKey];
      }
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var k = 0; k < buttons.length; k++) {
      var btnLang = buttons[k].getAttribute("data-lang");
      var isActive = btnLang === lang;
      buttons[k].classList.toggle("active", isActive);
      buttons[k].setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    // Preserve selected language across internal links via ?lang= (no cookies, zero browser storage)
    var internalLinks = document.querySelectorAll("a[data-keep-lang]");
    for (var m = 0; m < internalLinks.length; m++) {
      var base = internalLinks[m].getAttribute("data-keep-lang");
      internalLinks[m].setAttribute("href", base + "?lang=" + lang);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var current = detectInitialLang();
    applyLang(current);

    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var next = this.getAttribute("data-lang");
        applyLang(next);
        if (window.history && window.history.replaceState) {
          var url = new URL(window.location.href);
          url.searchParams.set("lang", next);
          window.history.replaceState(null, "", url.toString());
        }
      });
    }
  });
})();
