(function () {
  "use strict";

  var data = window.PORTFOLIO;
  var API = "https://api.github.com";
  var CACHE_MS = 30 * 60 * 1000;

  function $(sel) { return document.querySelector(sel); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function getJSON(path) {
    var key = "gh:" + path;
    try {
      var hit = JSON.parse(sessionStorage.getItem(key));
      if (hit && Date.now() - hit.t < CACHE_MS) return Promise.resolve(hit.v);
    } catch (e) {}
    return fetch(API + path, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) {
        if (!r.ok) throw new Error("GitHub " + r.status);
        return r.json();
      })
      .then(function (v) {
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {}
        return v;
      });
  }

  function fetchRepos() {
    return getJSON("/users/" + data.github + "/repos?per_page=100&sort=pushed");
  }

  function formatDate(iso) {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("th-TH", { year: "numeric", month: "short" });
  }

  function projectUrl(p) { return "project.html?repo=" + encodeURIComponent(p.repo); }

  function metaLine(p, repo) {
    var parts = [];
    if (p.year) parts.push(esc(p.year));
    if (repo && repo.language) parts.push(esc(repo.language));
    if (repo && repo.pushed_at) parts.push("อัปเดต " + esc(formatDate(repo.pushed_at)));
    if (repo && repo.stargazers_count) parts.push("★ " + repo.stargazers_count);
    return parts.map(function (x) { return "<span>" + x + "</span>"; }).join("");
  }

  function projectRow(p, repo) {
    var shot = p.screenshots && p.screenshots[0];
    return (
      '<li><a class="project-row" href="' + projectUrl(p) + '">' +
        '<div class="thumb">' + (shot ? '<img src="' + esc(shot.src) + '" alt="" loading="lazy">' : "") + "</div>" +
        "<div>" +
          "<h3>" + esc(p.title) + "</h3>" +
          "<p>" + esc(p.summary || (repo && repo.description) || "") + "</p>" +
          '<div class="meta">' + metaLine(p, repo) + "</div>" +
        "</div>" +
      "</a></li>"
    );
  }

  function byName(repos) {
    var map = {};
    (repos || []).forEach(function (r) { map[r.name] = r; });
    return map;
  }

  /* ---------- home ---------- */
  function renderHome() {
    var p = data.profile;
    document.title = p.name + " — Portfolio";

    $("#lead").innerHTML =
      "<div>" +
      "<h1>" + esc(p.name) + (p.nickname ? ' <span class="muted">(' + esc(p.nickname) + ")</span>" : "") + "</h1>" +
      '<div class="role">' + esc(p.role) + (p.location ? " · " + esc(p.location) : "") + "</div>" +
      p.intro.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      "</div>" +
      '<div class="avatar">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' : "") + "</div>";

    $("#education").innerHTML = p.education.map(function (e) {
      return '<li><span class="k">' + esc(e.period) + "</span><span>" + esc(e.title) +
        '<br><span class="muted">' + esc(e.detail) + "</span></span></li>";
    }).join("");

    $("#skills").innerHTML = p.skills.map(function (s) {
      return '<li><span class="k">' + esc(s.group) + "</span><span>" + s.items.map(esc).join(", ") + "</span></li>";
    }).join("");

    $("#contact").innerHTML = p.contact.map(function (c) {
      return '<li><span class="k">' + esc(c.label) + '</span><a href="' + esc(c.href) + '">' + esc(c.value) + "</a></li>";
    }).join("");

    var featured = data.projects.slice(0, 3);
    var list = $("#featured");
    list.innerHTML = featured.map(function (f) { return projectRow(f, null); }).join("");
    fetchRepos().then(function (repos) {
      var map = byName(repos);
      list.innerHTML = featured.map(function (f) { return projectRow(f, map[f.repo]); }).join("");
    }).catch(function () {});
  }

  /* ---------- projects ---------- */
  function renderProjects() {
    var list = $("#project-list");
    var others = $("#other-list");
    var featuredNames = data.projects.map(function (p) { return p.repo; });

    function draw(map) {
      list.innerHTML = data.projects.map(function (p) { return projectRow(p, map[p.repo]); }).join("");
    }
    draw({});

    fetchRepos().then(function (repos) {
      draw(byName(repos));
      var rest = repos.filter(function (r) {
        return !r.fork && featuredNames.indexOf(r.name) === -1 && (data.hidden || []).indexOf(r.name) === -1;
      });
      if (!rest.length) { $("#others").hidden = true; return; }
      others.innerHTML = rest.map(function (r) {
        return '<li><a href="' + esc(r.html_url) + '">' + esc(r.name) + "</a>" +
          '<span class="desc">' + esc(r.description || r.language || "") + "</span></li>";
      }).join("");
    }).catch(function () {
      others.innerHTML = '<li class="notice">โหลดข้อมูลจาก GitHub ไม่ได้ในตอนนี้ ดูทั้งหมดได้ที่ <a href="https://github.com/' +
        esc(data.github) + '?tab=repositories">github.com/' + esc(data.github) + "</a></li>";
    });
  }

  /* ---------- project detail ---------- */
  var GRAYS = ["var(--c0)", "var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];

  function renderLanguages(langs) {
    var entries = Object.keys(langs).map(function (k) { return [k, langs[k]]; })
      .sort(function (a, b) { return b[1] - a[1]; });
    var total = entries.reduce(function (s, e) { return s + e[1]; }, 0);
    if (!total) return "";
    var top = entries.slice(0, GRAYS.length);
    var bar = top.map(function (e, i) {
      return '<span style="width:' + (e[1] / total * 100).toFixed(2) + "%;background:" + GRAYS[i] + '"></span>';
    }).join("");
    var legend = top.map(function (e, i) {
      return '<span><i style="background:' + GRAYS[i] + '"></i>' + esc(e[0]) + " " + (e[1] / total * 100).toFixed(1) + "%</span>";
    }).join("");
    return '<div class="lang-bar">' + bar + '</div><div class="lang-list">' + legend + "</div>";
  }

  function renderProject() {
    var name = new URLSearchParams(location.search).get("repo");
    var idx = -1;
    data.projects.forEach(function (p, i) { if (p.repo === name) idx = i; });
    var p = data.projects[idx];
    var root = $("#project");

    if (!p) {
      root.innerHTML = '<a class="back" href="projects.html">← ผลงานทั้งหมด</a><h1>ไม่พบผลงานนี้</h1>';
      return;
    }

    document.title = p.title + " — " + data.profile.name;
    var ghUrl = "https://github.com/" + data.github + "/" + p.repo;
    var prev = data.projects[idx - 1];
    var next = data.projects[idx + 1];

    root.innerHTML =
      '<a class="back" href="projects.html">← ผลงานทั้งหมด</a>' +
      '<header class="detail-head">' +
        '<div class="type">' + esc([p.type, p.year].filter(Boolean).join(" · ")) + "</div>" +
        "<h1>" + esc(p.title) + "</h1>" +
        "<p>" + esc(p.summary) + "</p>" +
        '<div class="links"><a href="' + ghUrl + '">GitHub ↗</a>' +
          (p.live ? '<a href="' + esc(p.live) + '">เว็บไซต์ ↗</a>' : "") + "</div>" +
      "</header>" +
      '<div class="shots">' + (p.screenshots || []).map(function (s) {
        return '<figure><img src="' + esc(s.src) + '" alt="' + esc(s.caption || p.title) + '" loading="lazy">' +
          (s.caption ? "<figcaption>" + esc(s.caption) + "</figcaption>" : "") + "</figure>";
      }).join("") + "</div>" +
      '<section class="section"><h2>เว็บนี้คืออะไร</h2><div><p>' + esc(p.about) + "</p></div></section>" +
      '<section class="section"><h2>หน้าที่ของฉัน</h2><div><p>' + esc(p.role) + '</p><ul class="tasks">' +
        (p.tasks || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div></section>" +
      '<section class="section"><h2>เครื่องมือ</h2><ul class="tags">' +
        (p.stack || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>" +
      '<section class="section"><h2>จาก GitHub</h2><div id="gh-info"><p class="notice">กำลังโหลด…</p></div></section>' +
      '<nav class="pager">' +
        (prev ? '<a href="' + projectUrl(prev) + '"><small>ก่อนหน้า</small><span>' + esc(prev.title) + "</span></a>" : "") +
        (next ? '<a class="next" href="' + projectUrl(next) + '"><small>ถัดไป</small><span>' + esc(next.title) + "</span></a>" : "") +
      "</nav>";

    var info = $("#gh-info");
    Promise.all([
      getJSON("/repos/" + data.github + "/" + p.repo),
      getJSON("/repos/" + data.github + "/" + p.repo + "/languages")
    ]).then(function (res) {
      var repo = res[0];
      var rows = [];
      if (repo.description) rows.push(["คำอธิบาย", esc(repo.description)]);
      if (repo.fork && repo.parent) rows.push(["Fork จาก", '<a href="' + esc(repo.parent.html_url) + '">' + esc(repo.parent.full_name) + "</a>"]);
      rows.push(["สร้างเมื่อ", esc(formatDate(repo.created_at))]);
      rows.push(["อัปเดตล่าสุด", esc(formatDate(repo.pushed_at))]);
      info.innerHTML = renderLanguages(res[1]) +
        '<ul class="rows" style="margin-top:16px">' + rows.map(function (r) {
          return '<li><span class="k">' + r[0] + "</span><span>" + r[1] + "</span></li>";
        }).join("") + "</ul>";
    }).catch(function () {
      info.innerHTML = '<p class="notice">โหลดข้อมูลจาก GitHub ไม่ได้ในตอนนี้ ดูได้ที่ <a href="' + ghUrl + '">' + esc(p.repo) + "</a></p>";
    });
  }

  /* ---------- scroll reveal ---------- */
  var REVEAL_SEL =
    ".lead, .section, .project-list > li, .compact li, .pager, " +
    ".detail-head, .shots figure, .avatar, .lang-bar";
  var revealIO = null;

  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -5% 0px" });

    function scan(node) {
      if (node.nodeType !== 1) return;
      if (node.matches && node.matches(REVEAL_SEL)) {
        node.classList.add("reveal");
        revealIO.observe(node);
      }
      node.querySelectorAll(REVEAL_SEL).forEach(function (el) {
        if (!el.classList.contains("reveal")) {
          el.classList.add("reveal");
          revealIO.observe(el);
        }
      });
    }

    document.querySelectorAll(REVEAL_SEL).forEach(function (el) {
      el.classList.add("reveal");
      revealIO.observe(el);
    });

    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(scan);
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- common ---------- */
  function renderChrome() {
    var brand = $(".brand");
    if (brand) brand.textContent = data.profile.name;
    var year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
    var gh = $("#footer-gh");
    if (gh) gh.href = "https://github.com/" + data.github;
  }

  initReveal();
  renderChrome();
  var page = document.body.getAttribute("data-page");
  if (page === "home") renderHome();
  if (page === "projects") renderProjects();
  if (page === "project") renderProject();
})();
