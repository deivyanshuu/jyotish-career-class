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

/* every tag, for labels: [id, label, short label, colour] */
const TAGL={},TAGK={},TAGC={},TAGS2={};for(const set in TAGS)TAGS[set].forEach(([,kind,list])=>list.forEach(([id,l,sh,c])=>{TAGL[id]=l;TAGK[id]=kind;if(c)TAGC[id]=c;if(sh)TAGS2[id]=sh}));
const parseTags=v=>String(v||"").split("|").map(s=>s.trim()).filter(t=>t.startsWith("c:")?t.length>2:!!TAGL[t]);
const tagLabel=t=>t.startsWith("c:")?t.slice(2):TAGL[t]||"";
const tagKind=t=>(!t.startsWith("c:")&&TAGK[t])||"o";
const tagStyle=t=>TAGC[t]?` style="--c:${TAGC[t]}"`:"";
const canon=v=>{const l=v.toLowerCase();for(const id in TAGL)if(TAGL[id].toLowerCase()===l)return id;return "c:"+v};
const chip=(t,x)=>`<span class="tg tg-${tagKind(t)}"${tagStyle(t)}>${esc(tagLabel(t))}${x?`<button type="button" class="tx" data-rm="${esc(t)}" aria-label="Remove ${esc(tagLabel(t))}">×</button>`:""}</span>`;

/* ================================================= STATE */
let db=null,user=null,ME=null,RO=false,DBON=false,LOADED=false,NOTE="";
let STUDENTS={};const PEOPLE={},PNAME={};
const DIRTY=new Set();let SAVE="";
const CID=/^[a-z0-9]{1,12}$/;
const newCid=()=>Math.random().toString(36).slice(2,9)||"x"+Date.now().toString(36).slice(-6);
let CAREERS=[{i:newCid(),n:""}],CDIRTY=false;

function clean(d){const o={nb:{},careers:[],md:null,t:0};if(!d||typeof d!=="object")return o;
 if(Array.isArray(d.careers)){const seen=new Set();d.careers.slice(0,24).forEach((x,j)=>{let c=null;
   if(typeof x==="string")c={i:"l"+j,n:x};else if(x&&typeof x==="object"&&typeof x.n==="string"&&typeof x.i==="string"&&CID.test(x.i))c={i:x.i,n:x.n};
   if(c&&c.n.trim()&&!seen.has(c.i)&&o.careers.length<20){seen.add(c.i);o.careers.push({i:c.i,n:c.n.slice(0,120)})}})}
 if(d.md&&typeof d.md==="object"&&DY[d.md.g])o.md={g:d.md.g,d:typeof d.md.d==="string"?d.md.d.slice(0,10):"",w:d.md.w==="end"?"end":"start"};
 if(d.nb&&typeof d.nb==="object")for(const k in d.nb){if(KEY.test(k)&&typeof d.nb[k]==="string")o.nb[k]=d.nb[k].slice(0,12000)}
 if(typeof d.t==="number")o.t=d.t;return o}
const canEdit=()=>DBON&&!RO&&!!ME&&LOADED;
const view=()=>{const h=decodeURIComponent(location.hash.slice(1));return h.startsWith("student/")?"student":h==="class"?"class":"me"};
const viewUid=()=>{const v=view();if(v==="me")return ME;if(v==="student"){const u=decodeURIComponent(location.hash.slice(1)).slice(8);return /^[A-Za-z0-9_-]{1,128}$/.test(u)?u:null}return null};
const editable=()=>view()==="me"&&canEdit();
const myEntry=u=>(window.__entryName&&window.__entryName(u))||"";
const nameOf=u=>u===ME?"You":(PNAME[u]||PEOPLE[u]||myEntry(u)||"A classmate");
const possess=u=>u===ME?"Your":(PNAME[u]||PEOPLE[u]||myEntry(u)?`${PNAME[u]||PEOPLE[u]||myEntry(u)}’s`:"A classmate’s");
const data=()=>(STUDENTS[viewUid()]||clean(null)).nb;

/* ================================================= SAVING */
const QUEUE={};
function enqueue(path,fn){const p=(QUEUE[path]||Promise.resolve()).catch(()=>{}).then(fn);QUEUE[path]=p;return p}
let inflight=0;
function paintSave(t,err){SAVE=t;const el=$("#savestate");if(el){el.textContent=t;el.classList.toggle("err",!!err)}}
function writeMine(nb){return writeDoc(nb?{nb}:{})}
function writeDoc(patch){
 const path="students/"+ME;inflight++;paintSave("Saving…");
 return enqueue(path,async()=>{const ref=db.doc(path);const s=await ref.get();const v={...patch,t:Date.now()};if(patch.nb){const prev=(s.exists&&s.data()&&s.data().nb)||{};v.nb={...prev,...patch.nb}}if(s.exists)await ref.update(v);else await ref.set(v)})
  .then(()=>{inflight--;const m=STUDENTS[ME]||(STUDENTS[ME]=clean(null));if(patch.nb)Object.assign(m.nb,patch.nb);if(patch.md)m.md={...patch.md};if(patch.careers)m.careers=patch.careers.map(c=>({...c}));if(!inflight)paintSave(DIRTY.size||MDDIRTY||CDIRTY?"Saving…":"Saved")},
   e=>{inflight--;if(e&&e.code==="invalid_argument"){RO=true;paintBanner()}paintSave("Couldn’t save. Your text is still here; keep the page open and try again.",true);throw e});
}
const val=k=>{const el=$(`[data-k="${k}"]`);if(!el)return null;if(el.classList.contains("chips"))return el.dataset.v||"";return el.value.slice(0,12000)};
let carTimer=null;
function queueCareers(){CDIRTY=true;paintSave("Saving…");clearTimeout(carTimer);carTimer=setTimeout(()=>{if(!canEdit())return;CDIRTY=false;writeDoc({careers:CAREERS.filter(c=>c.n.trim()).map(c=>({i:c.i,n:c.n.trim().slice(0,120)})).slice(0,20)}).catch(()=>{CDIRTY=true})},900)}
let timer=null;
function queue(k,now){DIRTY.add(k);paintSave("Saving…");clearTimeout(timer);timer=setTimeout(flush,now?0:900)}
function flush(){if(!canEdit()||!DIRTY.size)return;const nb={};const keys=[...DIRTY];DIRTY.clear();
 keys.forEach(k=>{const v=val(k);if(v!==null)nb[k]=v});writeMine(nb).catch(()=>keys.forEach(k=>DIRTY.add(k)))}
