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
