(function () {
  "use strict";

  var W = window.WEDDING;
  var I18N = window.I18N || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var walk = function (obj, path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj); };

  /* ---------- Language: हिन्दी (default) · मैथिली · English; ?lang=mai or ?lang=en also works ---------- */
  var LANGS = ["hi", "mai", "en"];
  var lang = "hi";
  try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("wedding-lang") || "hi"; } catch (e) { /* keep Hindi */ }
  if (LANGS.indexOf(lang) < 0) lang = "hi";
  // Wedding data in the current language, falling back to the Hindi value.
  var tr = function (path) {
    var v = walk((W.translations || {})[lang], path);
    return v == null ? walk(W, path) : v;
  };

  /* ---------- Links built from the data ---------- */
  var venueQuery = W.wedding.venue + ", " + W.wedding.address;
  var day = W.wedding.date.replace(/-/g, "");
  var nextDay = new Date(Date.parse(W.wedding.date + "T00:00:00Z") + 864e5).toISOString().slice(0, 10).replace(/-/g, "");
  var links = {
    maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venueQuery),
    directions: "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(venueQuery),
    calendar: "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("शुभ विवाह — " + W.groom.hindiName + " एवं " + W.bride.hindiName) +
      "&dates=" + day + "/" + nextDay +
      "&location=" + encodeURIComponent(venueQuery) +
      "&details=" + encodeURIComponent(W.calendar.details)
  };
  $$("[data-link]").forEach(function (a) { a.href = links[a.dataset.link]; });

  /* ---------- Ceremony timeline ---------- */
  var evTpl = $("#tpl-event");
  var renderEvents = function () {
    var list = $("#events");
    list.textContent = "";
    W.events.forEach(function (ev, i) {
      var n = evTpl.content.cloneNode(true);
      var time = tr("events." + i + ".time");
      $("use", n).setAttribute("href", "#m-" + ev.icon);
      $(".ev-title", n).textContent = tr("events." + i + ".title");
      $(".ev-desc", n).textContent = tr("events." + i + ".description");
      $(".ev-time", n).textContent = time || tr("text.timePending");
      $(".ev-time", n).classList.toggle("pending", !time);
      list.appendChild(n);
    });
  };
  $("#events-note").hidden = W.events.every(function (ev) { return ev.time; });

  /* ---------- Scrolling band ---------- */
  var renderBand = function () {
    var sep = "  ✦  ";
    var unit = "॥ शुभ विवाह ॥" + sep + tr("couple.groomShortHi") + " ♥ " + tr("couple.brideShortHi") + sep + tr("wedding.dateFullHi") + sep;
    var track = $(".marquee-track");
    track.textContent = "";
    for (var k = 0; k < 2; k++) { // two identical halves, so sliding by -50% loops seamlessly
      var span = document.createElement("span");
      span.textContent = unit.repeat(3);
      track.appendChild(span);
    }
  };

  /* ---------- Contacts ---------- */
  var cTpl = $("#tpl-contact");
  W.contacts.forEach(function (c) {
    var n = cTpl.content.cloneNode(true);
    var pretty = "+91 " + c.phone.slice(0, 5) + " " + c.phone.slice(5);
    var a = $("a", n);
    a.href = "tel:+91" + c.phone;
    a.setAttribute("aria-label", (c.name ? c.name + " — " : "") + pretty);
    $(".c-name", n).textContent = c.name || "";
    $(".c-name", n).hidden = !c.name;
    $(".c-num", n).textContent = pretty;
    $("#contacts").appendChild(n);
  });

  /* ---------- Falling petals (hero) ---------- */
  if (!reduceMotion) {
    var petals = $(".petals");
    var colours = ["#f3b61f", "#d2431f", "#e8892b", "#fdf6e6"];
    for (var i = 0; i < 14; i++) {
      var p = document.createElement("span");
      p.style.left = (Math.random() * 100).toFixed(1) + "%";
      p.style.animationDelay = (-Math.random() * 14).toFixed(1) + "s";
      p.style.animationDuration = (10 + Math.random() * 8).toFixed(1) + "s";
      p.style.setProperty("--s", (0.6 + Math.random() * 0.7).toFixed(2));
      p.style.background = colours[i % colours.length];
      petals.appendChild(p);
    }
  }

  /* ---------- Countdown ---------- */
  var target = Date.parse(W.wedding.startsAt);
  var dayEnd = Date.parse(W.wedding.date + "T23:59:59+05:30");
  var cdEls = {};
  $$("[data-cd]").forEach(function (el) { cdEls[el.dataset.cd] = el; });
  var cdTimer;
  var tick = function () {
    var c = getCountdown(target, dayEnd, Date.now());
    if (c.state !== "counting") {
      $(".countdown").hidden = true;
      $(".countdown-title").hidden = true;
      var msg = $(".countdown-msg");
      msg.textContent = tr(c.state === "today" ? "text.countdownToday" : "text.countdownDone");
      msg.hidden = false;
      if (c.state === "done") clearInterval(cdTimer);
      return;
    }
    Object.keys(cdEls).forEach(function (k) {
      var v = k === "days" ? String(c[k]) : String(c[k]).padStart(2, "0");
      if (cdEls[k].textContent !== v) {
        cdEls[k].textContent = v;
        if (!reduceMotion) { cdEls[k].classList.remove("tick"); void cdEls[k].offsetWidth; cdEls[k].classList.add("tick"); }
      }
    });
  };
  tick();
  cdTimer = setInterval(tick, 1000);

  /* ---------- Background song ---------- */
  // Starts with "संगीत के साथ खोलें", keeps playing while guests scroll, loops from startAt,
  // and stops only when the round music button is pressed.
  var song = $("#song");
  var musicFab = $(".music-fab");
  var startAt = W.music.startAt || 0;
  song.src = W.music.src + (startAt ? "#t=" + startAt : ""); // media fragment: begin at startAt seconds

  var setPlaying = function (on) {
    document.documentElement.classList.toggle("is-playing", on);
    musicFab.setAttribute("aria-pressed", String(on));
    musicFab.setAttribute("aria-label", on ? "गीत बंद करें" : "गीत चलाएँ");
  };
  var toggleMusic = function () {
    if (song.paused) song.play().catch(function () { /* no MP3 or blocked: the button just stays off */ });
    else song.pause();
  };
  musicFab.addEventListener("click", toggleMusic);
  song.addEventListener("play", function () {
    setPlaying(true);
    // Lock-screen / notification controls on phones.
    if ("mediaSession" in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: tr("music.songTitle"),
        artist: tr("couple.groomShortHi") + " ♥ " + tr("couple.brideShortHi"),
        artwork: [{ src: "assets/images/og-image.jpg", sizes: "1200x630", type: "image/jpeg" }]
      });
    }
  });
  song.addEventListener("pause", function () { setPlaying(false); });
  song.addEventListener("ended", function () { song.currentTime = startAt; song.play(); }); // loop from startAt, not 0:00
  song.addEventListener("loadedmetadata", function () {
    if (song.currentTime < startAt && startAt < song.duration) song.currentTime = startAt; // browsers that ignore #t=
  });
  song.addEventListener("error", function () { musicFab.hidden = true; }); // no song file: hide the button

  /* ---------- Invitation card (zoomable viewer) ---------- */
  var lb = $("#lightbox");
  var lbImg = $(".lb-img", lb);
  var lbZoom = $(".lb-zoom", lb);
  var lbOpener = null;
  var setZoom = function (on) {
    lb.classList.toggle("zoomed", on);
    lbZoom.setAttribute("aria-pressed", String(on));
    lbZoom.setAttribute("aria-label", on ? "ज़ूम हटाएँ" : "ज़ूम करें");
  };
  $(".lb-close", lb).addEventListener("click", function () { lb.close(); });
  lbZoom.addEventListener("click", function () { setZoom(!lb.classList.contains("zoomed")); });
  lbImg.addEventListener("click", function () { setZoom(!lb.classList.contains("zoomed")); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", function () { if (lbOpener) lbOpener.focus(); });

  var cardImg = $("#card-img");
  var cardBtn = $("#card-open");
  cardImg.addEventListener("load", function () {
    cardImg.hidden = false;
    $("#card-fallback").hidden = true;
    cardBtn.hidden = false;
  });
  cardImg.src = W.invitationCard.src;
  var openCard = function () {
    lbOpener = document.activeElement;
    lbImg.src = W.invitationCard.src;
    lbImg.alt = tr("invitationCard.alt");
    setZoom(false);
    lb.showModal();
  };
  cardBtn.addEventListener("click", openCard);
  cardImg.addEventListener("click", openCard);

  /* ---------- Apply a language to the whole page ---------- */
  var applyLang = function (l) {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i]").forEach(function (el) {
      if (el.dataset.hi == null) el.dataset.hi = el.innerHTML; // Hindi is the page's own text
      var v = l === "hi" ? null : (I18N[l] || {})[el.dataset.i];
      el.innerHTML = v == null ? el.dataset.hi : v; // dictionary text is ours, not user input
    });
    $$("[data-bind]").forEach(function (el) { var v = tr(el.dataset.bind); if (v != null) el.textContent = v; });
    $$("[data-lines]").forEach(function (el) {
      el.textContent = "";
      (tr(el.dataset.lines) || []).forEach(function (line, k) {
        if (k) el.appendChild(document.createElement("br"));
        el.appendChild(document.createTextNode(line));
      });
    });
    renderEvents();
    renderBand();
    cardImg.alt = tr("invitationCard.alt");
    tick();
    $$(".lang-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    try { localStorage.setItem("wedding-lang", l); } catch (e) { /* ignore */ }
  };
  $$(".lang-switch button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });
  applyLang(lang);

  /* ---------- Opening gate ---------- */
  var gate = $("#gate");
  var behindGate = [$("main"), $(".site-footer")];
  var burst = function () {
    if (reduceMotion) return;
    var box = document.createElement("div");
    box.className = "burst";
    box.setAttribute("aria-hidden", "true");
    var tones = ["#f3b61f", "#d2431f", "#e8892b", "#fdf6e6", "#9f1d1d"];
    for (var k = 0; k < 44; k++) {
      var s = document.createElement("span");
      s.style.left = (Math.random() * 100).toFixed(1) + "%";
      s.style.animationDelay = (Math.random() * 1.6).toFixed(2) + "s";
      s.style.animationDuration = (3.6 + Math.random() * 3).toFixed(2) + "s";
      s.style.setProperty("--s", (0.7 + Math.random() * 0.8).toFixed(2));
      s.style.background = tones[k % tones.length];
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 9000);
  };
  var openGate = function (withMusic) {
    if (gate.classList.contains("opening")) return;
    if (withMusic && song.paused) toggleMusic(); // inside the tap, so browsers allow sound
    gate.classList.add("opening");
    document.documentElement.classList.remove("gate-locked");
    behindGate.forEach(function (el) { el.inert = false; });
    if (!song.error) musicFab.hidden = false;
    burst();
    setTimeout(function () { gate.hidden = true; }, reduceMotion ? 0 : 1500);
  };
  document.documentElement.classList.add("gate-locked");
  behindGate.forEach(function (el) { el.inert = true; });
  $("#gate-music").addEventListener("click", function () { openGate(true); });
  $("#gate-quiet").addEventListener("click", function () { openGate(false); });
  gate.addEventListener("keydown", function (e) { if (e.key === "Escape") openGate(false); });
  $("#gate-music").focus({ preventScroll: true });

  /* ---------- Scroll reveal (last, so dynamically built items are observed too) ---------- */
  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); revealer.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(function (el) { revealer.observe(el); });
})();
