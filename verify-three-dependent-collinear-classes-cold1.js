"use strict";
// Independent exact Cold1 replay of arbitrary effective masks and fixed-residue repairs.
const insist=(x,s)=>{if(!x) throw Error(s||"failed");};
const tuples=(n,p)=>Array.from({length:p**n},(_,u)=>Array.from({length:n},()=>{const v=u%p;u=(u-v)/p;return v;}));
const mod=x=>(x%3+3)%3, dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
const norm=a=>{const f=a.find(x=>x!==0);return f?a.map(x=>mod(f*x)).join(""):"";};
const plane=(a,b)=>new Set(tuples(2,3).map(([s,t])=>norm(a.map((x,i)=>mod(s*x+t*b[i])))).filter(Boolean));
const keyvec=k=>k.split("").map(Number);
const P="100",R="010",Z=["110","120"],O=["001","101"],Q=plane(keyvec(O[0]),keyvec(O[1]));
const L=[...Q].find(x=>![P,...O].includes(x));
const ZL=Z.map(z=>plane(keyvec(z),keyvec(L)));
const YL=O.map((_,i)=>new Set([...Q,...plane(keyvec(R),keyvec(O[1-i]))].filter(x=>![P,R,O[1-i]].includes(x))));
const rows=[...Z,...O], domains=[...ZL,...YL];
const tags=[...new Set(domains.flatMap(d=>[...d]))];insist(tags.length===9&&domains.every(d=>d.size===4),"incidence sets");
const ii=x=>tags.indexOf(x), bit=x=>1<<ii(x), pop=x=>x?1+pop(x&(x-1)):0;
const pairs=Z.map(z=>O.map(y=>[...plane(keyvec(z),keyvec(y))].filter(x=>tags.includes(x)).reduce((a,x)=>a|bit(x),0)));
function masksGeneral(allow){
 const mults=Array.from({length:1<<tags.length},(_,j)=>j).filter(x=>pop(x)<=2&&allow(x));
 let tried=0,accepted=0;
 for(const mask of mults){
  const cs=domains.map((d,r)=>{const u=[...d],res=[];
   for(let n=1;n<16;n++){const selected=u.filter((_,i)=>n>>i&1);
    if(selected.some(x=>rows.includes(x)&&!(mask&bit(x)))) continue;
    // A sole tagged point cannot support the row if it is the row's own point OR has only one B slot.
    if(selected.length===1&&(selected[0]===rows[r]||!(mask&bit(selected[0]))))continue;
    res.push(selected.reduce((a,x)=>a|bit(x),0));}return res;});
  let solutions=0;
  for(const a of cs[0])for(const b of cs[1])for(const c of cs[2])for(const d of cs[3]){
   tried++;const s=[a,b,c,d];
   const ok=Z.every((_,i)=>O.every((_,j)=>{const dead=pairs[i][j],e=s[i],f=s[2+j],l=e&~dead,r=f&~dead;
    return l!==0 && (!r||(r===l&&(e!==l||f!==r)));}));
   if(ok)solutions++;}insist(solutions===0,"surviving support mask "+mask);accepted+=solutions;
 }return [mults.length,tried,accepted];
}
const all=masksGeneral(()=>true);
const profiles=[...new Set(tuples(3,3).map(norm))].filter(x=>x&&x!=="100");
const phases=tuples(3,3).filter(a=>a[0]===1);let families=0,maxBest=0;
function walkers(a,start){let b=4;for(const f of phases){const n=a.filter(v=>dot(v,f)===0).length;b=Math.min(b,n);}insist(b<=1);maxBest=Math.max(b,maxBest);families++;
 if(a.length<4)for(let u=start;u<profiles.length;u++)walkers([...a,keyvec(profiles[u])],u);}
walkers([],0);
const eg=(a,b)=>{if(!b)return [a,1,0];let [g,x,y]=eg(b,a%b);return [g,y,x-Math.floor(a/b)*y];};
function bez(c){let g=0,u=[];for(const v of c){const [h,x,y]=eg(g,v);g=h;u=u.map(j=>j*x).concat(y);}return [g,u];}
const md=(x,n)=>(x%n+n)%n;let tests=0,gcdDrop=0;
for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(let c=0;c<=9;c++){
 const raw=[a,b,c].filter(x=>x);const g=bez(raw)[0];if(g>1)gcdDrop++;
 const v=raw.map(x=>x/g),[one,u]=bez(v),n=v.reduce((a,b)=>a+b,0);insist(one===1);
 for(let T=-9;T<=9;T++){// T is the prescribed right side in thirds
  const j=n+md(T-n,3);insist(j<=2*n);const delta=(T-j)/3, den=3*n;
  const nums=u.map(x=>j+den*delta*x);
  insist(nums.every(w=>{let v=md(w,den);return 3*v>=den&&3*v<=2*den;}));
  insist(nums.reduce((a,x,i)=>a+x*v[i],0)===n*T);
  tests++;
 }}
for(let n=2;n<=8;n++){let vals=new Set([0]);for(let i=0;i<n;i++)vals=new Set([...vals].flatMap(s=>[mod(s+1),mod(s-1)]));insist(vals.size===3);}
console.log(JSON.stringify({all,singletonFixtures:families,worstBest:maxBest,phaseTests:tests,nonprimitiveBlocks:gcdDrop}));
