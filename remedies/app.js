/* D10 Remedies — career remedies from the Dasamsa: MKS, debilitation, motivation (Vishnu's names) and skill (Saundarya Lahari).
   Shared tagging: every classmate's tags are kept in this page's own store and shown to everyone. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("d10r."+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("d10r."+k,JSON.stringify(v))}catch(e){}}};

/* ================================================= GRAHAS */
const G={
 surya:{n:"Surya",en:"Sun",hue:"#d9541e",gl:"☉",av:"Rama",mv:"Raja Matangi",jl:"Rameshwaram",deb:"10° Libra",ex:"10° Aries",mks:12,d10:12},
 chandra:{n:"Chandra",en:"Moon",hue:"#6f93c4",gl:"☽",av:"Krishna",mv:"Bhuvaneshwari",jl:"Somnath",deb:"3° Scorpio",ex:"3° Taurus",mks:8,d10:8},
 mangala:{n:"Mangala",en:"Mars",hue:"#c0392b",gl:"♂",av:"Narasimha",mv:"Bagalamukhi",jl:"Bhimashankar",deb:"28° Cancer",ex:"28° Capricorn",mks:7,d10:7},
 budha:{n:"Budha",en:"Mercury",hue:"#2e9e6a",gl:"☿",av:"Buddha",mv:"Tripura Sundari",jl:"Mallikarjuna",deb:"15° Pisces",ex:"15° Virgo",mks:7,d10:4},
 guru:{n:"Guru",en:"Jupiter",hue:"#c8960e",gl:"♃",av:"Vamana",mv:"Neela Tara or Ugra Tara",jl:"Omkareshwar and Mamaleshwar",deb:"5° Capricorn",ex:"5° Cancer",mks:3,d10:3},
 shukra:{n:"Shukra",en:"Venus",hue:"#c4609c",gl:"♀",av:"Parashurama",mv:"Kamalatmika",jl:"Trimbakeshwar",deb:"27° Virgo",ex:"27° Pisces",mks:6,d10:6},
 shani:{n:"Shani",en:"Saturn",hue:"#4a5a8a",gl:"♄",av:"Kurma",mv:"Kali",jl:"Mahakaleshwar, Ujjain",deb:"20° Aries",ex:"20° Libra",mks:1,d10:1},
 rahu:{n:"Rahu",en:"Rahu",hue:"#5b4b8a",gl:"☊",av:"Varaha",mv:"Chinnamasta",jl:"Pashupatinath, Kathmandu",deb:"",ex:"",mks:9,d10:9},
 ketu:{n:"Ketu",en:"Ketu",hue:"#8a6d3b",gl:"☋",av:"Matsya",mv:"Dhumavati",jl:"Kashi Vishwanath",deb:"",ex:"",mks:4,d10:2}};
const GK=Object.keys(G);
const MANDALA=[["budha","shukra","chandra"],["guru","surya","mangala"],["ketu","shani","rahu"]];
const ord=n=>n+(n===1?"st":n===2?"nd":n===3?"rd":"th");
const gmark=(id,extra="")=>{const g=G[id];return g?`<span class="gname" style="--h:${g.hue}"><span class="gl" aria-hidden="true">${g.gl}</span>${esc(g.en==="Rahu"||g.en==="Ketu"?g.n:g.n+" ("+g.en+")")}${extra}</span>`:""};
const gshort=id=>{const g=G[id];return g?`<span class="gname" style="--h:${g.hue}"><span class="gl" aria-hidden="true">${g.gl}</span>${esc(g.en)}</span>`:""};

function mandala(size,mini){
 const cell=size/3;let s=`<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Navagraha mandala">`;
 s+=`<rect x=".5" y=".5" width="${size-1}" height="${size-1}" fill="none" stroke="var(--rule-strong)"/>`;
 for(let i=1;i<3;i++)s+=`<line x1="${cell*i}" y1="0" x2="${cell*i}" y2="${size}" stroke="var(--rule)"/><line x1="0" y1="${cell*i}" x2="${size}" y2="${cell*i}" stroke="var(--rule)"/>`;
 MANDALA.forEach((row,r)=>row.forEach((id,c)=>{const g=G[id],cx=c*cell+cell/2,cy=r*cell+cell/2;
  if(mini){s+=`<circle cx="${cx}" cy="${cy}" r="${cell*0.26}" fill="${g.hue}"/>`;return}
  s+=`<a href="#names/${id}" aria-label="${g.en}: names tagged with this graha"><title>${g.en} · ${g.av} · ${g.mv}</title><rect x="${c*cell}" y="${r*cell}" width="${cell}" height="${cell}" fill="transparent"/>`;
  s+=`<circle cx="${cx}" cy="${cy-10}" r="${cell*0.25}" fill="${g.hue}" fill-opacity=".08" stroke="${g.hue}"/>`;
  s+=`<text x="${cx}" y="${cy-10}" dy=".35em" text-anchor="middle" font-size="${cell*0.25}" fill="${g.hue}" class="g">${g.gl}</text>`;
  s+=`<text x="${cx}" y="${cy+cell*0.3}" text-anchor="middle" class="n">${g.av}</text></a>`;}));
 return s+`</svg>`;
}

/* ================================================= TEXTS */
const NAMES=window.VSN.names;                     /* [n, dev, iast, datDev, datIAST, meaning, verse] */
const SECS=window.VSN.sections;
const LNAMES=window.LSN.names,LSECS=window.LSN.sections;  /* Lalitha Sahasranama, same row shape */
const TXT={vsn:{names:NAMES,secs:SECS,chk:()=>window.VSN.check||{key:{}},title:"Vishnu Sahasranama",nv:"names"},
 lsn:{names:LNAMES,secs:LSECS,chk:()=>window.LSN.check||{key:{}},title:"Lalitha Sahasranama",nv:"lnames"}};
const OT=window.OTHER;
const PL={},PG={};window.PROF.forEach(([grp,list])=>list.forEach(([id,l])=>{PL[id]=l;PG[id]=grp}));
const SLV=typeof V!=="undefined"?V:[];
const slBy=n=>SLV.find(v=>v.n===n);
const slFirst=n=>((typeof TX!=="undefined"&&TX[n]?.dev)||"").split("\n")[0];

/* simple Roman spelling for chanting: ś, ṣ → sh; long vowels plain; ṛ → ri */
const plain=s=>String(s||"").replace(/ch/g,"chh").replace(/c/g,"ch").replace(/[śṣŚṢ]/g,m=>m===m.toLowerCase()?"sh":"Sh").replace(/ṛ|ṝ/g,"ri").replace(/ḷ/g,"li").replace(/[āĀ]/g,m=>m==="ā"?"a":"A").replace(/[īĪ]/g,m=>m==="ī"?"i":"I").replace(/[ūŪ]/g,m=>m==="ū"?"u":"U").replace(/[ṅñṇ]/g,"n").replace(/ṭ/g,"t").replace(/ḍ/g,"d").replace(/ṃ|ṁ/g,"m").replace(/ḥ/g,"h").replace(/ō/g,"o");
const cap=s=>s.replace(/(^|\s)([a-z])/g,(m,a,b)=>a+b.toUpperCase());
/* The namavali form "ॐ X नमः" is how the published lists give each name. A plural (सद्भ्यः) takes
   visarga sandhi before नमः and has no "Namo Bhagavate" form, which is singular. */
function mantras(dd,di,one){
 const pl=/ः$/.test(dd);const d0=pl?dd.replace(/ः$/,"ो"):dd,i0=pl?di.replace(/aḥ$/,"o"):di;
 const f=[{k:"Namavali form, as published",d:`ॐ ${d0} नमः`,i:`oṃ ${i0} namaḥ`}];
 if(!pl&&!one)f.push({k:"Namo Bhagavate form, built by rule",d:`ॐ नमो भगवते ${dd}`,i:`oṃ namo bhagavate ${di}`});
 return f.map(x=>({...x,r:cap(plain(x.i))}));
}
const CHK=(col="vsn")=>TXT[col].chk();
/* avatara guide: [n, primary, conf, secondary, conf, meaning, why1, src1, why2, src2, bhattar, work, fields, note] */
const AVN={};(window.VSNAV||[]).forEach(r=>{AVN[r[0]]=r});
const AVL=["Matsya","Kurma","Varaha","Narasimha","Vamana","Parashurama","Rama","Balarama","Krishna","Buddha","Kalki","Hamsa","Hayagriva","Nara-Narayana","Kapila","Dattatreya","Vyasa","Yajna","Rishabha","Prithu","Dhanvantari","Mohini","Padmanabha","Vatapatrashayi","Gajendra-varada"];
const CONFN={A:"Shankara",B:"Bhattar",C:"Gloss or episode",D:"Interpretive"};
const avG=av=>Object.keys(G).find(k=>G[k].av===av)||"";
const avName=av=>{const g=avG(av);return g?`${esc(av)} ${gshort(g)}`:av==="Kalki"?`${esc(av)} <span class="muted small">Lagna</span>`:esc(av)};
const chkLine=(r,col="vsn")=>{if(!r||!r[7])return "";const L={v:"Checked",c:"Corrected",g:"Checked by grammar",u:"Not settled"}[r[7]],I=r[7]==="c"?"✎":r[7]==="u"?"?":"✓";let k=CHK(col).key[r[7]]||"";if(k.toLowerCase().startsWith(L.toLowerCase()))k=k.slice(L.length).replace(/^[;:,.\s]*(here)?[;:,.\s]*/,"");k=k?k[0].toUpperCase()+k.slice(1):"";const t=(r[7]!=="v"&&r[8]?[r[8]]:[k,r[8]]).filter(Boolean).join(". ");return `<p class="chk chk-${r[7]}"><b>${I} ${L}</b>${t?" "+esc(t):""}</p>`};
/* an ashtottara line "ॐ X नमः" gives the dative X */
const dativeOf=(d,i)=>[String(d).replace(/^ॐ\s*/,"").replace(/\s*नमः\s*[।॥]*\s*$/,""),String(i).replace(/^oṃ\s*/,"").replace(/\s*namaḥ\s*[|]*\s*$/,"")];
const NTL={};  /* key → {title,sa,dev,iast,eng|meaning,names?} for Narayana texts */
for(const k of ["ns","ps"]){let i=0;OT[k].sections.forEach(sec=>sec.v.forEach(l=>{i++;NTL[`${k}-${i}`]={kind:"line",src:k,no:i,dev:l[0],iast:l[1],eng:l[2]}}))}
for(const k of ["av","an","ar"])OT[k].names.forEach(r=>{NTL[`${k}-${r[0]}`]={kind:"name",src:k,no:r[0],dev:r[1],iast:r[2],eng:r[3],vsn:r[4]}});

/* ================================================= SHARED TAGS */
/* col: vsn (Vishnu Sahasranama names) · lsn (Lalitha Sahasranama names) · nt (other Narayana texts) · sl (Saundarya Lahari shlokas)
   each person's doc col/<id> = {e:{key:{g:[grahas],p:[professions],o:"other",c:"comment",t:time}|null}} */
