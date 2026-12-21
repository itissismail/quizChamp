/* Quiz Champ — game logic — version 1.0 */
const APP_VERSION="1.0";
{
/* =================== text =================== */
const T={
en:{app:"Quiz Champ",tag:"20 spoken questions, 30 ticking seconds each. Climb the ladder!",who:"Who's playing?",newP:"New player",editP:"Edit player",create:"Create player",save:"Save changes",del:"Delete player",delT:"Delete this player?",delB:"All of {n}'s scores and progress will be removed.",name:"Name",namePh:"Type a name",age:"Age group",avatar:"Pick an avatar",years:"years",empty:"Create a player to start. Each child can have their own profile, scores and level.",
pickCat:"Pick a category",ages:"Ages",qOf:"Q {n}/{t}",xp:"{n} XP",timeUp:"Time's up!",right:"Correct!",wrong:"Not quite",
leaveT:"Leave this round?",leaveB:"Your answers in this round will be lost.",stay:"Keep playing",leave:"Leave",cancel:"Cancel",
done:"Round complete",ratio:"success ratio",okL:"Correct",noL:"Wrong",toL:"Time ran out",avg:"Average answer time: {s} seconds",
review:"Learn from these",perfect:"Perfect round — nothing to review!",yours:"Your answer:",none:"No answer",correctIs:"Right answer:",
again:"Play again",other:"Other category",profile:"My profile",flagQ:"Which country does this flag belong to?",seqQ:"What comes next?",
lang:"اردو",letters:["A","B","C","D"],back:"Back",eraser:"Eraser",listen:"Listen… tap the timer to start now",
level:"Level {n}",toNext:"{n} XP to level {l}",earned:"+{n} XP this round",lvUp:"Level up! You reached level {n}",tierUp:"New rank: {t}!",
msgs:["Keep going! Every round makes you sharper.","Good effort! A bit more practice and you'll shine.","Great job! You really know your stuff.","Champion! Outstanding work."],
aiT:"Fresh questions by Claude",aiOn:"New questions are added in the background as you play",aiBusy:"Writing new questions for you…",aiOff:"Off — using the built-in questions",
ladder:"Rank ladder",stats:"Stats",byCat:"Accuracy by category",recent:"Recent rounds",noRounds:"No rounds played yet",edit:"Edit profile",switchP:"Switch player",
sRounds:"Rounds",sAnswered:"Questions",sCorrect:"Correct",sAcc:"Accuracy",sBest:"Best round",sStreak:"Best streak",reach:"from {n} XP",you:"You",
voiceOn:"Reading questions aloud",voiceOff:"Voice off",
ready:"Are you ready?",tapStart:"Tap to start",maxP:"Up to 4 players can share this device.",maxFull:"This device already has 4 players — the maximum.",
pinLabel:"PIN lock",pinOn:"On — a PIN is needed to open this profile",pinOff:"Off — anyone can open this profile",addPin:"Add PIN",changePin:"Change PIN",removePin:"Remove PIN",
newPin:"Choose a 4-digit PIN",newPinB:"You will need it to open your profile.",againPin:"Type the PIN again",mismatch:"The PINs didn't match. Try again.",enterPin:"Enter your PIN",wrongPin:"Wrong PIN. Try again.",waitPin:"Too many tries. Wait {s} seconds.",forgot:"Forgot PIN? Ask a parent",
parentSetT:"Parent PIN",parentSetB:"A grown-up chooses a PIN that can unlock any player if they forget their PIN.",parentAgain:"Type the parent PIN again",parentEnter:"A parent enters the parent PIN",wrongParent:"That is not the parent PIN."},
ur:{app:"کوئز چیمپ",tag:"20 بولتے سوال، ہر سوال کے لیے ٹک ٹک کرتے 30 سیکنڈ۔ سیڑھی پر اوپر چڑھیں!",who:"کون کھیل رہا ہے؟",newP:"نیا کھلاڑی",editP:"کھلاڑی میں تبدیلی",create:"کھلاڑی بنائیں",save:"تبدیلیاں محفوظ کریں",del:"کھلاڑی حذف کریں",delT:"یہ کھلاڑی حذف کریں؟",delB:"{n} کے تمام اسکور اور پیش رفت ختم ہو جائے گی۔",name:"نام",namePh:"نام لکھیں",age:"عمر کا گروپ",avatar:"اوتار منتخب کریں",years:"سال",empty:"شروع کرنے کے لیے کھلاڑی بنائیں۔ ہر بچے کی اپنی پروفائل، اسکور اور لیول ہو سکتا ہے۔",
pickCat:"زمرہ منتخب کریں",ages:"عمر",qOf:"سوال {n}/{t}",xp:"{n} ایکس پی",timeUp:"وقت ختم!",right:"درست!",wrong:"غلط",
leaveT:"یہ راؤنڈ چھوڑ دیں؟",leaveB:"اس راؤنڈ کے جوابات ختم ہو جائیں گے۔",stay:"کھیلتے رہیں",leave:"چھوڑ دیں",cancel:"منسوخ",
done:"راؤنڈ مکمل",ratio:"کامیابی کا تناسب",okL:"درست",noL:"غلط",toL:"وقت ختم",avg:"اوسط جوابی وقت: {s} سیکنڈ",
review:"ان سے سیکھیں",perfect:"مکمل راؤنڈ — دہرانے کو کچھ نہیں!",yours:"آپ کا جواب:",none:"کوئی جواب نہیں",correctIs:"درست جواب:",
again:"دوبارہ کھیلیں",other:"دوسرا زمرہ",profile:"میری پروفائل",flagQ:"یہ جھنڈا کس ملک کا ہے؟",seqQ:"آگے کیا آئے گا؟",
lang:"English",letters:["الف","ب","ج","د"],back:"واپس",eraser:"ربڑ",listen:"سنیں… ابھی شروع کرنے کے لیے ٹائمر دبائیں",
level:"لیول {n}",toNext:"لیول {l} تک {n} ایکس پی",earned:"اس راؤنڈ میں +{n} ایکس پی",lvUp:"لیول اپ! آپ لیول {n} پر پہنچ گئے",tierUp:"نیا رینک: {t}!",
msgs:["ہمت نہ ہاریں! ہر راؤنڈ آپ کو مزید تیز بناتا ہے۔","اچھی کوشش! تھوڑی سی مشق اور آپ چمک اٹھیں گے۔","بہت خوب! آپ کو کافی معلومات ہیں۔","چیمپئن! زبردست کارکردگی۔"],
aiT:"Claude کے نئے سوالات",aiOn:"کھیلتے ہوئے پس منظر میں نئے سوال شامل ہوتے رہتے ہیں",aiBusy:"آپ کے لیے نئے سوال لکھے جا رہے ہیں…",aiOff:"بند — صرف ایپ کے اپنے سوال",
ladder:"رینک کی سیڑھی",stats:"اعداد و شمار",byCat:"ہر زمرے میں درستگی",recent:"حالیہ راؤنڈ",noRounds:"ابھی کوئی راؤنڈ نہیں کھیلا",edit:"پروفائل میں تبدیلی",switchP:"کھلاڑی بدلیں",
sRounds:"راؤنڈ",sAnswered:"سوالات",sCorrect:"درست",sAcc:"درستگی",sBest:"بہترین راؤنڈ",sStreak:"مسلسل درست",reach:"{n} ایکس پی سے",you:"آپ",
voiceOn:"سوال بول کر سنائے جا رہے ہیں",voiceOff:"آواز بند",
ready:"کیا آپ تیار ہیں؟",tapStart:"شروع کرنے کے لیے ٹیپ کریں",maxP:"اس ڈیوائس پر زیادہ سے زیادہ 4 کھلاڑی ہو سکتے ہیں۔",maxFull:"اس ڈیوائس پر پہلے ہی 4 کھلاڑی ہیں — یہی زیادہ سے زیادہ حد ہے۔",
pinLabel:"پن لاک",pinOn:"آن — یہ پروفائل کھولنے کے لیے پن ضروری ہے",pinOff:"آف — کوئی بھی یہ پروفائل کھول سکتا ہے",addPin:"پن لگائیں",changePin:"پن بدلیں",removePin:"پن ہٹائیں",
newPin:"4 ہندسوں کا پن چنیں",newPinB:"اپنی پروفائل کھولنے کے لیے اس کی ضرورت ہوگی۔",againPin:"پن دوبارہ لکھیں",mismatch:"دونوں پن ایک جیسے نہیں تھے۔ دوبارہ کوشش کریں۔",enterPin:"اپنا پن درج کریں",wrongPin:"غلط پن۔ دوبارہ کوشش کریں۔",waitPin:"بہت زیادہ کوششیں۔ {s} سیکنڈ انتظار کریں۔",forgot:"پن بھول گئے؟ والدین سے پوچھیں",
parentSetT:"والدین کا پن",parentSetB:"کوئی بڑا ایسا پن چنے جو پن بھولنے پر کسی بھی کھلاڑی کو کھول سکے۔",parentAgain:"والدین کا پن دوبارہ لکھیں",parentEnter:"والدین، والدین کا پن درج کریں",wrongParent:"یہ والدین کا پن نہیں ہے۔"}};
const AGES=["8–10","10–12","12–14","14–16","16–18"];
const I=(p,f)=>`<svg viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const CATS=[
{id:"mix",en:"Mixed bag",ur:"ملا جلا",den:"A bit of every category",dur:"ہر زمرے سے کچھ سوال",col:"#fff",ic:I('<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>')},
{id:"gk",en:"General knowledge",ur:"معلومات عامہ",den:"Pakistan & the world",dur:"پاکستان اور دنیا",col:"#ffd23f",ic:I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>')},
{id:"sci",en:"Science",ur:"سائنس",den:"Space, body & nature",dur:"خلا، جسم اور فطرت",col:"#39d3b4",ic:I('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10"/>')},
{id:"sports",en:"Sports",ur:"کھیل",den:"Cricket, football & more",dur:"کرکٹ، فٹ بال اور مزید",col:"#ff9eb0",isNew:1,ic:I('<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z" fill="currentColor"/><path d="M12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5l-2.5 4M8 10L3.5 8.5"/>')},
{id:"cartoon",en:"Cartoons",ur:"کارٹون",den:"Guess the character",dur:"کردار پہچانیں",col:"#b79cff",isNew:1,ic:I('<circle cx="12" cy="13" r="8"/><circle cx="6" cy="5" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="9" cy="12" r="1.3" fill="currentColor"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/><path d="M9 16c1.5 1.5 4.5 1.5 6 0"/>')},
{id:"cs",en:"Computer science",ur:"کمپیوٹر سائنس",den:"Devices, code & data",dur:"آلات، کوڈ اور ڈیٹا",col:"#5cc8ff",ic:I('<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>')},
{id:"math",en:"Mathematics",ur:"ریاضی",den:"Shapes, equations & more",dur:"اشکال، مساوات اور مزید",col:"#ff9eb0",ic:I('<path d="M6 4v6M3 7h6M15 7h6M4 15l4 4M8 15l-4 4M15 15h6M15 19h6"/>')},
{id:"sums",en:"Quick sums",ur:"فوری حساب",den:"Fast mental arithmetic",dur:"تیز ذہنی حساب",col:"#ffd23f",ic:I('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',1)},
{id:"iq",en:"IQ",ur:"آئی کیو",den:"Patterns & logic",dur:"پیٹرن اور منطق",col:"#b79cff",ic:I('<path d="M12 3l3.5 6h-7z"/><circle cx="7" cy="17" r="3.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>')},
{id:"eq",en:"EQ (feelings)",ur:"ای کیو (جذبات)",den:"Kindness & smart choices",dur:"مہربانی اور سمجھدار فیصلے",col:"#ff9eb0",ic:I('<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',1)},
{id:"puzzle",en:"Puzzles & riddles",ur:"پہیلیاں اور معمے",den:"Think it through",dur:"سوچ کر جواب دیں",col:"#39d3b4",ic:I('<path d="M4 9h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z"/><path d="M14 9V4h6v5"/>')},
{id:"tricky",en:"Tricky questions",ur:"چالاک سوال",den:"Read carefully!",dur:"غور سے پڑھیں!",col:"#5cc8ff",ic:I('<path d="M8 9a4 4 0 1 1 5.5 3.7c-.9.4-1.5 1.2-1.5 2.2V16"/><circle cx="12" cy="20" r="1" fill="currentColor"/><path d="M18 4v8"/><circle cx="18" cy="16" r="1" fill="currentColor"/>')},
{id:"flags",en:"Flags",ur:"جھنڈے",den:"Guess the country",dur:"ملک پہچانیں",col:"#ffd23f",ic:I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>')},
{id:"logo",en:"Logos",ur:"لوگو",den:"Cars, apps & brands",dur:"گاڑیاں، ایپس اور برانڈز",col:"#b79cff",ic:I('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M12 8l1.2 2.5 2.8.4-2 1.9.5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-1.9 2.8-.4z" fill="currentColor"/>')},
{id:"islam",en:"Islamic",ur:"اسلامیات",den:"Quran, Prophets & history",dur:"قرآن، انبیاء اور تاریخ",col:"#39d3b4",ic:I('<path d="M15 4a8 8 0 1 0 5 13.5A7 7 0 0 1 15 4z" fill="currentColor"/><path d="M18 6.5l.6 1.6 1.7.1-1.3 1.1.4 1.7-1.4-.9-1.4.9.4-1.7-1.3-1.1 1.7-.1z" fill="currentColor" stroke-width="1"/>')}];
const CAT=Object.fromEntries(CATS.map(c=>[c.id,c]));
const N=20,LIMIT=30,PANIC=10;
const TIERS=[[0,"Bronze","کانسی","#e0a070"],[400,"Silver","چاندی","#cfd6e0"],[1200,"Gold","سونا","#ffc21a"],[2800,"Platinum","پلاٹینم","#7fe0d6"],[5500,"Diamond","ہیرا","#8fd3ff"],[9500,"Champion","چیمپئن","#ff8a6b"],[15000,"Legend","لیجنڈ","#c9b2ff"]];
const GEM='<svg viewBox="0 0 24 24"><path d="M7 3h10l4 6-9 12L3 9z" fill="#14183a" opacity=".85"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6"/></svg>';

/* Avatars: original simple animal faces */
const AV_BG=["#5cc8ff","#ffd23f","#39d3b4","#ff9eb0","#b79cff","#ffb35c","#8fe3a0","#c6d0ff"];
const AV_PARTS=[
'<ellipse cx="32" cy="38" rx="18" ry="19" fill="#ff8a3d"/><path d="M16 24l6 4M48 24l-6 4" stroke="#e8702a" stroke-width="4" stroke-linecap="round"/><ellipse cx="32" cy="44" rx="10" ry="9" fill="#ffe2b8"/><circle cx="25" cy="32" r="7" fill="#fff"/><circle cx="39" cy="32" r="7" fill="#fff"/><circle cx="26" cy="33" r="3.3" fill="#14183a"/><circle cx="38" cy="33" r="3.3" fill="#14183a"/><path d="M29 38l3 5 3-5z" fill="#ffd23f"/>',
'<path d="M15 27l3-15 11 9M49 27l-3-15-11 9" fill="#8a93c9"/><circle cx="32" cy="36" r="17" fill="#8a93c9"/><ellipse cx="25" cy="34" rx="2.6" ry="3.6" fill="#14183a"/><ellipse cx="39" cy="34" rx="2.6" ry="3.6" fill="#14183a"/><path d="M30 40h4l-2 2.5z" fill="#ff7a9a"/><path d="M14 40h9M14 44h9M41 40h9M41 44h9" stroke="#14183a" stroke-width="1.4" stroke-linecap="round"/>',
'<path d="M12 18l12 8h16l12-8-4 24q-16 18-32 0z" fill="#ff7a2f"/><path d="M20 40q12 14 24 0q-12 6-24 0z" fill="#fff"/><circle cx="25" cy="33" r="2.8" fill="#14183a"/><circle cx="39" cy="33" r="2.8" fill="#14183a"/><circle cx="32" cy="44" r="2.5" fill="#14183a"/>',
'<circle cx="18" cy="20" r="7" fill="#14183a"/><circle cx="46" cy="20" r="7" fill="#14183a"/><circle cx="32" cy="35" r="19" fill="#fff"/><ellipse cx="24" cy="34" rx="5" ry="6.5" fill="#14183a" transform="rotate(-20 24 34)"/><ellipse cx="40" cy="34" rx="5" ry="6.5" fill="#14183a" transform="rotate(20 40 34)"/><circle cx="24.5" cy="33" r="1.8" fill="#fff"/><circle cx="39.5" cy="33" r="1.8" fill="#fff"/><ellipse cx="32" cy="43" rx="3" ry="2" fill="#14183a"/>',
'<circle cx="32" cy="34" r="23" fill="#c96a1b"/><circle cx="32" cy="35" r="15" fill="#ffc86b"/><circle cx="26" cy="32" r="2.4" fill="#14183a"/><circle cx="38" cy="32" r="2.4" fill="#14183a"/><path d="M29 38h6l-3 3z" fill="#7a3a10"/><path d="M28 43q4 3 8 0" stroke="#7a3a10" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
'<ellipse cx="32" cy="40" rx="22" ry="15" fill="#3fbf5a"/><circle cx="21" cy="25" r="8" fill="#3fbf5a"/><circle cx="43" cy="25" r="8" fill="#3fbf5a"/><circle cx="21" cy="25" r="5" fill="#fff"/><circle cx="43" cy="25" r="5" fill="#fff"/><circle cx="22" cy="26" r="2.5" fill="#14183a"/><circle cx="42" cy="26" r="2.5" fill="#14183a"/><path d="M20 43q12 8 24 0" stroke="#14183a" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
'<ellipse cx="24" cy="16" rx="5" ry="13" fill="#fff"/><ellipse cx="40" cy="16" rx="5" ry="13" fill="#fff"/><ellipse cx="24" cy="16" rx="2.4" ry="9" fill="#ff9eb0"/><ellipse cx="40" cy="16" rx="2.4" ry="9" fill="#ff9eb0"/><circle cx="32" cy="38" r="16" fill="#fff"/><circle cx="26" cy="36" r="2.4" fill="#14183a"/><circle cx="38" cy="36" r="2.4" fill="#14183a"/><path d="M30 41h4l-2 2.5z" fill="#ff7a9a"/>',
'<circle cx="32" cy="34" r="20" fill="#22285a"/><path d="M32 22c-9 0-14 7-14 14s6 12 14 12 14-5 14-12-5-14-14-14z" fill="#fff"/><circle cx="26" cy="33" r="2.6" fill="#14183a"/><circle cx="38" cy="33" r="2.6" fill="#14183a"/><path d="M27 39h10l-5 5z" fill="#ff9a2e"/>'];
const LOCK='<svg class="lockic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const avatar=(i,size)=>`<svg class="av" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${AV_BG[i%8]}"/>${AV_PARTS[i%8]}</svg>`;

/* =================== utilities =================== */
const $=id=>document.getElementById(id);
let lang="en";
const t=k=>T[lang][k];
const L=o=>o[lang]??o.en;
const fmt=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
const rnd=n=>Math.floor(Math.random()*n);
const ri=(a,b)=>a+rnd(b-a+1);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const iso=s=>"\u2066"+s+"\u2069";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const O=(en,ur)=>({en,ur:ur??en});
const store={get(k,d){try{const v=localStorage.getItem("qc_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("qc_"+k,JSON.stringify(v))}catch(e){}}};

/* =================== profiles =================== */
let P=store.get("profiles",{profiles:{},current:null});
let deleted=store.get("deleted",[]);
const me=()=>P.profiles[P.current]||null;
const levelOf=xp=>Math.floor(Math.sqrt(xp/25))+1;
const xpFor=n=>25*(n-1)**2;
const tierIx=xp=>{let i=0;TIERS.forEach((x,k)=>{if(xp>=x[0])i=k});return i};
const tierName=i=>lang==="ur"?TIERS[i][2]:TIERS[i][1];
function newProfile(name,age,av){const id="p"+Date.now().toString(36)+rnd(1e4);return{id,name,age,avatar:av,xp:0,rounds:0,answered:0,correct:0,timeouts:0,bestRound:0,bestStreak:0,cats:{},history:[],seen:{},created:Date.now(),updated:Date.now()}}
function saveLocal(){store.set("profiles",P);store.set("deleted",deleted)}
function saveProfile(p){p.updated=Date.now();saveLocal();cloudPut(p)}

/* ---- private cloud copy (artifact only): data/users/<viewer>/<profile> ---- */
let col=null;
const use=n=>{try{return window.claude?.use?window.claude.use(n):Promise.resolve(null)}catch(e){return Promise.resolve(null)}};
function cloudPut(p){if(col)try{col.doc(p.id).set(JSON.parse(JSON.stringify(p))).catch(()=>{})}catch(e){}}
async function cloudInit(){
  try{
    const [db,user]=await Promise.all([use("db"),use("user")]);if(!db||!user)return;
    const uid=await user.id();if(!uid)return;
    const c=db.collection("data/users/"+uid);
    const snap=await Promise.race([c.get(),new Promise((_,r)=>setTimeout(()=>r("timeout"),10000))]);
    col=c;const remote={};let changed=false;
    for(const d of snap.docs){const r=d.data();if(!r||!r.id)continue;remote[r.id]=r;
      if(deleted.includes(r.id)){c.doc(r.id).delete().catch(()=>{});continue}
      const l=P.profiles[r.id];if(!l||(r.updated||0)>(l.updated||0)){P.profiles[r.id]=JSON.parse(JSON.stringify(r));changed=true}}
    for(const id in P.profiles){const r=remote[id];if(!r||(P.profiles[id].updated||0)>(r.updated||0))cloudPut(P.profiles[id])}
    if(changed){if(!P.current||!P.profiles[P.current])P.current=Object.keys(P.profiles)[0]||null;saveLocal();render()}
  }catch(e){}
}

/* =================== flags =================== */
let FLAGS=null;const flagURL={};
fetch("flags.json").then(r=>r.ok?r.json():null).then(j=>{FLAGS=j}).catch(()=>{});
const emojiFlag=c=>c.toUpperCase().replace(/./g,ch=>String.fromCodePoint(127397+ch.charCodeAt(0)));
function flagMedia(code){
  if(FLAGS&&FLAGS[code]){if(!flagURL[code])flagURL[code]=URL.createObjectURL(new Blob([FLAGS[code]],{type:"image/svg+xml"}));const im=document.createElement("img");im.className="flag";im.alt="";im.src=flagURL[code];return im}
  const d=document.createElement("div");d.className="flagemoji";d.textContent=emojiFlag(code);return d;
}

/* =================== question builders =================== */
const D=window.DATA,COUNTRIES=window.COUNTRIES;
D.sports.polo=D.polo;
const mk=(id,en,ur,opts,extra)=>Object.assign({id,q:{en,ur},opts},extra||{});
function fromBank(row,i){const e=row[4].split("|"),u=row[5]?row[5].split("|"):e;return mk("b"+i,row[2],row[3],e.map((x,k)=>({en:x,ur:u[k]})))}
function numOpts(ans,spread,f){
  f=f||String;const set=new Set([ans]);const c=[1,-1,2,-2,spread,-spread,spread*2,-spread*2,10,-10,3,-3].map(d=>ans+d).filter(v=>v>=0&&v!==ans);
  for(const v of shuffle(c)){if(set.size>=4)break;set.add(v)}
  let k=4;while(set.size<4)set.add(ans+k++);
  return [...set].map(v=>O(f(v)));
}
/* choose an item close to the wanted level (never far above it) */
function near(items,lv,lvOf){let lo=lv-2,c=[];while(lo>-3){c=items.filter(x=>{const l=lvOf(x);return l<=lv&&l>=lo});if(c.length>=8)break;lo--}return pick(c.length?c:items)}
/* 3 distinct wrong options, preferring items of similar level */
function wrong(items,correct,keyFn,lvOf,lv){
  const k0=keyFn(correct),seenK=new Set([k0]);const out=[];
  const pools=[items.filter(x=>lvOf?Math.abs(lvOf(x)-(lvOf(correct)))<=1:true),items];
  for(const pool of pools)for(const x of shuffle(pool)){const k=keyFn(x);if(out.length>=3)break;if(!seenK.has(k)){seenK.add(k);out.push(x)}}
  return out;
}

/* ---- maths & sums ---- */
function genSums(lv){
  let ex,a,b,c,ans;
  const r=()=>{switch(Math.min(lv,6)){
    case 1:a=ri(5,30);b=ri(5,30);if(Math.random()<.5)return[`${a} + ${b}`,a+b];if(b>a)[a,b]=[b,a];return[`${a} − ${b}`,a-b];
    case 2:if(Math.random()<.5){a=ri(3,12);b=ri(3,12);return[`${a} × ${b}`,a*b]}a=ri(21,99);b=ri(12,89);if(Math.random()<.5)return[`${a} + ${b}`,a+b];if(b>a)[a,b]=[b,a];return[`${a} − ${b}`,a-b];
    case 3:a=ri(4,12);b=ri(6,15);if(Math.random()<.35)return[`${a} × ${b}`,a*b];if(Math.random()<.5)return[`${a*b} ÷ ${a}`,b];a=ri(150,799);b=ri(45,399);return Math.random()<.5?[`${a} + ${b}`,a+b]:[`${a+b} − ${b}`,a];
    case 4:a=ri(4,12);b=ri(4,12);c=ri(8,60);if(Math.random()<.5)return[`${a} × ${b} − ${c}`,a*b-c];return[`${c} + ${a} × ${b}`,c+a*b];
    case 5:{const k=rnd(3);if(k==0){a=ri(13,49);b=ri(3,9);return[`${a} × ${b}`,a*b]}if(k==1){a=ri(13,25);return[`${a}²`,a*a]}a=ri(120,900);b=ri(4,9);return[`${a*b} ÷ ${b}`,a]}
    default:{const k=rnd(4);if(k==0){a=ri(12,39);b=ri(12,29);return[`${a} × ${b}`,a*b]}if(k==1){a=ri(101,499);b=ri(3,9);return[`${a} × ${b}`,a*b]}if(k==2){a=ri(5,15);b=ri(2,9);c=ri(10,60);return[`(${a} + ${b}) × ${b} − ${c}`,(a+b)*b-c]}a=ri(21,35);return[`${a}²`,a*a]}
  }};
  do{[ex,ans]=r()}while(ans<0);
  return mk("s"+ex,`What is ${ex}?`,`${iso(ex)} کتنا ہے؟`,numOpts(ans,lv>3?10:lv>1?5:2));
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function genMath(lv){
  const k=rnd(4);let a,b,c,x;
  const Q=(id,en,ur,ans,sp,f)=>mk("m"+id,en,ur,numOpts(ans,sp||2,f));
  if(lv<=1){
    if(k==0){a=ri(12,40);b=ri(5,19);return Q(`ali${a}${b}`,`Ali has ${a} marbles and wins ${b} more. How many does he have now?`,`علی کے پاس ${a} کنچے ہیں اور وہ ${b} مزید جیتتا ہے۔ اب اس کے پاس کتنے ہیں؟`,a+b,2)}
    if(k==1){a=ri(2,20)*2;return Q(`half${a}`,`What is half of ${a}?`,`${a} کا آدھا کتنا ہے؟`,a/2)}
    if(k==2){a=ri(3,9);return Q(`legs${a}`,`How many legs do ${a} cows have altogether?`,`${a} گایوں کی کل کتنی ٹانگیں ہیں؟`,a*4,4)}
    a=ri(20,50);b=ri(5,a-5);return Q(`sweet${a}${b}`,`Sara had ${a} sweets and gave away ${b}. How many are left?`,`سارہ کے پاس ${a} ٹافیاں تھیں، اس نے ${b} دے دیں۔ کتنی بچیں؟`,a-b);
  }
  if(lv==2){
    if(k==0){a=ri(3,15);return Q(`per${a}`,`A square has sides of ${a} cm. What is its perimeter in cm?`,`ایک مربع کا ہر ضلع ${a} سینٹی میٹر ہے۔ اس کا احاطہ کتنے سینٹی میٹر ہے؟`,4*a,4)}
    if(k==1){a=ri(2,9);b=ri(1,9)*10;return Q(`cm${a}${b}`,`How many centimetres are there in ${a} m ${b} cm?`,`${a} میٹر ${b} سینٹی میٹر میں کتنے سینٹی میٹر ہیں؟`,a*100+b,10)}
    if(k==2){a=ri(3,9);b=ri(12,45);return Q(`pens${a}${b}`,`One pen costs Rs ${b}. How much do ${a} pens cost?`,`ایک قلم ${b} روپے کا ہے۔ ${a} قلم کتنے کے ہوں گے؟`,a*b,b>20?10:5)}
    a=ri(3,9);b=ri(6,12);return Q(`share${a}${b}`,`${a*b} apples are shared equally among ${a} children. How many does each get?`,`${a*b} سیب ${a} بچوں میں برابر بانٹے گئے۔ ہر بچے کو کتنے ملے؟`,b);
  }
  if(lv==3){
    if(k==0){b=pick([3,4,5,6,8]);c=ri(2,b-1);a=b*ri(3,12);return Q(`frac${a}${b}${c}`,`What is ${c}/${b} of ${a}?`,`${iso(a)} کا ${iso(c+"/"+b)} کتنا ہے؟`,a*c/b,3)}
    if(k==1){c=pick([10,20,25,50,75]);a=ri(2,12)*20;return Q(`pct${c}${a}`,`What is ${c}% of ${a}?`,`${a} کا ${iso(c+"%")} کتنا ہے؟`,a*c/100,5)}
    if(k==2){a=ri(4,15);b=ri(3,12);return Q(`area${a}${b}`,`A rectangle is ${a} m long and ${b} m wide. What is its area in m²?`,`ایک مستطیل ${a} میٹر لمبی اور ${b} میٹر چوڑی ہے۔ اس کا رقبہ کتنے مربع میٹر ہے؟`,a*b,a)}
    a=ri(2,6);b=ri(20,90);return Q(`speed${a}${b}`,`A bus travels at ${b} km per hour. How far does it go in ${a} hours?`,`ایک بس ${b} کلومیٹر فی گھنٹہ کی رفتار سے چلتی ہے۔ ${a} گھنٹوں میں کتنا فاصلہ طے کرے گی؟`,a*b,10);
  }
  if(lv==4){
    if(k==0){x=ri(2,15);a=ri(2,9);b=ri(1,30);return Q(`lin${a}${b}${x}`,`If ${a}x + ${b} = ${a*x+b}, what is x?`,`اگر ${iso(`${a}x + ${b} = ${a*x+b}`)} ہو تو x کتنا ہے؟`,x,1)}
    if(k==1){a=ri(11,25);return Q(`sqrt${a}`,`What is √${a*a}?`,`${iso("√"+a*a)} کتنا ہے؟`,a,1)}
    if(k==2){a=ri(6,12);return Q(`pow${a}`,`What is 2 to the power ${a}?`,`2 کی طاقت ${a} یعنی ${iso("2^"+a)} کتنا ہے؟`,2**a,2**(a-2))}
    a=ri(4,9)*6;b=ri(4,9)*4;c=a*b/gcd(a,b);return Q(`lcm${a}${b}`,`What is the LCM (lowest common multiple) of ${a} and ${b}?`,`${a} اور ${b} کا ذو اضعاف اقل (LCM) کیا ہے؟`,c,Math.min(a,b));
  }
  if(lv==5){
    if(k==0){x=ri(3,15);a=ri(2,6);b=ri(2,20);return Q(`lin5${a}${b}${x}`,`Solve ${a}x − ${b} = ${a*x-b}. What is x?`,`${iso(`${a}x − ${b} = ${a*x-b}`)} کو حل کریں۔ x کتنا ہے؟`,x,1)}
    if(k==1){c=pick([12,15,18,35,45]);a=ri(2,9)*20;return Q(`pct5${c}${a}`,`What is ${c}% of ${a}?`,`${a} کا ${iso(c+"%")} کتنا ہے؟`,a*c/100,3)}
    if(k==2){a=ri(2,4);b=ri(1,9);x=ri(2,5);return Q(`f${a}${b}${x}`,`If f(x) = ${a}x² − ${b}, what is f(${x})?`,`اگر ${iso(`f(x) = ${a}x² − ${b}`)} ہو تو ${iso(`f(${x})`)} کتنا ہے؟`,a*x*x-b,a)}
    a=ri(2,9)*ri(2,6);b=a*ri(2,5);c=gcd(a*7,b*3);return Q(`hcf${a}${b}`,`What is the HCF (highest common factor) of ${a*7} and ${b*3}?`,`${a*7} اور ${b*3} کا عاد اعظم (HCF) کیا ہے؟`,c,Math.max(1,Math.round(c/3)));
  }
  if(k==0){a=ri(5,12);return Q(`ngon${a}`,`What is the sum of the interior angles of a polygon with ${a} sides (in degrees)?`,`${a} اضلاع والی کثیر الاضلاع شکل کے اندرونی زاویوں کا مجموعہ کتنے درجے ہے؟`,(a-2)*180,180)}
  if(k==1){a=ri(4,10);return Q(`exp${a}`,`If 3^x = ${3**a}, what is x?`,`اگر ${iso("3^x = "+3**a)} ہو تو x کتنا ہے؟`,a,1)}
  if(k==2){a=ri(4,20)*10;c=pick([10,20,25,40,50]);b=a+a*c/100;return Q(`inc${a}${b}`,`A price rises from Rs ${a} to Rs ${b}. What is the percentage increase?`,`قیمت ${a} روپے سے بڑھ کر ${b} روپے ہو گئی۔ اضافہ کتنے فیصد ہے؟`,c,5,v=>v+"%")}
  a=ri(1,6);b=ri(a+1,9);
  return mk(`quad${a}${b}`,`Which values of x solve x² − ${a+b}x + ${a*b} = 0?`,`کون سی قیمتیں ${iso(`x² − ${a+b}x + ${a*b} = 0`)} کو حل کرتی ہیں؟`,[`${a} and ${b}`,`${a+1} and ${b-1}`,`${-a} and ${-b}`,`${a} and ${a*b}`].filter((v,i,s)=>s.indexOf(v)===i).concat([`${b} and ${b+1}`]).slice(0,4).map((v,i)=>O(v,v.replace(" and "," اور "))));
}

/* ---- IQ ---- */
function genSeq(lv){
  let s;const k=rnd(3);
  if(lv<=1){const a=ri(2,20),d=ri(2,6);s=k==2?[0,1,2,3,4].map(i=>a+40-d*i):[0,1,2,3,4].map(i=>a+d*i)}
  else if(lv==2){if(k==0){const a=ri(1,5);s=[0,1,2,3,4].map(i=>a*2**i)}else if(k==1){const a=ri(1,10);s=[a];for(let i=1;i<5;i++)s.push(s[i-1]+i)}else{const a=ri(2,20),d=ri(3,12);s=[0,1,2,3,4].map(i=>a+d*i)}}
  else if(lv==3){if(k==0){const o=ri(1,6);s=[0,1,2,3,4].map(i=>(o+i)**2)}else if(k==1){const a=ri(1,4);s=[0,1,2,3,4].map(i=>a*3**i)}else{const a=ri(5,10),b=ri(2,6),c=ri(1,b-1);s=[a];for(let i=1;i<6;i++)s.push(s[i-1]+(i%2?b:-c))}}
  else if(lv==4){if(k==0){const a=ri(1,5),b=ri(2,6);s=[a,b];for(let i=2;i<6;i++)s.push(s[i-1]+s[i-2])}else if(k==1){const o=ri(1,4);s=[0,1,2,3,4].map(i=>(o+i)**3)}else{const o=ri(1,5);s=[0,1,2,3,4].map(i=>(o+i)**2+1)}}
  else if(lv==5){if(k==0){const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43],o=ri(0,8);s=P.slice(o,o+5)}else if(k==1){const a=ri(1,5);s=[a];for(let i=1;i<5;i++)s.push(s[i-1]*2+1)}else{const o=ri(1,5);s=[0,1,2,3,4].map(i=>(o+i)*(o+i+1))}}
  else{if(k==0){s=[1,2,6,24,120].slice(0,5);const m=ri(1,3);s=s.map(v=>v*m)}else if(k==1){const a=ri(2,4);s=[a];for(let i=1;i<5;i++)s.push(s[i-1]*i+1)}else{const a=ri(1,3);s=[0,1,2,3,4].map(i=>(a+i)**2-(a+i))}}
  const ans=s.pop(),shown=s.join(", ")+", ?";
  return mk("q"+shown,`${T.en.seqQ}  ${shown}`,`${T.ur.seqQ}  ${iso(shown)}`,numOpts(ans,Math.max(2,Math.round(ans/8))),{seq:1});
}
const AZ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function genLetters(lv){
  let seq,ans;const step=lv<=2?ri(2,3):lv<=4?ri(3,5):ri(4,6);
  if(lv>=4&&Math.random()<.5){const st=ri(4*step,25);seq=[0,1,2,3].map(i=>st-i*step);ans=st-4*step}
  else if(lv>=5&&Math.random()<.5){const st=ri(0,5);let p=st;seq=[p];for(let i=1;i<4;i++){p+=i;seq.push(p)}ans=p+4}
  else{const st=ri(0,25-4*step);seq=[0,1,2,3].map(i=>st+i*step);ans=st+4*step}
  if(ans<0||ans>25)return genLetters(lv);
  const shown=seq.map(i=>AZ[i]).join(", ")+", ?";
  const set=new Set([ans]);for(const d of shuffle([1,-1,2,-2,3,-3,4,-4]))if(set.size<4&&ans+d>=0&&ans+d<=25)set.add(ans+d);
  return mk("l"+shown,`${T.en.seqQ}  ${shown}`,`${T.ur.seqQ}  ${iso(shown)}`,[...set].map(i=>O(AZ[i])),{seq:1});
}
function genOdd(lv){
  if(lv<3)return null;
  const k=lv==3?pick([2,5,10]):lv==4?pick([3,4,6,9]):pick([7,8,11,12,13]);
  const lo=lv>=5?3:2,hi=lv>=5?15:12;const ms=new Set();while(ms.size<3)ms.add(k*ri(lo,hi));
  let odd;do{odd=k*ri(lo,hi)+ri(1,k-1)}while(ms.has(odd));
  const nums=[...ms];
  return mk("o"+[...nums].sort().join(".")+"."+odd,"Which number is the odd one out?","کون سا عدد باقیوں سے مختلف ہے؟",[O(String(odd)),...nums.map(n=>O(String(n)))]);
}

/* ---- general knowledge ---- */
const CAPC=COUNTRIES.filter(c=>D.capitals[c[0]]);
const the=n=>/^(United|Netherlands|Philippines|Maldives)/.test(n)?"the "+n:n;
function gCapital(lv){const c=near(CAPC,lv,x=>x[1]);const w=wrong(CAPC,c,x=>x[0],x=>x[1]);const cap=x=>D.capitals[x[0]];
  return mk("cap"+c[0],`What is the capital of ${the(c[2])}?`,`${c[3]} کا دارالحکومت کون سا شہر ہے؟`,[c,...w].map(x=>O(cap(x)[0],cap(x)[1])))}
function gCapRev(lv){const c=near(CAPC,lv,x=>x[1]+1);const w=wrong(CAPC,c,x=>x[0],x=>x[1]);const cap=D.capitals[c[0]];
  return mk("rcap"+c[0],`${cap[0]} is the capital city of which country?`,`${cap[1]} کس ملک کا دارالحکومت ہے؟`,[c,...w].map(x=>O(x[2],x[3])))}
function gContinent(lv){const list=CAPC.filter(c=>D.capitals[c[0]][2]);const c=near(list,lv,x=>x[1]);const k=D.capitals[c[0]][2];
  const others=shuffle(Object.keys(D.continents).filter(x=>x!==k)).slice(0,3);
  return mk("cont"+c[0],`On which continent is ${the(c[2])}?`,`${c[3]} کس براعظم میں ہے؟`,[k,...others].map(x=>O(...D.continents[x])))}
function gCurrency(lv){const c=near(D.currencies,lv,x=>x[4]);const w=wrong(D.currencies,c,x=>x[2],x=>x[4]);
  return mk("cur"+c[0],`What is the currency of ${c[0]}?`,`${c[1]} کی کرنسی کیا ہے؟`,[c,...w].map(x=>O(x[2],x[3])))}
function gCity(lv){const c=near(D.cities,lv,x=>x[3]);const others=shuffle(Object.keys(D.provinces).filter(x=>x!==c[2])).slice(0,3);
  return mk("city"+c[0],`In which province is ${c[0]}?`,`${c[1]} کس صوبے میں ہے؟`,[c[2],...others].map(x=>O(...D.provinces[x])))}

/* ---- science ---- */
function gElemSym(lv){const e=near(D.elements,lv,x=>x[4]);const w=wrong(D.elements,e,x=>x[0]);
  return mk("esym"+e[0],`What is the chemical symbol of ${e[1]}?`,`${e[2]} کی کیمیائی علامت کیا ہے؟`,[e,...w].map(x=>O(x[0])))}
function gElemName(lv){if(lv<3)return null;const e=near(D.elements,lv,x=>x[4]+1);const w=wrong(D.elements,e,x=>x[0],x=>x[4]);
  return mk("ename"+e[0],`Which element has the symbol ${e[0]}?`,`کس عنصر کی علامت ${iso(e[0])} ہے؟`,[e,...w].map(x=>O(x[1],x[2])))}
function gElemNum(lv){if(lv<4)return null;const e=near(D.elements,lv,x=>x[4]+1);
  return mk("enum"+e[0],`What is the atomic number of ${e[1]}?`,`${e[2]} کا ایٹمی نمبر کیا ہے؟`,numOpts(e[3],e[3]>20?4:1))}
function gPlanet(lv){if(lv<2)return null;const i=rnd(8),ord=D.ordinals,pl=D.planets;
  if(lv>=4&&Math.random()<.5){const w=shuffle([0,1,2,3,4,5,6,7].filter(x=>x!==i)).slice(0,3);return mk("pord"+i,`Counting from the Sun, which position is ${pl[i][0]}?`,`سورج سے گنتی میں ${pl[i][1]} کس نمبر پر ہے؟`,[i,...w].map(x=>O(ord.en[x],ord.ur[x])))}
  const w=shuffle([0,1,2,3,4,5,6,7].filter(x=>x!==i)).slice(0,3);
  return mk("pl"+i,`Which planet is ${ord.en[i]} from the Sun?`,`سورج سے ${ord.ur[i]} سیارہ کون سا ہے؟`,[i,...w].map(x=>O(...pl[x])))}
function gAnimal(lv){const a=near(D.animals,lv,x=>x[3]);const others=shuffle(Object.keys(D.classes).filter(x=>x!==a[2])).slice(0,3);
  return mk("an"+a[0],`Which animal group does the ${a[0].toLowerCase()} belong to?`,`${a[1]} جانوروں کے کس گروہ سے تعلق رکھتا ہے؟`,[a[2],...others].map(x=>O(...D.classes[x])))}
function gUnit(lv){if(lv<3)return null;const u=near(D.units,lv,x=>x[4]);const w=wrong(D.units,u,x=>x[2]);
  return mk("unit"+u[2],`What is the SI unit of ${u[0].toLowerCase()}?`,`${u[1]} کی SI اکائی کیا ہے؟`,[u,...w].map(x=>O(x[2],x[3])))}

/* ---- computer science ---- */
function binOpts(n,base,width){const set=new Set([n]);for(const d of shuffle([1,-1,2,-2,4,-4,8,16]))if(set.size<4&&n+d>=0)set.add(n+d);return [...set].map(v=>O(base===16?v.toString(16).toUpperCase():v.toString(base).padStart(width||0,"0")))}
function gBin(lv){
  if(lv<=2){const n=ri(2,15);return mk("bin"+n,`What is ${n} written in binary?`,`${n} کو بائنری میں کیسے لکھیں گے؟`,binOpts(n,2))}
  if(lv==3){const n=ri(9,31),b=n.toString(2);return mk("dec"+b,`What is the binary number ${b} in decimal?`,`بائنری عدد ${b} اعشاری میں کتنا ہے؟`,numOpts(n,2))}
  if(lv==4){if(Math.random()<.5){const n=ri(32,255);return mk("bin"+n,`What is ${n} written in binary?`,`${n} کو بائنری میں کیسے لکھیں گے؟`,binOpts(n,2))}const h=ri(10,15);return mk("hx"+h,`What is the hexadecimal digit ${h.toString(16).toUpperCase()} in decimal?`,`ہیکسا ڈیسیمل ہندسہ ${h.toString(16).toUpperCase()} اعشاری میں کتنا ہے؟`,numOpts(h,1))}
  const r=rnd(3);
  if(r==0){const n=ri(26,255),hx=n.toString(16).toUpperCase();return mk("hd"+hx,`What is hexadecimal ${hx} in decimal?`,`ہیکسا ڈیسیمل ${hx} اعشاری میں کتنا ہے؟`,numOpts(n,16))}
  if(r==1){const n=ri(26,255);return mk("dh"+n,`What is ${n} in hexadecimal?`,`${n} ہیکسا ڈیسیمل میں کیا ہوگا؟`,binOpts(n,16))}
  const a=ri(5,20),b=ri(3,15),as=a.toString(2),bs=b.toString(2);return mk("badd"+as+bs,`In binary, what is ${as} + ${bs}?`,`بائنری میں ${iso(as+" + "+bs)} کتنا ہے؟`,binOpts(a+b,2));
}
function gStorage(lv){
  if(lv<=2){const n=ri(2,12);return mk("bits"+n,`How many bits are there in ${n} bytes?`,`${n} بائٹ میں کتنے بٹ ہوتے ہیں؟`,numOpts(8*n,8))}
  const note=" (1 KB = 1024 bytes)",noteU=" (1 KB = 1024 بائٹ)";
  if(lv==3){const n=ri(2,8);return mk("kb"+n,`How many bytes are there in ${n} KB?${note}`,`${n} KB میں کتنے بائٹ ہیں؟${noteU}`,numOpts(1024*n,1024))}
  const n=ri(2,16);return mk("gb"+n,`How many MB are there in ${n} GB? (1 GB = 1024 MB)`,`${n} GB میں کتنے MB ہیں؟ (1 GB = 1024 MB)`,numOpts(1024*n,1024));
}
function gExt(lv){const f=near(D.fileTypes,lv,x=>x[3]);const w=wrong(D.fileTypes,f,x=>x[1]);
  return mk("ext"+f[0],`What kind of file usually ends in ${f[0]}?`,`${iso(f[0])} پر ختم ہونے والی فائل عام طور پر کس قسم کی ہوتی ہے؟`,[f,...w].map(x=>O(x[1],x[2])))}

/* ---- puzzles ---- */
function gDays(lv){if(lv<2)return null;const d=rnd(7);const n=lv==2?ri(2,6):lv==3?ri(8,20):lv==4?ri(20,60):ri(60,250);
  const back=lv>=4&&Math.random()<.4;const ans=((d+(back?-n:n))%7+7)%7;const w=shuffle([0,1,2,3,4,5,6].filter(x=>x!==ans)).slice(0,3);const DY=D.days;
  return mk(`day${d}${n}${back}`,back?`If today is ${DY[d][0]}, what day was it ${n} days ago?`:`If today is ${DY[d][0]}, what day will it be in ${n} days?`,back?`اگر آج ${DY[d][1]} ہے تو ${n} دن پہلے کون سا دن تھا؟`:`اگر آج ${DY[d][1]} ہے تو ${n} دن بعد کون سا دن ہوگا؟`,[ans,...w].map(x=>O(...DY[x])))}
const hhmm=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
function gClock(lv){if(lv<3)return null;const st=ri(6,20)*60+pick([0,15,20,30,40,45]);const h=ri(1,lv>=5?9:4),m=pick([10,15,25,35,45,50]);const ans=st+h*60+m;
  const opts=[ans,ans+60,ans-15,ans+30,ans-60].filter((v,i,s)=>s.indexOf(v)===i).slice(0,4);
  return mk(`clk${st}${h}${m}`,`A train leaves at ${hhmm(st)} and the journey takes ${h} h ${m} min. When does it arrive? (24-hour clock)`,`ایک ٹرین ${iso(hhmm(st))} پر روانہ ہوتی ہے اور سفر ${h} گھنٹے ${m} منٹ کا ہے۔ وہ کب پہنچے گی؟ (24 گھنٹے کی گھڑی)`,opts.map(v=>O(hhmm(v))))}
function gAge(lv){if(lv<3)return null;
  if(lv>=5&&Math.random()<.5){const a=ri(8,20),d=ri(2,9),S=2*a+d;return mk(`agesum${S}${d}`,`Ali and Sara's ages add up to ${S}. Sara is ${d} years older than Ali. How old is Ali?`,`علی اور سارہ کی عمروں کا مجموعہ ${S} ہے۔ سارہ علی سے ${d} سال بڑی ہے۔ علی کی عمر کتنی ہے؟`,numOpts(a,2))}
  const a=ri(4,12),y=ri(2,14),f=2*(a+y)-y;return mk(`agex${a}${f}`,`Ali is ${a} and his father is ${f}. In how many years will the father be exactly twice Ali's age?`,`علی ${a} سال کا ہے اور اس کے والد ${f} سال کے۔ کتنے سال بعد والد کی عمر علی سے ٹھیک دگنی ہوگی؟`,numOpts(y,2))}

/* ---- Islamic ---- */
function gMonth(lv){if(lv<2)return null;const M=D.months,ord=D.ordinals;const i=rnd(12);const r=lv>=4?rnd(3):lv==3?rnd(2):0;let ans,en,ur;
  if(r==0){ans=(i+1)%12;en=`Which Islamic month comes right after ${M[i][0]}?`;ur=`اسلامی مہینہ ${M[i][1]} کے فوراً بعد کون سا مہینہ آتا ہے؟`}
  else if(r==1){ans=i;en=`Which is the ${ord.en[i]} month of the Islamic (Hijri) calendar?`;ur=`اسلامی (ہجری) کیلنڈر کا ${ord.ur[i]} مہینہ کون سا ہے؟`}
  else{ans=(i+11)%12;en=`Which Islamic month comes just before ${M[i][0]}?`;ur=`اسلامی مہینہ ${M[i][1]} سے ٹھیک پہلے کون سا مہینہ آتا ہے؟`}
  const w=shuffle([...Array(12).keys()].filter(x=>x!==ans&&Math.abs(x-ans)<=4)).slice(0,3);
  return mk(`mon${r}${i}`,en,ur,[ans,...w].map(x=>O(...M[x])))}
function gProphet(lv){const p=near(D.prophets,lv,x=>x[4]);const w=wrong(D.prophets,p,x=>x[0]);
  return mk("pro"+p[0],`Which Prophet is this about: ${p[2]}?`,`یہ کس نبی کے بارے میں ہے: ${p[3]}؟`,[p,...w].map(x=>O(x[0],x[1])))}
function gBook(lv){const b=pick(D.books);if(Math.random()<.5)return mk("bk"+b[0],`Which holy book was revealed to ${b[2]}?`,`${b[3]} پر کون سی آسمانی کتاب نازل ہوئی؟`,[b,...D.books.filter(x=>x!==b)].map(x=>O(x[0],x[1])));
  return mk("bkr"+b[0],`To which Prophet was the ${b[0]} revealed?`,`${b[1]} کس نبی پر نازل ہوئی؟`,[b,...D.books.filter(x=>x!==b)].map(x=>O(x[2],x[3])))}
const surLv=n=>n>=78?3:n<=12?4:5;
function gSurah(lv){if(lv<3)return null;const S=D.surahs;const pairs=S.filter(s=>S.some(x=>x[0]===s[0]+1));
  if(lv>=5&&Math.random()<.4){const s=near(S.filter(x=>x[0]>=78||x[0]<=12||[18,36,55,56,67].includes(x[0])),lv,x=>surLv(x[0])+1);return mk("sn"+s[0],`What is the number of Surah ${s[1]} in the Quran?`,`قرآن مجید میں سورۃ ${s[2]} کا نمبر کیا ہے؟`,numOpts(s[0],3))}
  const s=near(pairs,lv,x=>surLv(x[0]));const nx=S.find(x=>x[0]===s[0]+1);
  let w=shuffle(S.filter(x=>x!==nx&&x!==s&&Math.abs(x[0]-nx[0])<=8)).slice(0,3);if(w.length<3)w=w.concat(shuffle(S.filter(x=>x!==nx&&x!==s&&!w.includes(x))).slice(0,3-w.length));
  return mk("sa"+s[0],`Which surah comes right after Surah ${s[1]}?`,`سورۃ ${s[2]} کے فوراً بعد کون سی سورت آتی ہے؟`,[nx,...w].map(x=>O(x[1],x[2])))}

/* ---- sports ---- */
const SP=D.sports,spO=k=>O(...SP[k]);
function gTeam(lv){const s=near(D.teamSizes,lv,x=>x[2]);const nums=shuffle([4,5,6,7,9,11,15].filter(n=>n!==s[1])).slice(0,3);
  return mk("team"+s[0],`How many players does a ${SP[s[0]][0].toLowerCase()} team have on the field at one time?`,`${SP[s[0]][1]} کی ٹیم کے ایک وقت میں میدان میں کتنے کھلاڑی ہوتے ہیں؟`,[s[1],...nums].map(n=>O(String(n))))}
function gTerm(lv){const x=near(D.terms,lv,y=>y[3]);const others=shuffle(Object.keys(SP).filter(k=>k!==x[2]&&k!=="polo")).slice(0,3);
  return mk("term"+x[0],`In which sport would you hear the term '${x[0]}'?`,`اصطلاح '${x[1]}' کس کھیل سے تعلق رکھتی ہے؟`,[x[2],...others].map(spO))}
function gAthlete(lv){const a=near(D.athletes,lv,x=>x[3]);const others=shuffle(Object.keys(SP).filter(k=>k!==a[2]&&k!=="polo")).slice(0,3);
  return mk("ath"+a[0],`Which sport is ${a[0]} famous for?`,`${a[1]} کس کھیل کی وجہ سے مشہور ہیں؟`,[a[2],...others].map(spO))}
function gCup(lv){const c=pick(D.cups);const e=near(c[2],lv,x=>x[2]);const w=shuffle(c[3].filter(k=>k!==e[1])).slice(0,3);
  return mk(`cup${c[0]}${e[0]}`,`Who won the ${e[0]} ${c[0]}?`,`${e[0]} کا ${c[1]} کس نے جیتا؟`,[e[1],...w].map(k=>O(...D.teams[k])))}
function gOlympics(lv){const o=near(D.olympics,lv,x=>x[3]);const w=wrong(D.olympics,o,x=>x[1]);
  const en=o[0]===2028?"Which city will host the 2028 Summer Olympics?":o[0]===2020?"Which city hosted the 2020 Summer Olympics (held in 2021)?":`Which city hosted the ${o[0]} Summer Olympics?`;
  const ur=o[0]===2028?"2028 کے سمر اولمپکس کس شہر میں ہوں گے؟":o[0]===2020?"2020 کے سمر اولمپکس (جو 2021 میں ہوئے) کس شہر میں ہوئے؟":`${o[0]} کے سمر اولمپکس کس شہر میں ہوئے؟`;
  return mk("oly"+o[0],en,ur,[o,...w].map(x=>O(x[1],x[2])))}

/* ---- cartoons (described in words) ---- */
function gToon(lv){const c=near(D.toons,lv,x=>x[6]);const w=wrong(D.toons,c,x=>x[0],x=>x[6]);
  return mk("toon"+c[0],`Who is this cartoon character? Clue: ${c[4]}.`,`اس کارٹون کردار کو پہچانیں۔ اشارہ: ${c[5]}۔`,[c,...w].map(x=>O(x[0],x[1])))}
function gShow(lv){if(lv<2)return null;const list=D.toons.filter(x=>!x[2].toLowerCase().includes(x[0].toLowerCase()));const c=near(list,lv,x=>x[6]+1);
  const shows=[];const seenS=new Set([c[2]]);for(const x of shuffle(D.toons))if(!seenS.has(x[2])&&shows.length<3){seenS.add(x[2]);shows.push(x)}
  return mk("show"+c[0],`Which cartoon or film is ${c[0]} from?`,`${c[1]} کس کارٹون یا فلم کا کردار ہے؟`,[c,...shows].map(x=>O(x[2],x[3])))}

/* ---- flags ---- */
function gFlag(lv){const c=near(COUNTRIES,lv,x=>x[1]);const w=shuffle(COUNTRIES.filter(o=>o!==c&&Math.abs(o[1]-c[1])<=1)).slice(0,3);
  return mk("f"+c[0],T.en.flagQ,T.ur.flagQ,[c,...w].map(o=>O(o[2],o[3])),{flag:c[0]})}

const GENS={gk:[gCapital,gCapRev,gContinent,gCurrency,gCity],sci:[gElemSym,gElemName,gElemNum,gPlanet,gAnimal,gUnit],cs:[gBin,gStorage,gExt],math:[genMath],sums:[genSums],iq:[genSeq,genLetters,genOdd],puzzle:[gDays,gClock,gAge],islam:[gMonth,gProphet,gBook,gSurah],sports:[gTeam,gTerm,gAthlete,gCup,gOlympics],cartoon:[gToon,gShow],flags:[gFlag]};
const SHARE={gk:.5,sci:.5,cs:.5,math:.75,sums:1,iq:.6,puzzle:.35,islam:.45,sports:.55,cartoon:1,flags:1};
const AI_CATS=new Set(["gk","sci","cs","eq","puzzle","tricky","logo","islam","sports","cartoon"]);

/* =================== fresh questions from Claude (artifact only) =================== */
let sampler=null,aiOn=store.get("ai",true),aiBusy=0,aiPauseUntil=0;
let POOL=store.get("pool",{});
const RECENT=store.get("recent",{});
const BRIEF={gk:"general knowledge about Pakistan and the world: geography, history, landmarks, inventions, famous people",sci:"science: physics, chemistry, biology, space, human body, earth science",cs:"computer science: hardware, software, the internet, coding ideas, number systems, famous tech facts",eq:"emotional intelligence: realistic situations with friends, family and school where exactly one option is clearly the kindest and wisest response",puzzle:"logic puzzles and riddles with one clear answer, including short reasoning puzzles",tricky:"trick questions that test careful reading, each with one clearly defensible answer",logo:"identify a well-known brand from a description in words of its logo (never images)",islam:"Islamic studies: the Quran, the Prophets, the Sahaba, Islamic history, the pillars and worship; only facts agreed across mainstream Muslim schools, respectful wording, honorifics such as ﷺ, (AS) and (RA)",sports:"sports: cricket, football, hockey, squash, tennis, athletics, the Olympics, famous athletes, rules and records; only settled history, never current rankings or ongoing seasons",cartoon:"identify a popular cartoon or animated character from a description in words, or say which show or film a character comes from"};
const normQ=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const BANK_TEXT=new Set(window.BANK.map(r=>normQ(r[2])));
function savePool(){store.set("pool",POOL)}
function remember(cat,en){const a=RECENT[cat]=(RECENT[cat]||[]);a.push(en);if(a.length>40)a.splice(0,a.length-40);store.set("recent",RECENT)}
async function refill(cat,T){
  if(!sampler||!aiOn||!AI_CATS.has(cat)||aiBusy||Date.now()<aiPauseUntil)return;
  const key=cat+"|"+T,pool=POOL[key]=(POOL[key]||[]);if(pool.length>=12)return;
  aiBusy=1;paintAi();
  const recent=(RECENT[cat]||[]).slice(-25).concat(pool.map(q=>q.q.en));
  const prompt=`Write 10 new multiple-choice quiz questions for a children's quiz app used in Pakistan.
Category: ${CAT[cat].en}. Topic guide: ${BRIEF[cat]}.
Players are aged ${AGES[T-2]||"16–18"} years. Difficulty ${T} on a 1–6 scale: genuinely challenging for this age, but fair and answerable by a well-read child.
Rules:
- Exactly 4 options and exactly one correct answer. Wrong options must be plausible but clearly wrong.
- Only well-established, unambiguous facts that will not change over time. No current events, current rankings or "latest" anything.
- Child-friendly: nothing violent, scary, romantic or political.
- Write every question and option in English and in natural Urdu (Urdu script). Keep numbers as Western digits 0-9. Keep options short (at most 6 words).
- Vary the sub-topics within the category.
- Do not repeat or closely rephrase any of these recent questions: ${recent.join(" | ")||"none"}
Return only JSON of this shape: {"questions":[{"en":"question in English","ur":"سوال اردو میں","options_en":["a","b","c","d"],"options_ur":["","","",""],"answer":0}]} where answer is the index (0-3) of the correct option.`;
  try{
    const v=await sampler.json(prompt,{modelTier:"default"});
    const list=Array.isArray(v)?v:v&&Array.isArray(v.questions)?v.questions:[];
    const have=new Set(pool.map(q=>normQ(q.q.en)).concat(recent.map(normQ)));
    for(const x of list){
      const oe=x&&x.options_en,ou=x&&x.options_ur,a=x&&x.answer;
      if(typeof x?.en!=="string"||typeof x?.ur!=="string"||!Array.isArray(oe)||!Array.isArray(ou)||oe.length!==4||ou.length!==4)continue;
      if(!Number.isInteger(a)||a<0||a>3)continue;
      if([x.en,x.ur,...oe,...ou].some(s=>typeof s!=="string"||!s.trim()||s.length>240))continue;
      if(new Set(oe.map(s=>s.trim().toLowerCase())).size<4||new Set(ou.map(s=>s.trim())).size<4)continue;
      const n=normQ(x.en);if(have.has(n)||BANK_TEXT.has(n))continue;have.add(n);
      const order=[a,...[0,1,2,3].filter(i=>i!==a)];
      pool.push({id:"ai"+cat+n.slice(0,60),q:{en:x.en.trim(),ur:x.ur.trim()},opts:order.map(i=>({en:oe[i].trim(),ur:ou[i].trim()})),ai:1});
    }
    if(pool.length>40)pool.splice(0,pool.length-40);savePool();
  }catch(e){
    if(e&&e.code==="not_granted"){sampler=null}
    else aiPauseUntil=Date.now()+(e&&e.code==="rate_limited"?120000:30000);
  }finally{aiBusy=0;paintAi()}
}

/* =================== round building =================== */
let seenMap={};
function fromBankCat(id,T,n,used){
  const tl=Math.min(T,5),rows=[];
  window.BANK.forEach((r,i)=>{if(r[0]===id&&!used.has("b"+i))rows.push({r,i,s:Math.abs(r[1]-tl)*2+(r[1]<tl-1?1.5:0)+(seenMap["b"+i]?3:0)+Math.random()*1.5})});
  return rows.sort((a,b)=>a.s-b.s).slice(0,n).map(o=>fromBank(o.r,o.i));
}
function genMany(gens,T,n,used){
  const out=[];let tries=0;
  for(let lv=T;lv>=1&&out.length<n;lv--){tries=0;while(out.length<n&&tries++<500){const g=pick(gens);const q=g(lv);if(!q||used.has(q.id))continue;if(seenMap[q.id]&&tries<300)continue;used.add(q.id);out.push(q)}}
  return out;
}
function buildCat(id,T,n,used){
  let qs=[];
  if(AI_CATS.has(id)&&aiOn){const pool=POOL[id+"|"+T]||[];const take=[];for(const q of pool){if(take.length>=Math.ceil(n*.45))break;if(!used.has(q.id)&&!seenMap[q.id])take.push(q)}
    take.forEach(q=>{used.add(q.id);pool.splice(pool.indexOf(q),1)});if(take.length)savePool();qs=qs.concat(take)}
  const gens=GENS[id]||[];let g=gens.length?Math.round((n-qs.length)*(SHARE[id]||0)):0;
  const bank=fromBankCat(id,T,n-qs.length-g,used);bank.forEach(q=>used.add(q.id));qs=qs.concat(bank);
  if(gens.length)qs=qs.concat(genMany(gens,T,n-qs.length,used));
  if(qs.length<n){const more=fromBankCat(id,T,n-qs.length,used);more.forEach(q=>used.add(q.id));qs=qs.concat(more)}
  qs.forEach(q=>q.cat=id);
  return qs;
}
function makeRound(id,T){
  const used=new Set();let qs=[];
  if(id==="mix"){const ids=shuffle(CATS.filter(c=>c.id!=="mix").map(c=>c.id)),cnt={};for(let i=0;i<N;i++)cnt[ids[i%ids.length]]=(cnt[ids[i%ids.length]]||0)+1;for(const c in cnt)qs=qs.concat(buildCat(c,T,cnt[c],used))}
  else qs=buildCat(id,T,N,used);
  return shuffle(qs).slice(0,N).map(q=>{const order=shuffle([0,1,2,3]);return Object.assign(q,{order,answer:order.indexOf(0),erased:[]})});
}

/* =================== audio: ticks & effects =================== */
let AC=null,MASTER=null,sound=store.get("sound",true),voice=store.get("voice",true);
function ac(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();const comp=AC.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=4;MASTER=AC.createGain();MASTER.gain.value=1;MASTER.connect(comp).connect(AC.destination)}if(AC.state==="suspended")AC.resume();return AC}catch(e){return null}}
function tone(f,dur,type,vol,when,f2){const a=ac();if(!a)return;const t0=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(g).connect(MASTER);o.start(t0);o.stop(t0+dur+.02)}
let NOISE=null;
function hat(when,vol){const a=ac();if(!a)return;if(!NOISE){NOISE=a.createBuffer(1,a.sampleRate*.2,a.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const t0=a.currentTime+when,src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=NOISE;f.type="highpass";f.frequency.value=7000;g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.06);src.connect(f).connect(g).connect(MASTER);src.start(t0);src.stop(t0+.08)}
const kick=(w,v)=>tone(160,.16,"sine",v||.9,w,40);
const NOTE=n=>440*2**((n-69)/12);
function tick(panic,alt){if(!sound)return;if(panic){tone(alt?820:980,.04,"triangle",.035);if(!alt)tone(90,.1,"sine",.12,0,50)}else tone(alt?620:760,.03,"sine",.015)}
function fanfare(big){if(!sound)return;
  const mel=big?[72,76,79,84,79,84,88]:[72,76,79,84];const sp=big?.11:.09;
  mel.forEach((n,i)=>{tone(NOTE(n),.22,"square",.22,i*sp);tone(NOTE(n+12),.18,"triangle",.14,i*sp)});
  const end=mel.length*sp;[60,64,67,72,76].forEach(n=>{tone(NOTE(n),big?1.1:.7,"sawtooth",.09,end);tone(NOTE(n),big?1.1:.7,"triangle",.16,end)});
  kick(0);kick(end);for(let i=0;i<(big?8:5);i++)hat(i*sp,.25);
}
function beep(ok){if(!sound)return;if(ok)return fanfare(false);[[300,0],[200,.13]].forEach(([f,w])=>tone(f,.2,"square",.12,w));try{navigator.vibrate&&navigator.vibrate(150)}catch(e){}}
function sparkle(){if(!sound)return;[1320,1760,2200].forEach((f,i)=>tone(f,.12,"sine",.12,i*.06))}
/* 3-second "Are you ready?" jingle: drums, bass and a rising tune that ends on a big chord */
function jingle(){const a=ac();if(!a)return;const b=.25;
  for(let i=0;i<10;i++){kick(i*b*2,.8);hat(i*b*2+b,.3)}
  [36,36,43,43,41,41,43,43,48,48].forEach((n,i)=>tone(NOTE(n),b*1.8,"square",.12,i*b*2*.5+i*0));
  const tune=[60,64,67,72,62,65,69,74,64,67,71,76];tune.forEach((n,i)=>tone(NOTE(n),.2,"square",.13,.25+i*.17));
  [60,64,67,72,79].forEach(n=>{tone(NOTE(n),.9,"sawtooth",.07,2.3);tone(NOTE(n),.9,"triangle",.14,2.3)});hat(2.3,.35);kick(2.3,1);
}
function confetti(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}
  const box=document.createElement("div");box.className="confetti";const cols=["#ffd23f","#39d3b4","#ff5d73","#5cc8ff","#b79cff","#fff"];
  for(let i=0;i<36;i++){const c=document.createElement("i");const ang=Math.random()*Math.PI*2,dist=120+Math.random()*260;c.style.cssText=`background:${cols[i%6]};--x:${Math.cos(ang)*dist}px;--y:${Math.sin(ang)*dist-80}px;--r:${rnd(720)-360}deg;animation-delay:${Math.random()*.1}s`;box.appendChild(c)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),1600)}

/* =================== speech =================== */
let tts=null,devVoices=[];
function loadVoices(){try{devVoices=speechSynthesis.getVoices()||[]}catch(e){}}
try{loadVoices();speechSynthesis.addEventListener("voiceschanged",loadVoices)}catch(e){}
function speechText(s){return String(s).replace(/[\u2066-\u2069]/g,"").replace(/×/g,lang==="ur"?" ضرب ":" times ").replace(/÷/g,lang==="ur"?" تقسیم ":" divided by ").replace(/−/g,lang==="ur"?" منفی ":" minus ").replace(/²/g,lang==="ur"?" کا مربع":" squared").replace(/√/g,lang==="ur"?" جذر ":" square root of ").replace(/, \?/g,lang==="ur"?"، اور آگے؟":", and then what?").replace(/\s+/g," ")}
function deviceSpeak(text){return new Promise(res=>{try{if(!window.speechSynthesis)return res(false);loadVoices();const want=lang==="ur"?"ur":"en";const v=devVoices.find(x=>x.lang&&x.lang.toLowerCase().replace("_","-").startsWith(want));if(!v&&devVoices.length&&want==="ur")return res(false);speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(v)u.voice=v;u.lang=v?v.lang:(want==="ur"?"ur-PK":"en-US");u.rate=lang==="ur"?.95:1;u.onend=()=>res(true);u.onerror=()=>res(false);speechSynthesis.speak(u)}catch(e){res(false)}})}
function stopSpeech(){try{tts&&tts.stop()}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function speak(text){
  if(!voice)return Promise.resolve();
  const s=speechText(text);const cap=new Promise(r=>setTimeout(r,Math.min(25000,5000+s.length*110)));
  const want=lang==="ur"?"ur":"en",hasDev=!!(window.speechSynthesis&&devVoices.some(x=>x.lang&&x.lang.toLowerCase().startsWith(want)));
  const p=hasDev||!tts?deviceSpeak(s):tts.speak(s,{language:lang==="ur"?"ur":"en"}).then(()=>true).catch(e=>{if(e&&e.code==="not_granted")tts=null;if(e&&(e.code==="viewer_stopped"||e.code==="stopped"))return true;return deviceSpeak(s)});
  return Promise.race([p,cap]);
}

/* =================== screens =================== */
const screens=["sPlayers","sEdit","sHome","sQuiz","sRes","sProfile"];let cur="sPlayers";
let round=null,cat=null,timerRAF=0,locked=true,editing=null,editFrom="sPlayers",dlgYes=null;
function show(id){cur=id;screens.forEach(s=>$(s).hidden=s!==id);$("backBtn").hidden=id==="sPlayers"||id==="sRes"||(id==="sEdit"&&!Object.keys(P.profiles).length);document.body.classList.remove("panic","danger");window.scrollTo(0,0);render()}
function render(){
  const R=document.documentElement;R.lang=lang;R.dir=lang==="ur"?"rtl":"ltr";
  $("langBtn").textContent=t("lang");$("langBtn").style.fontFamily=lang==="ur"?"var(--en)":"var(--ur)";
  $("brand").textContent=t("app");$("backBtn").setAttribute("aria-label",t("back"));
  $("voiceBtn").classList.toggle("off",!voice);$("voiceBtn").setAttribute("aria-label",voice?t("voiceOn"):t("voiceOff"));$("voiceBtn").setAttribute("aria-pressed",voice);
  $("soundBtn").classList.toggle("off",!sound);$("soundBtn").setAttribute("aria-pressed",sound);
  ({sPlayers:paintPlayers,sEdit:paintEdit,sHome:paintHome,sQuiz:()=>round&&paintQuestion(false),sRes:()=>round&&paintResults(false),sProfile:paintProfile})[cur]();
}

/* ---- players & family ladder ---- */
function paintPlayers(){
  $("tTitle").textContent=t("app");$("tTag").textContent=t("tag");$("tWho").textContent=t("who");$("tNew").textContent=t("newP");
  const list=Object.values(P.profiles).sort((a,b)=>b.xp-a.xp);
  const full=list.length>=MAXP;$("newBtn").hidden=full;$("maxNote").textContent=(full?t("maxFull"):t("maxP"))+" · v"+APP_VERSION;
  const box=$("players");box.textContent="";
  if(!list.length){const d=document.createElement("div");d.className="empty";d.textContent=t("empty");box.appendChild(d);return}
  list.forEach((p,i)=>{const ti=tierIx(p.xp);const b=document.createElement("button");b.className="card pcard"+(i===0&&list.length>1?" first":"");b.dataset.pid=p.id;
    b.innerHTML=`<span class="rk">${list.length>1?i+1:""}</span>${avatar(p.avatar,56)}<span><b></b><small></small><span class="tier" style="background:${TIERS[ti][3]}"></span></span><span class="xpv"></span>`;
    b.querySelector("b").textContent=p.name;b.querySelector("small").textContent=`${t("ages")} ${AGES[p.age]} · ${fmt(t("level"),{n:levelOf(p.xp)})}`;
    b.querySelector(".tier").textContent=tierName(ti);b.querySelector(".xpv").innerHTML=`${p.xp}<span>XP</span>`;if(p.pin)b.querySelector("b").insertAdjacentHTML("beforeend",LOCK);box.appendChild(b)});
}

/* ---- create / edit ---- */
let draft={name:"",age:null,avatar:0,pinOn:false,pinNew:null};
function pickFreeAvatar(){const used=new Set(Object.values(P.profiles).map(p=>p.avatar));const free=[0,1,2,3,4,5,6,7].filter(i=>!used.has(i));return pick(free.length?free:[0,1,2,3,4,5,6,7])}
function openEdit(p,from){editing=p?p.id:null;editFrom=from||"sPlayers";draft=p?{name:p.name,age:p.age,avatar:p.avatar,pinOn:!!p.pin,pinNew:null}:{name:"",age:null,avatar:pickFreeAvatar(),pinOn:false,pinNew:null};$("pName").value=draft.name;show("sEdit")}
function paintEdit(){
  $("eTitle").textContent=editing?t("editP"):t("newP");$("tName").textContent=t("name");$("pName").placeholder=t("namePh");$("tAge").textContent=t("age");$("tAvatar").textContent=t("avatar");
  $("agePick").innerHTML=AGES.map((a,i)=>`<button type="button" data-age="${i}" aria-pressed="${draft.age===i}" aria-label="${a} ${t("years")}">${a}</button>`).join("");
  $("avPick").innerHTML=AV_BG.map((_,i)=>`<button type="button" data-av="${i}" aria-pressed="${draft.avatar===i}" aria-label="Avatar ${i+1}">${avatar(i,64)}</button>`).join("");
  $("saveBtn").textContent=editing?t("save"):t("create");$("saveBtn").disabled=!draft.name.trim()||draft.age==null;
  $("delBtn").hidden=!editing;$("delBtn").textContent=t("del");
  $("tPin").textContent=t("pinLabel");$("pinState").textContent=draft.pinOn?t("pinOn"):t("pinOff");$("pinSet").textContent=draft.pinOn?t("changePin"):t("addPin");$("pinDel").hidden=!draft.pinOn;$("pinDel").textContent=t("removePin");
}

/* ---- home ---- */
function xpLine(p){const lv=levelOf(p.xp),need=xpFor(lv+1)-p.xp;return{lv,pct:Math.round((p.xp-xpFor(lv))/(xpFor(lv+1)-xpFor(lv))*100),txt:fmt(t("toNext"),{n:need,l:lv+1})}}
function paintHome(){
  const p=me();if(!p)return show("sPlayers");const ti=tierIx(p.xp),x=xpLine(p);
  $("meCard").innerHTML=`${avatar(p.avatar,64)}<span><b></b><span class="lv"></span><div class="bar"><i style="width:${x.pct}%"></i></div></span><span class="go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></span>`;
  $("meCard").querySelector("b").textContent=p.name;
  $("meCard").querySelector(".lv").innerHTML=`<span class="tier" style="background:${TIERS[ti][3]}">${esc(tierName(ti))}</span> ${esc(fmt(t("level"),{n:x.lv}))} · ${p.xp} XP`;
  $("tPickCat").textContent=t("pickCat")+" · "+AGES[p.age];
  $("cats").innerHTML=CATS.map(c=>{const s=p.cats[c.id];const acc=s&&s.a?Math.round(s.c/s.a*100)+"%":"";return `<button class="card cat${c.id==="mix"?" wide":""}${c.isNew&&!s?" new":""}" data-cat="${c.id}" data-new="${lang==="ur"?"نیا":"New"}"><span class="ic" style="background:${c.col}">${c.ic}</span><span class="tx"><b>${c[lang]}</b><small>${lang==="ur"?c.dur:c.den}</small></span>${acc&&c.id!=="mix"?`<span class="acc">${acc}</span>`:""}</button>`}).join("");
  paintAi();
}
function paintAi(){
  const row=$("aiRow");if(!row)return;row.hidden=!sampler;if(!sampler)return;
  $("aiT").textContent=t("aiT");$("aiS").textContent=!aiOn?t("aiOff"):aiBusy?t("aiBusy"):t("aiOn");$("aiSw").setAttribute("aria-checked",aiOn);
}

/* ---- quiz flow ---- */
const tgt=()=>Math.min(6,(me()?.age??0)+2);
function startRound(){
  const p=me();seenMap=p.seen||{};
  round={qs:makeRound(cat,tgt()),i:0,res:[],xp:0,streak:0,bestStreak:0,eraserUsed:-1,token:Math.random()};
  show("sQuiz");nextQ();
  refill(cat==="mix"?pick([...AI_CATS]):cat,tgt());
}
function nextQ(){
  if(round.i>=round.qs.length)return finish();
  locked=false;round.start=0;round.tickKey=-1;paintQuestion(true);
  setListening(true);
  const tok=round.token,i=round.i;const q=round.qs[i];
  speak(L(q.q)).then(()=>{if(round&&round.token===tok&&round.i===i&&!locked&&!round.start)beginTimer()});
}
function setListening(on){$("timer").classList.toggle("listen",on);$("listenTip").textContent=on&&voice?t("listen"):"";if(on){$("ring").style.strokeDashoffset=0;$("secs").textContent=LIMIT}}
function beginTimer(){if(!round||round.start||locked)return;round.start=performance.now();setListening(false);tickLoop()}
function paintQuestion(fresh){
  const q=round.qs[round.i];
  $("qCount").textContent=fmt(t("qOf"),{n:round.i+1,t:round.qs.length});
  $("qScore").textContent=fmt(t("xp"),{n:round.xp});
  $("eraserLab").textContent=t("eraser");$("eraserBtn").disabled=round.eraserUsed>=0||locked;
  $("dots").innerHTML=round.qs.map((_,k)=>`<i class="${k<round.res.length?(round.res[k].ok?"ok":"no"):k===round.i?"on":""}"></i>`).join("");
  $("qCat").textContent=CAT[q.cat][lang];$("sayBtn").setAttribute("aria-label",lang==="ur"?"دوبارہ سنیں":"Read again");$("sayBtn").hidden=!voice;
  const m=$("qMedia");if(fresh){m.textContent="";if(q.flag)m.appendChild(flagMedia(q.flag))}
  $("qText").textContent=L(q.q);
  const done=round.res.length>round.i?round.res[round.i]:null;
  $("opts").innerHTML=q.order.map((o,k)=>{
    let cls="opt",mark="";
    if(done){if(k===q.answer){cls+=" right";mark='<svg class="m" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>'}else if(k===done.pick){cls+=" wrong";mark='<svg class="m" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'}else cls+=" dim"}
    else if(q.erased.includes(k))cls+=" gone";
    return `<button class="${cls}" data-k="${k}"${q.erased.includes(k)&&!done?" disabled":""}><span class="k">${t("letters")[k]}</span><span class="tx"></span>${mark}</button>`;
  }).join("");
  [...$("opts").children].forEach((b,k)=>b.querySelector(".tx").textContent=L(q.opts[q.order[k]]));
}
function tickLoop(){
  cancelAnimationFrame(timerRAF);
  const step=()=>{
    if(cur!=="sQuiz"||locked||!round||!round.start)return;
    const el=(performance.now()-round.start)/1000,left=Math.max(0,LIMIT-el),panic=left<=PANIC;
    $("secs").textContent=Math.ceil(left);
    $("ring").style.strokeDashoffset=213.6*(1-left/LIMIT);
    document.body.classList.toggle("panic",panic);document.body.classList.toggle("danger",left<=5);
    const key=panic?Math.floor(el*2):Math.floor(el);
    if(key!==round.tickKey){round.tickKey=key;tick(panic,key%2)}
    if(left<=0)return answer(-1);
    timerRAF=requestAnimationFrame(step);
  };step();
}
function answer(k){
  if(locked||!round)return;locked=true;cancelAnimationFrame(timerRAF);stopSpeech();document.body.classList.remove("panic","danger");setListening(false);
  const q=round.qs[round.i],ok=k===q.answer;
  const secs=round.start?Math.min(LIMIT,(performance.now()-round.start)/1000):0;
  let gained=0;
  if(ok){round.streak++;round.bestStreak=Math.max(round.bestStreak,round.streak);gained=10+Math.round(10*(LIMIT-secs)/LIMIT)+Math.min(10,(round.streak-1)*2);round.xp+=gained}else round.streak=0;
  round.res.push({ok,pick:k,timeout:k<0,secs,gained});
  seenMap[q.id]=Date.now();remember(q.cat,q.q.en);
  beep(ok);if(ok)confetti();paintQuestion(false);
  toast(k<0?"time":ok?"ok":"no",k<0?t("timeUp"):ok?`${t("right")} +${gained}`:t("wrong"));
  const tok=round.token;setTimeout(()=>{if(!round||round.token!==tok||cur!=="sQuiz")return;round.i++;nextQ()},ok?1600:2100);
}
function useEraser(){
  if(!round||locked||round.eraserUsed>=0)return;
  const q=round.qs[round.i];const wrongs=shuffle([0,1,2,3].filter(k=>k!==q.answer)).slice(0,2);
  q.erased=wrongs;round.eraserUsed=round.i;sparkle();paintQuestion(false);
}
let toastEl=null;
function toast(kind,text){if(toastEl)toastEl.remove();toastEl=document.createElement("div");toastEl.className="toast "+kind;toastEl.textContent=text;document.body.appendChild(toastEl);const el=toastEl;setTimeout(()=>el.remove(),kind==="ok"?1100:1900)}

/* ---- results & profile update ---- */
function finish(){
  const p=me(),r=round.res,total=r.length,ok=r.filter(x=>x.ok).length,to=r.filter(x=>x.timeout).length;
  const pct=total?Math.round(ok/total*100):0;
  const bonus=10+(ok===total?50:0);round.xp+=bonus;round.bonus=bonus;
  round.before={xp:p.xp,lv:levelOf(p.xp),ti:tierIx(p.xp)};
  p.xp+=round.xp;p.rounds++;p.answered+=total;p.correct+=ok;p.timeouts+=to;p.bestRound=Math.max(p.bestRound,pct);p.bestStreak=Math.max(p.bestStreak,round.bestStreak);
  round.qs.forEach((q,i)=>{const s=p.cats[q.cat]=p.cats[q.cat]||{a:0,c:0};s.a++;if(r[i].ok)s.c++});
  if(cat==="mix"){const s=p.cats.mix=p.cats.mix||{a:0,c:0};s.a+=total;s.c+=ok}
  p.history.unshift({t:Date.now(),cat,ok,total,xp:round.xp});p.history=p.history.slice(0,15);
  const keys=Object.keys(seenMap);if(keys.length>700)keys.sort((a,b)=>seenMap[a]-seenMap[b]).slice(0,keys.length-700).forEach(k=>delete seenMap[k]);
  p.seen=seenMap;saveProfile(p);
  show("sRes");paintResults(true);
  if(cat!=="mix")refill(cat,tgt());
}
function paintResults(anim){
  const p=me(),r=round.res,total=r.length,ok=r.filter(x=>x.ok).length,to=r.filter(x=>x.timeout).length,no=total-ok-to;
  const pct=total?Math.round(ok/total*100):0,st=pct>=90?3:pct>=70?2:pct>=50?1:0;
  $("rTitle").textContent=t("done")+" · "+CAT[cat][lang];
  $("rStars").innerHTML=[0,1,2].map(i=>`<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.6L12 17.1l-5.9 3.3 1.3-6.6L2.5 9.3l6.6-.8z" fill="${i<st?"#ffc21a":"var(--line)"}"/></svg>`).join("");
  $("rPct").textContent=pct+"%";$("rPctLab").textContent=t("ratio");
  const ring=$("rRing");if(anim){ring.style.strokeDashoffset=402.1;requestAnimationFrame(()=>requestAnimationFrame(()=>ring.style.strokeDashoffset=402.1*(1-pct/100)))}else ring.style.strokeDashoffset=402.1*(1-pct/100);
  $("rMsg").textContent=t("msgs")[st];
  $("rOk").textContent=ok;$("rNo").textContent=no;$("rTo").textContent=to;$("rOkLab").textContent=t("okL");$("rNoLab").textContent=t("noL");$("rToLab").textContent=t("toL");
  const x=xpLine(p);$("rXp").textContent=fmt(t("earned"),{n:round.xp});$("rLv").textContent=`${tierName(tierIx(p.xp))} · ${fmt(t("level"),{n:x.lv})} · ${x.txt}`;$("rBar").style.width=x.pct+"%";
  const ups=[];if(x.lv>round.before.lv)ups.push(fmt(t("lvUp"),{n:x.lv}));const ti=tierIx(p.xp);if(ti>round.before.ti)ups.push(fmt(t("tierUp"),{t:tierName(ti)}));
  $("rUp").hidden=!ups.length;$("rUp").textContent=ups.join(" · ");if(anim&&(pct>=70||ups.length)){setTimeout(()=>{fanfare(true);confetti()},400)}
  const answered=r.filter(x=>!x.timeout);
  $("rAvg").textContent=answered.length?fmt(t("avg"),{s:(answered.reduce((a,x)=>a+x.secs,0)/answered.length).toFixed(1)}):"";
  $("againBtn").textContent=t("again");$("otherBtn").textContent=t("other");$("profBtn").textContent=t("profile");
  const miss=round.qs.map((q,i)=>({q,r:r[i]})).filter(o=>o.r&&!o.r.ok);
  const rv=$("review");rv.textContent="";const h=document.createElement("h3");h.textContent=t("review");rv.appendChild(h);
  if(!miss.length){const d=document.createElement("div");d.className="allright";d.textContent=t("perfect");rv.appendChild(d);return}
  for(const {q,r:x} of miss){
    const card=document.createElement("div");card.className="card rv"+(x.timeout?" t":"");
    if(q.flag){const f=flagMedia(q.flag);f.style.cssText="width:72px;margin:0 0 6px;font-size:44px";card.appendChild(f)}
    const pq=document.createElement("p");pq.textContent=L(q.q);card.appendChild(pq);
    const line=(lab,val,cls)=>{const d=document.createElement("div");const a=document.createElement("span");a.className="lab";a.textContent=lab;const b=document.createElement("span");b.className=cls;b.textContent=val;d.append(a,b);card.appendChild(d)};
    line(t("yours"),x.timeout?t("none"):L(q.opts[q.order[x.pick]]),"y");line(t("correctIs"),L(q.opts[0]),"c");rv.appendChild(card);
  }
}

/* ---- profile ---- */
function paintProfile(){
  const p=me();if(!p)return show("sPlayers");const ti=tierIx(p.xp),x=xpLine(p);
  $("pHead").innerHTML=`${avatar(p.avatar,84)}<span><b></b><small></small><span class="tier" style="background:${TIERS[ti][3]}"></span><div class="bar"><i style="width:${x.pct}%"></i></div><small class="nx"></small></span>`;
  $("pHead").querySelector("b").textContent=p.name;$("pHead").querySelector("small").textContent=`${t("ages")} ${AGES[p.age]} · ${p.xp} XP`;
  $("pHead").querySelector(".tier").textContent=`${tierName(ti)} · ${fmt(t("level"),{n:x.lv})}`;$("pHead").querySelector(".nx").textContent=x.txt;
  $("tLadder").textContent=t("ladder");$("tStats").textContent=t("stats");$("tByCat").textContent=t("byCat");$("tRecent").textContent=t("recent");
  $("pLadder").innerHTML=TIERS.map((tr,i)=>[tr,i]).reverse().map(([tr,i])=>`<div class="rung${i>ti?" lock":""}${i===ti?" here":""}"><span class="gem" style="background:${tr[3]}">${GEM}</span><span><b>${esc(lang==="ur"?tr[2]:tr[1])}</b><br><small>${esc(fmt(t("reach"),{n:tr[0]}))}</small></span>${i===ti?`<span class="you">${avatar(p.avatar,28)}${esc(t("you"))}</span>`:"<span></span>"}</div>`).join("");
  const acc=p.answered?Math.round(p.correct/p.answered*100):0;
  $("pStats").innerHTML=[[p.rounds,"sRounds"],[p.answered,"sAnswered"],[p.correct,"sCorrect"],[acc+"%","sAcc"],[p.bestRound+"%","sBest"],[p.bestStreak,"sStreak"]].map(([v,k])=>`<div class="card ps"><b>${esc(v)}</b><span>${esc(t(k))}</span></div>`).join("");
  const cs=CATS.filter(c=>c.id!=="mix"&&p.cats[c.id]&&p.cats[c.id].a);
  $("pCats").innerHTML=cs.length?cs.map(c=>{const s=p.cats[c.id],v=Math.round(s.c/s.a*100);return `<div class="cb"><span>${esc(c[lang])}</span><div class="bar"><i style="width:${v}%;background:${v>=70?"var(--ok)":v>=50?"var(--sun)":"var(--coral)"}"></i></div><em>${v}%</em></div>`}).join(""):`<div class="none">${esc(t("noRounds"))}</div>`;
  $("pHist").innerHTML=p.history.length?p.history.map(h=>`<div class="hr"><span>${esc(CAT[h.cat]?CAT[h.cat][lang]:h.cat)}<br><small>${esc(new Date(h.t).toLocaleDateString(lang==="ur"?"ur-PK":"en-GB",{day:"numeric",month:"short"}))}</small></span><b>${h.ok}/${h.total}</b><span class="x">+${h.xp} XP</span></div>`).join(""):`<div class="none">${esc(t("noRounds"))}</div>`;
  $("editBtn").textContent=t("edit");$("switchBtn").textContent=t("switchP");
}

/* ---- dialog ---- */
function ask(title,body,yes,no,onYes){$("dlgT").textContent=title;$("dlgB").textContent=body;$("dlgYes").textContent=yes;$("dlgNo").textContent=no;dlgYes=onYes;$("dlg").hidden=false;$("dlgNo").focus()}


/* =================== PIN locks =================== */
const MAXP=4;
let unlocked=null,pinFails=0,pinWaitUntil=0;
let parentHash=store.get("parent",null);
async function sha(txt){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("quizchamp|"+txt));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){let h=5381;for(const ch of "quizchamp|"+txt)h=((h*33)^ch.charCodeAt(0))>>>0;return "h"+h.toString(16)}}
const getParent=()=>parentHash||Object.values(P.profiles).map(x=>x.parentPin).find(Boolean)||null;
let pinRes=null,pinBuf="";
function pinPrompt({title,body,av,forgot,err}){
  return new Promise(res=>{pinRes=res;pinBuf="";
    $("pinT").textContent=title||"";$("pinB").textContent=body||"";$("pinErr").textContent=err||"";
    $("pinAv").innerHTML=av!=null?avatar(av,64):"";$("pinForgot").hidden=!forgot;$("pinForgot").textContent=t("forgot");
    if(err){$("pinDots").classList.remove("bad");void $("pinDots").offsetWidth;$("pinDots").classList.add("bad")}
    paintDots();$("pinDlg").hidden=false;$("pad").querySelector('[data-d="1"]').focus();
  });
}
function paintDots(){[...$("pinDots").children].forEach((d,i)=>d.classList.toggle("on",i<pinBuf.length))}
function pinDone(v){$("pinDlg").hidden=true;const r=pinRes;pinRes=null;r&&r(v)}
function pinKey(d){if(!pinRes)return;if(d==="x")return pinDone(null);if(d==="b"){pinBuf=pinBuf.slice(0,-1);return paintDots()}if(pinBuf.length<4){pinBuf+=d;paintDots();if(pinBuf.length===4){const v=pinBuf;setTimeout(()=>pinDone(v),150)}}}
async function unlock(p){
  let err="";
  for(;;){
    if(Date.now()<pinWaitUntil)err=fmt(t("waitPin"),{s:Math.ceil((pinWaitUntil-Date.now())/1000)});
    const r=await pinPrompt({title:p.name,body:t("enterPin"),av:p.avatar,forgot:!!getParent(),err});
    if(r===null)return false;
    if(r==="FORGOT"){const ph=getParent();if(!ph)continue;const pr=await pinPrompt({title:t("parentSetT"),body:t("parentEnter")});if(pr===null){err="";continue}
      if(await sha("parent:"+pr)===ph){pinFails=0;return true}err=t("wrongParent");continue}
    if(Date.now()<pinWaitUntil)continue;
    if(await sha(p.id+":"+r)===p.pin){pinFails=0;return true}
    pinFails++;err=t("wrongPin");if(pinFails>=3){pinFails=0;pinWaitUntil=Date.now()+30000;err=fmt(t("waitPin"),{s:30})}
  }
}
async function choosePin(err){
  const a=await pinPrompt({title:t("newPin"),body:t("newPinB"),av:draft.avatar,err:err||""});if(a===null||a==="FORGOT")return;
  const b=await pinPrompt({title:t("againPin"),body:"",av:draft.avatar});if(b===null)return;
  if(a!==b)return choosePin(t("mismatch"));
  if(!getParent()){
    let e2="";for(;;){const pa=await pinPrompt({title:t("parentSetT"),body:t("parentSetB"),err:e2});if(pa===null)return;const pb=await pinPrompt({title:t("parentAgain"),body:""});if(pb===null)return;
      if(pa===pb){parentHash=await sha("parent:"+pa);store.set("parent",parentHash);break}e2=t("mismatch")}
  }
  draft.pinNew=a;draft.pinOn=true;paintEdit();
}

/* =================== splash =================== */
let splashDone=false;
function runSplash(){
  const sp=$("splash");$("spTap").hidden=true;$("spBar").hidden=false;$("spReady").textContent=t("ready");$("spReady").classList.add("go");
  if(sound)jingle();
  if(voice)setTimeout(()=>{speak(t("ready"))},350);
  const t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/3000);$("spFill").style.width=k*100+"%";if(k<1)requestAnimationFrame(step);else endSplash()};requestAnimationFrame(step);
}
function endSplash(){if(splashDone)return;splashDone=true;const sp=$("splash");sp.classList.add("out");setTimeout(()=>sp.hidden=true,450)}
function initSplash(skip){
  const sp=$("splash");$("spTitle").textContent=t("app");$("spTap").textContent=t("tapStart");
  if(skip){sp.hidden=true;splashDone=true;return}
  let started=false;const go=()=>{if(started)return;started=true;runSplash()};
  $("spTap").addEventListener("click",()=>{ac();go()});
  sp.addEventListener("click",e=>{if(started&&e.target!==$("spTap"))endSplash()});
  /* play by itself only where the browser allows sound before a tap */
  let auto=false;try{const a=ac();auto=!!a&&a.state==="running"}catch(e){}
  if(auto)go();else{$("spReady").textContent=t("ready");$("spTap").hidden=false}
}

