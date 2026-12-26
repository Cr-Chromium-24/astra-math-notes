/* Replay the six representatives of the Pritikin triple palette-recoding obstruction.
   Input: array of six certificate objects, as CERT. Pure BigInt fixed-point intervals. */
const P=10n**36n,abs=x=>x<0n?-x:x;
function floor(n,d){if(d<=0n)throw Error("positive denominator");let q=n/d,r=n%d;return r<0n?q-1n:q}
function ceil(n,d){return -floor(-n,d)}
function rat(a,b=1){a=BigInt(a);b=BigInt(b);return [floor(a*P,b),ceil(a*P,b)]}
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];let l=v.reduce((x,y)=>x<y?x:y),h=v.reduce((x,y)=>x>y?x:y);return [floor(l,P),ceil(h,P)]}
function div(a,b){if(b[0]<=0n)throw Error("positive divisor");let v=[floor(a[0]*P,b[0]),floor(a[0]*P,b[1]),floor(a[1]*P,b[0]),floor(a[1]*P,b[1])],w=[ceil(a[0]*P,b[0]),ceil(a[0]*P,b[1]),ceil(a[1]*P,b[0]),ceil(a[1]*P,b[1])];return [v.reduce((x,y)=>x<y?x:y),w.reduce((x,y)=>x>y?x:y)]}
function isqrt(x){if(x<0n)throw Error("negative sqrt");if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)/2n;if(z>=y)return y;y=z}}
function sqrt(a){if(a[0]<0n)throw Error("negative sqrt interval");let l=isqrt(a[0]*P),h=isqrt(a[1]*P);return [l,h*h===a[1]*P?h:h+1n]}
function sq(a){if(a[0]>=0n)return mul(a,a);if(a[1]<=0n)return mul(neg(a),neg(a));let h=abs(a[0])>a[1]?abs(a[0]):a[1];return [0n,ceil(h*h,P)]}
const chk=(a,msg)=>{if(!a)throw Error(msg)};
const less=(a,b)=>a[1]<b[0],greater=(a,b)=>a[0]>b[1];
const A3=sqrt(rat(3)),A11=sqrt(rat(11)),A33=sqrt(rat(33));
const m=rat(249557,100000),b=rat(6811,500000),H=rat(1,2),Q=rat(1,4),S=rat(3,4),zero=rat(0),one=rat(1),M=sqrt(add(sq(m),one));
const x0=div(sub(sub(M,H),b),m),x1=add(x0,div(Q,m)),W=add(x0,x1),bx=div(b,m);
const shape=[[bx,zero],[zero,b],[zero,sub(H,b)],[bx,H],[x0,H],[x1,Q],[x0,zero]];
const mulint=(a,k)=>mul(a,rat(k)),scale=(a,p,q)=>mul(a,rat(p,q));
const subP=(a,b)=>[sub(a[0],b[0]),sub(a[1],b[1])];
const dist2=(v)=>add(sq(v[0]),sq(v[1]));
const cross=(v,w)=>sub(mul(v[0],w[1]),mul(v[1],w[0]));
let diameterTests=0;for(let i=0;i<7;i++)for(let j=0;j<i;j++){chk(less(dist2(subP(shape[i],shape[j])),one),"diameter");diameterTests++}
chk(greater(sub(mulint(W,2),x1),one),"far column gap");
chk(greater(rat(7,4),one),"far row gap");
chk(greater(W,x1),"column width");
// The nearest same-hue P copies at (W,+3/4) and (W,-3/4)
// are separated strictly in their interiors by unit-width parallel lines,
// using exact support values mx+y in [b,M-b] and mW+3/4=2M-2b;
// the negative case follows y->1/2-y. These identities are symbolic.
function fieldXY(v,D,rot){let [a,b,c,d]=v;let x=scale(add(rat(a),mulint(A33,b)),1,D),y=scale(add(mulint(A3,c),mulint(A11,d)),1,D);
 let [u,w,h]=rot;return [sub(scale(x,u,h),scale(y,w,h)),add(scale(x,w,h),scale(y,u,h))]}