const COLS=["vsn","lsn","nt","sl"];
const COLN={vsn:"Vishnu",lsn:"Lalitha",nt:"Narayana texts",sl:"Shlokas"};
const TG={vsn:{},lsn:{},nt:{},sl:{}};      /* TG[col][uid] = {key:entry} */
const PEOPLE={}, PNAME={};          /* self-chosen names; names from the platform */
let db=null,user=null,ME=null,RO=null,LOADED=false,DBSTATE="loading",LOADNOTE="";
const clean=e=>{if(!e||typeof e!=="object")return null;
 const g=Array.isArray(e.g)?e.g.filter(x=>G[x]).slice(0,9):[];
 const p=Array.isArray(e.p)?[...new Set(e.p.filter(x=>PL[x]))].slice(0,40):[];
 const o=typeof e.o==="string"?e.o.trim().slice(0,240):"";
 const c=typeof e.c==="string"?e.c.trim().slice(0,2000):"";
 const t=typeof e.t==="number"?e.t:0;
 return (g.length||p.length||o||c)?{g,p,o,c,t}:null};
const others=s=>String(s||"").split(/[,;\n]/).map(x=>x.trim()).filter(Boolean).slice(0,12);
function tagsFor(col,key){const out=[];for(const uid in TG[col]){const e=TG[col][uid][key];if(e)out.push({uid,...e})}return out.sort((a,b)=>(b.uid===ME)-(a.uid===ME)||b.t-a.t)}
const who=uid=>PNAME[uid]||PEOPLE[uid]||"A classmate";
const youOr=uid=>uid===ME?"You":who(uid);

/* the little mark beside each name: graha glyphs, how many people, and whether you've tagged it */
function tagMark(col,key){
 const ts=tagsFor(col,key);if(!ts.length)return `<span class="tg"><span class="add" aria-hidden="true">+</span><span class="sr-only">Not tagged yet</span></span>`;
 const gs=[...new Set(ts.flatMap(t=>t.g))];const mine=ts.some(t=>t.uid===ME);
 return `<span class="tg${mine?" mine":""}">${gs.map(g=>`<span class="gl" style="--h:${G[g].hue}" title="${G[g].en}">${G[g].gl}</span>`).join("")}<span class="cnt">${ts.length} ${ts.length===1?"tag":"tags"}</span></span>`;
}
function tagSummary(col,key){
 const ts=tagsFor(col,key);if(!ts.length)return `<span class="empty">Not tagged yet</span>`;
 const gc={},pc={},oc={};ts.forEach(t=>{t.g.forEach(g=>gc[g]=(gc[g]||0)+1);t.p.forEach(p=>pc[p]=(pc[p]||0)+1);others(t.o).forEach(o=>{const k=o.toLowerCase();oc[k]=oc[k]||[o,0];oc[k][1]++})});
 const x=n=>n>1?` <span class="k">×${n}</span>`:"";
 return `<div class="tagcell">${Object.entries(gc).sort((a,b)=>b[1]-a[1]).map(([g,n])=>`<span class="p">${gshort(g)}${x(n)}</span>`).join("")}</div>
  <div class="tagcell">${Object.entries(pc).sort((a,b)=>b[1]-a[1]).map(([p,n])=>`<span class="p"><b>${esc(PL[p])}</b>${x(n)}</span>`).join("")}${Object.values(oc).map(([o,n])=>`<span class="p">${esc(o)}${x(n)}</span>`).join("")}</div>`;
}
function refreshMarks(col){
 $$(`[data-tag^="${col}:"]`).forEach(el=>{const key=el.dataset.tag.slice(col.length+1);const m=$(".tg",el);if(m)m.outerHTML=tagMark(col,key);const s=$(".tsum",el.closest("tr")||el.parentElement);if(s&&el.closest("tr"))s.innerHTML=tagSummary(col,key)});
 if(DLG.open&&DLG.col===col)dlgOthers();
 if(typeof REFRESH==="function")REFRESH(col);
 const c=$("#classcount");if(c)c.textContent=classLine();
}
let REFRESH=null;

/* one write at a time per person's document */
const QUEUE={};
function writeEntry(col,key,val){
 const path=col+"/"+ME;
 const p=(QUEUE[path]||Promise.resolve()).catch(()=>{}).then(async()=>{const ref=db.doc(path);const s=await ref.get();
  if(s.exists)await ref.update({e:{[key]:val}});else await ref.set({e:{[key]:val}})});
 QUEUE[path]=p;return p;
}
async function writeName(n){
 const path="people/"+ME;const p=(QUEUE[path]||Promise.resolve()).catch(()=>{}).then(()=>db.doc(path).set({n:String(n).trim().slice(0,60)}));QUEUE[path]=p;return p;
}
const refused=e=>{if(e&&e.code==="invalid_argument"){RO=true;roNotes()}};
function roNotes(){$$(".rohint").forEach(el=>{el.hidden=!RO})}

async function connect(){
 const timer=setTimeout(()=>{if(!LOADED){LOADNOTE="Classmates’ tags can’t be reached yet. Everything else on the page works.";paintState()}},10000);
 try{[db,user]=await Promise.all([claude.use("db"),claude.use("user")])}catch(e){db=null}
 if(!db){clearTimeout(timer);DBSTATE="off";paintState();return}
 if(user){try{ME=await user.id()}catch(e){ME=null}try{const w=await user.can("data.write");if(w===false)RO=true}catch(e){}}
 if(!ME)RO=true;
 DBSTATE="on";paintState();
 let pending=COLS.length+1;
 const done=snap=>{if(!snap.metadata.fromCache&&!LOADED&&--pending<=0){LOADED=true;clearTimeout(timer);LOADNOTE="";paintState()}};
 COLS.forEach(col=>{db.collection(col).onSnapshot(snap=>{const next={};snap.docs.forEach(d=>{const e=d.data()?.e;if(!e||typeof e!=="object")return;const m={};for(const k in e){if(col==="vsn"&&!/^\d+$/.test(k))continue;/* forms outside the thousand are tagged on the Vishnu Avatara site */const c=clean(e[k]);if(c)m[k]=c}next[d.id]=m});TG[col]=next;resolveNames();refreshMarks(col);done(snap)},
  err=>{clearTimeout(timer);LOADNOTE="Classmates’ tags stopped updating. Reopen the page to try again.";paintState()})});
 db.collection("people").onSnapshot(snap=>{snap.docs.forEach(d=>{const n=d.data()?.n;if(typeof n==="string"&&n.trim())PEOPLE[d.id]=n.trim().slice(0,60)});resolveNames();COLS.forEach(refreshMarks);done(snap)},()=>{});
}
let nameTimer=null;
function resolveNames(){clearTimeout(nameTimer);nameTimer=setTimeout(async()=>{if(!user)return;const ids=new Set();COLS.forEach(c=>Object.keys(TG[c]).forEach(u=>ids.add(u)));Object.keys(PEOPLE).forEach(u=>ids.add(u));if(ME)ids.add(ME);
 try{const ps=await user.profiles([...ids]);let ch=false;for(const id in ps){const n=ps[id]?.name||"";if(n&&PNAME[id]!==n){PNAME[id]=n;ch=true}}if(ch){COLS.forEach(refreshMarks)}}catch(e){}},300)}
function paintState(){
 const el=$("#dbstate");if(!el)return;
 let t="";if(DBSTATE==="off")t=window.__webSave?"Tags can’t be saved right now. Reload the page to try again.":"Shared tags aren’t available in this view, so you can read everything but not tag. Open the page signed in to Claude to tag.";
 else if(LOADNOTE)t=LOADNOTE;else if(!LOADED)t="Loading the class’s tags…";
 el.textContent=t;el.hidden=!t;roNotes();
}
const classLine=()=>{const ids=new Set();let n=0;COLS.forEach(c=>{for(const u in TG[c]){const k=Object.keys(TG[c][u]).length;if(k){ids.add(u);n+=k}}});return n?`${n} ${n===1?"tag":"tags"} from ${ids.size} ${ids.size===1?"person":"people"} so far`:"No tags yet. Be the first."};

/* ================================================= TAG DIALOG */
const DLG={open:false,col:"",key:""};
function itemHead(col,key){
 if(col==="vsn"){const r=NAMES[+key-1];return {no:`Sahasranama · name ${r[0]} · shloka ${r[6]}`,title:`<span class="dev">${esc(r[1])}</span> · ${esc(r[2])}`,mean:r[5],m:mantras(r[3],r[4]),n:r[0],row:r}}
 if(col==="lsn"){const r=LNAMES[+key-1];return {no:`Lalitha Sahasranama · name ${r[0]} · shloka ${r[6]}`,title:`<span class="dev">${esc(r[1])}</span> · ${esc(r[2])}`,mean:r[5],m:mantras(r[3],r[4],true),row:r,col}}
 if(col==="nt"){const x=NTL[key];const T=OT[x.src];
  if(x.kind==="name"){const [dd,di]=dativeOf(x.dev,x.iast);return {no:`${T.title} · ${x.no}`,title:`<span class="dev">${esc(x.dev)}</span>`,mean:x.eng,m:mantras(dd,di),self:true}}
  return {no:`${T.title} · line ${x.no}`,title:`<span class="dev">${esc(x.dev)}</span>`,sub:x.iast,mean:x.eng}}
 const v=slBy(+key);return {no:`Saundarya Lahari · shloka ${key}`,title:`<span class="dev">${esc(slFirst(+key))}</span>`,sub:v?`${v.y.split(" — ")[0]} yantra · ${v.r}`:"",mean:(typeof MEAN!=="undefined"&&MEAN[+key])||""}
}
function avBlock(a){
 return `<div class="avb"><p class="label">Avatara</p><p class="avl"><b>${avName(a[1])}</b> <span class="muted small">· ${CONFN[a[2]]}</span><span class="sep">and</span>${avName(a[3])} <span class="muted small">· ${CONFN[a[4]]}</span></p>
 <p class="label">Work it moves toward</p><p class="avw">${esc(a[11])}</p>
 <details><summary class="linkbtn">Why these avataras</summary><p><b>${esc(a[1])}.</b> ${esc(a[6])} <span class="muted small">${esc(a[7])}</span></p><p><b>${esc(a[3])}.</b> ${esc(a[8])} <span class="muted small">${esc(a[9])}</span></p><p class="small muted">${esc(a[10])}${a[13]?". "+esc(a[13]):""}</p></details></div>`}
