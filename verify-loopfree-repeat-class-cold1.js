'use strict';
// Independent finite incidence and rank checks for the loop-free repeat theorem.
// Node.js, no packages. Digits are canonical representatives over F_3.
const ck=(v,m)=>{if(!v)throw new Error(m)}, F=x=>(x%3+3)%3;
const add=(a,b,k=1)=>a.map((x,j)=>F(x+k*b[j]));
const times=(a,t)=>a.map(x=>F(t*x));
const key=a=>a.join(''), arr=s=>[...s].map(Number);
const normal=a=>times(a,a.find(x=>x!==0)||0);
const dot=(a,b)=>F(a.reduce((s,x,j)=>s+x*b[j],0));
function rank(rows){
 const piv=[];
 for(const row of rows){let u=row.slice();for(let j=0;j<u.length;j++)if(u[j]){
   if(piv[j])u=add(u,piv[j],-u[j]);else{piv[j]=times(u,u[j]);break;}
 }}
 return piv.filter(Boolean).length;
}
function space(d){
 let vs=[[]];while(vs[0].length<d)vs=vs.flatMap(u=>[0,1,2].map(x=>[...u,x]));
 const pts=vs.filter(a=>key(a)===key(normal(a))&&a.some(Boolean));
 const zeros=new Map(pts.map(f=>[key(f),new Set(pts.filter(v=>!dot(f,v)).map(key))]));
 const lines=new Set();
 for(let i=0;i<pts.length;i++)for(let j=0;j<i;j++){
  const m=pts.filter(v=>rank([pts[i],pts[j],v])===2).map(key).sort();
  ck(m.length===4,'four points');lines.add(m.join('/'));
 }
 return {pts:pts.map(key),H:[...zeros.values()],lines:[...lines].map(s=>s.split('/'))};
}
function atlas(S,X,j){
 const self=S[j],T=S.filter((_,i)=>i!==j);
 ck(rank(T.map(arr))===self.length,'lost full row rank');
 const near=X.H.filter(h=>T.every(t=>!h.has(t)));
 ck(near.length>0&&near.every(h=>h.has(self)),'not a near family');
 return X.pts.filter(u=>near.every(h=>h.has(u))&&
 !X.lines.some(l=>l.every(p=>T.includes(p)||p===u))).sort();
}
const join=s=>s.slice().sort().join(' ');
const chkrows=(a,b,n)=>ck(join(a)===join(b.split(' ')),'row '+n+' = '+a);
const s6='001 010 100 011 102 110'.split(' '),s7='0001 0010 0100 0110 1000 1211 1122'.split(' ');
const x3=space(3),x4=space(4);
const six=s6.map((s,j)=>atlas(s6,x3,j));
for(let j=0;j<6;j++)chkrows(six[j],['001 122','010 111','100 112','011 112','102 111','110 122'][j],j);
const groups=new Map();
for(let j=0;j<6;j++){let other=six[j].find(p=>p!==s6[j]);groups.set(other,[...(groups.get(other)||[]),s6[j]]);}
const visited=new Set();
for(const [w,pair] of groups){ck(pair.length===2&&rank([w,...pair].map(arr))===3,'three independent');
 for(const p of [w,...pair]){ck(!visited.has(p),'overlap');visited.add(p);}}
const tip=atlas(s7,x4,0);chkrows(tip,'0001 0121','tip');
const rows=[],log=[];
for(let j=1;j<7;j++){
 const opts=atlas(s7,x4,j).filter(u=>u!==s7[j]);ck(opts.length===2,'expected two alternatives');
 let row=new Set();
 for(const u of opts){
  const T=s7.slice();T[j]=u;
  // Identify successor tip from scratch, without stored indices.
  const tail=T.map((p,i)=>[i,atlas(T,x4,i)]).filter(([i,a])=>a.length===2);
  ck(tail.length===1,'successor has exactly one tip');
  const [i,pair]=tail[0];pair.forEach(p=>row.add(p));log.push([j+1,u,i+1,pair]);
 }
 rows.push([...row]);
}
const expected=[
 [2,'0102',4,'0012 0110'],[2,'0112',3,'0011 0100'],
 [3,'0011',4,'0101 0110'],[3,'0111',2,'0010 0102'],
 [4,'0012',3,'0100 0111'],[4,'0101',2,'0010 0112'],
 [5,'1120',6,'1001 1211'],[5,'1210',7,'1002 1122'],
 [6,'1001',7,'1122 1212'],[6,'1121',5,'1000 1210'],
 [7,'1002',6,'1121 1211'],[7,'1212',5,'1000 1120']];
for(let k=0;k<12;k++){const [j,u,i,p]=log[k];ck(j===expected[k][0]&&u===expected[k][1]&&i===expected[k][2],'index '+k);chkrows(p,expected[k][3],k);}
function minHit(sets){if(!sets.length)return 0;const [a,...rest]=sets;
 return 1+Math.min(...a.map(p=>minHit(rest.filter(row=>!row.includes(p)))));}
ck(minHit([tip,...rows])===5,'combined seven minimum cover');
function annih(X,condition){const good=X.H.filter(condition);ck(good.length>0,'empty phase');
 return [good.length,X.pts.filter(p=>good.every(h=>h.has(p))).sort()];}
const span=(X,u,v)=>X.pts.filter(w=>rank([u,v,w].map(arr))===2).sort();
const eq=(a,b)=>ck(join(a)===join(b),'subspace mismatch');
const P=['100','010','110','120'],p='100',q='001',qp='101',L='102';
let gates=0;
for(const z of P.filter(z=>z!==p)){
 const [n,K]=annih(x3,h=>h.has(z)&&P.filter(y=>y!==z).every(y=>!h.has(y))&&!h.has(q)&&!h.has(qp));eq(K,span(x3,z,L));ck(n===1,'shared-p near count');
 const [m,D]=annih(x3,h=>h.has(z)&&P.filter(y=>y!==z).every(y=>!h.has(y))&&h.has(q)&&!h.has(qp));eq(D,span(x3,z,q));ck(m===1,'shared-p double count');
 ck(!D.includes(L),'L must be live');gates++;
}
const P4=['1000','0100','1100','1200'],I=['0010','0001','0011'],l='0012';
for(const z of P4){
 let [n,K]=annih(x4,h=>h.has(z)&&P4.filter(y=>y!==z).every(y=>!h.has(y))&&I.every(y=>!h.has(y)));
 eq(K,span(x4,z,l));ck(n===2,'independent signs near');
 for(const q of I){
 let [k,J]=annih(x4,h=>h.has(z)&&P4.filter(y=>y!==z).every(y=>!h.has(y))&&h.has(q)&&I.filter(y=>y!==q).every(y=>!h.has(y)));
 eq(J,span(x4,z,q));ck(k===2&&!J.includes(l),'independent signs double');
 const other=I.filter(v=>v!==q);
 for(const b of x4.pts){
 // If replacement with these fixed two partners is homogeneous and nondegenerate:
 const inTriangle=rank([...other,b].map(arr))===2&&!other.includes(b);
 if(inTriangle&&J.includes(b))ck(b===q,'(i)');
 if(inTriangle&&K.includes(b))ck(b===l,'(ii)');
 }gates++;
 }
}
console.log('six groups 3; distinct repeat requirement 6; seven indexed replacements 12; exact hitting number 5; model configurations '+gates+'; PASS');
