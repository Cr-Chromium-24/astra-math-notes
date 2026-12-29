// Cold1 independent six-direction/no-triangle replay. Native JS, no modules.
// Pair slice widths from LP dual breakpoints, not greedy. Phase via exact
// vertices of each pair slice, not 3D zonotope facet normals. For third
// quotient use reversed pivot ordering, one member of dual-sign pair,
// then exact exterior invariant to dedup. All signed arithmetic is integral.
"use strict";
const ix=[0,1,2,3,4,5], abs=Math.abs, S=x=>x.reduce((a,b)=>a+b,0), L1=x=>S(x.map(abs));
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function mod(a,b){return (a%b+b)%b}
function det2(a,b,i,j){return a[i]*b[j]-a[j]*b[i]}
function d3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
const piv2=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)piv2.push([i,j]);
const piv3=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)piv3.push([i,j,k]);
function poly(a){const n=L1(a);return n===0||n>2*Math.max(...a.map(abs))}
function makePairs(L){
 let out=[],tight=[],count=[0,0,0,0,0,0,0,0],K=3*Math.floor(L/2)-L;
 function chooseA(a,remaining,prev){
  if(a.length===6){if(remaining!==0||a.reduce(gcd)!==1)return;testA(a);return}
  for(let k=Math.min(remaining,prev);k>=0;k--)if(remaining-k<=(5-a.length)*k)chooseA([...a,k],remaining-k,k)
 }
 function testA(a){
  count[0]++;let b=Array(6).fill(0);
  function rec(i,outer){
   if(i<6){
    const cap=Math.min(a[i]?8*a[i]-1:6-outer,i&&a[i]===a[i-1]?b[i-1]:Infinity);
    for(let h=0;h<=cap;h++){b[i]=h;rec(i+1,outer+(a[i]?0:h))}
    return;
   }
   count[1]++;if(!ix.some(j=>a[j]>b[j]))return;
   // At multiplier b_j/a_j the LP lower/upper values bound b*t.
   // Their intersection is EXACT; proof uses duality/one free coordinate.
   let ints=[],lo=-Infinity,hi=Infinity;
   for(let j=0;j<6;j++)if(a[j]){
    let p=a[j],q=b[j],f=ix.map(i=>p*b[i]-q*a[i]),N=L1(f),l=q*K+S(f.map(x=>Math.min(0,x))),h=q*K+S(f.map(x=>Math.max(0,x)));
    lo=Math.max(lo,6*l/p);hi=Math.min(hi,6*h/p);ints.push([p,l,h,N]);
   }
   if(!Number.isInteger(lo)||!Number.isInteger(hi)||lo>hi)throw Error("bad dual interval");
   if(L%2?hi-lo>38:hi-lo>=36)return;count[2]++;
   if(piv2.reduce((g,[i,j])=>gcd(g,det2(a,b,i,j)),0)!==1)return;count[3]++;
   if(!poly(b)||ix.some(j=>!poly(ix.map(i=>a[j]*b[i]-b[j]*a[i]))))return;count[4]++;
   for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if((x||y)&&L1(ix.map(i=>x*a[i]+y*b[i]))<L)return;
   count[5]++;
   let rn=0,rd=1,M=S(b);
   for(let T=3*Math.ceil((6*M+lo)/18)-M;6*T<=hi;T+=3){
    let pn=K,pd=L;for(let [p,l,h,N] of ints){
     const n=Math.min(p*T-l,h-p*T);if(!N)throw Error("dependent");
     if(n*pd<pn*N){pn=n;pd=N;}
    }
    if(pn*rd>rn*pd){rn=pn;rd=pd}
   }
   if(rn===0){tight.push([a.slice(),b.slice()]);count[7]++;return}
   if(rn<0)throw Error("negative margin");let g=gcd(rn,rd);out.push([a.slice(),b.slice(),rn/g,rd/g]);count[6]++;
  }
  rec(0,0);
 }
 chooseA([],L,Math.floor((L-1)/2));
 return {out,tight,count}
}
function phaseVertices(a,b){
 let result=[],A=S(a),B=S(b);
 // For every integer a,b relation level scale theta to x=1+t.
 // A nonempty bounded affine slice has a vertex fixing four coordinates,
 // and the other two can be chosen as independent columns.
 let levels=[];
 for(let T=3*Math.ceil(A/3)-A;T<=A;T+=3)
  for(let U=3*Math.ceil(B/3)-B;U<=B;U+=3)
   levels.push([T,U,[]]);
 for(let [i,j] of piv2){
  let D=det2(a,b,i,j);if(!D)continue;
  const d=abs(D),sg=Math.sign(D),f=ix.filter(k=>k!==i&&k!==j);
  for(let bits=0;bits<16;bits++){
   const p=Array(6).fill(0);for(let l=0;l<4;l++)if(bits>>l&1)p[f[l]]=d;
   let aa=0,bb=0;for(let k of f)if(p[k]){aa+=a[k];bb+=b[k]}
   for(let [T,U,vertices] of levels){
    let r=T-aa,s=U-bb,x=sg*(r*b[j]-s*a[j]),y=sg*(s*a[i]-r*b[i]);
    if(x<0||x>d||y<0||y>d)continue;
    let v=p.slice();v[i]=x;v[j]=y;vertices.push([d,v])
   }
  }
 }
 for(let [T,U,vertices] of levels)if(vertices.length){
   // common multiple of denominators for exact integer c.dot comparisons
   let d=vertices.reduce((m,[n])=>m*n/gcd(m,n),1),map=new Map;
   for(let [n,v] of vertices){let w=v.map(x=>x*(d/n));map.set(w.join(","),w)}
   result.push([d,[...map.values()]])
 }
 if(!result.length)throw Error("strict pair no phase vertices");
 return result
}
function hasPhase(vertices,c){
 const C=S(c);
 for(let [d,V] of vertices){
  let lo=Infinity,hi=-Infinity;
  for(let v of V){let n=C*d;for(let i=0;i<6;i++)n+=c[i]*v[i];if(n<lo)lo=n;if(n>hi)hi=n}
  const h=3*d*Math.ceil(lo/(3*d));if(h<=hi)return true;
 }return false;
}
function gram(N,d){
 // Filter mod primes; after that exact rank via independent Gaussian minor test.
 for(let p of [97,109]){
  let A=N.map(n=>n.map(x=>mod(x,p))),M=A.map(([x,y,z])=>[x*y%p,x*z%p,y*z%p]);if(d3(...M)%p)return false
 }
 const M=N.map(n=>{let [x,y,z]=n.map(BigInt);return [2n*x*y,2n*x*z,2n*y*z,BigInt(d)**2n-x*x-y*y-z*z]});
 if(d3(...M.map(r=>r.slice(0,3)))!==0n)return false;
 // find first independent 2x2 coefficient minor and verify augmented equations by Cramer's rule.
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<3;k++)for(let l=k+1;l<3;l++){
  let X=M[i],Y=M[j],q=X[k]*Y[l]-X[l]*Y[k];if(!q)continue;
  let m=3-i-j,R=M[m],x=X[3]*Y[l]-X[l]*Y[3],y=X[k]*Y[3]-X[3]*Y[k];
  return R[k]*x+R[l]*y===q*R[3];
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j]){
  for(let k=0;k<3;k++)if(M[i][j]*M[k][3]!==M[k][j]*M[i][3])return false;
  return true;
 }
 return M.every(r=>r[3]===0n);
}
function runPair([a,b,rn,rd]){
 let C=[0,0,0,0,0,0],p0,q0,D0=0;
 for(let [i,j] of piv2){let D=det2(a,b,i,j);if(abs(D)>abs(D0)){D0=D;p0=i;q0=j}}
 let F0=ix.filter(k=>k!==p0&&k!==q0),D0a=F0.map(k=>det2(a,b,q0,k)),D0b=F0.map(k=>det2(a,b,k,p0)),cap=Math.ceil(abs(D0)*3*rd/(2*rn)),base=2*cap+1;
 if(base**4>Number.MAX_SAFE_INTEGER)throw Error("pack bound");
 const seen=new Set;let vertices=null,count=[0,0,0,0,0,0]; // raw, quotient, poly, Gram, primitive, bad
 for(let pp=piv2.length-1;pp>=0;pp--){
  const [i,j]=piv2[pp],D=det2(a,b,i,j);if(!D)continue;
  const d=abs(D),B=Math.floor((3*d*rd-1)/(2*rn)),f=ix.filter(k=>k!==i&&k!==j),p=f.map(k=>det2(a,b,j,k)),q=f.map(k=>det2(a,b,k,i)),r=[0,0,0,0];
  if(B*2*rn>=3*d*rd||(B+1)*2*rn<3*d*rd)throw Error("strict budget");
  // One representative of ± dual pattern suffices: first sign positive.
  // Because residue classes are all scanned, negating any optimizing residual
  // corresponds to another residue and to the opposite representative c.
  let signs=[];
  for(let mask=0;mask<8;mask++){
   let s=[1,...[0,1,2].map(l=>((mask>>l)&1)?1:-1)];
   let alpha=0,beta=0;for(let l=0;l<4;l++){alpha+=s[l]*a[f[l]];beta+=s[l]*b[f[l]];}
   if(abs(a[j]*beta-b[j]*alpha)<=d&&abs(b[i]*alpha-a[i]*beta)<=d)signs.push(s);
  }
  if(!signs.length)continue;
  for(let T=0;T<d;T++)for(let U=0;U<d;U++){
   let offi=T*a[i]+U*b[i],offj=T*a[j]+U*b[j];if(offi%d||offj%d)continue;
   C[i]=-offi/d;C[j]=-offj/d;
   let off=f.map(k=>T*a[k]+U*b[k]),residue=off.map(x=>mod(x,d));
   function consume(){
    if(!r.some(Boolean))return;
    count[0]++;for(let l=0;l<4;l++)C[f[l]]=(r[l]-off[l])/d;
    let v=0,sg=0;
    for(let l=0;l<4;l++){
     let h=D0*C[F0[l]]+D0a[l]*C[p0]+D0b[l]*C[q0];
     if(abs(h)>cap)throw Error("key bound");
     if(!sg&&h)sg=Math.sign(h);
     v=v*base+(sg||1)*h+cap;
    }
    if(!sg)throw Error("zero invariant");
    if(seen.has(v))return;seen.add(v);count[1]++;
    // choose last max abs (not author's first) to obtain a true free triple
    let k=0;for(let l=1;l<4;l++)if(abs(r[l])>=abs(r[k]))k=l;
    const w=r[k],h=D*w,dd=abs(h),g=[0,1,2,3].filter(l=>l!==k);
    const N=[g.map(l=>p[l]*w-p[k]*r[l]),g.map(l=>q[l]*w-q[k]*r[l]),g.map(l=>-D*r[l])];
    for(let n of N){let m=L1(n);if(m<=dd||2*Math.max(...n.map(abs))-m>=dd)return}
    count[2]++;if(!gram(N,h))return;count[3]++;
    let G=0;for(let [i1,j1,k1] of piv3){G=gcd(G, a[i1]*(b[j1]*C[k1]-b[k1]*C[j1])-a[j1]*(b[i1]*C[k1]-b[k1]*C[i1])+a[k1]*(b[i1]*C[j1]-b[j1]*C[i1]));if(G===1)break}
    if(G!==1)return;count[4]++;
    if(vertices===null)vertices=phaseVertices(a,b);
    if(!hasPhase(vertices,C)){count[5]++;throw Error("unresolved candidate "+JSON.stringify({a,b,c:C,rn,rd}));}
   }
   function walk(l,B,s){
    if(l===4){consume();return}
    let lo=s[l]===1?0:-B,hi=s[l]===1?B:0;
    for(let x=lo+mod(residue[l]-lo,d);x<=hi;x+=d){r[l]=x;walk(l+1,B-abs(x),s)}
   }
   for(let s of signs)walk(0,B,s)
  }
 }
 return count
}
const counts={5:[3,61288,2994,2530,630,590,589,1],6:[3,117012,876,779,207,29,29,0],7:[7,638256,9301,8161,2246,1112,1112,0],8:[7,1293072,4923,4443,1372,21,21,0]};
function run(L,start=0,end=Infinity){
 let p=makePairs(L);if(p.count.some((x,i)=>x!==counts[L][i]))throw Error("pair count "+JSON.stringify(p.count));
 if(JSON.stringify(p.tight)!==JSON.stringify(L===5?[[[1,1,1,1,1,0],[2,2,1,0,0,1]]]:[]))throw Error("tight pairs");
 let total=[0,0,0,0,0,0],coef=0,pivot=0,cut=0;
 for(let [a,b,rn,rd] of p.out){coef=Math.max(coef,...b);pivot=Math.max(pivot,...piv2.map(([i,j])=>abs(det2(a,b,i,j))));cut=Math.max(cut,3*rd/(2*rn))}
 end=Math.min(end,p.out.length);
 for(let i=start;i<end;i++){let t=runPair(p.out[i]);for(let j=0;j<t.length;j++)total[j]+=t[j];}
 console.log(JSON.stringify({L,start,end,pairs:p.count,coef,pivot,cut,third:total,result:"PASS"}))
}
let args=typeof CHECK_ARGS!=="undefined"?CHECK_ARGS:typeof process!=="undefined"?process.argv.slice(2).map(Number):[];
if(args.length)run(...args);else for(let L=5;L<=8;L++)run(L);
