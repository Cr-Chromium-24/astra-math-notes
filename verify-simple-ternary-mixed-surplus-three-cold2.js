// Run with Node.js 18+ or any modern JavaScript engine.
const vec=(d)=>Array.from({length:3**d},(_,n)=>
  Array.from({length:d},(_,i)=>Math.floor(n/3**(d-1-i))%3));
const pro=d=>vec(d).filter(x=>x.find(Boolean)===1);
const key=x=>x.join('');
const nrm=x=>x.map(t=>(x.find(Boolean)||1)*t%3);
const dot=(x,y)=>x.reduce((a,t,i)=>a+t*y[i],0)%3;
const plus=(x,y,t=1)=>x.map((v,i)=>(v+t*y[i])%3);
const kpr=x=>key(nrm(x));
const same=(x,y)=>kpr(x)===kpr(y);
const ok=(c,msg='failed assertion')=>{if(!c)throw Error(msg);};
const comp=(A,B)=>A.length===B.length&&A.every(a=>B.includes(a));
function line(a,b){ok(!same(a,b));return [a,b,plus(a,b),plus(a,b,2)].map(kpr).sort();}
function lines(s){
 let f=new Set(s.map(kpr)),ls=new Set();
 for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)if(!same(s[i],s[j])){
   const l=line(s[i],s[j]);if(l.every(x=>f.has(x)))ls.add(l.join('/'));
 } return [...ls].sort();
}
function auditSat(ss){
 const A=ss.split(' ').map(s=>[...s].map(Number)), d=A[0].length,P=pro(d),V=vec(d);
 ok(!V.some(x=>A.every(a=>dot(x,a))));
 const map=[];
 for(let j=0;j<A.length;j++){
   const S=A.filter((_,i)=>i!==j), X=V.filter(x=>S.every(a=>dot(x,a)));
   ok(X.length&&X.every(x=>!dot(x,A[j])));
   const U=P.filter(p=>X.every(x=>!dot(x,p)));
   const repl=U.filter(p=>!A.some(a=>same(a,p))).map(p=>[key(p),lines([...S,p])]);
   map.push({j:j+1,U:U.map(key),repl});
 }return map;
}
const sat=[auditSat('001 010 100 011 102 220'),auditSat('0001 0010 0100 0220 1000 1211 1122')];
for (const table of sat) for(const row of table) console.log(row.j,row.U.join(','),row.repl.map(([p,l])=>p+':'+l.join(';')).join('  '));
ok(comp(sat[0][0].repl.filter(t=>t[1].length).map(t=>t[0]),['120','121']));
ok(comp(sat[1][0].repl.filter(t=>t[1].length).map(t=>t[0]),['0120','0122']));
// Classify ALL minimal infeasible syndrome point sets (nullity at most 3),
// compare them to dual kernels calculated directly from the four models.
function basis(vv){
 const rows=vv.map(x=>x.slice());let j=0,pivs=[];
 for(let i=0;i<(rows[0]||[]).length;i++){
   let h=rows.findIndex((a,n)=>n>=j&&a[i]);if(h<0)continue;
   [rows[h],rows[j]]=[rows[j],rows[h]];let p=rows[j][i];
   rows[j]=rows[j].map(x=>x*p%3);
   for(let t=0;t<rows.length;t++)if(t!==j&&rows[t][i])
     rows[t]=plus(rows[t],rows[j],3-rows[t][i]);
   pivs.push(i);j++;if(j===rows.length)break;
 }return rows.slice(0,j);
}
function kernelcols(S){
 const X=vec(S.length).filter(x=>S[0].every((_,j)=>!dot(x,S.map(c=>c[j]))));
 const R=basis(X);
 return S.map((_,j)=>R.map(r=>r[j]));
}
const mods=['0','01 10 11 12','001 010 100 011 102 220',
 '0001 0010 0100 0220 1000 1211 1122'].map(t=>t.split(' ').map(s=>[...s].map(Number)));