/* =================== events =================== */
$("langBtn").addEventListener("click",()=>{lang=lang==="en"?"ur":"en";store.set("lang",lang);render();if(cur==="sQuiz"&&round&&!locked){stopSpeech();const tok=round.token,i=round.i;speak(L(round.qs[i].q)).then(()=>{if(round&&round.token===tok&&round.i===i&&!locked&&!round.start)beginTimer()})}});
$("soundBtn").addEventListener("click",()=>{sound=!sound;store.set("sound",sound);render()});
$("voiceBtn").addEventListener("click",()=>{voice=!voice;store.set("voice",voice);if(!voice){stopSpeech();if(cur==="sQuiz"&&round&&!locked&&!round.start)beginTimer()}render()});
$("players").addEventListener("click",async e=>{const b=e.target.closest("[data-pid]");if(!b)return;const p=P.profiles[b.dataset.pid];if(!p)return;if(p.pin&&unlocked!==p.id&&!(await unlock(p)))return;P.current=p.id;unlocked=p.id;saveLocal();show("sHome")});
$("newBtn").addEventListener("click",()=>{if(Object.keys(P.profiles).length<MAXP)openEdit(null,"sPlayers")});
$("pName").addEventListener("input",e=>{draft.name=e.target.value;$("saveBtn").disabled=!draft.name.trim()||draft.age==null});
$("agePick").addEventListener("click",e=>{const b=e.target.closest("[data-age]");if(!b)return;draft.age=+b.dataset.age;paintEdit()});
$("avPick").addEventListener("click",e=>{const b=e.target.closest("[data-av]");if(!b)return;draft.avatar=+b.dataset.av;paintEdit()});
$("saveBtn").addEventListener("click",async()=>{const name=draft.name.trim().slice(0,16);if(!name||draft.age==null)return;
  let p;if(editing){p=P.profiles[editing];Object.assign(p,{name,age:draft.age,avatar:draft.avatar})}else{if(Object.keys(P.profiles).length>=MAXP){show("sPlayers");return}p=newProfile(name,draft.age,draft.avatar);P.profiles[p.id]=p}
  if(!draft.pinOn)p.pin=null;else if(draft.pinNew)p.pin=await sha(p.id+":"+draft.pinNew);
  if(p.pin)p.parentPin=getParent();
  draft.pinNew=null;P.current=p.id;unlocked=p.id;saveProfile(p);show(editing&&editFrom==="sProfile"?"sProfile":"sHome")});
