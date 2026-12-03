/* Northstar — career and life board.
   No build step, no server, no dependencies.
   All content comes from data.js (window.CAREER_DATA). */

(function () {
  "use strict";

  var STORE = "northstar.draft.v1";
  var FILE_DATA = window.CAREER_DATA || null;

  var state = null;
  var dirty = false;
  var storageOk = true;
  var view = "now";
  var q = "";

  /* ------------------------------------------------------------------ *
   *  Schema: how each collection is labelled and edited
   * ------------------------------------------------------------------ */

  var SCHEMA = {
    applications: {
      label: "Application", plural: "Applications", view: "applications",
      title: function (it) { return it.school || "Untitled"; },
      sub: function (it) { return [it.program, it.country].filter(Boolean).join(" · "); },
      fields: [
        { k: "school", l: "School", t: "text" },
        { k: "program", l: "Program", t: "text" },
        { k: "country", l: "Country", t: "text" },
        { k: "status", l: "Status", t: "select", o: ["preparing", "submitted", "interview", "offer", "rejected", "waiting"] },
        { k: "deadline", l: "Application deadline", t: "date" },
        { k: "docDeadline", l: "Documents / references due", t: "date" },
        { k: "next", l: "Next action", t: "text" },
        { k: "confirm", l: "Unconfirmed (what to check)", t: "textarea" },
        { k: "notes", l: "Notes", t: "textarea" }
      ]
    },
    referees: {
      label: "Referee", plural: "Referees", view: "people",
      title: function (it) { return it.name || "Untitled"; },
      sub: function (it) { return [it.role, it.institution].filter(Boolean).join(" · "); },
      fields: [
        { k: "name", l: "Name", t: "text" },
        { k: "role", l: "Role", t: "text" },
        { k: "institution", l: "Institution", t: "text" },
        { k: "status", l: "Status", t: "select", o: ["asked", "drafting", "submitted", "declined"] },
        { k: "submitted", l: "Submitted on", t: "date" },
        { k: "notes", l: "Notes", t: "textarea" }
      ]
    },
    outreach: {
      label: "Contact", plural: "Outreach", view: "people",
      title: function (it) { return it.person || "Untitled"; },
      sub: function (it) { return [it.org, it.about].filter(Boolean).join(" · "); },
      fields: [
        { k: "person", l: "Person", t: "text" },
        { k: "org", l: "Institution", t: "text" },
        { k: "about", l: "About", t: "text" },
        { k: "status", l: "Status", t: "select", o: ["draft ready", "send unconfirmed", "sent", "replied", "no reply"] },
        { k: "sent", l: "Sent on", t: "date" },
        { k: "confirm", l: "Unconfirmed (what to check)", t: "textarea" },
        { k: "notes", l: "Notes", t: "textarea" }
      ]
    },
    projects: {
      label: "Project", plural: "Projects", view: "projects",
      title: function (it) { return it.name || "Untitled"; },
      sub: function (it) { return it.role || ""; },
      fields: [
        { k: "name", l: "Name", t: "text" },
        { k: "role", l: "My role", t: "text" },
        { k: "status", l: "Status", t: "select", o: ["idea", "design", "in progress", "migrating", "paused", "live", "done"] },
        { k: "summary", l: "What it is", t: "textarea" },
        { k: "next", l: "Next step", t: "text" },
        { k: "due", l: "Next milestone date", t: "date" },
        { k: "confirm", l: "Unconfirmed (what to check)", t: "textarea" },
        { k: "notes", l: "Notes", t: "textarea" }
      ]
    },
    skills: {
      label: "Skill", plural: "Skills", view: "skills",
      title: function (it) { return it.name || "Untitled"; },
      sub: function (it) { return [it.area, it.level].filter(Boolean).join(" · "); },
      fields: [
        { k: "name", l: "Skill", t: "text" },
        { k: "area", l: "Area", t: "text" },
        { k: "level", l: "Level", t: "select", o: ["learning", "working", "strong"] },
        { k: "evidence", l: "Evidence", t: "text" },
        { k: "confirm", l: "Unconfirmed (what to check)", t: "textarea" }
      ]
    },
    credentials: {
      label: "Credential", plural: "Credentials", view: "skills",
      title: function (it) { return it.name || "Untitled"; },
      sub: function (it) { return [it.issuer, it.detail].filter(Boolean).join(" · "); },
      fields: [
        { k: "name", l: "Name", t: "text" },
        { k: "issuer", l: "Issuer", t: "text" },
        { k: "date", l: "Date", t: "text" },
        { k: "detail", l: "Detail", t: "text" },
        { k: "confirm", l: "Unconfirmed (what to check)", t: "textarea" }
      ]
    },
    documents: {
      label: "Document", plural: "Documents", view: "documents",
      title: function (it) { return it.name || "Untitled"; },
      sub: function (it) { return [it.kind, it.version].filter(Boolean).join(" · "); },
      fields: [
        { k: "name", l: "Name", t: "text" },
        { k: "version", l: "Version", t: "text" },
        { k: "kind", l: "Kind", t: "text" },
        { k: "where", l: "Where it lives", t: "text" },
        { k: "updated", l: "Updated", t: "date" },
        { k: "status", l: "Status", t: "select", o: ["draft", "final", "submitted", "reference", "in use", "have it", "missing"] }
      ]
    },
    tasks: {
      label: "Task", plural: "Tasks", view: "tasks",
      title: function (it) { return it.title || "Untitled"; },
      sub: function (it) { return [it.area, it.priority].filter(Boolean).join(" · "); },
      fields: [
        { k: "title", l: "Task", t: "text" },
        { k: "area", l: "Area", t: "text" },
        { k: "due", l: "Due", t: "date" },
        { k: "priority", l: "Priority", t: "select", o: ["high", "medium", "low"] },
        { k: "status", l: "Status", t: "select", o: ["open", "doing", "waiting", "done"] },
        { k: "notes", l: "Notes", t: "textarea" }
      ]
    },
    log: {
      label: "Entry", plural: "Log", view: "log",
      title: function (it) { return it.text || "Untitled"; },
      sub: function (it) { return it.date || ""; },
      fields: [
        { k: "date", l: "Date", t: "date" },
        { k: "text", l: "What happened", t: "textarea" }
      ]
    }
  };

  var NAV = [
    { id: "now", label: "Now" },
    { id: "applications", label: "Applications", count: "applications" },
    { id: "people", label: "People", count: "outreach" },
    { id: "projects", label: "Projects", count: "projects" },
    { id: "skills", label: "Skills", count: "skills" },
    { id: "documents", label: "Documents", count: "documents" },
    { id: "tasks", label: "Tasks", count: "tasks" },
    { id: "log", label: "Log", count: "log" },
    { id: "data", label: "Data file" }
  ];

  /* ------------------------------------------------------------------ *
   *  Helpers
   * ------------------------------------------------------------------ */

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function $(sel, root) { return (root || document).querySelector(sel); }

  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
    if (!m) return null;
    return new Date(+m[1], +m[2] - 1, +m[3]);
  }
  function daysUntil(s) {
    var d = parseDate(s);
    if (!d) return null;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((d.getTime() - today.getTime()) / 86400000);
  }
  function fmtDate(s) {
    var d = parseDate(s);
    if (!d) return String(s || "");
    return d.getDate() + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()] + " " + d.getFullYear();
  }
  function relative(s) {
    var n = daysUntil(s);
    if (n === null) return "";
    if (n === 0) return "today";
    if (n === 1) return "tomorrow";
    if (n === -1) return "1 day ago";
    if (n < 0) return Math.abs(n) + " days ago";
    return "in " + n + " days";
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function todayLong() {
    var d = new Date();
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return days[d.getDay()] + " " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
  }

  function statusChip(v) {
    var s = String(v || "").toLowerCase();
    var cls = "";
    if (/submitted|sent|replied|done|live|final|strong|have it/.test(s)) cls = "good";
    else if (/preparing|draft|draft ready|open|doing|working|in progress|in use|design|migrating|idea|reference|learning/.test(s)) cls = "info";
    else if (/waiting|unconfirmed|no reply|paused|asked/.test(s)) cls = "warn";
    else if (/rejected|declined|missing/.test(s)) cls = "bad";
    if (!s) return "";
    return '<span class="chip ' + cls + '">' + esc(v) + "</span>";
  }

  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 3200);
  }

  /* ------------------------------------------------------------------ *
   *  State
   * ------------------------------------------------------------------ */

  function emptyBoard() {
    var b = { meta: { board: "Northstar", updated: todayISO(), updatedBy: "empty" }, profile: {} };
    Object.keys(SCHEMA).forEach(function (k) { b[k] = []; });
    return b;
  }

  function normalise(data) {
    var b = data && typeof data === "object" ? data : emptyBoard();
    if (!b.meta) b.meta = { board: "Northstar" };
    if (!b.profile) b.profile = {};
    Object.keys(SCHEMA).forEach(function (k) { if (!Array.isArray(b[k])) b[k] = []; });
    b.applications.forEach(function (a, i) { if (!a.id) a.id = "a" + i; });
    return b;
  }

  try {
    localStorage.setItem("northstar.probe", "1");
    localStorage.removeItem("northstar.probe");
  } catch (e) { storageOk = false; }

  var fileSig = JSON.stringify(FILE_DATA || {});
  var notice = "";
  state = normalise(clone(FILE_DATA || emptyBoard()));

  if (storageOk) {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.data && parsed.data.meta) {
          if (parsed.src && parsed.src !== fileSig) {
            // the data.js on disk changed after these edits were made, so the file wins
            localStorage.removeItem(STORE);
            notice = "The data file changed since your browser edits were saved, so the file won. Your old browser copy was dropped.";
          } else {
            state = normalise(parsed.data);
            dirty = true;
          }
        }
      }
    } catch (e) { /* a broken draft should never block the page */ }
  }

  function persist() {
    if (!storageOk) return;
    try { localStorage.setItem(STORE, JSON.stringify({ at: new Date().toISOString(), src: fileSig, data: state })); }
    catch (e) { storageOk = false; }
  }

  function markDirty() {
    dirty = true;
    persist();
    paintBanner();
    paintSide();
  }

  function discardDraft() {
    if (!window.confirm("Throw away the edits saved in this browser and go back to the data.js file?")) return;
    if (storageOk) { try { localStorage.removeItem(STORE); } catch (e) {} }
    state = normalise(clone(FILE_DATA || emptyBoard()));
    dirty = false;
    render();
    toast("Back to the file on disk.");
  }

  /* ------------------------------------------------------------------ *
   *  Data file in and out
   * ------------------------------------------------------------------ */

  function dataJsText() {
    var snapshot = clone(state);
    snapshot.meta = snapshot.meta || {};
    snapshot.meta.updated = todayISO();
    snapshot.meta.updatedBy = "edited in the page";
    return "// ============================================================\n" +
      "//  NORTHSTAR — your career and life board\n" +
      "// ------------------------------------------------------------\n" +
      "//  Everything the site shows comes from this one file.\n" +
      "//  Edit the values below, save, reload the page.\n" +
      "//  Anything inside a \"confirm\" field is UNCONFIRMED.\n" +
      "//\n" +
      "//  Last updated: " + todayISO() + "\n" +
      "// ============================================================\n" +
      "window.CAREER_DATA = " + JSON.stringify(snapshot, null, 2) + ";\n";
  }

  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime || "text/javascript;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function saveDataFile() {
    download("data.js", dataJsText());
    toast("data.js downloaded. Replace the old one in the folder.");
  }

  function saveJson() {
    download("data.json", JSON.stringify(state, null, 2), "application/json");
  }

  function copyDataFile() {
    var text = dataJsText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("data.js copied."); },
        function () { toast("Copy failed — use Download instead."); });
    } else {
      toast("Copy is not available here — use Download instead.");
    }
  }

  function importFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || "");
      var body = text.trim();
      if (/^window\.CAREER_DATA\s*=/.test(body)) {
        body = body.replace(/^window\.CAREER_DATA\s*=/, "").replace(/;\s*$/, "");
      }
      try {
        var obj = JSON.parse(body);
        state = normalise(obj);
        dirty = true;
        persist();
        render();
        toast("Imported. Press Download data.js to keep it.");
      } catch (e) {
        window.alert("That file could not be read as a data file.\n\n" + e.message);
      }
    };
    reader.readAsText(file);
  }

  /* ------------------------------------------------------------------ *
   *  Chrome: nav, banner, header
   * ------------------------------------------------------------------ */

  function paintSide() {
    var nav = $("#nav");
    nav.innerHTML = NAV.map(function (n) {
      var count = "";
      if (n.count) {
        var list = state[n.count] || [];
        var live = n.count === "tasks" ? list.filter(function (t) { return t.status !== "done"; }).length : list.length;
        count = '<span class="n">' + live + "</span>";
      }
      return '<button type="button" data-view="' + n.id + '" class="' + (view === n.id ? "on" : "") + '">' +
        "<span>" + esc(n.label) + "</span>" + count + "</button>";
    }).join("");

    var owner = (state.profile && state.profile.name) || "career and life board";
    $("#ownerLine").textContent = owner;
    $("#dataLine").textContent = "data.js · updated " + ((state.meta && state.meta.updated) || "—") + (dirty ? " · browser edits" : "");
  }

  function paintBanner() {
    var b = $("#banner");
    if (!dirty) { b.hidden = true; return; }
    b.hidden = false;
    b.innerHTML = '<p><b>You have edits saved in this browser only.</b> They are not in data.js yet. Download the file and replace the old one to keep them, or discard them.</p>' +
      '<button class="btn" type="button" data-act="save-file">Download data.js</button>' +
      '<button class="btn btn-danger" type="button" data-act="discard">Discard</button>';
  }

  var SUBS = {
    now: "The short list, and the dates that are actually moving.",
    applications: "Every school, its deadline, and the next action.",
    people: "Referees and supervisors: who has been asked, who has answered.",
    projects: "What is being built and what it needs next.",
    skills: "What I can do, and the evidence for it.",
    documents: "Every document, which version is current, and where it lives.",
    tasks: "Everything open, in date order.",
    log: "What actually happened, newest first.",
    data: "The one file behind this page."
  };

  function paintHeader() {
    $("#viewTitle").textContent = view === "now" ? "Now" : (NAV.filter(function (n) { return n.id === view; })[0] || {}).label || "Now";
    $("#viewSub").textContent = SUBS[view] || "";
  }

  /* ------------------------------------------------------------------ *
   *  Rendering: shared pieces
   * ------------------------------------------------------------------ */

  function matches(it) {
    if (!q) return true;
    return JSON.stringify(it).toLowerCase().indexOf(q) !== -1;
  }

  function filterList(key) {
    return (state[key] || []).filter(matches);
  }

  function entryCard(key, it) {
    var sc = SCHEMA[key];
    var bits = [];
    sc.fields.forEach(function (f) {
      if (f.k === "confirm" || f.k === "notes" || f.k === "id" || f.k === "status") return;
      var v = it[f.k];
      if (v === "" || v == null) return;
      if (String(v) === String(sc.title(it))) return;
      if (f.t === "date") v = fmtDate(v) + (daysUntil(it[f.k]) !== null ? ' <span class="muted tiny">· ' + relative(it[f.k]) + "</span>" : "");
      else v = esc(v);
      bits.push("<dt>" + esc(f.l) + "</dt><dd>" + v + "</dd>");
    });
    return '<article class="entry">' +
      '<div class="head"><div>' +
      "<h3>" + esc(sc.title(it)) + "</h3>" +
      '<div class="meta">' + (it.status ? statusChip(it.status) + "&nbsp; " : "") + esc(sc.sub(it) || "") + "</div>" +
      "</div><div class=\"actions\">" +
      '<button class="btn btn-sm" type="button" data-act="edit" data-coll="' + key + '" data-id="' + esc(it.id) + '">Edit</button>' +
      '<button class="btn btn-sm btn-danger" type="button" data-act="del" data-coll="' + key + '" data-id="' + esc(it.id) + '">Delete</button>' +
      "</div></div>" +
      (bits.length ? "<dl>" + bits.join("") + "</dl>" : "") +
      (it.notes ? '<div class="body"><p>' + esc(it.notes) + "</p></div>" : "") +
      (it.confirm ? '<div class="flag"><span>&#9873;</span><span><b>Unconfirmed:</b> ' + esc(it.confirm) + "</span></div>" : "") +
      "</article>";
  }

  function listBlock(key, items, emptyText) {
    if (!items.length) return '<div class="empty">' + esc(emptyText || "Nothing here yet.") + "</div>";
    return '<div class="grid two">' + items.map(function (it) { return entryCard(key, it); }).join("") + "</div>";
  }

  function toolbar(key) {
    var sc = SCHEMA[key];
    return '<div class="toolbar"><span class="hint">' +
      (q ? filterList(key).length + " of " + (state[key] || []).length + " shown" : (state[key] || []).length + " in total") +
      '</span><button class="btn btn-primary btn-sm" type="button" data-act="add" data-coll="' + key + '">Add ' + esc(sc.label.toLowerCase()) + "</button></div>";
  }

  /* ------------------------------------------------------------------ *
   *  Rendering: views
   * ------------------------------------------------------------------ */

  function collectSignals() {
    var out = [];

    state.tasks.forEach(function (t) {
      if (t.status === "done" || !t.due) return;
      out.push({ date: t.due, kind: "Task", label: t.title, meta: t.area || "", view: "tasks" });
    });

    state.applications.forEach(function (a) {
      if (a.status === "submitted" || a.status === "rejected") return;
      if (a.deadline) out.push({ date: a.deadline, kind: "Deadline", label: a.school + " — application closes", meta: a.program || "", view: "applications" });
      if (a.docDeadline) out.push({ date: a.docDeadline, kind: "Deadline", label: a.school + " — documents due", meta: a.program || "", view: "applications" });
    });

    state.projects.forEach(function (p) {
      if (!p.due) return;
      out.push({ date: p.due, kind: "Milestone", label: p.name + " — " + (p.next || "milestone"), meta: p.status || "", view: "projects" });
    });

    out.forEach(function (s) { s.days = daysUntil(s.date); });
    out = out.filter(function (s) { return s.days !== null; });
    out.sort(function (a, b) { return a.days - b.days; });
    return out;
  }

  function signalRow(s) {
    return '<div class="item' + (s.days < 0 ? " overdue" : "") + '">' +
      '<div class="when"><b>' + esc(fmtDate(s.date).replace(/ \d{4}$/, "")) + "</b>" + esc(relative(s.date)) + "</div>" +
      '<div class="what"><div class="t">' + esc(s.label) + "</div>" +
      '<div class="m">' + esc(s.kind) + (s.meta ? " · " + esc(s.meta) : "") + "</div></div></div>";
  }

  function unconfirmedItems() {
    var out = [];
    Object.keys(SCHEMA).forEach(function (key) {
      (state[key] || []).forEach(function (it) {
        if (it.confirm && String(it.confirm).trim()) {
          out.push({ key: key, title: SCHEMA[key].title(it), text: it.confirm, view: SCHEMA[key].view });
        }
      });
    });
    return out;
  }

  function renderNow() {
    var sig = collectSignals();
    var overdue = sig.filter(function (s) { return s.days < 0; });
    var week = sig.filter(function (s) { return s.days >= 0 && s.days <= 7; });
    var month = sig.filter(function (s) { return s.days > 7 && s.days <= 45; });

    var hard = sig.filter(function (s) { return s.kind === "Deadline" && s.days >= 0; })[0];
    var focus = (state.meta && state.meta.focus) || [];

    var openTasks = state.tasks.filter(function (t) { return t.status !== "done"; }).length;
    var submitted = state.applications.filter(function (a) { return a.status === "submitted"; }).length;
    var sentOut = state.outreach.filter(function (o) { return o.status === "sent" || o.status === "replied"; }).length;
    var refs = state.referees.filter(function (r) { return r.status === "submitted"; }).length;
    var unc = unconfirmedItems();

    var h = "";

    h += '<section class="hero"><div>' +
      '<p class="eyebrow">' + esc(todayLong()) + "</p>" +
      "<h1>What needs you now</h1>" +
      '<p class="lede">' + esc((state.meta && state.meta.tagline) || "Everything I am building, and what needs me next.") + "</p>" +
      "</div>" +
      (hard
        ? '<div class="count"><b>' + hard.days + "</b><span>days to " + esc(fmtDate(hard.date).replace(/ \d{4}$/, "")) + "<br>" + esc(hard.label.split(" — ")[0]) + "</span></div>"
        : '<div class="count"><b>&#10003;</b><span>no hard deadline on the board</span></div>') +
      "</section>";

    h += '<div class="stats">' +
      '<div class="stat"><b>' + openTasks + "</b><span>open tasks</span></div>" +
      '<div class="stat"><b>' + submitted + "/" + state.applications.length + "</b><span>applications submitted</span></div>" +
      '<div class="stat"><b>' + refs + "/" + state.referees.length + "</b><span>referees in</span></div>" +
      '<div class="stat"><b>' + sentOut + "/" + state.outreach.length + "</b><span>outreach sent</span></div>" +
      "</div>";

    if (focus.length) {
      h += '<h2 class="section">Today\'s three</h2><div class="card"><div class="stack">' +
        focus.map(function (f, i) {
          return '<div class="item"><div class="when mono"><b>' + (i + 1) + "</b></div><div class=\"what\"><div class=\"t\">" + esc(f) + "</div></div></div>";
        }).join("") + "</div></div>";
    }

    if (overdue.length) {
      h += '<h2 class="section">Overdue</h2><div class="card">' + overdue.map(signalRow).join("") + "</div>";
    }
    h += '<h2 class="section">Next 7 days</h2><div class="card">' +
      (week.length ? week.map(signalRow).join("") : '<div class="item"><div class="what"><div class="t muted">Nothing dated in the next week.</div></div></div>') + "</div>";

    if (month.length) {
      h += '<h2 class="section">After that</h2><div class="card">' + month.map(signalRow).join("") + "</div>";
    }

    h += '<h2 class="section">Unconfirmed &mdash; check these, do not trust them</h2>';
    if (unc.length) {
      h += '<div class="card"><div class="stack">' + unc.map(function (u) {
        return '<div class="item"><div class="what"><div class="t">' + esc(u.title) + '</div><div class="m">' + esc(u.text) + '</div></div>' +
          '<button class="btn btn-sm" type="button" data-view="' + u.view + '">Open</button></div>';
      }).join("") + "</div></div>";
    } else {
      h += '<div class="empty">Nothing flagged. That is unusual &mdash; keep it honest.</div>';
    }

    return h;
  }

  function renderApplications() {
    var items = filterList("applications").slice().sort(function (a, b) {
      var da = a.deadline ? a.deadline : "9999-12-31";
      var db = b.deadline ? b.deadline : "9999-12-31";
      return da < db ? -1 : da > db ? 1 : 0;
    });
    return toolbar("applications") + listBlock("applications", items, "No applications yet.");
  }

  function renderPeople() {
    var refs = filterList("referees");
    var out = filterList("outreach").slice().sort(function (a, b) {
      var order = { sent: 0, replied: 1, "no reply": 2, "send unconfirmed": 3, "draft ready": 4 };
      var oa = order[a.status] == null ? 9 : order[a.status];
      var ob = order[b.status] == null ? 9 : order[b.status];
      return oa - ob;
    });
    return '<h2 class="section">Referees</h2>' + toolbar("referees") + listBlock("referees", refs, "No referees recorded.") +
      '<h2 class="section">Supervisors and outreach</h2>' + toolbar("outreach") + listBlock("outreach", out, "No outreach recorded.");
  }

  function renderProjects() {
    var items = filterList("projects").slice().sort(function (a, b) {
      var rank = { "in progress": 0, migrating: 1, design: 2, idea: 3, live: 4, paused: 5, done: 6 };
      return (rank[a.status] == null ? 9 : rank[a.status]) - (rank[b.status] == null ? 9 : rank[b.status]);
    });
    return toolbar("projects") + listBlock("projects", items, "No projects yet.");
  }

  function renderSkills() {
    var sk = filterList("skills");
    var cr = filterList("credentials");
    var h = '<h2 class="section">Skills</h2>' + toolbar("skills") + listBlock("skills", sk, "No skills recorded.");
    h += '<h2 class="section">Credentials</h2>' + toolbar("credentials") + listBlock("credentials", cr, "No credentials recorded.");
    return h;
  }

  function renderDocuments() {
    return toolbar("documents") + listBlock("documents", filterList("documents"), "No documents recorded.");
  }

  function renderTasks() {
    var items = filterList("tasks").slice().sort(function (a, b) {
      if ((a.status === "done") !== (b.status === "done")) return a.status === "done" ? 1 : -1;
      var da = a.due || "9999-12-31";
      var db = b.due || "9999-12-31";
      return da < db ? -1 : da > db ? 1 : 0;
    });
    var open = items.filter(function (t) { return t.status !== "done"; }).length;
    return toolbar("tasks").replace(/(\d+) in total/, "$1 in total, " + open + " open") + listBlock("tasks", items, "No tasks. Enjoy it.");
  }

  function renderLog() {
    var items = filterList("log").slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    return toolbar("log") + listBlock("log", items, "Nothing logged yet.");
  }

  function renderData() {
    var counts = Object.keys(SCHEMA).map(function (k) {
      return '<div class="k">' + esc(SCHEMA[k].plural) + '</div><div class="v">' + (state[k] || []).length + "</div>";
    }).join("");

    return '<div class="grid two">' +
      '<div class="card data-block"><h3>The file</h3>' +
      '<p class="small">Everything on this page comes from <code>data.js</code>, sitting next to <code>index.html</code>. ' +
      "It is plain JavaScript with one object in it, so you can edit it in any editor and reload.</p>" +
      '<dl class="entry"><dt>Owner</dt><dd>' + esc((state.profile && state.profile.name) || "") + "</dd>" +
      "<dt>Last updated</dt><dd>" + esc((state.meta && state.meta.updated) || "—") + "</dd>" +
      "<dt>Updated by</dt><dd>" + esc((state.meta && state.meta.updatedBy) || "—") + "</dd></dl></div>" +

      '<div class="card data-block"><h3>How edits travel</h3>' +
      "<ol><li>Change anything here in the page, or edit <code>data.js</code> directly.</li>" +
      "<li>Press <b>Download data.js</b> and replace the old file with the download.</li>" +
      "<li>Commit and push. The live page reads the file you just pushed.</li></ol>" +
      '<div class="btnrow">' +
      '<button class="btn btn-primary" type="button" data-act="save-file">Download data.js</button>' +
      '<button class="btn" type="button" data-act="save-json">Download data.json</button>' +
      '<button class="btn" type="button" data-act="copy">Copy data.js</button>' +
      '<button class="btn" type="button" data-act="import">Import a data file</button>' +
      '<button class="btn btn-danger" type="button" data-act="discard">Discard browser edits</button>' +
      "</div>" +
      '<input id="importInput" type="file" accept=".js,.json,text/javascript,application/json" hidden>' +
      "</div>" +

      '<div class="card data-block"><h3>What is in it</h3><div class="counts">' + counts + "</div></div>" +

      '<div class="card data-block"><h3>Keep it honest</h3>' +
      '<p class="small">A field called <b>confirm</b> is a thing nobody has checked. It shows up on the Now page so it cannot quietly become a fact. ' +
      "When something is confirmed, empty that field.</p></div>" +
      "</div>";
  }

  function render() {
    paintHeader();
    paintSide();
    paintBanner();
    var host = $("#view");
    if (view === "now") host.innerHTML = renderNow();
    else if (view === "applications") host.innerHTML = renderApplications();
    else if (view === "people") host.innerHTML = renderPeople();
    else if (view === "projects") host.innerHTML = renderProjects();
    else if (view === "skills") host.innerHTML = renderSkills();
    else if (view === "documents") host.innerHTML = renderDocuments();
    else if (view === "tasks") host.innerHTML = renderTasks();
    else if (view === "log") host.innerHTML = renderLog();
    else host.innerHTML = renderData();
  }

  /* ------------------------------------------------------------------ *
   *  Editor
   * ------------------------------------------------------------------ */

  function openEditor(key, id) {
    var sc = SCHEMA[key];
    var isNew = !id;
    var item = isNew ? { id: "i" + Date.now().toString(36) } : (state[key] || []).filter(function (x) { return x.id === id; })[0];
    if (!item) return;
    item = clone(item);

    var fields = sc.fields.map(function (f) {
      var v = item[f.k] == null ? "" : item[f.k];
      var input;
      if (f.t === "textarea") {
        input = '<textarea name="' + f.k + '">' + esc(v) + "</textarea>";
      } else if (f.t === "select") {
        var opts = f.o.map(function (o) { return '<option value="' + esc(o) + '"' + (o === v ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("");
        if (f.o.indexOf(v) === -1) opts = '<option value="' + esc(v) + '" selected>' + esc(v || "—") + "</option>" + opts;
        input = '<select name="' + f.k + '">' + opts + "</select>";
      } else if (f.t === "date") {
        input = '<input type="date" name="' + f.k + '" value="' + esc(v) + '">';
      } else {
        input = '<input type="text" name="' + f.k + '" value="' + esc(v) + '">';
      }
      return '<div class="field"><label for="f-' + f.k + '">' + esc(f.l) + "</label>" + input.replace("<textarea ", '<textarea id="f-' + f.k + '" ') + "</div>";
    }).join("");

    var ov = $("#overlay");
    ov.hidden = false;
    ov.innerHTML = '<form class="sheet" id="editForm">' +
      "<h2>" + (isNew ? "Add " : "Edit ") + esc(sc.label.toLowerCase()) + "</h2>" +
      '<p class="hint">Saved into this browser straight away. Download data.js when you want it in the file.</p>' +
      fields +
      '<div class="sheet-foot"><button class="btn" type="button" data-act="close">Cancel</button>' +
      '<button class="btn btn-primary" type="submit">Save</button></div></form>';

    $("#editForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      sc.fields.forEach(function (f) { item[f.k] = String(fd.get(f.k) || "").trim(); });
      if (isNew) state[key].push(item);
      else {
        var i = state[key].findIndex(function (x) { return x.id === item.id; });
        if (i === -1) state[key].push(item); else state[key][i] = item;
      }
      closeOverlay();
      markDirty();
      render();
      toast("Saved.");
    });

    var first = ov.querySelector("input, textarea, select");
    if (first) first.focus();
  }

  function closeOverlay() {
    var ov = $("#overlay");
    ov.hidden = true;
    ov.innerHTML = "";
  }

  function deleteItem(key, id) {
    var sc = SCHEMA[key];
    var item = (state[key] || []).filter(function (x) { return x.id === id; })[0];
    if (!item) return;
    if (!window.confirm("Delete \"" + sc.title(item) + "\"?")) return;
    state[key] = state[key].filter(function (x) { return x.id !== id; });
    markDirty();
    render();
    toast("Deleted.");
  }

  /* ------------------------------------------------------------------ *
   *  Wiring
   * ------------------------------------------------------------------ */

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act],[data-view]");
    if (!t) return;

    if (t.hasAttribute("data-view")) {
      view = t.getAttribute("data-view");
      if (location.hash !== "#" + view) location.hash = view;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    var act = t.getAttribute("data-act");
    if (act === "add") openEditor(t.getAttribute("data-coll"), null);
    else if (act === "edit") openEditor(t.getAttribute("data-coll"), t.getAttribute("data-id"));
    else if (act === "del") deleteItem(t.getAttribute("data-coll"), t.getAttribute("data-id"));
    else if (act === "close") closeOverlay();
    else if (act === "save-file") saveDataFile();
    else if (act === "save-json") saveJson();
    else if (act === "copy") copyDataFile();
    else if (act === "import") { var inp = $("#importInput"); if (inp) inp.click(); }
    else if (act === "discard") discardDraft();
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "importInput" && e.target.files && e.target.files[0]) {
      importFile(e.target.files[0]);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeOverlay();
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      $("#search").focus();
    }
  });

  $("#overlay").addEventListener("click", function (e) {
    if (e.target.id === "overlay") closeOverlay();
  });

  $("#quickSave").addEventListener("click", saveDataFile);

  var searchTimer;
  $("#search").addEventListener("input", function (e) {
    clearTimeout(searchTimer);
    var v = e.target.value.trim().toLowerCase();
    searchTimer = setTimeout(function () { q = v; render(); }, 120);
  });

  window.addEventListener("hashchange", function () {
    var h = location.hash.replace("#", "");
    if (h && h !== view) { view = h; render(); }
  });

  var start = location.hash.replace("#", "");
  if (start && NAV.some(function (n) { return n.id === start; })) view = start;

  render();
  if (notice) setTimeout(function () { toast(notice); }, 600);
})();