for (let d=1;d<=3;d++){
 const V=vec(d),P=pro(d),iP=new Map(P.map((p,j)=>[key(p),j]));
 const N=1<<P.length, add=P.map(p=>V.map(x=>[1,2].map(t=>parseInt(key(plus(x,p,t)),3))));
 const mask=a=>a.reduce((n,p)=>n|(1<<iP.get(kpr(p))),0);
 const orbitCounts=[],target=new Set();
 for(const S of mods){
   const C=kernelcols(S);if(C[0].length!==d)continue;
   const o=new Set();
   for(const flat of vec(d*d)){
     const M=Array.from({length:d},(_,i)=>flat.slice(d*i,d*i+d));
     if(basis(M).length!==d)continue;
     o.add(mask(C.map(p=>M.map(row=>dot(row,p)))));
   }
   for(const n of o){ok(!target.has(n));target.add(n);}orbitCounts.push(o.size);
 }
 const Z=[new Set([0])];let cnt=0;
 for(let n=1;n<N;n++){
   let b=n&-n, j=Math.log2(b);Z[n]=new Set();
   for(const x of Z[n^b]) for(const y of add[j][x])Z[n].add(y);
   const minimal=!Z[n].has(0)&&P.every((_,i)=>!(n&(1<<i))||Z[n^(1<<i)].has(0));
   const spanning=(minimal&&basis(P.filter((p,i)=>n&(1<<i))).length===d);
   ok(!!spanning===target.has(n),'blocker orbit');
   if(spanning)cnt++;
 }
 console.log('blockers',d,cnt,orbitCounts.join(','));
}
// All normalized homogeneous triangle choices inside Q; ranks in F3 only.
const V4=vec(4), D=pro(4), P=pro(2).map(x=>[...x,0,0]), Q=pro(2).map(x=>[0,0,...x]);
const ann=X=>D.filter(b=>X.every(x=>!dot(x,b))).map(key).sort();
const tally={near:0, doubleQ:0, local:0,pure:0,mixed:0,subset:0};
for(const L of Q){
 const I=Q.filter(t=>!same(t,L)), A=[...P,...I], freeB=D.filter(b=>!A.some(a=>same(a,b)));
 for(const z of P){
   const near=V4.filter(x=>A.filter(a=>!same(a,z)).every(a=>dot(x,a)));
   ok(comp(ann(near),line(z,L))); tally.near++;
 }
 for(const q of I){
   const others=I.filter(a=>!same(a,q));
   const dbl=V4.filter(x=>!dot(x,q)&&others.every(a=>dot(x,a))&&
     P.filter(p=>!dot(x,p)).length===1);
   ok(dbl.length===16&&comp(ann(dbl),[key(q)])); tally.doubleQ++;
   for(const z of P){
     const Dsz=dbl.filter(x=>!dot(x,z)), possibles=freeB.filter(b=>line(z,L).includes(key(b)));
     ok(Dsz.length===4&&possibles.length===3);
     for(const b of possibles){
       tally.local++;ok(Dsz.every(x=>dot(x,b)));
       const S=[...P,...others,b]; // A-q+b, ignoring independent free coordinates
       const full=lines(S);
       ok(full.includes(P.map(key).sort().join('/')));
       // Unique relation modulo P must use b and both former companions of q.
       const qpart=b.slice(2), B2=others.map(a=>a.slice(2));
       const coef=vec(2).filter(c=>qpart.every((v,i)=>v===(c[0]*B2[0][i]+c[1]*B2[1][i])%3));
       ok(coef.length===1&&coef[0].every(Boolean));
       const triangle=basis([...others,b]).length===2;
       const nearS=P.map(y=>ann(V4.filter(x=>S.filter(a=>!same(a,y)).every(a=>dot(x,a)))));
       if(triangle){
         ok(same(b,L)&&nearS.every((U,j)=>comp(U,line(P[j],q))));
         tally.pure++;
       } else {
         // Some near family after exchange has just its pencil line as annihilator.
         ok(nearS.some((U,j)=>comp(U,[key(P[j])])));tally.mixed++;
       }
     }
     // All admissible true support signatures for z and its intersection with P_q.
     for(let m=0;m<8;m++){
       const Z=possibles.filter((_,i)=>m&(1<<i));if(Z.length<2)continue;
       for(const J of [[],[L]].filter(J=>J.every(p=>Z.some(a=>same(a,p))))){
         ok(Z.some(a=>!J.some(p=>same(a,p))&&Dsz.every(x=>dot(x,a))));tally.subset++;
       }
     }
   }
 }
}
console.log('homogeneous',JSON.stringify(tally));
