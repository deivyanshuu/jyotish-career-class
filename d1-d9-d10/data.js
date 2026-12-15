/* D1, D9 and D10: the headings agreed in the workbook review (Dec 15), in their order.
   Each part has sections; each section has blocks; a block is a heading, its lines and a writing box.
   Ids are fixed so saved notes stay with their heading. Do not renumber them. */
window.WB=(()=>{
const S=(id,n,t,sub,b,x)=>Object.assign({id,n,t,sub,b},x||{});
const B=(id,h,l,x)=>Object.assign({id,h,l:l||[]},x||{});

const D1=[
 S("a1","1","Lagna and Lagna lord","Primary flow of energy",[B("a1",null)]),
 S("a2","2","Certain Bhava considerations","Each lord, plus grahas in and influencing its bhava",[
  B("a2a","Artha (earth) trikona: 2, 6, 10",[
   {x:"2nd: income and resources",a:"line-2nd"},
   "6th: job suitability, competition, overcoming obstacles. Grahas influencing it show the kind of service (slides 25–26)",
   "10th: work situation",
   "Environment of the 10th: rashi present and rashi drishti on it",
   "Grahas in the 10th and 6th (slides 27–29)",
   "10th lord shows ability to handle work. Read its other bhava, where it sits, its rashi and dignity, its drishti, and which lords sit in the 10th (slide 7)",
   "10L in each bhava, and each bhava lord in the 10th (slides 8–18). For example, 5L in 10th: Raja Yoga, recognition (slide 12)",
   "Saturn aspecting the 10th, or a related 6L: start from a modest job",
   "Saturn in 10th: big rise, then fall"]),
  B("a2b","7th house: business considerations",[
   "7th lord: business and clients",
   "Salary or fees: 6L in the 10th points to a job, the 7L to independent work (slides 19–21)"],
   {go:{to:"s-z1",t:"Business section"}}),
  B("a2c","11th: gains",[],{note:"Each lord, plus grahas in and influencing its bhava"})]),
 S("a3","3","Karaka considerations","",[B("a3",null,[
  "10th karaka: how you experience the work",
  "Mercury motivation, Saturn effort, Sun opportunities, Jupiter respect and mastery. Karma grows from Mercury to Jupiter",
  "Grahas at work: what each brings, and professions (slides 3–6)",
  "AK: core identity and purpose",
  "AmK: how that becomes work. Graha for the kind of work, rashi for how, bhava for where (slides 30–39)",
  "GK: investments"])]),
 S("a4","4","Considerations from Moon","",[
  B("a4a","For career",[
   "Moon is the gatekeeper of career destiny",
   "10th from Moon: what puts food on the table, and how strong and auspicious it is",
   "2nd from Moon: motivation and society’s approval, and how strong and auspicious it is",
   "9th from Moon: how strong and auspicious it is"]),
  B("a4b","For Jyotisha",[
   "9th from Moon: Guru and the right path. A strong benefic or dispositor means the right Guru. Mercury linked to it gives counsel and teaching",
   "2nd from Moon with benefics: using speech and knowledge",
   "12th from Moon, grahas there: meditation and solitude",
   "12th from Moon, lineage: its lord, grahas there and influence on the lord show a historic lineage and an obligation to do Jyotisha",
   "Jupiter 5th from Moon: scriptural wisdom",
   "Jupiter influencing Moon: predictive intelligence",
   "Moon or Mercury in trine to Jupiter (D1 and D9)"])]),
 S("a5","5","AL and A10","",[B("a5",null,[
  "AL: who you think you are, ambition, what the world sees",
  "A10: your public role",
  "Varnada Lagna: the role others expect you to play",
  "9th from AL: the world stage. 10th from AL: how your karma is seen",
  "9L and 10L from AL in sambandha: world fame"])]),
 S("a6","6","Dhana yogas and bhava analysis","",[
  B("a6",null,[
   "Upachaya from Moon (3, 6, 10, 11)",
   "4th from Sun: where bigger wealth comes from",
   "Hora Lagna: money flow",
   "GK: investments"]),
  B("a6b","2nd",[],{go:{to:"line-2nd",t:"2nd in section 2",up:1},note:"New points on the 2nd"}),
  B("a6c","11th"),
  B("a6d","9th"),
  B("a6e","5th")]),
 S("a7","7","Other indicators and special sutras","",[B("a7",null,[
  "Ghati Lagna: power and authority",
  "Bhrigu Bindu: karmic turning point",
  "Benefic AmK in the 10th and malefic AmK in the 12th are Raja Yogas. The AmK nakshatra’s devata colours it (class 2 notes)",
  "AK–AmK sambandha, both linked to the 10th: Raja Yoga in profession (slide 30)"])]),
 S("a8","8","Combinations for Jyotishi","",[B("a8",null,[
  "Karakas for Jyotishi: Jupiter, Venus, Mercury, Moon, Ketu, Sun. Jupiter must be well placed in D10 (slide 71)",
  "Guru–Shukra sambandha: eyes to see destiny",
  "Guru–AL sambandha: considered wise by people",
  "Gaja Kesari: lives by knowledge",
  "Guru–Budha: masters and conveys knowledge",
  "Budhaditya, and Lagna lord or 3rd lord conjunct: fame through intellect",
  "Vak siddhi (D1 and D9): Jupiter linked to 2H, 2L, AL, AK or AmK; Ketu in trine to Jupiter, or Ketu in 2H, 5H or 8H; Mercury in Jupiter’s signs, or Jupiter + Mercury + Ketu with 2H",
  "Lagna lord in Lagna: fame of its graha’s kind (Mercury means knowledge fame)",
  "Mars on Lagna or 10th: courage for bold judgements",
  "Also in Moon: 9th from Moon, benefics in 2nd from Moon, 12th from Moon (solitude and lineage), Jupiter 5th from or on Moon, Moon or Mercury trine Jupiter"])]),
 S("a9","9","KP Indicators","One line per profession, rated strong, supporting or lacking",[B("a9",null)],{kp:true}),
 S("a10","10","Questions for teacher","",[B("a10",null,[
  "Grahas 6/8 in D1 but conjunct in D9: does that support?"])])];

const D9=[
 S("b1","1","What D9 shows","Slides 0, 1, 66",[B("b1",null,["Qualification, dharma and skills","The natural ability that supports the work","Whether the soul wants the work"])]),
 S("b2","2","Trines from D9 Lagna","Slide 1",[B("b2",null,["Start here for natural ability"])]),
 S("b3","3","Grahas in D9 trines, kind of Jyotish ability","Slide 73",[B("b3",null,[
  "Sun: prashna, muhurta, nimitta","Jupiter: all Vedanga","Venus: detailing, preacher of shastra","Ketu: timing, dashas, upagrahas","Rahu: occult, tarot, omens"])]),
 S("b4","4","Knowledge sources from Guru","Slide 73",[B("b4",null,[
  "Rashis in trines to Guru: knowledge that flows in naturally","Grahas in trines to Guru: specific fields","2nd and 12th from Guru: delivery and experience, a doer"])]),
 S("b5","5","Trines from Moon in D9","D1 and D9 · slide 73",[B("b5",null,["What the mind likes to study"])]),
 S("b6","6","AK in D9","Slides 66, 68",[B("b6",null,[
  "Soul’s purpose","AK linked to 3H or 11H: the soul supports business","D10 placements should support the purpose shown by AK in D9, for fame"])]),
 S("b7","7","Vak siddhi","D1 and D9 · slide 72",[B("b7",null,["Moon or Mercury in trine to Jupiter","Ketu in trine to Jupiter"])]),
 S("b8","8","10th from Karakamsha","Slides 40, 47",[B("b8",null,[
  "Karakamsha: the sign the AK occupies in D9",
  "Count the 10th from it: that sign, its lord and grahas there show karma (Jaimini 1.2.21, kārakāṁśād daśame karma)",
  "A separate Jaimini check of career. State the starting point before counting",
  "Read it alongside the D10, which shows the same principle from Parashara"])])];

const D10=[
 S("c1","1","Placements and dignity in D10","",[
  B("c1_ak","AK",[],{sub:"Karmic lesson and direction",tags:["lord","dig"]}),
  B("c1_amk","AmK",[],{sub:"Karmic expression",tags:["lord","dig"]}),
  B("c1_ll","Lagna lord",[],{sub:"D1 Lagna lord in D10: dedication and work ethics. Also the D10 Lagna lord: how you approach the role (slides 60, 67)",tags:["lord","dig"]}),
  B("c1_mo","Moon",[],{sub:"What work the mind enjoys (slide 67)",tags:["lord","dig"]}),
  B("c1_me","Mercury",[],{sub:"Primary karaka for profession; motivation (slides 49, 62)",tags:["lord","dig"]}),
  B("c1_10l","10th lord",[],{sub:"D1 10th lord in D10: what you accomplish, and status. Also the D10 10th lord: the setting of the actual role (slides 56, 60)",tags:["lord","dig"]})]),
 S("c2","2","Bhavas of D10","",[
  B("c2_1","Lagna",["A strong Lagna: strong career foundation, not disturbed by minor career problems"],{sub:"Approach to career, perception and reputation; strength of karmas"}),
  B("c2_2","2nd",["Investments related to profession","Meeting the 2H expectations leads to contentment at work"],{sub:"Wealth through profession, and what motivates you at work"}),
  B("c2_3","3rd",["Agreements, creativity, vacations and holidays","Obstructs promotions: the 3rd causes argala to the 5th","Too strong: scattered, tries many things. Weak: cannot assert at work"],{sub:"Initiative, communication and the desire to work"}),
  B("c2_4","4th",["Comfort and support at work","Malefics: long or erratic, stressful hours. Benefics: flexible hours, work-from-home freedom","Malefics may also give work from home, but one is not comfortable with it (class note)"],{sub:"Work environment, office and working hours"}),
  B("c2_5","5th",["Lagna lord in the 5th: not able to delegate","Strong 5th or 5L: frequent promotions. Pratyantar dasha of the 5L can bring a new job"],{sub:"New jobs, promotions and people under you"}),
  B("c2_6","6th",["Past debts of work, staff, job difficulties","2nd job is the 6L, thereafter the drishtis on the 6th","6th stronger than 7th: better in service"],{sub:"Service, competition and the first job"}),
  B("c2_7","7th",[],{sub:"Business, public relations and partnerships",big:[
   ["c2_7a","7th compared with 6th","7th stronger: business is promised. 6th stronger: better in service"],
   ["c2_7b","Grahas in the 7th","Can end the job and take you into business"],
   ["c2_7c","7th lord","The type of public relations"],
   ["c2_7d","Grahas aspecting the 7th and their dashas","Their dasha leads to business; dasha over, business over"],
   ["c2_7e","Type of business","The strongest of the 7th graha, 7L, aspecting graha and rashi drishti"],
   ["c2_7f","Job or business","D1 Mercury, 7H, 11H; D9 AK to 3H or 11H; D10 7H over 6H; Mercury in D10 not MKS; dasha of 7th or 11th lords (slide 66)"]]}),
  B("c2_8","8th",["Sabbatical, transformations","Sun in the 8th often gives astrologers; Mars can give knowledge of Tantra","8L: last profession before retirement","Some take the 8th as sabbatical; opinions differ (class note)"],{sub:"End of service, retirement, occult and hidden work"}),
  B("c2_9","9th",["Guidance received, preceptors at work","Malefics in the 9th: overworking, harsh bosses","Lagna lord in the 9th: self-employed","9L in Lagna: the boss's favourite, but everything is delegated to you"],{sub:"Boss, mentors and dharma of work"}),
  B("c2_10","10th",[],{sub:"Karya bhava: skill, main profession and core karma",big:[
   ["c2_10a","Grahas in the 10th","Success, but with delays (slides 49–51)"],
   ["c2_10b","10th lord","Both 10th and 10L good: an expert, all-round success"],
   ["c2_10c","Mercury","Primary karaka for profession; must be well placed"],
   ["c2_10d","Main profession and core karma","What the work is; fructifies in the mid-30s"],
   ["c2_10e","Exalted grahas or Ketu in the 10th","Exalted: rise of fame. Ketu: fall from height (slides 67, 68)"]]}),
  B("c2_11","11th",["What you are seeking","Retrograde grahas here: big promises, no delivery","11L in the 5th: always seeking promotions or new jobs","Lagna lord in the 11th: you'll change jobs for money"],{sub:"Expectations, gains and the pay-cheque"}),
  B("c2_12","12th",["Skill changes, as the 12th is 3rd from the 10th"],{sub:"Job change, overseas work and losses"})]),
 S("c3","3","Special considerations in D10","",[
  B("c3a","Grahas in trines from Saturn",[
   "Check in D1 and D10",
   "Venus: finance. Moon: artist, healer, entertainer. Jupiter: teacher, consultant",
   "Sun: government. Mercury: problem solving and calculations. Mars: tech studies, engineering",
   "Ketu: spirituality, Jyotisha, dharma. Rahu: tech savvy, architecture, modern tech"]),
  B("c3b","MKS",[
   "Judge from the AK in D10 first, the AL of D10 second, the D10 Lagna third",
   "Severity: Mercury, Sun, Saturn, Jupiter, Moon, Mars, Venus, Rahu and Ketu"],
   {go:{to:"s-c1",t:"Tag MKS in Placements and dignity",up:1}}),
  B("c3c","Raja yogas",[
   "Chandra-Mangala: political or economic power",
   "AK–AmK conjunction: great professional authority",
   "Parivartana involving AmK or the 10th lord",
   "10th lord in the 11th: fame and mass appeal. 5th and 10th lords in the 11th: cinema, media",
   "AmK in the 10th from AK: great power"]),
  B("c3d","Dhana yogas",[
   "Exalted or debilitated grahas: wealth. In a kendra, money for sure. A debilitated benefic also gives stress. In the 8th: money after retirement",
   "D1 2nd and 11th lords in D10: income and gains",
   "Venus is the better karaka for finances in D10"]),
  B("c3j","Digbala grahas in D10",[
   "D10 10th lord with digbala: success in leadership roles",
   "If exalted: unstoppable rise",
   "If in the 7th or 11th: business through network"]),
  B("c3f","Fame",["Find the graha that dominates your work (for an astrologer, all Vedangas: Jupiter)","The rashi it occupies in D10 is what to write and talk about, e.g. Jupiter in Libra: relationships; Leo: children, power, raja yoga","Its bhava is what to do for fame: in the 5th give predictions, in the 3rd write books","Rise of fame: A10 lord powerful, strong 11th, AmK joins the 10th lord, exalted grahas in the 10th","The purpose shown by AK in D9 should be supported by D10 placements"]),
  B("c3g","Rajya pada (A10) and authority",["Grahas in the A10 and the 10th from A10 in D10 show the extent of authority and public influence. The A10 lord must be strong for authority","AmK in the 10th from AK: great power","AK exalted, AmK strong and D1 10th lord exalted: huge political success","Rahu closely connected to AmK: political rise through manipulation or conspiracies"]),
  B("c3h","Fall from high positions",["Saturn in the D1 10th: great rise, then fall","Ketu in the D10 10th: a major indicator of fall from height","Key lords debilitated in D10 (especially the D1 10th lord): good positions, but misses the very top or loses at the peak"]),
  B("c3i","Career change, sabbatical and retirement",["8th: forced exit","12th: going abroad, long break, retirement","6th: job pressures causing change","3rd: short sabbaticals","9th: change in bosses, career shift","Foreign work: 10L in the 7th, 9th or 12th, or in foreign rashis"]),
  B("c3e","Other special sutras for D10",[
   "D1 10th lord well placed in D10: success whatever else",
   "D1 Lagna lord in D10: physical, hands-on involvement in the work",
   "D1 yogakarakas in D10: how the yogas manifest in profession",
   "D1 and D10 Lagna signs, male or female",
   "Yuga of the D10 sign: fire, water, air, earth",
   "Bhaiya asked to keep aside the first paragraph of slide 67 (class note)"])]),
 S("c4","4","Digpala considerations","",[
  B("c4_la","Lagna",[],{sub:"Dikpala from the D1 Lagna degree",tags:["dik"],amsha:1}),
  B("c4_su","Sun",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_mo","Moon",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_ma","Mars",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_me","Mercury",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_ju","Jupiter",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_ve","Venus",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_sa","Saturn",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_ra","Rahu",[],{tags:["dik","lord","dig"],amsha:1}),
  B("c4_ke","Ketu",[],{tags:["dik","lord","dig"],amsha:1})],{dik:true}),
 S("c5","5","Subtle tips","Slide 70",[B("c5",null,["Business: Mercury must breathe; Saturn should not suffocate","Government: Sun and Jupiter elevate; Saturn sustains","Finance: Mercury counts; Jupiter multiplies; Venus attracts","Medicine: Mars cuts; Moon heals; Ketu diagnoses","Law: Jupiter knows law; Saturn enforces it","Technology: Mars builds; Mercury codes; Rahu disrupts","Arts: Venus beautifies; Moon expresses; Rahu broadcasts","Spirituality: Ketu empties; Jupiter enlightens; Mercury interprets"])])];

const BZ=[
 S("z1","1","D1: 7th house","",[
  B("z1a","6th versus 7th house strength"),
  B("z1b","6th versus 7th house connection with the 10th"),
  B("z1c","Ashtakavarga score of the 6th versus the 7th"),
  B("z1d","2nd and 11th houses"),
  B("z1e","Mercury dignity (combust, debilitation, strength, affliction)"),
  B("z1f","Saturn's influence on the 10th",["Leads to a job"]),
  B("z1g","Desire for autonomy",[
   "Rahu in 3, 10 or 11: craves autonomy, hates subordination",
   "Rahu + Mars: not fit for subordination; risk takers, disruptive"]),
  B("z1h","Darakaraka",[
   "DK afflicted: don't recommend partnership; solo business is better",
   "DK weak: money doesn't motivate the native"]),
  B("z1i","Salary or fees (slides 19–21)",[
   "6L in the 10th: start with a job that puts assigned service duties in front of the person",
   "For independent work, read the 7L: its condition, the 11th for gains and the D10 7th for work coming directly from clients. Read the 7L and its dasha before dating a move to consulting",
   "Same field, different work: name the task first, then say which lord carries it into the profession (e.g. caterer: 10L in the 2nd, with the 7th for customers and the 11th for orders; food reviewer: 3L in the 10th for travel, recording, publishing)",
   "Saturn aspecting the 10th, or the 6th lord related: start from a modest job (class note)",
   "Ask the person their preferences when choosing among options (class note)"])]),
 S("z2","2","D10: 7th house","",[
  B("z2l",null,[],{go:{to:"b-c2_7",t:"D10 7th bhava",up:true},nobox:true}),
  B("z2a","Mercury: dignity, MKS, rashi",[
   "Mercury should not be MKS in any way (from AK, AL of D10 or D10 Lagna)"],
   {go:{to:"s-c1",t:"D10 Placements and dignity",up:true}}),
  B("z2b","Timing: Mahadashas and Antardashas",[
   "MD and AD lords connected with the 7th, 10th and 11th in D10: business activates",
   "Dasha of the 7th or 11th lord running: timing is ripe",
   "Dashas of grahas aspecting the 7th lead to business; dasha over, business over"])])];

const PARTS=[
 {id:"d1",t:"D1",s:"Overall life",secs:D1},
 {id:"d9",t:"D9",s:"Qualifications, Skill, and Destiny",secs:D9},
 {id:"d10",t:"D10",s:"Microscope to workplace and Karma",secs:D10,
  head:"D1 shows the promise. D10 shows how the person carries it out, the responsibilities they take on and the karma phala."},
 {id:"bz",t:"Business",s:"Job or business",secs:BZ}];

const SUTRAS=[
 {dv:"दशांशे दशमीं वृत्तिं विद्यात् कर्मफलसाधने।",ia:"daśāṁśe daśamīṁ vṛttiṁ vidyāt karma-phala-sādhane",src:"BPHS 6.14–15",en:"In the Daśāṁśa, know the 10th-house matters: profession, career activity, and karma phala."},
 {ia:"kārye daśāṁśakaṁ proktam",src:"BPHS 7.19",en:"The Daśāṁśa is for work."},
 {ia:"daśamāt karma",src:"Jaimini 1.2.78",en:"From the 10th, karma."},
 {ia:"kārakāṁśād daśame karma",src:"Jaimini 1.2.21",en:"Karma from the 10th from Kārakāṁśa."},
 {dv:"अन्तः करणं च आत्मकारकः।",ia:"antaḥ karaṇaṁ ca ātmakārakaḥ",src:"Jaimini",en:"The Ātmakāraka governs the inner purpose and control of karma (slide 52)."}];

/* tags for D10 Placements and dignity: [group, colour kind (as in Jyotish Discussions), tags] */
const DIG=[
 ["Dignity","o",[["ex","Exalted"],["db","Debilitated"],["mt","Moolatrikona"],["os","Own sign"]]],
 ["MKS","o",[["mk1","MKS from AK","from AK"],["mk2","MKS from AL of D10","from AL of D10"],["mk3","MKS from D10 Lagna","from D10 Lagna"]]],
 ["Element","o",[["fi","Fire sign"],["wa","Water sign"],["ai","Air sign"],["ea","Earth sign"]]]];
/* the ten dikpalas, for Digpala considerations */
const DIKT=[["Dikpala","g",[["dk_in","Indra",0,"#d9541e"],["dk_ag","Agni",0,"#c4609c"],["dk_ya","Yama",0,"#c0392b"],["dk_na","Nairruti",0,"#5b4b8a"],["dk_va","Varuna",0,"#4a5a8a"],["dk_vy","Vayu",0,"#6f93c4"],["dk_ku","Kubera",0,"#2e9e6a"],["dk_is","Ishana",0,"#c8960e"],["dk_br","Brahma"],["dk_an","Ananta"]]]];
/* lordships and karakas: for Placements and dignity, and for Digpala */
const ORD=n=>n+(n===1?"st":n===2?"nd":n===3?"rd":"th");
const LORD=[
 ["Lordship in D1","h",Array.from({length:12},(_,i)=>["a"+(i+1),(i?ORD(i+1):"Lagna")+" lord D1",(i?ORD(i+1):"Lagna")+" lord"])],
 ["Lordship in D10","h",Array.from({length:12},(_,i)=>["b"+(i+1),(i?ORD(i+1):"Lagna")+" lord D10",(i?ORD(i+1):"Lagna")+" lord"])],
 ["Chara karakas","r",[["ak","AK"],["amk","AmK"],["bk","BK"],["mk","MK"],["pik","PiK"],["pk","PK"],["gk","GK"],["dk","DK"]]]];

const KP=[["Business / Trading","2, 7, 10, 11"],["Corporate Job / Service","6, 10, 2"],["Medicine / Healing","4, 5, 9, 11 + 6, 8, 12"],["Law / Judiciary","6, 7, 9, 10"],["IT / Technology","3, 5, 11"],["Teaching / Academia","4, 5, 9"],["Defence / Police","3, 6, 10"],["Arts / Acting / Music","3, 5, 11, 2"],["Spirituality / Astrology","5, 8, 12"]];

const DIK=[["Indra","East","Sun","0–3°","27–30°","Command, administration, government"],["Agni","SE","Venus","3–6°","24–27°","Engineering, operations, firefighting, defence"],["Yama","South","Mars","6–9°","21–24°","Law, police, compliance"],["Nairruti","SW","Rahu","9–12°","18–21°","Crisis, disaster, labour"],["Varuna","West","Saturn","12–15°","15–18°","Medicine, chemicals, shipping, water"],["Vayu","NW","Moon","15–18°","12–15°","Transport, media, sales, writing, networking"],["Kubera","North","Mercury","18–21°","9–12°","Banking, accounts, audit, tax"],["Ishana","NE","Jupiter","21–24°","6–9°","Education, consulting, counselling, Jyotisha"],["Brahma","Below","4th house","24–27°","3–6°","Property, architecture, infrastructure, mining"],["Ananta","Above","10th house","27–30°","0–3°","Expansion, ambition, recognition"]];

return {PARTS,SUTRAS,TAGS:{dig:DIG,lord:LORD,dik:DIKT},KP,DIK};
})();
