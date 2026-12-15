/* Career Workbook — your chart screenshots on the left, your conclusions on the right.
   Everything is kept in this page's own store, so classmates can open each other's workbooks. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("cwb."+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("cwb."+k,JSON.stringify(v))}catch(e){}}};
const REMEDIES="../remedies/index.html";

/* ================================================= GRAHAS */
const G={
 surya:{n:"Surya",en:"Sun",hue:"#d9541e",gl:"☉",av:"Rama",mv:"Raja Matangi",mks:12,d10:12,deb:"10° Libra"},
 chandra:{n:"Chandra",en:"Moon",hue:"#6f93c4",gl:"☽",av:"Krishna",mv:"Bhuvaneshwari",mks:8,d10:8,deb:"3° Scorpio"},
 mangala:{n:"Mangala",en:"Mars",hue:"#c0392b",gl:"♂",av:"Narasimha",mv:"Bagalamukhi",mks:7,d10:7,deb:"28° Cancer"},
 budha:{n:"Budha",en:"Mercury",hue:"#2e9e6a",gl:"☿",av:"Buddha",mv:"Tripura Sundari",mks:7,d10:4,deb:"15° Pisces"},
 guru:{n:"Guru",en:"Jupiter",hue:"#c8960e",gl:"♃",av:"Vamana",mv:"Neela Tara or Ugra Tara",mks:3,d10:3,deb:"5° Capricorn"},
 shukra:{n:"Shukra",en:"Venus",hue:"#c4609c",gl:"♀",av:"Parashurama",mv:"Kamalatmika",mks:6,d10:6,deb:"27° Virgo"},
 shani:{n:"Shani",en:"Saturn",hue:"#4a5a8a",gl:"♄",av:"Kurma",mv:"Kali",mks:1,d10:1,deb:"20° Aries"},
 rahu:{n:"Rahu",en:"Rahu",hue:"#5b4b8a",gl:"☊",av:"Varaha",mv:"Chinnamasta",mks:9,d10:9,deb:""},
 ketu:{n:"Ketu",en:"Ketu",hue:"#8a6d3b",gl:"☋",av:"Matsya",mv:"Dhumavati",mks:4,d10:2,deb:""}};
const gname=id=>{const g=G[id];return g?(g.en===g.n?g.n:`${g.n} (${g.en})`):""};
const gmark=id=>{const g=G[id];return g?`<span class="gname" style="--h:${g.hue}"><span class="gl" aria-hidden="true">${g.gl}</span>${esc(g.en)}</span>`:""};
const MANDALA=[["budha","shukra","chandra"],["guru","surya","mangala"],["ketu","shani","rahu"]];
function mandala(size){
 const cell=size/3;let s=`<svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><rect x=".5" y=".5" width="${size-1}" height="${size-1}" fill="none" stroke="var(--rule-strong)"/>`;
 for(let i=1;i<3;i++)s+=`<line x1="${cell*i}" y1="0" x2="${cell*i}" y2="${size}" stroke="var(--rule)"/><line x1="0" y1="${cell*i}" x2="${size}" y2="${cell*i}" stroke="var(--rule)"/>`;
 MANDALA.forEach((row,r)=>row.forEach((id,c)=>{s+=`<circle cx="${c*cell+cell/2}" cy="${r*cell+cell/2}" r="${cell*0.26}" fill="${G[id].hue}"/>`}));
 return s+`</svg>`;
}

/* ================================================= VIMSHOTTARI */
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

/* ================================================= CHARTS */
const TABS=[["d1","D1"],["chalit","Chalit"],["d9","D9"],["d10","D10"],["amsha","Amsha rulers"],["ashtaka","Ashtakavarga"],["kp","KP"],["x1","Graha longitudes"]];
const TABK=TABS.map(t=>t[0]);
const IMGOK=s=>typeof s==="string"&&s.length<300000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
const LIMIT=230000;

/* ================================================= THE NOTES
   Each field asks for a conclusion only. "From the notes" is a short reminder from the class slides. */
