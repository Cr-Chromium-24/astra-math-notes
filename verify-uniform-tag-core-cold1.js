// Independent bounded ternary-incidence check for the uniform dependent-tag core audit.
// No external dependencies. Run with Node.js; analytic arguments are in the audit.
'use strict';
const replay=()=>{
const need=(x,s)=>{if(!x)throw Error(s)};
function rnk(a){if(!a.length)return 0; let v=a.map(r=>r.slice()),L=0;for(let j=0;j<v[0].length&&L<v.length;j++){let k=v.findIndex((z,t)=>t>=L&&z[j]);if(k<0)continue;[v[L],v[k]]=[v[k],v[L]];let u=v[L].map(x=>x*v[L][j]%3);for(let i=L+1;i<v.length;i++){let c=v[i][j];v[i]=v[i].map((x,h)=>(x-c*u[h]+6)%3)}L++}return L}
function vct(n,k){return Array.from({length:n},(_,j)=>Math.floor(k/(3**j))%3)}
function pcs(n){return Array.from({length:3**n},(_,k)=>vct(n,k)).filter(v=>v.find(x=>x)!==undefined&&v.find(x=>x)===1)}
let tests=[],out=[];
for(let e=1;e<=3;e++){let P=pcs(e),V=Array.from({length:3**e},(_,k)=>vct(e,k));let tf=P.map(z=>V.map(v=>[1,2].map(t=>v.reduce((a,x,j)=>a+((x+t*z[j])%3)*3**j,0))));let bcache=[1n];let count={};let tris=0,allDrops=0;
for(let m=1;m<2**P.length;m++){let z=31-Math.clz32(m&-m),old=bcache[m^(1<<z)],nxt=0n;for(let j=0;j<V.length;j++)if((old>>BigInt(j))&1n){for(let h of tf[z][j])nxt|=1n<<BigInt(h)}bcache[m]=nxt;
if(nxt&1n)continue;let I=P.map((_,j)=>j).filter(j=>(m>>j)&1);if(!I.every(j=>bcache[m^(1<<j)]&1n)||rnk(I.map(j=>P[j]))!==e)continue;count[I.length]=(count[I.length]||0)+1;
if(I.length===1)continue;let supports=V.slice(1).map(w=>I.filter(j=>w.reduce((t,x,l)=>t+x*P[j][l],0)%3)).filter(q=>q.length===3);need(supports.length>0&&I.every(j=>supports.some(q=>!q.includes(j))),'triple/drop');tris++;allDrops+=I.length;}out.push({e,count,tris,allDrops})}
let P=pcs(3),quads=0,covers=0,exterior=0,other=0,inside=0;
for(let i=0;i<10;i++)for(let j=i+1;j<11;j++)for(let k=j+1;k<12;k++)for(let l=k+1;l<13;l++){let A=[P[i],P[j],P[k],P[l]];if(A.some((_,u)=>rnk(A.filter((z,t)=>t!==u))!==3))continue;quads++;for(let v of P){let sec=0;for(let a=0;a<4;a++)for(let b=0;b<a;b++) if(rnk([A[a],A[b],v])===2)sec++;need(sec>0,'uncovered');covers++;if(A.includes(v))inside++;else if(sec===2)exterior++;else if(sec===1)other++;else throw Error('secancy');}}
return {shortBlockers:out,quadrangles:quads,pointCapChecks:covers,vertices:inside,doubleSecantOutside:exterior,singleSecantOutside:other};
};
console.log(JSON.stringify(replay()));
