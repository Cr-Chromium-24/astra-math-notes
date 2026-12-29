// Independent Cold2 checker, wave rational point arrangement (2026-12-29).
// Does not import the author's comparator/arrangement. Pure BigInt exact checks.
// Independent sign via algebraic norm separation + integer sqrt, not repeated squaring.
"use strict";
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const abs=a=>a<0n?-a:a;
function isqrt(n){if(n<0n)throw Error("sqrt negative");if(n<2n)return n;
 let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
 while(true){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}
}
const cache=new Map();
function scaledRoot(a,Q){const k=a+","+Q;let v=cache.get(k);if(v===undefined){v=isqrt(a*Q*Q);if(v*v>a*Q*Q||(v+1n)*(v+1n)<=a*Q*Q)throw Error("isqrt bound");cache.set(k,v)}return v}
function compareSums(a,b,c,d){
 if([a,b,c,d].some(x=>x<0n))throw Error("negative radicand");
 const M=[a,b,c,d].reduce((x,y)=>x>y?x:y,0n);
 // Nonzero alpha=sum signed roots is an algebraic integer in a field of degree <=16.
 // Its other conjugates have magnitudes <4(M+1). Norm integer => |alpha| >= 1/B.
 const B=(4n*(M+1n))**15n,Q=8n*B;
 const f=scaledRoot(a,Q)+scaledRoot(b,Q)-scaledRoot(c,Q)-scaledRoot(d,Q);
 // alpha*Q strictly between f-2 and f+2; if |f|<=1 then |alpha|<1/B ⇒ alpha=0.
 return f>=2n?1:f<=-2n?-1:0;
}
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function R(n,d=1n){if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}
 const g=gcd(n,d);return [n/g,d/g]}
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const sub=(x,y)=>R(x[0]*y[1]-y[0]*x[1],x[1]*y[1]);
const mul=(x,k)=>R(x[0]*k,x[1]);
const half=x=>R(x[0],2n*x[1]);
const compare=(x,y)=>cmp(x[0]*y[1],y[0]*x[1]);
const key=x=>x.join("/");
const closed=(x,l,u)=>compare(l,x)<=0&&compare(x,u)<=0;
const uniqsort=xs=>[...new Map(xs.map(x=>[key(x),x])).values()].sort(compare);
function eventsPlusCenters(xs){const a=uniqsort(xs),out=[];
 for(let j=0;j<a.length;j++){out.push(a[j]);if(j+1<a.length)out.push(half(add(a[j],a[j+1])))}return out}