function openTag(col,key){
 const d=$("#dlg");const h=itemHead(col,key);DLG.open=true;DLG.col=col;DLG.key=key;
 const mine=TG[col][ME]?.[key]||{g:[],p:[],o:"",c:""};
 const canTag=DBSTATE==="on"&&ME&&!RO;
 const mlist=h.m?`<ul class="mantras">${h.m.map((f,i)=>`<li><span class="k">${esc(f.k)}</span><span class="dv">${esc(f.d)}</span><span class="ia">${esc(f.r)}</span></li>`).join("")}</ul>${h.n===50&&!h.col?`<p class="note">Popularly chanted as <span class="dev">ॐ नमो भगवते विश्वकर्माय</span> (Om Namo Bhagavate Vishvakarmaya). By grammar the form is विश्वकर्मणे, as above.</p>`:""}${h.row?chkLine(h.row,h.col):`<p class="small muted">Built from the name by rule, as an AI draft. Please confirm with the teacher before chanting.</p>`}`:"";
 d.innerHTML=`<div class="dh"><p class="label">${esc(h.no)}</p><h2>${h.title}</h2>${h.sub?`<p class="muted" style="margin:0">${esc(h.sub)}</p>`:""}${h.mean?`<p style="margin:var(--s2) 0 0">${esc(h.mean)}</p>`:""}${col==="vsn"&&AVN[h.n]?avBlock(AVN[h.n]):""}${mlist?`<details style="margin-top:var(--s3)"><summary class="linkbtn">Mantra forms</summary>${mlist}</details>`:""}<button class="x" type="button" aria-label="Close">×</button></div>
 <div class="db">
  ${canTag?`<form id="tform"><h3 style="margin-top:0">Your tags</h3>
   <p class="label">Graha energy</p><div class="gpicks">${GK.map(g=>`<button type="button" data-g="${g}" style="--h:${G[g].hue}" aria-pressed="${mine.g.includes(g)}"><span class="gl" aria-hidden="true">${G[g].gl}</span>${G[g].en}</button>`).join("")}</div>
   <p class="label" style="margin-top:var(--s5)">${col==="sl"?"Career skills, professions and activities":"Professions and activities"}</p>
   <div class="chosen" id="chosen"></div>
   <input type="search" id="psearch" placeholder="Find a profession, e.g. civil, surgeon, weight loss" aria-label="Find a profession" style="width:100%">
   <div class="plist" id="plist"></div>
   <p class="small muted" style="margin:var(--s2) 0 0">The list was drafted by Claude. Anything missing goes in the box below.</p>
   <label style="display:flex;flex-direction:column;margin-top:var(--s4)"><span class="label">Other professions, comma separated</span><input type="text" id="pother" maxlength="240" value="${esc(mine.o)}"></label>
   <label style="display:flex;flex-direction:column;margin-top:var(--s4)"><span class="label">Comment</span><textarea id="pcom" maxlength="2000" rows="3" placeholder="Why this name fits, what the teacher said, an example from a chart">${esc(mine.c)}</textarea></label>
   <div class="actions"><button class="btn" type="submit">Save</button><button class="btn ghost" type="button" id="tdel"${TG[col][ME]?.[key]?"":" hidden"}>Delete my entry</button><span class="msg" id="tmsg" role="status"></span></div></form>`
  :`<p class="ro">${DBSTATE!=="on"?"Shared tags aren’t available in this view.":"You can read the class’s tags here. Adding your own needs Contributor access to this page."}</p>`}
  <h3>Everyone’s tags</h3><div id="others"></div>
 </div>`;
 d.style.setProperty("--h",mine.g[0]?G[mine.g[0]].hue:"var(--accent)");
 $(".x",d).onclick=()=>d.close();
 dlgOthers();
 if(canTag){
  const chosen=new Set(mine.p);
  const paintChosen=()=>{$("#chosen",d).innerHTML=[...chosen].map(p=>`<span class="chip">${esc(PL[p])}<button type="button" data-rm="${p}" aria-label="Remove ${esc(PL[p])}">×</button></span>`).join("")||`<span class="small muted">None chosen yet</span>`};
  const paintList=()=>{const q=$("#psearch",d).value.trim().toLowerCase();
   $("#plist",d).innerHTML=window.PROF.map(([grp,list])=>{const hit=list.filter(([id,l])=>!q||l.toLowerCase().includes(q)||grp.toLowerCase().includes(q));return hit.length?`<div class="pg">${esc(grp)}</div>`+hit.map(([id,l])=>`<label><input type="checkbox" value="${id}"${chosen.has(id)?" checked":""}>${esc(l)}</label>`).join(""):""}).join("")||`<p class="small muted">Nothing matches. Type it under Other.</p>`};
  paintChosen();paintList();
  $("#psearch",d).oninput=paintList;
  $("#plist",d).onchange=e=>{const id=e.target.value;if(e.target.checked)chosen.add(id);else chosen.delete(id);paintChosen()};
  $("#chosen",d).onclick=e=>{const b=e.target.closest("[data-rm]");if(!b)return;chosen.delete(b.dataset.rm);paintChosen();paintList()};
  $(".gpicks",d).onclick=e=>{const b=e.target.closest("[data-g]");if(!b)return;b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true")};
  const msg=$("#tmsg",d);
  $("#tform",d).onsubmit=async e=>{e.preventDefault();
   const val={g:$$(".gpicks [aria-pressed=true]",d).map(b=>b.dataset.g),p:[...chosen],o:$("#pother",d).value.trim(),c:$("#pcom",d).value.trim(),t:Date.now()};
   const c=clean(val);msg.className="msg";msg.textContent="Saving…";
   try{await writeEntry(col,key,c);msg.textContent=c?(window.__shared?"Saved. The class can see it now.":"Saved in this browser."):"Nothing to save, so your tags were cleared.";$("#tdel",d).hidden=!c;if(!c)return}
   catch(err){refused(err);msg.className="msg err";msg.textContent=err&&err.code==="invalid_argument"?"This page is read-only for you. Ask for Contributor access to add tags.":err&&err.code==="quota_exceeded"?"The page’s store is full, so this couldn’t be saved.":"That didn’t save. Please try again."}};
  $("#tdel",d).onclick=()=>deleteMine(d);
 }
 if(!d.open)d.showModal();
}
/* delete your own entry on the open name or verse: from the page, this browser and the class database */
async function deleteMine(d){
 const msg=$("#tmsg",d),col=DLG.col,key=DLG.key;
 if(!confirm("Delete your entry on this one? Classmates’ entries stay."))return;
 msg.className="msg";msg.textContent="Deleting…";
 try{await writeEntry(col,key,null);
  $$(".gpicks [aria-pressed=true]",d).forEach(b=>b.setAttribute("aria-pressed","false"));
  const po=$("#pother",d),pc=$("#pcom",d);if(po)po.value="";if(pc)pc.value="";
  $$("#plist input:checked",d).forEach(i=>{i.checked=false;i.dispatchEvent(new Event("change",{bubbles:true}))});
  $("#tdel",d).hidden=true;msg.textContent="Your entry is deleted."}
 catch(err){refused(err);msg.className="msg err";msg.textContent="That didn’t go through. Please try again."}
}
document.addEventListener("click",e=>{if(!e.target.closest(".delmine"))return;const d=e.target.closest("dialog");if(d)deleteMine(d)});
function dlgOthers(){
 const el=$("#others");if(!el)return;const ts=tagsFor(DLG.col,DLG.key);
 el.innerHTML=ts.length?`<ul class="others">${ts.map(t=>`<li><span class="by">${esc(youOr(t.uid))}</span> <span class="muted small">${t.t?esc(new Date(t.t).toLocaleDateString(undefined,{day:"numeric",month:"short"})):""}</span>${t.uid===ME&&DBSTATE==="on"&&!RO?` <button class="linkbtn small delmine" type="button">Delete</button>`:""}
  <div>${t.g.map(g=>gshort(g)).join(" ")}${t.g.length&&(t.p.length||t.o)?" · ":""}${[...t.p.map(p=>esc(PL[p])),...others(t.o).map(esc)].join(", ")}</div>${t.c?`<p class="c">${esc(t.c)}</p>`:""}</li>`).join("")}</ul>`:`<p class="empty">No one has tagged this yet.</p>`;
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-tag]");if(!b)return;e.preventDefault();const i=b.dataset.tag.indexOf(":");openTag(b.dataset.tag.slice(0,i),b.dataset.tag.slice(i+1))});

/* ================================================= SMALL PIECES */
const sec=(title,note,body)=>`<section class="sec"><header><h2>${title}</h2>${note?`<p>${note}</p>`:""}</header><div class="body">${body}</div></section>`;
const ph=(label,title,lede)=>`<header class="ph"><p class="label">${label}</p><h1>${title}</h1>${lede?`<p class="lede">${lede}</p>`:""}</header>`;
const stateBar=`<p class="note" id="dbstate" hidden></p><p class="ro rohint" hidden>You can read the class’s tags. Adding your own needs Contributor access to this page.</p>`;
function nameRow(r,col="vsn"){return `<li><button class="nrow" type="button" data-tag="${col}:${r[0]}"><span class="no">${r[0]}</span><span class="nm"><span class="dv" lang="sa">${esc(r[1])}</span><span class="ia">${esc(r[2])}</span></span>${r[5]?`<span class="mn">${esc(r[5])}</span>`:`<span class="mn"></span>`}${tagMark(col,String(r[0]))}</button></li>`}
const verseHTML=(d,i)=>`<p class="sk"><span class="dvn" lang="sa">${esc(d)}</span><span class="rom" lang="sa-Latn">${esc(i)}</span></p>`;

/* ================================================= VIEWS */
const VIEWS={};
const NAV=[["home","Home"],["mks","MKS"],["debilitation","Debilitation"],null,["vsn","Vishnu"],["names","Vishnu names"],["avatara","By avatara"],["lsn","Lalitha"],["lnames","Lalitha names"],["narayana","Narayana texts"],["sl","Saundarya Lahari"],null,["professions","By profession"],["skills","By skill"],["class","Class"]];

VIEWS.home=()=>`
<section class="hero"><div><p class="label">Dasamsa · Avatara · Mahavidya</p><h1>D10 <em>Remedies</em></h1>
 <p class="lede">Four things to look at in a career chart. Where a graha dies in the D10, where it falls, what moves the person to work, and what gives them the skill for it. Motivation comes from Vishnu’s names; skill from the Saundarya Lahari.</p></div>
 <figure>${mandala(300)}<figcaption class="label" style="margin-top:var(--s2)">Each graha with its avatar · tap to see its names</figcaption></figure></section>
<div class="aspects">
 <a href="#mks"><span class="num">I</span><h2>Marana Karaka Sthana</h2><p>The house where a graha’s significations die. In the D10, judged from the Atmakaraka first.</p></a>
 <a href="#debilitation"><span class="num">II</span><h2>Debilitation</h2><p>Where a graha falls, and how Neecha Bhanga lifts it.</p></a>
 <a href="#vsn"><span class="num">III</span><h2>Motivation</h2><p>The avatar of a graha is the right inspiration. Every one of Vishnu’s thousand names can be tagged with the graha and the work it moves a person toward.</p></a>
 <a href="#sl"><span class="num">IV</span><h2>Skill</h2><p>The Mahavidya of a graha is the knowledge. A full Mahavidya sadhana isn’t for everyone, so we chant her as a stotram: a Saundarya Lahari shloka.</p></a>
</div>
${sec("Why motivation first","",`<p class="callout">“In my opinion, motivation is very much important, because once a person is correctly motivated, they develop some or the other skill. It is very rare that you are motivated to do something but you are not able to get success in it. You will get some success if you are motivated correctly.”</p><p class="muted" style="margin-top:var(--s3)">— Deivyanshuu</p>`)}
${sec("Avatar and Mahavidya of each graha","From the class slide on the Dasa Avatara and the Mahavidyas in the D10.",`
 <p>Each graha in the D10 has a Mahavidya side (higher knowledge) and an Avatara side (right inspiration). A well-placed graha gives both. So ask two things. Does the person have the skill for the work? Are they using it for the right purpose?</p>
 <div class="table"><table class="cards"><thead><tr><th>Graha</th><th>Avatar · motivation</th><th>Mahavidya · skill</th><th>MKS house</th><th>Debilitated at</th></tr></thead><tbody>
 ${GK.map(id=>{const g=G[id];return `<tr><td data-l="Graha"><a href="#names/${id}">${gmark(id)}</a></td><td data-l="Avatar"><a href="#avatara/${id}">${g.av}</a></td><td data-l="Mahavidya">${g.mv}</td><td data-l="MKS">${ord(g.mks)}${g.d10!==g.mks?` · ${ord(g.d10)} in the D10`:""}</td><td data-l="Debilitated">${g.deb||"—"}</td></tr>`}).join("")}
 <tr><td data-l="Graha"><b>Lagna</b></td><td data-l="Avatar"><a href="#avatara/Kalki">Kalki</a></td><td data-l="Mahavidya">Bhairavi</td><td></td><td></td></tr></tbody></table></div>`)}
${sec("How the class fills this in","Nothing here is pre-tagged.",`
 <ol class="steps"><li>Open the <a href="#vsn">Vishnu Sahasranama</a>, the <a href="#lsn">Lalitha Sahasranama</a> or the <a href="#sl">Saundarya Lahari</a> and tap any name or shloka.</li><li>Pick the graha energy you feel in it, the professions or activities it would motivate or give skill for, and add a comment.</li><li>Save. Your tags stay in this browser until you press Display to my classmates. Then everyone sees them, and the tables <a href="#professions">by profession</a> and <a href="#skills">by skill</a> build themselves.</li></ol>
 <p class="note" id="classcount">${classLine()}</p>
 <p class="small muted">Name meanings follow Swami Krishnananda’s rendering of Adi Shankara’s commentary. The mantra forms, the English of the verses that carry no names, and the professions list are AI drafts made for this page and are marked where they appear. Please check them with the teacher.</p>`)}`;

/* ---------- MKS ---------- */
const MKS_SITE={surya:["Health, status, dharma and the soul suffer; trouble from the government or the father.","Excessive ego (Indra dosha); an insensitive, dictatorial attitude."],
 chandra:["Health and longevity are hit, the mother may suffer, the mind decays.","The adharma of ignoring one’s own health."],
 mangala:["Trouble in relationships and partnerships, with a younger sibling, with land, and with enemies.","Violent behaviour with a partner."],
 budha:["In the 4th: no contentment, difficulty expressing emotions, property issues. In the 7th: marital disharmony.","In the 4th: financial dishonesty with family. In the 7th: promiscuous conduct."],
 guru:["Problems with children, younger siblings or money; difficulty following dharma.","Misuse of knowledge, religious fanaticism, not caring enough for children."],
 shukra:["Relationship issues, jealousy, health troubles, blocked creativity.","Marital duties ignored; pain caused to a partner."],
 shani:["Chronic health issues, loss of clarity, low self-confidence, distraction.","Too little or too much discipline, a restricting attitude, irrational behaviour with those in power, unethical conduct."],
 rahu:["Out of line with dharma; problems with authorities; difficulties for the father; fear of defamation; doubts about oneself, the Guru and the practice.","Being a fake guru or teacher; manipulating the father, the Guru or dharma."],
 ketu:["Finds it hard to detach, so more suffering; lack of motivation; a difficult relationship with the mother.","Misuse of occult practices such as Jyotisha and healing."]};
const SEV=["budha","surya","shani","guru","chandra","mangala","shukra","rahu","ketu"];
const D10MKS=[
 ["budha","Mercury in MKS · mainly the 4th of the D10","Problem-solving intelligence dies in the workspace itself.",[
  ["The worst career maraka","It kills motivation and makes a person rigid; they crash emotionally with financial setbacks, especially when judged from the Atmakaraka.",["Death of the motivation to earn money.","Loss of flexibility in the career.","Easily demotivated by losses.","A burning inner urge for business, but destiny pushes to a job, or makes business very hard to sustain."]],
  ["At work","",["The office feels mentally suffocating: too much noise, politics, or sheer boredom.","Hard to focus and learn there; training doesn’t stick."]],
  ["Career effects","",["Frequent change of office, location or department, because “I don’t like this place”.","Misuse of intellect in the office: gossip, over-analysis of colleagues, overthinking instead of doing."]],
  ["Higher use","Very good when Mercurial work is done from home or a private space.",["Writing, online work, freelance coding, remote consulting, tuition from home.","If the 4th lord is strong, designing or improving workspaces for others: Vastu, interiors, facilities."]]]],
 ["surya","Surya in MKS · the 12th of the D10","“King without a kingdom.” Ego and authority feel exiled from work.",[
  ["Pattern","",["Lack of opportunities.","Short-lived Rajayogas (from the Lagna).","Government jobs or trouble with authority.","Sun in MKS with Rahu: opportunities are delayed further, and what looks like a big chance can hurt.","Sun 10th from the AL but 12th from the Lagna: the world keeps offering opportunities, but the person knows they can’t carry them all and is afraid to expand."]],
  ["Getting a job and being seen","Trouble getting a job: long gaps, repeated rejections, over-qualified but under-placed. Bosses don’t see the person; others get the credit for good work.",[]],
  ["Attitude to work","Strong inner pride that the outer position doesn’t match; a chronic feeling of being under-used. “I’m too big for this place”, yet no other throne, which leads to long leaves, sudden resignations and wanting to run away.",[]],
  ["Typical events","Forced breaks: sabbaticals, health issues, foreign relocations that disrupt the career; office politics that push the person out or into back-office roles.",[]],
  ["Higher use","When spiritualised, very good for selfless work: an NGO, seva, advisory roles with no outer title. It works well when the person avoids ego-driven positions and accepts leading from behind the scenes.",[]]]],
 ["shani","Shani in MKS · the 1st of the D10","The self-image as a worker dies; karmic fatigue.",[
  ["Self-concept at work","",["Feels crushed by responsibility, or rejects all of it.","Either the over-work martyr (“only I work, the others are lazy”) or the chronic procrastinator (“I can’t, it’s too much”)."]],
  ["Career stability","The 1st of the D10 is “I as a professional”. Saturn in MKS here gives:",["Late clarity about what they actually want to do.","Repeated starts and stops: long phases of unemployment or under-employment."]],
  ["Behaviour","",["A negative identity can form: the cynic, the complainer, the fatalist at work.","Resistance to structure and discipline, ironically from the planet that demands it."]],
  ["Higher use","When Saturn is dignified by sign or supported by Jupiter:",["Great karmic maturity: after many struggles, a solid, realistic worker and a guide to juniors.","Excellent in roles that carry other people’s burdens: compliance, quality control, audit, labour issues, difficult long-term projects."]]]],
 ["guru","Guru in MKS · the 3rd of the D10","Wisdom dies in the realm of initiative and short efforts.",[
  ["Initiative","The 3rd is courage, enterprise, starting new things. Jupiter here fears taking initiative: “What if it fails? What if it’s not right?” Paralysis by over-ethics.",[]],
  ["Teaching and consulting","Guru is the karaka for teaching, mentoring and guidance. In MKS in the 3rd:",["Struggles to market their knowledge.","Excellent ideas, but no follow-through on writing, courses or consulting offers."]],
  ["Career pattern","",["Many half-started projects: half-written books, unfinished certifications.","Can end up the silent wise person in the office whom nobody knows."]],
  ["Higher use","Best in roles where others invite them to speak (the 3rd is invitations and communication): an internal mentor, an internal knowledge bank. Needs support from the 10th or 5th lord to push them on stage or into initiatives.",[]]]]];
VIEWS.mks=()=>`${ph("Aspect one","Marana Karaka Sthana","The house where a graha’s karakatva, its significations, die. In the D10 it shows the part of the career that keeps failing until the graha is helped.")}
${sec("The houses","",`<div class="table"><table class="cards"><thead><tr><th>Graha</th><th>MKS house</th><th>In the D10</th><th>Severity in the D10</th></tr></thead><tbody>
 ${GK.map(id=>`<tr><td data-l="Graha">${gmark(id)}</td><td data-l="MKS house">${ord(G[id].mks)}</td><td data-l="In the D10">${ord(G[id].d10)}${G[id].d10!==G[id].mks?" (class slide)":""}</td><td data-l="Severity">${id==="ketu"?SEV.indexOf("rahu")+1:SEV.indexOf(id)+1} of 8</td></tr>`).join("")}</tbody></table></div>
 <p class="small muted">The class slides take Mercury’s MKS in the D10 mainly in the 4th, and Ketu’s in the 2nd.</p>`)}
${sec("Judging MKS in the D10","Three references, in order of weight.",`<ol class="steps">
 <li><span><b>The Atmakaraka of the D1, placed in the D10.</b> Treat it as the lagna and see which grahas fall in their MKS houses from it. A graha in MKS from the AK is very serious for the career.</span></li>
 <li><span><b>The Arudha Lagna of the D10.</b> See which grahas are in MKS from it.</span></li>
 <li><span><b>The D10 lagna itself.</b></span></li></ol>
 <p><b>Severity in the D10:</b> ${SEV.slice(0,7).map(id=>G[id].en).join(" › ")} › Rahu and Ketu, the lightest.</p>`)}
<div class="parthead"><p class="label">From the class slides</p><h2>The four that hurt a career most</h2><p class="muted">Each with its higher use, the way the same graha can still serve.</p></div>
${D10MKS.map(([id,t,lead,parts])=>`<section class="sec" id="mks-${id}"><header><h2 style="color:${G[id].hue}"><span aria-hidden="true">${G[id].gl}</span> ${esc(t.split(" · ")[0])}</h2><p>${esc(t.split(" · ")[1])}</p></header><div class="body">
 <p class="callout" style="margin-bottom:var(--s5)">${esc(lead)}</p>
 ${parts.map(([h,p,l])=>`<h3 style="margin:var(--s5) 0 var(--s2)">${esc(h)}</h3>${p?`<p>${esc(p)}</p>`:""}${l.length?`<ul class="rules">${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}`).join("")}
 <p class="small" style="margin-top:var(--s4)">Motivation: <a href="#names/${id}">names tagged ${G[id].en}</a> · ${G[id].av}. Skill: <a href="#skills/${id}">shlokas tagged ${G[id].en}</a> · ${G[id].mv}.</p></div></section>`).join("")}
${sec("Every graha in MKS","From your Jyotish Remedies site: what goes wrong, and the karma behind it.",`<div class="table"><table class="cards"><thead><tr><th>Graha</th><th>What suffers</th><th>The karma behind it</th></tr></thead><tbody>
 ${GK.map(id=>`<tr><td data-l="Graha">${gmark(id)}<br><span class="muted small">${ord(G[id].mks)} house</span></td><td data-l="What suffers">${esc(MKS_SITE[id][0])}</td><td data-l="Karma">${esc(MKS_SITE[id][1])}</td></tr>`).join("")}</tbody></table></div>`)}
${sec("Remedies","From your Jyotish Remedies site.",`<ul class="rules">
 <li>Rudra Puja serves every graha in MKS. Shiva Manasa Puja can be done in its place.</li>
 <li>If the house lord or the karaka is in a kendra or trikona, the house is saved: pray to that lord’s devata.</li>
 <li>Otherwise the Vishnu avatar of the MKS graha saves it: ${GK.map(id=>`${G[id].en}, ${G[id].av}`).join("; ")}.</li>
 <li>In its own sign or in parivartana, Shiva saves it. Exalted or in other signs, its form of Vishnu.</li>
 <li>A drishti from a graha in its own sign or exalted saves the house; Jupiter’s drishti eases it.</li>
 <li>For the Moon, the nakshatra lord helps.</li></ul>
 <p class="note">For the career, add the graha’s motivation and skill: chant the names the class has tagged with its energy, and its shloka of the Saundarya Lahari.</p>`)}`;

/* ---------- debilitation ---------- */
const DEB=[["surya","Libra","Venus","Saturn","Mars (lord of Aries)"],["chandra","Scorpio","Mars","none","Venus (lord of Taurus)"],["mangala","Cancer","Moon","Jupiter","Saturn (lord of Capricorn)"],["budha","Pisces","Jupiter","Venus","Mercury itself (lord of Virgo)"],["guru","Capricorn","Saturn","Mars","Moon (lord of Cancer)"],["shukra","Virgo","Mercury","Mercury","Jupiter (lord of Pisces)"],["shani","Aries","Mars","Sun","Venus (lord of Libra)"]];
VIEWS.debilitation=()=>`${ph("Aspect two","Debilitation","Where a graha falls: its sign of neecha. In the D10 the question is whether the fall is cancelled, and how to lift it.")}
${sec("Where each graha falls","With the three grahas that can cancel the fall.",`<div class="table"><table class="cards"><thead><tr><th>Graha</th><th>Debilitated</th><th>Exalted</th><th>Lord of that sign</th><th>Exalted in that sign</th><th>Lord of its exaltation sign</th></tr></thead><tbody>
 ${DEB.map(([id,s,l,x,e])=>`<tr><td data-l="Graha">${gmark(id)}</td><td data-l="Debilitated">${G[id].deb}</td><td data-l="Exalted">${G[id].ex}</td><td data-l="Lord of that sign">${l}</td><td data-l="Exalted there">${x}</td><td data-l="Exaltation lord">${e}</td></tr>`).join("")}</tbody></table></div>
 <p class="small muted">The last three columns are the Neecha Bhanga grahas, worked out from the signs.</p>`)}
${sec("Neecha Bhanga","From your Jyotish Remedies site.",`<ul class="rules">
 <li>Exalted in the D9: Vishnu revives it. In its own sign in the D9: Shiva revives it.</li>
 <li>A Bhanga graha (the three in the table) in a kendra from the Lagna revives it. In a kendra from the Moon, chant that graha’s mantra.</li>
 <li>In parivartana with a graha in a kendra or trikona: chant the helping graha’s mantras.</li></ul>`)}
${sec("In the D10","From the class slides.",`<ul class="rules">
 <li>Exalted or debilitated grahas in the D10 are linked with wealth; in a kendra, with money. A debilitated benefic brings stress. In the 8th, money comes after retirement.</li>
 <li>Mercury fallen, combust or in MKS in the D10 is a reason to stay in a job rather than start a business.</li>
 <li>A fall from a height: Saturn in the 10th of the D1, Ketu in the 10th of the D10, or debilitated key lords.</li></ul>
 <p class="note">A debilitated graha still has its avatar and its Mahavidya. The Avatar gives back the right reason to work; the Mahavidya gives back the knowledge. See the <a href="#names">names</a> and <a href="#skills">shlokas</a> the class has tagged for that graha.</p>`)}`;

/* ---------- Vishnu Sahasranama, shloka by shloka ---------- */
function shlokaView(col,head,note){
 const T=TXT[col],SX=T.secs,NX=T.names;
 const stot=SX.find(s=>s.k==="stotram");
 const nums=stot.v.filter(v=>v.n).map(v=>v.n);
 const block=(s,v,i)=>{
  if(v.n){const names=v.r?NX.slice(v.r[0]-1,v.r[1]):[];
   return `<div class="vblock" id="v-${v.n}"><div class="vn">${v.n}<small>Shloka</small></div><div><div class="verse">${verseHTML(v.d,v.i)}${v.t?`<p class="mean">${esc(v.t)} <span class="small">· AI draft</span></p>`:""}</div>
   ${names.length?`<p class="label" style="margin-top:var(--s4)">${col==="vsn"?"Meaning, name by name":"Name by name"} · names ${v.r[0]}–${v.r[1]}</p><ul class="names${col==="vsn"?"":" nomean"}">${names.map(r=>nameRow(r,col)).join("")}</ul>`:""}</div></div>`}
  return `<div class="vblock plain"><div class="vn"></div><div class="verse">${verseHTML(v.d,v.i)}${v.t?`<p class="mean">${esc(v.t)} <span class="small">· AI draft</span></p>`:""}</div></div>`};
 return `${head}
 ${stateBar}
 <nav class="toc" aria-label="Go to a shloka"><span class="lbl">Shloka</span>${nums.map(n=>`<a href="#${col}/${n}">${n}</a>`).join("")}</nav>
 <p class="small muted">${note}</p>
 ${SX.map(s=>`<div class="parthead" id="s-${s.k}"><p class="label dev">${esc(s.sa)}</p><h2>${esc(s.title)}</h2></div>${s.v.map((v,i)=>block(s,v,i)).join("")}`).join("")}`;
}
VIEWS.vsn=()=>shlokaView("vsn",ph("Aspect three · motivation","Sri Vishnu Sahasranama","Bhishma’s thousand names of Vishnu, from the Anushasana Parva of the Mahabharata. The full text, shloka by shloka. Tap any name to tag the graha energy and the work it would motivate."),
 "The English of the opening, the meditation and the closing verses is an AI draft (Claude) for checking. Name meanings follow Swami Krishnananda, after Adi Shankara.");
VIEWS.lsn=()=>shlokaView("lsn",ph("Names to tag","Sri Lalitha Sahasranama","The thousand names of Lalitha, from the Brahmanda Purana, as Hayagriva taught them to Agastya. The full text, shloka by shloka. Tap any name to tag the graha energy and the work it would motivate."),
 `Sanskrit only. The source gives no meanings, so none are shown, and nothing here is AI-written. Each name’s mantra is in <a href="#lnames">Lalitha names</a>.`);

/* ---------- names and mantras: the big table ---------- */
const NFS={vsn:{q:"",g:"",p:"",only:"",lim:150},lsn:{q:"",g:"",p:"",only:"",lim:150}};
let NCOL="vsn",NF=NFS.vsn;
VIEWS.names=arg=>namesView("vsn",arg);
VIEWS.lnames=arg=>namesView("lsn",arg);
function namesView(col,arg){
 NCOL=col;NF=NFS[col];const T=TXT[col];
 if(arg&&G[arg])NF.g=arg;
 setTimeout(()=>{const f=$("#nf");if(!f)return;
  const go=()=>{NF.q=$("#nq").value.trim().toLowerCase();NF.g=$("#ng").value;NF.p=$("#np").value;NF.only=$("#no").value;NF.lim=150;paintNames()};
  let t;$("#nq").oninput=()=>{clearTimeout(t);t=setTimeout(go,180)};f.onchange=go;
  REFRESH=c=>{if(c===NCOL)paintNames(true)};paintNames()},0);
 return `${col==="vsn"?ph("Motivation","Vishnu names and mantras","All thousand names in one table, with a mantra for each and the class’s tags. Filter by graha or profession to see which names the class has found for that work."):ph("Names to tag","Lalitha names and mantras","All thousand names of the Lalitha Sahasranama in one table, with the namavali mantra for each and the class’s tags. Filter by graha or profession to see which names the class has found for that work.")}
 ${stateBar}
 <form class="filters" id="nf" onsubmit="return false"><label><span class="label">Search</span><input type="search" id="nq" placeholder="${col==="vsn"?"Name, meaning, number or profession":"Name, number or profession"}" value="${esc(NF.q)}"></label>
 <label><span class="label">Graha</span><select id="ng"><option value="">All grahas</option>${GK.map(g=>`<option value="${g}"${NF.g===g?" selected":""}>${G[g].gl} ${G[g].en} · ${G[g].av}</option>`).join("")}</select></label>
 <label><span class="label">Profession</span><select id="np"><option value="">All professions</option>${window.PROF.map(([grp,l])=>`<optgroup label="${esc(grp)}">${l.map(([id,x])=>`<option value="${id}"${NF.p===id?" selected":""}>${esc(x)}</option>`).join("")}</optgroup>`).join("")}</select></label>
 <label><span class="label">Show</span><select id="no"><option value="">Every name</option><option value="t"${NF.only==="t"?" selected":""}>Tagged by anyone</option><option value="u"${NF.only==="u"?" selected":""}>Not tagged yet</option><option value="m"${NF.only==="m"?" selected":""}>Tagged by me</option></select></label>
 <span class="count" id="ncount"></span></form>
 <p class="small muted">${col==="vsn"?"Mantra: the namavali form ॐ … नमः, each name compared with Drik Panchang’s published 1000-name list. ✓ checked, ✎ corrected here, ? sources differ. Tap a row for the Namo Bhagavate form and the check.":"Mantra: the namavali form ॐ … नमः, each name compared with two published 1000-name lists (Sanskrit Documents and HinduPad) and checked by grammar. ✓ checked, ✎ corrected here, ? not settled. Tap a row for the note on it."}</p>
 <div class="table"><table class="cards${col==="vsn"?"":" nomean"}"><thead class="sticky"><tr><th>No.</th><th>Name</th>${col==="vsn"?"<th>Meaning</th>":""}<th>Mantra</th><th>Class tags</th></tr></thead><tbody id="nt"></tbody></table></div>
 <p style="margin-top:var(--s4)"><button class="btn ghost" type="button" id="nmore" hidden>Show more</button></p>`;
}
function nameMatches(r){
 const k=String(r[0]),ts=tagsFor(NCOL,k);
 if(NF.g&&!ts.some(t=>t.g.includes(NF.g)))return false;
 if(NF.p&&!ts.some(t=>t.p.includes(NF.p)))return false;
 if(NF.only==="t"&&!ts.length)return false;if(NF.only==="u"&&ts.length)return false;if(NF.only==="m"&&!ts.some(t=>t.uid===ME))return false;
 if(NF.q){const hay=[r[0],r[1],r[2],plain(r[2]),r[5],...ts.flatMap(t=>[...t.p.map(p=>PL[p]),t.o,t.c])].join(" ").toLowerCase();if(!hay.includes(NF.q))return false}
 return true;
}
function paintNames(){
 const tb=$("#nt");if(!tb)return;const col=NCOL,rows=TXT[col].names.filter(nameMatches),lal=col==="lsn";
 $("#ncount").textContent=`${rows.length} of 1000`;
 tb.innerHTML=rows.slice(0,NF.lim).map(r=>{const m=mantras(r[3],r[4],lal)[0];const mk=r[7]==="c"?" ✎":r[7]==="u"?" ?":" ✓";return `<tr><td class="num" data-l="No.">${r[0]}</td><td data-l="Name"><span class="dev" lang="sa">${esc(r[1])}</span><br><i class="muted">${esc(r[2])}</i></td>${lal?"":`<td data-l="Meaning">${esc(r[5])}</td>`}<td class="mtx" data-l="Mantra"><span class="dv">${esc(m.d)}<span class="chkm chk-${r[7]}" title="${esc(CHK(col).key[r[7]]||"")}">${mk}</span></span><span class="ia">${esc(m.r)}</span>${lal&&r[8]?`<span class="small muted">${esc(r[8])}</span>`:""}</td><td data-l="Tags"><div class="tsum">${tagSummary(col,String(r[0]))}</div><button class="linkbtn small" type="button" data-tag="${col}:${r[0]}">${tagsFor(col,String(r[0])).some(t=>t.uid===ME)?"Edit my tags":"Tag this name"}</button></td></tr>`}).join("")||`<tr><td colspan="${lal?4:5}" class="empty">${NF.g||NF.p||NF.only?"No names have these tags yet. Tag a name and it will show here.":"No name matches."}</td></tr>`;
 const more=$("#nmore");more.hidden=rows.length<=NF.lim;more.textContent=`Show more (${rows.length-NF.lim} left)`;more.onclick=()=>{NF.lim+=300;paintNames()};
}

/* ---------- names by avatara ---------- */
const AF={av:"",s:"p"};
VIEWS.avatara=arg=>{
 if(arg)AF.av=G[arg]?G[arg].av:AVL.includes(arg)?arg:AF.av;
 if(!AF.av)AF.av="Rama";
 setTimeout(()=>{const f=$("#af");if(!f)return;f.onchange=()=>{AF.av=$("#aav").value;AF.s=$("#as").value;paintAv()};paintAv()},0);
 return `${ph("Motivation","Vishnu names by avatara","Each of the thousand names linked to a primary and a second avatara, with the work its chanting can move a person toward. Pick the avatar of the graha you are working with.")}
 <form class="filters" id="af" onsubmit="return false"><label><span class="label">Avatara</span><select id="aav">${AVL.map(a=>{const g=avG(a);return `<option value="${a}"${AF.av===a?" selected":""}>${a}${g?" · "+G[g].en:a==="Kalki"?" · Lagna":""}</option>`}).join("")}</select></label>
 <label><span class="label">Show</span><select id="as"><option value="p"${AF.s==="p"?" selected":""}>Primary link</option><option value="ps"${AF.s==="ps"?" selected":""}>Primary or second link</option><option value="t"${AF.s==="t"?" selected":""}>Primary from Shankara or Bhattar</option></select></label><span class="count" id="acount"></span></form>
 <p class="small muted">The link’s source: Shankara is his own commentary; Bhattar is Parashara Bhattar’s section on that avatara; gloss or episode is a later gloss, a Purana story or the name itself; interpretive is drawn from the meaning, with no commentary behind it. Strongest first. Tap a name for the reasons and sources.</p>
 <div class="table"><table class="cards"><thead class="sticky"><tr><th>No.</th><th>Name</th><th>Avatara</th><th>Work it moves toward</th></tr></thead><tbody id="at"></tbody></table></div>
 <p class="small muted" style="margin-top:var(--s4)">The links and the work lines are an AI-assisted study (Claude) from Shankara’s commentary in R. Ananthakrishna Sastry’s translation and Parashara Bhattar’s Bhagavad Guna Darpana. Please check with the teacher. Method and sources: <a href="https://github.com/deivyanshuu/jyotish-career-class/blob/main/remedies/vsn-avatara/METHOD.md">method note</a>.</p>`;
};
function paintAv(){
 const tb=$("#at");if(!tb)return;const av=AF.av,R=[];
 NAMES.forEach(r=>{const a=AVN[r[0]];if(!a)return;
  if(a[1]===av&&(AF.s!=="t"||a[2]==="A"||a[2]==="B"))R.push([a[2],0,r,a]);
  else if(AF.s==="ps"&&a[3]===av)R.push([a[4],1,r,a])});
 R.sort((x,y)=>x[1]-y[1]||x[0].localeCompare(y[0])||x[2][0]-y[2][0]);
 $("#acount").textContent=`${R.length} ${R.length===1?"name":"names"}`;
 tb.innerHTML=R.map(([c,sec,r,a])=>`<tr><td class="num" data-l="No.">${r[0]}</td><td data-l="Name"><button class="linkbtn" type="button" data-tag="vsn:${r[0]}"><span class="dev" lang="sa">${esc(r[1])}</span></button><br><i class="muted">${esc(r[2])}</i></td><td data-l="Avatara">${sec?"Second":"Primary"} <span class="muted small">· ${CONFN[c]}</span>${sec?`<br><span class="muted small">Primary: ${esc(a[1])}</span>`:""}</td><td data-l="Work">${esc(a[11])}</td></tr>`).join("")||`<tr><td colspan="4" class="empty">No name has this link.</td></tr>`;
}

/* ---------- other Narayana texts ---------- */
VIEWS.narayana=()=>{
 const sukta=k=>{const T=OT[k];let i=0;return `<div class="parthead" id="t-${k}"><p class="label dev">${esc(T.sa)}</p><h2>${esc(T.title)}</h2><p class="muted">${esc(T.src)}. English from the hindu-devotional-texts project, marked there as a draft.</p></div>
  ${T.sections.map(s=>`<h3 style="margin:var(--s6) 0 var(--s3)">${esc(s.title)} <span class="dev muted" style="font-size:1rem">${esc(s.sa)}</span></h3>${s.v.map(l=>{i++;const key=`${k}-${i}`;return `<div class="vblock" ><div class="vn">${i}<small>Line</small></div><div><div class="verse">${verseHTML(l[0],l[1])}<p class="mean">${esc(l[2])}</p></div><p style="margin:var(--s2) 0 0"><button class="linkbtn small" type="button" data-tag="nt:${key}">Tag this line ${tagMark("nt",key)}</button></p></div></div>`}).join("")}`).join("")}`};
 const ash=k=>{const T=OT[k];return `<div class="parthead" id="t-${k}"><p class="label dev">${esc(T.sa)}</p><h2>${esc(T.title)}</h2><p class="muted">108 names, each already a mantra. Meanings are shared with the Sahasranama where the same name occurs there; the rest are short AI glosses (Claude), marked.</p></div>
  <ul class="names">${T.names.map(r=>{const key=`${k}-${r[0]}`;return `<li><button class="nrow" type="button" data-tag="nt:${key}"><span class="no">${r[0]}</span><span class="nm"><span class="dv" lang="sa">${esc(r[1])}</span><span class="ia">${esc(r[2])}</span></span><span class="mn">${esc(r[3])}${r[4]?` <span class="muted small">· Sahasranama ${r[4]}</span>`:` <span class="muted small">· AI gloss</span>`}</span>${tagMark("nt",key)}</button></li>`}).join("")}</ul>`};
 return `${ph("Motivation · beyond the Sahasranama","Other Narayana texts","The two suktas of Narayana and the hundred and eight names of Vishnu, Narasimha and Rama. Every line and name can be tagged the same way.")}
 ${stateBar}
 <nav class="toc" aria-label="Texts"><a href="#narayana/ns">Narayana Suktam</a><a href="#narayana/ps">Purusha Suktam</a><a href="#narayana/av">Vishnu, 108 names</a><a href="#narayana/an">Narasimha, 108 names</a><a href="#narayana/ar">Rama, 108 names</a></nav>
 ${sukta("ns")}${sukta("ps")}${ash("av")}${ash("an")}${ash("ar")}
 <p class="small muted" style="margin-top:var(--s6)">The Krishna Ashtottara is left out: many of its names belong to the Vrindavan lila and don’t lend themselves to career tagging.</p>`;
};

/* ---------- Saundarya Lahari ---------- */
const CH=[["Sahasrara","Crown","#7b3fa0","Yakini"],["Ajna","Brow","#3b3f9e","Hakini"],["Vishuddha","Throat","#1f78b4","Dakini"],["Anahata","Heart","#2e8b57","Rakini"],["Manipura","Navel","#b8860b","Lakini"],["Svadhishthana","Sacral","#d0621a","Kakini"],["Muladhara","Root","#b0172c","Sakini"]];
const CC=Object.fromEntries(CH.map(c=>[c[0],c]));
const AT={Sahasrara:"Sadashiva with Para, where Kundalini rests (shlokas 9–10)",Ajna:"Shambhu with Para; the mind (shloka 36)",Vishuddha:"Shiva with Shiva, as space (shloka 37)",Anahata:"The swan pair Hamsa and Hamsi, as air (shloka 38)",Manipura:"Hara as the cloud with lightning, as water (shloka 40)",Svadhishthana:"Samvarta, the fire of dissolution, with Samaya (shloka 39)",Muladhara:"Navatman and Samaya in their dance, as earth (shloka 41)"};
const letterChakra=w=>{const s=String(w).toLowerCase();if(s.startsWith("ksh")||s[0]==="h")return"Ajna";if(/^[aeiou]/.test(s))return"Vishuddha";if(/^(sh|s|v)/.test(s))return"Muladhara";if(/^[kgcj]/.test(s))return"Anahata";if(/^[tdnp]/.test(s))return"Manipura";return"Svadhishthana"};
const BIJW=new Set("om hrim klim shrim aim sauh dum tham tam ram rim yam vam lam ham krom am sam kam mam ksham kshim kshum sram stram blum sum pam pah maka mum".split(" "));
const tok=s=>(String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ee|ii/g,"i").replace(/aa/g,"a").replace(/oo/g,"u").match(/[a-z]+/g)||[]).map(t=>({srim:"shrim",shri:"shrim",shre:"shrim",sri:"shrim",haam:"ham",kshom:"kshum",bloom:"blum",moom:"mum",sau:"sauh",saam:"sam"}[t]||t)).filter(t=>BIJW.has(t));
const num=s=>{const m=String(s||"").match(/\d[\d,]*/);return m?+m[0].replace(/,/g,""):null};
const dir=s=>{s=String(s||"").toLowerCase();if(!s||s==="-")return"";const m={"north-east":"NE","south-east":"SE","north":"N","east":"E","west":"W","south":"S","ne":"NE","se":"SE","n":"N","e":"E","w":"W"};for(const k of Object.keys(m))if(s.startsWith(k))return m[k];return s.toUpperCase()};
function srows(v){const R=[["A",v.r,v.k,v.t,v.f,v.ben],["K",v.kd?v.kd:v.r,"","","",""]];const add=(id,s)=>{if(!s)return;const p=s.split("|");R.push([id,p[0],p[1],p[2],p[3],p[4]])};add("DX",DX[v.n]);add("TM",TM[v.n]);(OTH[v.n]||[]).forEach(([id,s])=>add(id,s));if(RM[v.n])R.push(["RM","","","","",RM[v.n]]);return R}
function tally(v,R){const b0=tok(v.r)[0],out=[];const bs=R.filter(r=>tok(r[1]).length);if(b0&&bs.length>1){const a=bs.filter(r=>tok(r[1])[0]===b0).length;out.push(`The bija agrees in ${a} of ${bs.length} sources`)}
 const grp=(i,f)=>{const m={};R.forEach(r=>{const x=f(r[i]);if(x!==null&&x!=="")(m[x]=m[x]||[]).push(r[0])});return Object.entries(m).sort((a,b)=>b[1].length-a[1].length)};
 const d=grp(3,num);if(d.length)out.push("Days: "+d.map(([k,s])=>`${k} (${s.length})`).join(" · "));const c=grp(2,num);if(c.length)out.push("Chants a day: "+c.map(([k,s])=>`${k} (${s.length})`).join(" · "));return out}
const short=y=>String(y).split(" — ")[0];
const srcLink=id=>{const s=SRC[id];if(!s)return esc(id);return /^https?:\/\//.test(s.url)?`<a href="${esc(s.url)}">${esc(s.name)}</a>`:esc(s.name)};
const slCard=n=>{const v=slBy(n);return `<a href="#sl/${n}" data-k="${n}"><span class="n">${n}</span><span><span class="ln" lang="sa">${esc(slFirst(n))}</span><span class="ty">${esc(short(v.y))} · ${esc(v.r)}</span>${tagMark("sl",String(n))}</span></a>`};
const slHay=v=>[v.n,v.w,v.y,v.b,v.r,v.d,v.p,v.ben,v.lit,v.c[0],TX[v.n]?.dev,TX[v.n]?.iast,MEAN[v.n],...tagsFor("sl",String(v.n)).flatMap(t=>[...t.p.map(p=>PL[p]),t.o,t.c])].join(" ").toLowerCase();
VIEWS.sl=arg=>{
 const n=+arg;if(n>=1&&n<=100)return slPage(n);
 setTimeout(()=>{const q=$("#slq");if(!q)return;const paint=()=>{const s=q.value.trim().toLowerCase();$("#slg").innerHTML=SLV.filter(v=>!s||slHay(v).includes(s)).map(v=>slCard(v.n)).join("")||`<p class="empty">No shloka matches.</p>`};let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(paint,150)};REFRESH=col=>{if(col==="sl"&&q.value.trim())paint()}},0);
 return `${ph("Aspect four · skill","Saundarya Lahari","Adi Shankaracharya’s hundred shlokas to the Devi. Each Mahavidya is the knowledge of a graha; we chant her here as a stotram. Every shloka has the full page from your Saundarya Lahari site, and can be tagged with the career skills it gives.")}
 ${stateBar}
 <div class="filters"><label style="flex:1"><span class="label">Search</span><input type="search" id="slq" placeholder="A bija, deity, result, skill or Sanskrit word" style="width:100%"></label></div>
 <p class="muted">Shlokas 1–41 are the Ananda Lahari, the wave of bliss: Shiva and Shakti, the Sri Chakra, Kundalini and the chakras. Shlokas 42–100 are the Soundarya Lahari proper, the wave of beauty: the Devi from crown to feet.</p>
 <div class="slgrid" id="slg">${SLV.map(v=>slCard(v.n)).join("")}</div>`;
};
function slPage(n){
 const v=slBy(n);const ch=v.c[0],c=CC[ch],lc=letterChakra(v.w),R=srows(v),T=tally(v,R),keys=BJ.K[n]||[],st=BJ.STOT[n];
 const part=n<=41?"Ananda Lahari":"Soundarya Lahari";const gl=v.y.includes(" — ")?v.y.split(" — ")[1]:"";
 const kind={exact:"Same order",close:"Close",none:"None found"};
 const cell=(r,i)=>{const val=r[i]||"";if(!val||val==="-")return"<td></td>";if(r[0]==="A")return`<td>${esc(val)}</td>`;let bad=false;if(i===1){const a=tok(v.r)[0],b=tok(val)[0];bad=a&&b&&a!==b}else if(i===2||i===3){const a=num(i===2?v.k:v.t),b=num(val);bad=a!==null&&b!==null&&a!==b}else if(i===4){bad=dir(v.f)&&dir(val)&&dir(v.f)!==dir(val)}return `<td${bad?' class="no"':""}>${esc(val)}</td>`};
 const siteTags=(v.g||[]).map(t=>TAGS[t]).filter(Boolean);
 REFRESH=col=>{if(col==="sl"){const b=$("#slskill");if(b)b.innerHTML=tagSummary("sl",String(n))}};
 return `<header class="ph"><p class="label"><a href="#sl">Saundarya Lahari</a> › ${part}</p>
 <div class="slhead"><h1>Shloka ${n}</h1><div class="pn"><a href="#sl/${n-1}" aria-disabled="${n===1}">← ${n>1?n-1:""}</a><a href="#sl">All</a><a href="#sl/${n+1}" aria-disabled="${n===100}">${n<100?n+1:""} →</a></div></div></header>
 <div class="verse" style="--h:${c[2]}"><p class="sk"><span class="dvn" lang="sa">${esc(TX[n]?.dev)}</span><span class="rom" lang="sa-Latn">${esc(TX[n]?.iast)}</span></p><p class="mean">${esc(MEAN[n])}</p></div>
 <div class="skillbox">${stateBar}<p class="label">Career skills · tagged by the class</p><div id="slskill">${tagSummary("sl",String(n))}</div>
  <button class="btn" type="button" data-tag="sl:${n}">${tagsFor("sl",String(n)).some(t=>t.uid===ME)?"Edit my tags":"Tag career skills"}</button>
  ${siteTags.length?`<p class="small muted" style="margin:var(--s3) 0 0">Your site groups this shloka under: ${siteTags.map(esc).join(", ")}.</p>`:""}</div>
 ${sec("The yantra and its bijas",esc(gl),`<div class="yt"><div class="ypic"><img src="soundarya-lahari/img/${n}.jpg" alt="Yantra for shloka ${n}" loading="lazy"></div><div>
  <p class="yname">${esc(short(v.y))} yantra <span class="dev">${esc(v.b)}</span></p>${v.kd?`<p class="muted small">${v.kd==="—"?"Kamakoti names no yantra bija.":"Kamakoti gives the bija as "+esc(v.kd)+"."}</p>`:""}
  ${keys.length?keys.map(k=>{const b=BJ.BIJA[k];return `<div class="brow"><div class="bk">${esc(b.t)}</div><ul>${b.d.map(d=>`<li>${esc(d)}</li>`).join("")}</ul></div>`}).join(""):`<div class="brow"><div class="bk">—</div><p style="margin:0">The drawing carries no bija letters.</p></div>`}
  ${st?`<div class="brow"><div class="label">Stotram with these bijas</div><div><b>${esc(st.name)}</b> <span class="muted small">· ${kind[st.kind]||""}</span>${st.note?`<p class="small" style="margin:var(--s1) 0 0">${esc(st.note)}</p>`:""}</div></div>`:""}</div></div>`)}
 ${sec("Deity, chakra and yogini","",`<dl class="facts">
  <div><dt>Deity of the shloka</dt><dd>${esc(v.d)}</dd></div>${v.p?`<div><dt>Planet</dt><dd>${esc(v.p)}</dd></div>`:""}
  <div><dt>Chakra</dt><dd><span style="color:${c[2]}">●</span> ${ch} (${c[1]}) · ${v.c[1]==="q"?"placed by sequence":"stated by Kamakoti"}</dd></div>${v.vc?`<div><dt>Named in the shloka</dt><dd>${esc(v.vc)}</dd></div>`:""}
  <div><dt>Yogini</dt><dd>${c[3]}, yogini of ${ch}${lc!==ch?`<br><span class="small muted">By the first letter: ${CC[lc][3]} (${lc}), derived</span>`:""}</dd></div>
  <div><dt>At this chakra</dt><dd>${esc(AT[ch])}</dd></div></dl>`)}
 ${sec("The practice","",`<dl class="facts">
  <div><dt>Drawn on</dt><dd>${esc(v.m)}</dd></div><div><dt>Chant</dt><dd>${esc(v.k)} a day, for ${esc(v.t)} days</dd></div><div><dt>Facing</dt><dd>${esc(v.f||"—")}</dd></div>
  <div><dt>Archana</dt><dd>${esc(v.a||"—")}</dd></div><div><dt>Naivedya</dt><dd>${esc(v.o||"—")}</dd></div>
  <div style="grid-column:1/-1"><dt>Results</dt><dd>${esc(v.ben)}${v.lit?`<br><span class="muted">Also: ${esc(v.lit)}</span>`:""}</dd></div></dl>`)}
 ${sec("What the sources say",T.map(esc).join(" · "),`<div class="table"><table><thead><tr><th>Source</th><th>Bija</th><th>Chants a day</th><th>Days</th><th>Facing</th><th>Result</th></tr></thead><tbody>${R.map(r=>`<tr><td>${srcLink(r[0])}</td>${[1,2,3,4,5].map(i=>cell(r,i)).join("")}</tr>`).join("")}</tbody></table></div>
  <p class="small muted">Cells in red differ from the Adyar edition. Traditionally the yantra prayoga is taken up with a Guru’s guidance; reciting a shloka with devotion needs no yantra.</p>`)}
 <div class="pn" style="justify-content:space-between;border-top:1px solid var(--rule);padding-top:var(--s4)"><a href="#sl/${n-1}" aria-disabled="${n===1}">← Previous shloka</a><a href="#sl/${n+1}" aria-disabled="${n===100}">Next shloka →</a></div>`;
}

/* ---------- by profession: profession → names, lines and shlokas ---------- */
function itemLine(col,key){
 if(col==="vsn"){const r=NAMES[+key-1];const m=mantras(r[3],r[4])[0];return {where:`Sahasranama ${r[0]}`,name:`<span class="dev">${esc(r[1])}</span> <i class="muted">${esc(r[2])}</i>`,mean:r[5],mantra:`<span class="dv">${esc(m.d)}</span><span class="ia">${esc(m.r)}</span>`,href:`#vsn/${r[6]}`}}
 if(col==="lsn"){const r=LNAMES[+key-1];const m=mantras(r[3],r[4],true)[0];return {where:`Lalitha ${r[0]}`,name:`<span class="dev">${esc(r[1])}</span> <i class="muted">${esc(r[2])}</i>`,mean:"",mantra:`<span class="dv">${esc(m.d)}</span><span class="ia">${esc(m.r)}</span>`,href:`#lsn/${r[6]}`}}
 if(col==="nt"){const x=NTL[key];const T=OT[x.src];if(x.kind==="name"){return {where:`${T.title.replace(/^Shri /,"").replace(" Shatanamavali","")} ${x.no}`,name:`<i class="muted">${esc(x.iast)}</i>`,mean:x.eng,mantra:`<span class="dv">${esc(x.dev)}</span><span class="ia">${esc(cap(plain(x.iast)))}</span>`,href:`#narayana/${x.src}`}}
  return {where:`${T.title}, line ${x.no}`,name:`<span class="dev">${esc(x.dev.slice(0,60))}${x.dev.length>60?"…":""}</span>`,mean:x.eng,mantra:"",href:`#narayana/${x.src}`}}
 const v=slBy(+key);return {where:`Shloka ${key}`,name:`<span class="dev">${esc(slFirst(+key))}</span>`,mean:(MEAN[+key]||""),mantra:`<span class="muted">${esc(short(v.y))} yantra · ${esc(v.r)}</span>`,href:`#sl/${key}`}
}
function profIndex(cols){
 const P={},O={};
 cols.forEach(col=>{for(const uid in TG[col])for(const key in TG[col][uid]){const e=TG[col][uid][key];
  e.p.forEach(p=>{const it=((P[p]=P[p]||{})[col+":"+key]=P[p][col+":"+key]||{col,key,uids:new Set(),g:new Set()});it.uids.add(uid);e.g.forEach(g=>it.g.add(g))});
  others(e.o).forEach(o=>{const k=o.toLowerCase();const b=(O[k]=O[k]||{label:o,items:{}});const it=(b.items[col+":"+key]=b.items[col+":"+key]||{col,key,uids:new Set(),g:new Set()});it.uids.add(uid);e.g.forEach(g=>it.g.add(g))})}});
 return {P,O};
}
function profTable(items){
 const list=Object.values(items).sort((a,b)=>b.uids.size-a.uids.size);
 return `<div class="table"><table class="cards"><thead><tr><th>Where</th><th>Name or verse</th><th>Meaning</th><th>Mantra or yantra</th><th>Graha</th><th>Tagged by</th></tr></thead><tbody>${list.map(it=>{const L=itemLine(it.col,it.key);return `<tr><td data-l="Where"><a href="${L.href}">${esc(L.where)}</a></td><td data-l="Name"><button class="linkbtn" type="button" data-tag="${it.col}:${it.key}" style="text-decoration:none">${L.name}</button></td><td data-l="Meaning" class="small">${esc(L.mean)}</td><td class="mtx" data-l="Mantra">${L.mantra}</td><td data-l="Graha">${[...it.g].map(gshort).join("<br>")}</td><td data-l="Tagged by" class="who">${[...it.uids].map(u=>esc(youOr(u))).join(", ")}</td></tr>`}).join("")}</tbody></table></div>`;
}
const PF={src:"all",q:""};
VIEWS.professions=()=>{
 setTimeout(()=>{const f=$("#pf");if(!f)return;const go=()=>{PF.src=$("#psrc").value;PF.q=$("#pq").value.trim().toLowerCase();paintProf()};let t;$("#pq").oninput=()=>{clearTimeout(t);t=setTimeout(go,180)};$("#psrc").onchange=go;REFRESH=()=>paintProf();paintProf()},0);
 return `${ph("The class table","By profession","Every profession and activity, with the names, lines and shlokas the class has tagged for it. This builds itself as people tag.")}
 ${stateBar}
 <form class="filters" id="pf" onsubmit="return false"><label><span class="label">Find a profession</span><input type="search" id="pq" placeholder="e.g. civil, doctor, YouTuber" value="${esc(PF.q)}"></label>
 <label><span class="label">From</span><select id="psrc"><option value="all">Every text</option><option value="vsn"${PF.src==="vsn"?" selected":""}>Vishnu Sahasranama</option><option value="lsn"${PF.src==="lsn"?" selected":""}>Lalitha Sahasranama</option><option value="nt"${PF.src==="nt"?" selected":""}>Other Narayana texts</option><option value="sl"${PF.src==="sl"?" selected":""}>Saundarya Lahari</option></select></label><span class="count" id="pcount"></span></form>
 <div id="pbody"></div>`;
};
function paintProf(){
 const el=$("#pbody");if(!el)return;const cols=PF.src==="all"?COLS:[PF.src];const {P,O}=profIndex(cols);let filled=0;
 const html=window.PROF.map(([grp,list])=>{const hit=list.filter(([id,l])=>!PF.q||l.toLowerCase().includes(PF.q)||grp.toLowerCase().includes(PF.q));if(!hit.length)return"";
  const withT=hit.filter(([id])=>P[id]),without=hit.filter(([id])=>!P[id]);filled+=withT.length;
  return `<section class="pgroup"><h2>${esc(grp)}</h2>${withT.map(([id,l])=>`<h3 class="pname" style="margin:var(--s5) 0 var(--s2)">${esc(l)}</h3>${profTable(P[id])}`).join("")}${without.length?`<p class="untagged">Not tagged yet: ${without.map(([id,l])=>esc(l)).join(", ")}.</p>`:""}</section>`}).join("");
 const ok=Object.values(O).filter(b=>!PF.q||b.label.toLowerCase().includes(PF.q));
 el.innerHTML=html+(ok.length?`<section class="pgroup"><h2>Added by the class</h2>${ok.map(b=>`<h3 class="pname" style="margin:var(--s5) 0 var(--s2)">${esc(b.label)}</h3>${profTable(b.items)}`).join("")}</section>`:"");
 $("#pcount").textContent=`${filled} of ${Object.keys(PL).length} professions tagged`;
}

