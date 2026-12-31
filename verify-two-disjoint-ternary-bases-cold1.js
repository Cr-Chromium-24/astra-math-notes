const print = console.log;
const tr = (q,n) => Array.from({length:n},(_,i)=>Math.floor(q/3**i)%3);
const key = v => v.join('');
const dp = (v,w) => v.reduce((a,x,i)=>a+x*w[i],0)%3;
const vs = n => Array.from({length:3**n},(_,q)=>tr(q,n));
const P = n=>vs(n).filter(v=>v.find(x=>x)!==undefined&&v.find(x=>x)===1);
const norm = v=>v.map(x=>x*v.find(Boolean)%3);
const rank = X=>{
  let A=X.map(x=>x.slice()), r=0;
  if(!A.length)return 0;
  for(let j=0;j<A[0].length;j++){
    let k=A.findIndex((v,i)=>i>=r&&v[j]);
    if(k<0)continue;
    [A[k],A[r]]=[A[r],A[k]];let t=A[r][j];A[r]=A[r].map(x=>x*t%3);
    for(k=r+1;k<A.length;k++){t=A[k][j];A[k]=A[k].map((x,i)=>(x+(3-t)*A[r][i])%3)}
    ++r;
  }
  return r;
};
const examples = [ ['1'], ['0111','1012'], ['000111','011001','102010'], ['0000111','0111000','1012012'] ];
for(let s=1;s<=3;s++){
  const proj=P(s),v=vs(s),J=new Map(proj.map((a,i)=>[key(a),i]));
  const count=[]; const obs=new Set();const lim=1<<proj.length;let ns=0;
  for(let m=0;m<lim;m++){
    const X=proj.filter((_,i)=>m>>i&1);
    count[m]=v.reduce((a,w)=>{
      let h=X.filter(p=>dp(p,w)).length;
      return a+(h%2?-1:1)*2**(X.length-h);
    },0)/3**s;
    if(!Number.isInteger(count[m])||count[m]<0)throw Error('count');
    if(rank(X)!==s)continue;ns++;
    if(count[m]===0&&proj.every((_,i)=>!(m>>i&1)||count[m^(1<<i)]>0))obs.add(m);
  }
  print('rank',s,'subsets',lim,'spanning',ns,'minimal',obs.size);
  for(const R of examples.filter(R=>R.length===s)){
    const n=R[0].length,X=Array.from({length:n},(_,i)=>R.map(row=>+row[i]));
    const O=new Set();let gl=0;
    for(let a=0;a<3**(s*s);a++){
      let w=tr(a,s*s),M=Array.from({length:s},(_,i)=>w.slice(s*i,s*i+s));
      if(rank(M)!==s)continue;gl++;
      const m=X.reduce((m,x)=>m|1<<J.get(key(norm(M.map(row=>dp(row,x))))),0);
      O.add(m);
    }
    for(const m of O)if(!obs.delete(m))throw Error('wrong orbit');
    const near=[];for(let j=0;j<n;j++){
      const Z=vs(n).filter(z=>!z[j]&&z.every((a,i)=>a||i===j)&&R.every(row=>!dp(z,[...row].map(Number))));
      near.push([Z.length,rank(Z)]);
    }
    print('orbit',s,n,gl,O.size,near);
  }
  if(obs.size)throw Error('missing orbit');
}
for(let k=1;k<=8;k++){
  const signed=vs(k).filter(a=>a.every(Boolean));
  const row=[0,1,2].map(l=>{
    const X=signed.filter(v=>v.reduce((a,b)=>a+b,0)%3===l);
    return X.length?rank(X.map(x=>x.map((t,i)=>(3+t-X[0][i])%3))):-1;
  });
  print('affine',k,row);
}
for(let d=1;d<=5;d++){
  const proj=P(d),X=vs(d).filter(a=>a.every(Boolean)),bad=[];
  for(let i=0;i<proj.length;i++)for(let j=0;j<i;j++){
    const a=proj[i],b=proj[j],I=a.flatMap((v,k)=>v?[k]:[]),J=b.flatMap((v,k)=>v?[k]:[]);
    const nojoint=!X.some(x=>dp(a,x)&&dp(b,x));
    if(nojoint!==(I.length===2&&key(I)===key(J)))throw Error('bad pairs');
    if(nojoint)bad.push([i,j]);
  }
  print('badpairs',d,bad.length,new Set(bad.flat()).size);
}
for(let k=1;k<=5;k++){
  const d=k+2,V=vs(d),unit=i=>Array.from({length:d},(_,j)=>+(j===i));
  const lines=P(2).map(a=>a.concat(Array(d-2).fill(0)));
  let sizes={};
  for(const p of vs(2)){
    if(k===1&&p.every(x=>x===0))continue;
    const last=p.concat(Array(k-1).fill(2),[0]);
    const T=Array.from({length:k-1},(_,i)=>unit(i+2)).concat([last,unit(d-1)]);
    const hv=[];
    const dims=lines.map((y,j)=>{
      const N=V.filter(w=>!dp(w,y)&&lines.every((v,i)=>i===j||dp(w,v))&&T.every(v=>dp(w,v)));
      const U=V.filter(x=>N.every(w=>!dp(w,x)));
      hv.push(U);return rank(U);
    });
    const label=p.some(Boolean)?'nonzero':'zero',stat=label+':'+dims.slice().sort().join(',');
    sizes[stat]=(sizes[stat]||0)+1;
    if(k===3&&label==='zero'){
      if(new Set(hv.map(U=>U.map(key).join('/'))).size!==4||rank(hv.flat())!==3)throw Error('hidden spaces');
    }else if(!dims.includes(1))throw Error('no line');
  }
  print('pencil K',k,sizes);
}
