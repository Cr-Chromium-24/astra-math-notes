// Reproducible independent bounded segment replay (NOT full L5/L7 replay).
// Usage: node file.js [5|6|7|8 [index]]; default all L6/L8 and four probes each L5/L7.
const data = // Independent pair enumeration: dual breakpoint inequalities rather than greedy fill.
(()=>{
 const g=(a,b)=>b?g(b,a%b):Math.abs(a),sum=a=>a.reduce((s,x)=>s+x,0),L1=a=>a.reduce((s,x)=>s+Math.abs(x),0);
 function rows(L){let out=[];for(let c3=0;c3<=Math.floor(L/3);c3++)for(let c2=0;c2<=Math.floor((L-3*c3)/2);c2++){let c1=L-3*c3-2*c2, m=c1+c2+c3;if(m>6||m===0)continue;let row=[...Array(c3).fill(3),...Array(c2).fill(2),...Array(c1).fill(1),...Array(6-m).fill(0)];if(2*row[0]>=L||row.reduce(g)!==1)continue;out.push(row)}return out}
 const polygon=row=>L1(row)===0||2*Math.max(...row.map(Math.abs))<L1(row);
 function marginData(a,b,K){let low=Number.NEGATIVE_INFINITY,high=Infinity, D=[];
  for(let j=0;j<6;j++){let d=a[j];if(!d)continue;let l=b[j]*K,h=l,w=0;for(let k=0;k<6;k++){let p=d*b[k]-b[j]*a[k];l+=Math.min(0,p);h+=Math.max(0,p);w+=Math.abs(p)}
  D.push([d,l,h,w]);low=Math.max(low,6*l/d);high=Math.min(high,6*h/d);
  }return {low,high,D};
 }
 function margin(a,b,K,D,low,high){let M=sum(b),best=[0,1],target=null;for(let j=Math.ceil((6*M+low)/18);18*j<=6*M+high;j++){let t=3*j-M,n=K,d=sum(a);for(let [aj,l,h,w] of D){let p=Math.min(aj*t-l,h-aj*t);
    if(p*d<n*w){n=p;d=w;}}
  if(n*best[1]>best[0]*d){let c=g(n,d);best=[n/c,d/c];target=t;}
  }return {num:best[0],den:best[1],target};}
 const expected={5:[3,61288,2994,2530,630,590,589,1],6:[3,117012,876,779,207,29,29,0],7:[7,638256,9301,8161,2246,1112,1112,0],8:[7,1293072,4923,4443,1372,21,21,0]};
 let byL={}, stats={maxD:0,maxB:0,maxCut:[0,1]};
 for(let L of [5,6,7,8]){let count=[0,0,0,0,0,0,0,0],K=3*Math.floor(L/2)-L, strict=[],boundary=[];
 for(let a of rows(L)){count[0]++;let b=new Array(6).fill(0);
  const examine=()=>{
   count[1]++;if(!a.some((x,i)=>x>b[i]))return;
   let {low,high,D}=marginData(a,b,K);if((L%2===0?high-low>=36:high-low>38))return;count[2]++;
   let gcd=0,pivot=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let d=a[i]*b[j]-a[j]*b[i];gcd=g(gcd,d);pivot=Math.max(pivot,Math.abs(d));}if(gcd!==1)return;count[3]++;
   if(!polygon(b))return;for(let j=0;j<6;j++)if(!polygon(a.map((x,i)=>a[j]*b[i]-b[j]*x)))return;count[4]++;
   for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if((x||y)&&L1(a.map((q,i)=>x*q+y*b[i]))<L)return;count[5]++;
   const q=margin(a,b,K,D,low,high);
   if(q.num<=0){boundary.push({a,b:[...b]});count[7]++;return;}count[6]++;strict.push({a,b:[...b],K,margin:q});
   stats.maxD=Math.max(stats.maxD,pivot);stats.maxB=Math.max(stats.maxB,...b);let c=[3*q.den,2*q.num];if(c[0]*stats.maxCut[1]>c[1]*stats.maxCut[0])stats.maxCut=c;
  };
  function walk(i,out){if(i===6){examine();return;}let max=a[i]?8*a[i]-1:6-out;if(i&&a[i]===a[i-1])max=Math.min(max,b[i-1]);for(let k=0;k<=max;k++){b[i]=k;walk(i+1,out+(a[i]===0?k:0));}}
  walk(0,0);
 }if(count.join()!=expected[L].join())throw Error("pair counts "+L+" "+count);
 byL[L]={count,strict,boundary};
 }
 return {byL,stats};
})();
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
const args=typeof process!=="undefined" && process.argv ? process.argv.slice(2):typeof CHECK_ARGS!=="undefined"?CHECK_ARGS:[];
const levels=args.length?[Number(args[0])]:[5,6,7,8];
for(const L of levels){
 const os=data.byL[L].strict;
 let ids;
 if(args.length>1)ids=[Number(args[1])];
 else if(L===6||L===8)ids=os.map((_,i)=>i);
 else{
  let idx=0,max=0;
  for(let i=0;i<os.length;i++){let {a,b,margin:{num,den}}=os[i],D=0;for(let x=0;x<6;x++)for(let y=x+1;y<6;y++)D=Math.max(D,Math.abs(a[x]*b[y]-a[y]*b[x]));let t=D*3*den/(2*num);if(t>max){max=t;idx=i;}}
  ids=[...new Set([0,os.length-1,idx,Math.floor(os.length/2)])];
 }
 let counts={raw:0,quot:0,poly:0,exact:0,prim:0,bad:0};
 for(let i of ids){const stats=coldThird(os[i]);for(let k of Object.keys(counts))counts[k]+=stats[k];}
 console.log(JSON.stringify({L,count:ids.length,indices:ids.length<10?ids:"all",counts,result:"PASS"}));
}
