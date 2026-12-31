'use strict';
// Clean-room audit: geometry from incidences in PG(2,3); supports first, multiplicity labels last.
const ck=(b,t)=>{if(!b)throw Error(t)}, F=x=>(x%3+3)%3;
const vectors=d=>Array.from({length:3**d},(_,i)=>i.toString(3).padStart(d,'0').split('').map(Number));
const key=v=>v.join(''), dot=(a,b)=>F(a.reduce((s,t,i)=>s+t*b[i],0));
const proj=d=>vectors(d).filter(a=>a.find(v=>v)===1).map(key);
const data=(d)=>{let G=proj(d);const coord=s=>[...s].map(Number);
const lines=G.map(s=>G.filter(x=>dot(coord(s),coord(x))===0));
const hyp=(x,y)=>lines.filter(f=>f.includes(x)&&f.includes(y));
const line=(x,y)=>G.filter(u=>hyp(x,y).every(h=>h.includes(u)));
return {G,lines,line}};
const {G,lines,line}=data(3), inter=(a,b)=>a.filter(x=>b.includes(x)), diff=(a,b)=>a.filter(x=>!b.includes(x));
const eq=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x)), pow=S=>S.reduce((a,x)=>[...a,...a.map(t=>[...t,x])],[[]]);
const p='100', r='010', q='001', u='101';const P=line(p,r), Q=line(q,u), Z=diff(P,[p,r]),Y=[q,u],L=diff(Q,[p,q,u])[0];
const S=[...Z,...Y], zdom=Z.map(z=>lines.find(H=>H.includes(z)&&H.includes(L))), ydom=Y.map((y,i)=>G.filter(x=>!P.includes(x)&&x!==Y[1-i]&&[p,r].some(h=>line(Y[1-i],h).includes(x))));
const D=[...zdom,...ydom], all=[...new Set(D.flat())]; ck(all.length===9,'nine tag universe');
const K=Z.map(z=>Y.map(y=>lines.find(h=>h.includes(z)&&h.includes(y))));
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 ck(eq(inter(K[i][j],zdom[i]),[Z[i]]),'z live all off own');
 const cross=inter(zdom[1-i],diff(ydom[j],Q));
 ck(cross.length===1&&eq(inter(K[i][j],ydom[j]),[Y[j],cross[0]]),'nontrivial crossed index');
}
const cap=(X)=>lines.every(H=>inter(H,X).length<3);
const regimes=[[],[]];
for(const M of pow(all).filter(a=>a.length<=2))for(const H of pow(M).filter(a=>!a.some(x=>Z.includes(x)))){
 const capSlots=x=>Math.min(2,(S.includes(x)?0:1)+Number(M.includes(x))+Number(H.includes(x)));
 const entry={M,H,capSlots};
 if(!H.length)regimes[0].push(entry);
 if(cap([p,r,...M]))regimes[1].push(entry);
}
ck(regimes[0].length===46&&regimes[1].length===55,'masks');
function det(a){return F(a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]))}
const hist=[0,0],final=[0,0],testedForks=new Set();
const sixGap=(B,extra)=>{
 // Invert the 3x3 matrix of physical basis reductions directly to obtain the actual coefficients mod 3.
 const C=B.map(x=>[...x].map(Number)); ck(det(C)!==0,'independent ternary image');
 const coords=extra.map(x=>vectors(3).find(v=>[0,1,2].map(j=>F(v.reduce((t,c,k)=>t+c*C[k][j],0))).join('')===x));
 ck(coords.every(Boolean),'coordinate solve');
 const row=coords.map(([a,b,c])=>[F(2*a*b),F(2*a*c),F(2*b*c)]);ck(det(row)!==0,'local denominator unit');
 const solutions=vectors(3).filter(v=>row.every((t,i)=>F(dot(t,v)+dot(coords[i],coords[i]))===1));
 ck(solutions.length===1,'unique norm solution');const [a,b,c]=solutions[0];ck(det([[1,a,b],[a,1,c],[b,c,1]])!==0,'rank exceeds real plane');
};
const candidates=D.map(d=>pow(d).filter(s=>s.length>0));
for(const d0 of candidates[0])for(const d1 of candidates[1])for(const dq of candidates[2])for(const du of candidates[3]){
 const d=[d0,d1,dq,du];let keep=true;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const e=diff(d[i],K[i][j]), f=diff(d[2+j],K[i][j]);
 if(!e.length || (f.length&&!eq(e,f)) || (e.length===d[i].length&&f.length===d[2+j].length))keep=false;
 }
 if(!keep)continue;
 for(let t=0;t<2;t++)for(const {M,capSlots} of regimes[t]){
 if(d.some(s=>s.some(x=>!capSlots(x)) || s.reduce((n,x)=>n+capSlots(x),0)<2))continue;
 hist[t]++;
 let bad=false;
 for(let j=0;j<2;j++){
 const cols=[...new Set([...d0,...d1,...d[2+j]])];
 if(cols.length!==3||cols.some(x=>M.includes(x)))continue;
 sixGap(cols,[...Z,Y[j]]);testedForks.add(Y[j]);bad=true;break;
 }
 if(!bad)final[t]++;
 }
}
ck(hist[0]===0&&hist[1]===10&&final.every(x=>x===0)&&testedForks.size===2,'final exact relaxation');
console.log('shared pencil: mask counts',regimes.map(x=>x.length).join('/'),'; nonphysical survivors',hist.join('/'),'; after Gram',final.join('/'),'; both distinct ternary Gram forks tested');
// Direct-sum phase kernels, independently for every choice of missing and vanishing points.
const D4=data(4), A4=D4.line('1000','0100'),B4=D4.line('0010','0001');let cnt=0;
for(const miss of B4)for(const dead of B4.filter(x=>x!==miss))for(const z of A4){
 const kernels=b=>D4.lines.filter(H=>eq(inter(H,A4),[z])&&eq(inter(H,B4),[b]));
 for(const b of [miss,dead]){let hs=kernels(b);ck(hs.length===2&&eq(inter(hs[0],hs[1]),D4.line(z,b)),'homogeneous common annihilator')}
 const X=D4.line(z,miss),Y=D4.line(z,dead);
 ck(eq(inter(X,B4),[miss])&&eq(inter(Y,B4),[dead]),'projections');
 ck(diff(X,[z]).every(x=>kernels(dead).every(H=>!H.includes(x))),'automatic live');
 cnt++;
}ck(cnt===48,'48 configurations');console.log('direct sum:',cnt,'split kernel/exchange configurations; PASS');
