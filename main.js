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
    window.matchMedia("(min-width: 60em)").addEventListener("change", function () {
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

  // ----- Photo albums -----
  // Each album is a centred scroll-snap gallery: the photo in the middle is marked
  // .is-active (full size, slow pan-out); neighbours peek in at the sides.
  // With two or more photos it gets
  // previous/next buttons, a counter, and a slow slideshow that pauses on hover,
  // on keyboard focus, when off-screen, or when the visitor uses the controls.
  // No slideshow at all when the visitor prefers reduced motion.
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var previewSlots = /[?&]slots\b/.test(window.location.search);
  var INTERVAL = 6000;

  function initAlbum(album) {
    var track = album.querySelector(".album-track");
    var carousel = album.querySelector(".carousel");
    if (!track || !carousel) return false;

    if (previewSlots && !track.querySelector("li")) {
      var label = album.querySelector("h3").textContent;
      for (var p = 1; p <= 3; p++) {
        var li = document.createElement("li");
        li.innerHTML = '<div class="frame"><div class="placeholder" role="img"></div></div>';
        li.querySelector(".placeholder").textContent = "Photo: " + label + " " + p;
        li.querySelector(".placeholder").setAttribute("aria-label", "Photo placeholder: " + label + " " + p);
        track.appendChild(li);
      }
    }

    var slides = Array.prototype.filter.call(track.children, function (c) { return c.tagName === "LI"; });
    if (!slides.length) { album.hidden = true; return false; }

    var n = slides.length;
    // Slide semantics go on the inner frame: list items must keep their listitem role.
    slides.forEach(function (li, i) {
      var frame = li.firstElementChild;
      if (!frame) return;
      frame.setAttribute("role", "group");
      frame.setAttribute("aria-roledescription", "slide");
      frame.setAttribute("aria-label", (i + 1) + " of " + n);
    });
    if (n < 2) { slides[0].classList.add("is-active"); return true; }

    var autoplay = !reduceMotion;
    var userPaused = false;
    var hovering = false;
    var focused = false;
    var onScreen = false;

    var controls = document.createElement("div");
    controls.className = "album-controls";
    controls.innerHTML =
      '<button type="button" class="album-btn" aria-label="Previous photo">&larr;</button>' +
      '<span class="album-count"></span>' +
      '<button type="button" class="album-btn" aria-label="Next photo">&rarr;</button>' +
      (autoplay ? '<button type="button" class="album-btn album-pause"></button>' : "");
    carousel.appendChild(controls);

    var btns = controls.querySelectorAll(".album-btn");
    var prev = btns[0], next = btns[1];
    var pauseBtn = controls.querySelector(".album-pause");
    var count = controls.querySelector(".album-count");

    track.setAttribute("tabindex", "0");
    track.setAttribute("aria-label", "Photos, use left and right arrow keys to browse");

    // The slide whose centre is closest to the middle of the strip.
    function index() {
      var mid = track.scrollLeft + track.clientWidth / 2;
      var best = 0, bestDist = Infinity;
      slides.forEach(function (li, i) {
        var d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      return best;
    }
    function leftFor(i) {
      var li = slides[i];
      return li.offsetLeft - (track.clientWidth - li.offsetWidth) / 2;
    }
    function goTo(i, instant) {
      i = (i + n) % n;
      track.scrollTo({ left: leftFor(i), behavior: instant || reduceMotion ? "auto" : "smooth" });
    }
    var current = -1;
    function updateCount() {
      var i = index();
      count.textContent = (i + 1) + " / " + n;
      if (i !== current) {
        if (current >= 0) slides[current].classList.remove("is-active");
        slides[i].classList.add("is-active");
        current = i;
      }
    }

    // Clicking a photo peeking in at the side brings it to the centre.
    slides.forEach(function (li, i) {
      li.addEventListener("click", function () {
        if (i !== current) { setPaused(true); goTo(i); }
      });
    });
    function setPaused(paused) {
      userPaused = paused;
      if (!pauseBtn) return;
      pauseBtn.textContent = paused ? "Play" : "Pause";
      pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      // Announce changes only when the visitor is driving the album.
      count.setAttribute("aria-live", paused ? "polite" : "off");
    }

    function manual(step) {
      setPaused(true);
      goTo(index() + step);
    }

    prev.addEventListener("click", function () { manual(-1); });
    next.addEventListener("click", function () { manual(1); });
    if (pauseBtn) pauseBtn.addEventListener("click", function () { setPaused(!userPaused); });

    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); manual(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); manual(-1); }
    });
    track.addEventListener("pointerdown", function () { setPaused(true); });
    track.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) setPaused(true); }, { passive: true });

    var ticking = false;
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { updateCount(); ticking = false; });
    }, { passive: true });

    carousel.addEventListener("mouseenter", function () { hovering = true; });
    carousel.addEventListener("mouseleave", function () { hovering = false; });
    carousel.addEventListener("focusin", function () { focused = true; });
    carousel.addEventListener("focusout", function (e) {
      if (!carousel.contains(e.relatedTarget)) focused = false;
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
      }, { threshold: 0.5 }).observe(track);
    }

    window.addEventListener("resize", function () {
      if (current >= 0) goTo(current, true);
    });

    setPaused(false);
    if (!autoplay) count.setAttribute("aria-live", "polite");
    updateCount();

    if (autoplay) {
      setInterval(function () {
        if (userPaused || hovering || focused || !onScreen || document.hidden) return;
        goTo(index() + 1);
      }, INTERVAL);
    }
    return true;
  }

  var albumSection = document.getElementById("photos");
  if (albumSection) {
    var anyAlbum = false;
    albumSection.querySelectorAll(".album").forEach(function (a) {
      if (initAlbum(a)) anyAlbum = true;
    });
    if (!anyAlbum) {
      albumSection.hidden = true;
      var navItem = document.querySelector(".nav-photos");
      if (navItem) navItem.hidden = true;
    }
  }

  // ----- Current section in the nav -----
  // Marks the nav link for the section crossing a line just below the header.
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  var tracked = navLinks.map(function (a) {
    return document.getElementById(a.getAttribute("href").slice(1));
  });
  if ("IntersectionObserver" in window && tracked.every(Boolean)) {
    var inView = new Map();
    var mark = function () {
      var current = null;
      tracked.forEach(function (sec) { if (inView.get(sec) && !sec.hidden) current = current || sec; });
      // The last section is too short to reach the line, so mark it at the very bottom.
      var root = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        current = tracked[tracked.length - 1];
      }
      navLinks.forEach(function (a, i) {
        if (tracked[i] === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { inView.set(e.target, e.isIntersecting); });
      mark();
    }, { rootMargin: "-80px 0px -55% 0px" });
    tracked.forEach(function (sec) { spy.observe(sec); });
    window.addEventListener("scroll", mark, { passive: true });
  }

  // ----- Footer year -----
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
