/* D1, D9 and D10 workbook: the agreed headings, each with room to write.
   Saves with the rest of the workbook (students/<id>, field "nb"), so the Display to my classmates
   button and the classmates' read-only view work as they do in the Career Workbook. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("cwb3."+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("cwb3."+k,JSON.stringify(v))}catch(e){}}};
const {PARTS,SUTRAS,TAGS,KP,DIK}=window.WB;
const KEY=/^[a-z]_[a-z0-9_-]{1,40}$/;
const PEN='<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M11 2.6l2.4 2.4-7.9 7.9-3 .6.6-3z"/><path d="M9.6 4l2.4 2.4"/></svg>';

/* every tag by set, for labels */
const TAGL={},TAGK={};for(const set in TAGS){TAGL[set]={};TAGK[set]={};TAGS[set].forEach(([,kind,list])=>list.forEach(([id,l])=>{TAGL[set][id]=l;TAGK[set][id]=kind}))}
const parseTags=v=>String(v||"").split("|").map(s=>s.trim()).filter(Boolean);
const tagLabel=(set,t)=>t.startsWith("c:")?t.slice(2):(TAGL[set]&&TAGL[set][t])||"";
const tagKind=(set,t)=>(!t.startsWith("c:")&&TAGK[set]&&TAGK[set][t])||"o";
const canon=(set,v)=>{const l=v.toLowerCase();for(const id in TAGL[set])if(TAGL[set][id].toLowerCase()===l)return id;return "c:"+v};
const chip=(set,t,x)=>`<span class="tg tg-${tagKind(set,t)}">${esc(tagLabel(set,t))}${x?`<button type="button" class="tx" data-rm="${esc(t)}" aria-label="Remove ${esc(tagLabel(set,t))}">×</button>`:""}</span>`;

/* ================================================= STATE */
let db=null,user=null,ME=null,RO=false,DBON=false,LOADED=false,NOTE="";
let STUDENTS={};const PEOPLE={},PNAME={};
const DIRTY=new Set();let SAVE="";

function clean(d){const o={nb:{},t:0};if(!d||typeof d!=="object")return o;
 if(d.nb&&typeof d.nb==="object")for(const k in d.nb){if(KEY.test(k)&&typeof d.nb[k]==="string")o.nb[k]=d.nb[k].slice(0,12000)}
 if(typeof d.t==="number")o.t=d.t;return o}
const canEdit=()=>DBON&&!RO&&!!ME&&LOADED;
const view=()=>{const h=decodeURIComponent(location.hash.slice(1));return h.startsWith("student/")?"student":h==="class"?"class":"me"};
const viewUid=()=>{const v=view();if(v==="me")return ME;if(v==="student"){const u=decodeURIComponent(location.hash.slice(1)).slice(8);return /^[A-Za-z0-9_-]{1,128}$/.test(u)?u:null}return null};
const editable=()=>view()==="me"&&canEdit();
const nameOf=u=>u===ME?"You":(PNAME[u]||PEOPLE[u]||"A classmate");
const possess=u=>u===ME?"Your":(PNAME[u]||PEOPLE[u]?`${PNAME[u]||PEOPLE[u]}’s`:"A classmate’s");
const data=()=>(STUDENTS[viewUid()]||clean(null)).nb;

/* ================================================= SAVING */
const QUEUE={};
function enqueue(path,fn){const p=(QUEUE[path]||Promise.resolve()).catch(()=>{}).then(fn);QUEUE[path]=p;return p}
let inflight=0;
function paintSave(t,err){SAVE=t;const el=$("#savestate");if(el){el.textContent=t;el.classList.toggle("err",!!err)}}
function writeMine(nb){
 const path="students/"+ME;inflight++;paintSave("Saving…");
 return enqueue(path,async()=>{const ref=db.doc(path);const s=await ref.get();const prev=(s.exists&&s.data()&&s.data().nb)||{};const v={nb:{...prev,...nb},t:Date.now()};if(s.exists)await ref.update(v);else await ref.set(v)})
  .then(()=>{inflight--;const m=STUDENTS[ME]||(STUDENTS[ME]=clean(null));Object.assign(m.nb,nb);if(!inflight)paintSave(DIRTY.size?"Saving…":"Saved")},
   e=>{inflight--;if(e&&e.code==="invalid_argument"){RO=true;paintBanner()}paintSave("Couldn’t save. Your text is still here; keep the page open and try again.",true);throw e});
}
const val=k=>{const el=$(`[data-k="${k}"]`);if(!el)return null;if(el.type==="checkbox")return el.checked?"1":"";if(el.dataset.tags!==undefined)return el.dataset.v||"";return el.value.slice(0,12000)};
let timer=null;
function queue(k,now){DIRTY.add(k);paintSave("Saving…");clearTimeout(timer);timer=setTimeout(flush,now?0:900)}
function flush(){if(!canEdit()||!DIRTY.size)return;const nb={};const keys=[...DIRTY];DIRTY.clear();
 keys.forEach(k=>{const v=val(k);if(v!==null)nb[k]=v});writeMine(nb).catch(()=>keys.forEach(k=>DIRTY.add(k)))}