function norm(v,w,D){let [a,b,c,d]=v.slice(0,4).map((x,i)=>BigInt(x-w[i]));return {r:a*a+33n*b*b+3n*c*c+11n*d*d,s:2n*(a*b+c*d),D:BigInt(D)}}
function unit(v,w,D){let n=norm(v,w,D);return n.r===n.D*n.D&&n.s===0n}
function dist(v,w,D){let n=norm(v,w,D);return div(add(rat(n.r),mulint(A33,n.s)),rat(n.D*n.D))}
function mod3(j){return ((j%3)+3)%3}
function membership(v,need,D,rot){let [a,b_,c,d,lab,i,j]=v;chk(Number.isSafeInteger(i)&&Number.isSafeInteger(j),"row/slab");
 if(lab===0){chk([a,b_,c,d].every(x=>x===0)&&need===0,"root");
 return}
 chk(lab>=1&&lab<=6,"label");chk((lab<=3?1:4)+mod3(j)===lab,"phase");
 let p=fieldXY(v.slice(0,4),D,rot),x=lab<=3?sub(p[0],mulint(W,i)):sub(mulint(W,i+1),p[0]),y=sub(p[1],add(add(mulint(S,i),mulint(H,j)),lab<=3?zero:neg(Q)));
 let rr=rat(need+40,100000000); // caller passes margin in 1e-8 units; strict reserve 40 units
 for(let k=0;k<7;k++){let A=shape[k],B=shape[(k+1)%7],E=subP(B,A),C=neg(cross(E,subP([x,y],A)));
 chk(greater(C,zero),"tile halfspace "+lab+" "+i+" "+j);
 chk(greater(sq(C),mul(sq(rr),dist2(E))),"tile ball margin "+lab+" "+i+" "+j+" need "+need+" side "+k);
 }
}
function checkCert(c){let {mask,D,rot,verts,actions,final}=c,n=verts.length,rad=verts.map(v=>v[7]),lab=verts.map(v=>v[4]);
 chk(D===12&&rot.join(",")==="399,40,401"&&399*399+40*40===401*401,"field/rotation");
 chk(lab.filter(x=>x===0).length===1,"root singleton");
 chk(new Set(verts.map(v=>v.slice(0,4).join(","))).size===n,"distinct field vertices");
 let need=new Int32Array(n),triCount=0,edgeCount=0,overlapCount=0;
 for(let i=0;i<n;i++){let v=verts[i];chk(v.slice(0,8).every(Number.isSafeInteger),"integer data");chk(lab[i]===0||((mask>>lab[i])&1),"allowed palette");
 let r=rad[i],T=v[8];chk(r>=0&&r<10000000,"radius range");
 if(!r){chk(T===null,"nonball triangle");continue}
 chk(Array.isArray(T)&&T.length===3&&new Set(T).size===3&&T.includes(i),"ball triangle");
 for(let j of T){chk(Number.isInteger(j)&&j>=0&&j<n&&lab[j]!==0,"triangle old domain");need[j]=Math.max(need[j],10*r)}
 for(let a=0;a<3;a++)for(let b=0;b<a;b++)chk(unit(verts[T[a]],verts[T[b]],D),"triangle exact unit");
 triCount++}
 // Membership reserves 4e-7 beyond each needed ball radius for a common translation of the entire certificate.
 for(let i=0;i<n;i++)membership(verts[i],need[i],D,rot);
 let par=Int32Array.from({length:n},(_,i)=>i),rk=new Uint16Array(n);
 function find(x){chk(Number.isInteger(x)&&x>=0&&x<n,"vertex index");while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x}
 function eq(a,b){chk(find(a)===find(b),"prior equality")}
 function uni(a,b){a=find(a);b=find(b);if(a===b)return;if(rk[a]<rk[b])[a,b]=[b,a];par[b]=a;if(rk[a]===rk[b])rk[a]++}
 function edge(a,b){find(a);find(b);chk(a!==b,"edge distinct");if(!unit(verts[a],verts[b],D)){
 let r=rad[a]+rad[b];chk(r>0,"nonunit edge with no ball");let d=dist(verts[a],verts[b],D),lo=rat(Math.max(0,10000000-r),10000000),hi=rat(10000000+r,10000000);
 chk(greater(d,sq(lo))&&less(d,sq(hi)),"ball contacts");
 }edgeCount++}
 for(let a of actions){if(a[0]==="o"){chk(a.length===3,"overlap action");let [_,i,j]=a;find(i);find(j);let r=rad[i]+rad[j];chk(r>0&&less(dist(verts[i],verts[j],D),sq(rat(r,10000000))),"ball overlap");uni(i,j);overlapCount++}
 else{chk(a[0]==="d"&&a.length===15,"diamond action");let [_,p,q,u,v,...E]=a,roles=[[u,v],[u,p],[v,p],[u,q],[v,q]];for(let j=0;j<5;j++){let x=E[2*j],y=E[2*j+1];eq(x,roles[j][0]);eq(y,roles[j][1]);edge(x,y)}uni(p,q)}}
 chk(final.length===2,"final");edge(...final);eq(...final);
 return {mask,vertices:n,actions:actions.length,triangleBalls:triCount,overlapActions:overlapCount,edgeChecks:edgeCount,translationRadius:"4e-7"}
}
const X=[0,6,4,5,2,3,1],Y=[0,3,2,1,4,6,5];
function act(mask,p){let m=0;for(let i=1;i<=6;i++)if((mask>>i)&1)m|=1<<p[i];return m}
let all=new Set();for(let c of CERT){let orbit=new Set([c.mask,act(c.mask,X),act(c.mask,Y),act(act(c.mask,X),Y)]);for(let x of orbit){chk(!all.has(x),"orbit overlap");all.add(x)}console.log(checkCert(c))}
chk(all.size===20,"complete 20 triples");
for(let a=1;a<=6;a++)for(let b=a+1;b<=6;b++)for(let c=b+1;c<=6;c++)chk(all.has((1<<a)|(1<<b)|(1<<c)),"missing triple");
chk(less(mul(sq(rat(40,100000000)),add(sq(m),one)),sq(b)),"root translation inside hole");
console.log({diameterTests,paletteTriples:all.size,translationReserve:"4e-7",status:"PASS"});