/* ---------- by skill: profession → shlokas, and graha → shlokas ---------- */
VIEWS.skills=arg=>{
 setTimeout(()=>{REFRESH=()=>paintSkills(arg);paintSkills(arg)},0);
 return `${ph("The class table","By skill","Saundarya Lahari shlokas grouped by the career skill the class has tagged them with. Tag a shloka from its page and it appears here.")}
 ${stateBar}<div id="skbody"></div>
 ${sec("Your site’s own groups","How your Saundarya Lahari site groups the shlokas by purpose.",`<div class="table"><table><thead><tr><th>Purpose</th><th>Shlokas</th></tr></thead><tbody>${Object.entries(TAGS).map(([k,l])=>`<tr><th>${esc(l)}</th><td>${SLV.filter(v=>(v.g||[]).includes(k)).map(v=>`<a href="#sl/${v.n}">${v.n}</a>`).join(", ")}</td></tr>`).join("")}</tbody></table></div>`)}`;
};
function paintSkills(arg){
 const el=$("#skbody");if(!el)return;const {P,O}=profIndex(["sl"]);
 let byG="";if(arg&&G[arg]){const items={};for(const uid in TG.sl)for(const key in TG.sl[uid]){const e=TG.sl[uid][key];if(e.g.includes(arg)){const it=(items[key]=items[key]||{col:"sl",key,uids:new Set(),g:new Set()});it.uids.add(uid);e.g.forEach(g=>it.g.add(g))}}
  byG=`<section class="pgroup"><h2>Tagged ${esc(G[arg].en)} · ${esc(G[arg].mv)}</h2>${Object.keys(items).length?profTable(items):`<p class="empty">No shloka has been tagged with ${esc(G[arg].en)} yet.</p>`}</section>`}
 const groups=window.PROF.map(([grp,list])=>{const w=list.filter(([id])=>P[id]);return w.length?`<section class="pgroup"><h2>${esc(grp)}</h2>${w.map(([id,l])=>`<h3 class="pname" style="margin:var(--s5) 0 var(--s2)">${esc(l)}</h3>${profTable(P[id])}`).join("")}</section>`:""}).join("");
 const ob=Object.values(O);
 el.innerHTML=byG+(groups||ob.length?groups+(ob.length?`<section class="pgroup"><h2>Added by the class</h2>${ob.map(b=>`<h3 class="pname" style="margin:var(--s5) 0 var(--s2)">${esc(b.label)}</h3>${profTable(b.items)}`).join("")}</section>`:""):`<p class="note">No shloka has been tagged with a skill yet. Open any shloka in the <a href="#sl">Saundarya Lahari</a> and tap “Tag career skills”.</p>`);
}