addEventListener("beforeunload",e=>{if(DIRTY.size||MDDIRTY||CDIRTY||inflight){flush();e.preventDefault();e.returnValue=""}});

/* ================================================= CHARTS AND DASHA
   The left side of the Career Workbook, unchanged: the same screenshots (students/<id>/charts/<tab>)
   and the same first Mahadasha (students/<id>.md), so both pages show one set. */
const G={
 surya:{n:"Surya",en:"Sun",hue:"#d9541e",gl:"☉"},chandra:{n:"Chandra",en:"Moon",hue:"#6f93c4",gl:"☽"},mangala:{n:"Mangala",en:"Mars",hue:"#c0392b",gl:"♂"},
 budha:{n:"Budha",en:"Mercury",hue:"#2e9e6a",gl:"☿"},guru:{n:"Guru",en:"Jupiter",hue:"#c8960e",gl:"♃"},shukra:{n:"Shukra",en:"Venus",hue:"#c4609c",gl:"♀"},
 shani:{n:"Shani",en:"Saturn",hue:"#4a5a8a",gl:"♄"},rahu:{n:"Rahu",en:"Rahu",hue:"#5b4b8a",gl:"☊"},ketu:{n:"Ketu",en:"Ketu",hue:"#8a6d3b",gl:"☋"}};
const gname=id=>{const g=G[id];return g?(g.en===g.n?g.n:`${g.n} (${g.en})`):""};
const gmark=id=>{const g=G[id];return g?`<span class="gname" style="--h:${g.hue}"><span class="gl" aria-hidden="true">${g.gl}</span>${esc(g.en)}</span>`:""};
const DY={ketu:7,shukra:20,surya:6,chandra:10,mangala:7,rahu:18,guru:16,shani:19,budha:17};
const DO=["ketu","shukra","surya","chandra","mangala","rahu","guru","shani","budha"];
const YMS=365.25*864e5;
const fmt=t=>new Date(t).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
function dasha(md){
 if(!md||!DY[md.g])return null;const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(md.d||"");if(!m||+m[1]<1800||+m[1]>2200)return null;
 let t=Date.UTC(+m[1],+m[2]-1,+m[3]);if(md.w==="end")t-=DY[md.g]*YMS;
 const i0=DO.indexOf(md.g),out=[];
 for(let j=0;j<9;j++){const g=DO[(i0+j)%9],len=DY[g]*YMS,ads=[];let a=t;
  for(let k=0;k<9;k++){const ad=DO[(DO.indexOf(g)+k)%9],al=DY[g]*DY[ad]/120*YMS;ads.push({g:ad,s:a,e:a+al});a+=al}
  out.push({g,s:t,e:t+len,ads});t+=len}
 return out;
}
const TABS=[["d1","D1"],["chalit","Chalit"],["d9","D9"],["d10","D10"],["amsha","Amsha rulers"],["ashtaka","Ashtakavarga"],["kp","KP"],["x1","Graha longitudes"]];
const TABK=TABS.map(t=>t[0]);
const IMGOK=s=>typeof s==="string"&&s.length<300000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
const LIMIT=230000;
const CHARTS={},CHSUB={},LOCALIMG={};
let TAB=(()=>{try{const v=JSON.parse(localStorage.getItem("cwb.tab"));return TABK.includes(v)?v:"d1"}catch(e){return "d1"}})();
let ZOOM=0,MD={g:"",d:"",w:"start"},MDDIRTY=false;

