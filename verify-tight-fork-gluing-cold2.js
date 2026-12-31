'use strict';
// Independent Cold2 finite incidence and support audit; run: node FILE.js
const assert=(p,msg)=>{if(!p)throw Error(msg);};
const F=[0,1,2], f=n=>(n%3+3)%3;
const vectors=F.flatMap(x=>F.flatMap(y=>F.map(z=>[x,y,z])));
const norm=v=>{let s=v.find(t=>t);return s?v.map(x=>f(x*s)).join(''):'000';};
const pg=[...new Set(vectors.map(norm))].filter(t=>t!=='000');
const v=t=>Array.from(t,Number), dot=(a,b)=>f(v(a).reduce((s,x,i)=>s+x*v(b)[i],0));
const kernels=t=>pg.filter(x=>dot(x,t)===0);
const line=(a,b)=>{let g=kernels(a).filter(x=>dot(x,b)===0);assert(g.length===1,'line');return kernels(g[0]);};
const set=(a)=>[...new Set(a)].sort(), eq=(a,b)=>set(a).join(',')===set(b).join(',');
const intersect=(a,b)=>a.filter(x=>b.includes(x)), minus=(a,b)=>a.filter(x=>!b.includes(x));
const subsets=a=>a.reduce((l,x)=>l.concat(l.map(v=>v.concat(x))),[[]]);
const p='100',r='010',q='001',u='101',S=line(p,r),Q=line(q,u);
const [L]=minus(Q,[p,q,u]),Z=minus(S,[p,r]).sort(),O=[q,u];
const M=O.map(y=>Z.map(z=>intersect(line(z,L),line(r,O.find(x=>x!==y)))[0]));
const data=Z.concat(O,[L],...M);
assert(eq(data,'110 120 001 101 102 121 111 011 012'.split(' ')),'distinct tags');
const P=Z.map(z=>line(z,L)).concat(O.map(y=>minus(set(Q.concat(line(r,O.find(x=>x!==y)))),[p,r,O.find(x=>x!==y)])));
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 let dead=line(Z[i],O[j]);
 assert(eq(intersect(P[i],dead),[Z[i]])&&eq(intersect(P[2+j],dead),[O[j],M[j][1-i]]),'live table');}
function gram(j){
 const basis=[L,...M[j]],rows=[...Z,O[j]];
 const comb=c=>norm([0,1,2].map(i=>f(c.reduce((s,ci,k)=>s+ci*v(basis[k])[i],0))));
 assert(vectors.filter(c=>comb(c)==='000').length===1,'basis reduces independently');
 let cs=rows.map(t=>{let x=vectors.filter(c=>comb(c)===t);assert(x.length===2,'opposite');return x[0];});
 let g=vectors.filter(([h,j,k])=>cs.every(([x,y,z])=>f(x*x+y*y+z*z+2*(h*x*y+j*x*z+k*y*z))===1));
 assert(g.length===1,'Gram equations uniquely invertible mod 3');
 let [h,i,k]=g[0],det=f(1+2*h*i*k-h*h-i*i-k*k);
 assert(det!==0,'physical rank gap');return [g[0].join(''),det];}
const gs=[gram(0),gram(1)];let masks=0,survive=0,blocked=0,glued=0;
const forks=new Map, goodCounts=new Set;
for(const R of subsets(data).filter(a=>a.length<=2))for(const H of [null,...minus(R,Z)]){
 masks++;let cap=t=>{if(data.slice(0,4).includes(t))return H===t?2:R.includes(t)?1:0;return R.includes(t)?2:1;};
 let choices=P.map(group=>subsets(group).filter(s=>s.every(t=>cap(t)>0)&&s.reduce((a,t)=>a+cap(t),0)>=2));
 function rec(T){let n=T.length;if(n!==4){for(let c of choices[n])rec([...T,c]);return;}
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){let dl=line(Z[i],O[j]);let z=minus(T[i],dl),y=minus(T[2+j],dl);
 if(!z.length||y.length&&(!eq(z,y)||(eq(z,T[i])&&eq(y,T[2+j]))))return;}
 survive++;
 for(let j=0;j<2;j++){let cols=[L,...M[j]];if(!intersect(cols,R).length&&eq(T[0].concat(T[1],T[2+j]),cols)){blocked++;return;}}
 assert(O.includes(H)&&eq(T[data.indexOf(H)],[H]),'dependent outsider');
 let o=O.find(y=>y!==H);let K=set([...Z,o,...T[0],...T[1],...T[data.indexOf(o)]]);
 assert(K.length===6&&!intersect(K,[p,r,H]).length,'disjoint gadget');
 let good=pg.filter(c=>{let dead=intersect(K,kernels(c));return dead.length<=1&&!intersect(dead,R).length;});
 assert(good.length>0,'good covector');goodCounts.add(good.length);
 let id=K.join('/')+' via '+good[0];forks.set(id,(forks.get(id)||0)+1);glued++;}
 rec([]);}
assert([masks,survive,blocked,glued].join('/')==='109/24/12/12','census');
console.log(JSON.stringify({masks,survive,blocked,glued,grams:gs,goodCounts:[...goodCounts].sort(),forks:Object.fromEntries(forks)}));