/* ---------- class ---------- */
VIEWS.class=()=>{
 setTimeout(()=>{REFRESH=()=>paintClass();paintClass();const f=$("#nameform");if(f)f.onsubmit=async e=>{e.preventDefault();const m=$("#namemsg");const v=$("#myname").value.trim();if(!v){m.textContent="Type a name first.";return}m.textContent="Saving…";try{await writeName(v);m.textContent="Saved."}catch(err){refused(err);m.textContent=err&&err.code==="invalid_argument"?"This page is read-only for you.":"That didn’t save. Please try again."}}},0);
 return `${ph("Everyone","The class","Who has tagged what so far.")}${stateBar}
 ${sec("Your name","Shown beside your tags once you display them to your classmates.",`<form class="form" id="nameform"><label><span class="label">Display name</span><input type="text" id="myname" maxlength="60" value="${esc(ME&&PEOPLE[ME]||"")}"></label><button class="btn" type="submit">Save</button><span class="msg small muted" id="namemsg" role="status"></span></form>`)}
 ${sec("Contributors","",`<div id="classlist"></div>`)}
 ${sec("Access","",`<p>Your tags save only in this browser until you press Display to my classmates at the top of the page. Then everyone with the link can see them, but only you can change them. Press the button again to take them down; your copy stays in this browser.</p>`)}`;
};
function paintClass(){
 const el=$("#classlist");if(!el)return;const ids=new Set();COLS.forEach(c=>Object.keys(TG[c]).forEach(u=>{if(Object.keys(TG[c][u]).length)ids.add(u)}));
 const last=u=>Math.max(0,...COLS.flatMap(c=>Object.values(TG[c][u]||{}).map(e=>e.t)));
 const rows=[...ids].sort((a,b)=>last(b)-last(a));
 el.innerHTML=rows.length?`<div class="table"><table class="cards"><thead><tr><th>Name</th>${COLS.map(c=>`<th>${COLN[c]}</th>`).join("")}<th>Last tag</th></tr></thead><tbody>${rows.map(u=>`<tr><td data-l="Name"><b>${esc(youOr(u))}</b></td>${COLS.map(c=>`<td data-l="${COLN[c]}">${Object.keys(TG[c][u]||{}).length||"—"}</td>`).join("")}<td data-l="Last tag" class="muted">${last(u)?esc(new Date(last(u)).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})):""}</td></tr>`).join("")}</tbody></table></div>`:`<p class="empty">No one has tagged anything yet.</p>`;
}