const F=(k,l,s,r)=>({k,l,s,r});
const T=(rows,head)=>`<div class="table"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const SECTIONS=[
 {id:"d1",lb:"1",t:"D1",short:"D1",
  p:"The promise. Write the lordship before the profession.",
  r:["Lagna and its varna. Karakas: Mercury motivation, Saturn effort, Sun opportunities, Jupiter mastery.",
   "10th lord: the other bhava it owns, where it sits (Chalit), its rashi, dignity and drishti. Lords sitting in the 10th.",
   "Grahas on the 10th (the work) and the 6th (the job and its pressure). Saturn on the 10th or a 6th-lord link: a modest start.",
   "AK: the purpose. AmK: graha what, rashi how, bhava where. Count from the AK to the AmK.",
   "Raj yogas: AK with AmK, AmK and 10th lord exchange, 10th lord in the 11th, 5th and 10th lords in the 11th, Chandra-Mangala. A malefic AmK in the 12th or a benefic AmK in the 10th.",
   "10th from the Moon, 4th from the Sun, Arudha and Varnada. Money: Hora Lagna, 2nd, 11th, Gnatikaraka. Ghati Lagna, Bhrigu Bindu.",
   "Salary or fees: 6th lord in the 10th, a job; 2nd or 5th lord, paid for judgement; the 7th lord for independent work.",
   "Job or business: Mercury, the 7th and the 11th, and a dasha of their lords (not lasting if only the dasha).",
   "Turns: change (8th, 12th, 6th, 3rd, 9th), foreign work (10th lord in the 7th, 9th, 12th), fall from height (Saturn in the 10th).",
   "KP: 2, 6, 10, 11 job; 2, 7, 10, 11 business; 5, 8, 12 exit. Each field’s houses are in the tables.",
   "Jyotishi: Jupiter, Guru with Shukra, Gaja-Kesari, Guru-Budha, the 9th from the Moon, the 12th from the Moon (lineage), vak siddhi from the AL."],
  f:[F("d1n","Your notes on D1","",12)],ref:["TENTH","GTABLE","SIX","AMK","KP"],sup:true},
 {id:"d9",lb:"2",t:"D9",short:"D9",
  p:"Natural ability and qualification.",
  r:["D9 lagna and the grahas in its trines: what comes naturally.",
   "Karakamsha, and the 10th from it. Say where you start counting.",
   "AK in D9 linked to the 3rd or 11th: the soul supports enterprise, a leaning toward business.",
   "Jyotishi: grahas in the D9 trines show the branch (Sun prashna, Jupiter every vedanga, Venus detail, Ketu timing, Rahu occult)."],
  f:[F("d9n","Your notes on D9","",10)],sup:true},
 {id:"d10",lb:"3",t:"D10",short:"D10",
  p:"How the work is carried out, and its fruit.",
  r:["D10 lagna and its lord. The D1 AK in D10: what draws you to the work.",
   "Narayana: the D1 10th lord in D10 (well placed, success). Also the D1 lagna lord, D10 10th lord and D10 lagna lord.",
   "Bhavas: 7th stronger than 6th, business. 5th promotions, 9th the boss, 10th core skill (Mercury well placed), 12th change or abroad.",
   "Trines from Saturn, in D1 and D10.",
   "Fire rashis and grahas: Satya yuga, strong even when debilitated. Water mentors, air networks, earth hard work.",
   "Dikpala from the D1 lagna degree. Gender of the D1 lagna sign to the D10 lagna sign.",
   "MKS from the AK in D10, the AL of D10, the D10 lagna. Debilitation and Neecha Bhanga.",
   "Rajya pada (A10 in D10). Fame: the main graha’s rashi and bhava. Ketu in the 10th: fall from height.",
   "Avatar (inspiration) and Mahavidya (knowledge) of the grahas that drive the work."],
  f:[F("d10n","Your notes on D10","",12)],ref:["D10CALC","DIK","MKS","AVATAR"],sup:true},
 {id:"final",lb:"4",t:"Conclusion",short:"Conclusion",p:"",
  f:[F("fin","Final conclusion","The options that held up, best first, and why.",6),
   F("x_rem","Remedies","MKS, debilitation, motivation (names of Vishnu from the avatar), skill (a Saundarya Lahari shloka from the Mahavidya).",4),
   F("ask","Questions to take to class","",3)],ref:["REMEDY"]},
 {id:"check",lb:"5",t:"Checklist",short:"Checklist",p:"The 20 points from the class checklist. Tick each one once you have looked at it in the chart.",f:[],ck:true}];
SECTIONS.forEach(s=>{if(s.sup)s.f.push(F("s_"+s.id,"What supports your options","",4),F("n_"+s.id,"What doesn’t","",4))});
/* notes written in earlier versions show inside these boxes until the box is written in */
const MERGE={
 d1n:[["lagna","Lagna"],["k_me","Mercury"],["k_sa","Saturn"],["k_su","Sun"],["k_ju","Jupiter"],["d1","D1"],["h10","10th house"],["l10","10th lord"],["l10b","10th lord’s other bhava"],["l10r","10th lord’s strength"],["gw","Grahas at work"],["gh10","On the 10th"],["h6","6th house"],["gh6","On the 6th"],["mo10","10th from the Moon"],["su4","4th from the Sun"],["al","Arudha Lagna"],["vl","Varnada Lagna"],["hl","Hora Lagna"],["money","Money"],["gk","Gnatikaraka"],["ghl","Ghati Lagna"],["bb","Bhrigu Bindu"],["kp0","KP"],["fees","Salary or fees"],["task","Task"],["ak","AK"],["amk","AmK"],["amkr","AmK rashi"],["amkb","AmK bhava"],["akamk","AK to AmK"],["jb1","Job or business"],["jb5","Dasha"],["jb6","KP"],["jb","Job or business"],["chg","Career change"],["frn","Foreign work"],["fall","Fall"],["yog","Yogas"],["fame2","Fame"],["kpf","KP per field"],["subtle","Subtle tips"],["jy1","Jupiter"],["jy2","Yogas"],["jy3","Parampara"],["jy5","Sustainability"],["jy6","Vak siddhi"],["jy7","Moon"],["jy8","Fame"],["jy","Jyotishi"]],
 d9n:[["d9","D9"],["d9l","D9 trines"],["kkm","Karakamsha"],["kkm10","10th from Karakamsha"],["ak311","AK to the 3rd or 11th"],["jb2","AK to the 3rd or 11th"],["jy4","D9 trines for jyotish"]],
 d10n:[["d10","D10"],["d10l","D10 lagna"],["akd10","AK in D10"],["gl1","D10 lagna grahas"],["g10","D10 10th grahas"],["b2","2nd"],["b3","3rd"],["b4","4th"],["b5","5th"],["b6","6th"],["b7","7th"],["b8","8th"],["b9","9th"],["b10","10th"],["b11","11th"],["b12","12th"],["dik","Dikpala"],["oe","Gender"],["yuga","Yuga"],["lo1","D1 lagna lord"],["lo2","Narayana"],["lo3","D10 10th lord"],["lo4","D10 lagna lord"],["sat","Saturn’s trines"],["fame","Fame"],["exdeb","Exalted or debilitated"],["av","Avatar"],["mv","Mahavidya"],["mks_ak","MKS from the AK"],["mks_al","MKS from the AL"],["mks_l","MKS from the lagna"],["deb","Debilitated"],["nb","Neecha Bhanga"],["jb3","7th and 6th"],["jb4","Mercury and MKS"],["sup","D1 on D10"],["rajya","Rajya pada"]],
 x_rem:[["r_mks","MKS"],["r_deb","Debilitation"],["r_mot","Motivation"],["r_sk","Skill"]]};
const REF={
 D10CALC:`<p>Divide each rashi into ten parts of 3°. Odd rashis start from the same rashi, even rashis from the 9th from it, moving one rashi per part. At exactly 6° Taurus: part 3, so count Capricorn, Aquarius, Pisces; the graha goes to Pisces.</p>`,
 GTABLE:T([["Sun","Government, administration, management"],["Moon","Nursing, childcare, hospitality, food, customer care"],["Mars","Engineering, construction, surgery, emergency work, sport"],["Mercury","Accounting, analysis, sales, software, writing"],["Jupiter","Education, law, consulting, training"],["Venus","Design, fashion, jewellery, arts, client relations, diplomacy"],["Saturn","Manufacturing, logistics, compliance, quality control, operations"],["Rahu","Technology, digital media, e-commerce, market research, international work"],["Ketu","Diagnostics, electronics, software testing, research, Jyotisha"]],["Graha","Grahas at work"]),
 TENTH:`<ol><li>Find the 10th lord and the other bhava it owns.</li><li>See where it sits (by the Chalit).</li><li>Read its rashi and that rashi’s lord, its dignity, strength and sambandha.</li><li>Read its drishtis, and which bhava lords sit in the 10th.</li></ol>`+T([["1st","Steps forward, takes ownership, becomes known for the work","The Lagna lord brings the person’s abilities; the job is shaped around their strengths"],["2nd","Livelihood through resources, speech, accounts, assets","Speech, food and family resources come into the work"],["3rd","Repeated practice, field visits, writing, initiative","Practised skill, communication, self-effort"],["4th","Works from a base: premises, land, vehicles, learning facilities","A base, property, early education, care"],["5th","Teacher, creator, adviser; work that lets them design or decide","Teaching ability, creativity, judgement"],["6th","Service, routines, problem solving, deadlines, competition","Staff duties, disputes, debt, recurring problems"],["7th","Clients, contracts, public dealings, negotiation","Clients, partners, agreements, even in a salaried job"],["8th","Hidden causes, shared resources, major changes, disruptions","Confidential work, crisis, other people’s resources"],["9th","Advanced study, mentors, principles, distant institutions, higher qualification or teaching","A mentor, a qualification, a guiding principle"],["10th","Its own field: a clear role, if the chart supports it","—"],["11th","A wider network, an audience, gains","Networks, targets, a large organisation"],["12th","Foreign projects, institutions, private work, expenditure","Foreign operations, expenses, confidential work"]],["Bhava","10th lord goes there","Its lord comes to the 10th"])+`<p>For a personal move abroad, read the D1 Lagna and its lord, the 4th, the 12th and the running dasha.</p>`,
 SIX:T([["Sun","Administrative jobs: government clerk or administrator, supervisor, clear hierarchy and rules"],["Moon","Public-facing and caring roles: hospitality, nursing, customer care, HR, social services"],["Mars","Action and high pressure: engineering, army or police, fire service, mechanics, operations, field technical work"],["Mercury","Analytical or communication-heavy: coding, software support, finance, accounts, documentation, sales support"],["Jupiter","Teaching and guiding roles"],["Venus","Comfort and beauty"],["Saturn","Hard labour and routine"],["Rahu","High technology"],["Ketu","Precision work in isolation"]],["Graha","On the 6th: ability to work under pressure, job suitability"])+T([["Mercury","Business, accounting, information, intellectual property","Coding, IT support, bookkeeping, documentation, data entry"],["Jupiter","Teaching, advising, consulting","Training, counselling, legal support"],["Venus","Art, luxury, design, hospitality","Spa, retail, hotel and design support"],["Saturn","Industry, labour, systems, structure","Routine, long shifts, logistics, warehouses, security"],["Rahu","Emerging tech, AI, media, research","Complex IT, digital marketing, broadcasting, labs"],["Ketu","Microelectronics, special research, healing, occult","Quiet precision work, chip design, low-level code, testing"]],["Graha","On the 10th","On the 6th"]),
 AMK:T([["Sun","Government, senior administration, leadership"],["Moon","Nursing, counselling, hospitality, HR, customer care, early education, wellness"],["Mars","Surgery, mechanics, engineering, construction, defence, police, fitness"],["Mercury","Sales, accounting, documentation, coding, commerce"],["Jupiter","Education, law, institutional leadership, consultancy"],["Venus","Arts, fashion, perfume, jewellery, hospitality, luxury"],["Saturn","Operations, SOPs, quality, audit, editing, administration, agriculture"],["Rahu","Emerging tech, media, international work"]],["AmK","Work"])
  +T([["1st","Presence, a self-led venture"],["2nd","Speech, family resources, banking, valuation, food, jewellery"],["3rd","Initiative, communication, sales, media"],["4th","Land, housing, vehicles, care, safety"],["5th","Creative judgement, education, children, sport, entertainment, speculation"],["6th","Service, problem solving, healing, litigation, defence, debt recovery"],["7th","Clients, partners, trade, negotiation, PR"],["8th","Research, surgery, crisis, investigation, taxes, inheritance, occult"],["9th","Law, higher learning, philosophy, spiritual service, international travel"],["10th","Visible responsibility, executive growth; check the AK to the 10th"],["11th","Gains through networks, teaching, consulting, marketing"],["12th","Overseas work, retreats, hospitals, prisons, fund administration"]],["AmK bhava","Where the work happens"])
  +T([["Aries","Action, engineering, operations","Libra","Law, diplomacy, design, partnership"],["Taurus","Wealth, finance, luxury","Scorpio","Surgery, investigation, depth, occult study"],["Gemini","Writing, communication, media, analysis","Sagittarius","Law, teaching, philosophy, long journeys"],["Cancer","Care, hospitality, real estate","Capricorn","Corporate structure, steady advancement"],["Leo","Government, leadership","Aquarius","Technology, innovation, large systems"],["Virgo","Analysis, data, health","Pisces","Spirituality, healing, the arts"]],["AmK rashi","Emphasis","AmK rashi","Emphasis"]),
 DIK:T([["Indra","E","Sun","0–3°","27–30°","Command, administration, government"],["Agni","SE","Venus","3–6°","24–27°","Engineering, operations, firefighting, defence"],["Yama","S","Mars","6–9°","21–24°","Law, police, compliance"],["Nairruti","SW","Rahu","9–12°","18–21°","Crisis, disaster, labour"],["Varuna","W","Saturn","12–15°","15–18°","Medicine, chemicals, shipping, water"],["Vayu","NW","Moon","15–18°","12–15°","Transport, media, sales, writing, networking"],["Kubera","N","Mercury","18–21°","9–12°","Banking, accounts, audit, tax"],["Ishana","NE","Jupiter","21–24°","6–9°","Education, consulting, counselling, jyotisha"],["Brahma","Below","4th house","24–27°","3–6°","Property, architecture, infrastructure, mining"],["Ananta","Above","10th house","27–30°","0–3°","Expansion, ambition, recognition, spiritual leadership"]],["Dikpala","Direction","Graha","Odd sign","Even sign","Work"]),
 AVATAR:T([...Object.keys(G).map(id=>[gmark(id),G[id].av,G[id].mv]),["Lagna","Kalki","Bhairavi"]],["Graha","Avatar (inspiration)","Mahavidya (knowledge)"]),
 MKS:`<p>Severity, highest first: Mercury, Sun, Saturn, Jupiter, Moon, Mars, Venus, Rahu and Ketu.</p>`+T(Object.keys(G).map(id=>[gmark(id),ordinal(G[id].mks),G[id].d10!==G[id].mks?ordinal(G[id].d10)+" (per the slides)":ordinal(G[id].d10),G[id].deb||"—"]),["Graha","MKS","In the Dasamsa slides","Debilitated"]),
 KP:T([["Business","2, 7, 10, 11","11","9"],["Job","6, 10, 2","7","5"],["Medicine","4, 5, 9, 11 with 6, 8, 12","","3"],["Law","6, 7, 9, 10","","12"],["IT","3, 5, 11","12","6"],["Teaching","4, 5, 9","","4"],["Defence","3, 6, 10","","12"],["Arts","3, 5, 11, 2","","8"],["Spirituality","5, 8, 12","2","6"]],["Field","Houses","Supports","Blocks"])+`<p>Business: Mercury breathes, Saturn doesn’t suffocate. Government: Sun and Jupiter raise, Saturn sustains. Finance: Mercury counts, Jupiter multiplies, Venus attracts. Medicine: Mars cuts, Moon heals, Ketu diagnoses. Law: Jupiter knows, Saturn enforces. Technology: Mars builds, Mercury codes, Rahu disrupts. Arts: Venus beautifies, Moon expresses, Rahu broadcasts. Spirituality: Ketu empties, Jupiter enlightens, Mercury interprets.</p>`,
 REMEDY:`<p><a href="${REMEDIES}" target="_blank" rel="noopener">Open D10 Remedies</a> for the names, mantras and shlokas. The avatar and Mahavidya of each graha are in the D10 tables.</p>`};
SECTIONS.forEach(s=>{if(Array.isArray(s.ref))s.ref=s.ref.map(k=>REF[k]||"").join("")});
function ordinal(n){return n+(n===1?"st":n===2?"nd":n===3?"rd":"th")}

/* ================================================= CHECKLIST
   The 20 points from the class checklist, in its order. The reminder under each comes from the class slides;
   where the slides say nothing, there is none. */
const CHECK=[
 ["Grahas influencing Lagna","Lagna and its varna show the nature. Grahas at work: Sun administration, Moon care, Mars engineering, Mercury analysis, Jupiter teaching, Venus design, Saturn operations, Rahu technology, Ketu research."],
 ["Grahas influencing 10H","The 10th is the work itself. Read the 10th lord, the other bhava it owns, where it sits, its rashi, dignity and drishti, and the lords sitting in the 10th."],
 ["Grahas influencing 6H","The 6th is the job and the pressure it can handle. Sun admin, Moon caring roles, Mars high pressure, Mercury analytical, Jupiter teaching, Venus comfort and beauty, Saturn routine, Rahu high-tech, Ketu precision work alone."],
 ["Grahas as AmK","AmK turns ability into livelihood: the graha is the kind of work, the rashi how, the bhava where. Count from the AK to the AmK."],
 ["AmK in all 12 houses","Where the work happens: 2nd banking and speech, 3rd sales and media, 6th service and healing, 7th clients and trade, 8th research and surgery, 9th law and higher learning, 10th executive growth, 11th networks, 12th overseas."],
 ["AmK in all 12 Rashis","How the work is done: Aries action, engineering; Taurus finance; Gemini writing, media; Cancer care, real estate; Leo government; Virgo analysis, health; Libra law, design; Scorpio surgery, investigation; Sagittarius teaching, law; Capricorn corporate structure; Aquarius technology; Pisces spirituality, healing."],
 ["AK in D-10","Place the D1 AK in D10: its bhava from the D10 Lagna is what draws you to work and what the work asks you to learn."],
 ["AK in D10","AK in the Dasamsa: the soul’s intention, why you choose the work, and the karma it purifies."],
 ["Devatas of D-10","Dikpala from the D1 Lagna degree (odd rashis forward, even reverse). The Dasa avatar of a graha gives the right inspiration, its Mahavidya the knowledge."],
 ["Male/Female Rasis in D1 and D10 Lagna","Male to male: work for self. Female to female: work as dharma. Male to female: from self to service. Female to male: from service to personal goals."],
 ["Yuga rashi concept","Fire is Satya yuga, strong even when debilitated. Water is Dvapara, mentors help. Air is Treta, funds and networks. Earth is Kali, very hard work."],
 ["D10 Lagna and LL","D10 Lagna is the approach and reputation in work. Read the D1 Lagna lord in D10, the D1 10th lord in D10, the D10 10th lord and the D10 Lagna lord."],
 ["D10 MKS","Judge from the AK in D10 first, the AL of D10 second, the D10 Lagna third. Severity: Mercury, Sun, Saturn, Jupiter, Moon, Mars, Venus, Rahu and Ketu."],
 ["Business possibility or Job?","Business: strong Mercury, the 7th and 11th, D9 AK to the 3rd or 11th, D10 7th stronger than the 6th, dasha of 7th or 11th lords. Job: strong 6th, Mercury weak or in MKS."],
 ["Special Yogas in D10","Chandra-Mangala, AK and AmK together, AmK and 10th lord exchange, 10th lord in the 11th, 5th and 10th lords in the 11th."],
 ["Narayana Concept","The D1 10th lord in D10: well placed means success."],
 ["Can I be a Jyotishi?","Jupiter well placed in D10, with Venus, Mercury, Moon, Ketu and Sun. Guru-Shukra link, Gaja-Kesari, Guru-Budha, Guru with the AL."],
 ["Vak Siddhi indications","Jupiter to the 2nd, 2nd lord, AL, AK or AmK. Moon or Mercury in trine, Ketu in trine to Jupiter, Ketu in the 2nd, 5th or 8th, Mercury in Jupiter’s rashis."],
 ["Moon’s motivation","The 9th from the Moon strong, Mercury ruling the 9th from the Moon, benefics in the 2nd from the Moon, grahas in the 12th from the Moon, Jupiter 5th from the Moon."],
 ["All the Dhana Yogas taught in 1st Sem",""]];
const CKEYS=CHECK.flatMap((_,i)=>["ck"+(i+1),"cn"+(i+1)]);
const isCK=k=>/^c[kn]\d+$/.test(k)||RX.key(k);
function checklistHTML(ed){
 return `<p class="ckcount small muted" id="ckcount"></p><ol class="cklist">${CHECK.map(([t,r],i)=>{const n=i+1;
  return `<li class="ck"><label class="cktop">${ed?`<input type="checkbox" class="ckbox" data-k="ck${n}">`:`<span class="ckro" data-k="ck${n}" aria-hidden="true"></span>`}<span class="cknum">${n}</span><span class="cktitle">${esc(t)}</span></label>
   ${r?`<p class="ckhint">${esc(r)}</p>`:""}
   ${ed?`<textarea class="cknote" data-k="cn${n}" rows="1" maxlength="12000" aria-label="Notes on ${esc(t)}" placeholder="Notes"></textarea>`:`<p class="rov cknote-ro" data-k="cn${n}"></p>`}</li>`}).join("")}</ol>`;
}
function paintCK(){RX.paint();
 const el=$("#ckcount");if(!el)return;let n=0;
 const own=viewUid()===ME&&view()==="me";const d=STUDENTS[viewUid()]||clean(null);
 CHECK.forEach((_,i)=>{const k="ck"+(i+1);const box=$(`input[data-k="${k}"]`);const on=box?box.checked:(d.notes[k]==="1");if(on)n++;
  const li=(box||$(`.ckro[data-k="${k}"]`))?.closest("li");if(li)li.classList.toggle("done",on)});
 el.textContent=`${n} of ${CHECK.length} checked`;
}
const PREF=F("pref","What the querent wants, has studied, and can do","Ask first, as the class notes say: their preferences, training and abilities. Write them here so you test the chart against them, not the other way round.");
const FKEYS=new Set([...SECTIONS.flatMap(s=>s.f.map(f=>f.k)),"pref",...CKEYS]);
const OPTSECS=SECTIONS.filter(s=>s.opts!==false).map(s=>s.id);
const SHORT=Object.fromEntries(SECTIONS.map(s=>[s.id,s.short||s.t]));
const CID=/^[a-z0-9]{1,12}$/;
const newCid=()=>Math.random().toString(36).slice(2,9)||"x"+Date.now().toString(36).slice(-6);
const ALLF=SECTIONS.reduce((n,s)=>n+s.f.length,0)+1;

/* ================================================= STATE */
let db=null,user=null,ME=null,RO=false,DBON=false,LOADED=false,LOADNOTE="";
let STUDENTS={};          /* uid → cleaned doc */
const PEOPLE={},PNAME={};
const CHARTS={};          /* uid → {tab:{img,t}} */
const CHSUB={};           /* uid → unsubscribe */
const LOCALIMG={};        /* tab → data url waiting to save */
let TAB=store.get("tab","d1");if(!TABK.includes(TAB))TAB="d1";
let ZOOM=0;
const SECIDS=SECTIONS.map(s=>s.id);
let SEC=store.get("sec","d1");if(!SECIDS.includes(SEC))SEC="d1";
function showSec(id){if(!SECIDS.includes(id))return;SEC=id;store.set("sec",id);$$(".nsec").forEach(el=>{el.hidden=el.id!=="n-"+id});const ns=$("#nsec");if(ns&&ns.value!==id)ns.value=id;$$(`#n-${id} textarea`).forEach(grow);paintSecBtns();paintOpts();const sb=$(".notes");if(sb&&sb.getBoundingClientRect().top<0)sb.scrollIntoView({block:"start"})}
function stepSec(d){const i=SECIDS.indexOf(SEC)+d;if(i>=0&&i<SECIDS.length)showSec(SECIDS[i])}
function paintSecBtns(){const p=$("#nprev"),n=$("#nnext");if(p)p.disabled=SEC===SECIDS[0];if(n)n.disabled=SEC===SECIDS[SECIDS.length-1]}
const DIRTY=new Set();
let CAREERS=[{i:newCid(),n:""}],CDIRTY=false;
let VOTES={},VPEND=0;
let MD={g:"",d:"",w:"start"},MDDIRTY=false;
let SAVE="";

