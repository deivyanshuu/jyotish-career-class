/* Vishnu Avatara: the thousand names of the Vishnu Sahasranama, each with a primary and a second
   avatara, the source of each link, the work its chanting moves toward, and the class's function tags.
   Tags use the same store as the D10 Remedies page (collection vsn), so a tag made on either page shows on both. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("vav."+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("vav."+k,JSON.stringify(v))}catch(e){}}};

/* ---------- data ---------- */
const NAMES=window.VSN.names;                       /* [n, dev, iast, datDev, datIAST, meaning, shloka] */
const AVN={};(window.VSNAV||[]).forEach(r=>{AVN[r[0]]=r});
const X=window.VSNX||[];const XK={};X.forEach(r=>{XK[r[0]]=r});
const PL={};window.PROF.forEach(([g,l])=>l.forEach(([id,t])=>{PL[id]=t}));
const GR={surya:["☉","Sun","Rama"],chandra:["☽","Moon","Krishna"],mangala:["♂","Mars","Narasimha"],budha:["☿","Mercury","Buddha"],guru:["♃","Jupiter","Vamana"],shukra:["♀","Venus","Parashurama"],shani:["♄","Saturn","Kurma"],rahu:["☊","Rahu","Varaha"],ketu:["☋","Ketu","Matsya"]};
const AVG={};for(const k in GR)AVG[GR[k][2]]=GR[k];
const AVL=["Matsya","Kurma","Varaha","Narasimha","Vamana","Parashurama","Rama","Balarama","Krishna","Buddha","Kalki","Hamsa","Hayagriva","Nara-Narayana","Kapila","Dattatreya","Vyasa","Yajna","Rishabha","Prithu","Dhanvantari","Mohini","Padmanabha","Vatapatrashayi","Gajendra-varada"];
/* where a link comes from, read from its source line */
const SRC={s:"Shankara",b:"Parashara Bhattar",g:"Later gloss",e:"Purana or Itihasa episode",i:"Interpretive"};
const srcOf=(conf,t)=>{t=String(t||"");if(conf==="D"||/^No commentary/.test(t))return "i";if(/^Shankara/.test(t))return "s";if(/^Bhattar/.test(t))return "b";if(/^(Later gloss|Vya\.|Ka\.)/.test(t))return "g";if(conf==="A")return "s";if(conf==="B")return "b";return "e"};
/* one row per name: {key, no, dev, iast, mean, av1, s1, av2, s2, work, fields, a} */
const ROWS=NAMES.map(r=>{const a=AVN[r[0]]||[];return {key:String(r[0]),no:r[0],dev:r[1],iast:r[2],mean:r[5],sh:r[6],av1:a[1]||"",s1:srcOf(a[2],a[7]),av2:a[3]||"",s2:srcOf(a[4],a[9]),work:a[11]||"",fields:a[12]||[],a}});
const XROWS=X.map(r=>({key:r[0],no:"",form:r[1],dev:r[2],iast:r[3],av1:r[4],s1:r[5],av2:r[6],s2:r[6]?r[7]:"",why:r[8],cites:r[9],work:r[10],fields:r[11],note:r[12],x:true}));
const BYKEY={};ROWS.concat(XROWS).forEach(r=>{BYKEY[r.key]=r});
const avTxt=av=>{const g=AVG[av];return g?`${esc(av)} <span class="gl" title="${g[1]}">${g[0]}</span>`:esc(av)};

/* ---------- shared tags (same shape as D10 Remedies) ---------- */
/* doc vsn/<id> = {e:{key:{g:[grahas],p:[function ids],o:"own words",c:"comment",t:time}|null}} */
const TG={};const PEOPLE={},PNAME={};
let db=null,user=null,ME=null,RO=null,DBSTATE="loading";
const clean=e=>{if(!e||typeof e!=="object")return null;
 const g=Array.isArray(e.g)?e.g.filter(x=>GR[x]).slice(0,9):[];
 const p=Array.isArray(e.p)?[...new Set(e.p.filter(x=>PL[x]))].slice(0,40):[];
 const o=typeof e.o==="string"?e.o.trim().slice(0,240):"";
 const c=typeof e.c==="string"?e.c.trim().slice(0,2000):"";
 const t=typeof e.t==="number"?e.t:0;
 return (g.length||p.length||o||c)?{g,p,o,c,t}:null};