/* ================================================= ROUTER */
const M=$("#main");
function route(){
 const h=decodeURIComponent(location.hash.slice(1))||"home";const [v,arg]=h.split("/");
 const view=VIEWS[v]?v:"home";REFRESH=null;
 const scrollTo=(view==="vsn"||view==="lsn")&&arg?`v-${arg}`:view==="narayana"&&arg?`t-${arg}`:"";
 M.innerHTML=VIEWS[view](arg);
 $$("#nav a").forEach(a=>a.setAttribute("aria-current",a.dataset.v===view||(view==="sl"&&a.dataset.v==="sl")?"page":"false"));
 document.title=(view==="home"?"":(NAV.find(x=>x&&x[0]===view)?.[1]||"")+(view==="sl"&&arg?" · shloka "+arg:"")+" — ")+"D10 Remedies";
 paintState();
 if(scrollTo){const el=document.getElementById(scrollTo);if(el){const j=()=>el.scrollIntoView({block:"start"});j();requestAnimationFrame(j)}}else window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
document.addEventListener("keydown",e=>{if(e.target.closest("input,textarea,select,dialog"))return;const m=/^#sl\/(\d+)$/.exec(location.hash);if(!m)return;const n=+m[1];if(e.key==="ArrowRight"&&n<100)location.hash="sl/"+(n+1);if(e.key==="ArrowLeft"&&n>1)location.hash="sl/"+(n-1)});
$("#dlg").addEventListener("close",()=>{DLG.open=false});
$("#dlg").addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close()});

/* masthead */
$("#nav").innerHTML=NAV.map(x=>x?`<a href="#${x[0]}" data-v="${x[0]}">${x[1]}</a>`:`<span class="sep" aria-hidden="true"></span>`).join("");
$("#logo").innerHTML=mandala(30,true);
const THEMES=["light","dim","dark"],TN={light:"Light",dim:"Dim",dark:"Dark"};
const curTheme=()=>document.documentElement.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
const showTheme=()=>{const c=curTheme();$("#theme").textContent=TN[c];$("#theme").setAttribute("aria-label",`Theme: ${TN[c]}. Switch to ${TN[THEMES[(THEMES.indexOf(c)+1)%3]]}`)};
const t0=store.get("theme",null);if(t0&&TN[t0])document.documentElement.setAttribute("data-theme",t0);
$("#theme").onclick=()=>{const nx=THEMES[(THEMES.indexOf(curTheme())+1)%3];document.documentElement.setAttribute("data-theme",nx);store.set("theme",nx);showTheme()};showTheme();
const SCR=["both","deva","roman"],SN={both:"अ / A",deva:"अ",roman:"A"};
const setScript=s=>{if(s==="both")document.documentElement.removeAttribute("data-script");else document.documentElement.setAttribute("data-script",s);$("#script").textContent=SN[s];$("#script").setAttribute("aria-label",`Script: ${s==="both"?"Devanagari and Roman":s==="deva"?"Devanagari only":"Roman only"}. Change`)};
let scr=store.get("script","both");if(!SN[scr])scr="both";setScript(scr);
$("#script").onclick=()=>{scr=SCR[(SCR.indexOf(scr)+1)%3];store.set("script",scr);setScript(scr)};
(()=>{const ps=$$(".inv-rot p");if(ps.length<2||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=0,paused=false;const box=$(".invocation");box.addEventListener("mouseenter",()=>paused=true);box.addEventListener("mouseleave",()=>paused=false);setInterval(()=>{if(paused||document.hidden)return;ps[i].classList.remove("on");i=(i+1)%ps.length;ps[i].classList.add("on")},6000)})();

route();
connect();
}
