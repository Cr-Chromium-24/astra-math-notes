'use strict';
// Exact finite checks for the list with omissions 135,236,456.
// Run: node verify-520159-full-exclusion.js
// All masks are integer bitsets. Hue i has value 2^(i-1).
// A central graph uses bit k for H[k] in the order below.
// Each predicate is a necessary condition, not a realizability test.
const HUMAN=x=>console.log(JSON.stringify(x));
function check(x,msg){if(!x)throw Error(msg);}

const C=63, lbl=s=>[...String(s)].reduce((x,a)=>x|1<<(a-1),0), str=x=>'123456'.split('').filter(a=>x>>a-1&1).join('');
const V=[1,2,4,8,16,32], bits=Array.from({length:64},(_,s)=>V.filter(v=>s&v)), n=s=>bits[s].length, one=s=>s&&!(s&s-1);
const H='12 13 14 15 23 24 26 35 36 45 46 56'.split(' ').map(lbl), U=['123','145','246','356'].map(lbl), L=[...V,...H,...U];
const miss=['135','236','456'].map(lbl), ids=Array.from({length:H.length},(_,i)=>i), sub=(x,y)=>!(x&~y), mate=x=>bits[x].reduce((u,v)=>u|32/v,0);
const legal=Array.from({length:64},(_,s)=>n(s)===3&&!miss.includes(s));
const D=Array.from({length:64},()=>new Uint8Array(64)), O=Array.from({length:64},()=>new Uint8Array(64));
const ok=Array.from({length:64},()=>new Uint16Array(64)), tab=Array.from({length:64},()=>new Array(64)); 
for(let x of L)for(let y of L)if(!(x&y)){
 for(let a of V)if(bits[y].some(b=>bits[x].every(c=>legal[a|b|c])))D[x][y]|=a;
}
for(let x of L)for(let y of L)if(!(x&y)){
 const z=O[x][y]=D[x][y]&D[y][x]&~(x|y);
 if(!z||bits[x].some(a=>!(D[y][a]&z))||bits[y].some(a=>!(D[x][a]&z)))continue;
 const t=tab[x][y]=Array.from({length:H.length},()=>new Uint8Array(64));
 for(let k of ids)for(let a of bits[x])for(let b of bits[y])if(sub(H[k],D[a][b])&&(z&D[a][b])){ok[x][y]|=1<<k;for(let v=1;v<=C;v++)if(v&a)t[k][v]|=b;}
}
function reach(i,g){let h=i;do{i=h;for(let k of ids)if((g>>k&1)&&(H[k]&i))h|=H[k];}while(i!==h);return h;}
function turns(s,g){
 let T=0;for(let a of bits[s]){
 let [u,v]=U.filter(w=>a&w),A=0,B=0,t=g;
 for(let k of ids)if((g>>k&1)&&(H[k]&a)){t^=1<<k;if(sub(H[k],u))A|=a^H[k];else B|=a^H[k];}
 if(reach(A,t)&B)T|=a;
 }return T;
}
function wheel(w,j){for(let a of bits[w[0]]){let b=a;for(let i=0;i<6&&b;i++)b=tab[w[i]][w[(i+1)%6]][j][b];if(a&b)return true;}return false;}
function avoidance(w){let r=0;for(let k of ids)if(w.some(x=>!(x&H[k])))r|=1<<k;return r;}