const words=s=>String(s||"").split(/[,;\n]/).map(x=>x.trim()).filter(Boolean).slice(0,12);
function tagsFor(key){const out=[];for(const uid in TG){const e=TG[uid][key];if(e)out.push({uid,...e})}return out.sort((a,b)=>(b.uid===ME)-(a.uid===ME)||b.t-a.t)}
const youOr=uid=>uid===ME?"You":PNAME[uid]||PEOPLE[uid]||"A classmate";
const QUEUE={};
function writeEntry(key,val){const path="vsn/"+ME;
 const p=(QUEUE[path]||Promise.resolve()).catch(()=>{}).then(async()=>{const ref=db.doc(path);const s=await ref.get();
  if(s.exists)await ref.update({e:{[key]:val}});else await ref.set({e:{[key]:val}})});
 QUEUE[path]=p;return p}
async function connect(){
 try{[db,user]=await Promise.all([claude.use("db"),claude.use("user")])}catch(e){db=null}
 if(!db){DBSTATE="off";paint();return}
 if(user){try{ME=await user.id()}catch(e){ME=null}try{if(await user.can("data.write")===false)RO=true}catch(e){}}
 if(!ME)RO=true;DBSTATE="on";
 db.collection("vsn").onSnapshot(snap=>{const next={};snap.docs.forEach(d=>{const e=d.data()?.e;if(!e||typeof e!=="object")return;const m={};for(const k in e){const c=clean(e[k]);if(c)m[k]=c}next[d.id]=m});
  for(const k in TG)delete TG[k];Object.assign(TG,next);names();paint();if(DLG.open)dlgOthers()},()=>{});
 db.collection("people").onSnapshot(snap=>{snap.docs.forEach(d=>{const n=d.data()?.n;if(typeof n==="string"&&n.trim())PEOPLE[d.id]=n.trim().slice(0,60)});paint();if(DLG.open)dlgOthers()},()=>{});
}
let nt=null;
function names(){clearTimeout(nt);nt=setTimeout(async()=>{if(!user||!user.profiles)return;const ids=new Set(Object.keys(TG));if(ME)ids.add(ME);
 try{const ps=await user.profiles([...ids]);let ch=false;for(const id in ps){const n=ps[id]?.name||"";if(n&&PNAME[id]!==n){PNAME[id]=n;ch=true}}if(ch){paint();if(DLG.open)dlgOthers()}}catch(e){}},300)}

/* ---------- filters ---------- */
const F=Object.assign({av:"",src:"",link:"p",fn:"",q:""},store.get("f",{}));
const linkHits=r=>{const L=[[r.av1,r.s1,1]];if(F.link==="ps"&&r.av2)L.push([r.av2,r.s2,2]);return L.filter(([av,s])=>(!F.av||av===F.av)&&(!F.src||s===F.src))};
function fnHit(r){if(!F.fn)return true;const ts=tagsFor(r.key);
 if(F.fn==="@me")return ts.some(t=>t.uid===ME);if(F.fn==="@any")return ts.length>0;
 const lab=(PL[F.fn]||"").toLowerCase();return r.fields.includes(F.fn)||ts.some(t=>t.p.includes(F.fn)||words(t.o).some(w=>w.toLowerCase()===lab))}
function qHit(r){const q=F.q.trim().toLowerCase();if(!q)return true;if(/^\d+$/.test(q))return String(r.no)===q;
 const fold=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();const fq=fold(q);
 return [r.dev,r.iast,r.form,r.mean,r.work].some(s=>fold(s).includes(fq))||tagsFor(r.key).some(t=>fold(t.o+" "+t.c+" "+t.p.map(p=>PL[p]).join(" ")).includes(fq))}
