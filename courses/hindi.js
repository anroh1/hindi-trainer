// Hindi: built by build.py from /Users/Documents/Code/CC/hindi-trainer/content.html. Edit that file, not this one.
const MOD={"lang": true, "talk": false, "title": "Hindi Trainer", "header": "Hindi · skill trainer", "ctitle": "HINDI", "course": "Hindi: 52 skills in 5 strands, taught as 93 lessons of at most 20 questions", "key": "hindi-ma-v1", "exam": null, "pace": "Self-paced · no deadline", "mock": {"n": 20, "min": 25, "name": "Checkpoint test", "desc": "20 questions across all the skills, 25 minutes.", "hide": true}, "ivl": 1, "pqName": "Quiz so far", "phubDesc": "Free practice: letters, sounds, typing, words and digits. Endless drills plus 20-question tests.", "daysHead": ["Milestone", "What you can do", "Progress"], "id": "hindi", "code": "Hindi", "name": "English → Hindi, all four skills", "what": "Goal", "doc": "progress/hindi", "planTop": "\u003ch2>Hindi\u003c/h2>\n\u003cp>This course is for someone who already \u003cb>speaks some Hindi\u003c/b> but can't hold a conversation alone yet, and can't read or write it. The goal is talking with family. There are \u003cb>52 skills in five strands\u003c/b>. Core grammar comes first, and Reading, Writing, Listening and Speaking build on it. A skill opens once everything it needs is mastered. Everything is taught between English and Hindi, with a simple romanisation (ka, kha, chha…) wherever a sound needs spelling out.\u003c/p>\n\u003cp>\u003cb>Start with the placement check.\u003c/b> You already know a lot of spoken Hindi, so the placement check finds what you can skip. Answer honestly, and press \"I don't know\" rather than guessing. Reading and writing start from zero, and that's expected.\u003c/p>\n\u003cp>\u003cb>Two kinds of mastery.\u003c/b> A skill counts as mastered in the app when you pass its lesson. Most skills also have a \u003cb>real-world check\u003c/b>, such as reading a family WhatsApp message or a 10-minute phone call with a grandparent in Hindi. Those show on each skill's lesson preview and Skill map panel. The app can't mark them, so do them when you feel ready.\u003c/p>\n\u003cp>\u003cb>Romanisation.\u003c/b> Long vowels have a bar (ā, ī, ū). A dot under ṭ, ḍ, ṇ means the tongue curls back; ṛ is the flapped sound in लड़का \u003ci>laṛkā\u003c/i>. An \u003ci>h\u003c/i> after a consonant (kh, gh, chh, th) is a puff of air or breath, not an English \"th\". A tilde (ā̃, hū̃) is a nasal vowel. The short \u003ci>a\u003c/i> at the end of most words is silent: घर is \u003ci>ghar\u003c/i>.\u003c/p>\n\u003cp>\u003cb>Audio.\u003c/b> Listening, sound and dictation questions play their clip on their own, and have a ▶ Play button (and a Slow button). The clips are synthetic neural voices: clear, but not native. Your real listening input still comes from family, films and YouTube.\u003c/p>\n\u003cp>\u003cb>Typing.\u003c/b> Writing questions from W2 onward ask you to type in Hindi. On the iPhone, add \u003ci>Settings → General → Keyboard → Keyboards → Add New Keyboard → Hindi → Transliteration\u003c/i>: you type \u003ci>ghar\u003c/i> and pick घर. On the Mac, add \u003ci>System Settings → Keyboard → Text Input → Edit → + → Hindi – Transliteration\u003c/i>. Spaces and punctuation don't count when answers are marked.\u003c/p>\n\u003cp>\u003cb>Answer aloud.\u003c/b> Most Core and Speaking questions are multiple choice. Say your answer out loud \u003ci>before\u003c/i> you look at the options. Choosing from a list is recognition; saying it first is production, and production is the skill you need.\u003c/p>", "planBottom": "\u003ch3>What the app teaches, and what it leaves out\u003c/h3>\n\u003cul class=\"note\">\n\u003cli>\u003cb>Everyday spoken Hindi\u003c/b>, the kind families use, not formal or literary Hindi. Words from Urdu and English (ज़रूर, टाइम, फ़ोन) are taught where people really use them.\u003c/li>\n\u003cli>\u003cb>Gender in verbs.\u003c/b> Hindi verbs change with the speaker's gender: a man says मैं जाता हूँ, a woman says मैं जाती हूँ. The app teaches and tests both.\u003c/li>\n\u003cli>\u003cb>आप, तुम, तू.\u003c/b> Elders and anyone you respect get आप. Friends, siblings and younger relatives get तुम. तू is for small children and very close friends, and it's rude to an elder. You'll hear all three at home.\u003c/li>\n\u003cli>\u003cb>Groups of women.\u003c/b> Plural verbs for a group of women or girls take -ीं (वे गईं). The app tests male or mixed groups (-े), and shows the female forms in the explanations.\u003c/li>\n\u003cli>\u003cb>वह / यह / वे\u003c/b> are written that way but said \u003ci>vo\u003c/i>, \u003ci>ye\u003c/i> and \u003ci>ve\u003c/i> (or \u003ci>vo\u003c/i>) in normal speech. The romanisation shows how they're said.\u003c/li>\n\u003c/ul>\n\u003cp class=\"note\">This is a generated trainer, not a hand-checked textbook. If an answer looks wrong to you or to a family member, press \u003cb>Flag\u003c/b> on that question and it will be checked and fixed.\u003c/p>"};
//<core>
// lang.js: shared layer for script-based language courses (Gujarati, Hindi, …). build.py puts it at the top of the core of
// any course whose meta has "lang": true, so the engine, ELEC and AQA courses never load it.
// Nothing here runs at load: the functions read the course's own data when called. A language course defines:
//   L_ALL, L_VOW (letters as [letter, romanisation, how to say]), CONS (consonants for syllables), MATRA (vowel signs, [[sign],…]),
//   CONF ({letter: look-alike}), say(text) → play buttons, rm(s) → romanisation html,
//   LG = {name:'Gujarati', sc:s=>html in the script's font, rom1:syllable→romanisation, rom:word→romanisation, mut:word→[near misspellings],
//         digit0:code point of the digit 0, noAud:Set of letters never played alone,
//         typeLetters, typeWords, meanWords, hearWords, hearTypeWords ([word, English] lists; hearTypeWords defaults to typeWords), dictWords (extra words with audio)}
// Names are prefixed lg/LG so they never clash with the engine or a course.
const lgBig=(s,e=1.8)=>LG.sc(`<span style="font-size:${e}em">${s}</span>`);
const lSay=l=>`${rm(l[1])}: ${l[2]}`;
const sayQ=(lines,q)=>`${say(lines)}<div style="margin-top:6px">${q}</div>`;
const sayL=c=>LG.noAud&&LG.noAud.has(c)?'':say(c);
const LS=s=>s.split(' ').map(x=>{const l=L_ALL.find(y=>y[0]===x);if(!l)throw Error('no letter '+x);return l});
// coverage parts: each item must be answered right `cover` times before the part ends; gi(item,n), n = right answers so far
const ckp=(n,t,items,gi,cover=2)=>({n,t,items,gi,cover,g:()=>gi(pick(items),R(0,cover))});
// multiple choice from a candidate list: 3 distinct wrong options
function lgQ(q,c,cands,steps,o){const w=shuf([...new Set(cands)].filter(x=>x&&x!==c)).slice(0,3);if(!w.length)throw Error('no distractors for '+c);return mcq(q,c,w,steps,o)}
// the 3 nearest wrong letters: its look-alike first, then random ones with a different sound
const lgNear=(l,pool)=>{const near=CONF[l[0]]?pool.filter(x=>x[0]===CONF[l[0]]):[];return [...near,...shuf(pool.filter(x=>x!==l))].filter((x,i,a)=>a.indexOf(x)===i&&x[1]!==l[1]).slice(0,3)};
// what each sound-alike pair differs by (by romanisation, so it holds for every Indic script), to explain a wrong pick by ear
const LG_FEAT=(()=>{const f={},add=(ps,a,b)=>ps.forEach(([x,y])=>{f[x+'|'+y]=[a,b];f[y+'|'+x]=[b,a]});
  add([['ka','kha'],['cha','chha'],['pa','pha'],['ta','tha'],['ṭa','ṭha']],'no puff of air','a puff of air');
  add([['ga','gha'],['ja','jha'],['ba','bha'],['da','dha'],['ḍa','ḍha']],'plain, no breath','breathy');
  add([['ṭa','ta'],['ṭha','tha'],['ḍa','da'],['ḍha','dha'],['ṇa','na'],['ḷa','la']],'tongue curled back','tongue against the teeth');return f})();
// why[x] for every wrong letter x: what the pick sounds like next to what the clip actually was
function lgHeardWhy(l,xs){const L=c=>L_ALL.find(y=>y[0]===c),w={},sc=LG.sc;
  for(const x of xs){if(x===l[0])continue;const o=L(x);if(!o)continue;const ft=LG_FEAT[o[1]+'|'+l[1]];
    // one pattern for every pick: "You picked X xa: how it sounds. But the clip was Y ya: how it sounds."
    const a=ft?ft[0]:o[2],b=ft?ft[1]:l[2],end=t=>/[.!?]$/.test(t)?t:t+'.';
    w[x]=`You picked ${sc(o[0])} ${rm(o[1])}: ${end(a)} But the clip was ${sc(l[0])} ${rm(l[1])}: ${end(b)}`}return w}
