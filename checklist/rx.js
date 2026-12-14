/* The class notes, typed line by line, for the right-hand side of the Career Workbook.
   Ticks and notes save with the rest of the workbook. */
window.RX=(()=>{
const N=window.NOTES||[];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const at=id=>N.findIndex(s=>s.id===id);
const NP=window.NOTE_PARTS||[{id:"p1",t:"D1",from:N[0]&&N[0].id}];const PARTS=NP.map((p,i)=>({id:p.id,t:p.t,s:N.slice(at(p.from),i+1<NP.length?at(NP[i+1].from):N.length)}));
const IDS=new Set(PARTS.map(p=>p.id));N.forEach(s=>{IDS.add(s.id);s.b.forEach(b=>{IDS.add(b.id);b.l.forEach(l=>IDS.add(l.id))})});
const key=k=>typeof k==="string"&&/^[ln]_/.test(k)&&IDS.has(k.slice(2));
const partOf=id=>PARTS.find(p=>p.id===id||p.s.some(s=>s.id===id));
const mem={get(k,d){try{const v=localStorage.getItem("cwbx."+k);return v===null?d:v}catch(_){return d}},set(k,v){try{localStorage.setItem("cwbx."+k,v)}catch(_){}}};
function title(s){return e(s.t)+(s.tag?`<span class="xtag">${e(s.tag)}</span>`:"")}
function text(l){return (l.k==="q"?`<i>Asked in class.</i> `:"")+e(l.x)}
function box(l,ed){const k="l_"+l.id;return ed?`<input type="checkbox" class="ckbox" data-k="${k}" aria-label="Checked in my chart">`:`<span class="ckro" data-k="${k}" aria-hidden="true"></span>`}
function line(l,ed){return `<li class="xl${l.k==="c"?" xc":""}"><label class="cktop">${box(l,ed)}<span class="xt">${text(l)}</span></label></li>`}
const PEN='<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M11 2.6l2.4 2.4-7.9 7.9-3 .6.6-3z"/><path d="M9.6 4l2.4 2.4"/></svg>';
function lineN(l,ed){const k="n_"+l.id;return `<li class="xl${l.k==="c"?" xc":""}"><div class="xlr"><label class="cktop">${box(l,ed)}<span class="xt">${text(l)}</span></label>${ed?`<button type="button" class="xpen" data-pen="${k}" aria-label="Write a note on this line" aria-expanded="false">${PEN}</button>`:""}</div>${ed?`<textarea class="xln" data-k="${k}" rows="1" maxlength="12000" aria-label="Your note on this line" placeholder="Your note" hidden></textarea>`:`<p class="rov xln-ro" data-k="${k}"></p>`}</li>`}
function fit(t){t.style.height="auto";t.style.height=t.scrollHeight+2+"px"}
function pens(){$$("button.xpen[data-pen]").forEach(b=>{const t=$(`textarea[data-k="${b.dataset.pen}"]`);if(!t)return;const has=!!t.value.trim();b.classList.toggle("has",has);if(has&&t.hidden&&!t.dataset.shut){t.hidden=false;fit(t)}b.setAttribute("aria-expanded",String(!t.hidden));b.setAttribute("aria-label",has?"Your note on this line":"Write a note on this line")})}
document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("button.xpen[data-pen]");if(!b)return;const t=$(`textarea[data-k="${b.dataset.pen}"]`);if(!t)return;
 if(t.hidden){t.hidden=false;delete t.dataset.shut;fit(t);t.focus()}else{t.hidden=true;t.dataset.shut="1"}b.setAttribute("aria-expanded",String(!t.hidden))});
document.addEventListener("input",ev=>{if(ev.target.matches&&ev.target.matches("textarea.xln"))pens()});
document.addEventListener("focusout",ev=>{const t=ev.target;if(!(t.matches&&t.matches("textarea.xln"))||t.value.trim())return;const b=$(`button.xpen[data-pen="${t.dataset.k}"]`);if(ev.relatedTarget&&ev.relatedTarget===b)return;t.hidden=true;if(b)b.setAttribute("aria-expanded","false")});
function note(id,ed,ph,rows){const k="n_"+id;return ed?`<textarea class="cknote xn" data-k="${k}" rows="${rows||1}" maxlength="12000" aria-label="${e(ph||"Notes")}" placeholder="${e(ph??"Notes")}"></textarea>`:`<p class="rov cknote-ro xn-ro" data-k="${k}"></p>`}
function blockHead(b){return (b.h?`<h3 class="xh">${e(b.h)}</h3>`:"")+(b.cap?`<p class="xcap">${e(b.cap)}</p>`:"")}
function blocks(s,ed,each){return s.b.map(b=>`<div class="xb">${blockHead(b)}<ol class="xlist">${b.l.map(l=>each?each(l,ed):line(l,ed)).join("")}</ol></div>`).join("")}
function slideOpts(){return PARTS.map(p=>`<optgroup label="${e(p.t)}">${p.s.map(s=>`<option value="${s.id}">${e(s.t+(s.tag?" · "+s.tag:""))}</option>`).join("")}</optgroup>`).join("")}
function partOpts(){return PARTS.map(p=>`<option value="${p.id}">${e(p.t)}</option>`).join("")}
function paint(){pens();$$("[data-k^='l_']").forEach(el=>{const on=el.type==="checkbox"?el.checked:el.textContent==="✓";el.closest("li")?.classList.toggle("done",on)})}
function grow(root){if(!root)return;$$('textarea',root).forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+2+'px'})}
function pinTop(){const p=$(".pin");return p?p.getBoundingClientRect().bottom:0}
function scrollTo(el){if(!el)return;const y=el.getBoundingClientRect().top+scrollY-pinTop()-8;window.scrollTo({top:Math.max(0,y)})}
return {N,PARTS,key,e,$,$$,title,text,box,line,lineN,pens,note,blockHead,blocks,slideOpts,partOpts,paint,mem,partOf,scrollTo,pinTop,grow};
})();