function loadImage(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file);const im=new Image();im.onload=()=>res(im);im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error("not an image"))};im.src=url})}
async function compress(file){
 const im=await loadImage(file);let w=im.naturalWidth,h=im.naturalHeight;const s0=Math.min(1,1600/Math.max(w,h));w=Math.round(w*s0);h=Math.round(h*s0);
 const c=document.createElement("canvas");const cx=c.getContext("2d");
 for(let round=0;round<8;round++){
  c.width=w;c.height=h;cx.fillStyle="#fff";cx.fillRect(0,0,w,h);cx.drawImage(im,0,0,w,h);
  for(const q of [0.85,0.75,0.65,0.55]){const u=c.toDataURL("image/jpeg",q);if(u.length<=LIMIT){URL.revokeObjectURL(im.src);return u}}
  w=Math.round(w*0.8);h=Math.round(h*0.8);
 }
 URL.revokeObjectURL(im.src);throw new Error("too large");
}
function trackP(p){inflight++;paintSave("Saving…");return p.then(()=>{inflight--;if(!inflight)paintSave(DIRTY.size||MDDIRTY?"Saving…":"Saved")},e=>{inflight--;paintSave("Couldn’t save. Try again.",true);throw e})}
async function upload(file,tab){
 if(!canEdit())return;
 if(!file||!/^image\//.test(file.type)){vmsg("That file isn’t a picture. Use a screenshot (PNG or JPEG).",true);return}
 vmsg("Preparing the picture…");
 let url;try{url=await compress(file)}catch(e){vmsg("That picture couldn’t be read. Try another screenshot.",true);return}
 if(!IMGOK(url)){vmsg("That picture couldn’t be read. Try another screenshot.",true);return}
 LOCALIMG[tab]=url;if(TAB===tab)paintStage();paintTabs();vmsg("Saving the picture…");
 try{
  await trackP(enqueue(`students/${ME}/charts/${tab}`,()=>db.doc(`students/${ME}/charts/${tab}`).set({img:url,t:Date.now()})));
  delete LOCALIMG[tab];(CHARTS[ME]||(CHARTS[ME]={}))[tab]={img:url,t:Date.now()};
  writeDoc({}).catch(()=>{});
  vmsg("Saved.");
 }catch(e){delete LOCALIMG[tab];paintStage();paintTabs();vmsg("The picture couldn’t be saved. Try again.",true)}
}
async function removeChart(tab){
 if(!canEdit())return;
 try{await trackP(enqueue(`students/${ME}/charts/${tab}`,()=>db.doc(`students/${ME}/charts/${tab}`).delete()));if(CHARTS[ME])delete CHARTS[ME][tab];paintStage();paintTabs();vmsg("Removed.")}
 catch(e){vmsg("It couldn’t be removed. Try again.",true)}
}
function watchCharts(uid){
 if(!uid||CHSUB[uid]||!db)return;
 CHSUB[uid]=db.collection(`students/${uid}/charts`).onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{const x=d.data();if(TABK.includes(d.id)&&x&&IMGOK(x.img))o[d.id]={img:x.img,t:x.t||0}});CHARTS[uid]=o;if(viewUid()===uid){paintTabs();paintStage()}},()=>{});
}
function unwatchCharts(uid){if(!uid||uid===ME||!CHSUB[uid])return;try{CHSUB[uid]()}catch(e){}delete CHSUB[uid];delete CHARTS[uid]}
function viewer(){
 return `<section class="viewer" aria-label="Chart screenshots">
  <div class="vhead"><p class="label">Charts</p><span class="small muted" id="vcount"></span></div>
  <div class="ctabs" role="tablist" id="ctabs"></div>
  <div class="stage" id="stage" tabindex="0"></div>
  <div class="vbar" id="vbar"></div>
 </section>`;
}
function paintTabs(){
 const el=$("#ctabs");if(!el)return;const uid=viewUid();const ch=CHARTS[uid]||{};
 el.innerHTML=TABS.map(([k,l])=>{const has=!!(ch[k]||(uid===ME&&LOCALIMG[k]));return `<button type="button" role="tab" id="tab-${k}" aria-selected="${k===TAB}" class="${has?"has":""}" data-tab="${k}"><span class="dot" aria-hidden="true"></span>${esc(l)}<span class="sr-only">${has?", has a screenshot":", empty"}</span></button>`}).join("");
 $$("#ctabs button").forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
 const n=Object.keys(ch).length;const c=$("#vcount");if(c)c.textContent=n?`${n} of ${TABS.length} added`:"";
}
function setTab(k){if(!TABK.includes(k))return;TAB=k;ZOOM=0;try{localStorage.setItem("cwb.tab",JSON.stringify(k))}catch(e){}paintTabs();paintStage()}
function stepTab(d){setTab(TABK[(TABK.indexOf(TAB)+d+TABK.length)%TABK.length])}
function paintStage(){
 const st=$("#stage");if(!st)return;const uid=viewUid();const own=uid===ME;const label=TABS.find(t=>t[0]===TAB)[1];
 const src=(own&&LOCALIMG[TAB])||CHARTS[uid]?.[TAB]?.img||"";
 st.classList.toggle("zoom",!!ZOOM);st.setAttribute("aria-label",`${label} screenshot`);
 if(src&&IMGOK(src)){st.innerHTML=`<img alt="${esc(possess(uid))} ${esc(label)} chart">`;const im=$("img",st);im.src=src;
  if(ZOOM)im.onload=()=>{im.style.width=Math.round(im.naturalWidth*ZOOM)+"px"};if(ZOOM&&im.complete&&im.naturalWidth)im.style.width=Math.round(im.naturalWidth*ZOOM)+"px";
  im.onclick=()=>{ZOOM=ZOOM?0:1;paintStage()}}
 else st.innerHTML=`<div class="empty-chart"><h3>${esc(label)}</h3>${own&&editable()?`<p>Paste a screenshot of your ${esc(label)} (Ctrl+V), drop it here, or choose a file.</p>`:`<p>${own?"No screenshot yet.":"They haven’t added this one."}</p>`}</div>`;
 const vb=$("#vbar");if(!vb)return;const ed=own&&editable();
 vb.innerHTML=`<button class="tbtn" type="button" id="prev" aria-label="Previous chart">‹ Prev</button><button class="tbtn" type="button" id="next" aria-label="Next chart">Next ›</button>
  ${src?`<button class="tbtn" type="button" id="zfit" aria-pressed="${!ZOOM}">Fit</button><button class="tbtn" type="button" id="z100" aria-pressed="${ZOOM===1}">100%</button><button class="tbtn" type="button" id="z150" aria-pressed="${ZOOM===1.5}">150%</button>`:""}
  <span class="sp"></span><span class="msg" id="vmsg" role="status"></span>
  ${ed?`<label class="tbtn filebtn">${src?"Replace":"Choose a file"}<input type="file" accept="image/png,image/jpeg,image/webp" id="file"></label>${src&&!LOCALIMG[TAB]?`<button class="tbtn" type="button" id="rm">Remove</button>`:""}`:""}`;
 $("#prev").onclick=()=>stepTab(-1);$("#next").onclick=()=>stepTab(1);
 if(src){$("#zfit").onclick=()=>{ZOOM=0;paintStage()};$("#z100").onclick=()=>{ZOOM=1;paintStage()};$("#z150").onclick=()=>{ZOOM=1.5;paintStage()}}
 const fi=$("#file");if(fi)fi.onchange=()=>{const f=fi.files&&fi.files[0];if(f)upload(f,TAB);fi.value=""};
 const rm=$("#rm");if(rm)rm.onclick=()=>{if(rm.dataset.sure){removeChart(TAB);return}rm.dataset.sure="1";rm.textContent="Click again to remove";setTimeout(()=>{if(rm.isConnected){delete rm.dataset.sure;rm.textContent="Remove"}},4000)};
 if(ed){st.ondragover=e=>{e.preventDefault();st.classList.add("drag")};st.ondragleave=()=>st.classList.remove("drag");st.ondrop=e=>{e.preventDefault();st.classList.remove("drag");const f=e.dataTransfer?.files?.[0];if(f)upload(f,TAB)}}
 else{st.ondragover=st.ondrop=st.ondragleave=null}
}
function vmsg(t,err){const m=$("#vmsg");if(m){m.textContent=t;m.classList.toggle("err",!!err)}}
function dashaHTML(own){
 return `<section class="dpanel" id="n-dasha" aria-label="Vimshottari dasha"><p class="label">Timing</p><h2>Vimshottari dasha</h2>
   <p>Enter the first Mahadasha of the chart and the date your software gives for it. The rest is worked out here.</p>
   ${own?`<div class="mdform"><label><span class="label">First Mahadasha</span><select id="mdg"><option value="">Choose a graha</option>${DO.map(g=>`<option value="${g}">${esc(gname(g))}</option>`).join("")}</select></label>
   <label><span class="label">Date</span><input type="date" id="mdd"></label>
   <label><span class="label">That date is when it</span><select id="mdw"><option value="start">starts</option><option value="end">ends</option></select></label></div>`:`<p class="rov" id="mdro"></p>`}
   <p class="running" id="running"></p><div class="dasha" id="dasha"></div></section>`;
}
let mdTimer=null;
function queueMD(){MDDIRTY=true;clearTimeout(mdTimer);if(!canEdit())return;paintSave("Saving…");mdTimer=setTimeout(()=>{MDDIRTY=false;writeDoc({md:{g:MD.g,d:MD.d,w:MD.w}}).catch(()=>{MDDIRTY=true})},700)}
function bindDasha(){
 const g=$("#mdg"),d=$("#mdd"),w=$("#mdw");if(!g)return;
 const sync=()=>{MD={g:g.value,d:d.value,w:w.value};paintDasha();queueMD()};
 [g,d,w].forEach(x=>x.addEventListener("change",sync));d.addEventListener("input",()=>{if(/^\d{4}-\d{2}-\d{2}$/.test(d.value))sync()});
}
function adoptMine(){const m=STUDENTS[ME]||clean(null);
 if(!CDIRTY&&!(document.activeElement&&document.activeElement.closest(".careers")))CAREERS=m.careers.length?m.careers.map(c=>({...c})):[{i:newCid(),n:""}];
 adoptMD()}
