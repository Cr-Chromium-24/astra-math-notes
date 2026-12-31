'use strict';
// Exact common-target and crossed-target incidence and degree-two support relaxation.
// No external packages. Field elements are 0,1,2, indexed points are projective.
const ok=(x,m)=>{if(!x)throw Error(m)}, pc=m=>{let n=0;while(m){n++;m&=m-1}return n};
const tags=['110','120','001','101','102','121','111','011','012'];
const p='100', r='010', norm=v=>v.map(a=>a*v.find(t=>t)%3).join('');
const line=(a,b)=>{ok(a!==b,'line rank');return [a,b,...[1,2].map(k=>norm([...a].map((x,j)=>(+x+k*(+b[j]))%3)))].sort()};
const meet=(a,b)=>a.filter(x=>b.includes(x));
const eq=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
const kMask=I=>I.reduce((m,i)=>m|(1<<i),0), on=(m,i)=>!!(m&(1<<i)), all=Array.from({length:512},(_,m)=>m);
const plane=[tags[0],tags[1],p,r], Q=[p,tags[2],tags[3],tags[4]];
ok(eq(line(tags[0],tags[1]),plane)&&eq(line(p,tags[2]),Q),'canonical planes');
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const z=tags[i],y=tags[2+j],u=tags[3-j],L=tags[4], M=tags[5+2*j+i], N=tags[5+2*j+1-i];
 ok(eq(meet(line(z,L),line(r,u)),[M])&&eq(meet(line(z,y),line(r,u)),[N]),'cross index');
 ok(eq(line(z,L),[z,L,tags[5+i],tags[7+i]]),'z supports');
 ok(eq(meet(line(z,y),[y,L,M,N]),[y,N]),'y dead');
}
function cap(h){const A=[p,r,...tags.filter((_,i)=>on(h,i))];return A.every((x,i)=>A.every((y,j)=>j<=i||A.filter(t=>line(x,y).includes(t)).length<=2))}
function isBlock(S){for(let n=0;n<27;n++){const v=n.toString(3).padStart(3,'0');if(S.every(t=>[...t].reduce((s,x,j)=>s+(+x)*(+v[j]),0)%3))return false}return true}
for(let j=0;j<2;j++){const S=[tags[0],tags[1],tags[2+j],tags[4],tags[5+2*j],tags[6+2*j]];ok(isBlock(S)&&S.every((t,k)=>!isBlock(S.filter((_,i)=>i!==k))),'rank-three minimal six fork')}
const count=[0,0], pre=[0,0], rejected=[0,0];
for(const m of all.filter(m=>pc(m)<=2))for(const h of all.filter(h=>(h&~m)===0 && !(h&3))){
 // p and r are heavy, the two other pencil rows cannot be heavy.
 // m: additional repeated points among the nine tags. h: those which are heavy.
 const small=(h===0), inCap=cap(m);if(!small&&!inCap)continue;
 if(small)count[0]++;if(inCap)count[1]++;
 // Multiplicity bound for B slots, truncated at 2 FOR THE DEGREE TEST ONLY.
 const c=tags.map((_,i)=>Math.min(2,(i<4?0:1)+(on(m,i)?1:0)+(on(h,i)?1:0)));
 const sz=s=>c.reduce((n,v,i)=>n+(on(s,i)?v:0),0);
 const cand=I=>all.filter(s=>(s&~kMask(I))===0&&sz(s)>=2&&c.every((x,i)=>x||!on(s,i)));
 const D=[[0,4,5,7],[1,4,6,8],[2,4,5,6],[3,4,7,8]].map(cand);
 for(const z0 of D[0])for(const z1 of D[1])for(const q of D[2])for(const u of D[3]){
  const T=[z0,z1,q,u];let possible=true;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const Z=T[i]&~(1<<i),Y=T[2+j]&~kMask([2+j,5+2*j+1-i]);
    if (!Z || (Y && Z!==Y) || (Y && Z===T[i] && Y===T[j+2]))possible=false;
  }
  if(!possible)continue;
  if(small)pre[0]++;if(inCap)pre[1]++;
  // Six-point physical rank gap: use only if all of L,M0,M1 are globally simple,
  // hence AT MOST ONE genuine B slot each, and all three actually occur.
  let physicalGap=false;
  for(let j=0;j<2;j++){
    const cols=kMask([4,5+2*j,6+2*j]);
    if(!(m&cols) && (T[0]|T[1]|T[2+j])===cols)physicalGap=true;
  }
  if(!physicalGap)throw Error('unexpected surviving relaxation: '+[m,h,...T]);
  if(small)rejected[0]++;if(inCap)rejected[1]++;
 }
}
console.log('two-heavy-on-pencil mask pairs by hypothesis [at most two heavy; cap]',count.join(','));
console.log('compatible supports before physical gap:',pre.join(','),'then rejected:',rejected.join(','));
console.log('all true-space tables and both minimal six-point forks verified. PASS');