function clean(d){
 const o={notes:{},careers:[],votes:{},md:null,t:0};if(!d||typeof d!=="object")return o;
 if(d.notes&&typeof d.notes==="object"){const n=d.notes;for(const k in n){if((FKEYS.has(k)||RX.key(k))&&typeof n[k]==="string")o.notes[k]=n[k].slice(0,12000)}
  const MV=window.NOTES_MOVED||{};for(const k in n){if(typeof n[k]!=="string"||!n[k].trim())continue;const m=/^([ln])_(.+)$/.exec(k);if(!m||!MV[m[2]])continue;const t=m[1]+"_"+MV[m[2]];if(t in n)continue;if(m[1]==="l"){if(!o.notes[t])o.notes[t]=n[k]}else{const cur=o.notes[t]||"",v=n[k].trim();if(!cur.includes(v))o.notes[t]=((cur.trim()?cur.trim()+"\n\n":"")+v).slice(0,12000)}}
  for(const t in MERGE){if((o.notes[t]||"").trim())continue;const parts=MERGE[t].map(([k,l])=>typeof n[k]==="string"&&n[k].trim()?`${l}: ${n[k].trim()}`:"").filter(Boolean);if(parts.length)o.notes[t]=parts.join("\n\n").slice(0,12000)}}
 if(Array.isArray(d.careers)){const seen=new Set();d.careers.slice(0,24).forEach((x,j)=>{let c=null;
   if(typeof x==="string")c={i:"l"+j,n:x};else if(x&&typeof x==="object"&&typeof x.n==="string"&&typeof x.i==="string"&&CID.test(x.i))c={i:x.i,n:x.n};
   if(c&&c.n.trim()&&!seen.has(c.i)&&o.careers.length<20){seen.add(c.i);o.careers.push({i:c.i,n:c.n.slice(0,120)})}})}
 if(d.votes&&typeof d.votes==="object")for(const sid of OPTSECS){const v=d.votes[sid];if(!v||typeof v!=="object")continue;const m={};for(const c in v){if(CID.test(c)&&(v[c]===1||v[c]===-1))m[c]=v[c]}if(Object.keys(m).length)o.votes[sid]=m}
 if(d.md&&typeof d.md==="object"&&DY[d.md.g])o.md={g:d.md.g,d:typeof d.md.d==="string"?d.md.d.slice(0,10):"",w:d.md.w==="end"?"end":"start"};
 if(typeof d.t==="number")o.t=d.t;
 return o;
}
const myEntry=u=>(window.__entryName&&window.__entryName(u))||"";
const nameOf=u=>u===ME?"You":(PNAME[u]||PEOPLE[u]||myEntry(u)||"A classmate");
const possess=u=>u===ME?"Your":(PNAME[u]||PEOPLE[u]||myEntry(u)?`${PNAME[u]||PEOPLE[u]||myEntry(u)}’s`:"A classmate’s");
const canEdit=()=>DBON&&!RO&&!!ME;