addEventListener("beforeunload",e=>{if(DIRTY.size||inflight){flush();e.preventDefault();e.returnValue=""}});

/* ================================================= RENDER */
function box(k,ed,ph,rows){return ed?`<textarea class="xn" data-k="${k}" rows="${rows||2}" maxlength="12000" aria-label="${esc(ph)}" placeholder="${esc(ph)}"></textarea>`:`<p class="rov xn-ro" data-k="${k}"></p>`}
function line(l,id,ed){
 const x=typeof l==="string"?l:l.x;const lk="l_"+id,pk="p_"+id;
 return `<li class="xl"${l.a?` id="${l.a}"`:""}><div class="xlr"><label class="cktop">${ed?`<input type="checkbox" class="ckbox" data-k="${lk}" aria-label="Checked in my chart">`:`<span class="ckro" data-k="${lk}" aria-hidden="true"></span>`}<span class="xt">${esc(x)}</span></label>${ed?`<button type="button" class="xpen" data-pen="${pk}" aria-label="Write a note on this line" aria-expanded="false">${PEN}</button>`:""}</div>${ed?`<textarea class="xln" data-k="${pk}" rows="1" maxlength="12000" aria-label="Your note on this line" placeholder="Your note" hidden></textarea>`:`<p class="rov xln-ro" data-k="${pk}"></p>`}</li>`;
}
const go=g=>g?` <a class="xgoto" href="#${g.to}" data-go="${g.to}">${esc(g.t)} ${g.up?"↑":"↓"}</a>`:"";
function tagsHTML(b,ed){
 const k="t_"+b.id;
 return `<div class="tagrow"><div class="tags chips" data-k="${k}" data-tags="${b.tags}" data-v=""></div>${ed?`<button type="button" class="add addtag" aria-expanded="false" aria-controls="pk-${b.id}">+ Tags</button>`:""}</div>
 ${ed?`<div class="cmp picker" id="pk-${b.id}" data-for="${k}" hidden><div class="cmp-l">Pick any combination</div><div class="tags sel"></div>${TAGS[b.tags].map(([g,kind,list])=>`<div class="grp"><span>${esc(g)}</span>${list.map(([id,l,short])=>`<button type="button" class="pk tg tg-${kind}" data-t="${id}" aria-pressed="false" title="${esc(l)}">${esc(short||l)}</button>`).join("")}</div>`).join("")}
  <div class="cmp-b"><input class="ti" type="text" maxlength="40" placeholder="Something else? Type your own tag and press Enter" aria-label="Your own tag"><button type="button" class="tbtn pdone">Done</button></div></div>`:""}`;
}
function blockHTML(b,ed,first){
 const head=b.h?`<h4 class="xh">${esc(b.h)}${b.note?` <span class="xnote">(${esc(b.note)})</span>`:""}${go(b.go)}</h4>${b.sub?`<p class="xsub">${esc(b.sub)}</p>`:""}`:(b.go?`<p class="xsub">${go(b.go)}</p>`:"");
 const lines=b.l.length?`<ol class="xlist">${b.l.map((l,i)=>line(l,b.id+"_"+i,ed)).join("")}</ol>`:"";
 const big=b.big?`<div class="bigs">${b.big.map(([id,h,s])=>`<div class="big" id="b-${id}"><h5 class="xh5">${esc(h)}</h5><p class="xsub">${esc(s)}</p>${box("n_"+id,ed,"Your notes")}</div>`).join("")}</div>`:"";
 return `<div class="xb${b.tags?" ent":""}${b.big?" hasbig":""}" id="b-${b.id}">${head}${b.tags?tagsHTML(b,ed):""}${lines}${big}${box("n_"+b.id,ed,b.big?"Overall notes on this bhava":"Your notes",b.big?2:(b.l.length>3?3:2))}</div>`;
}
function kpHTML(ed){
 return `<details class="xfold kp"><summary><span class="xsum">Open the KP indicators</span></summary><ol class="kplist">${KP.map(([p,h],i)=>{const r="r_kp"+i,n="n_kp"+i;
  return `<li><div class="kph"><span class="kpn">${esc(p)}</span><span class="kph-h">${esc(h)}</span></div>${ed?`<select data-k="${r}" aria-label="${esc(p)}: rating"><option value="">Rate</option><option value="s">Strong</option><option value="u">Supporting</option><option value="l">Lacking</option></select>`:`<span class="kpro" data-k="${r}"></span>`}${ed?`<textarea class="xln kpn-t" data-k="${n}" rows="1" maxlength="12000" aria-label="${esc(p)}: note" placeholder="Note"></textarea>`:`<p class="rov xln-ro" data-k="${n}"></p>`}</li>`}).join("")}</ol></details>`;
}
const dikHTML=()=>`<details class="xfold"><summary><span class="xsum">Dikpala table</span></summary><div class="table"><table><thead><tr><th>Dikpala</th><th>Direction</th><th>Graha</th><th>Odd sign</th><th>Even sign</th><th>Work</th></tr></thead><tbody>${DIK.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`;
const sutraHTML=()=>`<details class="xfold sutras"><summary><span class="xsum">Sutras</span></summary><ul class="sut">${SUTRAS.map(s=>`<li>${s.dv?`<span class="dv" lang="sa">${esc(s.dv)}</span>`:""}<span class="ia">${esc(s.ia)}</span><span class="en">${esc(s.en)} <span class="muted">(${esc(s.src)})</span></span></li>`).join("")}</ul></details>`;
function sectionHTML(s,ed){
 return `<section class="xs" id="s-${s.id}"><h3 class="xst"><span class="sn">${esc(s.n)}.</span> ${esc(s.t)}${s.sub?`<span class="xtag">${esc(s.sub)}</span>`:""}</h3>
  ${s.dik?dikHTML():""}${s.kp?kpHTML(ed):""}${s.b.map((b,i)=>blockHTML(b,ed,i===0)).join("")}</section>`;
}
function partHTML(p,ed){
 const open=store.get("open."+p.id,false);
 return `<details class="part" id="p-${p.id}" data-part="${p.id}"${open?" open":""}><summary><h2><span class="pt">${esc(p.t)}</span> <span class="ps">(${esc(p.s)})</span></h2></summary>
  <div class="pbody">${p.head?`<p class="phead">${esc(p.head)}</p>${sutraHTML()}`:""}${p.secs.map(s=>sectionHTML(s,ed)).join("")}</div></details>`;
}
const jumpOpts=()=>PARTS.map(p=>`<optgroup label="${esc(p.t)}">${p.secs.map(s=>`<option value="s-${s.id}">${esc(p.t+" · "+s.n+". "+s.t)}</option>`).join("")}</optgroup>`).join("");

