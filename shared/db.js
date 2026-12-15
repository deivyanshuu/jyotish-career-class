/* Saving for the GitHub Pages copy of these pages.
   Inside Claude the page uses Claude's own storage and this file does nothing.

   Everyone's own work is kept in this browser (localStorage) and nothing of it is sent
   anywhere, until they press "Display to my classmates" at the top of the page.
   Then, with a Firebase config in config.js, they sign in anonymously (no email), their
   work is copied to the class database and every later change is copied too. Everyone
   can read the class database; each document can be written only by its owner, whose
   id is the document's own id (see firestore.rules). Pressing the button again deletes
   their documents from the class database and keeps the copy in this browser.
   Without a config the pages work in this browser only. */
(function () {
  if (window.claude) return;
  window.__webSave = true;
  const HERE = (document.currentScript && document.currentScript.src) || location.href;
  const SDK = new URL("vendor/", HERE).href; /* Firebase 10.12.2 browser files (Apache-2.0, from the official firebase npm package), kept in this repo */
  const LS = "cnotes.", DK = "cnotes.d:";
  const OWN = ["students", "people", "vsn", "lsn", "nt", "sl"]; /* collections whose documents are named by their owner's id */
  const lsGet = (k, d) => { try { const v = localStorage.getItem(LS + k); return v === null ? d : JSON.parse(v) } catch (e) { return d } };
  const lsSet = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)) } catch (e) { throw { code: "resource_exhausted" } } };
  const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
  const deep = (a, b) => { for (const k in b) { const v = b[k]; if (v && typeof v === "object" && !Array.isArray(v) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) deep(a[k], v); else a[k] = v } return a };
  const load = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s) });
  const parent = p => p.split("/").slice(0, -1).join("/");

  /* ---------- this browser: one localStorage key per document ---------- */
  const lget = p => { try { const v = localStorage.getItem(DK + p); return v === null ? undefined : JSON.parse(v) } catch (e) { return undefined } };
  const lput = (p, v) => { try { if (v === undefined) localStorage.removeItem(DK + p); else localStorage.setItem(DK + p, JSON.stringify(v)) } catch (e) { throw { code: "resource_exhausted" } } };
  const lpaths = () => { const out = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(DK)) out.push(k.slice(DK.length)) } return out };
  (function legacy() { /* the earlier this-browser store kept every document under one key */
    const old = lsGet("docs", null); if (!old || typeof old !== "object") return;
    try { for (const p in old) if (lget(p) === undefined) lput(p, old[p]); localStorage.removeItem(LS + "docs") } catch (e) {}
  })();
  function ownId() { let id = lsGet("uid", null); if (!id) { id = "local-" + Math.random().toString(36).slice(2, 12); lsSet("uid", id) } return id }
  function rename(from, to) { /* move this browser's documents to a new owner id */
    if (!from || from === to) return;
    lpaths().forEach(p => { const s = p.split("/"); if (!s.includes(from)) return; const q = s.map(x => x === from ? to : x).join("/"); if (lget(q) === undefined) lput(q, lget(p)); lput(p, undefined) });
  }

  let ME = ownId(), FS = null, AUTH = null, SHARE = false, READY = false, NOTE = "";
  const mine = p => p.split("/").includes(ME);
  const snapDoc = (id, d) => ({ id, exists: d !== undefined, data: () => clone(d), metadata: { fromCache: false, hasPendingWrites: false } });
  const subs = [];

  function emit(s) {
    const n = s.col.split("/").length + 1;
    const loc = lpaths().filter(p => p.startsWith(s.col + "/") && p.split("/").length === n).map(p => snapDoc(p.split("/").pop(), lget(p)));
    const seen = new Set(loc.map(d => d.id));
    const docs = mine(s.col) ? loc : loc.concat((s.remote || []).filter(d => d.id !== ME && !seen.has(d.id)));
    s.fn({ docs, size: docs.length, empty: !docs.length, docChanges: () => [], metadata: { fromCache: false } });
  }
  let onChange = () => {};
  const changed = p => { const c = parent(p); setTimeout(() => { subs.forEach(s => { if (s.col === c) emit(s) }); onChange() }, 0) };

  /* copies of own documents that the class database hasn't confirmed yet */
  const dirty = () => lsGet("dirty", []);
  const setDirty = (p, on) => { try { const d = new Set(dirty()); on ? d.add(p) : d.delete(p); lsSet("dirty", [...d]) } catch (e) {} };
  function mirror(p) {
    if (!SHARE || !FS) return;
    setDirty(p, true);
    const v = lget(p), r = FS.doc(p);
    (v === undefined ? r.delete() : r.set(v)).then(() => setDirty(p, false), e => console.warn("class database", p, e && e.code));
  }

  const db = {
    doc: p => ({
      get: async () => {
        if (mine(p) || !FS) return snapDoc(p.split("/").pop(), lget(p));
        const s = await FS.doc(p).get(); return { id: s.id, exists: s.exists, data: () => s.data(), metadata: s.metadata };
      },
      set: async d => { if (!mine(p)) throw { code: "invalid_argument" }; lput(p, clone(d)); changed(p); mirror(p) },
      update: async d => { if (!mine(p)) throw { code: "invalid_argument" }; const cur = lget(p); if (!cur) throw { code: "not_found" }; lput(p, deep(cur, clone(d))); changed(p); mirror(p) },
      delete: async () => { if (!mine(p)) throw { code: "invalid_argument" }; lput(p, undefined); changed(p); mirror(p) }
    }),
    collection: c => ({
      onSnapshot: fn => {
        const s = { col: c, fn, remote: null, off: null };
        subs.push(s); setTimeout(() => emit(s), 0);
        if (FS && !mine(c)) s.off = FS.collection(c).onSnapshot(q => { s.remote = q.docs.map(d => ({ id: d.id, exists: true, data: () => d.data(), metadata: d.metadata })); emit(s) }, e => console.warn("class database", c, e && e.code));
        return () => { const i = subs.indexOf(s); if (i >= 0) subs.splice(i, 1); if (s.off) s.off() };
      }
    })
  };
  const user = { id: async () => ME, can: async () => true, profiles: async () => ({}) };

  /* ---------- the class database ---------- */
  const signedIn = () => new Promise(ok => { const off = AUTH.onAuthStateChanged(u => { off(); ok(u) }) });
  const signIn = async () => AUTH.currentUser || (await AUTH.signInAnonymously()).user;
  async function remoteOwn(uid) { /* every class-database path that belongs to uid */
    const ps = OWN.map(c => c + "/" + uid);
    try { const q = await FS.collection("students/" + uid + "/charts").get(); q.docs.forEach(d => ps.push("students/" + uid + "/charts/" + d.id)) } catch (e) {}
    return ps;
  }
  async function pull(uid) { /* a visitor from before this change: bring their shared work into this browser */
    let had = false;
    await Promise.all((await remoteOwn(uid)).map(p => FS.doc(p).get().then(s => { if (s.exists) { had = true; if (lget(p) === undefined) lput(p, s.data()) } }, () => {})));
    return had;
  }
  let setup = null;
  const start = () => setup || (setup = (async () => {
    const cfg = window.FIREBASE_CONFIG;
    if (cfg && cfg.apiKey && cfg.projectId) {
      try {
        if (!window.firebase) {
          await load(SDK + "firebase-app-compat.js");
          await Promise.all([load(SDK + "firebase-auth-compat.js"), load(SDK + "firebase-firestore-compat.js")]);
        }
        const fb = window.firebase; fb.initializeApp(cfg);
        AUTH = fb.auth(); FS = fb.firestore();
        FS.settings({ experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true }); /* works through school and office networks that block streaming */
        const cur = await signedIn();
        let share = lsGet("share", null);
        if (share === null) { /* first visit since sharing became a choice: work that was already shared stays shared */
          share = false;
          if (cur && await pull(cur.uid)) { share = true; rename(ME, cur.uid); ME = cur.uid; lsSet("uid", ME) }
          lsSet("share", share);
        }
        if (share) {
          const u = cur || await signIn();
          if (u.uid !== ME) { rename(ME, u.uid); ME = u.uid; lsSet("uid", ME); lpaths().filter(mine).forEach(p => setDirty(p, true)) }
          SHARE = true; window.__shared = true;
          dirty().forEach(mirror);
        }
      } catch (e) { FS = null; NOTE = "The class database can’t be reached right now. Your work still saves in this browser." }
    }
    READY = true;
    return { db, user };
  })());

  /* ---------- the button ---------- */
  function myName() { const d = lget("people/" + ME); return (d && typeof d.n === "string" && d.n.trim()) || lsGet("name", "") }
  async function turnOn() {
    const u = await signIn();
    if (u.uid !== ME) { rename(ME, u.uid); ME = u.uid; lsSet("uid", ME) }
    const n = myName(); if (n && !lget("people/" + ME)) lput("people/" + ME, { n });
    await Promise.all(lpaths().filter(mine).map(p => FS.doc(p).set(lget(p))));
    lsSet("dirty", []); lsSet("share", true);
  }
  async function turnOff() {
    const ps = new Set([...lpaths().filter(mine), ...await remoteOwn(ME)]);
    await Promise.all([...ps].map(p => FS.doc(p).delete()));
    lsSet("dirty", []); lsSet("share", false);
  }
  /* ---------- Delete entry: every entry of your own, one at a time ---------- */
  const TABN = { d1: "D1", chalit: "Chalit", d9: "D9", d10: "D10", amsha: "Amsha rulers", ashtaka: "Ashtakavarga", kp: "KP", x1: "Graha longitudes", x2: "Chart 2" };
  const COLN = { vsn: "Vishnu name", lsn: "Lalitha name", nt: "Narayana texts, line", sl: "Saundarya Lahari, shloka" };
  function nameOf(col, key) {
    const set = col === "vsn" ? window.VSN : col === "lsn" ? window.LSN : null;
    const x = col === "vsn" && window.VSNX && window.VSNX.find(f => f[0] === key);
    if (x) return " · " + x[1] + " (named by Shankara)";
    const r = set && set.names && set.names[+key - 1];
    return r && r[0] === +key ? " · " + r[2] : "";
  }
  function myEntries() {
    const out = [];
    lpaths().filter(mine).sort().forEach(p => {
      const s = p.split("/"), v = lget(p);
      if (v === undefined) return;
      if (s[0] === "students" && s[2] === "charts") out.push({ label: "Chart: " + (TABN[s[3]] || s[3]), go: () => db.doc(p).delete() });
      else if (s[0] === "students" && s.length === 2) out.push({ label: "Workbook notes, ticks, tags and career options (both workbooks)", go: () => db.doc(p).delete() });
      else if (COLN[s[0]] && v && v.e && typeof v.e === "object")
        Object.keys(v.e).filter(k => v.e[k]).sort((a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b))
          .forEach(k => out.push({ label: COLN[s[0]] + " " + k + nameOf(s[0], k), go: () => db.doc(p).update({ e: { [k]: null } }) }));
    });
    return out;
  }
  const escH = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let delMsg = "";
  function delPanel() {
    let f = document.querySelector(".delbar");
    if (!f) { f = document.createElement("div"); f.className = "namebar delbar"; document.body.appendChild(f) }
    const list = myEntries();
    f.innerHTML = '<div class="db-h"><b>Delete one of your entries</b><span class="db-m" role="status">' + escH(delMsg) + '</span><button type="button" class="nb-x">Close</button></div>'
      + (list.length ? '<ul>' + list.map((x, i) => '<li><span>' + escH(x.label) + '</span><button type="button" class="nb-x" data-i="' + i + '">Delete</button></li>').join("") + '</ul>' : '<p>You have no entries left.</p>');
    f.querySelector(".db-h .nb-x").onclick = () => { delMsg = ""; f.remove() };
    f.querySelectorAll("[data-i]").forEach(b => b.onclick = async () => {
      const x = list[+b.dataset.i];
      if (!confirm("Delete “" + x.label + "”? " + (SHARE ? "It goes from this browser and from the class page." : "It goes from this browser.") + " Classmates’ entries stay.")) return;
      b.disabled = true; b.textContent = "Deleting…";
      try { await x.go(); delMsg = "Deleted: " + x.label; delPanel() }
      catch (e) { b.disabled = false; b.textContent = "Try again" }
    });
  }

  function askName(then) {
    if (document.querySelector(".namebar")) return;
    const f = document.createElement("form");
    f.className = "namebar";
    f.innerHTML = '<label>Your name, so classmates know whose work it is <input name="n" maxlength="60" autocomplete="name" required></label><button type="submit">Display my work</button><button type="button" class="nb-x">Cancel</button>';
    f.onsubmit = e => { e.preventDefault(); const n = f.n.value.trim().slice(0, 60); if (!n) return; try { lsSet("name", n); lput("people/" + ME, { n }) } catch (x) {} f.remove(); then() };
    f.querySelector(".nb-x").onclick = () => f.remove();
    document.body.appendChild(f); f.n.focus();
  }
  function button() {
    const tools = document.querySelector(".mast .tools"); if (!tools || document.getElementById("share")) return;
    const st = document.createElement("style");
    st.textContent = "#share[aria-pressed=true]{border-color:var(--ink-2,#555);color:var(--ink,#222)}#share:disabled{opacity:.6;cursor:default}"
      + ".namebar{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:end;padding:10px 16px;background:var(--paper,#f6f1e6);border-top:1px solid var(--rule-strong,#bba);font-size:.9rem}.namebar label{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;color:var(--ink-2,#444)}.namebar input{font:inherit;border:0;border-bottom:1px solid var(--ink,#222);background:none;padding:2px 0;min-width:12em;color:var(--ink,#222)}.namebar button{font:inherit;padding:4px 14px;border:1px solid var(--ink,#222);background:var(--ink,#222);color:var(--paper,#fff);cursor:pointer}.namebar .nb-x{background:none;color:var(--ink,#222)}"
      + ".delbar{display:block;max-height:55vh;overflow:auto}.delbar .db-h{display:flex;gap:12px;align-items:baseline;margin-bottom:6px}.delbar .db-m{flex:1;color:var(--ink-2,#444)}.delbar ul{list-style:none;margin:0;padding:0}.delbar li{display:flex;gap:12px;justify-content:space-between;align-items:baseline;padding:5px 0;border-top:1px solid var(--rule,#ddd)}.delbar p{margin:4px 0}";
    document.head.appendChild(st);
    const b = document.createElement("button");
    b.type = "button"; b.className = "tbtn"; b.id = "share";
    const paint = () => {
      b.setAttribute("aria-pressed", SHARE ? "true" : "false");
      b.textContent = SHARE ? "Shown to my classmates" : "Display to my classmates";
      b.title = !FS ? NOTE || "Your work saves in this browser." : SHARE ? "Your work is on the class page. Press to take it down; it stays in this browser." : "Your work saves only in this browser. Press to show it to your classmates.";
      b.disabled = !FS;
    };
    const go = async () => {
      b.disabled = true; b.textContent = SHARE ? "Taking it down…" : "Sharing…";
      try { SHARE ? await turnOff() : await turnOn(); location.reload() }
      catch (e) { paint(); b.textContent = "Couldn’t reach the class page. Try again."; setTimeout(paint, 4000) }
    };
    b.onclick = () => { if (!FS) return; if (!SHARE && !myName()) askName(go); else go() };
    tools.insertBefore(b, tools.firstChild);
    paint();
    const del = document.createElement("button");
    del.type = "button"; del.className = "tbtn"; del.id = "delentry"; del.textContent = "Delete entry";
    del.title = "Delete any one of your own entries";
    del.onclick = delPanel;
    tools.insertBefore(del, b.nextSibling);
    const paintDel = () => { del.hidden = !myEntries().length; if (document.querySelector(".delbar")) delPanel() };
    onChange = paintDel; paintDel();
  }
  const show = () => start().then(button);
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", show); else show();

  window.claude = { use: async name => { const s = await start(); return name === "db" ? s.db : name === "user" ? s.user : null } };
})();