function adoptMD(){const m=STUDENTS[ME];if(!m||!m.md||MDDIRTY||(document.activeElement&&document.activeElement.closest(".mdform")))return;MD={...m.md}}
function paintDasha(){
 const uid=viewUid();const own=uid===ME&&view()==="me";
 const md=own?MD:(STUDENTS[uid]?.md||null);
 if(own){const g=$("#mdg"),d=$("#mdd"),w=$("#mdw");if(g&&document.activeElement!==g)g.value=MD.g||"";if(d&&document.activeElement!==d)d.value=MD.d||"";if(w&&document.activeElement!==w)w.value=MD.w||"start";[g,d,w].forEach(x=>{if(x)x.disabled=!editable()})}
 const ro=$("#mdro");if(ro)ro.textContent=md&&md.g?`First Mahadasha ${gname(md.g)}, which ${md.w==="end"?"ends":"starts"} on ${md.d?fmt(Date.parse(md.d)):"a date not given"}.`:"Not filled in";
 const box=$("#dasha"),run=$("#running");if(!box)return;
 const D=dasha(md);if(!D){box.innerHTML="";run.innerHTML=own?`<span class="muted">The full sequence appears here once both are filled in.</span>`:"";return}
 const now=Date.now();let cur=null,curA=null;
 box.innerHTML=D.map(m=>{const isNow=now>=m.s&&now<m.e;if(isNow){cur=m;curA=m.ads.find(a=>now>=a.s&&now<a.e)}
  return `<details class="${isNow?"now":""}"${isNow?" open":""}><summary><span>${gmark(m.g)} <span class="gname-full">Mahadasha</span></span><span class="dt">${esc(fmt(m.s))} – ${esc(fmt(m.e))}</span><span class="dt">${DY[m.g]} yrs</span></summary>
   <ol>${m.ads.map(a=>`<li class="${now>=a.s&&now<a.e?"now":""}"><span>${esc(G[m.g].en)} – ${esc(G[a.g].en)}</span><span class="dt">${esc(fmt(a.s))} – ${esc(fmt(a.e))}</span></li>`).join("")}</ol></details>`}).join("");
 run.innerHTML=cur?`Running now: <b>${esc(G[cur.g].en)}</b> Mahadasha, <b>${esc(G[curA.g].en)}</b> Antardasha, until ${esc(fmt(curA.e))}.`:(now<D[0].s?"These periods begin after today.":"These nine periods end before today.");
}
document.addEventListener("keydown",e=>{
 if(view()==="class"||e.altKey||e.ctrlKey||e.metaKey)return;if(e.target.closest&&e.target.closest("input,textarea,select,[contenteditable],button,summary"))return;
 if(e.key==="ArrowRight"){stepTab(1);e.preventDefault()}else if(e.key==="ArrowLeft"){stepTab(-1);e.preventDefault()}
});
document.addEventListener("paste",e=>{
 if(view()!=="me"||!editable())return;if(e.target.closest&&e.target.closest("textarea,input"))return;
 const it=[...(e.clipboardData?.items||[])].find(i=>i.kind==="file"&&/^image\//.test(i.type));if(!it)return;e.preventDefault();upload(it.getAsFile(),TAB);
});

/* ================================================= RENDER */
function box(k,ed,ph,rows){return ed?`<textarea class="xn" data-k="${k}" rows="${rows||1}" maxlength="12000" aria-label="${esc(ph)}" placeholder="${esc(ph)}"></textarea>`:`<p class="rov xn-ro" data-k="${k}"></p>`}
function line(l,id,ed){
 const x=typeof l==="string"?l:l.x;const pk="p_"+id;
 return `<li class="xl"${l.a?` id="${l.a}"`:""}><div class="xlr"><span class="xt">${esc(x)}</span>${ed?`<button type="button" class="xpen" data-pen="${pk}" aria-label="Write a note on this line" aria-expanded="false">${PEN}</button>`:""}</div>${ed?`<textarea class="xln" data-k="${pk}" rows="1" maxlength="12000" aria-label="Your note on this line" placeholder="Your note on this line" hidden></textarea>`:`<p class="rov xln-ro" data-k="${pk}"></p>`}</li>`;
}
const go=g=>g?` <a class="xgoto" href="#${g.to}" data-go="${g.to}">${esc(g.t)} ${g.up?"↑":"↓"}</a>`:"";
function pickerHTML(b){
 const k="t_"+b.id;
 return `<div class="cmp picker" data-for="${k}"><div class="cmp-l">Tags · pick any combination</div>${b.tags.map(set=>TAGS[set].map(([g,kind,list])=>`<div class="grp"><span>${esc(g)}</span>${list.map(([id,l,sh])=>`<button type="button" class="pk tg tg-${kind}" data-t="${id}"${tagStyle(id)} aria-pressed="false"${sh?` title="${esc(l)}"`:""}>${esc(sh||l)}</button>`).join("")}</div>`).join("")).join("")}
  <input class="ti" type="text" maxlength="40" placeholder="Something else? Type your own tag and press Enter" aria-label="Your own tag"></div>`;
}
function amshaHTML(b,ed){const k="a_"+b.id;
 return ed?`<label class="amsha"><span>Amsha ruler</span><input type="text" data-k="${k}" maxlength="60" aria-label="${esc(b.h)}: Amsha ruler"></label>`:`<p class="amsha"><span>Amsha ruler</span> <span class="amro" data-k="${k}"></span></p>`}
function blockHTML(b,ed,first){
 const head=b.h?`<h4 class="xh">${esc(b.h)}${b.note?` <span class="xnote">(${esc(b.note)})</span>`:""}${go(b.go)}${b.tags?` <span class="tags chips" data-k="t_${b.id}" data-v=""></span>`:""}</h4>${b.sub?`<p class="xsub">${esc(b.sub)}</p>`:""}`:(b.go?`<p class="xsub">${go(b.go)}</p>`:"");
 const lines=b.l.length?`<ol class="xlist">${b.l.map((l,i)=>line(l,b.id+"_"+i,ed)).join("")}</ol>`:"";
 const big=b.big?`<div class="bigs">${b.big.map(([id,h,s])=>`<div class="big" id="b-${id}"><h5 class="xh5">${esc(h)}</h5><p class="xsub">${esc(s)}</p>${box("n_"+id,ed,"Your notes")}</div>`).join("")}</div>`:"";
 return `<div class="xb${b.tags?" ent":""}${b.big?" hasbig":""}" id="b-${b.id}">${head}${b.amsha?amshaHTML(b,ed):""}${b.tags&&ed?pickerHTML(b):""}${lines}${big}${box("n_"+b.id,ed,b.big?"Overall notes on this bhava":"Your notes")}</div>`;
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
 const own=uid===ME,me=own&&view()==="me";
 M.innerHTML=`<div class="ph wbhead"><p class="label">${own?"Career workbook":"Classmate’s workbook"}</p><h1 id="wbtitle" data-uid="${esc(uid||"")}">${own?"D1, D9 and D10":esc(possess(uid))+" D1, D9 and D10"}</h1>
  ${own?"":`<p class="lede">Read-only. Their screenshots are on the left and their notes on the right.</p>`}</div>
  <div class="wb"><div class="left">${viewer()}${dashaHTML(me)}</div>
  <section class="notes" aria-label="Notes"><p class="banner" id="banner"></p>
  <div class="pin"><div class="pinrow"><select id="jump" aria-label="Go to a section"><option value="">Go to a section</option>${jumpOpts()}</select><span class="optstrip"><span id="pnames"></span></span><button class="linkish" type="button" id="opedit" aria-expanded="false" aria-controls="opedbox">${ed?"Edit":"Options"}</button><span class="small muted" id="savestate" role="status" aria-live="polite"></span></div>
  <div class="opedbox" id="opedbox" role="dialog" aria-label="Career options" hidden><p class="ophd"><b>Career options</b><button class="tbtn" type="button" id="opdone">Done</button></p>${ed?`<ol class="careers" id="careers"></ol><button class="tbtn" type="button" id="addcar">Add an option</button>`:`<ol class="careers ro" id="careers"></ol>`}</div></div>
  <div class="parts">${PARTS.map(p=>partHTML(p,ed)).join("")}</div></section></div>`;
 if(me)adoptMine();
 paintTabs();paintStage();paintDasha();if(me)bindDasha();
 fill(true);paintBanner();paintSave(SAVE);paintCareers(true);paintOpts();bind(ed);bindPin();
}
function renderClass(){
 M.innerHTML=`<div class="ph"><p class="label">Everyone</p><h1>Classmates</h1><p class="lede">Every workbook on this page. Open one to read it alongside your own.</p><div class="vak"><p class="vak-dev" lang="sa">सत्यं ब्रूयात् प्रियं ब्रूयात् न ब्रूयात् सत्यमप्रियम्।<br>प्रियं च नानृतं ब्रूयात् एष धर्मः सनातनः॥</p><p class="vak-en">Speak the truth, speak it pleasantly; do not speak an unpleasant truth, nor a pleasant untruth. This is the eternal dharma. <span class="muted">Manusmriti 4.138</span></p><p class="vak-en">As students of Jyotisha we have vak siddhi. When you read a classmate’s chart, say only what is kind and helpful.</p></div></div>
  <p class="banner" id="banner"></p>
  <section class="sec"><header><h2>Workbooks</h2></header><div class="body"><div class="slist" id="slist"></div></div></section>
  <section class="sec"><header><h2>Your name</h2><p>Shown beside your workbook once you display it to your classmates.</p></header><div class="body">
   <form class="form" id="nameform"><label><span class="label">Display name</span><input type="text" id="myname" maxlength="60"></label><button class="btn" type="submit">Save</button><span class="small muted" id="namemsg" role="status"></span></form></div></section>
  <section class="sec"><header><h2>Access</h2></header><div class="body"><p>Your workbook saves only in this browser until you press Display to my classmates at the top of the page. Then everyone with the link can read it, but only you can change it. Press the button again to take it down; your copy stays in this browser.</p></div></section>`;
 const nm=$("#myname");nm.value=ME&&PEOPLE[ME]||"";nm.disabled=!canEdit();$("#nameform button").disabled=!canEdit();
 $("#nameform").onsubmit=async e=>{e.preventDefault();if(!canEdit())return;const v=nm.value.trim().slice(0,60);const msg=$("#namemsg");msg.textContent="Saving…";
  try{await enqueue("people/"+ME,()=>db.doc("people/"+ME).set({n:v}));if(v)PEOPLE[ME]=v;else delete PEOPLE[ME];msg.textContent="Saved."}catch(err){msg.textContent="Couldn’t save. Try again."}};
 paintClass();paintBanner();
}
const ALLK=PARTS.reduce((n,p)=>n+p.secs.reduce((m,s)=>m+s.b.reduce((q,b)=>q+1+(b.big?b.big.length:0),0),0),0)+2;
function paintClass(){
 const el=$("#slist");if(!el)return;
 const filled=d=>Object.entries(d.nb).filter(([k,v])=>/^n_/.test(k)&&!/^n_kp/.test(k)&&v.trim()).length+(d.md?1:0)+(d.careers.length?1:0);
 const any=d=>Object.values(d.nb).some(v=>v.trim())||d.careers.length;
 const ids=Object.keys(STUDENTS).filter(u=>u===ME||any(STUDENTS[u])).sort((a,b)=>a===ME?-1:b===ME?1:(STUDENTS[b].t||0)-(STUDENTS[a].t||0));
 if(!ids.length){el.innerHTML=`<p class="empty">${LOADED?"No one has started this workbook yet.":"Loading…"}</p>`;return}
 el.innerHTML=ids.map(u=>{const d=STUDENTS[u];return `<a href="${u===ME?"#me":"#student/"+encodeURIComponent(u)}"><span class="nm">${esc(nameOf(u))}</span><span class="meta">${filled(d)} of ${ALLK} filled</span><span class="meta">${d.t?esc(fmt(d.t)):""}</span></a>`}).join("");
}

/* ================================================= CAREER OPTIONS (the Career Workbook's bar, same saved list) */
const ownView=()=>viewUid()===ME&&view()==="me";
const optList=uid=>ownView()?CAREERS.filter(c=>c.n.trim()):(STUDENTS[uid]?.careers||[]);
function paintCareers(force){
 const el=$("#careers");if(!el)return;const uid=viewUid();const own=ownView()&&editable();
 if(!own){const list=STUDENTS[uid]?.careers||[];el.innerHTML=list.length?list.map(c=>`<li><span>${esc(c.n)}</span></li>`).join(""):`<li class="muted"><span>None listed yet</span></li>`;return}
 if(!force&&(CDIRTY||el.contains(document.activeElement)))return;
 el.innerHTML=CAREERS.map((c,i)=>`<li><input type="text" maxlength="120" aria-label="Career option ${i+1}" data-i="${i}" placeholder="${i===0?"For example: engineer, doctor, politician, jyotishi":""}"><button type="button" data-rm="${i}" aria-label="Remove option ${i+1}">×</button></li>`).join("");
 $$("#careers input").forEach(inp=>{inp.value=CAREERS[+inp.dataset.i]?.n||"";inp.oninput=()=>{const c=CAREERS[+inp.dataset.i];if(c)c.n=inp.value;queueCareers();paintOpts()}});
 $$("#careers [data-rm]").forEach(b=>b.onclick=()=>{CAREERS.splice(+b.dataset.rm,1);if(!CAREERS.length)CAREERS=[{i:newCid(),n:""}];paintCareers(true);queueCareers();paintOpts()});
 const add=$("#addcar");if(add)add.disabled=CAREERS.length>=20;
}
let OPEDIT=false;
function setOpen(o){OPEDIT=o;paintPin();if(o){const ins=$$("#careers input");(ins.find(i=>!i.value)||ins[0])?.focus()}else{$("#opedit")?.focus()}}
function bindPin(){const b=$("#opedit");if(b)b.onclick=()=>setOpen(!OPEDIT);const d=$("#opdone");if(d)d.onclick=()=>setOpen(false);
 const add=$("#addcar");if(add)add.onclick=()=>{if(CAREERS.length>=20)return;CAREERS.push({i:newCid(),n:""});paintCareers(true);const ins=$$("#careers input");ins[ins.length-1]?.focus()}}
document.addEventListener("pointerdown",e=>{if(!OPEDIT)return;const pin=$(".pin");if(pin&&!pin.contains(e.target))setOpen(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&OPEDIT)setOpen(false)});
function paintPin(){
 const box=$("#opedbox"),b=$("#opedit");if(!box||!b)return;
 box.hidden=!OPEDIT;b.setAttribute("aria-expanded",String(OPEDIT));b.textContent=ownView()&&editable()?(optList(viewUid()).length?"Edit":"Add options"):"Options";
}
function paintOpts(){
 const el=$("#pnames");if(!el)return;const list=optList(viewUid());
 el.innerHTML=list.length?list.map(c=>`<span class="opt">${esc(c.n)}</span>`).join(""):`<span class="muted">${ownView()&&editable()?"No career options yet":"No options listed"}</span>`;
 paintPin();
}

/* ================================================= FILL */
const fit=t=>{if(t.hidden)return;t.style.height="auto";t.style.height=t.scrollHeight+2+"px"};
function chipsPaint(el,ed){
 const ts=parseTags(el.dataset.v);
 el.innerHTML=ts.map(t=>chip(t,ed)).join("");
 const pk=$(`.picker[data-for="${el.dataset.k}"]`);if(!pk)return;
 $$(".pk",pk).forEach(b=>{const on=ts.includes(b.dataset.t);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))});
}
function fill(force){
 const d=data(),ed=editable();
 $$("textarea[data-k]").forEach(el=>{const k=el.dataset.k;if(!force&&(DIRTY.has(k)||el===document.activeElement))return;const v=d[k]||"";if(el.value!==v)el.value=v;if(el.classList.contains("xln")&&!el.classList.contains("kpn-t"))el.hidden=!v.trim()&&!(el===document.activeElement);fit(el)});
 $$("select[data-k]").forEach(el=>{if(!force&&(DIRTY.has(el.dataset.k)||el===document.activeElement))return;el.value=d[el.dataset.k]||""});
 $$("p.rov[data-k]").forEach(el=>{el.textContent=(d[el.dataset.k]||"").trim()});
 $$("input[data-k]").forEach(el=>{const k=el.dataset.k;if(!force&&(DIRTY.has(k)||el===document.activeElement))return;el.value=d[k]||""});
 $$(".amro[data-k]").forEach(el=>{const v=(d[el.dataset.k]||"").trim();el.textContent=v||"—"});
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
 $$("select[data-k]").forEach(el=>el.addEventListener("change",()=>queue(el.dataset.k,true)));
 $$("input[data-k]").forEach(el=>{el.addEventListener("input",()=>queue(el.dataset.k));el.addEventListener("blur",()=>{if(DIRTY.size){clearTimeout(timer);flush()}})});
 $$("button.xpen").forEach(b=>b.onclick=()=>{const t=$(`textarea[data-k="${b.dataset.pen}"]`);if(!t)return;t.hidden=!t.hidden;if(!t.hidden){fit(t);t.focus()}pens()});
 $$(".chips[data-k]").forEach(el=>el.addEventListener("click",e=>{const b=e.target.closest("[data-rm]");if(b)setTags(el,parseTags(el.dataset.v).filter(x=>x!==b.dataset.rm))}));
 $$(".picker").forEach(pk=>{const el=$(`.chips[data-k="${pk.dataset.for}"]`);
  $$(".pk",pk).forEach(b=>b.onclick=()=>{const ts=parseTags(el.dataset.v);const t=b.dataset.t;setTags(el,ts.includes(t)?ts.filter(x=>x!==t):[...ts,t])});
  const ti=$(".ti",pk);const add=()=>{const v=ti.value.replace(/[|,]/g," ").replace(/\s+/g," ").trim().slice(0,40);ti.value="";if(!v)return;const t=canon(v);const ts=parseTags(el.dataset.v);if(!ts.includes(t))setTags(el,[...ts,t])};
  ti.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===","){e.preventDefault();add()}});ti.addEventListener("blur",add)});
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
 db.collection("students").onSnapshot(snap=>{const next={};snap.docs.forEach(d=>{if(/^[A-Za-z0-9_-]{1,128}$/.test(d.id))next[d.id]=clean(d.data())});STUDENTS=next;if(ME&&!snap.metadata.fromCache)adoptMine();done(snap);refresh()},
  ()=>{clearTimeout(tm);NOTE="The workbook stopped updating. Reopen the page to try again.";LOADED=true;paintBanner()});
 if(ME)watchCharts(ME);
 db.collection("people").onSnapshot(snap=>{snap.docs.forEach(d=>{const n=d.data()?.n;if(typeof n==="string"&&n.trim())PEOPLE[d.id]=n.trim().slice(0,60)});done(snap);names()},()=>done({metadata:{fromCache:false}}));
}
let nt=null;
function names(){clearTimeout(nt);nt=setTimeout(async()=>{if(user){try{const ps=await user.profiles([...new Set([...Object.keys(STUDENTS),...Object.keys(PEOPLE)])]);for(const id in ps){const n=ps[id]?.name;if(n)PNAME[id]=n}}catch(e){}}
 if(view()==="class")paintClass();const t=$("#wbtitle");if(t&&view()==="student")t.textContent=possess(viewUid())+" D1, D9 and D10"},300)}