const M=$("#main");
function renderBook(uid,ed){
 const own=uid===ME;
 M.innerHTML=`<div class="ph"><p class="label">${own?"Career workbook":"Classmate’s workbook"}</p><h1 id="wbtitle">${own?"D1, D9 and D10":esc(possess(uid))+" D1, D9 and D10"}</h1>
  ${own?"":`<p class="lede">Read-only.</p>`}</div>
  <p class="banner" id="banner"></p>
  <div class="pin"><div class="pinrow"><select id="jump" aria-label="Go to a section"><option value="">Go to a section</option>${jumpOpts()}</select><span class="sp"></span><span class="small muted" id="savestate" role="status" aria-live="polite"></span></div></div>
  <div class="parts">${PARTS.map(p=>partHTML(p,ed)).join("")}</div>`;
 fill(true);paintBanner();paintSave(SAVE);bind(ed);
}
function renderClass(){
 M.innerHTML=`<div class="ph"><p class="label">Everyone</p><h1>Classmates</h1><p class="lede">Open a workbook to read it.</p></div><p class="banner" id="banner"></p><div class="slist" id="slist"></div>`;
 paintClass();paintBanner();
}
function paintClass(){
 const el=$("#slist");if(!el)return;
 const filled=d=>Object.entries(d.nb).filter(([k,v])=>/^[ntpr]_/.test(k)&&v.trim()).length;
 const ids=Object.keys(STUDENTS).filter(u=>u===ME||filled(STUDENTS[u])).sort((a,b)=>a===ME?-1:b===ME?1:(STUDENTS[b].t||0)-(STUDENTS[a].t||0));
 if(!ids.length){el.innerHTML=`<p class="empty">${LOADED?"No one has started this workbook yet.":"Loading…"}</p>`;return}
 el.innerHTML=ids.map(u=>`<a href="${u===ME?"#me":"#student/"+encodeURIComponent(u)}"><span class="nm">${esc(nameOf(u))}</span><span class="meta">${STUDENTS[u].t?esc(new Date(STUDENTS[u].t).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})):""}</span></a>`).join("");
}