const filterForm=(x)=>`<form class="filters" id="ff" onsubmit="return false">
 <label><span class="label">Avatara</span><select id="fav"><option value="">All</option>${AVL.map(a=>`<option value="${a}"${F.av===a?" selected":""}>${a}${AVG[a]?" · "+AVG[a][1]:""}</option>`).join("")}</select></label>
 <label><span class="label">Source</span><select id="fsrc"><option value="">All sources</option>${Object.entries(SRC).map(([k,l])=>`<option value="${k}"${F.src===k?" selected":""}>${l}</option>`).join("")}</select></label>
 ${x?"":`<label><span class="label">Link</span><select id="flink"><option value="p"${F.link==="p"?" selected":""}>Primary</option><option value="ps"${F.link==="ps"?" selected":""}>Primary or second</option></select></label>`}
 <label><span class="label">Function</span><select id="ffn"><option value="">Any</option><option value="@any"${F.fn==="@any"?" selected":""}>Tagged by anyone</option><option value="@me"${F.fn==="@me"?" selected":""}>Tagged by me</option>${window.PROF.map(([g,l])=>`<optgroup label="${esc(g)}">${l.map(([id,t])=>`<option value="${id}"${F.fn===id?" selected":""}>${esc(t)}</option>`).join("")}</optgroup>`).join("")}</select></label>
 <label><span class="label">Find</span><input type="search" id="fq" placeholder="Number, name or word" value="${esc(F.q)}"></label></form>`;
function wire(){const f=$("#ff");if(!f)return;const go=()=>{F.av=$("#fav").value;F.src=$("#fsrc").value;if($("#flink"))F.link=$("#flink").value;F.fn=$("#ffn").value;F.q=$("#fq").value;store.set("f",{av:F.av,src:F.src,link:F.link,fn:F.fn});paint()};
 let t;f.onchange=go;$("#fq").oninput=()=>{clearTimeout(t);t=setTimeout(go,160)}}

/* ---------- table cells ---------- */
const linkCell=r=>`${avTxt(r.av1)} <span class="muted small">· ${SRC[r.s1]}</span>${r.av2?`<br><span class="sec2">${avTxt(r.av2)} <span class="muted small">· ${SRC[r.s2]}</span></span>`:""}`;
function fnCell(r){const ts=tagsFor(r.key);const fs=[...new Set(ts.flatMap(t=>[...t.p.map(p=>PL[p]),...words(t.o)]))];
 return fs.length?`<span class="fns${ts.some(t=>t.uid===ME)?" mine":""}">${fs.map(esc).join(", ")}</span>`:`<span class="muted small">Tag</span>`}
const nameBtn=r=>`<button class="linkbtn nm" type="button" data-k="${esc(r.key)}"><span class="dev" lang="sa">${esc(r.dev)}</span></button><br><i class="muted">${esc(r.iast)}</i>`;
function paint(){
 const tb=$("#rows");if(tb){
  const R=ROWS.filter(r=>linkHits(r).length&&fnHit(r)&&qHit(r));
  tb.innerHTML=R.map(r=>`<tr><td class="num" data-l="No.">${r.no}</td><td data-l="Name">${nameBtn(r)}</td><td data-l="Avatara">${linkCell(r)}</td><td data-l="Work">${esc(r.work)}</td><td data-l="Function"><button class="fnbtn" type="button" data-k="${r.key}">${fnCell(r)}</button></td></tr>`).join("")||`<tr><td colspan="5" class="empty">No name fits these filters.</td></tr>`}
 const xb=$("#xrows");if(xb){
  const R=XROWS.filter(r=>(!F.av||r.av1===F.av||r.av2===F.av)&&(!F.src||r.s1===F.src||r.s2===F.src)&&fnHit(r)&&qHit(r));
  xb.innerHTML=R.map(r=>`<tr><td data-l="Form"><button class="linkbtn nm" type="button" data-k="${r.key}"><span class="dev" lang="sa">${esc(r.dev)}</span></button><br><i class="muted">${esc(r.form)}</i></td><td data-l="Cited under">${r.cites.map(c=>{const n=NAMES[c[0]-1];return `${c[0]} <i>${esc(n[2])}</i>`}).join("<br>")}</td><td data-l="Avatara">${linkCell(r)}</td><td data-l="Work">${esc(r.work)}</td><td data-l="Function"><button class="fnbtn" type="button" data-k="${r.key}">${fnCell(r)}</button></td></tr>`).join("")||`<tr><td colspan="5" class="empty">No form fits these filters.</td></tr>`}
 const s=$("#dbstate");if(s){s.hidden=DBSTATE!=="off";s.textContent="Tags can’t be reached right now. Everything else works; reload the page to try again."}
}