/* ================================================= SAVING: one write at a time per document */
const QUEUE={};
function enqueue(path,fn){const p=(QUEUE[path]||Promise.resolve()).catch(()=>{}).then(fn);QUEUE[path]=p;return p}
let inflight=0;
function track(p){inflight++;paintSave("Saving…");return p.then(()=>{inflight--;if(!inflight)paintSave(DIRTY.size||CDIRTY||MDDIRTY?"Saving…":"Saved")},e=>{inflight--;if(e&&e.code==="invalid_argument"){RO=true;paintRO()}paintSave("Couldn’t save. Your text is still here; keep the page open and try again.",true);throw e})}
function writeMine(patch){
 const path="students/"+ME;
 return track(enqueue(path,async()=>{const ref=db.doc(path);const s=await ref.get();const v={...patch,t:Date.now()};if(s.exists)await ref.update(v);else await ref.set(v)}));
}
let noteTimer=null;
function queueNote(k){DIRTY.add(k);paintSave("Saving…");clearTimeout(noteTimer);noteTimer=setTimeout(flushNotes,900)}
function flushNotes(){
 if(!canEdit()||!DIRTY.size)return;const notes={};const keys=[...DIRTY];
 keys.forEach(k=>{const el=$(`textarea[data-k="${k}"],input.ckbox[data-k="${k}"]`);if(el)notes[k]=el.type==="checkbox"?(el.checked?"1":""):el.value.slice(0,12000)});DIRTY.clear();
 writeMine({notes}).catch(()=>keys.forEach(k=>DIRTY.add(k)));
}
let carTimer=null;
function queueCareers(){CDIRTY=true;paintSave("Saving…");clearTimeout(carTimer);carTimer=setTimeout(()=>{if(!canEdit())return;CDIRTY=false;writeMine({careers:CAREERS.filter(c=>c.n.trim()).map(c=>({i:c.i,n:c.n.trim().slice(0,120)})).slice(0,20)}).catch(()=>{CDIRTY=true})},900)}
function setVote(sid,cid,v){
 if(!canEdit()||!OPTSECS.includes(sid)||!CID.test(cid))return;
 VOTES[sid]=VOTES[sid]||{};if(v)VOTES[sid][cid]=v;else delete VOTES[sid][cid];
 VPEND++;writeMine({votes:{[sid]:{[cid]:v||0}}}).catch(()=>{}).finally(()=>{VPEND--});
 paintOpts();paintSummary();
}
function addOption(name,sid){
 name=name.trim().slice(0,120);if(!name||!canEdit())return false;
 const live=CAREERS.filter(c=>c.n.trim());if(live.length>=20)return false;
 const hit=live.find(c=>c.n.trim().toLowerCase()===name.toLowerCase());
 if(hit){if(sid)setVote(sid,hit.i,1);return true}
 const c={i:newCid(),n:name};CAREERS=[...live,c];queueCareers();
 if(sid)setVote(sid,c.i,1);else{paintOpts();paintSummary()}
 paintCareers(true);paintFilled();return true;
}
let mdTimer=null;
function queueMD(){MDDIRTY=true;clearTimeout(mdTimer);if(!canEdit())return;paintSave("Saving…");mdTimer=setTimeout(()=>{MDDIRTY=false;writeMine({md:{g:MD.g,d:MD.d,w:MD.w}}).catch(()=>{MDDIRTY=true})},700)}
window.addEventListener("beforeunload",e=>{if(DIRTY.size||CDIRTY||MDDIRTY||inflight){flushNotes();e.preventDefault();e.returnValue=""}});