/* ================================================= FILL */
const fit=t=>{if(t.hidden)return;t.style.height="auto";t.style.height=t.scrollHeight+2+"px"};
function chipsPaint(el,ed){
 const set=el.dataset.tags,ts=parseTags(el.dataset.v);
 el.innerHTML=ts.length?ts.map(t=>chip(set,t,false)).join(""):(ed?"":`<span class="none">No tags</span>`);
 const pk=$(`.picker[data-for="${el.dataset.k}"]`);if(!pk)return;
 $(".sel",pk).innerHTML=ts.length?ts.map(t=>chip(set,t,true)).join(""):`<span class="none">Nothing picked yet</span>`;
 $$(".pk",pk).forEach(b=>{const on=ts.includes(b.dataset.t);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))});
}
function fill(force){
 const d=data(),ed=editable();
 $$("textarea[data-k]").forEach(el=>{const k=el.dataset.k;if(!force&&(DIRTY.has(k)||el===document.activeElement))return;const v=d[k]||"";if(el.value!==v)el.value=v;if(el.classList.contains("xln")&&!el.classList.contains("kpn-t"))el.hidden=!v.trim()&&!(el===document.activeElement);fit(el)});
 $$("select[data-k]").forEach(el=>{if(!force&&(DIRTY.has(el.dataset.k)||el===document.activeElement))return;el.value=d[el.dataset.k]||""});
 $$("input.ckbox[data-k]").forEach(el=>{if(!force&&DIRTY.has(el.dataset.k))return;el.checked=d[el.dataset.k]==="1";el.closest("li")?.classList.toggle("done",el.checked)});
 $$(".ckro[data-k]").forEach(el=>{const on=d[el.dataset.k]==="1";el.textContent=on?"✓":"";el.closest("li")?.classList.toggle("done",on)});
 $$("p.rov[data-k]").forEach(el=>{el.textContent=(d[el.dataset.k]||"").trim()});
 $$(".kpro[data-k]").forEach(el=>{el.textContent={s:"Strong",u:"Supporting",l:"Lacking"}[d[el.dataset.k]]||""});
 $$(".chips[data-k]").forEach(el=>{if(!force&&DIRTY.has(el.dataset.k))return;el.dataset.v=d[el.dataset.k]||"";chipsPaint(el,ed)});
 pens();
}
function pens(){$$("button.xpen[data-pen]").forEach(b=>{const t=$(`textarea[data-k="${b.dataset.pen}"]`);if(!t)return;b.classList.toggle("has",!!t.value.trim());b.setAttribute("aria-expanded",String(!t.hidden))})}

/* ================================================= BIND */
function openTo(id){const el=document.getElementById(id);if(!el)return;let p=el.parentElement;while(p){if(p.tagName==="DETAILS"&&!p.open){p.open=true}p=p.parentElement}
 const pin=$(".pin");const top=el.getBoundingClientRect().top+scrollY-(pin?pin.getBoundingClientRect().bottom:0)-12;window.scrollTo({top:Math.max(0,top)});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)}