$("pinSet").addEventListener("click",()=>choosePin());
$("pinDel").addEventListener("click",()=>{draft.pinOn=false;draft.pinNew=null;paintEdit()});
$("pad").addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(b)pinKey(b.dataset.d)});
$("pinForgot").addEventListener("click",()=>pinDone("FORGOT"));
document.addEventListener("keydown",e=>{if($("pinDlg").hidden)return;if(/^[0-9]$/.test(e.key))pinKey(e.key);else if(e.key==="Backspace")pinKey("b");else if(e.key==="Escape")pinKey("x")});
$("delBtn").addEventListener("click",()=>{const p=P.profiles[editing];if(!p)return;ask(t("delT"),fmt(t("delB"),{n:p.name}),t("del"),t("cancel"),()=>{delete P.profiles[p.id];deleted.push(p.id);if(col)try{col.doc(p.id).delete().catch(()=>{})}catch(e){}P.current=Object.keys(P.profiles)[0]||null;saveLocal();show("sPlayers")})});
$("meCard").addEventListener("click",()=>show("sProfile"));
$("aiSw").addEventListener("click",()=>{aiOn=!aiOn;store.set("ai",aiOn);paintAi()});
$("cats").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;cat=b.dataset.cat;ac();startRound()});
$("opts").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b&&!b.disabled)answer(+b.dataset.k)});
$("eraserBtn").addEventListener("click",useEraser);
$("timer").addEventListener("click",()=>{if(round&&!round.start&&!locked){stopSpeech();beginTimer()}});
$("sayBtn").addEventListener("click",()=>{if(!round||locked)return;const tok=round.token,i=round.i;stopSpeech();speak(L(round.qs[i].q)).then(()=>{if(round&&round.token===tok&&round.i===i&&!locked&&!round.start)beginTimer()})});
$("backBtn").addEventListener("click",()=>{
  if(cur==="sQuiz")return ask(t("leaveT"),t("leaveB"),t("leave"),t("stay"),()=>{cancelAnimationFrame(timerRAF);stopSpeech();locked=true;round=null;show("sHome")});
  if(cur==="sEdit")return show(editFrom==="sProfile"&&editing?"sProfile":"sPlayers");
  if(cur==="sProfile")return show("sHome");
  if(cur==="sHome"){unlocked=null;return show("sPlayers")}
});
$("dlgNo").addEventListener("click",()=>{$("dlg").hidden=true});
$("dlgYes").addEventListener("click",()=>{$("dlg").hidden=true;const f=dlgYes;dlgYes=null;f&&f()});
$("againBtn").addEventListener("click",startRound);
$("otherBtn").addEventListener("click",()=>show("sHome"));
$("profBtn").addEventListener("click",()=>show("sProfile"));
$("editBtn").addEventListener("click",()=>openEdit(me(),"sProfile"));
$("switchBtn").addEventListener("click",()=>{unlocked=null;show("sPlayers")});
document.addEventListener("keydown",e=>{if(cur==="sQuiz"&&!locked&&/^[1-4]$/.test(e.key)){const k=+e.key-1;const q=round.qs[round.i];if(!q.erased.includes(k))answer(k)}if(e.key==="Escape"&&!$("dlg").hidden)$("dlg").hidden=true});

/* =================== boot =================== */
window.QC={makeRound,CATS,GENS,get P(){return P}};
function start(d){
  lang=d.lang||store.get("lang","en");
  const s=d.screen,p=me();if(p&&!p.pin)unlocked=p.id;if(p&&p.pin&&d.unlocked===p.id)unlocked=p.id;
  const ok=p&&unlocked===p.id;
  show(ok&&(s==="sHome"||s==="sProfile")?s:ok?"sHome":"sPlayers");
  if(!Object.keys(P.profiles).length)openEdit(null,"sPlayers");
  initSplash(!!s);
}
try{const h=window.claude?.hot;h?.snapshot?.(()=>({lang,unlocked,screen:cur==="sProfile"?"sProfile":"sHome"}));h?.ready?h.ready(start):start(h?.data??{})}catch(e){start({})}
use("tts").then(x=>{if(x)tts=x});
use("sample").then(x=>{if(x){sampler=x;if(cur==="sHome")paintAi()}});
cloudInit();
if("serviceWorker" in navigator&&location.protocol==="https:"&&!/claude\.ai$|claudeusercontent|anthropic/.test(location.hostname)){try{navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}}
}