/* ================================================= IMAGES */
function loadImage(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file);const im=new Image();im.onload=()=>{res(im)};im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error("not an image"))};im.src=url})}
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
async function upload(file,tab){
 if(!canEdit())return;
 if(!file||!/^image\//.test(file.type)){vmsg("That file isn’t a picture. Use a screenshot (PNG or JPEG).",true);return}
 vmsg("Preparing the picture…");
 let url;try{url=await compress(file)}catch(e){vmsg("That picture couldn’t be read. Try another screenshot.",true);return}
 if(!IMGOK(url)){vmsg("That picture couldn’t be read. Try another screenshot.",true);return}
 LOCALIMG[tab]=url;if(TAB===tab)paintStage();paintTabs();vmsg("Saving the picture…");
 try{
  await track(enqueue(`students/${ME}/charts/${tab}`,()=>db.doc(`students/${ME}/charts/${tab}`).set({img:url,t:Date.now()})));
  delete LOCALIMG[tab];(CHARTS[ME]||(CHARTS[ME]={}))[tab]={img:url,t:Date.now()};
  writeMine({}).catch(()=>{});               /* so you appear in the class list */
  vmsg("Saved.");
 }catch(e){delete LOCALIMG[tab];paintStage();paintTabs();vmsg("The picture couldn’t be saved. Try again.",true)}
}
async function removeChart(tab){
 if(!canEdit())return;
 try{await track(enqueue(`students/${ME}/charts/${tab}`,()=>db.doc(`students/${ME}/charts/${tab}`).delete()));if(CHARTS[ME])delete CHARTS[ME][tab];paintStage();paintTabs();vmsg("Removed.")}
 catch(e){vmsg("It couldn’t be removed. Try again.",true)}
}

/* ================================================= CONNECT */
async function connect(){
 const timer=setTimeout(()=>{if(!LOADED){LOADNOTE="Your saved workbook can’t be reached yet. Keep the page open; it will appear when it loads.";LOADED=true;paintRO();paintAll()}},10000);
 try{[db,user]=await Promise.all([claude.use("db"),claude.use("user")])}catch(e){db=null}
 if(!db){clearTimeout(timer);DBON=false;LOADED=true;paintRO();paintAll();return}
 DBON=true;
 if(user){try{ME=await user.id()}catch(e){ME=null}try{if(await user.can("data.write")===false)RO=true}catch(e){}}
 if(!ME)RO=true;
 let pending=2;const done=snap=>{if(!snap.metadata.fromCache&&--pending<=0&&!LOADED){LOADED=true;LOADNOTE="";clearTimeout(timer);paintRO();paintAll()}};
 db.collection("students").onSnapshot(snap=>{
  const next={};snap.docs.forEach(d=>{if(/^[A-Za-z0-9_-]{1,128}$/.test(d.id))next[d.id]=clean(d.data())});STUDENTS=next;
  if(ME&&!snap.metadata.fromCache)adoptMine();
  resolveNames();done(snap);paintAll(true);
 },()=>{clearTimeout(timer);LOADNOTE="The workbook stopped updating. Reopen the page to try again.";LOADED=true;paintRO()});
 db.collection("people").onSnapshot(snap=>{snap.docs.forEach(d=>{const n=d.data()?.n;if(typeof n==="string"&&n.trim())PEOPLE[d.id]=n.trim().slice(0,60)});resolveNames();done(snap);paintAll(true)},()=>{done({metadata:{fromCache:false}})});
 if(ME)watchCharts(ME);
 paintRO();
}
function adoptMine(){
 const m=STUDENTS[ME]||clean(null);
 if(!CDIRTY&&!(document.activeElement&&document.activeElement.closest(".careers")))CAREERS=m.careers.length?m.careers.map(c=>({...c})):[{i:newCid(),n:""}];
 if(!VPEND)VOTES=JSON.parse(JSON.stringify(m.votes||{}));
 if(!MDDIRTY&&!(document.activeElement&&document.activeElement.closest(".mdform"))&&m.md)MD={...m.md};
}
function watchCharts(uid){
 if(CHSUB[uid]||!db)return;
 CHSUB[uid]=db.collection(`students/${uid}/charts`).onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{const x=d.data();if(TABK.includes(d.id)&&x&&IMGOK(x.img))o[d.id]={img:x.img,t:x.t||0}});CHARTS[uid]=o;if(viewUid()===uid){paintTabs();paintStage()}if(view()==="class")paintClass()},()=>{});
}
function unwatchCharts(uid){if(uid===ME||!CHSUB[uid])return;try{CHSUB[uid]()}catch(e){}delete CHSUB[uid];delete CHARTS[uid]}
let nameTimer=null;
function resolveNames(){clearTimeout(nameTimer);nameTimer=setTimeout(async()=>{if(!user)return;const ids=new Set([...Object.keys(STUDENTS),...Object.keys(PEOPLE)]);if(ME)ids.add(ME);
 try{const ps=await user.profiles([...ids]);let ch=false;for(const id in ps){const n=ps[id]?.name||"";if(n&&PNAME[id]!==n){PNAME[id]=n;ch=true}}if(ch)paintAll(true)}catch(e){}},300)}