function classify(H,h,sg,b,a){
 const status=h.map((x,i)=>{const k=sg[i]?a:sub(b,a);return compare(R(x),k)<=0?"L":compare(R(x),b)>=0?"H":"M"});
 const signs=[]; for(let i=0;i<h.length;i++)for(let j=i;j<h.length;j++)if(status[i]==="M"&&status[j]==="M"&&sg[i]===sg[j]){
  signs.push(i+":"+j+":"+compare(R(h[i]+h[j]),add(b,sg[i]?a:sub(b,a))));
 }return {status,signs,sig:status.join("")+"|"+signs.join(",")};
}
function checkWidth(H,h,sg,Bmax,b,a){
 const cl=classify(H,h,sg,b,a), low=h.filter((_,i)=>cl.status[i]==="L").reduce((x,y)=>x>y?x:y,H/4n);
 const high=h.filter((_,i)=>cl.status[i]==="H").reduce((x,y)=>x<y?x:y,Bmax);
 const mid=h.map((_,i)=>i).filter(i=>cl.status[i]==="M");
 if(mid.some(i=>h[i]<low||h[i]>high))return null;
 const g=x=>H*H-x*x,A=g(low),B=g(high);
 const L=[[B,B]],U=[[A,A]];
 for(const i of mid){L.push([B,g(h[i])]);U.push([A,g(h[i])]);}
 for(const q of cl.signs){const [i,j,s]=q.split(":").map(Number);if(s>0)L.push([g(h[i]),g(h[j])]);if(s<0)U.push([g(h[i]),g(h[j])]);}
 const lower=L.reduce((x,y)=>compareSums(...x,...y)<0?y:x),upper=U.reduce((x,y)=>compareSums(...x,...y)>0?y:x);
 if(compareSums(...lower,...upper)>0)return null;return {lower,upper};
}
function enumerate(H,h,sg,Bmax){
 // independent reduced rational coordinates in H-scaled units, not 24H integer scale.
 const lm=R(H,2n),rm=R(Bmax),a0=R(H,4n);
 const lines=[[0n,H/4n],[1n,-H/4n]];
 for(let i=0;i<h.length;i++){lines.push(sg[i]?[0n,h[i]]:[1n,-h[i]])}
 for(let i=0;i<h.length;i++)for(let j=i;j<h.length;j++)if(sg[i]===sg[j])lines.push(sg[i]?[-1n,h[i]+h[j]]:[2n,-h[i]-h[j]]);
 const critical=[lm,rm,...h.map(x=>R(x)).filter(x=>closed(x,lm,rm))];
 for(const [m,c] of lines)for(const [n,e] of lines)if(m!==n){const p=R(e-c,m-n);if(closed(p,lm,rm))critical.push(p)}
 const seen=new Set(),witnesses=[];let samples=0,zero=0;
 for(const b of eventsPlusCenters(critical)){
  const a1=sub(b,a0),lev=[a0,a1];
  for(const [m,c]of lines){const v=add(mul(b,m),R(c));if(closed(v,a0,a1))lev.push(v)}
  for(const a of eventsPlusCenters(lev)){
   samples++;const cl=classify(H,h,sg,b,a);seen.add(cl.sig);zero+=cl.signs.some(x=>x.endsWith(":0"))?1:0;
   const good=checkWidth(H,h,sg,Bmax,b,a);
   if(good&&!witnesses.length)witnesses.push({b:key(b),a:key(a),lower:good.lower.map(String),upper:good.upper.map(String)});
  }
 }
 return {feasible:!!witnesses.length,witness:witnesses[0],seen,samples,zero};
}
function run(author){
 let rad=0;for(let a=0n;a<=12n;a++)for(let b=0n;b<=12n;b++)for(let c=0n;c<=12n;c++)for(let d=0n;d<=12n;d++){
 const s=compareSums(a,b,c,d);
 if(s!==author.cmpRadSum(a,b,c,d))throw Error("independent radical mismatch");rad++}
 const cases=[
 [1000000,[274392,282782,317367,396484,420742,499916],[1,0,0,0,0,0],561000],
 [1000,[251,376,498],[1,1,1],500],
 [1000,[0,1000],[0,1],600],
 [1000,[250,375,500],[1,1,1],500],
 [1000,[250,250,375,375,500,500],[0,1,0,1,0,1],500],
 [1200,[0,300,504,576,800,1200],[0,1,1,1,0,0],800],
 [1200,[300,300,450,450,600,600],[0,1,1,0,0,1],600],
 [1200,[321,413,491,653],[0,0,1,1],800],
 [120,[30,38,45,54,73,80],[0,1,0,1,1,0],80],
 [120,[31,45,58],[1,1,1],60],
 [120,[0,30,60,120],[1,0,1,0],61],
 [120,[],[],80],
 [120,[40,45,50],[1,1,1],80]
 ];
 const output=[];let grids=0;
 for(const [H0,h0,sg,B0]of cases){
  const H=BigInt(H0),h=h0.map(BigInt),B=BigInt(B0);
  const own=enumerate(H,h,sg,B),old=author.decideMenu(H,h,sg,B);
  if(own.feasible!==old.feasible)throw Error("independent feasibility mismatch");
  if(old.feasible){const den=BigInt(old.parameterDenominator),b=R(BigInt(old.b)*H,den),a=R(BigInt(old.a)*H,den);
   if(!closed(b,R(H,2n),R(B))||!closed(a,R(H,4n),sub(b,R(H,4n))))throw Error("author feasible parameter domain");
   const actual=checkWidth(H,h,sg,B,b,a);
   if(!actual||compareSums(...actual.lower,...old.Wradicands.map(BigInt))!==0||compareSums(...actual.upper,...old.upperRadicands.map(BigInt))!==0)
    throw Error("author witness exact width mismatch");
  }
  // Extra diagnostic: every signature on the half-H-unit lattice for modest H
  // must occur among exhaustive reduced-rational event samples.
  if(H<=120n)for(let bi=H;bi<=2n*B;bi++)for(let ai=H/2n;ai<=bi-H/2n;ai++){
   const sig=classify(H,h,sg,R(bi,2n),R(ai,2n)).sig;
   if(!own.seen.has(sig))throw Error("missed degenerate or interior sign vector");grids++;
  }
  output.push({H:H0,n:h0.length,B:B0,feasible:own.feasible,samples:own.samples,signVectors:own.seen.size,pairEqualSamples:own.zero,witness:own.witness});
 }
 // A direct boundary witness: strict middle pair sum equals tau, so no bound.
 const eq=classify(1000n,[420n,480n],[1,1],R(600n),R(300n));
 if(!eq.signs.includes("0:1:0"))throw Error("strict pair equality");
 // Exact 3-torsion cross sum independently check all residues, modulo 3.
 const K=[[1,0],[2,0],[0,1],[0,2]],sums=new Set();
 for(const x of K)for(const y of K)sums.add(((x[0]+y[0])%3)+","+((x[1]+y[1])%3));
 if(sums.size!==9)throw Error("3 cross");
 return {radicals:rad,menus:cases.length,gridSignatures:grids,threeCrossSum:sums.size,output};
}