/* ---------- name dialog ---------- */
const DLG={open:false,key:""};
function head(r){
 if(r.x)return `<p class="label">Named by Shankara · not one of the thousand</p><h2><span class="dev" lang="sa">${esc(r.dev)}</span> · ${esc(r.form)}</h2><p class="muted" style="margin:0">${esc(r.iast)}</p>
  <div class="avb"><p class="label">Avatara</p><p class="avl">${linkCell(r)}</p><p class="label">Work it moves toward</p><p class="avw">${esc(r.work)}</p>
  <p class="label">Where Shankara names it</p><ul class="cites">${r.cites.map(c=>{const n=NAMES[c[0]-1];return `<li><b>${c[0]} <span class="dev" lang="sa">${esc(n[1])}</span></b> <i class="muted">${esc(n[2])}</i><br>“${esc(c[1])}” <span class="muted small">${esc(c[2])}</span></li>`}).join("")}</ul>
  <p>${esc(r.why)}${r.note?" "+esc(r.note):""}</p></div>`;
 const a=r.a;
 return `<p class="label">Name ${r.no} · shloka ${esc(r.sh)}</p><h2><span class="dev" lang="sa">${esc(r.dev)}</span> · ${esc(r.iast)}</h2><p style="margin:var(--s2) 0 0">${esc(r.mean)}</p>
 <div class="avb"><p class="label">Avatara</p><p class="avl">${linkCell(r)}</p><p class="label">Work it moves toward</p><p class="avw">${esc(r.work)}</p>
 <details><summary class="linkbtn">Why these avataras</summary><p><b>${esc(a[1])}.</b> ${esc(a[6])} <span class="muted small">${esc(a[7])}</span></p><p><b>${esc(a[3])}.</b> ${esc(a[8])} <span class="muted small">${esc(a[9])}</span></p><p class="small muted">${esc(a[10])}${a[13]?". "+esc(a[13]):""}</p></details></div>`;
}
function openName(key){
 const r=BYKEY[key];if(!r)return;const d=$("#dlg");DLG.open=true;DLG.key=key;
 const mine=TG[ME]?.[key]||{g:[],p:[],o:"",c:""};const canTag=DBSTATE==="on"&&ME&&!RO;
 d.innerHTML=`<div class="dh">${head(r)}<button class="x" type="button" aria-label="Close">×</button></div><div class="db">
 ${canTag?`<form id="tform"><h3 style="margin-top:0">Your function tags</h3>
  <div class="chosen" id="chosen"></div>
  <input type="search" id="psearch" placeholder="Find a function, e.g. teacher, surgeon, discipline" aria-label="Find a function" style="width:100%">
  <div class="plist" id="plist"></div>
  <label class="fld"><span class="label">In your own words, comma separated</span><input type="text" id="pother" maxlength="240" value="${esc(mine.o)}"></label>
  <label class="fld"><span class="label">Comment</span><textarea id="pcom" maxlength="2000" rows="6">${esc(mine.c)}</textarea></label>
  <div class="actions"><button class="btn" type="submit">Save</button><button class="btn ghost" type="button" id="tdel"${TG[ME]?.[key]?"":" hidden"}>Delete my entry</button><span class="msg" id="tmsg" role="status"></span></div></form>`
 :`<p class="ro">${DBSTATE==="on"?"You can read the class’s tags here.":"Tags can’t be reached right now."}</p>`}
 <h3>Everyone’s tags</h3><div id="others"></div></div>`;
 $(".x",d).onclick=()=>d.close();dlgOthers();
 if(canTag){
  const chosen=new Set(mine.p);
  const paintChosen=()=>{$("#chosen",d).innerHTML=[...chosen].map(p=>`<span class="chip">${esc(PL[p])}<button type="button" data-rm="${p}" aria-label="Remove ${esc(PL[p])}">×</button></span>`).join("")};
  const sug=new Set(r.fields);
  const paintList=()=>{const q=$("#psearch",d).value.trim().toLowerCase();
   const first=!q&&sug.size?`<div class="pg">From the work line</div>`+[...sug].filter(id=>PL[id]).map(id=>`<label><input type="checkbox" value="${id}"${chosen.has(id)?" checked":""}>${esc(PL[id])}</label>`).join(""):"";
   $("#plist",d).innerHTML=first+window.PROF.map(([grp,list])=>{const hit=list.filter(([id,l])=>!q||l.toLowerCase().includes(q)||grp.toLowerCase().includes(q));return hit.length?`<div class="pg">${esc(grp)}</div>`+hit.map(([id,l])=>`<label><input type="checkbox" value="${id}"${chosen.has(id)?" checked":""}>${esc(l)}</label>`).join(""):""}).join("")||`<p class="small muted">Nothing matches. Write it in your own words below.</p>`};
  paintChosen();paintList();
  $("#psearch",d).oninput=paintList;
  $("#plist",d).onchange=e=>{const id=e.target.value;if(e.target.checked)chosen.add(id);else chosen.delete(id);paintChosen();$$(`#plist input[value="${id}"]`,d).forEach(i=>i.checked=e.target.checked)};
  $("#chosen",d).onclick=e=>{const b=e.target.closest("[data-rm]");if(!b)return;chosen.delete(b.dataset.rm);paintChosen();paintList()};
  const msg=$("#tmsg",d);
  $("#tform",d).onsubmit=async e=>{e.preventDefault();
   const c=clean({g:mine.g||[],p:[...chosen],o:$("#pother",d).value,c:$("#pcom",d).value,t:Date.now()});
   msg.className="msg";msg.textContent="Saving…";
   try{await writeEntry(key,c);msg.textContent=c?(window.__shared?"Saved. The class can see it.":"Saved in this browser."):"Nothing to save, so your entry was cleared.";$("#tdel",d).hidden=!c}
   catch(err){if(err&&err.code==="invalid_argument")RO=true;msg.className="msg err";msg.textContent="That didn’t save. Please try again."}};
  $("#tdel",d).onclick=async()=>{if(!confirm("Delete your entry on this name? Classmates’ entries stay."))return;msg.className="msg";msg.textContent="Deleting…";
   try{await writeEntry(key,null);chosen.clear();paintChosen();paintList();$("#pother",d).value="";$("#pcom",d).value="";$("#tdel",d).hidden=true;msg.textContent="Your entry is deleted."}catch(err){msg.className="msg err";msg.textContent="That didn’t go through. Please try again."}};
 }
 if(!d.open)d.showModal();
}
function dlgOthers(){const el=$("#others");if(!el)return;const ts=tagsFor(DLG.key);
 el.innerHTML=ts.length?`<ul class="others">${ts.map(t=>`<li><span class="by">${esc(youOr(t.uid))}</span> <span class="muted small">${t.t?esc(new Date(t.t).toLocaleDateString(undefined,{day:"numeric",month:"short"})):""}</span>
  <div>${[...t.g.map(g=>GR[g][0]+" "+GR[g][1]),...t.p.map(p=>PL[p]),...words(t.o)].map(esc).join(", ")}</div>${t.c?`<p class="c">${esc(t.c)}</p>`:""}</li>`).join("")}</ul>`:`<p class="empty">No one has tagged this yet.</p>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b)return;e.preventDefault();openName(b.dataset.k)});
$("#dlg").addEventListener("close",()=>{DLG.open=false});
$("#dlg").addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close()});

/* ---------- views ---------- */
const DOCS="https://github.com/deivyanshuu/jyotish-career-class/tree/main/remedies/vsn-avatara";
const VIEWS={
 names:()=>`<header class="ph"><p class="label">Vishnu Sahasranama</p><h1>The thousand names by avatara</h1></header>${filterForm()}<p class="note" id="dbstate" hidden></p>
  <div class="table"><table class="cards vt"><thead class="sticky"><tr><th>No.</th><th>Name</th><th>Avatara</th><th>Work it moves toward</th><th>Function</th></tr></thead><tbody id="rows"></tbody></table></div>`,
 shankara:()=>`<header class="ph"><p class="label">Beyond the thousand</p><h1>Forms Shankara names</h1><p class="lede">Forms of Vishnu that Shankara names in his commentary but that are not headwords of the Sahasranama, and the names under which he cites them.</p></header>${filterForm(true)}<p class="note" id="dbstate" hidden></p>
  <div class="table"><table class="cards vt vx"><thead class="sticky"><tr><th>Form</th><th>Cited under</th><th>Avatara</th><th>Work it moves toward</th><th>Function</th></tr></thead><tbody id="xrows"></tbody></table></div>`,
 sources:()=>`<header class="ph"><p class="label">Method</p><h1>Sources</h1></header>
  <section class="sec"><div class="body"><dl class="srcs">
  <dt>Shankara</dt><dd>Adi Shankara’s commentary on the Sahasranama, in R. Ananthakrishna Sastry’s translation (1901). The link is in his own words.</dd>
  <dt>Parashara Bhattar</dt><dd>The Bhagavad Guna Darpana, which reads the names in sections, several of them on one avatara.</dd>
  <dt>Later gloss</dt><dd>The short glosses printed with Shankara in Sastry’s edition (marked Vya. and Ka.). They are later than Shankara.</dd>
  <dt>Purana or Itihasa episode</dt><dd>A story from the Mahabharata, the Ramayana, the Bhagavata or another Purana that the name points to, with no commentary making the link.</dd>
  <dt>Interpretive</dt><dd>Drawn from the meaning of the name. No commentary is behind it.</dd></dl>
  <p>Each name has a primary and a second avatara. The filter can look at the primary link alone or at either link.</p>
  <p>The forms Shankara names outside the thousand are taken from his own words only. Kapila, Varaha, Narasimha, Vamana, Trivikrama, Rama, Krishna, Sankarshana and the other vyuha forms are left out because they are headwords already. Brahma and Rudra are headwords too. Mohini, Hamsa, Buddha and Kalki are left out because only later glosses or other sources name them. Takshaka, under name 590, is called a manifestation of Hari but is not counted as a form of Vishnu.</p>
  <p>The function tags are shared with the <a href="../remedies/index.html#avatara">D10 Remedies</a> page: a tag made on either page shows on both.</p>
  <p>Full notes, name by name: <a href="${DOCS}">method and documentation</a>.</p></div></section>`};
const NAV=[["names","Names"],["shankara","Forms Shankara names"],["sources","Sources"]];
function route(){const dg=$("#dlg");if(dg&&dg.open)dg.close();const v=(location.hash.slice(1).split("/")[0])||"names";const view=VIEWS[v]?v:"names";
 $("#main").innerHTML=VIEWS[view]();$$("#nav a").forEach(a=>a.setAttribute("aria-current",a.dataset.v===view?"page":"false"));
 document.title=(view==="names"?"":NAV.find(x=>x[0]===view)[1]+" — ")+"Vishnu Avatara";wire();paint();window.scrollTo(0,0)}
$("#nav").innerHTML=NAV.map(([k,l])=>`<a href="#${k}" data-v="${k}">${l}</a>`).join("");
window.addEventListener("hashchange",route);

/* ---------- masthead tools: script and theme, kept with D10 Remedies ---------- */
const rs={get(k,d){try{const v=localStorage.getItem("d10r."+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("d10r."+k,JSON.stringify(v))}catch(e){}}};
const THEMES=["light","dim","dark"],TN={light:"Light",dim:"Dim",dark:"Dark"};
const curTheme=()=>document.documentElement.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
const showTheme=()=>{$("#theme").textContent=TN[curTheme()]};
const t0=rs.get("theme",null);if(t0&&TN[t0])document.documentElement.setAttribute("data-theme",t0);
$("#theme").onclick=()=>{const nx=THEMES[(THEMES.indexOf(curTheme())+1)%3];document.documentElement.setAttribute("data-theme",nx);rs.set("theme",nx);showTheme()};showTheme();
route();connect();
}
