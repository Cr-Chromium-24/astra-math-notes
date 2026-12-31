const check=(v,msg)=>{if(!v)throw Error(msg)};
function atlas(strings) {
  const C=strings.map(s=>[...s].map(Number)), d=C[0].length;
  const V=Array.from({length:3**d},(_,i)=>Array.from({length:d},(_,j)=>Math.floor(i/3**(d-1-j))%3));
  const pt=a=>a.map(x=>x*(a.find(t=>t)||0)%3).join('');
  const P=V.filter(a=>a.find(t=>t)===1),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)%3;
  const rkfull=S=>new Set(V.map(x=>S.map(b=>dot(x,b)).join(''))).size===3**d;
  check(rkfull(C),'original not full');
  const line=(a,b)=>[pt(a),pt(b),...[1,2].map(k=>pt(a.map((s,i)=>(s+k*b[i])%3)))].sort();
  function pencil(S){const uniq=new Set(S.map(pt));return S.some(a=>S.some(b=>pt(a)!==pt(b)&&line(a,b).every(t=>uniq.has(t))))}
  const row=j=>{
    const S=C.filter((b,i)=>j!==i);check(rkfull(S),'deletion lowers rank');
    const near=V.filter(x=>S.every(a=>dot(x,a)!==0));
    check(near.length&&near.every(x=>!dot(x,C[j])),'near family');
    const all=P.filter(b=>near.every(x=>!dot(x,b)));
    const bad=all.filter(b=>!pencil([...S,b])).map(pt).sort();
    return {all:all.map(pt).sort(),bad};
  };
  return {row,line:(x,y)=>line([...x].map(Number),[...y].map(Number))};
}
const eq=(a,s,label)=>check(a.slice().sort().join(' ')===s.split(' ').sort().join(' '),label);
const six='001 010 100 011 102 220'.split(' '), seven='0001 0010 0100 0220 1000 1211 1122'.split(' ');
const T=atlas(six), rows=six.map((_,j)=>T.row(j));
['001 122','010 111','100 112','011 112','102 111','110 122'].forEach((s,j)=>eq(rows[j].bad,s,'six bad'));
check(!rows[0].all.some(p=>rows.every(r=>r.all.includes(p))),'six common point');
const t=atlas(seven);eq(t.row(0).all,'0001 0120 0121 0122','tip plane');
eq(t.row(0).bad,'0001 0121','tip bad');eq(t.row(1).bad,'0010 0102 0112','left');eq(t.row(4).bad,'1000 1120 1210','right');
const M=t.line('0001','0121');
for(const [j,u,i,s,p] of [[1,'0102',3,'0110 0012','0122'],[1,'0112',2,'0100 0011','0122'],[4,'1120',5,'1211 1001','0120'],[4,'1210',6,'1122 1002','0120']]) {
  const C=seven.slice();C[j]=u;const h=atlas(C),r=h.row(i);eq(r.bad,s,'replacement bad');
  const [a,b]=s.split(' ');check(a===[...C[i]].map(x=>+x*(+[...C[i]].find(c=>c!=='0'))%3).join(''),'indexed tip');
  const n=h.line(a,b);eq(r.all,n.join(' '),'replacement plane');eq(M.filter(x=>n.includes(x)),p,'intersection');
  console.log('exchange',u,'tip',i+1,'bad',s,'meet',p);
}
console.log('six common point: none; all seven original and replacement rows verified');