// letters: dir true = sound → letter, false = letter → sound
function lgLetterQ(l,dir,pool=L_ALL){const w=lgNear(l,pool),sc=LG.sc;
  return dir?mcq(`Which letter says ${rm(l[1])} (${l[2]})?`,l[0],w.map(x=>x[0]),[`${rm(l[1])} = ${sc(l[0])}: ${l[2]}.${CONF[l[0]]?` Don't mix it up with ${sc(CONF[l[0]])}.`:''} ${sayL(l[0])}`])
   :mcq(`What sound is ${lgBig(l[0])}?`,l[1],w.map(x=>x[1]),[`${sc(l[0])} = ${lSay(l)}. ${sayL(l[0])}`])}
// hear a letter, pick it (letters with no good lone clip are asked by sight instead)
function lgSoundQ(l,pool=L_ALL){if(LG.noAud&&LG.noAud.has(l[0]))return lgLetterQ(l,true,pool);const w=lgNear(l,pool).map(x=>x[0]);
  return mcq(sayQ(l[0],'Which letter did you hear?'),l[0],w,[`The clip was ${LG.sc(l[0])}: ${lSay(l)}.`],{why:lgHeardWhy(l,w)})}
// a coverage item for letter lessons: 1st test by sight, 2nd by sight or by ear
function lgLetterItem(l,n,pool){if(n%2===0)return lgLetterQ(l,false,pool);if(Math.random()<.5||LG.noAud&&LG.noAud.has(l[0]))return lgLetterQ(l,true,pool);return lgSoundQ(l,pool)}
// pick from a pool without repeating the last n picks (drills)
const lgNoRep=(st,k,pool,n=8)=>{st[k]=st[k]||[];let x,t=0;do x=pick(pool);while(st[k].includes(x)&&++t<50);st[k].push(x);if(st[k].length>n)st[k].shift();return x};
// consonant + vowel sign
function lgSylQ(){const c=pick(CONS),m=pick(MATRA.slice(0,9)),x=c[0]+m[0];return lgQ(`What sound is ${lgBig(x,1.6)}?`,LG.rom1(x),MATRA.slice(0,9).filter(y=>y!==m).map(y=>LG.rom1(c[0]+y[0])),[`${LG.sc(c[0])} + ${LG.sc(m[0])} = ${rm(LG.rom1(x))}.`])}
function lgTypeQ(st){const N=LG.name;if(Math.random()<.5){const l=lgNoRep(st,'tl',LG.typeLetters||L_ALL);return txt(`Type the ${N} letter for ${rm(l[1])} (${l[2]})`,l[0],[`${rm(l[1])} = ${LG.sc(l[0])}.`],{loose:true,ph:`type in ${N}`})}
  const w=lgNoRep(st,'tw',LG.typeWords);return txt(`Type the ${N} for <b>${w[1]}</b> (${rm(LG.rom(w[0]))})`,w[0],[`${w[1]} = ${LG.sc(w[0])}.`],{loose:true,ph:`type in ${N}`})}
function lgHearWordQ(st){const H=LG.hearWords,v=lgNoRep(st,'hw',H),w=v[0],alts=[...LG.mut(w),...shuf(H).slice(0,4).map(x=>x[0])].filter((x,i,a)=>x!==w&&a.indexOf(x)===i).slice(0,3);
  return mcq(sayQ(w,'Which word did you hear?'),w,alts,[`${LG.sc(w)} (${rm(LG.rom(w))}): ${v[1]}.`])}
function lgHearMeanQ(st){const H=LG.hearWords,v=lgNoRep(st,'hm',H);return lgQ(sayQ(v[0],'What does it mean?'),v[1],shuf(H.filter(x=>x[1]!==v[1])).slice(0,6).map(x=>x[1]),[`${LG.sc(v[0])} (${rm(LG.rom(v[0]))}) = ${v[1]}.`])}
function lgHearTypeQ(st){const w=lgNoRep(st,'ht',[...(LG.dictWords||[]),...(LG.hearTypeWords||LG.typeWords).map(x=>x[0])]);return txt(sayQ(w,`Type the word you hear, in ${LG.name}.`),w,[`${LG.sc(w)} (${rm(LG.rom(w))}).`],{loose:true,ph:`type in ${LG.name}`})}
function lgMeanQ(st){const M=LG.meanWords,v=lgNoRep(st,'mn',M),o=M.filter(x=>x[0]!==v[0]&&x[1]!==v[1]),sc=LG.sc;
  return Math.random()<.5?lgQ(`What does ${sc(v[0])} mean?`,v[1],shuf(o).slice(0,6).map(x=>x[1]),[`${sc(v[0])} (${rm(LG.rom(v[0]))}) = ${v[1]}.`]):lgQ(`Which word means <b>${v[1]}</b>?`,v[0],shuf(o).slice(0,6).map(x=>x[0]),[`${v[1]} = ${sc(v[0])} (${rm(LG.rom(v[0]))}).`])}
const lgDigit=d=>String.fromCodePoint(LG.digit0+ +d);
function lgDigitQ(){const n=R(1,9999),g=String(n).split('').map(lgDigit).join('');return num(`What number is ${lgBig(g,1.5)}?`,n,[`${g.split('').map((c,i)=>LG.sc(c)+' = '+String(n)[i]).join(', ')}.`])}
// vowels only: vowel letters by sight (both ways) and by ear, and vowel signs on consonants
function lgVowelQ(st){const r=Math.random(),l=lgNoRep(st,'v',L_VOW,5);return r<.35?lgLetterQ(l,Math.random()<.5,L_VOW):r<.7?lgSoundQ(l,L_VOW):lgSylQ()}
// the standard Practice hub for a language course; extra drills (an array) go before the mixed test
function lgDrills(extra=[]){const N=LG.name,V=L_VOW.slice(0,4).map(x=>x[0]).join(' '),C=CONS[0][0],syl=[1,2,3,4].map(i=>C+MATRA[i][0]).join(', ');
  const MIX=[st=>lgLetterQ(lgNoRep(st,'ml',L_ALL),Math.random()<.4),st=>lgSoundQ(lgNoRep(st,'ms',L_ALL)),()=>lgSylQ(),lgTypeQ,lgHearWordQ,lgHearMeanQ,lgHearTypeQ,lgMeanQ,()=>lgDigitQ()];
  return [
 {name:'Letter match',icon:L_VOW[0][0],desc:`Endless: match ${N} letters with their sounds, both ways.`,g:(i,st)=>lgLetterQ(lgNoRep(st,'l',L_ALL),Math.random()<.4)},
 {name:'Character test',icon:'✓',n:20,desc:'20 different letters, one try each. Pick the right sound for each, then see your score and the ones you missed.',g:(i,st)=>{if(!st.order)st.order=shuf(L_ALL).slice(0,20);return lgLetterQ(st.order[i],false)}},
 {name:'Sound match',icon:'▶',desc:'Endless: hear a letter, then pick it. Links the sounds to the shapes.',g:(i,st)=>lgSoundQ(lgNoRep(st,'s',L_ALL))},
 {name:'Vowels',icon:L_VOW[0][0],desc:`Endless, vowels only: vowel letters (${V}…) by sight and by ear, and vowel signs on consonants.`,g:(i,st)=>lgVowelQ(st)},
 {name:'Vowel signs',icon:C+MATRA[0][0],desc:`Endless: read consonant + vowel-sign syllables (${syl}…).`,g:()=>lgSylQ()},
 {name:'Word meanings',icon:'?',desc:`Endless: ${N} word → English meaning, and back.`,g:(i,st)=>lgMeanQ(st)},
 {name:'Type it',icon:'⌨',desc:`Endless: type the ${N} letter for a sound, or the word for an English meaning. Needs a ${N} keyboard.`,g:(i,st)=>lgTypeQ(st)},
 {name:'Hear the word',icon:'👂',desc:'Endless: hear a common word, then pick how it is spelled or what it means.',g:(i,st)=>Math.random()<.5?lgHearWordQ(st):lgHearMeanQ(st)},
 {name:'Hear and type',icon:'✎',desc:`Endless dictation: hear a word and type it in ${N}.`,g:(i,st)=>lgHearTypeQ(st)},
 {name:LG.digitName||`${N} digits`,icon:lgDigit(1),desc:`Endless: read numbers written in ${LG.digitName||N+' digits'} (${lgDigit(0)}–${lgDigit(9)}).`,g:()=>lgDigitQ()},
 ...extra,
 {name:'Mixed test',icon:'✓',n:20,desc:'20 questions mixing everything above (seeing, hearing, meaning and typing), then your score and the misses.',g:(i,st)=>pick(MIX)(st)}]}

// ---------- helpers (prefixed hn/HN to stay clear of engine names) ----------
const hd=s=>`<span class="hd" lang="hi">${s}</span>`;
const rm=s=>`<i class="rom">${s}</i>`;
const hnCap=s=>s[0].toUpperCase()+s.slice(1);
const hnQ=lgQ;
// the shared language layer (engine/lang.js) reads this; getters so the word lists can be defined further down
const LG={name:'Hindi',sc:s=>hd(s),get rom1(){return hnRom1},get rom(){return hnRom},get mut(){return hnMut},digit0:0x966,digitName:'Devanagari digits',
  get typeLetters(){return [...L_C1,...L_C2.slice(0,13),...L_VOW]},get typeWords(){return HN_TYPE},get meanWords(){return HV},get hearWords(){return HV},get dictWords(){return HN_DICT_W}};
// a bank of [question, correct, [wrong…], explanation]
const hnBank=(items,pre='')=>{const gi=it=>mcq(pre+it[0],it[1],[...new Set(it[2])].filter(x=>x!==it[1]),[it[3]]),g=()=>gi(pick(items));g.items=items;g.gi=gi;g.cover=1;return g};
const HN_VO={f:'hi-IN-SwaraNeural',m:'hi-IN-MadhurNeural'};
const hnHash=s=>{let h=5381;for(const c of s)h=(Math.imul(h,33)^c.codePointAt(0))>>>0;return h.toString(36)};
const HN_AUDIO=new Map();
const hnFile=(t,v='f')=>{const f=`audio/hi/${v}${hnHash(v+'|'+t)}.mp3`;if(!HN_AUDIO.has(f))HN_AUDIO.set(f,{text:t,voice:HN_VO[v]});return f};
// lines: a string, or [[voice,text],…] for a dialogue
const say=lines=>{const L=typeof lines==='string'?[['f',lines]]:lines;return `<span class="gsay" data-f="${L.map(([v,t])=>hnFile(t,v)).join(' ')}"><button type="button" class="btn ghost" data-sp="1">▶ Play</button><button type="button" class="btn ghost" data-sp="0.7">Slow</button></span>`};
const hnScript=lines=>(typeof lines==='string'?[['f',lines]]:lines).map(([v,t])=>hd(t)).join('<br>');

// ---------- romanisation (learner style: kh = puff of air, ṭ = tongue curled back, ā = long, ā̃ = nasal; silent final a dropped) ----------
const RC={'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'ṅ','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'ñ','ट':'ṭ','ठ':'ṭh','ड':'ḍ','ढ':'ḍh','ण':'ṇ','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h'};
const NUK={'k':'q','kh':'ḵh','g':'ġ','j':'z','ph':'f','ḍ':'ṛ','ḍh':'ṛh'};
const RVW={'अ':'a','आ':'ā','इ':'i','ई':'ī','उ':'u','ऊ':'ū','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'ô'};
const RMT={'ा':'ā','ि':'i','ी':'ī','ु':'u','ू':'ū','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'ô'};
// written one way, said another in everyday speech
const HN_SAY={'वह':'vo','यह':'ye','वे':'ve','ये':'ye','वो':'vo'};
function hnRom1(w){if(HN_SAY[w])return HN_SAY[w];const t=[];for(const c of w.normalize('NFC').replace(/ज्ञ/g,'ग्य')){const L=t[t.length-1];
  if(RC[c])t.push({c:RC[c],v:'a',s:1});else if(c==='़'){if(L&&NUK[L.c])L.c=NUK[L.c]}else if(c==='्'){if(L){L.v='';L.s=0}}else if(RMT[c]){if(L){L.v=RMT[c];L.s=0}}
  else if(RVW[c])t.push({c:'',v:RVW[c],s:0});else if(c==='ं'){if(L)L.n=1}else if(c==='ँ'){if(L)L.n=2}else if(c==='ः')t.push({c:'h',v:'',s:0});else t.push({c:'',v:c,s:0,raw:1})}
  const isV=x=>x&&x.v&&!x.raw,sy=t.filter(isV).length;
  let li=t.length-1;while(li>=0&&t[li].raw)li--;
  // final a: silent (ghar, dost, dharm), except after a joined pair ending in र / य / व (mitra, sūrya)
  if(li>0&&t[li].s&&!t[li].n&&sy>1){const p=t[li-1];if(p.v||!['r','y','v'].includes(t[li].c))t[li].v=''}
  for(let i=li-1;i>0;i--){const x=t[i],p=t[i-1],n=t[i+1];if(x.s&&!x.n&&x.c&&isV(p)&&n&&n.c&&isV(n))x.v=''}
  return t.map((x,i)=>{let s=x.c+x.v;if(x.n===2)s+='̃';else if(x.n){const n=t[i+1];s+=n&&n.c&&/^[aiu]$/.test(x.v)?(/^[pbm]/.test(n.c)?'m':'n'):'̃'}return s}).join('').normalize('NFC')}
const hnRom=w=>w.split(/([\s,।?!.]+)/).map(x=>/^[\s,।?!.]*$/.test(x)?x:hnRom1(x)).join('');

// ---------- Core data ----------
// persons: k = key. आप, तुम, हम and वे take plural verb forms.
const PL=new Set(['2s','2p','1p','3p']);
const HN_PR=[
 {k:'1s',hi:'मैं',en:'I'},{k:'2i',hi:'तू',en:'you (to a small child, or a very close friend)'},{k:'2s',hi:'तुम',en:'you (to a friend, sibling or younger relative)'},
 {k:'2p',hi:'आप',en:'you (respectful: to elders and strangers)'},{k:'3s',hi:'वह',en:'he / she / that'},{k:'1p',hi:'हम',en:'we'},{k:'3p',hi:'वे',en:'they'}];
const HN_AUX={'1s':'हूँ','2i':'है','2s':'हो','2p':'हैं','3s':'है','1p':'हैं','3p':'हैं'};
// English subject, verb "to be", and a cue for what English doesn't show (register, the speaker's or listener's gender)
const enS=(p,f)=>({'1s':'I','2i':'you','2s':'you','2p':'you','3s':f?'she':'he','1p':'we','3p':'they'})[p.k];
const enBe=p=>p.k==='1s'?'am':p.k==='3s'?'is':'are';
const enCue=(p,f)=>({'1s':` (said by a ${f?'woman':'man'})`,'2i':` (to a little ${f?'girl':'boy'})`,'2s':` (to a ${f?'female':'male'} friend)`,'2p':` (polite, to a ${f?'woman':'man'})`,'1p':f?' (a group of women)':' (men, or a mixed group)','3p':f?' (a group of women)':' (men, or a mixed group)'})[p.k]||'';
const HN_V=[
 {g:'कर',inf:'करना',o:'काम',e:['work','works','working']},
 {g:'बोल',inf:'बोलना',o:'हिंदी',e:['speak Hindi','speaks Hindi','speaking Hindi']},
 {g:'लिख',inf:'लिखना',o:'चिट्ठी',e:['write a letter','writes a letter','writing a letter']},
 {g:'खेल',inf:'खेलना',o:'क्रिकेट',e:['play cricket','plays cricket','playing cricket']},
 {g:'पढ़',inf:'पढ़ना',o:'अख़बार',e:['read the newspaper','reads the newspaper','reading the newspaper']},
 {g:'सुन',inf:'सुनना',o:'गाने',e:['listen to songs','listens to songs','listening to songs']},
 {g:'सीख',inf:'सीखना',o:'हिंदी',e:['learn Hindi','learns Hindi','learning Hindi']},
 {g:'ख़रीद',inf:'ख़रीदना',o:'सब्ज़ी',e:['buy vegetables','buys vegetables','buying vegetables']},
 {g:'देख',inf:'देखना',o:'टीवी',e:['watch TV','watches TV','watching TV']},
 {g:'बना',inf:'बनाना',o:'खाना',e:['cook','cooks','cooking'],vow:1},
 {g:'जा',inf:'जाना',o:'घर',e:['go home','goes home','going home'],vow:1},
 {g:'खा',inf:'खाना',o:'रोटी',e:['eat roti','eats roti','eating roti'],vow:1},
 {g:'पी',inf:'पीना',o:'चाय',e:['drink tea','drinks tea','drinking tea'],vow:1,nofut:1}];
// present: -ता (man) / -ती (woman) / -ते (plural or polite, male or mixed) + हूँ / है / हो / हैं
const hiPresV=(v,k,f)=>v.g+(f?'ती':PL.has(k)?'ते':'ता');
const hiPres=(v,k,f)=>hiPresV(v,k,f)+' '+HN_AUX[k];
const hiProg=(v,k,f)=>v.g+' '+(f?'रही':PL.has(k)?'रहे':'रहा')+' '+HN_AUX[k];
// "don't": नहीं + the -ता form, and the हूँ/है drops; plural women nasalise: नहीं बोलतीं
const hiNeg=(v,k,f)=>'नहीं '+v.g+(f?(PL.has(k)?'तीं':'ती'):PL.has(k)?'ते':'ता');
const FUT={'1s':['ऊँगा','ऊँगी'],'2i':['एगा','एगी'],'3s':['एगा','एगी'],'2s':['ओगे','ओगी'],'2p':['एँगे','एँगी'],'1p':['एँगे','एँगी'],'3p':['एँगे','एँगी']};
const hiFut=(v,k,f)=>v.g+FUT[k][f?1:0];
const enPres=(v,p,f)=>`${hnCap(enS(p,f))} ${p.k==='3s'?v.e[1]:v.e[0]}.`;
const enProg=(v,p,f)=>`${hnCap(enS(p,f))} ${enBe(p)} ${v.e[2]} right now.`;
const enNeg=(v,p,f)=>`${hnCap(enS(p,f))} ${p.k==='3s'?"doesn't":"don't"} ${v.e[0]}.`;
const enFut=(v,p,f)=>`${hnCap(enS(p,f))} will ${v.e[0]}.`;
let HN_FORCE=null;// set by byPerson so a generator's single pickPr() returns a chosen person
const pickPr=(ex=[])=>HN_FORCE&&!ex.includes(HN_FORCE)?HN_PR.find(p=>p.k===HN_FORCE):pick(HN_PR.filter(p=>!ex.includes(p.k)));
// coverage over persons: every person comes up `cover` times
const byPerson=(kp,ex=[],cover=2)=>{const g0=kp.g;return {...kp,items:HN_PR.filter(p=>!ex.includes(p.k)),cover,gi:p=>{HN_FORCE=p.k;try{return g0()}finally{HN_FORCE=null}}}};

// nouns with gender (m/f) and English gloss: the regular ones show it in the ending
const HN_REG=[['लड़का','m','boy'],['कमरा','m','room'],['बेटा','m','son'],['कुत्ता','m','dog'],['दरवाज़ा','m','door'],['पंखा','m','fan'],['केला','m','banana'],['रास्ता','m','way, road'],['घोड़ा','m','horse'],['कपड़ा','m','cloth'],
 ['लड़की','f','girl'],['रोटी','f','roti'],['कुर्सी','f','chair'],['बिल्ली','f','cat'],['खिड़की','f','window'],['बेटी','f','daughter'],['गाड़ी','f','car'],['सब्ज़ी','f','vegetable'],['चाबी','f','key'],['नदी','f','river']];
// nouns whose gender has to be learnt
const HN_TRAP=[['घर','m','house','ends in a consonant: masculine'],['पानी','m','water','ends in -ī, but it is masculine'],['दही','m','yoghurt','ends in -ī, but masculine'],['आदमी','m','man','ends in -ī, but masculine'],['घी','m','ghee','ends in -ī, but masculine'],['दिन','m','day','masculine'],['देश','m','country','masculine'],
 ['हाथ','m','hand','masculine'],['दूध','m','milk','masculine'],['समय','m','time','masculine'],['हाथी','m','elephant','ends in -ī, but masculine'],['मकान','m','house, building','masculine'],['बाज़ार','m','market','masculine'],['सामान','m','luggage, things','masculine'],
 ['बात','f','talk, matter','feminine'],['रात','f','night','feminine'],['किताब','f','book','no -ī ending, but feminine'],['चाय','f','tea','feminine'],['दाल','f','dal','feminine'],['सड़क','f','road','feminine'],['आँख','f','eye','no -ī ending, but feminine'],
 ['भाषा','f','language','ends in -ā, but feminine'],['हवा','f','air, wind','ends in -ā, but feminine'],['दवा','f','medicine','ends in -ā, but feminine'],['मेज़','f','table','feminine'],['दुकान','f','shop','no -ī ending, but feminine'],['बस','f','bus','feminine: बस आई'],['आवाज़','f','voice, sound','feminine']];
const GNAME={m:'masculine',f:'feminine'};
const GEND={m:'ा',f:'ी',mp:'े'};
const agr=(stem,g)=>stem+GEND[g];

// ---------- Reading data: [letter, romanisation, how to say it] ----------
const L_C1=[['क','ka','k as in "skin", no puff of air'],['ख','kha','k with a puff of air, as in "kite"'],['ग','ga','g as in "go"'],['घ','gha','g with a breathy h'],['च','cha','ch as in "chair", no puff'],['छ','chha','ch with a puff of air'],['ज','ja','j as in "jam"'],['झ','jha','j with a breathy h'],
 ['ट','ṭa','hard t, tongue curled back'],['ठ','ṭha','hard t with a puff of air'],['ड','ḍa','hard d, tongue curled back'],['ढ','ḍha','hard d, breathy'],['ण','ṇa','n with the tongue curled back'],
 ['त','ta','soft t, tongue against the teeth'],['थ','tha','soft t with a puff of air (not the English "th")'],['द','da','soft d, tongue against the teeth'],['ध','dha','soft d, breathy'],['न','na','n as in "no"']];
const L_C2=[['प','pa','p as in "spin", no puff'],['फ','pha','p with a puff of air'],['ब','ba','b as in "bat"'],['भ','bha','b with a breathy h'],['म','ma','m as in "map"'],['य','ya','y as in "yes"'],['र','ra','a light, tapped r'],['ल','la','l as in "let"'],['व','va','between v and w'],
 ['श','sha','sh as in "ship"'],['ष','ṣha','also sh: said just like श'],['स','sa','s as in "sun"'],['ह','ha','h as in "hat"'],['ड़','ṛa','a flap: curl the tongue back and flick it forward (लड़का)'],['ढ़','ṛha','the same flap with a breath (पढ़ना)'],
 ['क्ष','ksha','k + sh, one letter'],['त्र','tra','t + r, one letter'],['ज्ञ','gya','said "gya" in Hindi (ज्ञान gyān)']];
// the dot underneath: sounds from Urdu, Persian and English
const L_NUK=[['ज़','za','z as in "zoo"'],['फ़','fa','f as in "fan"'],['क़','qa','a k from deep in the throat (often said as k)'],['ख़','ḵha','a rough "kh" in the throat, as in "Khan" (often said as ख)'],['ग़','ġa','a soft gargled g (often said as g)']];
const L_VOW=[['अ','a','short, like the u in "cup"'],['आ','ā','long, like the a in "father"'],['इ','i','short, like the i in "sit"'],['ई','ī','long, like the ee in "see"'],['उ','u','short, like the u in "put"'],['ऊ','ū','long, like the oo in "food"'],['ऋ','ri','"ri" (ऋषि rishi)'],['ए','e','like the e in "café"'],['ऐ','ai','like the e in "bed", but longer'],['ओ','o','like the o in "go"'],['औ','au','like the aw in "saw"'],['ऑ','ô','the o in "doctor", for English words']];
const L_ALL=[...L_C1,...L_C2,...L_NUK,...L_VOW];
const MATRA=[['ा'],['ि'],['ी'],['ु'],['ू'],['े'],['ै'],['ो'],['ौ'],['ं']];
const CONS=[...L_C1,...L_C2.slice(0,13)];
// letters easy to confuse (by shape or by sound), used for wrong options
const CONF={'घ':'ध','ध':'घ','भ':'म','म':'भ','प':'ष','ष':'प','ट':'ठ','ठ':'ट','ड':'ड़','ड़':'ड','ढ':'ढ़','ढ़':'ढ','क':'फ','फ':'क','ण':'न','न':'ण','श':'स','स':'श','ब':'व','व':'ब','ख':'र','द':'ड','य':'थ','थ':'य','ग':'घ','ज':'ज़','ज़':'ज','झ':'ज','च':'छ','छ':'च','त':'थ','फ़':'फ','क़':'क','ख़':'ख','ग़':'ग','उ':'ड'};
const MSWAP={'ि':'ी','ी':'ि','ु':'ू','ू':'ु','े':'ै','ै':'े','ो':'ौ','ौ':'ो','ा':'','ँ':'ं','ं':'ँ'};
// one-character swaps, for near-miss spellings (never touches a dotted letter)
const MUT={'घ':'ध','ध':'घ','भ':'म','म':'भ','प':'ष','ट':'ठ','ठ':'ट','ढ':'ड','क':'फ','ण':'न','न':'ण','श':'स','स':'श','ब':'व','व':'ब','द':'ड','य':'थ','थ':'य','ग':'घ','च':'छ','छ':'च','त':'थ','ल':'र','र':'ल'};
function hnMut(w){const out=new Set(),ch=[...w];for(let t=0;t<40&&out.size<6;t++){const i=R(0,ch.length-1),c=ch[i];if(ch[i+1]==='़')continue;let r=null;
  if(MUT[c]&&Math.random()<.6)r=MUT[c];else if(c in MSWAP)r=MSWAP[c];else continue;const x=[...ch];x[i]=r;const s=x.join('');if(s!==w)out.add(s)}return [...out]}
const HN_ANUS=['हिंदी','अंदर','ठंडा','रंग','पंखा','मंदिर','गंदा','बंद','लंबा','हैं','में','नहीं','संतरा','पसंद'];
const HN_CHANDRA=['माँ','हाँ','हूँ','आँख','चाँद','पाँच','गाँव','साँप','दाँत','कहाँ','यहाँ','वहाँ'];
const HN_CONJ1=['क्या','प्यार','स्कूल','प्रेम','मित्र','पत्र','विद्या','इच्छा','स्त्री','धर्म'];
const HN_CONJ2=['कर्म','सूर्य','प्रश्न','स्टेशन','अच्छा','बच्चा','ज्ञान','क्षमा','परीक्षा','उत्तर'];
const HN_SILENT=['घर','दिन','काम','नाम','दूध','बात','रात','सड़क','किताब','बाज़ार','सवाल','जवाब'];
const HN_MEDIAL=['लड़का','करना','अपना','समझना','कपड़े','दरवाज़ा','खिड़की','आपका','उसका','बोलता','मेहमान','कमरा'];
const HN_NUKW=['ज़रूर','ज़्यादा','फ़ोन','फ़िल्म','अख़बार','ख़ुश','बाज़ार','सब्ज़ी','दरवाज़ा','हफ़्ता','मेज़','ग़लत'];
const HN_WORDS=['लड़का','लड़की','कमरा','दरवाज़ा','खिड़की','बाज़ार','समझना','सवाल','जवाब','मुसाफ़िर','नमस्ते','शुक्रिया','अख़बार','मकान','मेहमान','पतंग','रसोई','मसाला','कपड़े','सड़क'];
// common words that are worth a card: Hindi, English (all have audio)
const HV=[['क्या','what'],['क्यों','why'],['कहाँ','where'],['कब','when'],['कौन','who'],['कितना','how much'],['कैसे','how'],['अभी','right now'],['बाद में','later'],['कल','yesterday / tomorrow'],['आज','today'],['हमेशा','always'],['कभी-कभी','sometimes'],['यहाँ','here'],['वहाँ','there'],
 ['बहुत','very, a lot'],['थोड़ा','a little'],['सब','everything, everyone'],['कुछ','something, some'],['हाँ','yes'],['नहीं','no, not'],['ठीक है','okay'],['शुक्रिया','thank you'],['और','and'],['लेकिन','but'],['भी','also, too'],['इसलिए','so, that\'s why'],['क्योंकि','because'],['अगर','if'],
 ['माँ','mother'],['पापा','dad'],['भाई','brother'],['बहन','sister'],['बेटा','son'],['बेटी','daughter'],['दोस्त','friend'],['बच्चा','child'],['पति','husband'],['पत्नी','wife'],
 ['दादा',"grandfather (father's father)"],['दादी',"grandmother (father's mother)"],['नाना',"grandfather (mother's father)"],['नानी',"grandmother (mother's mother)"],['चाचा',"uncle (father's younger brother)"],['चाची',"aunt (chacha's wife)"],['ताऊ',"uncle (father's elder brother)"],['बुआ',"aunt (father's sister)"],['मामा',"uncle (mother's brother)"],['मौसी',"aunt (mother's sister)"],['भैया','big brother (what you call him)'],['दीदी','big sister (what you call her)'],['भाभी',"sister-in-law (brother's wife)"],
 ['कमरा','room'],['रसोई','kitchen'],['खिड़की','window'],['खाना','food; to eat'],['चावल','rice'],['रोटी','roti, flatbread'],['सब्ज़ी','vegetable dish'],['चीनी','sugar'],['नमक','salt'],['मिठाई','sweets'],
 ['पीना','to drink'],['जाना','to go'],['आना','to come'],['सोना','to sleep'],['देना','to give'],['लेना','to take'],['बोलना','to speak'],['समझना','to understand'],['बैठना','to sit'],
 ['पसंद','liked (मुझे पसंद है: I like it)'],['चाहिए','needed (मुझे चाहिए: I need)'],['पता','known (मुझे पता है: I know)'],['याद','remembered (मुझे याद है: I remember)'],
 ['अच्छा','good; okay'],['बुरा','bad'],['बड़ा','big'],['छोटा','small'],['गरम','hot'],['ठंडा','cold'],['मीठा','sweet'],['मुश्किल','difficult'],['आसान','easy'],['महँगा','expensive'],['सस्ता','cheap'],['जल्दी','quickly, early'],['देर','delay (देर हो गई: it got late)'],
 ['पेड़','tree'],['धूप','sunshine'],['बारिश','rain'],['बुख़ार','fever'],['दर्द','pain'],
 ['नाम','name'],['पानी','water'],['घर','house, home'],['दूध','milk'],['काम','work'],['रात','night'],['दिन','day'],['हाथ','hand'],['आँख','eye'],['सिर','head'],['पेट','stomach'],
 ['दुकान','shop'],['शहर','city'],['गाँव','village'],['सड़क','road'],['पैसे','money'],['समय','time'],['बात','talk, matter'],['चाय','tea'],['दाल','dal'],['कुत्ता','dog'],['दवा','medicine'],['भूख','hunger'],['नया','new']];
const HN_VPOOL=()=>HV;
const VW=s=>s.split('|').map(x=>{const v=HV.find(y=>y[0]===x);if(!v)throw Error('no word '+x);return v});

// ---------- audio banks ----------
const HN_MP=[['दाल','dal','डाल','a branch'],['काम','work','कम','less'],['पल','a moment','फल','fruit'],['बात','talk','भात','cooked rice'],['सास','mother-in-law','साँस','breath'],['पता','known; address','पत्ता','a leaf'],['गड़ा','buried','घड़ा','a clay pot'],['टाल','put off','ताल','a pond'],['दिन','day','दीन','humble'],['सुना','heard','सूना','empty, deserted'],['करता','does (man)','करती','does (woman)'],['है','is','हैं','are'],['गया','went (man)','गई','went (woman)']];
const HN_L2=[['मेरा नाम अनिल है।','My name is Anil.',['His name is Anil.','Is your name Anil?','Anil is my brother.']],
 ['मैं लंदन में रहता हूँ।','I live in London.',['I lived in London.','I am going to London.','I work in London.']],
 ['आज सोमवार है।','Today is Monday.',['Tomorrow is Monday.','Yesterday was Monday.','Today is Sunday.']],
 ['मुझे भूख लगी है।',"I'm hungry.",["I'm thirsty.","I'm tired.","I've already eaten."]],
 ['थोड़ा पानी दीजिए।','Please give me some water.',['Do you want some water?','The water is cold.','Where is the water?']],
 ['हम दो भाई हैं।','We are two brothers.',['I have two sisters.','We are brothers and sisters.','My two brothers are here.']],
 ['आप चाय पिएँगे?','Will you have some tea?',['Did you drink the tea?','Do you like tea?','Please make some tea.']],
 ['बस कब आएगी?','When will the bus come?',['Where is the bus stop?','The bus has come.','Why is the bus late?']],
 ['मेरे पास समय नहीं है।',"I don't have time.",['I have plenty of time.','What time is it?',"I'm on time."]],
 ['धीरे बोलिए, मुझे समझ नहीं आया।',"Please speak slowly, I didn't understand.",["Speak louder, I can't hear.",'Please speak Hindi.',"Don't talk, listen."]],
 ['दादी बगीचे में बैठी हैं।','Grandma is sitting in the garden.',['Grandma is cooking in the kitchen.','Grandma went to the garden.','Grandpa is in the garden.']],
 ['कल मेरा जन्मदिन है।','Tomorrow is my birthday.',['Yesterday was my birthday.','Today is my birthday.','When is your birthday?']],
 ['यह कितने का है?','How much is this?',['What is this?','Whose is this?','How many are there?']],
 ['मैं बहुत थक गया हूँ।',"I'm very tired.",["I'm bored.","I'm late.","I'm ready."]]];
const HN_L3=[
 [[['f','कहाँ जा रहे हो?'],['m','बाज़ार। सब्ज़ी लेने जा रहा हूँ।'],['f','मेरे लिए टमाटर ले आना।']],'What does she ask him to bring back?','Tomatoes',['Onions','Milk','Nothing, she is going with him']],
 [[['m','हैलो, आप कैसी हैं?'],['f','ठीक हूँ। आप कैसे हैं?'],['m','बस ठीक हूँ। थोड़ा बुख़ार है।']],'How is the man?','Okay, but he has a slight fever',['Very well','Tired from work','Very ill in hospital']],
 [[['f','ट्रेन कितने बजे है?'],['m','साढ़े नौ बजे। हम नौ बजे निकलेंगे।']],'When is the train?','At half past nine',['At nine','At half past ten','At half past eight']],
 [[['m','चलो, आज बाहर खाना खाते हैं।'],['f','नहीं, आज नहीं। घर पर खिचड़ी बनाई है।']],'Why does she say no?','She has already made khichdi at home',["She isn't hungry",'The restaurant is closed','She is going out with friends']],
 [[['f','तुम्हारा इम्तिहान कब है?'],['m','अगले हफ़्ते। अभी बहुत पढ़ाई बाक़ी है।']],'What does he say?','The exam is next week and he still has a lot to study',['The exam was last week','He has finished studying',"He doesn't have an exam"]],
 [[['m','यह कुर्ता कितने का है?'],['f','बारह सौ रुपये।'],['m','बहुत महँगा है। थोड़ा कम कीजिए ना।']],'What does he want?','A lower price',['A different colour','A bigger size','To return it']],
 [[['f','आपने हिंदी कहाँ से सीखी?'],['m','घर पर। मेरे मम्मी-पापा घर में सिर्फ़ हिंदी बोलते हैं।']],'Where did he learn Hindi?','At home: his parents speak only Hindi at home',['At school','Online','On a trip to India']],
 [[['m','मुझे रास्ता नहीं पता। स्टेशन किस तरफ़ है?'],['f','सीधे जाइए, फिर बाएँ मुड़िए।']],'What are the directions?','Straight on, then turn left',['Turn right, then straight on','Go back the way you came','It is straight ahead on the right']]];
const HN_L4=[
 ['मौसम विभाग के अनुसार अगले तीन दिनों में दिल्ली में भारी बारिश हो सकती है। लोगों को घर से बाहर न निकलने की सलाह दी गई है।','What are people advised?','Not to go outside',['To leave the city','To store water','Nothing, the warning is for farmers']],
 ['नगर निगम ने शहर में पाँच नए पार्क बनाने की घोषणा की है। यह काम अगले साल तक पूरा होगा।','What was announced?','Five new parks in the city, finished by next year',['Five new schools in the city','A new metro line','Parks closed for repairs']],
 ['आज दसवीं कक्षा के परिणाम घोषित हुए। इस साल चौरासी प्रतिशत छात्र पास हुए।','What share of students passed?','84%',['48%','94%','74%']],
 ['भारतीय क्रिकेट टीम ने आख़िरी मैच में ऑस्ट्रेलिया को सात विकेट से हराया और सीरीज़ दो-एक से जीत ली।','What was the result?','India beat Australia by 7 wickets and won the series 2–1',['Australia won by 7 wickets','India lost the series 1–2','The match was a draw']],
 ['सर्दी की शुरुआत के साथ शहर में ठंड बढ़ गई है। कल रात तापमान दस डिग्री तक पहुँच गया।','How low did the temperature go last night?','10 degrees',['2 degrees','20 degrees','Below zero']],
 ['पेट्रोल और डीज़ल के दाम आज से दो रुपये कम हो गए हैं, जिससे लोगों को राहत मिलेगी।','What changed today?','Petrol and diesel became 2 rupees cheaper',['Petrol and diesel went up by 2 rupees','They became 20 rupees cheaper','Only petrol went up']],
 ['रेलवे ने त्योहारों के मौसम में बीस नई ट्रेनें चलाने का फ़ैसला किया है।','What did the railways decide?','To run 20 new trains for the festival season',['To raise fares for the festivals','To cancel 20 trains','To build 20 new stations']],
 ['गंगा नदी में प्रदूषण कम करने के लिए सरकार ने एक नई योजना शुरू की है।','What is the news?','A new government plan to reduce pollution in the Ganga',['The Ganga has flooded','A new bridge over the Ganga','Fishing is banned in the Ganga']]];
const HN_L5=[
 [[['f','अरे, पूरा दिन कहाँ था तू?'],['m','दोस्तों के साथ घूमने गया था, मम्मी।'],['f','फ़ोन तो उठा लेता!']],'Why is his mother annoyed?',"He was out all day with friends and didn't pick up the phone",['He came home late from work','He forgot the shopping','He failed an exam']],
 [[['m','दादी, खाना तैयार है?'],['f','बस पाँच मिनट, रोटियाँ बाक़ी हैं। तब तक थालियाँ लगा दे।']],'What does Dadi ask him to do?','Put out the plates while she finishes the rotis',['Make the rotis','Buy bread','Wait an hour']],
 [[['f','क्या कहते हो, इस बार दिवाली पर गाँव चलें?'],['m','हाँ हाँ, माँ-बाबूजी से मिले बहुत टाइम हो गया।']],'What do they decide?',"To go to the village for Diwali, because it's been a long time since they saw his parents",['To stay at home this Diwali','To go abroad','To invite his parents to the city']],
 [[['m','यार, ये गाड़ी स्टार्ट ही नहीं हो रही।'],['f','पेट्रोल तो है ना?'],['m','अरे हाँ! वो तो भूल ही गया।']],"What's wrong with the car?","It won't start: he forgot to fill up with petrol",['A flat tyre','A dead battery','He lost the keys']],
 [[['f','चाय बना दूँ?'],['m','हाँ, पर चीनी कम डालना।']],'What does he want?','Tea with less sugar',['No tea','Coffee','Tea with extra sugar']],
 [[['m','मौसी, अब आपकी तबीयत कैसी है?'],['f','ठीक है बेटा, बस घुटनों में दर्द रहता है।']],'How is his aunt?','Fine, only her knees hurt',['Very ill','Completely fine','Her back hurts']],
 [[['f','बच्चो, अब टीवी बंद करो और सो जाओ। सुबह स्कूल है।'],['m','पाँच मिनट, मम्मी!']],'What does the mother want?','TV off and bed, because there is school in the morning',['Homework done first','Everyone at the table to eat','Them to get ready for school now']],
 [[['m','तुम कब आ रही हो? सब तुम्हारा इंतज़ार कर रहे हैं।'],['f','ट्रैफ़िक में फँस गई हूँ, आधा घंटा लगेगा।']],'Why is she late?',"She's stuck in traffic and will be half an hour",['She missed the train','She forgot about it','She will be two hours']]];
const HN_DICT_W=['घर','पानी','लड़की','स्कूल','कुर्सी','बारिश','रसोई','दुकान','हिंदी','महीना','खिड़की','बहन'];
const HN_DICT_S=['आप कैसे हैं','मुझे नहीं पता','कल मिलते हैं','वह घर पर है','आप कब आ रहे हैं','आज बारिश हुई','मेरी बहन टीचर है','हम हिंदी सीख रहे हैं','चाय ठंडी हो गई','बस देर से आई'];
const HN_S1=[['मैं घर जा रहा हूँ',['मैं घर जाऊँगा','मैं घर गया','तुम घर जा रहे हो']],['आप कहाँ रहते हैं',['आप कहाँ थे','आप कब आएँगे','वे कहाँ रहते हैं']],['मुझे चाय पसंद है',['मुझे चाय पसंद नहीं है','उसे चाय पसंद है','मुझे चाय चाहिए']],['हम कल मिलेंगे',['हम कल मिले','हम आज मिलेंगे','तुम कल मिलोगे']],['मैंने रोटी खाई',['मैंने रोटी बनाई','उसने रोटी खाई','मैंने चावल खाए']],['बस देर से आई',['बस जल्दी आई','बस देर से आएगी','ट्रेन देर से आई']],['दाल गरम है',['दाल ठंडी है','चाय गरम है','दाल गरम नहीं है']],['खिड़की खोलो',['दरवाज़ा खोलो','खिड़की बंद करो','खिड़की खोलिए']]];
function hnAllAudio(){HN_MP.forEach(p=>{hnFile(p[0]);hnFile(p[2])});HN_L2.forEach(x=>hnFile(x[0]));HN_L3.forEach(x=>x[0].forEach(([v,t])=>hnFile(t,v)));HN_L4.forEach(x=>hnFile(x[0],'m'));HN_L5.forEach(x=>x[0].forEach(([v,t])=>hnFile(t,v)));
  HN_DICT_W.forEach((t,i)=>hnFile(t,i%2?'m':'f'));HN_DICT_S.forEach((t,i)=>hnFile(t,i%2?'m':'f'));HN_S1.forEach(x=>hnFile(x[0],'m'));L_ALL.forEach(l=>hnFile(l[0]));HV.forEach(v=>hnFile(v[0]));HN_DICT_W.forEach(t=>hnFile(t));HN_FAM.forEach(x=>hnFile(x[0]));return [...HN_AUDIO].map(([file,o])=>({file,...o}))}

// ---------- generators used by several topics ----------
function genC1(){const p=pickPr(),f=Math.random()<.5,c=pick([['घर पर','at home'],['ख़ुश','happy'],['तैयार','ready'],['यहाँ','here'],['वहाँ','there'],['बीमार','ill'],['ठीक','fine']]),neg=Math.random()<.45;
  const right=`${p.hi} ${c[0]} ${neg?'नहीं ':''}${HN_AUX[p.k]}`,E=`${hnCap(enS(p,f))} ${enBe(p)}${neg?' not':''} ${c[1]}.${p.k==='1s'||p.k==='3s'?'':enCue(p,f)}`;
  const other=[...new Set(HN_PR.map(x=>HN_AUX[x.k]))].filter(a=>a!==HN_AUX[p.k]);
  const w=neg?[`${p.hi} नहीं ${c[0]} ${HN_AUX[p.k]}`,`${p.hi} ${c[0]} ${HN_AUX[p.k]} नहीं`,`${p.hi} ${c[0]} नहीं ${pick(other)}`]:other.map(a=>`${p.hi} ${c[0]} ${a}`);
  return {q:`Say it in Hindi: <b>${E}</b>`,c:right,w,steps:[`${hd(p.hi)} takes ${hd(HN_AUX[p.k])}.${neg?` "Not" is ${hd('नहीं')}, just before the verb.`:''}`,`${hd(right)} (${rm(hnRom(right))}).`]}}
function genC4(){const v=pick(HN_V),p=pickPr(),f=Math.random()<.5,right=`${p.hi} ${v.o} ${hiPres(v,p.k,f)}`;
  const w=[...new Set([...HN_PR.map(x=>hiPres(v,x.k,f)),hiPres(v,p.k,!f),v.g+(PL.has(p.k)?'ता':'ते')+' '+HN_AUX[p.k]])].filter(x=>x!==hiPres(v,p.k,f)).map(x=>`${p.hi} ${v.o} ${x}`);
  return {q:`Say it in Hindi: <b>${enPres(v,p,f)}</b>${enCue(p,f)}`,c:right,w,steps:[`${f?'A woman or girl: -ती':PL.has(p.k)?'Plural or polite, male: -ते':'A man or boy: -ता'}. ${hd(p.hi)} takes ${hd(HN_AUX[p.k])}.`,`${hd(right)}.`]}}
const HN_OBJ=[['रोटी','ate the roti','f','खा'],['खाना','ate the food','m','खा'],['आम','ate a mango','m','खा'],['सेब','ate an apple','m','खा'],['मिठाई','ate the sweet','f','खा'],['चाय','drank the tea','f','पी'],['दूध','drank the milk','m','पी'],['पानी','drank the water','m','पी'],['किताब','read the book','f','पढ़'],['अख़बार','read the newspaper','m','पढ़'],['चिट्ठी','wrote a letter','f','लिख'],['फ़िल्म','watched a film','f','देख'],['काम','did the work','m','कर'],['गाना','heard a song','m','सुन'],['घर','saw the house','m','देख']];
const HN_TPP={'खा':['खाया','खाई','खाए'],'पी':['पिया','पी','पिए'],'पढ़':['पढ़ा','पढ़ी','पढ़े'],'लिख':['लिखा','लिखी','लिखे'],'देख':['देखा','देखी','देखे'],'कर':['किया','की','किए'],'सुन':['सुना','सुनी','सुने']};
// [with ने, English, plain subject, cue]
const HN_ERGS=[['मैंने','I','मैं',''],['तुमने','You','तुम',' (to a friend)'],['आपने','You','आप',' (polite)'],['उसने','He','वह',''],['उसने','She','वह',''],['हमने','We','हम',''],['उन्होंने','They','वे',''],['राम ने','Ram','राम',''],['सीता ने','Sita','सीता','']];
const GI={m:0,f:1};
function genC5t(){const o=pick(HN_OBJ),s=pick(HN_ERGS),P=HN_TPP[o[3]],vf=P[GI[o[2]]];
  const right=`${s[0]} ${o[0]} ${vf}`,w=[...P.filter(x=>x!==vf).map(x=>`${s[0]} ${o[0]} ${x}`),`${s[2]} ${o[0]} ${vf}`,`${s[2]} ने ${o[0]} ${vf}`];
  return {q:`Say it in Hindi: <b>${s[1]} ${o[1]}.</b>${s[3]}`,c:right,w,steps:[`Past tense with an object: the subject takes ${hd('ने')} (${s[2]==='राम'||s[2]==='सीता'?hd(s[2])+' → '+hd(s[0]):hd(s[2])+' → '+hd(s[0])}).`,`The verb agrees with the <b>object</b>, not the person: ${hd(o[0])} is ${GNAME[o[2]]}, so ${hd(vf)}.`,`${hd(right)}.`]}}
// intransitive past: [m sg, f sg, m pl]; f pl = f sg + ं
const HN_INTR=[[['आया','आई','आए'],'came',['घर','home']],[['गया','गई','गए'],'went',['बाज़ार','to the market']],[['बैठा','बैठी','बैठे'],'sat',['कुर्सी पर','on the chair']],[['दौड़ा','दौड़ी','दौड़े'],'ran',['तेज़','fast']],[['हँसा','हँसी','हँसे'],'laughed',['ज़ोर से','loudly']],[['उठा','उठी','उठे'],'got up',['जल्दी','early']],[['रोया','रोई','रोए'],'cried',null],[['सोया','सोई','सोए'],'slept',null]];
const HN_ISUB=[['मैं','I','m',' (said by a man)'],['मैं','I','f',' (said by a woman)'],['तुम','You','mp',' (to a male friend)'],['तुम','You','fp',' (to a female friend)'],['वह','He','m',''],['वह','She','f',''],['हम','We','mp',' (men, or a mixed group)'],['आप','You','mp',' (polite, to a man)'],['आप','You','fp',' (polite, to a woman)'],['वे','They','mp',' (men, or a mixed group)'],['राम','Ram','m',''],['सीता','Sita','f','']];
const iForm=(v,g)=>g==='fp'?v[1]+'ं':v[{m:0,f:1,mp:2}[g]];
function genC5i(){const v=pick(HN_INTR),s=pick(HN_ISUB),a=v[2]&&Math.random()<.6?v[2]:null,vf=iForm(v[0],s[2]);
  const right=`${s[0]} ${a?a[0]+' ':''}${vf}`,E=`${s[1]} ${v[1]}${a?' '+a[1]:''}.`;
  const w=[...new Set(['m','f','mp','fp'].map(g=>iForm(v[0],g)))].filter(x=>x!==vf).map(x=>`${s[0]} ${a?a[0]+' ':''}${x}`);
  if(['मैं','तुम','हम','आप'].includes(s[0]))w.push(`${s[0]==='मैं'?'मैंने':s[0]+'ने'} ${a?a[0]+' ':''}${vf}`);
  return {q:`Say it in Hindi: <b>${E}</b>${s[3]}`,c:right,w,steps:[`No object, so no ${hd('ने')}: the subject stays ${hd(s[0])}.`,`The verb agrees with the subject: ${{m:'masculine, -ा',f:'feminine, -ी',mp:'plural or polite, -े',fp:'plural or polite, feminine, -ीं'}[s[2]]} → ${hd(vf)}.`,`${hd(right)}.`]}}
function genC6(){const v=pick(HN_V.filter(x=>!x.nofut)),p=pickPr(),f=Math.random()<.5,right=`${p.hi} ${v.o} ${hiFut(v,p.k,f)}`;
  const w=[...new Set([...['1s','3s','2s','1p'].map(k=>hiFut(v,k,f)),hiFut(v,p.k,!f),hiPresV(v,p.k,f)+' '+HN_AUX[p.k]])].filter(x=>x!==hiFut(v,p.k,f)).map(x=>`${p.hi} ${v.o} ${x}`);
  return {q:`Say it in Hindi: <b>${enFut(v,p,f)}</b>${enCue(p,f)}`,c:right,w,steps:[`Future = stem + ending, and the ending shows gender: मैं -ऊँगा/-ऊँगी · तू, वह -एगा/-एगी · तुम -ओगे/-ओगी · आप, हम, वे -एँगे/-एँगी.`,`${hd(right)}.`]}}
const asQ=(o,pre='')=>mcq(pre+o.q,o.c,shuf([...new Set(o.w)].filter(x=>x!==o.c)).slice(0,3),o.steps);

// ---------- letter questions (used by R1, W1 and the drills) ----------
const big=(s,e=1.8)=>hd(`<span style="font-size:${e}em">${s}</span>`);
const hnNear=lgNear,hnLetterQ=lgLetterQ,hnSoundQ=lgSoundQ,hnLetterItem=lgLetterItem,hnNoRep=lgNoRep,hnSylQ=lgSylQ,hnDigitQ=lgDigitQ;
const hnWordRomQ=(w,pool)=>hnQ(`How do you say ${hd(w)}?`,hnRom(w),[...hnMut(w).map(hnRom),...shuf(pool).slice(0,3).map(hnRom)],[`${hd(w)} = ${rm(hnRom(w))}. ${say(w)}`]);

// ---------- coverage parts: each item must be answered right `cover` times before the part ends ----------
// gi(item,n): n = right answers so far for that item, so the 1st and 2nd tests can go different ways.
const lettersKP=(n,t,ls,pool,cover=2)=>({...ckp(n,t,ls,(l,k)=>hnLetterItem(l,k,pool),cover),mix:cover===1});
// vowel signs: n even = read the syllable, n odd = find the written syllable
function hnMatraItem(m,n,set){const c=pick(CONS),s=c[0]+m[0],oth=set.filter(x=>x!==m);
  return n%2===0?hnQ(`What sound is ${big(s,1.6)}?`,hnRom1(s),oth.map(x=>hnRom1(c[0]+x[0])),[`${hd(c[0])} + ${hd(m[0])} = ${rm(hnRom1(s))}.`])
   :hnQ(`Which one says ${rm(hnRom1(s))}?`,s,oth.map(x=>c[0]+x[0]),[`${rm(hnRom1(s))} = ${hd(c[0])} + ${hd(m[0])} = ${hd(s)}.`])}
const matraKP=(n,t,ms,set,cover=2)=>ckp(n,t,ms,(m,k)=>hnMatraItem(m,k,set),cover);
// joined-letter shapes [shape, sound]
const HN_CL=[['स्क','sk'],['प्र','pr'],['त्र','tr'],['श्र','shr'],['क्य','ky'],['स्त','st'],['र्म','rm'],['क्ष','ksh'],['ज्ञ','gy'],['द्ध','ddh'],['क्त','kt'],['च्छ','chchh']];
function hnClusterItem(c,n){const o=HN_CL.filter(x=>x!==c);return n%2===0?hnQ(`What sound does the joined shape ${big(c[0],1.6)} make?`,c[1],o.map(x=>x[1]),[`${hd(c[0])} = ${rm(c[1])}.`])
  :hnQ(`Which joined shape says ${rm(c[1])}?`,c[0],o.map(x=>x[0]),[`${rm(c[1])} = ${hd(c[0])}.`])}
// reading words: n even = say it, n odd = pick the right spelling
function hnReadItem(w,n,pool){if(n%2===0)return hnWordRomQ(w,pool);const r=hnRom(w);
  return hnQ(`Which spelling says ${rm(r)}?`,w,[...hnMut(w),...shuf(pool)].filter(x=>x!==w&&hnRom(x)!==r),[`${rm(r)} = ${hd(w)}.`])}
const readKP=(n,t,ws,pool,cover=1)=>ckp(n,t,ws,(w,k)=>hnReadItem(w,k,pool),cover);
// vocabulary: n even = Hindi → English, n odd = English → Hindi (or by ear)
function hnVocabItem(v,n,pool){const o=pool.filter(x=>x[0]!==v[0]&&x[1]!==v[1]),ex=[`${hd(v[0])} (${rm(hnRom(v[0]))}) = ${v[1]}. ${say(v[0])}`];
  if(n%2===0)return hnQ(`What does ${hd(v[0])} mean?`,v[1],shuf(o).map(x=>x[1]),ex);
  if(Math.random()<.4)return hnQ(sayQ(v[0],'What does it mean?'),v[1],shuf(o).map(x=>x[1]),ex);
  return hnQ(`Which word means <b>${v[1]}</b>?`,v[0],shuf(o).map(x=>x[0]),ex)}
const vocabKP=(n,t,vs,pool,cover=2)=>ckp(n,t,vs,(v,k)=>hnVocabItem(v,k,pool),cover);
const vlist=vs=>vs.map(v=>`${hd(v[0])} ${v[1]}`).join(' · ');
// gender of nouns to learn by heart: n even = "what gender is X", n odd = "which of these is <gender>"
function hnGenItem(x,n){if(n%2===0)return mcq(`What gender is ${hd(x[0])} (${x[2]})?`,GNAME[x[1]],[GNAME[x[1]==='m'?'f':'m']],[`${hd(x[0])} is ${GNAME[x[1]]}: ${x[3]}.`]);
  const o=shuf([...HN_TRAP,...HN_REG].filter(y=>y[1]!==x[1]));return hnQ(`Which of these nouns is <b>${GNAME[x[1]]}</b>?`,x[0],o.map(y=>y[0]),[`${hd(x[0])} (${x[2]}) is ${GNAME[x[1]]}: ${x[3]}.`])}
const HN_TRAPX=(()=>{const g=['m','f'].map(x=>HN_TRAP.filter(y=>y[1]===x)),o=[];for(let i=0;o.length<HN_TRAP.length;i++)g.forEach(a=>a[i]&&o.push(a[i]));return o})();
const HN_LOOK=[['घ','ध'],['भ','म'],['ब','व'],['प','ष'],['य','थ'],['ड','ड़'],['ढ','ढ़'],['ट','ठ'],['क','फ'],['उ','ड'],['ख','र']];
const HN_SOUNDP=[['क','ख'],['ग','घ'],['च','छ'],['ज','झ'],['ट','त'],['ठ','थ'],['ड','द'],['ढ','ध'],['ण','न'],['प','फ'],['ब','भ'],['ड','ड़'],['ज','ज़'],['फ','फ़']];
// family: [Hindi, who, how you address them]
const HN_FAM=[['दादा जी',"your father's father"],['दादी जी',"your father's mother"],['नाना जी',"your mother's father"],['नानी जी',"your mother's mother"],['चाचा जी',"your father's younger brother"],['चाची जी',"chacha's wife"],['ताऊ जी',"your father's elder brother"],['ताई जी',"tau's wife"],['बुआ जी',"your father's sister"],['फूफा जी',"bua's husband"],['मामा जी',"your mother's brother"],['मामी जी',"mama's wife"],['मौसी जी',"your mother's sister"],['मौसा जी',"mausi's husband"],['भैया','your elder brother (or elder male cousin)'],['दीदी','your elder sister (or elder female cousin)'],['भाभी',"your elder brother's wife"],['जीजा जी',"your elder sister's husband"]];

// ---------- topics ----------
const T=[
// ===== READING foundations first =====
{id:'r1',s:'R',n:'R1 Letters: k, g, ch, j',pre:[],enc:{},kp:[
 lettersKP('ka kha ga gha',`Hindi is written in <b>Devanagari</b>. Letters hang from a line along the top, the <i>shirorekha</i>. Each consonant carries a short <i>a</i>: ${hd('क')} is ${rm('ka')}. Two things are new for English ears:<br>• <b>Puff of air:</b> ${hd('क')} ${rm('ka')} has none (like the k in "skin"); ${hd('ख')} ${rm('kha')} has one (like the k in "kite").<br>• <b>Breathy:</b> ${hd('ग')} ${rm('ga')} is a plain g, as in "go"; ${hd('घ')} ${rm('gha')} is said with breath behind it.<br>You'll be asked each letter twice: once to read it, once to find it from its sound.`,LS('क ख ग घ'),LS('क ख ग घ')),
 lettersKP('cha chha ja jha',`The same two contrasts again:<br>• ${hd('च')} ${rm('cha')} as in "chair" with no puff; ${hd('छ')} ${rm('chha')} with a puff.<br>• ${hd('ज')} ${rm('ja')} as in "jam"; ${hd('झ')} ${rm('jha')} breathy.<br>In each pair, the "h" letter is the puffed or breathy one.`,LS('च छ ज झ'),LS('क ख ग घ च छ ज झ')),
 lettersKP('All eight, mixed',`All eight letters shuffled: ${hd('क ख ग घ च छ ज झ')}. Say each one aloud before you answer.`,LS('क ख ग घ च छ ज झ'),LS('क ख ग घ च छ ज झ'),1)]},
{id:'r1b',s:'R',n:'R1b Letters: the t\'s, d\'s and n\'s',pre:['r1'],enc:{r1:.3},kp:[
 lettersKP('Hard ṭ, ḍ and ṇ',`Hindi has two t's and two d's, and English has neither exactly. The <b>hard</b> ones curl the tongue back to the roof of the mouth (a dot under the letter in the romanisation):<br>${hd('ट')} ${rm('ṭa')} · ${hd('ठ')} ${rm('ṭha')} (with a puff) · ${hd('ड')} ${rm('ḍa')} · ${hd('ढ')} ${rm('ḍha')} (breathy) · ${hd('ण')} ${rm('ṇa')}.<br>An English t or d sounds hard to Hindi ears, which is why English words like टीवी use ${hd('ट')}.`,LS('ट ठ ड ढ ण'),LS('ट ठ ड ढ ण')),
 lettersKP('Soft t, d and n',`The <b>soft</b> ones put the tongue against the back of the top teeth:<br>${hd('त')} ${rm('ta')} · ${hd('थ')} ${rm('tha')} (a puff, not the English "th") · ${hd('द')} ${rm('da')} · ${hd('ध')} ${rm('dha')} (breathy) · ${hd('न')} ${rm('na')}.`,LS('त थ द ध न'),LS('त थ द ध न')),
 lettersKP('Hard or soft? All ten',`Hard and soft shuffled together. Watch the hooks: ${hd('ट ठ ड ढ')} are round; ${hd('त थ द ध')} have a straight stem.`,LS('ट ठ ड ढ ण त थ द ध न'),LS('ट ठ ड ढ ण त थ द ध न'),1)]},
{id:'r1c',s:'R',n:'R1c Letters: p, b, m, y, r, l, v',pre:['r1b'],enc:{r1b:.3},kp:[
 lettersKP('pa pha ba bha ma',`${hd('प')} ${rm('pa')} (as in "spin") · ${hd('फ')} ${rm('pha')} (with a puff) · ${hd('ब')} ${rm('ba')} · ${hd('भ')} ${rm('bha')} (breathy) · ${hd('म')} ${rm('ma')}.<br>${hd('भ')} and ${hd('म')} look alike: ${hd('भ')} has an extra loop on the left.`,LS('प फ ब भ म'),LS('प फ ब भ म')),
 lettersKP('ya ra la va',`${hd('य')} ${rm('ya')} as in "yes" · ${hd('र')} ${rm('ra')}, a light tapped r · ${hd('ल')} ${rm('la')} · ${hd('व')} ${rm('va')}, between v and w.<br>${hd('ब')} and ${hd('व')} differ by one line: ${hd('ब')} has a stroke across the middle.`,LS('य र ल व'),LS('प फ ब भ म य र ल व')),
 lettersKP('All nine, mixed',`${hd('प फ ब भ म य र ल व')}, shuffled.`,LS('प फ ब भ म य र ल व'),LS('प फ ब भ म य र ल व'),1)]},
{id:'r1d',s:'R',n:'R1d Letters: sh, s, h, the flap ṛ and three joined letters',pre:['r1c'],enc:{r1c:.3},kp:[
 lettersKP('sh, s and h',`${hd('श')} ${rm('sha')} as in "ship" · ${hd('ष')} ${rm('ṣha')} is said just like ${hd('श')} (it's in Sanskrit words) · ${hd('स')} ${rm('sa')} · ${hd('ह')} ${rm('ha')}.`,LS('श ष स ह'),LS('श ष स ह')),
 lettersKP('The flap ṛ, and joined letters',`${hd('ड़')} ${rm('ṛa')} is ${hd('ड')} with a dot: curl the tongue back and flick it forward, as in ${hd('लड़का')} ${rm('laṛkā')} (boy). ${hd('ढ़')} ${rm('ṛha')} is the same with a breath, as in ${hd('पढ़ना')} ${rm('paṛhnā')} (to read). They're very common.<br>Three letters are two sounds joined: ${hd('क्ष')} ${rm('ksha')}, ${hd('त्र')} ${rm('tra')}, ${hd('ज्ञ')} said ${rm('gya')} in Hindi.`,LS('ड़ ढ़ क्ष त्र ज्ञ'),LS('ड ड़ ढ ढ़ क्ष त्र ज्ञ')),
 lettersKP('Mixed with every consonant',`The new nine again, with every consonant so far among the options.`,LS('श ष स ह ड़ ढ़ क्ष त्र ज्ञ'),[...L_C1,...L_C2],1)]},
{id:'r1e',s:'R',n:'R1e Vowel letters',pre:['r1'],enc:{r1:.2},kp:[
 lettersKP('Short and long pairs',`Vowels at the start of a word, or on their own, have their own letters. Short and long come in pairs:<br>${hd('अ')} ${rm('a')} (as in "cup") · ${hd('आ')} ${rm('ā')} (as in "father")<br>${hd('इ')} ${rm('i')} (sit) · ${hd('ई')} ${rm('ī')} (see)<br>${hd('उ')} ${rm('u')} (put) · ${hd('ऊ')} ${rm('ū')} (food)`,LS('अ आ इ ई उ ऊ'),LS('अ आ इ ई उ ऊ')),
 lettersKP('e, ai, o, au and the rest',`${hd('ए')} ${rm('e')} (café) · ${hd('ऐ')} ${rm('ai')} (like "bed", longer) · ${hd('ओ')} ${rm('o')} (go) · ${hd('औ')} ${rm('au')} (saw) · ${hd('ऋ')} ${rm('ri')} · ${hd('ऑ')} ${rm('ô')}, the o of "doctor", only in English words (${hd('डॉक्टर')}).<br>Notice ${hd('ओ')} and ${hd('औ')} are ${hd('आ')} with one or two strokes on top.`,LS('ए ऐ ओ औ ऋ ऑ'),LS('अ आ इ ई उ ऊ ए ऐ ओ औ ऋ ऑ')),
 lettersKP('All twelve, mixed',`All twelve vowel letters shuffled.`,L_VOW,L_VOW,1)]},
{id:'r1f',s:'R',n:'R1f Look-alikes and sound-alikes',pre:['r1d','r1e'],enc:{r1d:.4,r1e:.4,r1c:.3,r1b:.3,r1:.3},chk:'You say the sound of every letter in a shuffled grid in under 2 minutes, twice, on different days.',kp:[
 ckp('Look-alikes',`Some letters differ by one small stroke or a dot. Each pair below comes up twice, once for each letter, with its twin among the choices:<br>${HN_LOOK.map(p=>hd(p.join(' / '))).join(' · ')}`,HN_LOOK,(p,k)=>{const l=LS(p[k%2])[0],o=LS(p[1-k%2])[0];return mcq(`What sound is ${big(l[0])}?`,l[1],[o[1],...hnNear(l,L_ALL).map(x=>x[1]).filter(x=>x!==o[1])].slice(0,3),[`${hd(l[0])} = ${lSay(l)}. Its look-alike ${hd(o[0])} is ${rm(o[1])}. ${say(l[0])}`])}),
 ckp('Sound-alikes, by ear',`Now listen. Each pair differs by a puff of air, a breath, the tongue position or a dot. You'll hear each letter of a pair once and pick it.<br>${HN_SOUNDP.map(p=>hd(p.join(' / '))).join(' · ')}`,HN_SOUNDP,(p,k)=>{const l=LS(p[k%2])[0],o=LS(p[1-k%2])[0];return mcq(sayQ(l[0],'Which letter did you hear?'),l[0],[o[0],...shuf(L_ALL.filter(x=>x!==l&&x!==o)).slice(0,2).map(x=>x[0])],[`You heard ${hd(l[0])} ${rm(l[1])}: ${l[2]}. The other one, ${hd(o[0])} ${rm(o[1])}, is ${o[2]}.`])}),
 {n:'The whole set',t:`Everything shuffled, both ways. Aim for speed: your real check is the whole set in under 2 minutes.`,g:()=>hnLetterQ(pick(L_ALL),Math.random()<.5)}]},
// ===== CORE =====
{id:'c1p',s:'C',n:'C1a Pronouns, and the three "you"s',pre:[],enc:{},kp:[
 {n:'Pronouns',t:`${hd('मैं')} I · ${hd('हम')} we · ${hd('वह')} he / she / that (said ${rm('vo')}) · ${hd('वे')} they (said ${rm('ve')} or ${rm('vo')}).<br>English "you" splits in three:<br><b>${hd('आप')}</b> ${rm('āp')}: respectful. Parents, grandparents, aunts and uncles, anyone older, strangers.<br><b>${hd('तुम')}</b> ${rm('tum')}: friends, brothers and sisters, cousins, younger relatives.<br><b>${hd('तू')}</b> ${rm('tū')}: a small child, a very close friend. Never to an elder: it sounds rude.<br>Also: ${hd('यह')} this (said ${rm('ye')}), ${hd('क्या')} what.`,
  items:HN_PR,cover:2,gi:(p,k)=>k%2===0?hnQ(`Which Hindi pronoun means <b>${p.en}</b>?`,p.hi,HN_PR.map(x=>x.hi),[`${p.en} = ${hd(p.hi)} (${rm(hnRom(p.hi))}).`]):hnQ(`What does ${hd(p.hi)} mean?`,p.en,HN_PR.map(x=>x.en),[`${hd(p.hi)} (${rm(hnRom(p.hi))}) = ${p.en}.`]),
  g:()=>{const p=pick(HN_PR);return Math.random()<.5?hnQ(`Which Hindi pronoun means <b>${p.en}</b>?`,p.hi,HN_PR.map(x=>x.hi),[`${p.en} = ${hd(p.hi)} (${rm(hnRom(p.hi))}).`]):hnQ(`What does ${hd(p.hi)} mean?`,p.en,HN_PR.map(x=>x.en),[`${hd(p.hi)} (${rm(hnRom(p.hi))}) = ${p.en}.`])}},
 {n:'Which "you"?',t:`Respect decides it, not the number of people. When in doubt, use <b>${hd('आप')}</b>: it's never rude. Each situation below comes up once.`,
  g:hnBank([['Your grandmother (Dadi)','आप'],['Your younger cousin','तुम'],['A shopkeeper you don\'t know','आप'],['Your best friend from school','तुम'],['A three-year-old niece','तू'],['Your father\'s elder brother (Tauji)','आप'],['Your younger brother','तुम'],['Your friend\'s mother','आप']].map(([q,a])=>[`Which "you" for: <b>${q}</b>?`,a,['आप','तुम','तू'].filter(x=>x!==a),a==='आप'?'Older, or someone you don\'t know well: आप.':a==='तुम'?'Same age or younger, and familiar: तुम.':'A small child: तू is fine (तुम is fine too).']))}]},
{id:'c1',s:'C',n:'C1 To be',pre:['c1p'],enc:{c1p:.5},chk:'You say 20 short English sentences in Hindi aloud with no errors, choosing आप or तुम correctly.',kp:[
 byPerson({n:'"To be" for every person',t:`${hd('मैं … हूँ')} I am · ${hd('तू … है')} · ${hd('तुम … हो')} · ${hd('आप … हैं')} you are<br>${hd('वह … है')} he / she is · ${hd('हम … हैं')} we are · ${hd('वे … हैं')} they are<br>The verb goes at the end: ${hd('मैं घर पर हूँ')} = "I am at home" (literally "I home-at am").<br>"Not" is ${hd('नहीं')}, just before the verb: ${hd('मैं घर पर नहीं हूँ')}. In speech the last word often drops: ${hd('मैं घर पर नहीं')}.<br>${hd('है')} ${rm('hai')} and ${hd('हैं')} ${rm('haĩ')} differ only by the nasal dot: listen for it.`,
  g:()=>asQ(genC1())}),
 {n:'"My, your…"',t:`${hd('मेरा')} my · ${hd('तुम्हारा')} your (to a friend) · ${hd('आपका')} your (polite) · ${hd('उसका')} his / her · ${hd('हमारा')} our · ${hd('उनका')} their.<br>These are the forms before a masculine noun: ${hd('मेरा नाम')} my name. Before a feminine noun the -ा becomes -ी (${hd('मेरी बहन')}); that comes in C3.<br>${hd('उसका')} means both "his" and "her": it agrees with the thing owned, not the owner.`,
  g:()=>{const P=[['my','मेरा'],['your (to a friend)','तुम्हारा'],['your (polite)','आपका'],['his','उसका'],['her','उसका'],['our','हमारा'],['their','उनका']],N=[['नाम','name'],['घर','house'],['भाई','brother'],['बेटा','son'],['कमरा','room'],['दोस्त','friend (a boy or man)']];const p=pick(P),n=pick(N),right=`${p[1]} ${n[0]}`;
   return hnQ(`"${p[0]} ${n[1]}" in Hindi?`,right,P.filter(x=>x[1]!==p[1]).map(x=>`${x[1]} ${n[0]}`),[`${p[0]} = ${hd(p[1])}, so ${hd(right)} (${rm(hnRom(right))}).`])}},
 {n:'Whole sentences',t:`Put it together. Say the Hindi aloud first, then choose.`,
  g:()=>{if(Math.random()<.5)return asQ(genC1());return hnBank([
   ['Say it in Hindi: <b>What is your name?</b> (polite)','आपका नाम क्या है?',['तुम्हारा नाम क्या है?','आपका नाम कौन है?','आप नाम क्या है?'],'Polite "your" is आपका; "what" is क्या.'],
   ['Say it in Hindi: <b>My name is Ravi.</b>','मेरा नाम रवि है।',['मैं नाम रवि है।','मेरा नाम रवि हूँ।','मेरी नाम रवि है।'],'मेरा नाम … है: the name "is", so है, not हूँ.'],
   ['Say it in Hindi: <b>This is my house.</b>','यह मेरा घर है।',['यह मेरी घर है।','यह मेरा घर हैं।','यह मेरा घर हूँ।'],'यह = this; घर is masculine, so मेरा.'],
   ['Say it in Hindi: <b>Are you ready?</b> (polite)','क्या आप तैयार हैं?',['क्या आप तैयार हो?','क्या तुम तैयार हैं?','क्या आप तैयार है?'],'आप takes हैं. क्या at the start makes a yes/no question.'],
   ["Say it in Hindi: <b>He isn't here.</b>",'वह यहाँ नहीं है।',['वह नहीं यहाँ है।','वह यहाँ है नहीं।','वह यहाँ नहीं हैं।'],'नहीं goes just before है.'],
   ['Say it in Hindi: <b>We are friends.</b>','हम दोस्त हैं।',['हम दोस्त है।','हम दोस्त हूँ।','हमारा दोस्त हैं।'],'हम takes हैं.'],
   ["Say it in Hindi: <b>I'm not ill.</b>",'मैं बीमार नहीं हूँ।',['मैं नहीं बीमार हूँ।','मैं बीमार नहीं है।','मुझे बीमार नहीं हूँ।'],'मैं … नहीं हूँ. In speech: मैं बीमार नहीं.'],
   ['Say it in Hindi: <b>Where are you?</b> (to a friend)','तुम कहाँ हो?',['तुम कहाँ हैं?','तुम कहाँ है?','आप कहाँ हो?'],'तुम takes हो.']])()}}]},
{id:'c2',s:'C',n:'C2 Postpositions',pre:['c1'],enc:{c1:.4},chk:'You describe where 10 things are in your house, aloud, in Hindi.',kp:[
 ckp('"In", "from", "to"… come after the noun',`Hindi puts these words <b>after</b> the noun: ${hd('घर में')} in the house, ${hd('मेज़ पर')} on the table, ${hd('दिल्ली से')} from Delhi.<br>${hd('में')} in · ${hd('पर')} on, at · ${hd('से')} from; with (a tool); since · ${hd('को')} to (a person) · ${hd('तक')} until, up to · ${hd('के लिए')} for · ${hd('के साथ')} with (together).`,
  [['in','में'],['on, at','पर'],['from','से'],['to (a person)','को'],['until, up to','तक'],['for','के लिए'],['with (together)','के साथ']],(p,k)=>{const P=[['in','में'],['on, at','पर'],['from','से'],['to (a person)','को'],['until, up to','तक'],['for','के लिए'],['with (together)','के साथ']];
   return k%2===0?hnQ(`"${p[0]}" in Hindi is…`,p[1],P.map(x=>x[1]),[`${p[0]} = ${hd(p[1])}, after the noun.`]):hnQ(`What does ${hd(p[1])} mean?`,p[0],P.map(x=>x[0]),[`${hd(p[1])} = ${p[0]}.`])}),
 {n:'Before them, -आ nouns change to -े',t:`A masculine noun ending in ${hd('-ा')} changes to ${hd('-े')} before a postposition:<br>${hd('लड़का')} boy → ${hd('लड़के को')} to the boy · ${hd('कमरा')} room → ${hd('कमरे में')} in the room.<br>Other nouns don't change: ${hd('घर में')}, ${hd('लड़की को')}, ${hd('किताब में')}.`,
  g:()=>{const N=[['लड़का','the boy'],['कमरा','the room'],['बेटा','the son'],['रास्ता','the road'],['दरवाज़ा','the door'],['घर','the house'],['लड़की','the girl'],['बाज़ार','the market'],['गाड़ी','the car'],['शहर','the city'],['कुत्ता','the dog'],['बच्चा','the child']],P=[['में','in'],['से','from'],['को','to'],['के लिए','for'],['के साथ','with']];
   const n=pick(N),p=pick(P),ch=/[^ी]ा$/.test(n[0])&&!['बाज़ार'].includes(n[0]),base=n[0].replace(/ा$/,''),right=(ch?base+'े':n[0])+' '+p[0];
   const w=ch?[n[0]+' '+p[0],base+'ों '+p[0],base+'ी '+p[0]]:[n[0]+'ों '+p[0],n[0]+' का '+p[0],n[0]+' के '+p[0]];
   return hnQ(`"${p[1]} ${n[1]}": ${hd(n[0])} + ${hd(p[0])} = ?`,right,w,[ch?`${hd(n[0])} ends in -ा, so it becomes ${hd(base+'े')} before ${hd(p[0])}.`:`${hd(n[0])} doesn't end in -ा (masculine), so it doesn't change.`,`${hd(right)}.`])}},
 {n:"'s: का / की / के",t:`"Ram's house" is ${hd('राम का घर')}: owner + ${hd('का')} + thing. ${hd('का')} agrees with the <b>thing</b>, not the owner:<br>${hd('का')} before a masculine thing (${hd('राम का घर')}) · ${hd('की')} before a feminine thing (${hd('राम की किताब')}) · ${hd('के')} before a plural or respected masculine (${hd('राम के जूते')}, ${hd('राम के पापा')}).`,
  g:()=>{const O=[['राम','Ram'],['सीता','Sita'],['मेरे भाई','my brother'],['दादी','Grandma']],N=[['घर','m','house'],['किताब','f','book'],['गाड़ी','f','car'],['कमरा','m','room'],['बेटा','m','son'],['बेटी','f','daughter'],['जूते','mp','shoes'],['दोस्त','mp','friends']],S={m:'का',f:'की',mp:'के'};
   const o=pick(O),n=pick(N),right=`${o[0]} ${S[n[1]]} ${n[0]}`;
   return hnQ(`"${o[1]}'s ${n[2]}" in Hindi?`,right,Object.values(S).filter(x=>x!==S[n[1]]).map(x=>`${o[0]} ${x} ${n[0]}`).concat([`${o[0]} को ${n[0]}`]),[`${hd(n[0])} is ${n[1]==='mp'?'plural':GNAME[n[1]]}, so ${hd(S[n[1]])}.`,`${hd(right)}.`])}},
 {n:'Fill the gap',t:`Real sentences now. Read the English, then pick the word for the gap.`,
  g:hnBank([[`${hd('मैं कमरे ___ हूँ।')} (I am in the room)`,'में',['पर','से','को'],'In = में.'],
   [`${hd('किताब मेज़ ___ है।')} (The book is on the table)`,'पर',['में','को','तक'],'On = पर.'],
   [`${hd('वह दिल्ली ___ आया।')} (He came from Delhi)`,'से',['में','को','पर'],'From = से.'],
   [`${hd('यह तोहफ़ा माँ ___ है।')} (This present is for Mum)`,'के लिए',['को','से','की'],'For = के लिए.'],
   [`${hd('मैं दोस्तों ___ गया।')} (I went with friends)`,'के साथ',['के लिए','में','तक'],'With (together) = के साथ.'],
   [`${hd('राम ___ बुलाओ।')} (Call Ram)`,'को',['से','में','पर'],'The person you call, give to or tell takes को.'],
   [`${hd('दुकान पाँच बजे ___ खुली है।')} (The shop is open until five)`,'तक',['से','को','में'],'Until = तक.'],
   [`${hd('यह सीता ___ घर है।')} (This is Sita's house)`,'का',['की','के','को'],'घर is masculine, so का.']])}]},
{id:'c3',s:'C',n:'C3 Gender & agreement',pre:['c2'],enc:{c2:.4,c1:.3},chk:'You read 20 noun + adjective pairs aloud with the right endings.',kp:[
 {n:'Gender from the ending',t:`Every Hindi noun is <b>masculine or feminine</b>, and adjectives, "my" and past verbs agree with it. The ending is the best clue:<br>• ends in ${hd('-ा')}: usually masculine (${hd('लड़का')} boy, ${hd('कमरा')} room)<br>• ends in ${hd('-ी')}: usually feminine (${hd('लड़की')} girl, ${hd('रोटी')} roti)<br>• anything else: you have to learn it (C3b and C3c).`,
  g:()=>{const n=pick(HN_REG);return Math.random()<.6?mcq(`What gender is ${hd(n[0])} (${n[2]})?`,GNAME[n[1]],[GNAME[n[1]==='m'?'f':'m']],[`${hd(n[0])} ends in ${hd(n[1]==='m'?'-ा':'-ी')}, so it's ${GNAME[n[1]]}.`]):hnQ(`Which of these nouns is <b>${GNAME[n[1]]}</b>?`,n[0],HN_REG.filter(x=>x[1]!==n[1]).map(x=>x[0]),[`${hd(n[0])} (${n[2]}) ends in ${hd(n[1]==='m'?'-ा':'-ी')}: ${GNAME[n[1]]}.`])}},
 {n:'Adjectives agree',t:`Adjectives ending in ${hd('-ा')} change: ${hd('अच्छा लड़का')} good boy · ${hd('अच्छी लड़की')} good girl · ${hd('अच्छे लड़के')} good boys.<br>-ा masculine · -ी feminine (one or many) · -े masculine plural, and before a postposition (${hd('बड़े कमरे में')}).<br>Adjectives with other endings never change: ${hd('सुंदर')} beautiful, ${hd('लाल')} red, ${hd('गरम')} hot, ${hd('साफ़')} clean.`,
  g:()=>{if(Math.random()<.2){const a=pick([['सुंदर','beautiful'],['लाल','red'],['गरम','hot'],['साफ़','clean']]),n=pick(HN_REG);
     return hnQ(`"${a[1]} ${n[2]}": which is right?`,`${a[0]} ${n[0]}`,[`${a[0]}ा ${n[0]}`,`${a[0]}ी ${n[0]}`,`${a[0]}े ${n[0]}`],[`${hd(a[0])} doesn't end in -ा, so it never changes.`])}
   const A=[['अच्छ','good'],['बड़','big'],['छोट','small'],['ठंड','cold'],['मीठ','sweet'],['लंब','long, tall'],['पुरान','old']];
   let a=pick(A),n=pick(HN_REG),g=n[1],noun=n[0],en=n[2];if(g==='m'&&Math.random()<.35){g='mp';noun=n[0].replace(/ा$/,'े');en=en.split(',')[0]+'s'}
   const right=`${agr(a[0],g)} ${noun}`;return hnQ(`"${a[1].split(',')[0]} ${en}": which is right?`,right,['m','f','mp'].filter(x=>x!==g).map(x=>`${agr(a[0],x)} ${noun}`),[`${hd(noun)} is ${g==='mp'?'masculine plural':GNAME[g]}, so ${hd(agr(a[0],g))}.`])}},
 {n:'"My, your…" agree too',t:`${hd('मेरा')} works like an adjective: ${hd('मेरा भाई')} my brother · ${hd('मेरी बहन')} my sister · ${hd('मेरे दोस्त')} my friends.<br>Respected people take the plural: ${hd('मेरे पापा')}, ${hd('मेरे दादा जी')}.<br>Before a postposition, masculine -ा becomes -े: ${hd('मेरे घर में')} in my house, ${hd('मेरे कमरे में')} in my room. Feminine stays: ${hd('मेरी बहन के साथ')}.`,
  g:()=>{const Pz=[['मेर','my'],['तुम्हार','your (to a friend)'],['हमार','our'],['उसक','his'],['उसक','her'],['आपक','your (polite)'],['उनक','their']];const p=pick(Pz);
   if(Math.random()<.4){const N=[['घर','m','में','in','house','घर'],['कमरा','m','में','in','room','कमरे'],['भाई','m','के साथ','with','brother','भाई'],['बहन','f','के साथ','with','sister','बहन'],['गाड़ी','f','में','in','car','गाड़ी'],['बेटा','m','के लिए','for','son','बेटे']],n=pick(N);
    const right=`${p[0]}${n[1]==='f'?'ी':'े'} ${n[5]} ${n[2]}`;return hnQ(`"${n[3]} ${p[1]} ${n[4]}": which is right?`,right,[`${p[0]}ा ${n[0]} ${n[2]}`,`${p[0]}${n[1]==='f'?'े':'ी'} ${n[5]} ${n[2]}`,`${p[0]}ा ${n[5]} ${n[2]}`],[n[1]==='f'?`${hd(n[0])} is feminine: -ी, even before ${hd(n[2])}.`:`Masculine, before ${hd(n[2])}: -े.`,`${hd(right)}.`])}
   const N=[['भाई','m','brother'],['बहन','f','sister'],['बेटा','m','son'],['बेटी','f','daughter'],['माँ','f','mother'],['पापा','mp','dad'],['दादी','f','grandmother'],['किताब','f','book'],['घर','m','house'],['दोस्त','m','friend (a boy)']],n=pick(N);
   const right=`${agr(p[0],n[1])} ${n[0]}`;return hnQ(`"${p[1]} ${n[2]}": which is right?`,right,['m','f','mp'].filter(x=>x!==n[1]).map(x=>`${agr(p[0],x)} ${n[0]}`),[n[1]==='mp'?`${hd(n[0])}: respected, so plural -े.`:`${hd(n[0])} is ${GNAME[n[1]]}: ${hd(agr(p[0],n[1]))}.`])}}]},
{id:'c3b',s:'C',n:'C3b Gender: nouns to learn (1)',pre:['c3'],enc:{c3:.4},kp:[
 ckp('First seven',`Nouns ending in a consonant don't show their gender, and some break the -ा / -ी rule. Learn these by heart. Each comes up twice:<br>${HN_TRAPX.slice(0,7).map(x=>`${hd(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,HN_TRAPX.slice(0,7),hnGenItem),
 ckp('Next seven',`${HN_TRAPX.slice(7,14).map(x=>`${hd(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,HN_TRAPX.slice(7,14),hnGenItem)]},
{id:'c3c',s:'C',n:'C3c Gender: nouns to learn (2)',pre:['c3b'],enc:{c3b:.5},chk:'You give the gender of 30 common nouns with at most 2 mistakes.',kp:[
 ckp('Seven more',`Masculine words ending in -ी and feminine words ending in -ा are the traps.<br>${HN_TRAPX.slice(14,21).map(x=>`${hd(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,HN_TRAPX.slice(14,21),hnGenItem),
 ckp('The last seven',`${HN_TRAPX.slice(21).map(x=>`${hd(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,HN_TRAPX.slice(21),hnGenItem)]},
{id:'c4',s:'C',n:'C4 Present tense',pre:['c1'],enc:{c1:.4},chk:'You describe your daily routine aloud for a minute, with the right -ता / -ती endings.',kp:[
 byPerson({n:'Present endings',t:`"I speak", "she works": verb stem + ${hd('-ता / -ती / -ते')} + the "to be" word. The verb goes last. For ${hd('बोलना')} (to speak, stem ${hd('बोल')}):<br>${hd('मैं बोलता हूँ')} (a man) · ${hd('मैं बोलती हूँ')} (a woman)<br>${hd('वह बोलता है')} he speaks · ${hd('वह बोलती है')} she speaks<br>${hd('तुम बोलते हो')} · ${hd('आप बोलते हैं')} · ${hd('हम बोलते हैं')} · ${hd('वे बोलते हैं')} (male or mixed)<br>Women and girls always take ${hd('-ती')}: ${hd('आप बोलती हैं')}, ${hd('हम बोलती हैं')}.`,
  g:()=>{const v=pick(HN_V),p=pickPr(),f=Math.random()<.5,right=hiPres(v,p.k,f);
   return hnQ(`<b>${enPres(v,p,f)}</b>${enCue(p,f)}<br>${hd(`${p.hi} ${v.o} ___`)}`,right,[...HN_PR.map(x=>hiPres(v,x.k,f)),hiPres(v,p.k,!f),v.g+(PL.has(p.k)?'ता':'ते')+' '+HN_AUX[p.k]],[`${f?'A woman or girl: -ती':PL.has(p.k)?'Plural or polite, male: -ते':'A man or boy: -ता'}, then ${hd(HN_AUX[p.k])}.`,`${hd(right)}.`])}}),
 byPerson({n:'Whole sentences',t:`Now the whole sentence: subject, object, verb. Say it before you look.`,g:()=>asQ(genC4())})]},
{id:'c4b',s:'C',n:'C4b Ongoing and negative',pre:['c4'],enc:{c4:.5},kp:[
 byPerson({n:'"Am doing": रहा / रही / रहे',t:`For something happening right now: stem + ${hd('रहा / रही / रहे')} + "to be":<br>${hd('मैं खा रहा हूँ')} I'm eating (a man) · ${hd('मैं खा रही हूँ')} (a woman) · ${hd('वे खा रहे हैं')} they're eating.<br>${hd('क्या कर रहे हो?')} What are you doing? is one of the most common questions at home.`,
  g:()=>{const v=pick(HN_V),p=pickPr(),f=Math.random()<.5,right=`${p.hi} ${v.o} ${hiProg(v,p.k,f)}`;
   return hnQ(`Say it in Hindi: <b>${enProg(v,p,f)}</b>${enCue(p,f)}`,right,[`${p.hi} ${v.o} ${hiProg(v,p.k,!f)}`,`${p.hi} ${v.o} ${hiPres(v,p.k,f)}`,...HN_PR.filter(x=>HN_AUX[x.k]!==HN_AUX[p.k]).map(x=>`${p.hi} ${v.o} ${hiProg(v,x.k,f)}`)],[`${f?'Feminine: रही':PL.has(p.k)?'Plural or polite: रहे':'Masculine: रहा'} + ${hd(HN_AUX[p.k])}.`,`${hd(right)}.`])}}),
 byPerson({n:"\"Don't\": नहीं + -ता",t:`"I don't speak Gujarati": ${hd('नहीं')} goes before the verb, and the ${hd('हूँ / है / हैं')} usually drops:<br>${hd('मैं गुजराती नहीं बोलता')} (a man) · ${hd('मैं गुजराती नहीं बोलती')} (a woman).<br>A group of women nasalises the ending: ${hd('वे नहीं बोलतीं')}.`,
  g:()=>{const v=pick(HN_V),p=pickPr(),f=Math.random()<.5,right=`${p.hi} ${v.o} ${hiNeg(v,p.k,f)}`;
   return hnQ(`Say it in Hindi: <b>${enNeg(v,p,f)}</b>${enCue(p,f)}`,right,[`${p.hi} ${v.o} ${hiNeg(v,p.k,!f)}`,`${p.hi} नहीं ${v.o} ${hiPres(v,p.k,f)}`,`${p.hi} ${v.o} ${hiPresV(v,p.k,f)} नहीं`,`${p.hi} ${v.o} ${hiNeg(v,p.k===('1s')?'3p':'1s',f)}`],[`${hd('नहीं')} before the verb, and the "to be" word drops.`,`${hd(right)}.`])}})]},
{id:'c4c',s:'C',n:'C4c मुझे: liking, needing, knowing',pre:['c2','c4'],enc:{c2:.4,c4:.3},chk:'You tell a relative 5 things you like, need or know, in Hindi, without stopping to think.',kp:[
 ckp('"To me": मुझे, तुम्हें, आपको…',`Many everyday feelings are said "to me": ${hd('मुझे चाय पसंद है')} I like tea (literally "to me tea is liked").<br>${hd('मैं')} → ${hd('मुझे')} · ${hd('तू')} → ${hd('तुझे')} · ${hd('तुम')} → ${hd('तुम्हें')} · ${hd('आप')} → ${hd('आपको')} · ${hd('वह')} → ${hd('उसे')} · ${hd('हम')} → ${hd('हमें')} · ${hd('वे')} → ${hd('उन्हें')}.<br>Names take ${hd('को')}: ${hd('राम को')}.`,
  [['मैं','मुझे','me'],['तू','तुझे','you (to a child)'],['तुम','तुम्हें','you (to a friend)'],['आप','आपको','you (polite)'],['वह','उसे','him / her'],['हम','हमें','us'],['वे','उन्हें','them']],(x,k)=>{const D=['मुझे','तुझे','तुम्हें','आपको','उसे','हमें','उन्हें'];
   return k%2===0?hnQ(`"To ${x[2]}": ${hd(x[0])} becomes…`,x[1],D,[`${hd(x[0])} → ${hd(x[1])} (${rm(hnRom(x[1]))}).`]):hnQ(`${hd(x[1])} means "to…"`,x[2],['me','you (to a child)','you (to a friend)','you (polite)','him / her','us','them'],[`${hd(x[1])} = to ${x[2]}.`])}),
 {n:'Like, need, know, feel',t:`${hd('मुझे … पसंद है')} I like · ${hd('मुझे … चाहिए')} I need, I want · ${hd('मुझे पता है')} I know · ${hd('मुझे याद है')} I remember · ${hd('मुझे भूख लगी है')} I'm hungry · ${hd('मुझे ठंड लग रही है')} I feel cold.<br>The person never changes the verb: ${hd('उसे चाय पसंद है')}, ${hd('हमें चाय पसंद है')}.`,
  g:hnBank([['<b>I like tea.</b>','मुझे चाय पसंद है।',['मैं चाय पसंद है।','मेरा चाय पसंद है।','मुझे चाय पसंद हूँ।'],'मुझे + thing + पसंद है.'],
   ['<b>I need water.</b>','मुझे पानी चाहिए।',['मैं पानी चाहिए।','मुझे पानी चाहिए हूँ।','मेरे पानी चाहिए।'],'मुझे … चाहिए.'],
   ["<b>I don't know.</b>",'मुझे नहीं पता।',['मैं नहीं पता।','मुझे पता नहीं हूँ।','मेरा नहीं पता।'],'मुझे नहीं पता (or मुझे पता नहीं).'],
   ['<b>Do you remember?</b> (polite)','आपको याद है?',['आप याद है?','आपका याद है?','आपको याद हैं?'],'आपको + याद है.'],
   ['<b>She likes dal.</b>','उसे दाल पसंद है।',['वह दाल पसंद है।','उसको दाल पसंद हैं।','उसे दाल पसंद हूँ।'],'उसे (or उसको) + पसंद है.'],
   ['<b>We need time.</b>','हमें समय चाहिए।',['हम समय चाहिए।','हमारे समय चाहिए।','हमें समय चाहिए हैं।'],'हमें … चाहिए.'],
   ["<b>I'm hungry.</b>",'मुझे भूख लगी है।',['मैं भूख लगी है।','मुझे भूख लगा है।','मेरा भूख है।'],'Hunger "has struck" me: भूख is feminine, so लगी.'],
   ['<b>Do you like it?</b> (to a friend)','तुम्हें पसंद है?',['तुम पसंद हो?','तुम्हारा पसंद है?','तुमको पसंद हो?'],'तुम्हें (or तुमको) + पसंद है.']])},
 {n:'Having: मेरे पास',t:`"I have a car" is ${hd('मेरे पास गाड़ी है')} (literally "near me is a car").<br>For family and body parts, just ${hd('मेरे')}: ${hd('मेरे दो भाई हैं')} I have two brothers.<br>For an illness, ${hd('मुझे')}: ${hd('मुझे बुख़ार है')} I have a fever.`,
  g:hnBank([['<b>I have a car.</b>','मेरे पास गाड़ी है।',['मुझे गाड़ी है।','मैं गाड़ी है।','मेरा पास गाड़ी है।'],'Things: मेरे पास.'],
   ['<b>Do you have time?</b> (polite)','क्या आपके पास समय है?',['क्या आपको समय है?','क्या आप समय है?','क्या आपका पास समय है?'],'आपके पास. (आपको समय है? is also heard.)'],
   ['<b>I have two brothers.</b>','मेरे दो भाई हैं।',['मेरे पास दो भाई हैं।','मुझे दो भाई हैं।','मैं दो भाई हूँ।'],'Family: just मेरे.'],
   ['<b>I have a fever.</b>','मुझे बुख़ार है।',['मेरे पास बुख़ार है।','मैं बुख़ार हूँ।','मेरा बुख़ार है।'],'Illness: मुझे.'],
   ["<b>I don't have any money.</b>",'मेरे पास पैसे नहीं हैं।',['मुझे पैसे नहीं हैं।','मेरे पास पैसे नहीं हूँ।','मैं पैसे नहीं हैं।'],'पैसे is plural, so हैं.'],
   ['<b>She has a sister.</b>','उसकी एक बहन है।',['उसके पास एक बहन है।','उसे एक बहन है।','वह एक बहन है।'],'Family: उसकी (बहन is feminine).'],
   ['<b>We have a dog.</b>','हमारे पास एक कुत्ता है।',['हमें एक कुत्ता है।','हम एक कुत्ता हैं।','हमारा पास एक कुत्ता है।'],'हमारे पास.'],
   ['<b>He has a cold.</b>','उसे ज़ुकाम है।',['उसके पास ज़ुकाम है।','वह ज़ुकाम है।','उसका ज़ुकाम हैं।'],'Illness: उसे.']])}]},
{id:'c5',s:'C',n:'C5 Past tense',pre:['c3','c4b'],enc:{c3:.5,c4b:.5,c4:.3},chk:'You tell someone what you did yesterday, in 6 past-tense sentences, without stopping.',kp:[
 {n:'Was: था / थी / थे',t:`${hd('था')} was (masculine) · ${hd('थी')} (feminine) · ${hd('थे')} (plural or polite) · ${hd('थीं')} (a group of women).<br>${hd('मैं घर पर था')} I was at home (a man) · ${hd('मैं घर पर थी')} (a woman) · ${hd('आप कहाँ थे?')} Where were you?`,
  g:()=>{const s=pick(HN_ISUB),c=pick([['घर पर','at home'],['बीमार','ill'],['वहाँ','there'],['बाज़ार में','at the market']]),W={m:'था',f:'थी',mp:'थे',fp:'थीं'},right=`${s[0]} ${c[0]} ${W[s[2]]}`;
   return hnQ(`Say it in Hindi: <b>${s[1]} ${s[1]==='I'?'was':['He','She','Ram','Sita'].includes(s[1])?'was':'were'} ${c[1]}.</b>${s[3]}`,right,Object.values(W).filter(x=>x!==W[s[2]]).map(x=>`${s[0]} ${c[0]} ${x}`),[`${{m:'Masculine',f:'Feminine',mp:'Plural or polite',fp:'Feminine plural or polite'}[s[2]]}: ${hd(W[s[2]])}.`,`${hd(right)}.`])}},
 {n:'Past without an object agrees with the subject',t:`"I went", "she came": the past form agrees with the subject: ${hd('-ा')} masculine, ${hd('-ी')} feminine, ${hd('-े')} plural or polite.<br>${hd('मैं गया')} I went (a man) · ${hd('मैं गई')} (a woman) · ${hd('वे आए')} they came · ${hd('आप आए')} you came (polite).<br>A woman addressed as ${hd('आप')} or ${hd('तुम')} takes ${hd('-ीं')}: ${hd('आप आईं')}.`,
  g:()=>asQ(genC5i())},
 ckp('Past forms to know by heart',`Most verbs just add ${hd('-ा')} to the stem (${hd('बोला')}, ${hd('खाया')}). These change shape:<br>${hd('जाना')} → ${hd('गया')} · ${hd('करना')} → ${hd('किया')} · ${hd('लेना')} → ${hd('लिया')} · ${hd('देना')} → ${hd('दिया')} · ${hd('पीना')} → ${hd('पिया')} · ${hd('होना')} → ${hd('हुआ')}.<br>Vowel stems add ${hd('-या')}: ${hd('आया')}, ${hd('खाया')}.`,
  [['जाना','गया','go',['जाया','जाता','जाएगा']],['करना','किया','do',['करया','करता','कीया']],['लेना','लिया','take',['लेया','लेता','लीया']],['देना','दिया','give',['देया','देता','दाया']],['पीना','पिया','drink',['पीता','पाया','पियेगा']],['होना','हुआ','happen; be',['होया','होता','हूआ']],['आना','आया','come',['आता','आएगा','आयो']],['खाना','खाया','eat',['खाता','खाएगा','खाओ']]],
  (x,k)=>k%2===0?mcq(`The past of ${hd(x[0])} (to ${x[2]}), masculine form?`,x[1],x[3],[`${hd(x[0])} → ${hd(x[1])} (${rm(hnRom(x[1]))}).`]):hnQ(`${hd(x[1])} is the past of…`,x[0],['जाना','करना','लेना','देना','पीना','होना','आना','खाना'],[`${hd(x[1])} = past of ${hd(x[0])} (to ${x[2]}).`])),
 {n:'With an object: ने, and the verb agrees with the object',t:`"I ate the roti": when the verb has an object, the subject takes ${hd('ने')}: ${hd('मैं')} → ${hd('मैंने')} · ${hd('तुम')} → ${hd('तुमने')} · ${hd('आप')} → ${hd('आपने')} · ${hd('वह')} → ${hd('उसने')} · ${hd('हम')} → ${hd('हमने')} · ${hd('वे')} → ${hd('उन्होंने')} · ${hd('राम')} → ${hd('राम ने')}.<br>Then the verb agrees with the <b>object</b>, not the person: ${hd('मैंने रोटी खाई')} (रोटी is feminine) · ${hd('मैंने खाना खाया')} (खाना is masculine), whoever "I" is.<br>"${hd('मैं रोटी खाई')}" without ने is the classic mistake: listen for ने at home.`,
  g:()=>asQ(genC5t())}]},
{id:'c6',s:'C',n:'C6 Future & commands',pre:['c4'],enc:{c4:.4},chk:'You make 5 plans and give 5 polite requests aloud, choosing आप or तुम correctly.',kp:[
 byPerson({n:'Future endings',t:`Stem + an ending that shows the person <b>and the gender</b>:<br>${hd('मैं जाऊँगा / जाऊँगी')} I'll go · ${hd('तू, वह जाएगा / जाएगी')} · ${hd('तुम जाओगे / जाओगी')} · ${hd('आप, हम, वे जाएँगे / जाएँगी')}.<br>${hd('-गा')} masculine, ${hd('-गी')} feminine, ${hd('-गे')} plural or polite.`,
  g:()=>asQ(genC6())}),
 {n:'Commands: friend, elder or child?',t:`To a friend or someone younger (${hd('तुम')}): stem + ${hd('-ओ')}: ${hd('बैठो')} sit · ${hd('आओ')} come · ${hd('खाओ')} eat.<br>To an elder (${hd('आप')}): stem + ${hd('-इए')}: ${hd('बैठिए')} · ${hd('आइए')} · ${hd('खाइए')}. A few change: ${hd('कीजिए')} do · ${hd('लीजिए')} take · ${hd('दीजिए')} give · ${hd('पीजिए')} drink.<br>To a small child (${hd('तू')}): the bare stem: ${hd('बैठ')}, ${hd('आ')}, ${hd('खा')}.`,
  g:()=>{const V=[['कर','करो','कीजिए','do it'],['बैठ','बैठो','बैठिए','sit down'],['आ','आओ','आइए','come in'],['खा','खाओ','खाइए','eat'],['ले','लो','लीजिए','take it'],['दे','दो','दीजिए','give it'],['पी','पियो','पीजिए','drink it'],['सुन','सुनो','सुनिए','listen'],['रुक','रुको','रुकिए','wait'],['देख','देखो','देखिए','look']];
   const v=pick(V),r=pick(['p','p','t','c']),who=r==='p'?pick(['your grandmother','a shopkeeper','your uncle','a guest at home']):r==='t'?pick(['your younger brother','a friend','your younger cousin']):'a small child',right=r==='p'?v[2]:r==='t'?v[1]:v[0];
   return hnQ(`Tell ${who}: <b>"${hnCap(v[3])}!"</b>`,right,[v[0],v[1],v[2]].filter(x=>x!==right),[r==='p'?`An elder or stranger: the ${hd('आप')} form, ${hd(v[2])}.`:r==='t'?`Someone your age or younger: the ${hd('तुम')} form, ${hd(v[1])}.`:`A small child: the bare stem ${hd(v[0])} (${hd(v[1])} is fine too).`])}},
 {n:'"Do it later": -ना and -इएगा',t:`For a request about later, families use the infinitive: ${hd('कल फ़ोन करना')} call tomorrow (to a friend). The polite version adds ${hd('-गा')} to the ${hd('आप')} form: ${hd('कल फ़ोन कीजिएगा')}.<br>${hd('ध्यान रखना')} take care · ${hd('खाना खा लेना')} make sure you eat · ${hd('पहुँचकर फ़ोन करना')} phone when you get there.`,
  g:hnBank([['To your cousin: <b>"Call tomorrow."</b>','कल फ़ोन करना।',['कल फ़ोन कीजिएगा।','कल फ़ोन करता।','कल फ़ोन करूँगा।'],'A request for later, to a friend or cousin: the infinitive, करना.'],
   ['To your grandmother: <b>"Please call tomorrow."</b>','कल फ़ोन कीजिएगा।',['कल फ़ोन करना।','कल फ़ोन करो।','कल फ़ोन करेगा।'],'Polite, for later: कीजिएगा.'],
   ['To your sister, leaving: <b>"Take care."</b>','ध्यान रखना।',['ध्यान रखा।','ध्यान रखता।','ध्यान रखूँगा।'],'ध्यान रखना = take care (to a friend or sibling).'],
   ['To your uncle, leaving: <b>"Take care."</b>','ध्यान रखिएगा।',['ध्यान रखना।','ध्यान रखो।','ध्यान रखेगा।'],'Polite: रखिएगा.'],
   ['To a friend: <b>"Phone when you get there."</b>','पहुँचकर फ़ोन करना।',['पहुँचकर फ़ोन किया।','पहुँचा फ़ोन करना।','पहुँचकर फ़ोन करता।'],'पहुँचकर = having arrived; करना = do it (later).'],
   ['To your mother: <b>"Please come on Sunday."</b>','रविवार को आइएगा।',['रविवार को आना।','रविवार को आओ।','रविवार को आएगा।'],'Polite, for later: आइएगा.'],
   ['To your younger brother: <b>"Don\'t forget."</b>','भूलना मत।',['भूलिएगा मत।','भूला मत।','भूलता मत।'],'मत = don\'t, with a request: भूलना मत.'],
   ['To a guest, as they leave: <b>"Come again."</b>','फिर आइएगा।',['फिर आना।','फिर आओ।','फिर आएगा।'],'Polite: फिर आइएगा.']])},
 {n:'Choosing the register',t:`Real situations. Respect decides the form: ${hd('आप')} for elders and strangers, ${hd('तुम')} for friends and younger relatives.`,
  g:hnBank([['Your grandmother arrives. Invite her in and to sit.','आइए, बैठिए।',['आओ, बैठो।','आ, बैठ।','आएगा, बैठेगा।'],'An elder: आइए, बैठिए.'],
   ['Your friend arrives. Invite them in and to sit.','आओ, बैठो।',['आइए, बैठिए।','आ, बैठ।','आना, बैठना।'],'A friend: आओ, बैठो.'],
   ['Offer your uncle some tea.','चाय लीजिए।',['चाय लो।','चाय ले।','चाय लेगा।'],'Polite: लीजिए.'],
   ['Ask your little cousin (age 4) to come here.','इधर आ।',['इधर आइए।','इधर आएँगे।','इधर आया।'],'A small child: the bare stem (इधर आओ is fine too).'],
   ['Ask a shopkeeper to show you that one.','वह दिखाइए।',['वह दिखाओ।','वह दिखा।','वह दिखाता।'],'A stranger: दिखाइए.'],
   ['Tell your younger brother to wait.','रुको।',['रुकिए।','रुकेगा।','रुका।'],'Younger sibling: रुको.'],
   ['Ask your grandfather to say it again.','फिर से बोलिए।',['फिर से बोलो।','फिर से बोल।','फिर से बोला।'],'An elder: बोलिए.'],
   ['Ask your aunt to give you the recipe.','मुझे रेसिपी दीजिए।',['मुझे रेसिपी दो।','मुझे रेसिपी दे।','मुझे रेसिपी दिया।'],'Polite: दीजिए.']])}]},
{id:'c7',s:'C',n:'C7 Joining clauses',pre:['c5','c6'],enc:{c5:.5,c6:.5},chk:'You tell a 1-minute story with if, because, when and but, without slipping into English.',kp:[
 {n:'"If … then": अगर … तो',t:`${hd('अगर')} if … ${hd('तो')} then. The ${hd('तो')} is nearly always said: ${hd('अगर तुम आओगे, तो हम चलेंगे')} If you come, we'll go.<br>In speech ${hd('अगर')} often drops and only ${hd('तो')} stays: ${hd('बारिश हुई तो नहीं आऊँगा')}.`,
  g:hnBank([['<b>If you come, we\'ll go.</b> (to a friend)','अगर तुम आओगे, तो हम चलेंगे।',['अगर तुम आओगे, लेकिन हम चलेंगे।','तुम आओगे क्योंकि हम चलेंगे।','अगर तुम आए, हम चलते।'],'अगर … तो …'],
   ['<b>If it rains, I won\'t come.</b> (a man)','अगर बारिश हुई, तो मैं नहीं आऊँगा।',['अगर बारिश हुई, तो मैं नहीं आऊँगी।','बारिश हुई क्योंकि मैं नहीं आऊँगा।','अगर बारिश, मैं नहीं आया।'],'A man: आऊँगा.'],
   ['<b>If you are tired, sleep.</b> (to a friend)','अगर तुम थके हो, तो सो जाओ।',['अगर तुम थके हो, लेकिन सो जाओ।','तुम थके हो इसलिए सो।','अगर तुम थके, सोया।'],'तो + command.'],
   ['<b>If you need anything, tell me.</b> (polite)','अगर आपको कुछ चाहिए, तो मुझे बताइए।',['अगर आप कुछ चाहिए, तो मुझे बताइए।','अगर आपको कुछ चाहिए, तो मुझे बताओ।','आपको कुछ चाहिए क्योंकि बताइए।'],'आपको … चाहिए; polite बताइए.'],
   ['<b>If there\'s time, we\'ll eat out.</b>','अगर समय हुआ, तो बाहर खाएँगे।',['अगर समय हुआ, लेकिन बाहर खाएँगे।','समय हुआ इसलिए बाहर खाया।','अगर समय, बाहर खाना।'],'अगर … तो.'],
   ['<b>If Dadi calls, wake me up.</b> (to your brother)','अगर दादी का फ़ोन आए, तो मुझे उठा देना।',['अगर दादी का फ़ोन आए, लेकिन मुझे उठा देना।','दादी का फ़ोन आया क्योंकि उठा दो।','अगर दादी फ़ोन, उठाया।'],'"Dadi\'s phone comes" = Dadi calls.']])},
 {n:'Because, so, but, when',t:`${hd('क्योंकि')} because · ${hd('इसलिए')} so, that's why · ${hd('लेकिन')} or ${hd('पर')} but · ${hd('जब … तब')} when … then.<br>${hd('मैं नहीं आया क्योंकि मैं बीमार था')} I didn't come because I was ill.<br>${hd('मैं बीमार था, इसलिए नहीं आया')} I was ill, so I didn't come.`,
  g:hnBank([[`${hd('मैं नहीं आया ___ मैं बीमार था।')} (because)`,'क्योंकि',['इसलिए','लेकिन','तो'],'Because = क्योंकि.'],
   [`${hd('बारिश हो रही थी, ___ हम घर पर रहे।')} (so)`,'इसलिए',['क्योंकि','अगर','जब'],'So = इसलिए.'],
   [`${hd('खाना अच्छा था, ___ बहुत तीखा था।')} (but)`,'लेकिन',['क्योंकि','इसलिए','अगर'],'But = लेकिन (or पर).'],
   [`${hd('___ मैं छोटा था, तब हम दिल्ली में रहते थे।')} (when)`,'जब',['अगर','क्योंकि','इसलिए'],'When … then = जब … तब.'],
   [`${hd('मैं थक गई थी, ___ जल्दी सो गई।')} (so)`,'इसलिए',['क्योंकि','लेकिन','जब'],'So = इसलिए.'],
   [`${hd('मुझे हिंदी समझ आती है, ___ बोलना मुश्किल है।')} (but)`,'लेकिन',['इसलिए','क्योंकि','तो'],'But = लेकिन.'],
   [`${hd('वह ख़ुश है ___ आज उसका जन्मदिन है।')} (because)`,'क्योंकि',['इसलिए','लेकिन','जब'],'Because = क्योंकि.'],
   [`${hd('जब पापा आएँगे, ___ हम खाना खाएँगे।')} (then)`,'तब',['तो भी','लेकिन','क्योंकि'],'जब … तब (or जब … तो).']])},
 {n:'Two-verb combinations',t:`Hindi often adds a second verb that adds a shade of meaning:<br>${hd('जाना')} = completely, or away: ${hd('सो जाओ')} go to sleep · ${hd('चला गया')} he left.<br>${hd('लेना')} = for yourself: ${hd('खा लो')} eat (up) · ${hd('देना')} = for someone else: ${hd('बता दो')} tell me · ${hd('कर दिया')} done (for you).`,
  g:hnBank([['<b>He left.</b> (went away)','वह चला गया।',['वह चल दिया गया।','वह चला लिया।','वह गया चला।'],'चला गया = went away, left.'],
   ['<b>Go to sleep.</b> (to a child)','सो जाओ।',['सो लो।','सो दो।','सोता जाओ।'],'सो जाना = fall asleep, go to sleep.'],
   ['<b>Eat it up.</b> (to a friend)','खा लो।',['खा दो।','खा जाओ।','खाता लो।'],'खा लेना = eat (it up, for yourself).'],
   ['<b>Tell me.</b> (to a friend)','मुझे बता दो।',['मुझे बता लो।','मुझे बता जाओ।','मुझे बताता दो।'],'बता देना = tell (someone).'],
   ['<b>I\'ve done it.</b> (for you, a man)','मैंने कर दिया।',['मैं कर दिया।','मैंने कर लिया गया।','मैंने कर दी।'],'कर देना; with ने, the verb is masculine by default.'],
   ['<b>The milk boiled over.</b>','दूध उबल गया।',['दूध उबल दिया।','दूध उबल लिया।','दूध उबला दिया।'],'Something that happens on its own: जाना.'],
   ['<b>Sit down.</b> (polite)','बैठ जाइए।',['बैठ दीजिए।','बैठ लीजिए गया।','बैठे जाइए।'],'बैठ जाना = sit down.'],
   ['<b>I understood.</b> (a woman)','मैं समझ गई।',['मैंने समझ गई।','मैं समझ गया।','मैं समझ दी।'],'समझ जाना: no ने, and a woman says गई.']])},
 {n:'Can: सकना',t:`"Can" is stem + ${hd('सकना')}, and ${hd('सकना')} takes the endings: ${hd('मैं हिंदी बोल सकता हूँ')} I can speak Hindi (a man) · ${hd('बोल सकती हूँ')} (a woman) · ${hd('क्या आप आ सकते हैं?')} Can you come? · ${hd('मैं नहीं आ सकता')} I can't come.`,
  g:hnBank([['<b>I can speak Hindi.</b> (a man)','मैं हिंदी बोल सकता हूँ।',['मैं हिंदी बोल सकती हूँ।','मैं हिंदी बोलना सकता हूँ।','मुझे हिंदी बोल सकता है।'],'Stem बोल + सकता हूँ.'],
   ['<b>I can speak Hindi.</b> (a woman)','मैं हिंदी बोल सकती हूँ।',['मैं हिंदी बोल सकता हूँ।','मैं हिंदी बोलती सकती हूँ।','मैं हिंदी बोल सकते हैं।'],'A woman: सकती.'],
   ['<b>Can you come tomorrow?</b> (polite)','क्या आप कल आ सकते हैं?',['क्या आप कल आना सकते हैं?','क्या आप कल आ सकता है?','क्या तुम कल आ सकते हैं?'],'आप: सकते हैं.'],
   ["<b>I can't come.</b> (a man)",'मैं नहीं आ सकता।',['मैं आ नहीं सकती।','मैं नहीं आना सकता।','मुझे नहीं आ सकता।'],'नहीं + stem + सकता.'],
   ['<b>Can you help me?</b> (to a friend)','क्या तुम मेरी मदद कर सकते हो?',['क्या तुम मेरी मदद कर सकते हैं?','क्या तुम मेरा मदद कर सकते हो?','क्या तुम मेरी मदद करना सकते हो?'],'मदद is feminine: मेरी मदद.'],
   ['<b>She can\'t walk fast.</b>','वह तेज़ नहीं चल सकती।',['वह तेज़ नहीं चल सकता।','वह तेज़ नहीं चलती सकती।','उसे तेज़ नहीं चल सकती।'],'She: सकती.'],
   ['<b>We can go on Sunday.</b>','हम रविवार को जा सकते हैं।',['हम रविवार को जा सकता है।','हम रविवार को जाना सकते हैं।','हमें रविवार को जा सकते हैं।'],'हम: सकते हैं.'],
   ['<b>Can I sit here?</b> (a man)','क्या मैं यहाँ बैठ सकता हूँ?',['क्या मैं यहाँ बैठ सकते हैं?','क्या मुझे यहाँ बैठ सकता?','क्या मैं यहाँ बैठना सकता हूँ?'],'मैं: सकता हूँ.']])}]},
// ===== READING =====
{id:'r2',s:'R',n:'R2 Vowel signs',pre:['r1f'],enc:{r1f:.6,r1e:.3},chk:'You read 20 consonant + vowel-sign syllables aloud without hesitating.',kp:[
 matraKP('ā, i and ī',`After a consonant, a vowel becomes a <b>sign</b> (मात्रा) attached to it:<br>${hd('का')} ${rm('kā')} (a stroke after) · ${hd('कि')} ${rm('ki')} · ${hd('की')} ${rm('kī')}.<br>Careful: the short-i sign ${hd('ि')} is written <b>before</b> the consonant, but said after it. ${hd('कि')} is ${rm('ki')}, not ${rm('ik')}.`,[['ा'],['ि'],['ी']],[['ा'],['ि'],['ी']]),
 matraKP('u and ū',`${hd('कु')} ${rm('ku')} (short u: a hook below) · ${hd('कू')} ${rm('kū')} (long ū: the hook turned the other way).<br>With ${hd('र')} they sit beside it: ${hd('रु')} ${rm('ru')}, ${hd('रू')} ${rm('rū')}.`,[['ु'],['ू']],[['ा'],['ि'],['ी'],['ु'],['ू']]),
 matraKP('e, ai, o and au',`${hd('के')} ${rm('ke')} (one stroke on top) · ${hd('कै')} ${rm('kai')} (two strokes) · ${hd('को')} ${rm('ko')} (ा + one stroke) · ${hd('कौ')} ${rm('kau')} (ा + two strokes).`,[['े'],['ै'],['ो'],['ौ']],MATRA.slice(0,9)),
 matraKP('All nine signs, mixed',`All nine signs on random consonants.`,MATRA.slice(0,9),MATRA.slice(0,9),1)]},
{id:'r2b',s:'R',n:'R2b Nasal signs: the dot and the moon',pre:['r2'],enc:{r2:.5},kp:[
 readKP('The dot before a consonant',`The dot ${hd('ं')} above a letter (anusvara) is an <b>n</b> or <b>m</b> sound before the next consonant: ${hd('हिंदी')} ${rm('hindī')}, ${hd('ठंडा')} ${rm('ṭhanḍā')}, ${hd('लंबा')} ${rm('lambā')} (m before p, b, m).<br>At the end of a word it nasalises the vowel: ${hd('में')} ${rm('mẽ')}, ${hd('हैं')} ${rm('haĩ')}, ${hd('नहीं')} ${rm('nahī̃')}.`,HN_ANUS,HN_ANUS),
 readKP('The moon dot: a nasal vowel',`The moon with a dot ${hd('ँ')} (chandrabindu) always means "say this vowel through the nose": ${hd('माँ')} ${rm('mā̃')} mother, ${hd('हाँ')} ${rm('hā̃')} yes, ${hd('हूँ')} ${rm('hū̃')} am. People often write the plain dot instead (${hd('हूं')}); both are read the same.`,HN_CHANDRA,HN_CHANDRA)]},
{id:'r2c',s:'R',n:'R2c Joined letters',pre:['r2'],enc:{r2:.5},kp:[
 ckp('The joined shapes',`Two consonants with no vowel between them join up. Usually the first loses its upright stroke (a "half letter"): ${hd('स्क')} ${rm('sk')}, ${hd('क्य')} ${rm('ky')}. Some change shape: ${hd('प्र')} ${rm('pr')}, ${hd('त्र')} ${rm('tr')}, and a half ${hd('र')} becomes a hook on top of the next letter: ${hd('र्म')} ${rm('rm')}.`,HN_CL,hnClusterItem),
 readKP('Words with joined letters (1)',`Read each word aloud, then choose. You'll meet each word once.`,HN_CONJ1,[...HN_CONJ1,...HN_CONJ2]),
 readKP('Words with joined letters (2)',`More of the same: ${hd('ज्ञ')} is said ${rm('gy')}, ${hd('क्ष')} is ${rm('ksh')}.`,HN_CONJ2,[...HN_CONJ1,...HN_CONJ2])]},
{id:'r2d',s:'R',n:'R2d Whole words and the silent a',pre:['r2b','r2c'],enc:{r2b:.4,r2c:.4,r2:.3},chk:'You read 30 common words aloud, with the silent a dropped, in under 2 minutes.',kp:[
 readKP('The silent final a',`The short ${rm('a')} at the end of a word is not said: ${hd('घर')} is ${rm('ghar')}, not ${rm('ghara')}; ${hd('बात')} is ${rm('bāt')}.`,HN_SILENT,HN_SILENT),
 readKP('The a that drops in the middle',`Often a short ${rm('a')} in the middle drops too, when vowels sit on both sides: ${hd('लड़का')} is ${rm('laṛkā')}, not ${rm('laṛakā')}; ${hd('समझना')} is ${rm('samajhnā')}. You already say it this way, so trust your ear.`,HN_MEDIAL,HN_MEDIAL)]},
{id:'r2e',s:'R',n:'R2e The dot underneath',pre:['r2d'],enc:{r2d:.4},kp:[
 lettersKP('Letters with a dot',`A dot under a letter (नुक़्ता) marks a sound from Urdu, Persian or English: ${hd('ज़')} ${rm('z')} · ${hd('फ़')} ${rm('f')} · ${hd('क़')} ${rm('q')} · ${hd('ख़')} a throaty ${rm('ḵh')} · ${hd('ग़')} a gargled ${rm('ġ')}.<br>People often leave the dot out when writing, and many say ${hd('ज़')} like ${hd('ज')}. You'll still see it in print.`,L_NUK,[...L_NUK,...LS('ज फ क ख ग')]),
 readKP('Words with a dot',`Everyday words: ${hd('ज़रूर')} of course · ${hd('फ़ोन')} phone · ${hd('अख़बार')} newspaper · ${hd('बाज़ार')} market.`,HN_NUKW,HN_NUKW)]},
// ----- R3: vocabulary in small themed lessons; every word is tested twice -----
{id:'r3a',s:'R',n:'R3a Question words',pre:['r2d'],enc:{r2d:.3},kp:[
 vocabKP('Who, what, where…',`${vlist(VW('क्या|क्यों|कहाँ|कब|कौन|कितना|कैसे'))}<br>Most start with ${hd('क')}. You know them by ear: now read them.`,VW('क्या|क्यों|कहाँ|कब|कौन|कितना|कैसे'),HV),
 vocabKP('When and where',`${vlist(VW('अभी|बाद में|कल|आज|हमेशा|कभी-कभी|यहाँ|वहाँ'))}<br>${hd('कल')} is both yesterday and tomorrow: the verb's tense tells you which.`,VW('अभी|बाद में|कल|आज|हमेशा|कभी-कभी|यहाँ|वहाँ'),HV)]},
{id:'r3b',s:'R',n:'R3b Amounts, replies and joining words',pre:['r3a'],enc:{r3a:.2},kp:[
 vocabKP('How much, and everyday replies',`${vlist(VW('बहुत|थोड़ा|सब|कुछ|हाँ|नहीं|ठीक है|शुक्रिया'))}`,VW('बहुत|थोड़ा|सब|कुछ|हाँ|नहीं|ठीक है|शुक्रिया'),HV),
 vocabKP('Joining words',`${vlist(VW('और|लेकिन|भी|इसलिए|क्योंकि|अगर'))}`,VW('और|लेकिन|भी|इसलिए|क्योंकि|अगर'),HV)]},
{id:'r3c',s:'R',n:'R3c People',pre:['r3b'],enc:{r3b:.2},kp:[
 vocabKP('Close family',`${vlist(VW('माँ|पापा|भाई|बहन|बेटा|बेटी'))}`,VW('माँ|पापा|भाई|बहन|बेटा|बेटी'),HV),
 vocabKP('More people',`${vlist(VW('दोस्त|बच्चा|पति|पत्नी|भैया|दीदी|भाभी'))}<br>You call an elder brother ${hd('भैया')} and an elder sister ${hd('दीदी')}, not by name.`,VW('दोस्त|बच्चा|पति|पत्नी|भैया|दीदी|भाभी'),HV)]},
{id:'r3k',s:'R',n:'R3d Relatives',pre:['r3c'],enc:{r3c:.3},kp:[
 vocabKP('Grandparents',`Hindi says which side of the family: ${vlist(VW('दादा|दादी|नाना|नानी'))}<br>Add ${hd('जी')} for respect: ${hd('दादी जी')}.`,VW('दादा|दादी|नाना|नानी'),HV),
 vocabKP('Uncles and aunts',`${vlist(VW('चाचा|चाची|ताऊ|बुआ|मामा|मौसी'))}<br>Father's side: ${hd('चाचा, ताऊ, बुआ')}. Mother's side: ${hd('मामा, मौसी')}.`,VW('चाचा|चाची|ताऊ|बुआ|मामा|मौसी'),HV)]},
{id:'r3d',s:'R',n:'R3e Home and food',pre:['r3k'],enc:{r3k:.2},kp:[
 vocabKP('Around the house',`${vlist(VW('घर|कमरा|रसोई|खिड़की|पानी|दूध'))}`,VW('घर|कमरा|रसोई|खिड़की|पानी|दूध'),HV),
 vocabKP('Food',`${vlist(VW('खाना|चावल|रोटी|सब्ज़ी|दाल|चाय|चीनी|नमक|मिठाई'))}<br>${hd('खाना')} is both "food" and "to eat".`,VW('खाना|चावल|रोटी|सब्ज़ी|दाल|चाय|चीनी|नमक|मिठाई'),HV)]},
{id:'r3e',s:'R',n:'R3f First verbs',pre:['r3d'],enc:{r3d:.2},kp:[
 vocabKP('Doing words (1)',`Verbs are listed ending in ${hd('-ना')} ("to …"): ${vlist(VW('पीना|जाना|आना|सोना|बैठना'))}`,VW('पीना|जाना|आना|सोना|बैठना'),HV),
 vocabKP('Doing words (2)',`${vlist(VW('देना|लेना|बोलना|समझना'))}`,VW('देना|लेना|बोलना|समझना'),HV),
 vocabKP('Liking, needing, knowing',`These work with ${hd('मुझे')} ("to me", C4c): ${vlist(VW('पसंद|चाहिए|पता|याद'))}`,VW('पसंद|चाहिए|पता|याद'),HV)]},
{id:'r3f',s:'R',n:'R3g Describing words',pre:['r3e'],enc:{r3e:.2},kp:[
 vocabKP('Good, big, hot…',`${vlist(VW('अच्छा|बुरा|बड़ा|छोटा|गरम|ठंडा|मीठा'))}`,VW('अच्छा|बुरा|बड़ा|छोटा|गरम|ठंडा|मीठा'),HV),
 vocabKP('Easy, expensive, early…',`${vlist(VW('मुश्किल|आसान|महँगा|सस्ता|जल्दी|देर|नया'))}`,VW('मुश्किल|आसान|महँगा|सस्ता|जल्दी|देर|नया'),HV)]},
{id:'r3g',s:'R',n:'R3h Everyday nouns',pre:['r3a'],enc:{r3a:.1},kp:[
 vocabKP('Body and health',`${vlist(VW('हाथ|आँख|सिर|पेट|दर्द|बुख़ार|दवा'))}`,VW('हाथ|आँख|सिर|पेट|दर्द|बुख़ार|दवा'),HV),
 vocabKP('Time and weather',`${vlist(VW('नाम|काम|रात|दिन|समय|धूप|बारिश|पेड़'))}`,VW('नाम|काम|रात|दिन|समय|धूप|बारिश|पेड़'),HV),
 vocabKP('Out and about',`${vlist(VW('दुकान|शहर|गाँव|सड़क|पैसे|बात|भूख|कुत्ता'))}`,VW('दुकान|शहर|गाँव|सड़क|पैसे|बात|भूख|कुत्ता'),HV)]},
{id:'r3',s:'R',n:'R3 Words to watch',pre:['r3f','r3g'],enc:{r3f:.3,r3g:.3,r3e:.3,r3d:.3,r3k:.3,r3c:.3,r3b:.3,r3a:.3},chk:'You read a short family WhatsApp chat in Hindi script and understand most of it.',kp:[
 {n:'Words to watch',t:`Some words do two jobs. Each comes up once.`,
  g:hnBank([[`What does ${hd('खाना')} mean in ${hd('खाना तैयार है')}?`,'food',['to eat','to cook','a meal time'],'Here it\'s a noun: "the food is ready".'],
   [`What does ${hd('कल')} mean in ${hd('कल मिलेंगे')}?`,'tomorrow',['yesterday','today','later today'],'मिलेंगे is future, so कल = tomorrow.'],
   [`What does ${hd('कल')} mean in ${hd('कल बारिश हुई')}?`,'yesterday',['tomorrow','today','last week'],'हुई is past, so कल = yesterday.'],
   [`What does ${hd('अच्छा')} mean as a reply on its own: "${hd('अच्छा!')}"?`,'I see / okay',['good','clean','bad'],'On its own, अच्छा means "I see", "really?" or "okay".'],
   [`What does ${hd('बस')} mean in ${hd('बस, और नहीं')}?`,"that's enough",['bus','only','sit'],'बस = enough (and also "bus", "only").'],
   [`What does ${hd('पता')} mean in ${hd('अपना पता बताइए')}?`,'address',['known','leaf','father'],'पता = address; मुझे पता है = I know.'],
   [`What does ${hd('जी')} add in ${hd('हाँ जी')}?`,'respect',['a question','doubt','"no"'],'जी after a name or हाँ/नहीं shows respect.'],
   [`What does ${hd('सोना')} mean in ${hd('सोने की अँगूठी')}?`,'gold',['sleeping','sweet','new'],'सोना = gold, and also "to sleep".']])},
 {n:'All the words, mixed',t:`Every word from R3a–R3h, shuffled, both ways.`,g:()=>hnVocabItem(pick(HV),R(0,3),HV)}]},
{id:'r4',s:'R',n:'R4 Graded text',pre:['r3','c2'],enc:{r3:.6,c2:.3},chk:'You read a children\'s story page aloud and say what happened.',kp:[
 {n:'Sentences',t:`Read the whole sentence aloud first, then choose what it means.`,
  g:hnBank([['मैं रोज़ सुबह चाय पीता हूँ।','I drink tea every morning.',['I drank tea this morning.','I never drink tea in the morning.','I make tea every evening.']],
   ['मेरी बहन दिल्ली में रहती है।','My sister lives in Delhi.',['My brother lives in Delhi.','My sister is going to Delhi.','My sister lived in Delhi.']],
   ['आज बहुत गर्मी है।',"It's very hot today.",["It's very cold today.",'It was hot yesterday.','It will rain today.']],
   ['दादी जी मंदिर गई हैं।','Grandma has gone to the temple.',['Grandpa has gone to the temple.','Grandma is coming from the temple.','Grandma is going to the market.']],
   ['बच्चे पार्क में खेल रहे हैं।','The children are playing in the park.',['The children played in the park.','The children are going to the park.','The children are eating in the park.']],
   ['कल हम मामा जी के घर जाएँगे।',"Tomorrow we'll go to Mama ji's house.",["Yesterday we went to Mama ji's house.",'Mama ji will come to our house tomorrow.',"Today we're at Mama ji's house."]],
   ['मुझे आम बहुत पसंद हैं।','I really like mangoes.',["I don't like mangoes.",'I want a mango.','I bought a lot of mangoes.']],
   ['पापा अभी ऑफ़िस में हैं।','Dad is at the office right now.',['Dad has gone to the office.','Dad is coming home now.','Dad was at the office.']],
   ['खाना तैयार है, आ जाओ।',"Food's ready, come.",["Food isn't ready yet.",'Make the food and come.',"Come, let's go out to eat."]],
   ['उसने मुझे एक किताब दी।','He gave me a book.',['I gave him a book.','He bought a book.','He read me a book.']]].map(([h,e,w])=>[`${hd(h)}<br>What does it mean?`,e,w,`${hd(h)} (${rm(hnRom(h))}) = ${e}`]))},
 {n:'Short stories',t:`A few connected sentences. Read it all aloud, then answer.`,
  g:hnBank([['रवि सुबह छह बजे उठता है। वह नहाकर नाश्ता करता है और सात बजे बस से कॉलेज जाता है।','How does Ravi get to college?','By bus',['On foot','By car','By train']],
   ['आज रविवार है। माँ रसोई में पराठे बना रही हैं। पापा अख़बार पढ़ रहे हैं और दादी टीवी देख रही हैं।','What is Dad doing?','Reading the newspaper',['Making parathas','Watching TV','Sleeping']],
   ['मेरा नाम प्रिया है। मैं लंदन में रहती हूँ। मेरे नाना-नानी जयपुर में रहते हैं। हर साल गर्मियों में हम उनसे मिलने जाते हैं।','When does Priya visit her grandparents?','Every summer',['Every winter','Every Diwali','Every month']],
   ['कल बहुत बारिश हुई। सड़कों पर पानी भर गया, इसलिए बच्चे स्कूल नहीं गए।',"Why didn't the children go to school?",'The roads flooded after heavy rain',['They were ill','It was a holiday','The bus broke down']],
   ['चाचा जी की शादी अगले महीने है। पूरा परिवार दिल्ली जाएगा। मुझे नए कपड़े ख़रीदने हैं।','What is happening next month?',"Chacha ji's wedding",["Chacha ji's birthday",'A move to Delhi','A school trip']],
   ['अमित ने दुकान से दूध, ब्रेड और अंडे ख़रीदे, लेकिन चीनी भूल गया।','What did Amit forget?','Sugar',['Milk','Bread','Eggs']]].map(([h,q,a,w])=>[`${hd(h)}<br><b>${q}</b>`,a,w,`${hd(h)}<br>${rm(hnRom(h))}`]))}]},
{id:'r5',s:'R',n:'R5 Real text',pre:['r4','c4'],enc:{r4:.6,c4:.3},chk:'You read and reply to a family WhatsApp message in Hindi script.',kp:[
 {n:'Signs',t:`Signs use formal, Sanskrit-flavoured words you may never hear at home. A handful turn up everywhere.`,
  g:hnBank([['प्रवेश','Entrance',['Exit','Toilets','No entry']],['निकास','Exit',['Entrance','Push','Danger']],['धूम्रपान निषेध','No smoking',['Smoking area','No parking','No entry']],['शौचालय','Toilets',['Kitchen','Waiting room','Ticket office']],['बंद','Closed',['Open','Pull','Free']],['खुला','Open',['Closed','Push','Sale']],['सावधान','Caution',['Welcome','Silence','Exit']],['स्वागत है','Welcome',['Goodbye','Caution','Thank you']],['पीने का पानी','Drinking water',['Hot water','No water','Washroom']],['टिकट घर','Ticket office',['Waiting room','Luggage room','Platform']]].map(([h,e,w])=>[`What does this sign say? ${hd(h)}`,e,w,`${hd(h)} (${rm(hnRom(h))}) = ${e}.`]))},
 {n:'Family messages',t:`Family WhatsApp is short and casual, and often drops the subject and the है. (Some relatives type Hindi in English letters: "khana khaya?". That's the same Hindi.)`,
  g:hnBank([['कब आ रहे हो?','When are you coming?',['Where are you going?','Why did you come?','Are you coming?']],['खाना खाया?','Have you eaten?',['What did you eat?','Make some food.',"I haven't eaten."]],['पहुँच गए?','Did you get there?',['Are you leaving?','When will you arrive?','Where are you?']],['फ़ोन करना','Give me a call',["Don't call",'I called you','Your phone is off']],['जन्मदिन की बहुत-बहुत बधाई!','Many happy returns of your birthday!',['Happy Diwali!','Congratulations on the wedding!','Get well soon!']],['ध्यान रखना','Take care',['Pay attention','Watch the dog','Remember this']],['सब ठीक है?','Is everything okay?',['Everything is fine.','What happened?','Who is there?']],['दादी की तबीयत ठीक नहीं है','Grandma is not well',['Grandma is fine now','Grandma is coming','Grandma called']],['आज रात खाने पर आ जाओ','Come over for dinner tonight',["We're eating out tonight",'Dinner is cancelled','Bring food tonight']],['दिवाली की शुभकामनाएँ','Happy Diwali (best wishes)',['Happy Holi','Happy birthday','Congratulations on the exam']]].map(([h,e,w])=>[`${hd(h)}<br>What does it mean?`,e,w,`${hd(h)} (${rm(hnRom(h))}) = ${e}.`]))},
 {n:'Headlines',t:`Headlines drop the verb or the है: ${hd('पेट्रोल के दाम घटे')} = "petrol prices (have) fallen".`,
  g:hnBank([['दिल्ली में भारी बारिश, कई सड़कें बंद','Heavy rain in Delhi, many roads closed',['Heatwave in Delhi','Delhi roads reopened','Rain expected next week']],['भारत ने ऑस्ट्रेलिया को हराया','India beat Australia',['Australia beat India','India and Australia draw','India to play Australia']],['पेट्रोल के दाम घटे','Petrol prices fall',['Petrol prices rise','Petrol shortage','New petrol pumps']],['स्कूलों में गर्मी की छुट्टियाँ घोषित','Summer holidays announced for schools',['Schools reopen','Exams postponed','New schools built']],['शहर में नई मेट्रो लाइन शुरू','New metro line opens in the city',['Metro line closed','Metro fares rise','Metro strike']],['दिवाली पर बाज़ारों में भीड़','Crowds in the markets at Diwali',['Markets closed for Diwali','Diwali sales fall','Fire in a market']],['ठंड से लोग परेशान','People troubled by the cold',['Cold wave ends','Heat troubles people','People enjoy the cold']],['चुनाव के नतीजे आज','Election results today',['Elections postponed','Voting begins today','Results delayed']]].map(([h,e,w])=>[`${hd(h)}<br>What does the headline say?`,e,w,`${hd(h)} (${rm(hnRom(h))}) = ${e}.`]))}]},
{id:'r6',s:'R',n:'R6 Paragraphs',pre:['r5','c6'],enc:{r5:.6,c6:.3},chk:'You read a short Hindi article and tell a relative what it said.',kp:[
 {n:'Paragraphs',t:`Encyclopedia-style paragraphs. Read it through once for the gist, then answer.`,
  g:()=>{const P=[['भारत की राजधानी नई दिल्ली है। भारत में बहुत सारी भाषाएँ बोली जाती हैं, लेकिन हिंदी सबसे ज़्यादा लोग बोलते हैं।',[['What is the capital of India?','New Delhi',['Mumbai','Kolkata','Jaipur']],['What does it say about Hindi?','More people speak it than any other language in India',['It is the only language in India','It is spoken only in Delhi','Few people speak it']]]],
    ['दिवाली रोशनी का त्योहार है। इस दिन लोग घरों में दीये जलाते हैं, मिठाइयाँ बाँटते हैं और लक्ष्मी जी की पूजा करते हैं।',[['What is Diwali called here?','The festival of lights',['The festival of colours','The harvest festival','The new year']],['What do people share?','Sweets',['Clothes','Money','Flowers']]]],
    ['होली रंगों का त्योहार है। यह मार्च में आती है। लोग एक-दूसरे पर रंग डालते हैं और गुझिया खाते हैं।',[['When is Holi?','In March',['In October','In December','In June']],['What do people eat?','Gujiya',['Ladoos','Jalebis','Kheer']]]],
    ['मेरा नाम अंजलि है। मैं बर्मिंघम में रहती हूँ और नर्स का काम करती हूँ। मेरे पति डॉक्टर हैं। हमारे दो बच्चे हैं, एक बेटा और एक बेटी।',[["What is Anjali's job?",'Nurse',['Doctor','Teacher','Shopkeeper']],['How many children do they have?','Two: a son and a daughter',['Two sons','One daughter','Three children']]]],
    ['आजकल बहुत से लोग गाँव छोड़कर शहरों में काम करने जाते हैं, क्योंकि वहाँ नौकरियाँ ज़्यादा हैं।',[['Why do people move to cities?','There are more jobs there',['Cities are cheaper','The weather is better','Schools are free']]]]];
   const p=pick(P),x=pick(p[1]);return mcq(`${hd(p[0])}<br><b>${x[0]}</b>`,x[1],x[2],[`${rm(hnRom(p[0]))}`])}},
 {n:'Numbers in text',t:`Hindi text mostly uses ordinary digits, but you'll see Devanagari digits too: ${hd('० १ २ ३ ४ ५ ६ ७ ८ ९')}. Numbers are also written as words: ${hd('दस')} 10, ${hd('बीस')} 20, ${hd('सौ')} 100, ${hd('हज़ार')} 1000.`,
  g:()=>{const P=[['दस','10'],['बीस','20'],['तीस','30'],['पचास','50'],['सौ','100'],['हज़ार','1000'],['पाँच','5'],['बारह','12'],['पच्चीस','25'],['चौरासी','84']],p=pick(P);if(Math.random()<.5)return hnQ(`What number is ${hd(p[0])}?`,p[1],P.map(x=>x[1]),[`${hd(p[0])} (${rm(hnRom(p[0]))}) = ${p[1]}.`]);
   const n=R(10,2999),dv=String(n).split('').map(d=>String.fromCodePoint(0x966+ +d)).join('');return num(`What number is ${big(dv,1.5)}?`,n,[`${dv.split('').map((c,i)=>hd(c)+' = '+String(n)[i]).join(', ')}.`])}}]},
// ===== WRITING =====
{id:'w1',s:'W',n:'W1 Handwriting',pre:['r1f'],enc:{r1f:.5},chk:'You write all the consonants and vowels from memory, with the top line, in under 5 minutes.',kp:[
 {n:'Look-alike letters',t:`When you write by hand, write the letter first, then draw the top line (shirorekha) across the whole word. These pairs differ by one stroke or a dot, so it matters which you write: ${HN_LOOK.map(p=>hd(p.join(' / '))).join(' · ')}`,
  g:()=>{const k=pick(Object.keys(CONF).filter(x=>L_ALL.find(y=>y[0]===x))),l=LS(k)[0],o=L_ALL.find(y=>y[0]===CONF[k]);return mcq(`Which letter says ${rm(l[1])} (${l[2]})?`,l[0],[o?o[0]:null,...hnNear(l,L_ALL).map(x=>x[0])].filter((x,i,a)=>x&&x!==l[0]&&a.indexOf(x)===i).slice(0,3),[`${rm(l[1])} = ${hd(l[0])}.${o?` ${hd(o[0])} is ${rm(o[1])}.`:''}`])}},
 {n:'Devanagari digits',t:`${hd('० १ २ ३ ४ ५ ६ ७ ८ ९')} = 0–9. ${hd('१')} and ${hd('९')}, and ${hd('६')} and ${hd('३')}, are easy to mix up.`,
  g:()=>{const n=R(10,2999),dv=String(n).split('').map(d=>String.fromCodePoint(0x966+ +d)).join('');
   const sw=s=>{const a=[...s];const i=R(0,a.length-2);[a[i],a[i+1]]=[a[i+1],a[i]];return a.join('')},rep=s=>{const a=[...s];const i=R(0,a.length-1);a[i]=String.fromCodePoint(0x966+((a[i].codePointAt(0)-0x966+R(1,8))%10));return a.join('')};
   return hnQ(`Write ${n} in Devanagari digits.`,dv,[sw(dv),rep(dv),rep(dv),rep(sw(dv))],[`${String(n).split('').map((d,i)=>d+' = '+hd([...dv][i])).join(', ')}.`])}}]},
{id:'w2',s:'W',n:'W2 Typing',pre:['r2d'],enc:{r2d:.5,r2:.3},chk:'You type a 3-line WhatsApp message to a relative in Hindi script without help.',kp:[
 {n:'Copy-type',t:`Set up a Hindi keyboard (see the Plan page: on the iPhone, Hindi – Transliteration lets you type ${rm('ghar')} and pick ${hd('घर')}). Then type exactly what you see.`,
  g:()=>{const w=pick([...HN_WORDS,...HV.map(x=>x[0])].filter(x=>!/[़ँ]/.test(x)));return txt(`Type this in Hindi: ${big(w,1.3)}`,w,[`${hd(w)} (${rm(hnRom(w))}).`],{loose:true,ph:'type in Hindi'})}},
 {n:'From the sound',t:`Now type the Hindi for a word written in romanisation. Watch the long and short vowels: ${rm('i')} is ${hd('ि')}, ${rm('ī')} is ${hd('ी')}.`,
  g:()=>{const w=pick([...HN_WORDS,...HV.map(x=>x[0])].filter(x=>!/[़ँ]/.test(x)&&!HN_SAY[x]));return txt(`Type in Hindi: ${rm(hnRom(w))}`,w,[`${rm(hnRom(w))} = ${hd(w)}.`],{loose:true,ph:'type in Hindi'})}},
 {n:'From the meaning',t:`Last step: type the Hindi word for an English meaning.`,
  g:()=>{const v=pick(HV.filter(x=>!/[़ँ]/.test(x[0])));return txt(`Type the Hindi for <b>${v[1]}</b>`,v[0],[`${v[1]} = ${hd(v[0])} (${rm(hnRom(v[0]))}).`],{loose:true,ph:'type in Hindi'})}}]},
{id:'l1',s:'L',n:'L1 Sounds',pre:['r1f'],enc:{r1f:.2},chk:'Your family says your ट/त and द/ड sound right.',kp:[
 {n:'The silent a',t:`A short ${rm('a')} at the end of a word is silent, and often one in the middle too. Say each word aloud, then pick how it's said.`,
  g:hnBank([['घर','ghar',['ghara','gar','ghaar']],['कमरा','kamrā',['kamarā','kamra','kmarā']],['समझ','samajh',['samjh','samjha','samajha']],['लड़का','laṛkā',['laṛakā','laṛka','larakā']],['बहन','bahan',['bahana','bahn','behena']],['अपना','apnā',['apanā','apna','apanna']],['करता','kartā',['karatā','karta','kartaa']],['सड़क','saṛak',['saṛaka','saṛk','saṛakā']]].map(([h,r,w])=>[`How is ${hd(h)} said?`,r,w,`${hd(h)} = ${rm(r)}. ${say(h)}`]))},
 {n:"Sounds English doesn't have",t:`<b>Puff or no puff:</b> ${hd('क / ख')}, ${hd('प / फ')}, ${hd('त / थ')}. Hold a hand in front of your mouth: you should feel air only on the second.<br><b>Hard or soft:</b> ${hd('ट')} (tongue curled back) vs ${hd('त')} (tongue on the teeth).<br><b>Breathy:</b> ${hd('भ, ध, घ')} have a breath after the consonant.`,
  g:hnBank([['How is थ pronounced?','A soft t with a puff of air',['Like the "th" in "thin"','Like the "th" in "this"','Like an English t']],['How is ट pronounced?','A t with the tongue curled back',['A t with the tongue on the teeth','Like a d','Like "ch"']],['What makes भ different from ब?','A breath after the b',['It\'s longer','It\'s said through the nose','The lips are rounded']],['How is ड़ pronounced?','A quick flap of the curled-back tongue',['Like an English d','Like an English r','Like "rd"']],['How is फ़ (with a dot) pronounced?','Like an English f',['Like ph in "uphill"','Like p','Like v']],['What makes ख different from क?','A puff of air',['A breath through the nose','It\'s longer','The tongue curls back']],['How is त pronounced?','A t with the tongue against the teeth',['A t with the tongue curled back','Like "th" in "thin"','Like a d']],['How is ऐ usually said in Hindi?','Like the e in "bed", but longer',['Like "eye"','Like "ay" in "day"','Like "ee"']]].map(([q,a,w])=>[q,a,w,a+'.']))},
 {n:'Hear the difference',t:`Press ▶ Play (or Slow) and pick the word you heard. Each pair differs by one sound: a puff, a hard t or d, a long vowel, a nasal, or a doubled letter.`,
  g:()=>{const p=pick(HN_MP),a=Math.random()<.5,w=a?p[0]:p[2];
   return mcq(sayQ(w,'Which word did you hear?'),w,[a?p[2]:p[0],...shuf(HN_MP.filter(x=>x!==p)).slice(0,1).map(x=>x[0])],[`You heard ${hd(w)} (${rm(hnRom(w))}): ${a?p[1]:p[3]}. The other one, ${hd(a?p[2]:p[0])}, means ${a?p[3]:p[1]}.`])}}]},
{id:'l2',s:'L',n:'L2 Slow audio',pre:['l1','c1'],enc:{l1:.5,c1:.4},chk:'You follow a 3-minute slow clip and answer 5 questions about it.',kp:[
 {n:'Short sentences',t:`The clip plays on its own. Listen twice before you look at the options. Use Slow only if you're stuck.`,
  ...(()=>{const gi=s=>mcq(sayQ(s[0],'What was said?'),s[1],s[2],[`${hd(s[0])} = ${s[1]}`]);return {items:HN_L2,cover:1,gi,g:()=>gi(pick(HN_L2))}})()}]},
{id:'w3',s:'W',n:'W3 Dictation',pre:['r3','l2'],enc:{r3:.4,l2:.4,w2:.5},chk:'You write down 10 spoken sentences with at most 1 spelling mistake each.',kp:[
 {n:'Words',t:`Listen, then type the word in Hindi. Watch the short and long vowels (${hd('ि / ी')}, ${hd('ु / ू')}) and the nasal dot.`,
  ...(()=>{const gi=i=>{const w=HN_DICT_W[i];return txt(sayQ([[i%2?'m':'f',w]],'Type what you hear, in Hindi.'),w,[`${hd(w)} (${rm(hnRom(w))}).`],{loose:true,ph:'type in Hindi'})};return {items:HN_DICT_W.map((_,i)=>i),cover:1,gi,g:()=>gi(R(0,HN_DICT_W.length-1))}})()},
 {n:'Short sentences',t:`Whole sentences now. Spaces and punctuation don't count.`,
  ...(()=>{const gi=i=>{const w=HN_DICT_S[i];return txt(sayQ([[i%2?'m':'f',w]],'Type what you hear, in Hindi.'),w,[`${hd(w)} (${rm(hnRom(w))}).`],{loose:true,ph:'type in Hindi'})};return {items:HN_DICT_S.map((_,i)=>i),cover:1,gi,g:()=>gi(R(0,HN_DICT_S.length-1))}})()}]},
{id:'w4',s:'W',n:'W4 Translation',pre:['c3','w2'],enc:{c3:.5,w2:.4},kp:[
 {n:'English → Hindi, generated',t:`Say the Hindi aloud, then choose. Watch the gender endings and ने.`,
  g:()=>asQ(pick([genC1,genC4,genC5t,genC5i])())},
 {n:"Phrases that don't translate word for word",t:`Hindi says many things differently from English. These come up all the time at home.`,
  g:hnBank([['I know Hindi.','मुझे हिंदी आती है।',['मैं हिंदी जानता है।','मेरी हिंदी आता है।','मुझे हिंदी आता हूँ।'],'"Hindi comes to me". (मैं हिंदी जानता हूँ is also right.)'],
   ["I'm feeling cold.",'मुझे ठंड लग रही है।',['मैं ठंड हूँ।','मुझे ठंडा है।','मेरा ठंड लग रहा है।'],'"Cold is striking me". मैं ठंडा हूँ would mean "I am a cold person".'],
   ["I'm getting late.",'मुझे देर हो रही है।',['मैं देर हूँ।','मुझे देर है।','मेरा देर हो रहा है।'],'"Lateness is happening to me".'],
   ['I miss you. (to a friend)','मुझे तुम्हारी याद आती है।',['मैं तुम्हें मिस है।','मुझे तुम याद आता है।','मेरा तुम्हारी याद है।'],'"Your memory comes to me".'],
   ['What happened?','क्या हुआ?',['क्या हो रहा है था?','क्या किया हुआ?','कौन हुआ?'],'हुआ = past of होना.'],
   ['It doesn\'t matter.','कोई बात नहीं।',['कोई बात नहीं है हूँ।','कुछ नहीं बात।','बात कोई है।'],'Also: "no problem", "that\'s okay".'],
   ["I'm full.",'मेरा पेट भर गया।',['मैं भरा हूँ।','मुझे भर गया।','मेरा पेट भरी है।'],'"My stomach has filled". Very useful at a relative\'s table.'],
   ['Get well soon. (to an elder)','जल्दी ठीक हो जाइए।',['जल्दी ठीक हो जाओ।','जल्दी अच्छा हुआ।','जल्दी ठीक होगा।'],'Polite command: हो जाइए.']])},
 {n:'Type the translation',t:`Type it yourself now, in Hindi. A "my / your" with a noun, or an adjective with a noun.`,
  g:()=>{const Pz=[['मेर','my'],['तुम्हार','your (to a friend)'],['हमार','our'],['उसक','his'],['आपक','your (polite)']],N=[['भाई','m','brother'],['बहन','f','sister'],['बेटा','m','son'],['बेटी','f','daughter'],['किताब','f','book'],['घर','m','house'],['कमरा','m','room'],['गाड़ी','f','car']];
   const x=Math.random()<.35?pick([['ठंड','cold'],['बड़','big'],['छोट','small'],['अच्छ','good'],['नय','new']]):pick(Pz),n=pick(N);
   const adj=x[0]==='नय'?(n[1]==='f'?'नई':'नया'):agr(x[0],n[1]),right=`${adj} ${n[0]}`;
   return txt(`Type in Hindi: <b>${x[1]} ${n[2]}</b> (use the Hindi words: ${hd(x[0]==='नय'?'नया':agr(x[0],'m'))}, ${hd(n[0])})`,right,[`${hd(n[0])} is ${GNAME[n[1]]}, so ${hd(adj)}.`,`${hd(right)}.`],{loose:true,ph:'type in Hindi'})}}]},
{id:'w5',s:'W',n:'W5 Fix the mistake',pre:['c5','w4'],enc:{c5:.5,w4:.5},chk:'A relative reads 5 sentences you wrote and finds no grammar mistakes.',kp:[
 {n:'Spot and fix the mistake',t:`Each sentence has <b>one</b> mistake, the kind people who learnt Hindi by ear often make. Pick the corrected version.`,
  g:hnBank([['मैं रोटी खाई।','मैंने रोटी खाई।',['मैं रोटी खाया।','मैंने रोटी खाया।'],'Past tense with an object: मैंने, and the verb agrees with रोटी (feminine).'],
   ['मेरा बहन डॉक्टर है।','मेरी बहन डॉक्टर है।',['मेरे बहन डॉक्टर है।','मेरी बहन डॉक्टर हैं।'],'बहन is feminine: मेरी.'],
   ['आप कहाँ जा रहा है?','आप कहाँ जा रहे हैं?',['आप कहाँ जा रहा हैं?','आप कहाँ जा रहे है?'],'आप takes the plural: रहे हैं.'],
   ['मुझको चाय पसंद हूँ।','मुझे चाय पसंद है।',['मैं चाय पसंद है।','मुझे चाय पसंद हूँ।'],'The thing liked "is": पसंद है.'],
   ['वह कमरा में है।','वह कमरे में है।',['वह कमरा में हैं।','वह कमरों में है।'],'Before में, कमरा becomes कमरे.'],
   ['मैंने घर गया।','मैं घर गया।',['मैंने घर गई।','मुझे घर गया।'],'जाना has no object: no ने.'],
   ['हम कल मिलेगा।','हम कल मिलेंगे।',['हम कल मिलूँगा।','हम कल मिलोगे।'],'हम: -एँगे.'],
   ['यह किताब बहुत अच्छा है।','यह किताब बहुत अच्छी है।',['यह किताब बहुत अच्छे है।','यह किताब बहुत अच्छा हैं।'],'किताब is feminine: अच्छी.']].map(([b,c,w,e])=>[`Which is the corrected sentence? ${hd(b)}`,c,w,e]))}]},
{id:'l3',s:'L',n:'L3 Everyday speech',pre:['l2','c4'],enc:{l2:.6,c4:.4,l1:.3},chk:'You follow the main thread of a 10-minute Hindi video without subtitles.',kp:[
 {n:'Two-person exchanges',t:`Normal speed, two speakers. Listen for the gist: who wants what, when and why. Replay as often as you need.`,
  ...(()=>{const gi=d=>mcq(sayQ(d[0],d[1]),d[2],d[3],[hnScript(d[0])]);return {items:HN_L3,cover:1,gi,g:()=>gi(pick(HN_L3))}})()}]},
{id:'l4',s:'L',n:'L4 News speed',pre:['l3','c5'],enc:{l3:.6,c5:.4},chk:'You follow a 2-minute Hindi news item and tell someone what it was about.',kp:[
 {n:'News items',t:`Formal news Hindi: long sentences and Sanskrit words. Catch the topic and one key fact.`,
  ...(()=>{const gi=n=>mcq(sayQ([['m',n[0]]],n[1]),n[2],n[3],[hd(n[0])]);return {items:HN_L4,cover:1,gi,g:()=>gi(pick(HN_L4))}})()}]},
{id:'l5',s:'L',n:'L5 Family talk',pre:['l4'],enc:{l4:.6,l3:.5},chk:'You follow a family conversation at full speed and join in once or twice.',kp:[
 {n:'Colloquial Hindi',t:`Family speech is fast and casual: ${hd('यार')}, ${hd('अरे')}, ${hd('ना')} at the end of a sentence, ${hd('वो')} for ${hd('वह')}, ${hd('तू')} between close family. Listen for who wants what.`,
  ...(()=>{const gi=d=>mcq(sayQ(d[0],d[1]),d[2],d[3],[hnScript(d[0])]);return {items:HN_L5,cover:1,gi,g:()=>gi(pick(HN_L5))}})()}]},
// ===== SPEAKING =====
{id:'s1',s:'S',n:'S1 Shadowing',pre:['l1'],enc:{l1:.5},chk:"A recording of you shadowing a 30-second clip matches the original's sounds and rhythm.",kp:[
 {n:'Spoken syllables',t:`Rhythm comes from the syllables you actually say, after the silent ${rm('a')} drops out: ${hd('समझना')} = sa-majh-nā (3), ${hd('घर')} = ghar (1). Say the word aloud and count.`,
  g:()=>{const W=[['घर',1,'ghar'],['कमरा',2,'kam-rā'],['लड़का',2,'laṛ-kā'],['समझना',3,'sa-majh-nā'],['बाज़ार',2,'bā-zār'],['खिड़की',2,'khiṛ-kī'],['दरवाज़ा',3,'dar-vā-zā'],['अपना',2,'ap-nā'],['बहन',2,'ba-han'],['सड़क',2,'sa-ṛak'],['नमस्ते',3,'na-mas-te'],['मेहमान',2,'meh-mān'],['रसोई',3,'ra-so-ī'],['शुक्रिया',3,'shuk-ri-yā'],['बोलता',2,'bol-tā']],w=pick(W);
   return num(`Say ${hd(w[0])} aloud. How many syllables do you actually pronounce?`,w[1],[`${w[2]}: ${w[1]}.`])}},
 {n:'Listen, repeat, check',t:`Play the clip, then say it aloud a beat behind the speaker (that's shadowing), <i>then</i> pick what you heard. The options differ by one word, so you have to have caught every word.`,
  g:()=>{const s=pick(HN_S1);return mcq(sayQ([['m',s[0]]],'Shadow it aloud, then choose what you heard.'),s[0],s[1],[`${hd(s[0])} (${rm(hnRom(s[0]))}).`])}}]},
{id:'s2',s:'S',n:'S2 Survival phrases',pre:['s1','c1'],enc:{s1:.3,c1:.4},chk:'You get through a 5-minute call with a grandparent using only Hindi.',kp:[
 {n:'What to say when…',t:`${hd('नमस्ते')} hello (with ${hd('जी')} for elders) · ${hd('आप कैसे हैं?')} how are you? · ${hd('मैं ठीक हूँ')} I'm fine · ${hd('मुझे समझ नहीं आया')} I didn't understand · ${hd('थोड़ा धीरे बोलिए')} a bit slower please · ${hd('इसका मतलब क्या है?')} what does this mean?`,
  g:hnBank([['Greet your grandparents when you arrive.','नमस्ते दादी जी, नमस्ते दादा जी।',['अलविदा दादी जी।','शुक्रिया दादी जी।','दादी, क्या है?'],'नमस्ते + जी for elders. Touching their feet (पैर छूना) usually goes with it.'],
   ['Ask your grandfather how he is.','आप कैसे हैं?',['तुम कैसे हो?','तू कैसा है?','आप कहाँ हैं?'],'Polite: आप कैसे हैं? (To a woman: आप कैसी हैं?)'],
   ['Say you are fine. (a man)','मैं ठीक हूँ।',['मैं ठीक है।','मुझे ठीक हूँ।','मैं ठीक हैं।'],'मैं ठीक हूँ (or just ठीक हूँ).'],
   ["Say you didn't understand.",'मुझे समझ नहीं आया।',['मैं समझ नहीं आया।','मुझे समझ नहीं हूँ।','मेरा समझ नहीं आया।'],"मुझे समझ नहीं आया: \"it didn't come to my understanding\"."],
   ['Ask your aunt to speak a bit slower.','थोड़ा धीरे बोलिए।',['थोड़ा धीरे बोलो।','थोड़ा धीरे बोल।','थोड़ा धीरे बोलता।'],'Polite: बोलिए.'],
   ['Ask what a word means.','इसका मतलब क्या है?',['इसका नाम क्या है?','यह कहाँ है?','इसका क्या हाल है?'],'मतलब = meaning.'],
   ["Say you're learning Hindi. (a woman)",'मैं हिंदी सीख रही हूँ।',['मैं हिंदी सीख रहा हूँ।','मुझे हिंदी सीख रही हूँ।','मैं हिंदी सिखा रही हूँ।'],'A woman: रही.'],
   ['Thank your aunt for the food.','खाना बहुत अच्छा था, मौसी जी।',['खाना बहुत अच्छी थी, मौसी जी।','खाना बहुत अच्छे था, मौसी जी।','खाना बहुत अच्छा थे, मौसी जी।'],'खाना is masculine: अच्छा था. Praising the food is warmer than शुक्रिया.'],
   ['Say goodbye to an elder as you leave. (a man)','अच्छा, चलता हूँ। नमस्ते।',['अच्छा, चलती हूँ। नमस्ते।','जाओ, नमस्ते।','अच्छा, आता था।'],'"I\'m off" = चलता हूँ (a woman: चलती हूँ).'],
   ['Ask your grandmother if she has eaten.','आपने खाना खाया?',['तुमने खाना खाया?','आप खाना खाया?','आपको खाना खाया?'],'Polite + ने: आपने खाना खाया?']])}]},
{id:'s2b',s:'S',n:'S2b Family: who\'s who',pre:['s2','r3k'],enc:{s2:.3,r3k:.5},chk:'You name every relative in a family photo the way you\'d address them.',kp:[
 ckp('Grandparents and father\'s brothers',`Hindi has a word for each relative, and you use it instead of their name, with ${hd('जी')}.<br>${HN_FAM.slice(0,6).map(x=>`${hd(x[0])}: ${x[1]}`).join(' · ')}`,HN_FAM.slice(0,6),(x,k)=>k%2===0?hnQ(`What do you call ${x[1]}?`,x[0],HN_FAM.map(y=>y[0]),[`${x[1]} = ${hd(x[0])}. ${say(x[0])}`]):hnQ(sayQ(x[0],'Who is this?'),x[1],HN_FAM.map(y=>y[1]),[`${hd(x[0])} = ${x[1]}.`])),
 ckp('Aunts and uncles',`${HN_FAM.slice(6,12).map(x=>`${hd(x[0])}: ${x[1]}`).join(' · ')}`,HN_FAM.slice(6,12),(x,k)=>k%2===0?hnQ(`What do you call ${x[1]}?`,x[0],HN_FAM.map(y=>y[0]),[`${x[1]} = ${hd(x[0])}. ${say(x[0])}`]):hnQ(sayQ(x[0],'Who is this?'),x[1],HN_FAM.map(y=>y[1]),[`${hd(x[0])} = ${x[1]}.`])),
 ckp('Mother\'s sister, and your generation',`${HN_FAM.slice(12).map(x=>`${hd(x[0])}: ${x[1]}`).join(' · ')}`,HN_FAM.slice(12),(x,k)=>k%2===0?hnQ(`What do you call ${x[1]}?`,x[0],HN_FAM.map(y=>y[0]),[`${x[1]} = ${hd(x[0])}. ${say(x[0])}`]):hnQ(sayQ(x[0],'Who is this?'),x[1],HN_FAM.map(y=>y[1]),[`${hd(x[0])} = ${x[1]}.`]))]},
{id:'s3',s:'S',n:'S3 Conversion drills',pre:['c2','s2'],enc:{c2:.4,s2:.4},chk:'You convert 20 English sentences to Hindi aloud in under 3 seconds each.',kp:[
 {n:'English in, Hindi out',t:`Read the English and <b>say the Hindi aloud</b> before you look at the options. Speed matters: aim for under 3 seconds.`,
  g:()=>asQ(pick([genC1,genC4,genC4,genC6,genC5i])())},
 {n:'With the past tense',t:`The same drill, with the past tense mixed in. Listen to yourself for ने.`,
  g:()=>asQ(pick([genC5t,genC5i,genC1,genC4])())}]},
{id:'s4',s:'S',n:'S4 Talking about yourself',pre:['s3','c5','c4c'],enc:{s3:.5,c5:.4,c4c:.4},chk:'You talk about yourself to a relative for 3 minutes without switching to English.',kp:[
 {n:'Your life, your family, your plans',t:`These are the sentences relatives will ask you for. Say each aloud first.`,
  g:hnBank([['"I live in London." (a woman)','मैं लंदन में रहती हूँ।',['मैं लंदन में रहता हूँ।','मैं लंदन को रहती हूँ।','मुझे लंदन में रहती है।'],'A woman: रहती.'],
   ['"I was born in England."','मेरा जन्म इंग्लैंड में हुआ।',['मैं जन्म इंग्लैंड में हुआ।','मेरा जन्म इंग्लैंड में हुई।','मेरी जन्म इंग्लैंड में हुआ।'],'जन्म is masculine: मेरा जन्म … हुआ.'],
   ['"I understand Hindi, but I can\'t speak it well." (a man)','मुझे हिंदी समझ आती है, लेकिन मैं अच्छी तरह नहीं बोल सकता।',['मुझे हिंदी समझ आती है, लेकिन मैं अच्छी तरह नहीं बोल सकती।','मैं हिंदी समझ आती है, लेकिन मैं अच्छी तरह नहीं बोल सकता।','मुझे हिंदी समझ आता हूँ, लेकिन मैं अच्छी तरह नहीं बोल सकता।'],'मुझे … समझ आती है; a man: सकता.'],
   ['"I want to talk to my grandmother in Hindi." (a woman)','मैं दादी से हिंदी में बात करना चाहती हूँ।',['मैं दादी को हिंदी में बात करना चाहती हूँ।','मैं दादी से हिंदी में बात करना चाहता हूँ।','मुझे दादी से हिंदी में बात करती हूँ।'],'बात करना takes से (talk with). चाहना = to want.'],
   ['"I work in an office." (a man)','मैं ऑफ़िस में काम करता हूँ।',['मैं ऑफ़िस में काम करती हूँ।','मैं ऑफ़िस को काम करता हूँ।','मुझे ऑफ़िस में काम करता है।'],'A man: करता.'],
   ['"My family is from Punjab."','मेरा परिवार पंजाब से है।',['मेरी परिवार पंजाब से है।','मेरा परिवार पंजाब में से हूँ।','मैं परिवार पंजाब से है।'],'परिवार is masculine: मेरा परिवार.'],
   ['"Yesterday I went to my uncle\'s house." (a woman)','कल मैं चाचा जी के घर गई।',['कल मैंने चाचा जी के घर गई।','कल मैं चाचा जी का घर गई।','कल मैं चाचा जी के घर गया।'],'A woman: गई, no ने; के घर = to the house of.'],
   ['"Next week I will go to India." (a man)','अगले हफ़्ते मैं भारत जाऊँगा।',['अगले हफ़्ते मैं भारत जाऊँगी।','अगले हफ़्ते मैं भारत गया।','अगले हफ़्ते मुझे भारत जाऊँगा।'],'A man: जाऊँगा.'],
   ['"I like cooking."','मुझे खाना बनाना पसंद है।',['मैं खाना बनाना पसंद है।','मुझे खाना बनाती पसंद है।','मुझे खाना बनाना पसंद हूँ।'],'मुझे + "to cook" + पसंद है.'],
   ['"I have one brother and two sisters."','मेरे एक भाई और दो बहनें हैं।',['मुझे एक भाई और दो बहनें हैं।','मैं एक भाई और दो बहनें हूँ।','मेरी एक भाई और दो बहन है।'],'Family: मेरे … हैं.']])}]},
{id:'s5',s:'S',n:'S5 Conversation',pre:['s4','l3'],enc:{s4:.5,l3:.4},chk:'You hold a 15-minute conversation with a relative in Hindi.',kp:[
 {n:'Reply naturally',t:`Someone speaks to you, so answer the way a person would. Answer as a man here; a woman changes the -ा / -ता endings to -ी / -ती.`,
  g:hnBank([['"आप कहाँ से हैं?" (Where are you from?)','मैं लंदन से हूँ।',['मैं लंदन जा रहा हूँ।','लंदन बहुत बड़ा है।','मैं लंदन था।'],'से = from.'],
   ['"खाना खाया?" (Have you eaten?)','हाँ, खा लिया।',['हाँ, खाता हूँ।','हाँ, खाना है।','हाँ, खाऊँगा था।'],'खा लिया = (I) have eaten.'],
   ['"आजकल क्या कर रहे हो?" (What are you up to these days?)','पढ़ाई कर रहा हूँ।',['पढ़ाई किया था।','पढ़ाई करूँगा था।','पढ़ाई कर रहे हो।'],'Ongoing: कर रहा हूँ.'],
   ['"चाय पियोगे?" (Will you have tea?)','हाँ, थोड़ी सी।',['हाँ, पी लिया था।','हाँ, पीता था।','हाँ, पियोगे।'],'थोड़ी सी = just a little (चाय is feminine).'],
   ['"तबीयत कैसी है?" (How are you feeling?)','अब ठीक हूँ, शुक्रिया।',['अब ठीक हो।','अब ठीक थी है।','तबीयत कहाँ है।'],'ठीक हूँ.'],
   ['"कब तक रुकोगे?" (How long will you stay?)','एक हफ़्ते तक।',['एक हफ़्ते से।','एक हफ़्ते में गया।','एक हफ़्ता था।'],'तक = until.'],
   ['"हिंदी कहाँ से सीखी?" (Where did you learn Hindi?)','घर पर, मम्मी-पापा से।',['घर पर, मम्मी-पापा को।','घर में सीखूँगा।','हिंदी बहुत अच्छी है।'],'से = from (a person).'],
   ['"शादी में आ रहे हो ना?" (You\'re coming to the wedding, right?)','हाँ, ज़रूर आऊँगा।',['हाँ, ज़रूर आया।','हाँ, ज़रूर आता था।','हाँ, आ रहे हो।'],'ज़रूर = of course.'],
   ['"दादी को फ़ोन किया?" (Did you call Grandma?)','अभी करता हूँ।',['अभी किया करूँगा।','अभी करती है।','अभी फ़ोन है।'],'अभी करता हूँ = I\'ll do it right now.'],
   ['"कैसा लगा?" (How did you like it?)','बहुत अच्छा लगा।',['बहुत अच्छा लगेगा था।','बहुत अच्छी लगता।','बहुत अच्छा लगो।'],'अच्छा लगा = (I) liked it.']])}]},
{id:'s6',s:'S',n:'S6 Stories & opinions',pre:['s5','l4'],enc:{s5:.5,l4:.4},chk:'You tell a family story for 2 minutes and give your opinion on something, in Hindi.',kp:[
 {n:'Connectors for telling a story',t:`${hd('पहले')} first · ${hd('फिर')} then · ${hd('उसके बाद')} after that · ${hd('अचानक')} suddenly · ${hd('तभी')} just then · ${hd('आख़िर में')} in the end.`,
  g:hnBank([[`${hd('___ मैं तैयार हुआ, फिर नाश्ता किया।')} (first)`,'पहले',['फिर','आख़िर में','अचानक'],'First = पहले.'],
   [`${hd('हमने खाना खाया, ___ फ़िल्म देखी।')} (then)`,'फिर',['पहले','अचानक','क्योंकि'],'Then = फिर.'],
   [`${hd('हम बात कर रहे थे, ___ बिजली चली गई।')} (suddenly)`,'अचानक',['पहले','आख़िर में','इसलिए'],'Suddenly = अचानक.'],
   [`${hd('___ सब घर पहुँच गए।')} (in the end)`,'आख़िर में',['पहले','अचानक','तभी'],'In the end = आख़िर में.'],
   [`${hd('मैं निकलने वाला था, ___ फ़ोन बजा।')} (just then)`,'तभी',['पहले','आख़िर में','इसलिए'],'Just then = तभी.'],
   [`${hd('हम मंदिर गए। ___ बाज़ार गए।')} (after that)`,'उसके बाद',['पहले','अचानक','क्योंकि'],'After that = उसके बाद.']])},
 {n:'Giving your opinion',t:`${hd('मुझे लगता है कि…')} I think that… · ${hd('मेरे ख़याल से')} in my opinion · ${hd('मैं सहमत हूँ')} I agree · ${hd('आप सही हैं')} you're right · ${hd('यह सच है, लेकिन…')} that's true, but… · ${hd('आपको क्या लगता है?')} what do you think?`,
  g:()=>{const P=[['I think that…','मुझे लगता है कि…'],['In my opinion','मेरे ख़याल से'],['I agree','मैं सहमत हूँ'],["I don't agree",'मैं सहमत नहीं हूँ'],["You're right (polite)",'आप सही हैं'],["That's true, but…",'यह सच है, लेकिन…'],['What do you think? (polite)','आपको क्या लगता है?']],p=pick(P);
   return hnQ(`How do you say "${p[0]}"?`,p[1],P.map(x=>x[1]),[`${p[0]} = ${hd(p[1])} (${rm(hnRom(p[1]))}).`])}}]}
];
// lesson size cap: a lesson whose best case is over 20 questions is split into parts (same rule as the Gujarati app).
// Progress on a lesson finished before the split carries over to its new parts.
// v1.3 (user's rule): a lesson only opens once you can read every letter it shows. Measured by generating each lesson's
// questions and mapping every Devanagari character to the script lesson that teaches it (letters R1–R1e, vowel signs R2,
// nasal signs R2b, joined letters R2c, the dot underneath R2e); only the extra prerequisites are listed. Re-measure with
// scratch need2.js after adding words with new letters. T is then re-sorted so every lesson comes after its prerequisites.
const HN_SCRIPT={c1p:['r2b','r2c'],l2:['r2b','r2c'],s2:['r2b','r2c'],
 ...Object.fromEntries('c1 c2 c3 c3b c3c c4 c4b c4c c5 c6 c7 r3a r3b r3d r3e r3f r3g r3 r4 r5 r6 w1 l1 w4 l3 l4 l5 s1 s3 s4 s5 s6'.split(' ').map(id=>[id,['r2e']]))};
for(const t of T)if(HN_SCRIPT[t.id])t.pre=[...new Set([...t.pre,...HN_SCRIPT[t.id]])];
{const done=new Set(),out=[],left=[...T];while(left.length){const i=left.findIndex(t=>t.pre.every(p=>done.has(p)));if(i<0)throw Error('prerequisite cycle');const [t]=left.splice(i,1);out.push(t);done.add(t.id)}T.splice(0,T.length,...out)}
// v1.2: the letter lessons' "mixed" parts became lessons of their own (R1d's flap part too); finished lessons keep them
const TCARRY=[['r1_2','r1_3',1797352270104],['r1b_2','r1b_3',1797352270104],['r1c_2','r1c_3',1797352270104],['r1d_2','r1d_3',1797352270104],['r1d','r1d_2',1797352270104]];
const HN_CAP=20,TSPLIT={},TSPLIT_AT={},HN_PARTS=capSplit(T,HN_CAP,1797351893242,TSPLIT,TSPLIT_AT);
const STR={C:'Core grammar',R:'Reading',W:'Writing',L:'Listening',S:'Speaking'};

// ---------- practice drills (Learn → Optional → Practice hub; nothing recorded) ----------
const HN_TYPE=HV.filter(x=>!/[़ँ]/.test(x[0]));
const DRILLS=lgDrills();
//</core>
document.head.insertAdjacentHTML('beforeend',`<style>.hd{font-size:1.3em;line-height:1.6}.opt .hd,.opt{font-feature-settings:normal}.gsay{display:inline-flex;gap:6px;margin:6px 0;flex-wrap:wrap}.gsay .btn{min-height:40px;padding:6px 14px}.gsay .btn.on{outline:2px solid var(--hi)}.hrom{display:block;font-size:.72em;font-style:italic;opacity:.7;margin-top:2px}</style>`);
// the options and answers are plain Hindi strings: give them the bigger script size too
// until the reading basics (R2d) are done, grammar, listening and speaking options also show the romanisation, so they can be answered by ear.
// Never in Reading or Writing questions or the drills: there the script is what's being tested.
const hnCurId=()=>{if(typeof cur==='undefined'||!cur)return null;if(cur.type==='diag')return cur.order[cur.i];if(cur.id)return cur.id;const it=cur.items&&cur.items[cur.i];return it&&(it.id||it.tid)||null};
const hnHelp=()=>{if(typeof learned==='function'&&learned('r2d'))return false;const t=T.find(x=>x.id===hnCurId());return !!t&&!['R','W'].includes(t.s)};
(()=>{const mo=new MutationObserver(()=>{const help=hnHelp();document.querySelectorAll('#run .opt:not([data-g]),#run .popt:not([data-g]),#run .m:not([data-g])').forEach(e=>{e.dataset.g=1;if(/[ऀ-ॿ]/.test(e.textContent)){e.style.fontSize='1.15em';
  if(help&&e.classList.contains('opt')){const tx=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(tx)e.insertAdjacentHTML('beforeend',`<span class="hrom">${hnRom(tx)}</span>`)}}})});const r=document.getElementById('run');if(r)mo.observe(r,{childList:true,subtree:true})})();
// audio: ▶ Play / Slow buttons; dialogues play line by line
let HN_A=null;
function hnPlay(box,rate){if(HN_A){HN_A.onended=null;HN_A.pause()}const fs=box.dataset.f.split(' ');let i=0;
  const next=()=>{if(i>=fs.length){box.querySelectorAll('.btn').forEach(b=>b.classList.remove('on'));return}const a=new Audio(fs[i++]);a.playbackRate=rate;a.preservesPitch=true;HN_A=a;a.onended=()=>setTimeout(next,450);
    a.onerror=()=>{if(!box.querySelector('.note'))box.insertAdjacentHTML('beforeend','<span class="note"> The audio clip failed to load.</span>')};a.play().catch(()=>{})};next()}
document.addEventListener('click',e=>{const b=e.target.closest('.gsay [data-sp]');if(!b)return;e.preventDefault();e.stopPropagation();const box=b.closest('.gsay');box.querySelectorAll('.btn').forEach(x=>x.classList.toggle('on',x===b));hnPlay(box,+b.dataset.sp)},true);
// a listening question plays its clip once, as soon as it appears; ▶ Play / Slow replay it
const HN_AUTO=new WeakSet();
function hnAuto(){if(typeof cur==='undefined'||!cur||cur.ph==='teach')return;const q=cur.q||(cur.qs&&cur.qs[cur.i])||(cur.items&&cur.items[cur.i]&&cur.items[cur.i].q);if(!q||typeof q!=='object'||HN_AUTO.has(q))return;
  // only the current question counts: lessons and reviews keep earlier questions on the page, so never fall back to their players
  const now=document.querySelector('#run .stp.now');const qel=now?now.querySelector('.q'):[...document.querySelectorAll('#run .q')].find(e=>!e.closest('.ex,.stp.past'));if(!qel)return;
  HN_AUTO.add(q);const box=qel.querySelector('.gsay');if(!box)return;const b=box.querySelector('[data-sp="1"]');if(b)b.classList.add('on');hnPlay(box,1)}
(()=>{const r=document.getElementById('run');if(!r)return;let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(hnAuto,60)}).observe(r,{childList:true,subtree:true})})();
// P plays the current question's clip (when you're not typing)
document.addEventListener('keydown',e=>{if(e.key!=='p'&&e.key!=='P')return;if(e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t.tagName==='INPUT'||t.tagName==='TEXTAREA')return;const b=document.querySelector('#run .stp.now .gsay [data-sp="1"], #run .card .gsay [data-sp="1"]');if(b){e.preventDefault();b.click()}});
// milestones: the Plan table shows live progress
const HN_MS=[['Reading the script',['r1f','r2d','r2e','w1','w2'],'Read any Hindi text aloud and type a message, even where you don\'t understand every word.'],['Grammar you can trust',['c1','c2','c3c','c4b','c4c','c5','s3','w5'],'Say simple present- and past-tense sentences with the right gender endings and ने.'],['Family basics',['r3','r5','s2b','s4','l3'],'Read family messages, name every relative, and talk about your own life for a few minutes.'],['Conversational',['s5','l4','r6','c7'],'Hold a 15-minute conversation with a relative, and follow the news.'],['At home in it',['s6','l5'],'Follow and join family-speed conversation, tell stories and give your opinion.']];
const DAYS=HN_MS.map(([n,ids0,d])=>{const ids=ids0.flatMap(HN_PARTS),row=['',`<b>${n}</b><br><span class="note">${ids0.map(x=>x.toUpperCase()).join(', ')}</span>`,d];Object.defineProperty(row,3,{get(){const k=ids.filter(id=>typeof learned==='function'&&learned(id)).length;return k===ids.length?'✓ reached':`${k} / ${ids.length} skills`}});return row});