function setTags(el,ts){el.dataset.v=ts.join("|").slice(0,2000);chipsPaint(el,true);queue(el.dataset.k,true)}
function bind(ed){
 $$("details.part").forEach(d=>d.addEventListener("toggle",()=>{store.set("open."+d.dataset.part,d.open);if(d.open)$$("textarea",d).forEach(fit)}));
 $$("details.xfold").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)$$("textarea",d).forEach(fit)}));
 $("#jump").onchange=e=>{const v=e.target.value;if(v)openTo(v);e.target.value=""};
 $$("[data-go]").forEach(a=>a.onclick=e=>{e.preventDefault();openTo(a.dataset.go)});
 if(!ed)return;
 $$("textarea[data-k]").forEach(el=>{el.addEventListener("input",()=>{fit(el);queue(el.dataset.k);if(el.classList.contains("xln"))pens()});
  el.addEventListener("blur",()=>{if(DIRTY.size){clearTimeout(timer);flush()}if(el.classList.contains("xln")&&!el.classList.contains("kpn-t")&&!el.value.trim())setTimeout(()=>{if(document.activeElement!==el){el.hidden=true;pens()}},150)})});
 $$("input.ckbox[data-k]").forEach(el=>el.addEventListener("change",()=>{el.closest("li")?.classList.toggle("done",el.checked);queue(el.dataset.k,true)}));
 $$("select[data-k]").forEach(el=>el.addEventListener("change",()=>queue(el.dataset.k,true)));
 $$("button.xpen").forEach(b=>b.onclick=()=>{const t=$(`textarea[data-k="${b.dataset.pen}"]`);if(!t)return;t.hidden=!t.hidden;if(!t.hidden){fit(t);t.focus()}pens()});
 $$(".addtag").forEach(b=>b.onclick=()=>{const pk=document.getElementById(b.getAttribute("aria-controls"));pk.hidden=!pk.hidden;b.setAttribute("aria-expanded",String(!pk.hidden))});
 $$(".picker").forEach(pk=>{const el=$(`.chips[data-k="${pk.dataset.for}"]`),set=el.dataset.tags;
  $$(".pk",pk).forEach(b=>b.onclick=()=>{const ts=parseTags(el.dataset.v);const t=b.dataset.t;setTags(el,ts.includes(t)?ts.filter(x=>x!==t):[...ts,t])});
  $(".sel",pk).addEventListener("click",e=>{const b=e.target.closest("[data-rm]");if(b)setTags(el,parseTags(el.dataset.v).filter(x=>x!==b.dataset.rm))});
  const ti=$(".ti",pk);ti.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==",")return;e.preventDefault();const v=ti.value.replace(/[|,]/g," ").replace(/\s+/g," ").trim().slice(0,40);ti.value="";if(!v)return;const t=canon(set,v);const ts=parseTags(el.dataset.v);if(!ts.includes(t))setTags(el,[...ts,t])});
  $(".pdone",pk).onclick=()=>{pk.hidden=true;const b=$(`.addtag[aria-controls="${pk.id}"]`);if(b){b.setAttribute("aria-expanded","false");b.focus()}}});
}
function paintBanner(){
 const b=$("#banner");if(!b)return;let t="";
 if(!DBON&&LOADED)t=window.__webSave?"Saving isn’t working right now. Reload the page to try again.":"Saving isn’t available in this view.";
 else if(NOTE)t=NOTE;
 else if(view()==="me"&&DBON&&RO)t="You can read this page but not save to it.";
 else if(!LOADED)t="Loading…";
 b.textContent=t;
}

