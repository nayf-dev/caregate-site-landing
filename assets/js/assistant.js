/* Care Gate assistant — floating button and chat popup.
   Content lives in assistant-data.js; numbers come from data.js.
   Ready questions are answered on this page. Typed questions go to the relay in
   A.endpoint, except urgent ones, which are answered here. Nothing is stored. */
(function () {
  "use strict";
  var D = window.CG_DATA, A = window.CG_ASSISTANT;
  if (window.__CG_PRERENDER || !D || !A || !A.enabled) return;
  var LANG = document.documentElement.lang === "en" ? "en" : "ar";
  var T = A[LANG], UI = D.content[LANG].ui;
  var phoneQuery = window.matchMedia("(max-width: 600px), (max-height: 480px)");
  var asked = {}, isOpen = false;

  /* ---------------------------------------------------------- helpers */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function button(cls, text) { var b = el("button", cls, text); b.type = "button"; return b; }
  function icon(paths) {
    var s = el("span", "cga-ic");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<svg viewBox="0 0 24 24" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + paths + "</svg>";
    return s;
  }
  var ICONS = {
    chat: '<path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.6A7.5 7.5 0 1 1 20 12z"/><path d="M9 12h.01M12.5 12h.01M16 12h.01" stroke-width="2.4"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    exit: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l4-4-4-4"/><path d="M14 12H4"/>',
    send: '<path d="M20 4 3.5 10.5l6.5 3 3 6.5z"/><path d="M10 13.5 20 4"/>',
    phone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>'
  };
  function telHref(key) { return "tel:" + D.contacts[key].replace(/[^\d+]/g, ""); }
  // text with {emergency}-style tokens turned into call links
  function fill(node, text) {
    text.replace("{attribution}", D.content[LANG].footer.attribution)
      .split(/(\{(?:emergency|complaints|psea|support)\})/).forEach(function (part) {
        var m = /^\{(\w+)\}$/.exec(part);
        if (!m) { node.appendChild(document.createTextNode(part)); return; }
        var a = el("a", "num", D.contacts[m[1]]);
        a.dir = "ltr"; a.href = telHref(m[1]);
        node.appendChild(a);
      });
    return node;
  }

  /* ---------------------------------------------------------- markup */
  var root = el("div", "cga");
  var veil = el("div", "cga-veil");

  var toggle = button("cga-toggle");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "cga-panel");
  toggle.appendChild(icon(ICONS.chat));
  toggle.appendChild(el("span", "cga-toggle-tx", T.open));

  var panel = el("section", "cga-panel");
  panel.id = "cga-panel"; panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "cga-title");

  var head = el("header", "cga-head"), names = el("div", "cga-names");
  var avatar = icon(ICONS.chat); avatar.classList.add("cga-avatar");
  var title = el("h2", "", T.title); title.id = "cga-title"; title.tabIndex = -1;
  names.appendChild(title); names.appendChild(el("p", "", T.subtitle));
  head.appendChild(avatar); head.appendChild(names);
  if (D.quickExit && D.quickExit.enabled) {
    var exit = button("cga-exit");
    exit.title = UI.quickExitHint;
    exit.appendChild(icon(ICONS.exit)); exit.appendChild(el("span", "", UI.quickExit));
    exit.addEventListener("click", function () {
      document.body.style.display = "none";
      window.location.replace(D.quickExit.url);
    });
    head.appendChild(exit);
  }
  var closeBtn = button("cga-close");
  closeBtn.setAttribute("aria-label", T.close);
  closeBtn.appendChild(icon(ICONS.close));
  head.appendChild(closeBtn);

  var scroller = el("div", "cga-body");
  var log = el("div", "cga-log");
  log.setAttribute("role", "log");
  var picks = el("div", "cga-picks");
  scroller.appendChild(log); scroller.appendChild(picks);

  // Typing is available only when the relay address is set.
  var canType = !!A.endpoint;
  var foot = el("footer", "cga-foot"), row = el("form", "cga-row");
  var input = el("input", "cga-input");
  input.type = "text"; input.disabled = !canType; input.maxLength = 500; input.autocomplete = "off";
  input.placeholder = canType ? T.inputHint : T.inputSoon;
  input.setAttribute("aria-label", T.inputLabel);
  var send = button("cga-send"); send.type = "submit"; send.disabled = true;
  send.setAttribute("aria-label", T.send);
  send.appendChild(icon(ICONS.send));
  row.appendChild(input); row.appendChild(send);
  if (canType) foot.appendChild(el("p", "cga-privacy", T.privacy));
  foot.appendChild(row);
  foot.appendChild(fill(el("p", "cga-note"), T.disclaimer));

  panel.appendChild(head); panel.appendChild(scroller); panel.appendChild(foot);
  root.appendChild(veil); root.appendChild(panel); root.appendChild(toggle);
  document.body.appendChild(root);

  /* ---------------------------------------------------------- conversation */
  function say(who, text, item) {
    var m = el("div", "cga-msg cga-" + who);
    fill(m.appendChild(el("p")), text);
    if (item && item.urgent) m.classList.add("cga-urgent");
    if (item && item.action) {
      var a = el("a", "cga-action", item.action.label);
      if (item.action.call) { a.href = telHref(item.action.call); a.insertBefore(icon(ICONS.phone), a.firstChild); }
      else { a.href = item.action.href; a.addEventListener("click", function () { setOpen(false, true); }); }
      m.appendChild(a);
    }
    if (item && item.support) addSupport(m);
    log.appendChild(m);
    return m;
  }
  function addSupport(m) {
    var box = el("div", "cga-actions");
    var chat = el("a", "cga-action cga-action-main", T.supportChat), call = el("a", "cga-action", T.supportCall);
    chat.href = "https://wa.me/" + D.contacts.support.replace(/\D/g, "");
    chat.target = "_blank"; chat.rel = "noopener noreferrer";
    chat.insertBefore(icon(ICONS.chat), chat.firstChild);
    call.href = telHref("support");
    call.insertBefore(icon(ICONS.phone), call.firstChild);
    box.appendChild(chat); box.appendChild(call);
    m.appendChild(box);
  }
  function scrollTo(m) {
    scroller.scrollTop += m.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 12;
  }
  function ask(item) {
    asked[item.q] = true;
    var mine = say("me", item.q);
    say("bot", item.a, item);
    drawPicks(false);
    scrollTo(mine);
    var next = picks.querySelector("button");
    if (next) next.focus({ preventScroll: true });
  }
  function drawPicks(all) {
    picks.textContent = "";
    // "always" questions stay available, even after they were opened
    var left = T.questions.filter(function (x) { return x.always || !asked[x.q]; });
    var first = left.filter(function (x) { return x.featured; });
    var rest = left.filter(function (x) { return !x.featured; });
    var showAll = all || first.length < 4;
    picks.appendChild(el("p", "cga-choose", T.choose));
    (showAll ? rest.concat(first) : first).sort(function (a, b) { return (a.always ? 1 : 0) - (b.always ? 1 : 0); }).forEach(function (x) {
      var b = button("cga-pick" + (x.urgent ? " cga-pick-urgent" : ""), x.q);
      b.addEventListener("click", function () { ask(x); });
      picks.appendChild(b);
    });
    if (!showAll && rest.length) {
      var more = button("cga-more", T.more);
      more.addEventListener("click", function () {
        drawPicks(true);
        picks.querySelector("button").focus();
      });
      picks.appendChild(more);
    }
  }
  say("bot", T.welcome);
  drawPicks(false);

  /* ---------------------------------------------------------- typed questions */
  var history = [], waiting = false;

  function plain(s) {
    return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/[^\u0621-\u064Aa-z0-9]+/g, " ").trim();
  }
  // Clear danger signs get the approved reply at once, even when the relay is down.
  // The model catches the less direct ones.
  var DANGER = [
    ["self_harm", /انتحار|انتحر|(اقتل|اذي|اوذي|ااذي|ايذاء|قتل) (نفسي|حالي|النفس)|(اريد|بدي|اتمني|افكر ب?|نفسي) ?(ان )?(ا|ال)?موت|انهي حياتي|suicid|kill myself|(hurt|harm)(ing)? myself|want to die|end my life/],
    ["medical", /نزيف|انزف|بنزف|فقد(ت|ان)? (ال)?وعي|اغماء|اغمي علي|غيبوبه|اختناق|اختنق|(لا|ما|مو|مش) ?(استطيع|اقدر|قادره?|عم|فيني)? ?(ان )?(ال|ا)?تنفس|(ضيق|صعوبه)( شديده?)?( في| ب)? ?ال?تنفس|تشنج|bleeding|unconscious|faint(ed|ing)|can ?t breathe|cannot breathe|chest pain|seizure/],
    ["violence", /(ي|ب|بي|ع?م ?ي)ضربني|ضربني|يعنفني|(ي|بي)?هددني|اغتصب|اغتصاب|(hits|beats|hit|beat|threatens|threatened|raped) me|domestic violence/]
  ];
  function danger(q) {
    var p = plain(q);
    for (var i = 0; i < DANGER.length; i++) if (DANGER[i][1].test(p)) return DANGER[i][0];
    return "";
  }
  // Long numbers and e-mail addresses are hidden before a question leaves the page.
  function mask(q) {
    return q.replace(/[^\s@]+@[^\s@]+/g, "…").replace(/[+٠-٩\d][٠-٩\d\s-]{5,}[٠-٩\d]/g, "…");
  }
  function show(type, text) {
    if (type === "answer") return say("bot", text);
    if (T.urgentReplies[type]) return say("bot", T.urgentReplies[type], { urgent: true, action: { label: T.callEmergency, call: "emergency" } });
    if (type === "staff_abuse") return say("bot", T.staffAbuse);
    if (type === "complaint") return say("bot", T.complaint);
    if (type === "busy") return say("bot", T.busy);
    if (type === "unknown" || type === "limit") return say("bot", T[type], { support: true });
    return say("bot", T.error, { support: true });
  }
  function askRelay(question) {
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 30000);
    return fetch(A.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: question, history: history }),
      referrerPolicy: "no-referrer", credentials: "omit", signal: stop.signal
    }).then(function (r) { return r.json(); })
      .catch(function () { return { type: "error" }; })
      .then(function (r) { clearTimeout(timer); return r; });
  }
  function submit() {
    var q = input.value.trim();
    if (!q || waiting) return;
    input.value = ""; send.disabled = true;
    var ready = T.questions.filter(function (x) { return plain(x.q) === plain(q); })[0];
    var mine = say("me", q), urgent = danger(q);
    if (ready || urgent) {
      if (ready) { asked[ready.q] = true; say("bot", ready.a, ready); drawPicks(false); } else show(urgent);
      scrollTo(mine);
      return;
    }
    var dots = el("div", "cga-msg cga-bot cga-dots");
    dots.appendChild(el("span", "sr", T.typing));
    for (var i = 0; i < 3; i++) dots.appendChild(el("i"));
    log.appendChild(dots);
    scrollTo(mine);
    waiting = true;
    var safe = mask(q);
    askRelay(safe).then(function (r) {
      dots.remove(); waiting = false; send.disabled = !input.value.trim();
      show(r.type, r.text);
      if (r.type === "answer") history = history.concat({ role: "user", content: safe }, { role: "assistant", content: r.text }).slice(-4);
      scrollTo(mine);
    });
  }
  input.addEventListener("input", function () { send.disabled = waiting || !input.value.trim(); });
  row.addEventListener("submit", function (e) { e.preventDefault(); submit(); });

  /* ---------------------------------------------------------- open and close */
  // On phones the popup covers the page, so the page behind it is made inactive.
  function syncModal() {
    var modal = isOpen && phoneQuery.matches;
    root.classList.toggle("is-modal", modal);
    document.documentElement.classList.toggle("cga-lock", modal);
    document.getElementById("app").inert = modal;
    if (modal) panel.setAttribute("aria-modal", "true"); else panel.removeAttribute("aria-modal");
  }
  function setOpen(open, keepFocus) {
    isOpen = open;
    panel.hidden = !open;
    root.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    syncModal();
    if (open) title.focus({ preventScroll: true });
    else if (!keepFocus) toggle.focus({ preventScroll: true });
  }
  toggle.addEventListener("click", function () { setOpen(!isOpen); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  veil.addEventListener("click", function () { setOpen(false); });
  root.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) { e.stopPropagation(); setOpen(false); } });
  phoneQuery.addEventListener("change", syncModal);
})();
