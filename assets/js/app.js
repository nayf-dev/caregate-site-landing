/* Care Gate landing page — renderer and behaviours.
   Content lives in data.js; download links live in /.stors. */
(function () {
  "use strict";
  var D = window.CG_DATA;
  var html = document.documentElement;
  var LANG = html.lang === "en" ? "en" : "ar";
  var ROOT = html.getAttribute("data-root") || ".";
  var C = D.content[LANG];
  var RTL = LANG === "ar";

  /* ---------------------------------------------------------- helpers */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function url(p) { return /^(https?:|mailto:|tel:|#)/.test(p) ? p : ROOT + "/" + p.replace(/^\//, ""); }
  function tel(n) { return "tel:" + String(n).replace(/[^\d+]/g, ""); }
  function num(n) { return '<a class="num" dir="ltr" href="' + tel(n) + '">' + esc(n) + "</a>"; }
  function tokens(s) {
    return esc(s).replace(/\{(emergency|complaints|psea)\}/g, function (_, k) { return num(D.contacts[k]); });
  }
  function hash(o) {
    var s = JSON.stringify(o), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  var P = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var I = {
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    mind: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1"/>',
    path: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 8h6"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h2M14 14h2M8 17h2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    steth: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="10" r="2"/>',
    folder: '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M9 13.5h6M12 10.5v6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.2h.01"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.5"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.4 3 8.1 7 9.5 4-1.4 7-5.1 7-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    check: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    chat: '<path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.6A7.5 7.5 0 1 1 20 12z"/>',
    family: '<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M3 19.5a5.5 5.5 0 0 1 11 0"/><path d="M14 15.2a4.4 4.4 0 0 1 7 4.3"/>',
    exit: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l4-4-4-4"/><path d="M14 12H4"/>',
    alert: '<path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2h.01"/>',
    msg: '<rect x="3.5" y="5" width="17" height="13" rx="2.5"/><path d="m4 6.5 8 6 8-6"/>',
    phone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
    download: '<path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 19.5h14"/>',
    store: '<path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" stroke="none"/>',
    arrow: '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
    fb: '<path d="M14 8.5h2.5V5H14a4 4 0 0 0-4 4v2H8v3.5h2V21h3.5v-6.5h2.6l.4-3.5h-3V9.2c0-.4.3-.7.5-.7z" fill="currentColor" stroke="none"/>',
    ig: '<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.6"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none"/>'
  };
  function ic(k, cls) { return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + P + ">" + (I[k] || "") + "</svg>"; }
  function head(s, id) {
    return '<header class="sec-head reveal">' +
      '<p class="eyebrow">' + esc(s.eyebrow) + "</p>" +
      '<h2 id="' + id + '-t">' + esc(s.title) + "</h2>" +
      (s.text ? '<p class="lead">' + esc(s.text) + "</p>" : "") + "</header>";
  }
  function shot(s, cls) {
    return '<figure class="shot ' + (cls || "") + '"><img src="' + url(s.src) + '" alt="' + esc(s.alt) +
      '" width="540" height="1140" loading="lazy" decoding="async"></figure>';
  }

  /* ---------------------------------------------------------- sections */
  function rHeader() {
    var other = LANG === "ar" ? ROOT + "/en/" : ROOT + "/";
    if (LANG === "en") other = ROOT + "/";
    var nav = C.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>"; }).join("");
    var qx = D.quickExit && D.quickExit.enabled
      ? '<button type="button" class="qexit" data-qexit title="' + esc(C.ui.quickExitHint) + '">' + ic("exit") + "<span>" + esc(C.ui.quickExit) + "</span></button>" : "";
    return '<header class="hdr" id="top"><div class="wrap hdr-in">' +
      '<a class="brand" href="#top" aria-label="Care Gate"><img src="' + url("assets/img/logo.webp") + '" alt="Care Gate" width="206" height="160"></a>' +
      '<nav class="nav" id="nav" aria-label="' + esc(C.ui.menu) + '"><ul>' + nav + "</ul>" +
      '<a class="lang" href="' + other + '" hreflang="' + (LANG === "ar" ? "en" : "ar") + '" lang="' + (LANG === "ar" ? "en" : "ar") + '">' + ic("globe") + esc(C.ui.langLabel) + "</a>" +
      '<a class="btn btn-primary btn-sm nav-cta" href="#download">' + ic("download") + esc(C.navCta) + "</a></nav>" +
      '<div class="hdr-act">' + qx +
      '<button type="button" class="burger" aria-expanded="false" aria-controls="nav" data-menu aria-label="' + esc(C.ui.menu) + '">' + ic("menu", "i-open") + ic("close", "i-close") + "</button></div>" +
      "</div></header>";
  }

  function rHero() {
    var h = C.hero;
    return '<section class="hero" aria-labelledby="hero-t">' +
      '<div class="hero-media" aria-hidden="true">' +
      '<video class="hero-bg" autoplay muted loop playsinline preload="auto" poster="' + url("assets/img/hero/poster.jpg") + '">' +
      '<source src="' + url("assets/video/hero-hands.mp4") + '" type="video/mp4" media="(min-width: 701px)">' +
      '<source src="' + url("assets/video/hero-hands-m.mp4") + '" type="video/mp4"></video>' +
      '<div class="hero-tint"></div></div>' +
      '<div class="wrap hero-in">' +
      '<div class="hero-copy">' +
      '<p class="hero-eyebrow">' + esc(h.eyebrow) + "</p>" +
      '<h1 id="hero-t">' + esc(h.title) + "</h1>" +
      '<p class="hero-text">' + esc(h.text) + "</p>" +
      '<ul class="chips">' + h.chips.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
      '<div class="hero-btns"><a class="btn btn-light" href="' + h.primary.href + '">' + ic("download") + esc(h.primary.label) + "</a>" +
      '<a class="btn btn-ghost" href="' + h.secondary.href + '">' + esc(h.secondary.label) + "</a></div></div>" +
      '<div class="hero-phone">' +
      '<div class="ph-caps"><p class="ph-title">' + esc(h.phoneTitle) + "</p>" +
      '<p class="ph-step" aria-live="off"><b data-step-n>1</b><span data-step-t>' + esc(h.phoneSteps[0]) + "</span></p></div>" +
      '<div class="phone" role="img" aria-label="' + esc(h.phoneAlt) + '">' +
      '<img class="ph-a" src="' + url("assets/img/hero/s3.webp") + '" alt="" width="520" height="1075" fetchpriority="high">' +
      '<img class="ph-b" src="' + url("assets/img/hero/a.webp") + '" alt="" width="520" height="1075">' +
      '<span class="ripple"></span></div>' +
      '<button type="button" class="motion" data-motion aria-pressed="false">' + ic("pause", "i-pause") + ic("play", "i-play") +
      '<span class="sr" data-motion-l>' + esc(C.ui.pause) + "</span></button>" +
      "</div></div></section>";
  }

  function rServices() {
    var s = C.services;
    return '<section class="sec" id="services" aria-labelledby="services-t"><div class="wrap">' + head(s, "services") +
      '<ul class="svc">' + s.items.map(function (x) {
        return '<li class="card reveal"><span class="ic-b">' + ic(x.icon) + "</span><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></li>";
      }).join("") + "</ul></div></section>";
  }

  function rFeatures() {
    var s = C.features;
    return '<section class="sec sec-alt" id="features" aria-labelledby="features-t"><div class="wrap feat">' +
      '<div class="feat-main">' + head(s, "features") +
      '<ul class="feat-list">' + s.items.map(function (x) {
        return '<li class="reveal"><span class="ic-s">' + ic(x.icon) + "</span><div><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div></li>";
      }).join("") + "</ul></div>" +
      '<div class="feat-shots reveal">' + s.screens.map(function (x, i) { return shot(x, i ? "s2" : "s1"); }).join("") + "</div>" +
      "</div></section>";
  }

  function rHow() {
    var s = C.how;
    return '<section class="sec" id="how" aria-labelledby="how-t"><div class="wrap">' + head(s, "how") +
      '<ol class="steps">' + s.steps.map(function (x, i) {
        return '<li class="step reveal">' + shot(x) + '<div class="step-tx"><span class="step-n">' + (i + 1) + "</span><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div></li>";
      }).join("") + "</ol></div></section>";
  }

  function rPrivacy() {
    var s = C.privacy;
    return '<section class="sec sec-alt" id="privacy" aria-labelledby="privacy-t"><div class="wrap">' + head(s, "privacy") +
      '<div class="priv"><ul class="priv-list">' + s.items.map(function (x) {
        return '<li class="reveal' + (x.icon === "exit" ? " hl" : "") + '"><span class="ic-s">' + ic(x.icon) + "</span><div><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div></li>";
      }).join("") + "</ul>" +
      '<div class="priv-shots reveal">' + s.screens.map(function (x, i) { return shot(x, i ? "s2" : "s1"); }).join("") + "</div></div>" +
      '<aside class="notice reveal" aria-label="' + esc(s.notice.title) + '">' + ic("alert") + "<div><h3>" + esc(s.notice.title) + "</h3><p>" + tokens(s.notice.text) + "</p></div></aside>" +
      "</div></section>";
  }

  function rFaq() {
    var s = C.faq;
    return '<section class="sec" id="faq" aria-labelledby="faq-t"><div class="wrap narrow">' + head(s, "faq") +
      '<div class="faq">' + s.items.map(function (x, i) {
        return '<details class="reveal"' + (i === 0 ? " open" : "") + "><summary><span>" + esc(x.q) + '</span><i aria-hidden="true"></i></summary><p>' + tokens(x.a) + "</p></details>";
      }).join("") + "</div></div></section>";
  }

  function storeBtn(group, key) {
    var st = C.download.stores[key];
    var icon = key === "direct" ? "download" : "store";
    return '<a class="store is-soon" data-store="' + group + "." + key + '" role="link" aria-disabled="true">' +
      ic(icon) + '<span class="st-tx"><small>' + esc(st.small) + "</small><b>" + esc(st.label) + "</b></span>" +
      '<span class="soon">' + esc(C.ui.soon) + "</span></a>";
  }

  function rDownload() {
    var s = C.download;
    var pol = D.documents.providerPolicy;
    return '<section class="sec dl" id="download" aria-labelledby="download-t"><div class="wrap">' + head(s, "download") +
      '<div class="dl-grid">' + s.groups.map(function (g) {
        return '<div class="dl-card reveal"><h3>' + esc(g.title) + "</h3><p>" + esc(g.text) + '</p><div class="stores">' +
          ["direct", "googlePlay", "appStore"].map(function (k) { return storeBtn(g.key, k); }).join("") + "</div>" +
          (g.policy && pol ? '<a class="doc-link" href="' + url(pol) + '" target="_blank" rel="noopener">' + ic("book") + esc(g.policy) + "</a>" : "") +
          "</div>";
      }).join("") + "</div>" +
      '<div class="social reveal"><p>' + esc(s.socialTitle) + "</p>" +
      (D.social.facebook ? '<a class="btn btn-primary" href="' + esc(D.social.facebook) + '" target="_blank" rel="noopener">' + ic("fb") + esc(C.ui.follow) + "</a>" : "") +
      (D.social.instagram ? '<a class="btn btn-outline" href="' + esc(D.social.instagram) + '" target="_blank" rel="noopener">' + ic("ig") + esc(C.ui.instagram) + "</a>" : "") +
      "</div></div></section>";
  }

  function rNumbers() {
    var s = C.numbers;
    return '<section class="sec nums" id="numbers" aria-labelledby="numbers-t"><div class="wrap">' + head(s, "numbers") +
      '<ul class="num-grid">' + s.items.map(function (x) {
        var n = D.contacts[x.key];
        return '<li class="reveal"><span class="ic-b">' + ic(x.icon) + "</span><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p>" +
          '<a class="num-btn" href="' + tel(n) + '" aria-label="' + esc(C.ui.call + " " + x.title) + '">' + ic("phone") + '<span dir="ltr">' + esc(n) + "</span></a></li>";
      }).join("") + "</ul></div></section>";
  }

  function rFooter() {
    var f = C.footer;
    var links = C.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>"; }).join("") +
      (D.documents.privacyPolicy ? '<li><a href="' + url(D.documents.privacyPolicy) + '" target="_blank" rel="noopener">' + esc(f.privacy) + "</a></li>" : "");
    return '<footer class="ftr"><div class="wrap">' +
      '<div class="ftr-top"><div class="ftr-brand"><img src="' + url("assets/img/logo.webp") + '" alt="Care Gate" width="206" height="160" loading="lazy"><p>' + esc(f.tagline) + "</p></div>" +
      '<ul class="ftr-links">' + links + "</ul>" +
      '<div class="ftr-soc">' +
      (D.social.facebook ? '<a href="' + esc(D.social.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + ic("fb") + "</a>" : "") +
      (D.social.instagram ? '<a href="' + esc(D.social.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + ic("ig") + "</a>" : "") +
      "</div></div>" +
      '<div class="partners"><p class="sr">' + esc(f.partnersTitle) + "</p><ul>" + D.partners.map(function (p) {
        return '<li><img src="' + url(p.logo) + '" alt="' + esc(p[LANG]) + '" loading="lazy" decoding="async"></li>';
      }).join("") + "</ul></div>" +
      '<p class="attr">' + esc(f.attribution) + "</p>" +
      '<p class="copy"><span dir="ltr">© ' + D.site.year + " Care Gate</span> · " + esc(f.rights) + "</p>" +
      "</div></footer>" +
      '<a class="to-top" href="#top" aria-label="' + esc(C.ui.backTop) + '">' + ic("arrow") + "</a>";
  }

  function render() {
    return '<a class="skip" href="#main">' + esc(C.ui.skip) + "</a>" + rHeader() +
      '<main id="main">' + rHero() + rServices() + rFeatures() + rHow() + rPrivacy() + rFaq() + rDownload() + rNumbers() + "</main>" + rFooter();
  }

  /* ---------------------------------------------------------- mount */
  var app = document.getElementById("app");
  var sig = hash([C, D.contacts, D.social, D.documents, D.quickExit, D.partners, D.site]);
  if (app.getAttribute("data-hash") !== sig) {
    app.innerHTML = render();
    app.setAttribute("data-hash", sig);
  }
  if (window.__CG_PRERENDER) return;

  /* ---------------------------------------------------------- behaviours */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // quick exit
  $$("[data-qexit]").forEach(function (b) {
    b.addEventListener("click", function () {
      try { document.body.style.display = "none"; } catch (e) {}
      window.location.replace(D.quickExit.url);
    });
  });

  // mobile menu
  var burger = $("[data-menu]"), hdr = $(".hdr");
  function setMenu(open) {
    hdr.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? C.ui.close : C.ui.menu);
    document.body.classList.toggle("lock", open);
  }
  burger.addEventListener("click", function () { setMenu(!hdr.classList.contains("open")); });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && hdr.classList.contains("open")) { setMenu(false); burger.focus(); } });
  window.matchMedia("(min-width: 1025px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });

  // header state + back-to-top
  var toTop = $(".to-top");
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle("scrolled", y > 8);
    toTop.classList.toggle("show", y > 900);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // download links from /.stors
  fetch(ROOT + "/.stors", { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : "{}"; })
    .then(function (t) {
      var s; try { s = JSON.parse(t); } catch (e) { s = {}; }
      $$("[data-store]").forEach(function (a) {
        var p = a.getAttribute("data-store").split("."), link = s[p[0]] && s[p[0]][p[1]];
        if (link && /^https?:\/\//.test(String(link).trim())) {
          a.href = String(link).trim();
          a.removeAttribute("aria-disabled"); a.removeAttribute("role");
          a.classList.remove("is-soon");
          if (p[1] === "direct") a.setAttribute("download", ""); else { a.target = "_blank"; a.rel = "noopener"; }
        }
      });
    }).catch(function () {});
  $$(".store").forEach(function (a) { a.addEventListener("click", function (e) { if (a.classList.contains("is-soon")) e.preventDefault(); }); });

  // reveal on scroll
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else $$(".reveal").forEach(function (el) { el.classList.add("in"); });

  /* ---------------------------------------------------------- hero phone animation
     Timeline (seconds) of a 15 s cycle = two loops of the 7.5 s hands video. */
  var TL = {
    s1: [[0, "a"], [0.12, "f1_0"], [0.58, "f1_1"], [0.96, "f1_2"], [1.42, "f1_3"], [1.88, "f2_0"], [2.33, "f2_1"], [2.88, "f2_2"], [3.29, "f2_3"],
         [3.83, "f3_0"], [4.25, "f3_1"], [4.71, "f3_2"], [5.12, "f3_3"], [5.62, "done"]],
    taps: [[0.12, "f1"], [1.88, "f2"], [3.83, "f3"], [8.08, "o1"], [8.92, "o3"], [9.83, "next"]],
    box: { f1: [12.67, 56.12, 74.67, 5.48], f2: [12.67, 66.93, 74.67, 5.48], f3: [12.67, 77.74, 74.67, 5.48],
           o1: [12.67, 49.48, 74.67, 7.42], o3: [12.67, 66.58, 74.67, 7.42], next: [67.64, 75.61, 19.7, 7.1] },
    caps: [[0, 1], [7.6, 2], [10.6, 3]]
  };
  var video = $(".hero-bg"), phone = $(".phone"), A = $(".ph-a"), B = $(".ph-b"), rip = $(".ripple");
  var stepN = $("[data-step-n]"), stepT = $("[data-step-t]"), stepBox = $(".ph-step");
  var mBtn = $("[data-motion]"), mLbl = $("[data-motion-l]");
  var names = ["a", "f1_0", "f1_1", "f1_2", "f1_3", "f2_0", "f2_1", "f2_2", "f2_3", "f3_0", "f3_1", "f3_2", "f3_3", "done", "s2", "s2o1", "s2s", "s3"];
  var srcs = {}; names.forEach(function (n) { srcs[n] = url("assets/img/hero/" + n + ".webp"); });
  function preload() { names.forEach(function (n) { var im = new Image(); im.src = srcs[n]; }); }
  function ease(a) { a = Math.min(Math.max(a, 0), 1); return a * a * (3 - 2 * a); }
  function s1(t) { var n = "a"; for (var i = 0; i < TL.s1.length; i++) if (t >= TL.s1[i][0]) n = TL.s1[i][1]; return n; }
  function s2(t) { return t < 8.08 ? "s2" : t < 8.92 ? "s2o1" : "s2s"; }
  function frame(t) {
    if (t < 7.34) return [s1(t), null, 0];
    if (t < 7.89) return ["done", s2(t), ease((t - 7.34) / 0.55)];
    if (t < 10.18) return [s2(t), null, 0];
    if (t < 10.78) return [s2(t), "s3", ease((t - 10.18) / 0.6)];
    if (t < 14.45) return ["s3", null, 0];
    return ["s3", "a", ease((t - 14.45) / 0.55)];
  }
  var curA = "", curB = "", curStep = 0;
  function setImg(el, n, cur) { if (n && cur !== n) el.src = srcs[n]; return n || cur; }
  function draw(t) {
    var f = frame(t);
    curA = setImg(A, f[0], curA);
    if (f[1]) curB = setImg(B, f[1], curB);
    B.style.opacity = f[1] ? f[2] : 0;
    var on = false;
    for (var i = 0; i < TL.taps.length; i++) {
      var d = t - TL.taps[i][0];
      if (d >= 0 && d < 0.75) {
        var b = TL.box[TL.taps[i][1]], p = d / 0.75;
        rip.style.left = (b[0] + b[2] / 2) + "%"; rip.style.top = (b[1] + b[3] / 2) + "%";
        rip.style.transform = "translate(-50%,-50%) scale(" + (0.35 + p * 2.2) + ")";
        rip.style.opacity = 0.55 * (1 - p); on = true;
      }
    }
    if (!on) rip.style.opacity = 0;
    var st = 1; TL.caps.forEach(function (c) { if (t >= c[0]) st = c[1]; });
    if (st !== curStep) {
      curStep = st; stepBox.classList.remove("swap"); void stepBox.offsetWidth; stepBox.classList.add("swap");
      stepN.textContent = st; stepT.textContent = C.hero.phoneSteps[st - 1];
    }
  }
  function still() { A.src = srcs.s3; curA = "s3"; B.style.opacity = 0; rip.style.opacity = 0; curStep = 3; stepN.textContent = 3; stepT.textContent = C.hero.phoneSteps[2]; }

  var playing = false, visible = true, loops = 0, last = 0, clock0 = 0, raf = 0, useClock = false;
  function phoneTime() {
    if (!useClock && video && video.readyState >= 2 && !video.paused) {
      var ct = video.currentTime;
      if (ct + 1 < last) loops++;
      last = ct;
      return ((loops % 2) * 7.5 + ct) % 15;
    }
    return ((performance.now() - clock0) / 1000) % 15;
  }
  function tick() { if (!playing || !visible) { raf = 0; return; } draw(phoneTime()); raf = requestAnimationFrame(tick); }
  function start() {
    playing = true; preload();
    if (video) {
      video.muted = true; // autoplay is only allowed while muted
      var pr = video.play();
      if (pr && pr.catch) pr.catch(function () { useClock = true; clock0 = performance.now(); });
    } else { useClock = true; clock0 = performance.now(); }
    if (!raf) raf = requestAnimationFrame(tick);
    mBtn.setAttribute("aria-pressed", "false"); mBtn.classList.remove("paused"); mLbl.textContent = C.ui.pause;
  }
  function stop() {
    playing = false; if (video) video.pause();
    mBtn.setAttribute("aria-pressed", "true"); mBtn.classList.add("paused"); mLbl.textContent = C.ui.play;
  }
  mBtn.addEventListener("click", function () { playing ? stop() : start(); });
  if (video) video.addEventListener("playing", function () { if (useClock) { useClock = false; loops = 0; last = 0; } });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (playing) { if (visible) { video && video.play().catch(function () {}); if (!raf) raf = requestAnimationFrame(tick); } else if (video) video.pause(); }
    }).observe($(".hero"));
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden && video) video.pause(); else if (playing && visible && video) video.play().catch(function () {}); });
  if (reduce) { still(); stop(); } else { draw(0); start(); }
})();
