/* The class notes, typed line by line, for the right-hand side of the Career Workbook.
   Ticks and notes save with the rest of the workbook. */
window.RX=(()=>{
const N=window.NOTES||[];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const at=id=>N.findIndex(s=>s.id===id);
const PARTS=[{id:"p1",t:"D1",s:N.slice(0,at("s40"))},{id:"p2",t:"D10",s:N.slice(at("s40"),at("s71"))},{id:"p3",t:"Can I be a Jyotishi?",s:N.slice(at("s71"))}];
const IDS=new Set(PARTS.map(p=>p.id));N.forEach(s=>{IDS.add(s.id);s.b.forEach(b=>{IDS.add(b.id);b.l.forEach(l=>IDS.add(l.id))})});
const key=k=>typeof k==="string"&&/^[ln]_/.test(k)&&IDS.has(k.slice(2));
const partOf=id=>PARTS.find(p=>p.id===id||p.s.some(s=>s.id===id));
const mem={get(k,d){try{const v=localStorage.getItem("cwbx."+k);return v===null?d:v}catch(_){return d}},set(k,v){try{localStorage.setItem("cwbx."+k,v)}catch(_){}}};
function title(s){return e(s.t)+(s.tag?`<span class="xtag">${e(s.tag)}</span>`:"")}
function text(l){return (l.k==="q"?`<i>Asked in class.</i> `:"")+e(l.x)}
function box(l,ed){const k="l_"+l.id;return ed?`<input type="checkbox" class="ckbox" data-k="${k}" aria-label="Checked in my chart">`:`<span class="ckro" data-k="${k}" aria-hidden="true"></span>`}
function line(l,ed){return `<li class="xl${l.k==="c"?" xc":""}"><label class="cktop">${box(l,ed)}<span class="xt">${text(l)}</span></label></li>`}
function note(id,ed,ph,rows){const k="n_"+id;return ed?`<textarea class="cknote xn" data-k="${k}" rows="${rows||1}" maxlength="12000" aria-label="${e(ph||"Notes")}" placeholder="${e(ph??"Notes")}"></textarea>`:`<p class="rov cknote-ro xn-ro" data-k="${k}"></p>`}
function blockHead(b){return (b.h?`<h3 class="xh">${e(b.h)}</h3>`:"")+(b.cap?`<p class="xcap">${e(b.cap)}</p>`:"")}
function blocks(s,ed,each){return s.b.map(b=>`<div class="xb">${blockHead(b)}<ol class="xlist">${b.l.map(l=>each?each(l,ed):line(l,ed)).join("")}</ol></div>`).join("")}
function slideOpts(){return PARTS.map(p=>`<optgroup label="${e(p.t)}">${p.s.map(s=>`<option value="${s.id}">${e(s.t+(s.tag?" · "+s.tag:""))}</option>`).join("")}</optgroup>`).join("")}
function partOpts(){return PARTS.map(p=>`<option value="${p.id}">${e(p.t)}</option>`).join("")}
function paint(){$$("[data-k^='l_']").forEach(el=>{const on=el.type==="checkbox"?el.checked:el.textContent==="✓";el.closest("li")?.classList.toggle("done",on)})}
function grow(root){if(!root)return;$$('textarea',root).forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+2+'px'})}
function pinTop(){const p=$(".pin");return p?p.getBoundingClientRect().bottom:0}
function scrollTo(el){if(!el)return;const y=el.getBoundingClientRect().top+scrollY-pinTop()-8;window.scrollTo({top:Math.max(0,y)})}
return {N,PARTS,key,e,$,$$,title,text,box,line,note,blockHead,blocks,slideOpts,partOpts,paint,mem,partOf,scrollTo,pinTop,grow};
})();
