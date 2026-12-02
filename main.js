// Small progressive enhancements. The page works without this file.
(function () {
  "use strict";

  // ----- Mobile menu -----
  var toggle = document.querySelector(".nav-toggle");
  var list = document.getElementById("nav-list");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    list.classList.toggle("is-open", open);
  }

  if (toggle && list) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    list.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && list.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (list.classList.contains("is-open") && !e.target.closest(".site-header")) setMenu(false);
    });
    window.matchMedia("(min-width: 52em)").addEventListener("change", function () {
      setMenu(false);
    });
  }

  // ----- "Show all" for long lists -----
  // Every item stays in the HTML; extra items are only hidden visually until expanded.
  document.querySelectorAll("[data-collapsible]").forEach(function (el, i) {
    var visible = parseInt(el.getAttribute("data-visible"), 10) || 5;
    var items = Array.prototype.filter.call(el.children, function (c) {
      return c.tagName === "LI" && !c.hidden;
    });
    if (items.length <= visible) return;

    items.slice(visible).forEach(function (li) { li.classList.add("is-extra"); });
    if (!el.id) el.id = "collapsible-" + i;
    el.classList.add("is-collapsed");

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "show-all";
    btn.setAttribute("aria-controls", el.id);
    btn.setAttribute("aria-expanded", "false");
    var total = items.length;
    btn.textContent = "Show all " + total;
    btn.addEventListener("click", function () {
      var collapsed = el.classList.toggle("is-collapsed");
      btn.setAttribute("aria-expanded", String(!collapsed));
      btn.textContent = collapsed ? "Show all " + total : "Show fewer";
      if (!collapsed) {
        // Move focus to the first newly shown item so keyboard users land on it.
        items[visible].setAttribute("tabindex", "-1");
        items[visible].focus({ preventScroll: true });
      }
    });
    el.insertAdjacentElement("afterend", btn);
  });

  // ----- Photo slots -----
  // Optional slots carry `hidden` until their image file is added (see PHOTOS.md),
  // so nothing missing is ever requested. Open the page with ?slots to preview
  // every slot as a labelled grey placeholder.
  function toPlaceholder(fig) {
    var img = fig.querySelector("img");
    var ph = document.createElement("div");
    ph.className = "placeholder";
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", fig.getAttribute("data-label") || "Photo placeholder");
    ph.textContent = fig.getAttribute("data-label") || "Photo";
    if (img) {
      ph.style.aspectRatio = img.getAttribute("width") + " / " + img.getAttribute("height");
      img.replaceWith(ph);
    } else {
      fig.prepend(ph);
    }
  }

  if (/[?&]slots\b/.test(window.location.search)) {
    document.querySelectorAll("figure[data-slot][hidden]").forEach(function (fig) {
      toPlaceholder(fig);
      fig.hidden = false;
    });
  }

  // A required slot (the headshot) falls back to a placeholder if its file is missing.
  document.querySelectorAll("figure[data-slot]:not([hidden]) img").forEach(function (img) {
    function fail() { toPlaceholder(img.closest("figure")); }
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener("error", fail);
  });

  // ----- Footer year -----
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