function refresh(){if(!LOADED)return;const v=view();if(v==="class"){paintClass();return}
 if(v==="me"&&editable()&&!$("textarea[data-k]")){route();return}
 if(v==="me")adoptMine();
 if(v==="student"&&$("#wbtitle")?.dataset.uid!==viewUid()){route();return}
 fill(false);paintDasha();paintCareers(false);paintOpts()}

/* ================================================= ROUTER */
let lastStudent=null;
function route(){
 const v=view();
 if(lastStudent&&!(v==="student"&&viewUid()===lastStudent)){unwatchCharts(lastStudent);lastStudent=null}
 $$("#nav a[data-v]").forEach(a=>a.setAttribute("aria-current",a.dataset.v===(v==="student"?"class":v)?"page":"false"));
 if(v==="class"){document.title="Classmates — D1, D9 and D10";renderClass();return}
 if(v==="student"){const uid=viewUid();if(uid===ME){location.hash="me";return}
  if(!uid||(LOADED&&!STUDENTS[uid])){M.innerHTML=`<div class="ph"><p class="label">Classmates</p><h1>That workbook isn’t here</h1><p class="lede"><a href="#class">See every workbook</a>.</p></div>`;return}
  lastStudent=uid;watchCharts(uid);document.title=possess(uid)+" D1, D9 and D10";renderBook(uid,false);$("#wbtitle").dataset.uid=uid;return}
 document.title="D1, D9 and D10";renderBook(ME,editable());
}
addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(h&&document.getElementById(h)&&!/^(me|class|student\/)/.test(h))return;route();scrollTo(0,0)});

/* ================================================= MASTHEAD */
const MANDALA=[["budha","shukra","chandra"],["guru","surya","mangala"],["ketu","shani","rahu"]];
(()=>{const size=30,cell=size/3;let v=`<svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><rect x=".5" y=".5" width="${size-1}" height="${size-1}" fill="none" stroke="var(--rule-strong)"/>`;
 for(let i=1;i<3;i++)v+=`<line x1="${cell*i}" y1="0" x2="${cell*i}" y2="${size}" stroke="var(--rule)"/><line x1="0" y1="${cell*i}" x2="${size}" y2="${cell*i}" stroke="var(--rule)"/>`;
 MANDALA.forEach((row,r)=>row.forEach((id,c)=>{v+=`<circle cx="${c*cell+cell/2}" cy="${r*cell+cell/2}" r="${cell*0.26}" fill="${G[id].hue}"/>`}));
 const l=$("#logo");if(l)l.innerHTML=v+`</svg>`})();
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
