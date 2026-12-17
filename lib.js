// Shared builders and grading. Loaded before a course file; the course's core uses these.
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const B=(n,w)=>{const md=2**w;n=((n%md)+md)%md;return n.toString(2).padStart(w,'0')};
const H=(n,w=1)=>n.toString(16).toUpperCase().padStart(w,'0');
const m=s=>`<span class="m">${s}</span>`;
const nib=s=>s.replace(/\B(?=(\d{4})+(?!\d))/g,' ');
const sv=(n,w)=>{const v=n&(2**w-1);return v>=2**(w-1)?v-2**w:v};
const rd=(x,d)=>Math.round(x*10**d)/10**d;
const inv=s=>s.replace(/./g,c=>c==='1'?'0':'1');
const fF=hz=>hz>=1e6?`${+(hz/1e6).toFixed(4)} MHz`:hz>=1e3?`${+(hz/1e3).toFixed(4)} kHz`:`${+hz.toFixed(4)} Hz`;
const grid=rows=>`<pre>${rows.map(([l,v])=>l.padEnd(7)+v.split('').join(' ')).join('\n')}</pre>`;

const num=(q,ans,steps,o={})=>({q,kind:'dec',ans,steps,show:String(o.showAs??ans),...o});
const bits=(q,ans,steps,o={})=>({q,kind:'bin',ans,steps,show:ans,...o});
const hexq=(q,ans,steps,o={})=>({q,kind:'hex',ans,steps,show:'0x'+ans,...o});
const txt=(q,ans,steps,o={})=>({q,kind:'txt',ans,steps,show:ans,...o});
const mcq=(q,c,wrong,steps,o={})=>{const ch=shuf([c,...wrong]);return {q,kind:'mcq',ch,ans:ch.indexOf(c),steps,show:c,...o}};
const bank=items=>()=>{const it=pick(items);return mcq(it[0],it[1],it[2],[it[3]])};
const P=(label,kind,ans,o={})=>({label,kind,ans,show:kind==='hex'?'0x'+ans:String(ans),...o});
const multi=(q,parts,steps,o={})=>({q,kind:'multi',parts,steps,show:parts.map(p=>p.label+' '+p.show).join('   '),...o});