// Keep only the least cyclic representative of each word. The cached
// table depends on the support and allowable row graph. Each entry
// separately records which central edges have complete wheels.
const states=[],cache=new Map();
for(let g=1;g<1<<H.length;g++){
 const G=ids.filter(k=>g>>k&1), s=G.reduce((s,k)=>s|H[k],0);
 if(G.length<n(s)||reach(s&-s,g)!==s)continue;
 const T=turns(s,g);if(!T)continue;
 const K=L.filter(x=>!one(x)||!(s&x)),A={};
 for(let x of K)A[x]=K.filter(y=>sub(g,ok[x][y])&&bits[x].every(a=>s&D[y][a])&&bits[y].every(b=>s&D[x][b]));
 let key=s+':'+K.map(x=>A[x].join('.')).join(';');
 if(!cache.has(key)){
 let w=[],words=[];
 function step(i,allowed){
 if(i<6){
 for(let x of i?A[w[i-1]]:K)if(!i||x>=w[0]&&(i<5||A[x].includes(w[0]))){w.push(x);step(i+1,i?allowed&ok[w[i-1]][x]:allowed);w.pop();}
 return;
 }
 let t=[],f=0,m=0,a=0;
 for(let j=0;j<3;j++){
 let q=s;for(let r of [j,j+3])q&=D[w[r]][w[(r+1)%6]]&D[w[r]][w[(r+5)%6]];
 if(!q)return;t.push(q);if(one(q))f|=q;
 }
 for(let x of w)m|=x;if(m&f)return;
 for(let j=1;j<6;j++)if(w[j]===w[0])for(let k=1;k<6;k++){let d=w[(j+k)%6]-w[k];if(d<0)return;if(d>0)break;}
 a=(w[0]&w[2]&w[4])|(w[1]&w[3]&w[5]);
 allowed&=ok[w[0]][w[5]];
 for(let k of ids)if((allowed>>k&1)&&!wheel(w,k))allowed^=1<<k;
 words.push({w:w.slice(),m,f,a,t,allowed,avoid:avoidance(w)});
 }
 step(0,4095);cache.set(key,words);
 }
 let W=cache.get(key).filter(x=>sub(g,x.allowed));
 if(!W.length)continue;
 states.push({s,g,G,T,W});
}

// Enlarge the family at fixed union of all slot hues.
function families(vertices,test=()=>true){
 let rows=[];
 for(let p of vertices){
 let W=p.W.filter(w=>test(p,w));if(!W.length)continue;
 let unions=new Set([0]);for(let m of new Set(W.map(w=>w.m)))for(let h of unions)unions.add(m|h);
 for(let h of unions){
 let a=C,r=0,u=0,Z=[];
 for(let w of W)if(sub(w.m,h)&&!(w.f&h)){a&=w.a;u|=w.m;r|=w.avoid;Z.push(w);}
 if(h&&u===h&&sub(p.g,r))rows.push({...p,h,a,W:Z});
 }
 }return rows;
}
const count=(arr,key)=>arr.reduce((t,p)=>(t[key(p)]=(t[key(p)]||0)+1,t),{}),tkey=p=>str(p.T),wk=p=>str(p.a),summary=rows=>({graphs:new Set(rows.map(p=>p.g)).size,rows:rows.length,total:rows.reduce((n,p)=>n+p.W.length,0),turns:count(rows,tkey),unmarked:count(rows.filter(p=>!p.a),tkey),alts:count(rows,wk)});

const rows=families(states),A=lbl(124),B=lbl(356);
const r2=families(states,(p,w)=>!(w.f&A&mate(p.s)));
function census(name,X,graphs,states,words){
 const z=summary(X);
 check(z.graphs===graphs&&z.rows===states&&z.total===words,name+' census');
 HUMAN({name,graphs,states,words});
}
check(rows.every(p=>p.a&A),'missing ABC mark');
census('turn',rows,1086,4548,120498);
census('partial mate',r2,1068,4281,106524);

// Three active ABC coordinates. The six axis codes describe sectors
// in cyclic order. Only comparisons on occupied axes are needed.
const filterrows=(rows,test)=>rows.flatMap(p=>{let W=p.W.filter(w=>test(p,w));if(!W.length||p.h!==W.reduce((u,w)=>u|w.m,0)||!sub(p.g,W.reduce((r,w)=>r|w.avoid,0)))return [];return [{...p,W,a:W.reduce((a,w)=>a&w.a,C)}]});

