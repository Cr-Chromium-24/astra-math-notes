"use strict";
// Independent fixed-denominator interval implementation. All operations outward rounded.
const S=10n**70n;
function fl(n,d){if(d<0n)return fl(-n,-d);let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function ce(n,d){return -fl(-n,d)}
const Q=(n,d=1)=>[fl(BigInt(n)*S,BigInt(d)),ce(BigInt(n)*S,BigInt(d))];
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[1],-x[0]],sub=(x,y)=>add(x,neg(y));
function mul(x,y){let a=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]].sort((a,b)=>a<b?-1:a>b?1:0);return [fl(a[0],S),ce(a[3],S)]}
function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrt(x){if(x[1]<0n)throw Error("negative interval");let lo=x[0]<0n?0n:x[0];return [isqrt(lo*S),isqrt(x[1]*S)+1n]}
const sq=x=>mul(x,x),sign=x=>x[0]>0n?1:x[1]<0n?-1:0,Z=Q(0),I=Q(1);
const assert=(v,m)=>{if(!v)throw Error(m)};
const A=(p,q)=>[add(p[0],q[0]),add(p[1],q[1])],N=p=>[neg(p[0]),neg(p[1])],D=(p,q)=>A(p,N(q)),M=(p,x)=>[mul(p[0],x),mul(p[1],x)],dot=(p,q)=>add(mul(p[0],q[0]),mul(p[1],q[1])),cross=(p,q)=>sub(mul(p[0],q[1]),mul(p[1],q[0])),norm=p=>dot(p,p),d2=(p,q)=>norm(D(p,q));

