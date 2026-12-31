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
console.log('three disjoint six groups of residue rank three; seven tip + two per side; all twelve indexed exchanges passed');