const axes=[3,7,6,4,0,1],AA=bits[A], chartCache=new Map(),validCache=new Map();
function mk(b){
 const {w}=b,occ=new Uint8Array(64),mk=Array.from({length:6},()=>new Uint16Array(64)), sign=Array.from({length:6},()=>new Uint16Array(72));
 let nbit=1;
 for(let j=0;j<6;j++)for(let h of bits[w[j]]){
   let axis=1<<(j%3);
   occ[h]|=axis;
   if(A&h){
     mk[j][h]=nbit;
     for(let l=0;l<6;l++)for(let k=0;k<6;k++)if(!((axes[l]^axes[k])&axis))sign[l][(h<<3)|k]|=nbit;
     nbit*=2;
   }
 }
 let root=new Uint8Array(nbit), edge=new Uint16Array(nbit);
 function add(j,prev,first,flags,z){

   if(!z)return;
   if(j<6){
     for(let y of bits[w[j]])if(O[w[j-1]][w[j]]&D[prev][y])add(j+1,y,first,flags|mk[j][y],z&D[prev][y]);
   }else if(O[w[5]][w[0]]&D[prev][first]){
     z&=D[prev][first];let f=(nbit-1)^flags;
     root[f]|=z;for(let k of ids)if(sub(H[k],z))edge[f]|=1<<k;
   }
 }
 for(let y of bits[w[0]])add(1,y,y,mk[0][y],C);
 for(let bit=1;bit<nbit;bit*=2)for(let v=0;v<nbit;v++)if(!(v&bit)){root[v]|=root[v|bit];edge[v]|=edge[v|bit];}
 const choices=AA.map(h=>axes.map((v,l)=>l).filter(l=>!axes.slice(0,l).some(y=>!((axes[l]^y)&occ[h]))));
 let configs=[];
 for(let i of choices[0])for(let j of choices[1])for(let k of choices[2]){
   let q=[],e=[],r=0,g=0,sigma=new Uint8Array(64);
   sigma[1]=axes[i];sigma[2]=axes[j];sigma[8]=axes[k];
   for(let l=0;l<6;l++){
      let s=sign[l],z=s[8|i]|s[16|j]|s[64|k];q.push(root[z]);e.push(edge[z]);r|=root[z];g|=edge[z];
   }
   if(q.every(x=>x))configs.push({q,e,r,g,sigma});
 }
 return {occ,configs};
}
function ray(p,b){
 let key=b.w.join('.');if(!chartCache.has(key))chartCache.set(key,mk(b));
 const {occ,configs}=chartCache.get(key);
 const forced=[],maybe=[];
 for(let x of AA)for(let t of U)if(x&t){
   let j=p.G.filter(k=>(H[k]&x)&&sub(H[k],t));
   if(!j.length)return false;
   if(j.length===1)forced.push([x,x^H[j[0]],1<<j[0]]);else maybe.push([x,(1<<j[0])|(1<<j[1])]);
 }
 const seen=new Uint16Array(64);
 it: for(let {q,e,r,g,sigma} of configs){

   if(!sub(p.s,r)||!sub(p.g,g))continue;
   for(let l=0;l<6;l++)if(!(q[l]&q[(l+1)%6]&b.t[(l+2)%3]))continue it;
   seen.fill(255);
   for(let [x,y,mask] of forced){
     let signSet=0;
     for(let l=0;l<6;l++){
       let s=axes[l];if((e[l]&mask)&&!((s^sigma[x])&occ[x])&&(!(A&y)||!((s^sigma[y])&occ[y])))signSet|=1<<(s&occ[y]);
     }
     if(!(seen[y]&=signSet))continue it;
   }
   for(let [x,mask] of maybe){
     let yes=0;
     for(let l=0;l<6;l++)if(!((axes[l]^sigma[x])&occ[x]))yes|=e[l]&mask;
     if(!yes)continue it;
   }
   return true;
 }
 return false;
}
function targeted(p,b){
 const key=p.g+';'+b.w.join('.');
 if(!validCache.has(key))validCache.set(key,ray(p,b));
 return validCache.get(key);
}