function ok1(q,raw){
  if(q.kind==='mcq')return raw!==''&&raw!=null&&Number(raw)===q.ans;
  if(q.kind==='txt'&&q.loose){const n=x=>String(x??'').normalize('NFC').replace(/[\s?!.,।'"\u200b-\u200d]/g,'');return !!n(raw)&&n(raw)===n(q.ans)}
  if(q.kind==='txt'&&q.exact)return String(raw??'').trim().replace(/^["']|["']$/g,'')===String(q.ans);
  let s=String(raw??'').trim().replace(/(₂|₁₆|₁₀)$/,'').normalize('NFKC').replace(/[−–—]/g,'-').replace(/[\s_\u200b\u00a0]/g,'').replace(/(₂|₁₆|₁₀|\((2|16|10)\))$/,'').replace(/\.$/,'');
  if(!s)return false;
  if(q.kind==='bin'){s=s.replace(/^0b/i,'').replace(/b$/i,'');if(!/^[01]+$/.test(s))return false;return q.w?s===q.ans:parseInt(s,2)===parseInt(q.ans,2)}
  if(q.kind==='hex'){s=s.replace(/^0x/i,'').replace(/h$/i,'');if(!/^[0-9a-f]+$/i.test(s))return false;return parseInt(s,16)===parseInt(q.ans,16)}
  if(q.kind==='txt')return s.toUpperCase()===String(q.ans).replace(/\s/g,'').toUpperCase();
  s=s.replace(/,/g,'');if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s))return false;const v=+s;
  if(q.dp!=null)return Math.abs(v-q.ans)<=.5*10**-q.dp*(1+1e-6)+1e-12;
  return Math.abs(v-q.ans)<=(q.tol||0)*Math.abs(q.ans)+1e-9;
}
function grade(q,raw){if(q.kind==='multi'){const r=q.parts.map((p,i)=>ok1(p,(raw||[])[i]));return {ok:r.every(Boolean),parts:r}}return {ok:ok1(q,raw)}}

const VZ={};

// Lesson size cap: split any topic whose best case (items × cover per coverage part, 2 per "two right in a row" part) is
// over `cap` into the fewest lessons of ≤ cap, as evenly as possible, keeping parts in order. The first lesson keeps the
// topic's id (so progress stays with it); later ones get id_2, id_3… Anything built on the topic now builds on its last
// lesson. A part marked mix:true (not the first) makes every part of its topic a lesson of its own. TS/TA (the course's TSPLIT/TSPLIT_AT) record the new ids so the engine copies over progress made before `at`.
function capSplit(T,cap,at,TS,TA){const cost=k=>{const it=k.items||(k.g&&k.g.items);return it?it.length*(k.cover??(k.g&&k.g.cover)??2):2},last={};
 // a single coverage part over the cap is first cut into equal runs of its items, e.g. 12 letter pairs → 6 + 6
 const cut=k=>{const it=k.items,cv=k.cover??2;if(!it||!k.gi||it.length*cv<=cap)return [k];const m=Math.ceil(it.length*cv/cap),sz=Math.ceil(it.length/m),out=[];
   for(let j=0;j<it.length;j+=sz){const sub=it.slice(j,j+sz);out.push({...k,n:`${k.n} (${out.length+1} of ${m})`,items:sub,g:()=>k.gi(pick(sub),R(0,cv))})}return out};
 for(let i=0;i<T.length;i++){let t=T[i];if(t.kp.some(k=>cost(k)>cap)){t=T[i]={...t,kp0:t.kp0||t.kp.length,kp:t.kp.flatMap(cut)}}const c=t.kp.map(cost),sep=t.kp.some((k,j)=>j&&k.mix);if(!sep&&c.reduce((a,b)=>a+b,0)<=cap)continue;
  // a topic with a "mixed" part (all its items shuffled together) gets one lesson per part
  let best=sep?{r:c.map((_,j)=>j+1)}:null;for(let n=2;n<=c.length&&!best;n++){const go=(j,left,cur)=>{if(left===1){const r=[...cur,c.length];const sz=r.map((e,x)=>c.slice(x?r[x-1]:0,e).reduce((a,b)=>a+b,0));
     if(Math.max(...sz)<=cap&&(!best||Math.max(...sz)<best.m))best={r,m:Math.max(...sz)};return}for(let e=j+1;e<=c.length-left+1;e++)go(e,left-1,[...cur,e])};go(0,n,[])}
  if(!best)continue;const parts=best.r.map((e,x)=>t.kp.slice(x?best.r[x-1]:0,e)),ids=parts.map((_,x)=>x?t.id+'_'+(x+1):t.id);
  // encompassing weight of a later piece on an earlier one = the share of the earlier piece's items it practises
  // (a mixed piece holding all the letters → 1, a piece with different letters → 0). Pieces without item lists: .5 on the one before, as before.
  const its=kp=>{const a=kp.map(k=>k.items||(k.g&&k.g.items));return a.every(Boolean)?new Set(a.flat().map(v=>JSON.stringify(v))):null},IT=parts.map(its);
  const encOf=x=>{const e={};for(let y=0;y<x;y++){if(IT[x]&&IT[y]){const f=[...IT[y]].filter(v=>IT[x].has(v)).length/IT[y].size;if(f>=.05)e[ids[y]]=Math.round(f*100)/100}else if(y===x-1)e[ids[y]]=.5}return e};
  const L=parts.map((kp,x)=>({...t,id:ids[x],n:t.n+' · '+kp[0].n,kp,pre:x?[ids[x-1]]:t.pre,_in:!!x,enc:x?encOf(x):t.enc,chk:x===parts.length-1?t.chk:undefined,kp0:x?undefined:t.kp0||t.kp.length}));
  T.splice(i,1,...L);i+=L.length-1;last[t.id]=ids[ids.length-1];TS[t.id]=ids.slice(1);TA[t.id]=at}
 const m=id=>last[id]||id;for(const t of T){if(t._in){delete t._in;continue}t.pre=t.pre.map(m);const e={};for(const[k,v]of Object.entries(t.enc||{}))e[m(k)]=Math.max(e[m(k)]||0,v);t.enc=e}
 return id=>[id,...(TS[id]||[])]}
