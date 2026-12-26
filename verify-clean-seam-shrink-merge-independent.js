"use strict";
const S=10n**30n,ck=(v,m)=>{if(!v)throw Error(m)};
function fl(a,b){let q=a/b;return a<0n&&a%b!==0n?q-1n:q}const ce=(a,b)=>-fl(-a,b);
const I=(a,b=1)=>[fl(BigInt(a)*S,BigInt(b)),ce(BigInt(a)*S,BigInt(b))],mn=a=>a.reduce((x,y)=>x<y?x:y),mx=a=>a.reduce((x,y)=>x>y?x:y);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));return[fl(mn(v),S),ce(mx(v),S)]},div=(a,b)=>{ck(b[0]>0n,"divisor");let lo=a.flatMap(x=>b.map(y=>fl(x*S,y))),hi=a.flatMap(x=>b.map(y=>ce(x*S,y)));return[mn(lo),mx(hi)]};
function square(a){let l=a[0]<=0n&&a[1]>=0n?0n:mn(a.map(x=>x*x)),h=mx(a.map(x=>x*x));return[fl(l,S),ce(h,S)]}
function sqrtInt(n){ck(n>=0n,"sqrt");let a=0n,b=1n<<BigInt(Math.ceil(n.toString(2).length/2)+1);while(b-a>1n){let x=(a+b)/2n;if(x*x<=n)a=x;else b=x}return a}
function sqrt(a){let l=sqrtInt(a[0]*S),h=sqrtInt(a[1]*S);return[l,h+(h*h<a[1]*S?1n:0n)]}
const f=a=>sqrt(sub(I(1),square(a))),lt=(a,b,m)=>ck(a[1]<b[0],m),gt=(a,b,m)=>lt(b,a,m),min=(a,b)=>[mn([a[0],b[0]]),mn([a[1],b[1]])],max=(a,b)=>[mx([a[0],b[0]]),mx([a[1],b[1]])];
const H=I(1,2),Q=I(1,4),m=I(12,5),M=I(13,5),W=I(23039,12500),b=I(1657,125000),D=I(1,25),d=I(663,50000),z=I(0),one=I(1);
ck(JSON.stringify(mul(m,W).map(String))===JSON.stringify(sub(sub(mul(I(2),M),I(3,4)),mul(I(2),b)).map(String)),"W exact identity");ck(JSON.stringify(add(square(m),one).map(String))===JSON.stringify(square(M).map(String)),"norm exact");
gt(d,b,"d>b");gt(D,d,"D>d");gt(D,mul(I(2),b),"D>2b");lt(mul(I(2),D),H,"outer diamonds vertically separate");
const g0=f(H),gm=f(Q),h0=sub(W,gm),hm=sub(W,g0),base=div(D,m),minfront=min(g0,h0),maxfront=max(gm,hm);
gt(minfront,I(4,5),"front min>.8");lt(maxfront,one,"front max<1");gt(minfront,base,"positive own horizontal difference");
const B=[[base,z],[z,D],[z,sub(H,D)],[base,H]],A=[[h0,z],[hm,Q],[h0,H]];
const dist=(p,q)=>add(square(sub(p[0],q[0])),square(sub(p[1],q[1])));
let tests=0,maxD=0n;for(let x of B)for(let y of A){let r=dist(x,y);lt(r,one,"source diameter vertex pair");maxD=mx([maxD,r[1]]);tests++}
lt(add(square(sub(hm,h0)),square(H)),one,"front-front");lt(add(square(base),square(H)),one,"base-base");
lt(add(square(sub(maxfront,minfront)),square(H)),one,"cross-source same-row front-front");
gt(sub(add(W,minfront),maxfront),one,"adjacent front separations");
gt(sub(W,mul(I(2),base)),one,"different source hole columns");
gt(sub(add(W,minfront),base),one,"farther left seam");gt(sub(sub(mul(I(2),W),maxfront),base),one,"farther right seam");
const U=s=>min(add(div(d,m),f(s)),f(sub(s,d))),u=add(U(Q),U(H)),ell=div(sub(sub(mul(I(2),M),I(3,4)),mul(I(2),d)),m);
gt(u,W,"own gap");lt(ell,W,"cross overlap");
const residual=div(mul(I(4),square(d)),mul(m,W)),source=div(mul(I(2),square(D)),mul(m,W));
lt(residual,source,"shrink");
const mo=I(249557,100000),bo=I(6811,500000),Mo=sqrt(add(square(mo),one)),Wo=div(sub(sub(mul(I(2),Mo),I(3,4)),mul(I(2),bo)),mo),Do=I(19,500);
let orig=div(mul(I(4),square(bo)),mul(mo,Wo));lt(residual,orig,"original comparison");gt(residual,I(143018,10**9),"not Parts");
let q=[I(973,1000),I(251,1000)],a=I(1,10000),c=I(1,100);
lt(f(I(251,1000)),q[0],"A lens excludes");gt(sub(Wo,f(I(499,1000))),q[0],"A companion includes");
for(let x of[a,c])lt(mul(add(mo,one),x),Do,"forced annulus open hole");
let p0=[sub(Wo,a),sub(I(3,4),a)],p1=[sub(Wo,c),sub(I(3,4),c)],q0=[a,a],q1=[c,c],distances=[dist(q,p0),dist(q,p1),dist(q,q0),dist(q,q1)];
gt(distances[0],one,"p0 far");lt(distances[1],one,"p1 near");gt(distances[2],one,"q0 far");lt(distances[3],one,"q1 near");
const fmt=x=>x.map(n=>Number(n)/Number(S));console.log(JSON.stringify({PASS:true,tests,sourceDiameterUpper:Number(maxD)/Number(S),u:fmt(u),ell:fmt(ell),residual:fmt(residual),source:fmt(source),original:fmt(orig),distances:distances.map(fmt)}));