const input=r2.filter(p=>sub(A,p.T)),ans=filterrows(input,targeted);
check(input.length===183&&chartCache.size===36,'ABC input');
census('ABC',ans,48,48,48);
const word=b=>b.w.map(str).join('/');
function twice(b,x,y){
 return b.w.every((h,i)=>h===lbl(i%2?x:y))||b.w.every((h,i)=>h===lbl(i%2?y:x));
}
const forms=count(ans,p=>word(p.W[0]));
check(ans.every(p=>p.W.length===1),'ambiguous ABC family');
for(let w of ['13/46/13/46/13/46','15/26/15/26/15/26','23/45/23/45/23/45'])
 check(forms[w]===16,'ABC '+w);
HUMAN({forms});

// Readouts of the original partial-mate screen. No extra geometric
// predicate is applied in these tests.
const has=(p,x)=>p.G.some(k=>H[k]===lbl(x));
const want=lbl(1256),p2=r2.filter(p=>sub(want,p.T)),p3=r2.filter(p=>sub(lbl(12356),p.T));
const exceptional=p2.filter(p=>!(p.a&lbl(4)));
check(p2.length===543&&exceptional.length===2,'two-coordinate count');
for(let p of exceptional){
 check(p.T===C&&p.s===C&&sub(want,p.a),'two-coordinate exception');
 check(p.G.map(k=>str(H[k])).join(' ')==='13 14 23 24 35 36 45 46','exception graph');
}
check(p3.length===152&&p3.every(p=>p.a&lbl(12)),'additional unequal mark');
HUMAN({two:p2.length,exceptions:exceptional.length,unequal:p3.length,unequalMarks:count(p3,wk)});

const tr=r2.filter(p=>sub(lbl(135),p.T));
const t0=tr.filter(p=>!(p.a&lbl(24))),t2=tr.filter(p=>!(p.a&lbl(4))&&(p.a&lbl(2))),t24=tr.filter(p=>sub(lbl(24),p.a));
check(tr.length===1173&&t0.length===10&&t24.length===865&&t2.length===149,'triangle counts');
for(let p of t0){
 check(p.h===C&&(p.a&lbl(1))&&[12,14,23,45].every(x=>has(p,x))&&![13,15].some(x=>has(p,x)),'unmarked graph');
 for(let b of p.W)if(!b.w.includes(lbl(24)))
  check(twice(b,13,46)||twice(b,15,26),'unmarked word');
}
let together=0;
for(let p of t24){
 let seen=false;
 for(let b of p.W)if(b.w.some(h=>sub(lbl(24),h))){
   check(twice(b,24,15)||twice(b,24,13),'coincident marks');
   seen=true;
 }
 if(seen)together++;
}
check(together===10,'coincident count');
for(let p of t2){
 check([13,14,45].every(x=>has(p,x))&&!has(p,15),'defect graph');
 for(let b of p.W)for(let h of b.w)if(!(h&lbl(2)))
   check([15,145,46].some(x=>h===lbl(x)),'defect slot');
}
HUMAN({triangle:tr.length,neither:t0.length,both:t24.length,together,only2:t2.length});
const m4z3=p2.filter(p=>p.a&lbl(4)&&!(p.a&lbl(3)));
const neither=[...new Set(m4z3.flatMap(p=>p.W.flatMap(b=>b.w.filter(x=>!(x&lbl(34))).map(str))))].sort();
check(m4z3.length===72&&neither.join('.')==='12.15.26','square defects');
HUMAN({squareDefects:m4z3.length,marks:count(m4z3,wk),neither});
HUMAN({result:'All finite checks passed'});