/* ================================================= VIEWS */
const M=$("#main");
const view=()=>{const h=decodeURIComponent(location.hash.slice(1));return h.startsWith("student/")?"student":h==="class"?"class":"me"};
const viewUid=()=>{const v=view();if(v==="me")return ME;if(v==="student"){const u=decodeURIComponent(location.hash.slice(1)).slice(8);return /^[A-Za-z0-9_-]{1,128}$/.test(u)?u:null}return null};
const editable=()=>view()==="me"&&canEdit()&&LOADED;

function viewer(uid){
 return `<section class="viewer" aria-label="Chart screenshots">
  <div class="vhead"><p class="label">Charts</p><span class="small muted" id="vcount"></span></div>
  <div class="ctabs" role="tablist" id="ctabs"></div>
  <div class="stage" id="stage" tabindex="0"></div>
  <div class="vbar" id="vbar"></div>
 </section>`;
}
function fieldHTML(f,ed){
 return `<label class="fld${/^[sn]_/.test(f.k)?" half":""}"><span>${esc(f.l)}</span>${ed?`<textarea data-k="${f.k}" rows="${f.r||3}" maxlength="12000"${f.s?` placeholder="${esc(f.s)}"`:""}></textarea>`:`<p class="rov" data-k="${f.k}"></p>`}</label>`;
}
function dashaHTML(own){
 return `<section class="dpanel" id="n-dasha" aria-label="Vimshottari dasha"><p class="label">Timing</p><h2>Vimshottari dasha</h2>
   <p>Enter the first Mahadasha of the chart and the date your software gives for it. The rest is worked out here.</p>
   ${own?`<div class="mdform"><label><span class="label">First Mahadasha</span><select id="mdg"><option value="">Choose a graha</option>${DO.map(g=>`<option value="${g}">${esc(gname(g))}</option>`).join("")}</select></label>
   <label><span class="label">Date</span><input type="date" id="mdd"></label>
   <label><span class="label">That date is when it</span><select id="mdw"><option value="start">starts</option><option value="end">ends</option></select></label></div>`:`<p class="rov" id="mdro"></p>`}
   <p class="running" id="running"></p><div class="dasha" id="dasha"></div></section>`;
}
function notesHTML(ed){
 return `<section class="notes" aria-label="Notes">
  <p class="banner" id="banner"></p>
  <div class="pin">
   <div class="pinrow"><select id="nsec" aria-label="Slide">${RV.opts()}</select>${RV.nav()}<span class="optstrip"><span id="pnames"></span></span><button class="linkish" type="button" id="opedit" aria-expanded="false" aria-controls="opedbox">${ed?"Edit":"Options"}</button><span class="small muted" id="savestate" role="status" aria-live="polite"></span></div>
   <div class="opedbox" id="opedbox" role="dialog" aria-label="Career options" hidden><p class="ophd"><b>Career options</b><button class="tbtn" type="button" id="opdone">Done</button></p>${ed?`<ol class="careers" id="careers"></ol><button class="tbtn" type="button" id="addcar">Add an option</button>`:`<ol class="careers ro" id="careers"></ol>`}</div>
  </div>
  ${RV.body(ed)}
 </section>`;
}
function renderWorkbook(uid,ed){
 const own=uid===ME;
 M.innerHTML=`<div class="ph wbhead"><p class="label">${own?"Career workbook":"Classmate’s workbook"}</p><h1 id="wbtitle">${esc(own?"Your workbook":possess(uid)+" workbook")}</h1>
  <p class="lede">${own?RV.lede:"Read-only. Their screenshots are on the left and their ticks and notes on the right."}</p></div>
  <div class="wb"><div class="left">${viewer(uid)}${dashaHTML(own&&view()==="me")}</div>${notesHTML(ed)}</div>`;
 paintSave(SAVE);paintTabs();paintStage();fillNotes(true);paintDasha();paintCareers(true);paintOpts();paintSummary();paintRO();paintFilled();
 if(ed)bindNotes();bindPin();if(own&&view()==="me")bindDasha();
 RV.bind();RX.grow($(".notes"));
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
 paintClass();paintRO();
}
function paintClass(){
 const el=$("#slist");if(!el)return;
 const filled=d=>Object.entries(d.notes).filter(([k,v])=>!isCK(k)&&v.trim()).length+(d.md?1:0)+(d.careers.length?1:0);
 const ids=Object.keys(STUDENTS).sort((a,b)=>(a===ME?-1:b===ME?1:(STUDENTS[b].t||0)-(STUDENTS[a].t||0)));
 if(!ids.length){el.innerHTML=`<p class="empty">${LOADED?"No one has started a workbook yet.":"Loading…"}</p>`;return}
 el.innerHTML=ids.map(u=>{const d=STUDENTS[u];return `<a href="${u===ME?"#me":"#student/"+encodeURIComponent(u)}"><span class="nm">${esc(u===ME?"You":nameOf(u))}</span><span class="meta">${filled(d)} of ${ALLF+2} filled</span><span class="meta">${d.t?esc(fmt(d.t)):""}</span></a>`}).join("");
}

