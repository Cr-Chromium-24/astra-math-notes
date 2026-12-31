const assert=(v,msg)=>{if(!v)throw Error(msg)};
function atlas(C){
 const d=C[0].length,D=C.map(s=>[...s].map(Number)),V=Array.from({length:3**d},(_,n)=>Array.from({length:d},(_,i)=>Math.floor(n/3**(d-1-i))%3));
 const pt=v=>v.map(u=>u*(v.find(x=>x)||0)%3).join(''), P=V.filter(v=>v.find(x=>x)===1),dot=(x,y)=>x.reduce((s,u,i)=>s+u*y[i],0)%3;
 const line=(a,b)=>[pt(a),pt(b),...[1,2].map(k=>pt(a.map((u,i)=>(u+k*b[i])%3)))].sort();
 const pencil=S=>{const f=new Set(S.map(pt));return S.some(a=>S.some(b=>pt(a)!==pt(b)&&line(a,b).every(u=>f.has(u))))};
 const row=j=>{const T=D.filter((_,i)=>i!==j);assert(new Set(V.map(x=>T.map(a=>dot(x,a)).join(''))).size===3**d,'rank lost');
 const N=V.filter(x=>T.every(a=>dot(x,a)));assert(N.length&&N.every(x=>!dot(x,D[j])),'near');
 return P.filter(b=>N.every(x=>!dot(x,b))&&!pencil([...T,b])).map(pt).sort()};
 return {row,line:(x,y)=>line([...x].map(Number),[...y].map(Number))};
}
const eq=(a,s)=>assert(a.slice().sort().join(' ')===s.split(' ').sort().join(' '),'mismatch '+a+' '+s);
const six='001 010 100 011 102 220'.split(' '),seven='0001 0010 0100 0220 1000 1211 1122'.split(' ');
const h=atlas(six);['001 122','010 111','100 112','011 112','102 111','110 122'].forEach((s,j)=>eq(h.row(j),s));
for(const [u,v,w] of [['001','110','122'],['010','102','111'],['100','011','112']])assert(!h.line(u,v).includes(w),'rank three');
const g=atlas(seven);eq(g.row(0),'0001 0121');
const changes=[
 [1,[[ '0102',3,'0110 0012'],['0112',2,'0100 0011']]],
 [2,[[ '0011',3,'0110 0101'],['0111',1,'0010 0102']]],
 [3,[[ '0012',2,'0100 0111'],['0101',1,'0010 0112']]],
 [4,[[ '1120',5,'1211 1001'],['1210',6,'1122 1002']]],
 [5,[[ '1001',6,'1122 1212'],['1121',4,'1000 1210']]],
 [6,[[ '1002',5,'1211 1121'],['1212',4,'1000 1120']]]];
const unions=[];
for(const [j,opts] of changes){const y=seven[j]==='0220'?'0110':seven[j];eq(g.row(j),[y,...opts.map(t=>t[0])].join(' '));
 const set=new Set();for(const [b,i,pair] of opts){const s=seven.slice();s[j]=b;eq(atlas(s).row(i),pair);pair.split(' ').forEach(p=>set.add(p))}
 unions.push([...set]);}
const left=unions.slice(0,3),right=unions.slice(3);
for(const side of [left,right])assert(!side[0].some(p=>side.every(s=>s.includes(p))),'triple intersection');
const N=g.row(0),L=new Set(left.flat()),R=new Set(right.flat());assert(!N.some(p=>L.has(p)||R.has(p))&&![...L].some(p=>R.has(p)),'disjoint');

for(let i=0;i<2;i++){
 const norm=s=>{let t=[...s].map(Number),c=t.find(u=>u);return t.map(u=>u*c%3).join('')};
 const W=(i?right:left), own=seven.slice(1+i*3,4+i*3).map(norm), large=W.map((x,j)=>new Set([...x,own[j]]));
 const wing=new Set(large.flatMap(s=>[...s]));eq([...large[0]].filter(t=>large.every(s=>s.has(t))),own.join(' '));
 for(let k=0;k<3;k++){
   const j=1+i*3+k,[index,opts]=changes.find(([n])=>n===j);
   assert(opts.every(([u])=>wing.has(u)&&!own.includes(u)),'alternatives lie on same wing but not in original triple');
   assert(!opts[0][2].split(' ').some(x=>opts[1][2].split(' ').includes(x)),'successor pairs disjoint');
 }
 assert(!own.some(x=>!W.flat().includes(x)),'no wing enlargement');
}


let init=six.map(y=>y==="220"?"110":y).sort().join(",");
const m=new Map();const queue=[init];while(queue.length){let a=queue.shift();if(m.has(a)) continue;const c=a.split(",");const curr=atlas(c);const rows=c.map((y,j)=>{const options=curr.row(j);if(options.length!==2||!options.includes(y))throw Error("bad row");const w=options.find(x=>x!==y);const d=c.slice();d[j]=w;const id=d.sort().join(",");if(!m.has(id))queue.push(id);return [y,w,id]});m.set(a,rows)}
const points=[...new Set([...m.values()].flat().map(x=>x[0]))].sort();
const out=[];let sample=null;
for(let bits=0;bits<2**points.length;bits++){const R=new Set(points.filter((s,i)=>(bits>>i)&1));const seen=new Set(), q=[init];let allowed=true;while(q.length&&allowed){const id=q.pop();if(seen.has(id))continue;seen.add(id);for(const [y,w,n] of m.get(id)){if(!R.has(y)){if(!R.has(w)){allowed=false;break}q.push(n)}}}if(allowed){out[R.size]=(out[R.size]||0)+1;if(!sample||R.size<sample.length)sample=[...R]}}
;assert(m.size===234 && points.length===13,'six atlas');
assert(Array.from({length:14},(_,i)=>out[i]||0).join(',')==='0,0,0,0,0,0,7,43,123,195,165,69,13,1','closed masks');
console.log('six: 234 states; 8192 masks; 0 admissible below six distinct repeats. seven: tip and two in each wing.');
{
 const pt=v=>{const t=v.find(x=>x)||0;return v.map(x=>t*x%3).join('')};
 const vec=s=>[...s].map(Number),add=(v,w,k)=>v.map((x,i)=>(x+k*w[i])%3);
 const join=(s,t)=>new Set([s,t,pt(add(vec(s),vec(t),1)),pt(add(vec(s),vec(t),2))]);
 const meet=(s,t)=>[...s].filter(x=>t.has(x));
 const p='100',r='010',q='001',u='101',L='102',P=join(p,r);
 const pair=['110','120'];
 for(const z of pair){
  const Z=join(z,L);const mu=meet(Z,join(u,r)),mq=meet(Z,join(q,r));
  assert(mu.length===1&&mq.length===1&&!P.has(mu[0])&&!P.has(mq[0])&&mu[0]!==mq[0]&&mu[0]!==L&&mq[0]!==L,'crossed target');
  for(const y of [q,u]){assert(!join(z,y).has(L),'unusable excludes shared line');
   assert(meet(join(z,y),join(pair.find(x=>x!==z),y)).join(' ')==y,'two unusable planes');}
 }
 console.log('shared-target three-space: both marked directions and both simple pencil kernels checked');
}
