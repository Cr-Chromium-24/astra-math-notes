for (const rows of [['1'],['0111','1012'],['000111','011001','102010'],['0000111','0111000','1012012']]) {
  const s=rows.length,n=rows[0].length,q=3**s, enc=a=>a.reduce((u,v)=>3*u+v,0);
  const vec=(x,d)=>Array.from({length:d},(_,i)=>Math.floor(x/3**(d-1-i))%3);
  const norm=a=>a.map(t=>t*a.find(v=>v)%3);
  const P=Array.from({length:q},(_,i)=>vec(i,s)).filter(a=>a.find(v=>v)===1);
  const idx=new Map(P.map((a,i)=>[enc(a),i]));
  const cols=Array.from({length:n},(_,i)=>rows.map(row=>+row[i]));
  const mask=cols.reduce((m,a)=>m|(1<<idx.get(enc(norm(a)))),0);
  const orbit=new Set([mask]),queue=[mask];
  for(let j=0;j<queue.length;j++)for(let i=0;i<s;i++)for(let k=0;k<s;k++){
    const m=queue[j];let y=0;
    for(let h=0;h<P.length;h++)if(m>>h&1){
      const a=P[h].slice();a[i]=(a[i]+(i===k?a[i]:a[k]))%3;y|=1<<idx.get(enc(norm(a)));
    }
    if(!orbit.has(y)){orbit.add(y);queue.push(y);}
  } // row sign and row addition generate GL, including swaps
  const key='s'+s;if(!globalThis[key])globalThis[key]=new Set();
  for(const m of orbit){if(globalThis[key].has(m))throw Error('overlap');globalThis[key].add(m);}
  const dim=[];for(let j=0;j<n;j++){
    const got=[];for(let a=0;a<2**(n-1);a++){let k=0;
      const x=Array.from({length:n},(_,i)=>i===j?0:1+((a>>k++)&1));
      if(rows.every(r=>x.reduce((t,v,i)=>t+v*(+r[i]),0)%3===0))got.push(x);
    }
    let Z=new Set([0]);for(const x of got){
      const N=new Set();for(const z of Z)for(let t=0;t<3;t++)N.add(enc(vec(z,n).map((v,i)=>(v+t*x[i])%3)));Z=N;
    }
    let d=0;while(3**d<Z.size)d++;dim.push(d);
  }
  if(dim.some(d=>d!==({1:0,4:1,6:1,7:2})[n]))throw Error('dimension');
  console.log(s,n,orbit.size,dim.join(''));
}
for(let s=1;s<=3;s++){
  const q=3**s,enc=a=>a.reduce((u,v)=>3*u+v,0);
  const V=Array.from({length:q},(_,k)=>Array.from({length:s},(_,i)=>Math.floor(k/3**(s-1-i))%3));
  const P=V.filter(a=>a.find(t=>t)===1),Z=[new Set([0])], expected=globalThis['s'+s];
  for(let m=1;m<1<<P.length;m++){
    const bit=m&-m,i=Math.log2(bit),p=P[i],T=new Set();
    for(const a of Z[m^bit])for(const t of [1,2])T.add(enc(V[a].map((v,j)=>(v+t*p[j])%3)));
    Z.push(T);
    const spanning=P.every(a=>P.some((b,k)=>(m>>k&1)&&a.reduce((h,v,j)=>h+v*b[j],0)%3));
    const minimal=!T.has(0)&&P.every((b,k)=>!(m>>k&1)||Z[m^(1<<k)].has(0));
    if((spanning&&minimal)!==expected.has(m))throw Error('classification');
  }
}
