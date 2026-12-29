function coldThird(o) {
 const mod=(a,p)=>(a%p+p)%p,g=(a,b)=>b?g(b,a%b):Math.abs(a),sum=a=>a.reduce((s,x)=>s+x,0),norm=a=>sum(a.map(Math.abs));
 const detA=(x,y,z)=>x[0]*(y[1]*z[2]-y[2]*z[1])-y[0]*(x[1]*z[2]-x[2]*z[1])+z[0]*(x[1]*y[2]-x[2]*y[1]); // columns
 const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 const dot=(u,v)=>sum(u.map((x,i)=>x*v[i]));
 const {a,b,margin:{num,den}}=o,idx=[0,1,2,3,4,5];let D0=0,p=-1,q=-1;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let d=a[i]*b[j]-a[j]*b[i];if(Math.abs(d)>Math.abs(D0)){D0=d;p=i;q=j}}
 let f0=idx.filter(i=>i!==p&&i!==q),cap=Math.ceil(Math.abs(D0)*3*den/(2*num)),base=2*cap+1;
 if(base**4>=Number.MAX_SAFE_INTEGER)throw Error("cap");
 const min3=(A,i,j,k)=>detA(A.map(r=>r[i]),A.map(r=>r[j]),A.map(r=>r[k]));
 const phase=(A)=>{
  const cols=idx.map(i=>A.map(r=>r[i]));
  const norms=[];
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
    const n=cross(cols[i],cols[j]);if(!n.some(Boolean))continue;
    const d=cols.map(c=>dot(n,c));
    norms.push([n,sum(d.map(x=>Math.min(x,2*x))),sum(d.map(x=>Math.max(x,2*x)))]);
  }
  const lo=A.map(r=>sum(r.map(x=>Math.min(x,2*x)))),hi=A.map(r=>sum(r.map(x=>Math.max(x,2*x))));
  for(let x=3*Math.ceil(lo[0]/3);x<=hi[0];x+=3)for(let y=3*Math.ceil(lo[1]/3);y<=hi[1];y+=3)for(let z=3*Math.ceil(lo[2]/3);z<=hi[2];z+=3){
    if(norms.every(([v,l,h])=>{let t=v[0]*x+v[1]*y+v[2]*z;return t>=l&&t<=h}))return true;
  }return false;
 };
 let seen=new Set(),stats={raw:0,quot:0,poly:0,exact:0,prim:0,bad:0};
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  let D=a[i]*b[j]-a[j]*b[i];if(!D)continue;let d=Math.abs(D),free=idx.filter(k=>k!==i&&k!==j),budget=Math.ceil(3*d*den/(2*num))-1,w=[0,0,0,0],offset=[0,0,0,0],c=new Array(6).fill(0);
  for(let T=0;T<d;T++)for(let U=0;U<d;U++){
   let r=T*a[i]+U*b[i],s=T*a[j]+U*b[j];if(r%d||s%d)continue;
   c[i]=-r/d;c[j]=-s/d;
   for(let l=0;l<4;l++)offset[l]=T*a[free[l]]+U*b[free[l]];
   function leaf(){
    if(!w.some(Boolean))return;stats.raw++;
    for(let l=0;l<4;l++)c[free[l]]=(w[l]-offset[l])/d;
    let A=[a,b,c],qs=f0.map(l=>min3(A,p,q,l)),sgn=Math.sign(qs.find(Boolean)||0),key=0;if(!sgn)throw Error("zero quotient");
    for(let x of qs){if(Math.abs(x)>cap)throw Error("quotient bound");key=key*base+sgn*x+cap;}if(seen.has(key))return;seen.add(key);stats.quot++;
    let k=0;for(let l=1;l<4;l++)if(Math.abs(w[l])>Math.abs(w[k]))k=l;
    let ids=[i,j,free[k]],rest=idx.filter(l=>!ids.includes(l)),C=ids.map(l=>A.map(r=>r[l])),det=detA(...C);
    if(!det)throw Error("third pivot");
    let Ns=ids.map((_,h)=>rest.map(l=>-detA(...C.map((x,t)=>t===h?A.map(r=>r[l]):x))));
    if(!Ns.every(n=>{let z=norm(n);return z>Math.abs(det)&&2*Math.max(...n.map(Math.abs))-z<Math.abs(det)}))return;stats.poly++;
    // determinant prefilter via exact modular Gram coefficient rows.
    for(let p of [101,103]){
      let P=Ns.map(n=>{let x=n.map(t=>mod(t,p));return [x[0]*x[1]%p,x[0]*x[2]%p,x[1]*x[2]%p]});
      if(detA(...P)%p)return;
    }
    // exact rational rank by all coefficient and augmented minors
    let B=Ns.map(n=>{let x=n.map(BigInt);return [2n*x[0]*x[1],2n*x[0]*x[2],2n*x[1]*x[2],BigInt(det)**2n-x.reduce((s,t)=>s+t*t,0n)]});
    const detB=(i,j,k)=>detA([B[0][i],B[1][i],B[2][i]],[B[0][j],B[1][j],B[2][j]],[B[0][k],B[1][k],B[2][k]]);
    if(detB(0,1,2)!==0n)return;
    let rank=0;for(let r of B)if(r.slice(0,3).some(Boolean))rank=1;
    let augmentedRank2=false;
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){for(let k=0;k<4;k++)for(let l=k+1;l<4;l++)if(B[i][k]*B[j][l]!==B[i][l]*B[j][k]){if(l<3)rank=2;else augmentedRank2=true}}
    if(rank===0&&B.some(r=>r[3]!==0n))return;if(rank===1&&augmentedRank2)return;
    if(rank===2&&(detB(0,1,3)!==0n||detB(0,2,3)!==0n||detB(1,2,3)!==0n))return;
    stats.exact++;
    let gcd=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)gcd=g(gcd,min3(A,i,j,k));if(gcd!==1)return;stats.prim++;
    if(!phase(A)){stats.bad++;throw Error("phase-failure "+JSON.stringify({a,b,c:[...c],Ns,det}));}
   }
   // Independent: all signs, do not use author's primal/dual sign optimization.
   function recur(l,budget){if(l===4){leaf();return;}for(let v=-budget+mod(offset[l]+budget,d);v<=budget;v+=d){w[l]=v;recur(l+1,budget-Math.abs(v))}}
   recur(0,budget);
  }
 }
 return stats;
}
// Use coldThird(o) on strict entries from the independent pair checker. No full replay is claimed.