/* ================================================= CONNECT */
async function connect(){
 const tm=setTimeout(()=>{if(!LOADED){NOTE="Your saved workbook can’t be reached yet. Keep the page open; it will appear when it loads.";LOADED=true;route()}},10000);
 try{[db,user]=await Promise.all([claude.use("db"),claude.use("user")])}catch(e){db=null}
 if(!db){clearTimeout(tm);LOADED=true;route();return}
 DBON=true;
 if(user){try{ME=await user.id()}catch(e){ME=null}try{if(await user.can("data.write")===false)RO=true}catch(e){}}
 if(!ME)RO=true;
 let pending=2;const done=s=>{if(!s.metadata.fromCache&&--pending<=0&&!LOADED){LOADED=true;NOTE="";clearTimeout(tm);route()}};
 db.collection("students").onSnapshot(snap=>{const next={};snap.docs.forEach(d=>{if(/^[A-Za-z0-9_-]{1,128}$/.test(d.id))next[d.id]=clean(d.data())});STUDENTS=next;done(snap);refresh()},
  ()=>{clearTimeout(tm);NOTE="The workbook stopped updating. Reopen the page to try again.";LOADED=true;paintBanner()});
 db.collection("people").onSnapshot(snap=>{snap.docs.forEach(d=>{const n=d.data()?.n;if(typeof n==="string"&&n.trim())PEOPLE[d.id]=n.trim().slice(0,60)});done(snap);names()},()=>done({metadata:{fromCache:false}}));
}
let nt=null;
function names(){clearTimeout(nt);nt=setTimeout(async()=>{if(user){try{const ps=await user.profiles([...new Set([...Object.keys(STUDENTS),...Object.keys(PEOPLE)])]);for(const id in ps){const n=ps[id]?.name;if(n)PNAME[id]=n}}catch(e){}}
 if(view()==="class")paintClass();const t=$("#wbtitle");if(t&&view()==="student")t.textContent=possess(viewUid())+" D1, D9 and D10"},300)}
function refresh(){if(!LOADED)return;const v=view();if(v==="class"){paintClass();return}
 if(v==="me"&&editable()&&!$("textarea[data-k]")){route();return}
 if(v==="student"&&$("#wbtitle")?.dataset.uid!==viewUid()){route();return}
 fill(false)}

/* ================================================= ROUTER */
function route(){
 const v=view();
 $$("#nav a[data-v]").forEach(a=>a.setAttribute("aria-current",a.dataset.v===(v==="student"?"class":v)?"page":"false"));
 if(v==="class"){document.title="Classmates — D1, D9 and D10";renderClass();return}
 if(v==="student"){const uid=viewUid();if(uid===ME){location.hash="me";return}
  if(!uid||(LOADED&&!STUDENTS[uid])){M.innerHTML=`<div class="ph"><p class="label">Classmates</p><h1>That workbook isn’t here</h1><p class="lede"><a href="#class">See every workbook</a>.</p></div>`;return}
  document.title=possess(uid)+" D1, D9 and D10";renderBook(uid,false);$("#wbtitle").dataset.uid=uid;return}
 document.title="D1, D9 and D10";renderBook(ME,editable());
}
addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(h&&document.getElementById(h)&&!/^(me|class|student\/)/.test(h))return;route();scrollTo(0,0)});

/* ================================================= MASTHEAD */
$("#nav").innerHTML=`<a href="#me" data-v="me">My workbook</a><a href="#class" data-v="class">Classmates</a><span class="sep" aria-hidden="true"></span><a href="../checklist/index.html">Career Workbook</a><a href="../remedies/index.html" target="_blank" rel="noopener">D10 Remedies ↗</a>`;
const THEMES=["light","dim","dark"],TN={light:"Light",dim:"Dim",dark:"Dark"};
const cur=()=>document.documentElement.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
const showTheme=()=>{$("#theme").textContent=TN[cur()]};
let t0=null;try{t0=JSON.parse(localStorage.getItem("cwb.theme"))}catch(e){}if(t0&&TN[t0])document.documentElement.setAttribute("data-theme",t0);
$("#theme").onclick=()=>{const nx=THEMES[(THEMES.indexOf(cur())+1)%3];document.documentElement.setAttribute("data-theme",nx);try{localStorage.setItem("cwb.theme",JSON.stringify(nx))}catch(e){}showTheme()};showTheme();
(()=>{const ps=$$(".inv-rot p");if(ps.length<2||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=0;setInterval(()=>{if(document.hidden)return;ps[i].classList.remove("on");i=(i+1)%ps.length;ps[i].classList.add("on")},6000)})();
(()=>{const set=()=>{const m=$(".mast");if(m)document.documentElement.style.setProperty("--mast",m.getBoundingClientRect().height+"px")};set();addEventListener("resize",set)})();

route();connect();
}