/* ================================================= PAINT */
function paintTabs(){
 const el=$("#ctabs");if(!el)return;const uid=viewUid();const ch=CHARTS[uid]||{};
 el.innerHTML=TABS.map(([k,l])=>{const has=!!(ch[k]||(uid===ME&&LOCALIMG[k]));return `<button type="button" role="tab" id="tab-${k}" aria-selected="${k===TAB}" class="${has?"has":""}" data-tab="${k}"><span class="dot" aria-hidden="true"></span>${esc(l)}<span class="sr-only">${has?", has a screenshot":", empty"}</span></button>`}).join("");
 $$("#ctabs button").forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
 const n=Object.keys(ch).length;const c=$("#vcount");if(c)c.textContent=n?`${n} of ${TABS.length} added`:"";
}
function setTab(k){if(!TABK.includes(k))return;TAB=k;ZOOM=0;store.set("tab",k);paintTabs();paintStage()}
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
const grow=el=>{el.style.height="auto";el.style.height=el.scrollHeight+2+"px"};
function fillNotes(force){
 const uid=viewUid();const d=STUDENTS[uid]||clean(null);
 $$("textarea[data-k]").forEach(el=>{const k=el.dataset.k;if(!force&&(DIRTY.has(k)||el===document.activeElement))return;const v=d.notes[k]||"";if(el.value!==v){el.value=v;grow(el)}else if(force)grow(el)});
 $$("p.rov[data-k]").forEach(el=>{const v=(d.notes[el.dataset.k]||"").trim();el.textContent=v||(isCK(el.dataset.k)?"":"Not filled in");el.classList.toggle("muted",!v)});
 $$("input.ckbox[data-k]").forEach(el=>{if(!force&&DIRTY.has(el.dataset.k))return;el.checked=d.notes[el.dataset.k]==="1"});
 $$(".ckro[data-k]").forEach(el=>{el.textContent=d.notes[el.dataset.k]==="1"?"✓":""});
 paintCK();
}
function bindNotes(){
 $$("textarea[data-k]").forEach(el=>{el.addEventListener("input",()=>{grow(el);if(canEdit())queueNote(el.dataset.k);paintFilled()});el.addEventListener("blur",()=>{if(DIRTY.size){clearTimeout(noteTimer);flushNotes()}})});
 $$("input.ckbox[data-k]").forEach(el=>el.addEventListener("change",()=>{if(canEdit()){DIRTY.add(el.dataset.k);clearTimeout(noteTimer);flushNotes()}paintCK()}));
 const add=$("#addcar");if(add)add.onclick=()=>{if(CAREERS.length>=20)return;CAREERS.push({i:newCid(),n:""});paintCareers(true);const ins=$$("#careers input");ins[ins.length-1]?.focus()};
 const pf=$("#paddopt");if(pf)pf.onsubmit=e=>{e.preventDefault();const inp=$("input",pf);if(addOption(inp.value,null))inp.value=""};
}
function bindDasha(){
 const g=$("#mdg"),d=$("#mdd"),w=$("#mdw");if(!g)return;
 const sync=()=>{MD={g:g.value,d:d.value,w:w.value};paintDasha();queueMD();paintFilled()};
 [g,d,w].forEach(x=>x.addEventListener("change",sync));d.addEventListener("input",()=>{if(/^\d{4}-\d{2}-\d{2}$/.test(d.value))sync()});
}
function paintDasha(){
 const uid=viewUid();const own=uid===ME&&view()==="me";
 const md=own?MD:(STUDENTS[uid]?.md||null);
 if(own){const g=$("#mdg"),d=$("#mdd"),w=$("#mdw");if(g&&document.activeElement!==g)g.value=MD.g||"";if(d&&document.activeElement!==d)d.value=MD.d||"";if(w&&document.activeElement!==w)w.value=MD.w||"start"}
 const ro=$("#mdro");if(ro)ro.textContent=md&&md.g?`First Mahadasha ${gname(md.g)}, which ${md.w==="end"?"ends":"starts"} on ${md.d?fmt(Date.parse(md.d)):"a date not given"}.`:"Not filled in";
 const box=$("#dasha"),run=$("#running");if(!box)return;
 const D=dasha(md);if(!D){box.innerHTML="";run.innerHTML=own?`<span class="muted">The full sequence appears here once both are filled in.</span>`:"";return}
 const now=Date.now();let cur=null,curA=null;
 box.innerHTML=D.map((m,i)=>{const isNow=now>=m.s&&now<m.e;if(isNow){cur=m;curA=m.ads.find(a=>now>=a.s&&now<a.e)}
  return `<details class="${isNow?"now":""}"${isNow?" open":""}><summary><span>${gmark(m.g)} <span class="gname-full">Mahadasha</span></span><span class="dt">${esc(fmt(m.s))} – ${esc(fmt(m.e))}</span><span class="dt">${DY[m.g]} yrs</span></summary>
   <ol>${m.ads.map(a=>`<li class="${now>=a.s&&now<a.e?"now":""}"><span>${esc(G[m.g].en)} – ${esc(G[a.g].en)}</span><span class="dt">${esc(fmt(a.s))} – ${esc(fmt(a.e))}</span></li>`).join("")}</ol></details>`}).join("");
 run.innerHTML=cur?`Running now: <b>${esc(G[cur.g].en)}</b> Mahadasha, <b>${esc(G[curA.g].en)}</b> Antardasha, until ${esc(fmt(curA.e))}.`:(now<D[0].s?"These periods begin after today.":"These nine periods end before today.");
}
function ownView(){return viewUid()===ME&&view()==="me"}
function optList(uid){return ownView()?CAREERS.filter(c=>c.n.trim()):(STUDENTS[uid]?.careers||[])}
function voteMap(uid){return ownView()?VOTES:(STUDENTS[uid]?.votes||{})}
function paintCareers(force){
 const el=$("#careers");if(!el)return;const uid=viewUid();const own=ownView()&&editable();
 if(!own){const list=STUDENTS[uid]?.careers||[];el.innerHTML=list.length?list.map(c=>`<li><span>${esc(c.n)}</span></li>`).join(""):`<li class="muted"><span>None listed yet</span></li>`;return}
 if(!force&&(CDIRTY||el.contains(document.activeElement)))return;
 el.innerHTML=CAREERS.map((c,i)=>`<li><input type="text" maxlength="120" aria-label="Career option ${i+1}" data-i="${i}" placeholder="${i===0?"For example: engineer, doctor, politician, jyotishi":""}"><button type="button" data-rm="${i}" aria-label="Remove option ${i+1}">×</button></li>`).join("");
 $$("#careers input").forEach(inp=>{inp.value=CAREERS[+inp.dataset.i]?.n||"";inp.oninput=()=>{const c=CAREERS[+inp.dataset.i];if(c)c.n=inp.value;queueCareers();paintFilled();paintOpts();paintSummary()}});
 $$("#careers [data-rm]").forEach(b=>b.onclick=()=>{CAREERS.splice(+b.dataset.rm,1);if(!CAREERS.length)CAREERS=[{i:newCid(),n:""}];paintCareers(true);queueCareers();paintFilled();paintOpts();paintSummary()});
 const add=$("#addcar");if(add)add.disabled=CAREERS.length>=20;
}
function tallyOf(uid){
 const V=voteMap(uid);const t={};optList(uid).forEach(c=>{t[c.i]={up:[],down:[]}});
 for(const sid of OPTSECS){const v=V[sid]||{};for(const c in v){if(!t[c])continue;(v[c]===1?t[c].up:t[c].down).push(sid)}}
 return t;
}
let OPEDIT=false;
function setOpen(o){OPEDIT=o;paintPin();if(o){const ins=$$("#careers input");(ins.find(i=>!i.value)||ins[0])?.focus()}else{$("#opedit")?.focus()}}
function bindPin(){const b=$("#opedit");if(b)b.onclick=()=>setOpen(!isOpen());const d=$("#opdone");if(d)d.onclick=()=>setOpen(false)}
document.addEventListener("pointerdown",e=>{if(!OPEDIT)return;const pin=$(".pin");if(pin&&!pin.contains(e.target))setOpen(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&OPEDIT)setOpen(false)});
function isOpen(){return !!OPEDIT}
function paintPin(){
 const box=$("#opedbox"),b=$("#opedit");if(!box||!b)return;const o=isOpen();
 box.hidden=!o;b.setAttribute("aria-expanded",String(o));b.textContent=ownView()&&editable()?(optList(viewUid()).length?"Edit":"Add options"):"Options";
 if(o)$$("textarea",box).forEach(grow);
}
function paintOpts(){
 const el=$("#pnames");if(!el)return;const list=optList(viewUid());
 el.innerHTML=list.length?list.map(c=>`<span class="opt">${esc(c.n)}</span>`).join(""):`<span class="muted">${ownView()&&editable()?"No career options yet":"No options listed"}</span>`;
 paintPin();
}
function paintSummary(){
 const el=$("#tally");if(!el)return;const uid=viewUid();const list=optList(uid);const t=tallyOf(uid);
 if(!list.length){el.innerHTML=`<p class="empty">No career options listed yet. Add them in section 1 or from any section.</p>`;return}
 const rows=list.map((c,k)=>({c,k,u:t[c.i].up,d:t[c.i].down})).sort((a,b)=>(b.u.length-b.d.length)-(a.u.length-a.d.length)||a.k-b.k);
 const nm=ids=>ids.length?ids.map(i=>esc(SHORT[i])).join(", "):`<span class="muted">—</span>`;
 el.innerHTML=`<div class="table"><table><thead><tr><th>Option</th><th>Supported in</th><th>Struck in</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.u.length>r.d.length?"up":r.d.length>r.u.length?"down":""}"><td><b>${esc(r.c.n)}</b></td><td>${r.u.length?`✓${r.u.length} · `:""}${nm(r.u)}</td><td>${r.d.length?`✗${r.d.length} · `:""}${nm(r.d)}</td></tr>`).join("")}</tbody></table></div>`;
}
function paintFilled(){
 const el=$("#filled");if(!el)return;const uid=viewUid();let n;
 if(uid===ME&&view()==="me"){n=$$("textarea[data-k]").filter(t=>!isCK(t.dataset.k)&&t.value.trim()).length+(dasha(MD)?1:0)+(CAREERS.some(c=>c.n.trim())?1:0)}
 else{const d=STUDENTS[uid]||clean(null);n=Object.entries(d.notes).filter(([k,v])=>!isCK(k)&&v.trim()).length+(d.md?1:0)+(d.careers.length?1:0)}
 el.textContent=`${n} of ${ALLF+2} filled`;
}
function paintSave(t,err){SAVE=t;const el=$("#savestate");if(el){el.textContent=t;el.classList.toggle("err",!!err)}}
function paintRO(){
 const b=$("#banner");const v=view();
 let t="";
 if(!DBON&&LOADED)t=window.__webSave?"Saving isn’t working right now, so your notes and charts can’t be kept. Reload the page to try again.":"Saving isn’t available in this view, so your notes and charts can’t be kept here. Open the page signed in to Claude to fill in your workbook.";
 else if(LOADNOTE)t=LOADNOTE;
 else if(v==="me"&&DBON&&RO)t="You can read this page but not save to it. To fill in your workbook, ask whoever shared it to share it with you as a Contributor.";
 else if(v==="me"&&!LOADED)t="Loading your workbook…";
 if(b)b.textContent=t;
 if(v==="me"){const off=!editable();$$("textarea[data-k], input.ckbox, #careers input, #careers button, #addcar, #pchips button, #paddopt input, #paddopt button").forEach(x=>{x.disabled=off});
  if(!SAVE||/Loading/.test(SAVE))paintSave("")}
}
function paintAll(fromSnap){
 const v=view();
 if(v==="class"){paintClass();return}
 const uid=viewUid();
 if(fromSnap&&v==="me"&&$("#wbtitle")){
  /* first load finished: switch the page into editing once */
  if(editable()&&!$("textarea[data-k]")){route();return}
  fillNotes(false);paintDasha();paintCareers(false);paintOpts();paintSummary();paintFilled();return}
 if(fromSnap&&v==="student"){if(LOADED&&uid&&!STUDENTS[uid]){route();return}if(!$("#wbtitle")||$("#wbtitle").dataset.uid!==uid){route();return}fillNotes(false);paintDasha();paintCareers(false);paintOpts();paintSummary();paintFilled();$("#wbtitle").textContent=possess(uid)+" workbook";return}
 if(!fromSnap&&v!=="class")route();
}

/* ================================================= ROUTER */
let lastStudent=null;
function route(){
 const v=view();
 if(lastStudent&&!(v==="student"&&viewUid()===lastStudent)){unwatchCharts(lastStudent);lastStudent=null}
 $$("#nav a[data-v]").forEach(a=>a.setAttribute("aria-current",a.dataset.v===(v==="student"?"class":v)?"page":"false"));
 if(v==="class"){document.title="Classmates — Career Workbook";renderClass();window.scrollTo(0,0);return}
 if(v==="student"){
  const uid=viewUid();
  if(!uid||(LOADED&&!STUDENTS[uid])){M.innerHTML=`<div class="ph"><p class="label">Classmates</p><h1>That workbook isn’t here</h1><p class="lede"><a href="#class">See every workbook</a>.</p></div>`;return}
  if(uid===ME){location.hash="me";return}
  lastStudent=uid;watchCharts(uid);document.title=possess(uid)+" workbook — Career Workbook";
  renderWorkbook(uid,false);$("#wbtitle").dataset.uid=uid;window.scrollTo(0,0);return}
 document.title="Career Workbook";
 renderWorkbook(ME,editable());
}
window.addEventListener("hashchange",()=>{route();window.scrollTo(0,0)});
document.addEventListener("keydown",e=>{
 if(view()==="class"||e.altKey||e.ctrlKey||e.metaKey)return;if(e.target.closest&&e.target.closest("input,textarea,select,[contenteditable]"))return;
 if(e.key==="ArrowRight"){stepTab(1);e.preventDefault()}else if(e.key==="ArrowLeft"){stepTab(-1);e.preventDefault()}
});
document.addEventListener("paste",e=>{
 if(view()!=="me"||!editable())return;if(e.target.closest&&e.target.closest("textarea,input"))return;
 const it=[...(e.clipboardData?.items||[])].find(i=>i.kind==="file"&&/^image\//.test(i.type));if(!it)return;e.preventDefault();upload(it.getAsFile(),TAB);
});

/* ================================================= MASTHEAD */
$("#nav").innerHTML=`<a href="#me" data-v="me">My workbook</a><a href="#class" data-v="class">Classmates</a><span class="sep" aria-hidden="true"></span><a href="${REMEDIES}" target="_blank" rel="noopener">D10 Remedies ↗</a>`;
$("#logo").innerHTML=mandala(30);
const THEMES=["light","dim","dark"],TN={light:"Light",dim:"Dim",dark:"Dark"};
const curTheme=()=>document.documentElement.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
const showTheme=()=>{const c=curTheme();$("#theme").textContent=TN[c];$("#theme").setAttribute("aria-label",`Theme: ${TN[c]}. Switch to ${TN[THEMES[(THEMES.indexOf(c)+1)%3]]}`)};
const t0=store.get("theme",null);if(t0&&TN[t0])document.documentElement.setAttribute("data-theme",t0);
$("#theme").onclick=()=>{const nx=THEMES[(THEMES.indexOf(curTheme())+1)%3];document.documentElement.setAttribute("data-theme",nx);store.set("theme",nx);showTheme()};showTheme();
(()=>{const ps=$$(".inv-rot p");if(ps.length<2||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=0,paused=false;const box=$(".invocation");box.addEventListener("mouseenter",()=>paused=true);box.addEventListener("mouseleave",()=>paused=false);setInterval(()=>{if(paused||document.hidden)return;ps[i].classList.remove("on");i=(i+1)%ps.length;ps[i].classList.add("on")},6000)})();

route();
connect();
}
/* the pinned line sits right under the masthead, whatever its height on this screen */
(()=>{const q=s=>document.querySelector(s);const set=()=>{const m=q(".mast");if(m)document.documentElement.style.setProperty("--mast",m.offsetHeight+"px")};set();addEventListener("resize",set);if(window.ResizeObserver&&q(".mast"))new ResizeObserver(set).observe(q(".mast"))})();
