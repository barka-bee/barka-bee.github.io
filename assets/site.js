/* Renders the lists on both pages from assets/data.js. No dependencies. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var TYPES = { vuln: "Vulnerability research", study: "Study", analysis: "Analysis" };
  var ARROW = '<svg class="go" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg>';
  var ICONS = {
    play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.2v11.6L13.5 8z"/></svg>',
    slides: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14v1.6h-1V11H9.1l2.1 3.2-1.3.9L8 12.2l-1.9 2.9-1.3-.9L6.9 11H2V3.6H1zm2.6 1.6v5.8h8.8V3.6z"/></svg>',
    ticket: '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M1 3.5h14v3a1.5 1.5 0 0 0 0 3v3H1v-3a1.5 1.5 0 0 0 0-3zm9 1.6v1.3h1.3V5.1zm0 2.25v1.3h1.3v-1.3zm0 2.25v1.3h1.3V9.6z"/></svg>'
  };
  var BEE = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 1.5 28.56 8.75v14.5L16 30.5 3.44 23.25V8.75z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M4.5 12.25h23v4h-23zM4.5 20h23v3.5h-23z" fill="currentColor"/></svg>';

  /* Pages in subfolders set <body data-root="../"> so site-relative links still resolve. */
  var ROOT = document.body.getAttribute("data-root") || "";
  function href(url) {
    return /^([a-z]+:)?\/\//i.test(url) || url.charAt(0) === "#" ? url : ROOT + url;
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function svg(markup) {
    var t = document.createElement("template");
    t.innerHTML = markup;
    return t.content.firstChild;
  }

  function parse(date) {
    var p = String(date).split("-").map(Number);
    return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
  }

  function chips(links) {
    var frag = document.createDocumentFragment();
    (links || []).forEach(function (l) {
      var a = el("a", "chip" + (l.primary ? " chip--primary" : ""));
      a.href = l.url;
      if (l.icon && ICONS[l.icon]) a.appendChild(svg(ICONS[l.icon]));
      a.appendChild(document.createTextNode(l.label));
      frag.appendChild(a);
    });
    return frag;
  }

  /* One list row. `left` is the narrow first column (a date or an org). */
  function row(opts) {
    var li = el("li", "row rise" + (opts.cls ? " " + opts.cls : ""));
    li.style.setProperty("--i", Math.min(opts.index || 0, 10));

    var when = el("div", "when", opts.left);
    if (opts.leftSub) when.appendChild(el("small", "", opts.leftSub));
    li.appendChild(when);

    var body = el("div", "body");
    if (opts.tag) {
      var tag = el("span", "tag", TYPES[opts.tag]);
      tag.dataset.t = opts.tag;
      body.appendChild(tag);
    }
    if (opts.kick) {
      var kick = el("p", "kick", opts.kick);
      if (opts.kickSub) {
        kick.appendChild(document.createTextNode(" "));
        kick.appendChild(el("span", "", "· " + opts.kickSub));
      }
      body.appendChild(kick);
    }

    var ttl = el("h3", "ttl");
    if (opts.url) {
      var a = el("a", "", opts.title);
      a.href = opts.url;
      ttl.appendChild(a);
    } else {
      ttl.textContent = opts.title;
    }
    body.appendChild(ttl);

    if (opts.summary) body.appendChild(el("p", "sum", opts.summary));
    if (opts.by) body.appendChild(el("p", "by", opts.by));

    if (opts.note || (opts.links && opts.links.length)) {
      var meta = el("p", "meta");
      if (opts.note) meta.appendChild(el("span", "", opts.note));
      meta.appendChild(chips(opts.links));
      body.appendChild(meta);
    }
    li.appendChild(body);
    if (opts.url) li.appendChild(svg(ARROW));
    return li;
  }

  /* Watch, Presentation and Tickets buttons, built from the session's fields. */
  function sessionLinks(s, next) {
    var links = [];
    if (next && s.tickets) links.push({ label: "Tickets", url: href(s.tickets), icon: "ticket", primary: true });
    if (s.video) links.push({ label: "Watch", url: href(s.video), icon: "play" });
    if (s.slides) links.push({ label: "Presentation", url: href(s.slides), icon: "slides" });
    return links.concat(s.links || []);
  }

  function sessionRow(s, i, next) {
    var d = parse(s.date);
    return row({
      index: i,
      cls: next ? "row--next" : "",
      left: s.precision === "month" ? MONTHS[d.getMonth()] : MONTHS[d.getMonth()] + " " + d.getDate(),
      leftSub: String(d.getFullYear()),
      kick: s.event,
      kickSub: s.place,
      title: s.title,
      url: s.url,
      note: s.with ? "with " + s.with : "",
      links: sessionLinks(s, next)
    });
  }

  function renderSessions() {
    var upcoming = document.getElementById("upcoming");
    var latest = document.getElementById("latest");
    if (!upcoming || !latest) return;

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var all = (SITE.sessions || []).slice();
    var next = all.filter(function (s) { return parse(s.date) >= today; })
      .sort(function (a, b) { return parse(a.date) - parse(b.date); });
    var past = all.filter(function (s) { return parse(s.date) < today; })
      .sort(function (a, b) { return parse(b.date) - parse(a.date); });

    if (next.length) {
      var ul = el("ul", "rows");
      next.forEach(function (s, i) { ul.appendChild(sessionRow(s, i, true)); });
      upcoming.appendChild(ul);
    } else {
      var empty = el("p", "empty rise");
      empty.appendChild(svg(BEE));
      var copy = el("span", "");
      copy.appendChild(el("b", "", "Nothing on the public calendar right now."));
      copy.appendChild(document.createTextNode("New sessions show up here as soon as they are announced."));
      empty.appendChild(copy);
      upcoming.appendChild(empty);
    }

    var SHOWN = 8;
    var list = el("ul", "rows");
    past.slice(0, SHOWN).forEach(function (s, i) { list.appendChild(sessionRow(s, i, false)); });
    latest.appendChild(list);

    if (past.length > SHOWN) {
      var more = el("details", "more");
      more.appendChild(el("summary", "", "Earlier sessions (" + (past.length - SHOWN) + ")"));
      var rest = el("ul", "rows");
      past.slice(SHOWN).forEach(function (s) { rest.appendChild(sessionRow(s, 0, false)); });
      more.appendChild(rest);
      latest.appendChild(more);
    }
  }

  function renderContributions() {
    var host = document.getElementById("contributions");
    if (!host) return;
    var ul = el("ul", "rows");
    (SITE.contributions || []).forEach(function (c, i) {
      ul.appendChild(row({
        index: i,
        left: c.org,
        kick: c.role,
        title: c.title,
        url: c.url,
        summary: c.summary,
        links: c.links
      }));
    });
    host.appendChild(ul);
  }

  function renderSlides() {
    var slot = document.getElementById("slides-link");
    var slides = SITE.slides || {};
    if (!slot || !slides.live) return;
    var a = el("a", "link");
    a.href = slides.url;
    while (slot.firstChild) a.appendChild(slot.firstChild);
    a.appendChild(svg(ARROW));
    var sub = a.querySelector("small");
    if (sub) sub.textContent = "Decks from recent talks";
    slot.replaceWith(a);
  }

  /* The slides page: every session that has a deck, newest first. The title opens the PDF. */
  function renderDecks() {
    var host = document.getElementById("decks");
    if (!host) return;
    var decks = (SITE.sessions || []).filter(function (s) { return s.slides; })
      .sort(function (a, b) { return parse(b.date) - parse(a.date); });
    var ul = el("ul", "rows");
    decks.forEach(function (s, i) {
      var d = parse(s.date);
      ul.appendChild(row({
        index: i,
        left: MONTHS[d.getMonth()] + " " + d.getDate(),
        leftSub: String(d.getFullYear()),
        kick: s.event,
        kickSub: s.place,
        title: s.title,
        url: href(s.slides),
        note: s.with ? "with " + s.with : "",
        links: s.video ? [{ label: "Watch", url: href(s.video), icon: "play" }] : []
      }));
    });
    host.appendChild(ul);
  }

  function renderResearch() {
    var host = document.getElementById("research");
    var bar = document.getElementById("filters");
    if (!host) return;

    var items = (SITE.research || []).slice().sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });

    var years = {};
    items.forEach(function (r, i) {
      var y = r.date.slice(0, 4);
      if (!years[y]) {
        var sec = el("section", "year");
        sec.appendChild(el("h2", "", y));
        sec.appendChild(el("ul", "rows"));
        host.appendChild(sec);
        years[y] = sec;
      }
      var li = row({
        index: i,
        left: MONTHS[Number(r.date.slice(5, 7)) - 1],
        tag: r.type,
        title: r.title,
        url: r.url,
        summary: r.summary,
        by: r.at + (r.with ? " · with " + r.with : "")
      });
      li.dataset.type = r.type;
      years[y].querySelector("ul").appendChild(li);
    });

    if (!bar) return;
    var counts = { all: items.length };
    items.forEach(function (r) { counts[r.type] = (counts[r.type] || 0) + 1; });

    function apply(type) {
      Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.type === type));
      });
      Object.keys(years).forEach(function (y) {
        var visible = 0;
        Array.prototype.forEach.call(years[y].querySelectorAll(".row"), function (li) {
          var show = type === "all" || li.dataset.type === type;
          li.hidden = !show;
          li.classList.remove("rise");
          if (show) visible++;
        });
        years[y].hidden = visible === 0;
      });
    }

    [["all", "All"], ["vuln", "Vulnerability research"], ["study", "Studies"], ["analysis", "Analysis"]]
      .forEach(function (f) {
        var b = el("button", "filter", f[1]);
        b.type = "button";
        b.dataset.type = f[0];
        b.setAttribute("aria-pressed", String(f[0] === "all"));
        b.appendChild(el("span", "n", String(counts[f[0]] || 0)));
        b.addEventListener("click", function () {
          apply(f[0]);
          history.replaceState(null, "", f[0] === "all" ? location.pathname : "#" + f[0]);
        });
        bar.appendChild(b);
      });

    var wanted = location.hash.slice(1);
    if (TYPES[wanted]) apply(wanted);
  }

  renderSlides();
  renderSessions();
  renderContributions();
  renderResearch();
  renderDecks();

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
