/* A. What to look for in each chart, one short checklist. */
window.RV=(()=>{const X=RX;
function body(ed){return X.PARTS.map(p=>`<section class="nsec xpart" id="x-${p.id}"><h2 class="xpt">${X.e(p.t)}</h2>${p.s.map(s=>`<section class="xs" id="x-${s.id}"><h3 class="xst">${X.title(s)}</h3>${X.blocks(s,ed,X.lineN)}${X.note(s.id,ed,"Your notes")}</section>`).join("")}</section>`).join("")}
function bind(){const ns=X.$("#nsec");if(!ns)return;ns.value=X.N[0].id;
 ns.onchange=()=>X.scrollTo(X.$("#x-"+ns.value));
 let t=0;window.onscroll=()=>{clearTimeout(t);t=setTimeout(()=>{const s=X.$("#nsec");if(!s)return;const top=X.pinTop()+60;let cur=null;for(const el of X.$$(".xs")){if(el.getBoundingClientRect().top<=top)cur=el;else break}const v=(cur||X.$(".xs"))?.id.slice(2);if(v&&s.value!==v)s.value=v},80)}}
return {lede:"What to look for in each chart, from the class notes. Tick a line once you have checked it in your chart.",opts:X.slideOpts,nav:()=>"",body,bind};})();
