/* Saving for the GitHub Pages copy of these pages.
   Inside Claude the page uses Claude's own storage and this file does nothing.
   With a Firebase config in config.js: every visitor signs in anonymously (no email),
   everyone can read every entry, and each document can be written only by its owner,
   whose id is the document's own id (see firestore.rules).
   Without a config: entries save in this browser only. */
(function () {
  if (window.claude) return;
  window.__webSave = true;
  const HERE = (document.currentScript && document.currentScript.src) || location.href;
  const SDK = new URL("vendor/", HERE).href; /* Firebase 10.12.2 browser files (Apache-2.0, from the official firebase npm package), kept in this repo */
  const LS = "cnotes.";
  const lsGet = (k, d) => { try { const v = localStorage.getItem(LS + k); return v === null ? d : JSON.parse(v) } catch (e) { return d } };
  const lsSet = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)) } catch (e) { throw { code: "resource_exhausted" } } };
  const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
  const deep = (a, b) => { for (const k in b) { const v = b[k]; if (v && typeof v === "object" && !Array.isArray(v) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) deep(a[k], v); else a[k] = v } return a };
  const load = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s) });

  /* ---------- this browser only ---------- */
  function localDb() {
    const subs = [];
    const all = () => lsGet("docs", {});
    const snapDoc = (id, d) => ({ id, exists: d !== undefined, data: () => clone(d), metadata: { fromCache: false, hasPendingWrites: false } });
    const fire = () => { const D = all(); subs.forEach(([col, fn]) => { const n = col.split("/").length + 1; const docs = Object.keys(D).filter(p => p.startsWith(col + "/") && p.split("/").length === n).map(p => snapDoc(p.split("/").pop(), D[p])); fn({ docs, size: docs.length, empty: !docs.length, docChanges: () => [], metadata: { fromCache: false } }) }) };
    const put = (p, v) => { const D = all(); if (v === undefined) delete D[p]; else D[p] = v; lsSet("docs", D); setTimeout(fire, 0) };
    return {
      doc: p => ({
        get: async () => snapDoc(p.split("/").pop(), all()[p]),
        set: async d => put(p, clone(d)),
        update: async d => { const cur = all()[p]; if (!cur) throw { code: "not_found" }; put(p, deep(cur, clone(d))) },
        delete: async () => put(p, undefined)
      }),
      collection: c => ({ onSnapshot: fn => { subs.push([c, fn]); setTimeout(fire, 0); return () => { const i = subs.findIndex(s => s[1] === fn); if (i >= 0) subs.splice(i, 1) } } })
    };
  }
  function localUser() {
    let id = lsGet("uid", null);
    if (!id) { id = "local-" + Math.random().toString(36).slice(2, 12); lsSet("uid", id) }
    return { id: async () => id, can: async () => true, profiles: async () => ({}) };
  }

  /* ---------- shared, through Firebase ---------- */
  let shared = null;
  function firebaseSetup(cfg) {
    if (shared) return shared;
    shared = (async () => {
      if (!window.firebase) {
        await load(SDK + "firebase-app-compat.js");
        await Promise.all([load(SDK + "firebase-auth-compat.js"), load(SDK + "firebase-firestore-compat.js")]);
      }
      const fb = window.firebase; fb.initializeApp(cfg);
      const auth = fb.auth(), fs = fb.firestore();
      fs.settings({ experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true }); /* works through school and office networks that block streaming */
      const u = auth.currentUser || await new Promise((ok, no) => { const off = auth.onAuthStateChanged(x => { if (x) { off(); ok(x) } }); auth.signInAnonymously().catch(e => { off(); no(e) }) });
      const err = e => { throw (e && e.code === "permission-denied") ? { code: "invalid_argument" } : e };
      const snapDoc = s => ({ id: s.id, exists: s.exists, data: () => s.data(), metadata: s.metadata });
      const db = {
        doc: p => { const r = fs.doc(p); return {
          get: () => r.get().then(snapDoc, err),
          set: d => r.set(d).catch(err),
          update: d => r.set(d, { merge: true }).catch(err),
          delete: () => r.delete().catch(err)
        } },
        collection: c => ({ onSnapshot: (fn, onErr) => fs.collection(c).onSnapshot(q => fn({ docs: q.docs.map(snapDoc), size: q.size, empty: q.empty, docChanges: () => [], metadata: q.metadata }), onErr) })
      };
      const user = { id: async () => u.uid, can: async () => true, profiles: async () => ({}) };
      nameBar(db, u.uid);
      return { db, user };
    })();
    return shared;
  }

  /* The class sees names, so ask for one once; it is kept in this browser. */
  function nameBar(db, uid) {
    const show = async () => {
      let have = lsGet("name", "");
      if (!have) { try { const s = await db.doc("people/" + uid).get(); have = s.exists && s.data().n || "" } catch (e) {} }
      if (have) { lsSet("name", have); return }
      const f = document.createElement("form");
      f.className = "namebar";
      f.innerHTML = '<label>Your name for the class <input name="n" maxlength="60" autocomplete="name" required></label><button type="submit">Save</button>';
      f.onsubmit = async e => { e.preventDefault(); const n = f.n.value.trim().slice(0, 60); if (!n) return; try { await db.doc("people/" + uid).set({ n }); lsSet("name", n); f.remove() } catch (x) { f.n.setCustomValidity("Couldn’t save. Try again."); f.reportValidity(); f.n.setCustomValidity("") } };
      const st = document.createElement("style");
      st.textContent = ".namebar{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:end;padding:10px 16px;background:var(--paper,#f6f1e6);border-top:1px solid var(--rule-strong,#bba);font-size:.9rem}.namebar label{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;color:var(--ink-2,#444)}.namebar input{font:inherit;border:0;border-bottom:1px solid var(--ink,#222);background:none;padding:2px 0;min-width:12em;color:var(--ink,#222)}.namebar button{font:inherit;padding:4px 14px;border:1px solid var(--ink,#222);background:var(--ink,#222);color:var(--paper,#fff);cursor:pointer}";
      document.head.appendChild(st); document.body.appendChild(f);
    };
    if (document.body) show(); else addEventListener("DOMContentLoaded", show);
  }

  const cfg = window.FIREBASE_CONFIG;
  let local = null;
  const getLocal = () => local || (local = { db: localDb(), user: localUser() });
  window.claude = {
    use: async name => {
      const s = cfg && cfg.apiKey && cfg.projectId ? await firebaseSetup(cfg) : getLocal();
      return name === "db" ? s.db : name === "user" ? s.user : null;
    }
  };
})();