const abs=x=>sign(x)<0?neg(x):x;
function div(x,y){assert(sign(y)!==0,"denominator");if(sign(y)<0)return div(neg(x),neg(y));return mul(x,[fl(S*S,y[1]),ce(S*S,y[0])])}
const f=sqrt(Q(5)),s=mul(sub(f,I),Q(1,4)),c=sqrt(mul(add(Q(5),f),Q(1,8))),tau=mul(add(I,f),Q(1,2)),R2=mul(add(Q(25),mul(Q(9),f)),Q(1,10)),R=sqrt(R2),r=div(I,mul(Q(2),c)),X=add(r,mul(tau,c)),Y=Q(1,2);
const mod=i=>((i%5)+5)%5,perp=p=>[neg(p[1]),p[0]];
function rot(v,i){i=mod(i);while(i--)v=[sub(mul(s,v[0]),mul(c,v[1])),add(mul(c,v[0]),mul(s,v[1]))];return v}
let Pts={O:[Z,Z]};let base={P:[r,Z],T:[sub(X,c),add(Y,s)],U:[X,Y],L:[X,neg(Y)],S:[add(r,c),s],s:[add(r,c),neg(s)],Q:[add(I,mul(r,s)),Y],q:[add(I,mul(r,s)),neg(Y)],W:[mul(R,mul(tau,Y)),mul(R,mul(Q(2),mul(s,c)))]};
for(let i=0;i<5;i++)for(let [tag,p] of Object.entries(base))Pts[tag+i]=rot(p,i);
const get=tag=>{assert(!!Pts[tag],"bad label "+tag);return Pts[tag]};
const seg=(a,b)=>({a,b}),arc=(a,b,o,rad=I)=>({a,b,o,rad});
let tiles=[{tag:"C",hue:0,edges:Array.from({length:5},(_,i)=>arc("P"+i,"P"+mod(i+1),"P"+mod(i+3)))}];
for(let i=0;i<5;i++){let j=mod(i+1),J=mod(i+3);
 tiles.push({tag:"V"+i,hue:1+2*i%5,edges:[seg("P"+i,"q"+i),seg("q"+i,"s"+i),arc("s"+i,"S"+i,"P"+i),seg("S"+i,"Q"+i),seg("Q"+i,"P"+i)]});
 tiles.push({tag:"E"+i,hue:1+(2*i+1)%5,edges:[arc("P"+i,"P"+j,"P"+J),seg("P"+j,"q"+j),arc("q"+j,"T"+i,"P"+i),arc("T"+i,"Q"+i,"P"+j),seg("Q"+i,"P"+i)]});
 tiles.push({tag:"O"+i,hue:0,edges:[arc("s"+i,"S"+i,"P"+i),seg("S"+i,"U"+i),arc("U"+i,"L"+i,"O",R),seg("L"+i,"s"+i)]});
 tiles.push({tag:"F"+i,hue:1+(2*i+3)%5,edges:[seg("S"+i,"Q"+i),arc("Q"+i,"T"+i,"P"+j),seg("T"+i,"W"+i),arc("W"+i,"U"+i,"O",R),seg("U"+i,"S"+i)]});
 tiles.push({tag:"G"+i,hue:1+(2*i+4)%5,edges:[seg("s"+j,"q"+j),arc("q"+j,"T"+i,"P"+i),seg("T"+i,"W"+i),arc("W"+i,"L"+j,"O",R),seg("L"+j,"s"+j)]});
}
const tile=t=>tiles.find(z=>z.tag===t),verts=t=>t.edges.map(e=>e.a),P=get("P0"),U=get("U0"),L=get("L0"),T=get("T0"),Sm=get("s0"),Sp=get("S0");
function on(e,v){let a=D(get(e.a),get(e.o)),b=D(get(e.b),get(e.o)),z=sign(cross(a,b));assert(z!==0,"arc orientation uncertain");return z*sign(cross(a,v))>=0&&z*sign(cross(v,b))>=0}
function extrema(Pname,hue,owner,contacts){
 let p=get(Pname),records=[];
 for(let t of tiles.filter(x=>x.hue===hue)){
  let goal=t.tag===owner?-1:1,Nt=0,eqs=[];
  for(let i=0;i<t.edges.length;i++){let e=t.edges[i],a=get(e.a),b=get(e.b);
   for(let side of ["a","b"]){let q=get(e[side]),z=sign(sub(d2(p,q),I));Nt++;if(t.tag===owner&&contacts.includes(e[side])){assert(z===0,"analytic contact not enclosed");eqs.push(side+i)}else assert(z===goal,t.tag+" strict endpoint "+Pname+" "+e[side])}
   if(!e.o){if(goal===1){let v=D(b,a),p0=D(p,a),T=dot(v,p0),L=norm(v);if(sign(T)>=0&&sign(sub(L,T))>=0){Nt++;assert(sign(sub(sq(cross(v,p0)),L))===1,"foot "+t.tag)}}}
   else{let w=D(p,get(e.o)),A=norm(w);assert(sign(A)===1,"unexpected anchor");for(let k of [1,-1])if(on(e,k===1?w:N(w))){Nt++;let v=k===1?sub(sqrt(A),e.rad):add(sqrt(A),e.rad);assert(sign(sub(sq(v),I))===goal,"radial "+t.tag+" "+Pname)}}
  }
  records.push({tag:t.tag,N:Nt,eqs});
 }return records;
}
console.log(JSON.stringify({upper:extrema("U0",4,"F0",["T0"]),lower:extrema("L0",3,"G4",["T4"])}));
console.log(JSON.stringify({redU:extrema("U0",0,"O0",["L0","s0"]),redL:extrema("L0",0,"O0",["U0","S0"])}));
// Endpoints analytically known as exact unit; every unlisted pair must interval-separate.
function exactPair(a,b){return [a,b].sort().join("/")}
let bars=new Set();for(let i=0;i<5;i++){let j=mod(i+1);for(let [a,b] of [["P"+i,"P"+mod(i+2)],["P"+i,"T"+i],["P"+j,"T"+i],["U"+i,"T"+i],["L"+j,"T"+i],["U"+i,"L"+i]])bars.add(exactPair(a,b));}
assert(bars.size===30,"bar size");let core=Object.keys(Pts).filter(x=>/^[PTUL]\d$/.test(x));
let cnt=0;for(let i=0;i<core.length;i++)for(let j=0;j<i;j++){let A=core[i],B=core[j],sg=sign(sub(d2(get(A),get(B)),I)),expected=bars.has(exactPair(A,B));if(expected){assert(sg===0,"bar not enclosed");cnt++;}else assert(sg!==0,"unlisted core equality")}
assert(cnt===30,"core count");
function tagsFor(A,B){let ret=[];for(let i=0;i<tiles.length;i++)for(let j=i;j<tiles.length;j++)if(tiles[i].hue===tiles[j].hue){let a=verts(tiles[i]),b=verts(tiles[j]);if(a.includes(A)&&b.includes(B)||a.includes(B)&&b.includes(A))ret.push(tiles[i].tag+"/"+tiles[j].tag)}return ret}
for(let i=0;i<5;i++){let j=mod(i+1);for(let [a,b,t] of [["U"+i,"L"+i,"O"+i],["U"+i,"T"+i,"F"+i],["L"+j,"T"+i,"G"+i]])assert(tagsFor(a,b).join()===t+"/"+t,"released bar wrongly shared")}
for(let n of [0,1,2,3,4]){for(let [tag,eqs] of [["O"+n,[["U"+n,"L"+n],["U"+n,"s"+n],["L"+n,"S"+n]]],["F"+n,[["T"+n,"U"+n]]],["G"+n,[["T"+n,"L"+mod(n+1)]]]]){
 let vs=verts(tile(tag)),known=new Set(eqs.map(([a,b])=>exactPair(a,b)));
 for(let i=0;i<vs.length;i++)for(let j=0;j<i;j++){let key=exactPair(vs[i],vs[j]),sg=sign(sub(d2(get(vs[i]),get(vs[j])),I));if(known.has(key))assert(sg===0,"known equal");else assert(sg<0,"unexpected diameter endpoint "+tag+" "+key)}
}}
let caps=core.filter(x=>/^[UL]/.test(x)),far=0,unit=0,sameHue=0;
function repHue(n){let i=+n[1];return 1+((2*i+(n[0]==="U"?3:2))%5)}
for(let i=0;i<caps.length;i++)for(let j=0;j<i;j++){let a=caps[i],b=caps[j];if(a[1]===b[1]){assert(sign(sub(d2(get(a),get(b)),I))===0&&repHue(a)!==repHue(b),"same petal");unit++}else{assert(sign(sub(d2(get(a),get(b)),I))===1,"cross cap");far++;if(repHue(a)===repHue(b))sameHue++;}}
console.log(JSON.stringify({coreBars:cnt,deletedPairs:15,unit,far,sameHue}));
// Strict witness enumeration with independent line subdivision grid.
function strictBlock(Pname,hues){let p=get(Pname),records=[];
 for(let hue of hues){let tags=[];for(let t of tiles.filter(x=>x.hue===hue)){let pts=t.edges.map(e=>get(e.a));for(let e of t.edges)if(!e.o)for(let k=1;k<32;k++)pts.push(A(get(e.a),M(D(get(e.b),get(e.a)),Q(k,32))));if(pts.some(q=>sign(sub(d2(p,q),I))===1)&&pts.some(q=>sign(sub(d2(p,q),I))===-1))tags.push(t.tag);}
 assert(tags.length,"no strict witness "+Pname+"/"+hue);records.push([hue,tags]);}
 return records
}
console.log(JSON.stringify({U:strictBlock("U0",[1,2,3,5]),L:strictBlock("L0",[1,2,4,5]),T:strictBlock("T0",[0,1,3]),P:strictBlock("P0",[3,4])}));
// Strict inward contact derivative, actual cone angles/projections.
const Ucone=[D(Sp,U),[Y,neg(X)]],scone=[D(L,Sm),perp(D(Sm,P))];
for(let d of Ucone){assert(sign(dot(d,D(Sm,U)))===1,"old U-s contact");assert(sign(neg(d[1]))===1&&sign(sub(mul(Q(16),sq(d[1])),norm(d)))===1,"outer projection >1/4")}
for(let d of scone)assert(sign(dot(d,D(U,Sm)))===1,"old s-U contact");
assert(sign(cross(Ucone[0],Ucone[1]))===1,"O nonreflex");
assert(sign(dot(D(Sp,L),perp(D(Sp,P))))===1,"S inward shortening");
let eF=[c,neg(s)],Tcone=[D(get("Q0"),T),D(get("W0"),T)],Acone=[D(Sp,U),[neg(Y),X]];
for(let d of [...Tcone,...Acone.map(N)]){let p=dot(d,eF);assert(sign(p)===1&&sign(sub(mul(Q(9),sq(p)),norm(d)))===1,"F cone projection >1/3")}
const n36=[div(tau,Q(2)),mul(Q(2),mul(s,c))],n54=[n36[1],n36[0]],n18=[c,s],r72=[s,neg(c)],r36=[n36[0],neg(n36[1])],r108=[neg(s),neg(c)];
// Exact angle boundary relations are independently proved from trig below; interval includes zero.
function enclosed0(x,m){assert(sign(x)===0,m)}
enclosed0(sub(dot([Z,I],r72),neg(mul(tau,dot(eF,r72)))),"-tau ratio");enclosed0(add(mul(tau,dot([Z,I],r36)),dot(eF,r36)),"-1/tau ratio");
for(let [a,b] of [["P0","T0"],["P1","T0"],["U0","T0"],["L1","T0"]])assert(bars.has(exactPair(a,b)),"anchor bar absent");
let n0=D(T,P),n1=D(T,get("P1"));enclosed0(dot(n1,r72),"P1 wedge zero boundary");assert(sign(dot(n1,r36))===1,"P1 wedge strict");enclosed0(dot(n0,r36),"P0 wedge zero boundary");assert(sign(dot(n0,r72))===-1,"P0 wedge strict");
assert(sign(dot(n0,[Z,Q(-1)]))===-1&&sign(dot(n1,eF))===1,"leaf sign");
assert(sign(sub(sq(dot(n0,[Z,Q(-1)])),Q(1,4)))===1&&sign(sub(sq(dot(n1,eF)),Q(1,4)))===1,"leaf >1/2");
let n162=[neg(c),s];
enclosed0(dot(n162,r108),"central zero boundary");assert(sign(dot(n162,r72))===-1,"central lower negative");
enclosed0(dot(n18,r72),"V zero boundary");assert(sign(dot(n18,r108))===-1,"V lower negative");
for(let v of [r72,r108])assert(sign(dot(n54,v))===-1,"E lower negative");
assert(tile("C").edges.some(e=>e.o==="P0"&&e.rad),"central arc");assert(tile("V0").edges.some(e=>e.o==="P0"),"V arc");assert(tile("E0").edges.some(e=>e.o==="P0"),"E arc");
console.log("Independent cones, palette paths and leaf directions PASS.");
// All numerical constants using outward fixed-denominator intervals, independent of exact field code.
const width=add(div(s,c),div(I,mul(Q(2),X))),lambda=mul(Q(1,2),sub(mul(Q(15),f),Q(25))),kappa=div(Q(2),add(I,mul(mul(Q(2),X),div(s,c))));
const coeff1=mul(mul(R2,width),sq(lambda)),coeff5=mul(Q(5),mul(mul(R2,width),sq(kappa)));
const f0=div(c,mul(Q(2),X)),k=add(s,f0),AA=div(Q(5),mul(sq(c),width)),BB=mul(Q(10),div(n54[1],n54[0])),g=div(mul(AA,f0),add(AA,BB)),coef3=mul(mul(Q(4),R2),add(mul(AA,sq(sub(f0,g))),mul(BB,sq(g)))),low=div(mul(mul(Q(20),R2),sq(f0)),mul(c,add(k,Q(2))));
for(let [v,lo,hi] of [[coeff1,Q(46),Q(47)],[coeff5,Q(93,10),Q(94,10)],[coef3,Q(546,100),Q(547,100)],[low,Q(198,100),Q(199,100)]])assert(sign(sub(v,lo))===1&&sign(sub(hi,v))===1,"coefficient bound");
enclosed0(sub(kappa,mul(Q(1,2),sub(mul(Q(3),f),Q(5)))),"kappa interval");enclosed0(sub(g,mul(Q(1,8),sub(Q(3),f))),"g interval");
const num=v=>v.map(z=>Number(z)/Number(S));
console.log(JSON.stringify({coeff1:num(coeff1),coeff5:num(coeff5),f:num(f0),g:num(g),coef3:num(coef3),low:num(low)}));
