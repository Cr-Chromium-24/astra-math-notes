// Node.js with no dependencies. All ranks, dot products and sums are over F3.
const ck=(a,m)=>{if(!a)throw Error(m);}, md=x=>(x%3+3)%3;
const vs=(n,b=3)=>Array.from({length:b**n},(_,j)=>Array.from({length:n},(_,i)=>Math.floor(j/b**(n-i-1))%b));
const dot=(a,b)=>md(a.reduce((s,x,i)=>s+x*b[i],0));
const norm=v=>v.map(x=>md(x*v.find(y=>y!==0)));
function rank(a){if(!a.length)return 0;const b=a.map(r=>r.slice());let q=0;
  for(let j=0;j<b[0].length;j++){let k=b.findIndex((r,i)=>i>=q&&r[j]);
    if(k<0)continue;[b[q],b[k]]=[b[k],b[q]];const piv=b[q][j];
    b[q]=b[q].map(x=>md(x*piv));
    for(let i=q+1;i<b.length;i++){const y=b[i][j];b[i]=b[i].map((x,l)=>md(x-y*b[q][l]));}q++;}return q;}
const cases=[['1'],['0111','1012'],['000111','011001','102010'],['0000111','0111000','1012012']];
for(let s=1;s<=3;s++){
  const V=vs(s),P=V.filter(v=>v.find(x=>x)!==undefined&&v.find(x=>x)===1);
  const key=(v)=>v.join(''), idx=new Map(P.map((v,i)=>[key(v),i]));
  const mapmask=a=>a.reduce((m,v)=>m|(1<<idx.get(key(norm(v)))),0);
  const refs=cases.filter(rows=>rows.length===s).map(rows=>[...rows[0]].map((_,j)=>rows.map(r=>+r[j])));
  const os=refs.map(()=>new Set());const mats=vs(s*s);
  for(const f of mats){const M=Array.from({length:s},(_,i)=>f.slice(i*s,(i+1)*s));
    if(rank(M)!==s)continue;
    refs.forEach((c,i)=>os[i].add(mapmask(c.map(x=>M.map(z=>dot(z,x))))));}
  const masks=Array.from({length:1<<P.length},()=>new Set());masks[0].add('0'.repeat(s));
  let n=0;
  for(let m=1;m<masks.length;m++){let j=0;while(!(m>>j&1))j++;
    for(const old of masks[m^(1<<j)])for(const t of [1,2])
      masks[m].add(P[j].map((x,k)=>md(+old[k]+t*x)).join(''));
    const use=P.map((_,i)=>i).filter(i=>m>>i&1),zero='0'.repeat(s);
    const is=rank(use.map(i=>P[i]))===s&&!masks[m].has(zero)&&use.every(i=>masks[m^(1<<i)].has(zero));
    ck(os.filter(o=>o.has(m)).length===+is,'signed kernel orbit');n+=is;}
  console.log('kernel rank '+s+': '+n+' minimal masks; orbit sizes '+os.map(o=>o.size).join(','));
}
const local=[['001 010 100 011 102 220',cases[2]],['0001 0010 0100 0220 1000 1211 1122',cases[3]]];
const read=s=>[...s].map(Number);
const capPts=vs(3).filter(v=>v.find(x=>x)===1);
const caps=[];
for(let b=0;b<1<<13;b++){let a=capPts.filter((_,i)=>b>>i&1),ok=true;
  for(let i=0;i<a.length&&ok;i++)for(let j=0;j<i&&ok;j++)for(let k=0;k<j&&ok;k++)
    ok=rank([a[i],a[j],a[k]])===3;
  if(ok)caps.push(a);}
ck(Math.max(...caps.map(a=>a.length))===4,'PG(2,3) cap');
for(const [raw,rows] of local){
  const a=raw.split(' ').map(read), d=a[0].length,V=vs(d),P=V.filter(x=>x.find(u=>u)===1);
  ck(rank(a)===d&&rank(rows.map(read))===a.length-d,'whole kernel');
  for(const r of rows.map(read))for(let i=0;i<d;i++)ck(dot(r,a.map(x=>x[i]))===0,'dependency');
  const n=a.map((_,i)=>V.filter(z=>a.every((x,j)=>(dot(z,x)===0)===(i===j))));
  const u=n.map(z=>P.filter(x=>z.every(v=>dot(v,x)===0)));
  ck(u.every(U=>U.length===4)&&new Set(u.map(U=>JSON.stringify(U))).size===a.length,'near planes');
  const triple=(d===3?[3,4,5]:[1,2,3]).map(i=>a[i]);
  ck(rank(triple)===2&&triple.every((v,i)=>triple.slice(0,i).every(w=>rank([v,w])===2)),'actual A triple');
  let lines=d===3?u:u.slice(0,4).map(U=>U.map(v=>{ck(!v[0],'outside K');return v.slice(1);}));
  if(d===4)ck(lines.every(U=>U.some(v=>v.join('')==='122')),'pencil center');
  const profiles=caps.filter(c=>lines.every(U=>U.filter(v=>c.some(w=>v.join()===w.join())).length>=2));
  if(d===3){for(const c of profiles){ck(c.length===4,'cap4');
    ck(new Set(lines.map(U=>c.filter(v=>U.some(w=>w.join()===v.join())).map(v=>v.join('')).join('/'))).size===6,'K4 pairs');}}
  else ck(!profiles.length,'four-plane pencil');
  console.log(d+'-space: near counts='+n.map(x=>x.length)+'; caps covering every local line twice='+profiles.length);
}
for(let k=1;k<=8;k++){const xs=vs(k,2).map(x=>x.map(t=>1+t));const dims=[];
  for(let t=0;t<3;t++){const z=xs.filter(v=>md(v.reduce((a,b)=>a+b,0))===t);
    const d=z.length?rank(z.map(v=>v.map((a,i)=>md(a-z[0][i])))):-1;dims.push(d);
    if(k>=4||k===3&&t!==0||k===2&&t===0||k===1&&t!==0)ck(d===k-1,'full affine span');}
  if(k===3)ck(dims[0]===1,'exceptional line');}
let disjoint=[];
for(let overlap=0;overlap<=4;overlap++)for(const flips of vs(overlap,2)){
  const n=8-overlap, s=vs(n,2).map(v=>v.map(t=>t+1)),i1=[0,1,2,3];
  const i2=i1.slice(0,overlap).concat(Array.from({length:4-overlap},(_,j)=>j+4));
  let both=0,neither=0,a0=0,b0=0;
  for(const z of s){let a=md(i1.reduce((p,i)=>p+z[i],0))===0;
    let b=md(i2.reduce((p,i,j)=>p+(flips[j]?-1:1)*z[i],0))===0;
    both+=a&&b;neither+=!a&&!b;a0+=a;b0+=b;}
  ck(8*a0===3*s.length&&8*b0===3*s.length,'zero measure');
  if(!both)disjoint.push([overlap,flips.reduce((a,b)=>a+b,0)]);
  ck((4*neither>s.length)===(both>0),'strict one-quarter');
}
ck(disjoint.length===8&&disjoint.every(([k,f])=>k===4&&(f===1||f===3)),'one-slot obstruction');
console.log('sign-slice dimensions verified k=1..8; excluded disjoint support-four profiles='+disjoint.length);
