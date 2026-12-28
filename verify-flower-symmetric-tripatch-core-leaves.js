
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a};
function norm(a,d=1n){if(d<0n){a=a.map(x=>-x);d=-d}let g=d;for(let x of a)g=gcd(g,x);return {a:a.map(x=>x/g),d:d/g}}
const z=()=>Array(8).fill(0n),Q=(a,b=1)=>{let u=z();u[0]=BigInt(a);return norm(u,BigInt(b))};
function basis(i){let a=z();a[i]=1n;return norm(a)}
const U=basis(1),C=basis(2),R=basis(4);
function add(x,y){return norm(x.a.map((v,i)=>v*y.d+y.a[i]*x.d),x.d*y.d)}
function neg(x){return {a:x.a.map(v=>-v),d:x.d}}
function sub(x,y){return add(x,neg(y))}
const prod=Array.from({length:8},()=>Array(8));
for(let a=0;a<8;a++)for(let b=0;b<8;b++){
 let i=(a&1)+(b&1),j=((a>>1)&1)+((b>>1)&1),k=((a>>2)&1)+((b>>2)&1),P=[[i,1n]],den=1n;
 if(j===2){P=P.flatMap(([i,x])=>[[i,x*5n],[i+1,x]]);den*=8n;j=0}
 if(k===2){P=P.flatMap(([i,x])=>[[i,x*25n],[i+1,x*9n]]);den*=10n;k=0}
 let A=z();for(let [i,x] of P)A[(i%2)+2*j+4*k]+=x*5n**BigInt(i>>1)*(80n/den);prod[a][b]=A;
}
function mul(x,y){let a=z();for(let i=0;i<8;i++)if(x.a[i])for(let j=0;j<8;j++)if(y.a[j]){let q=x.a[i]*y.a[j],p=prod[i][j];for(let k=0;k<8;k++)a[k]+=q*p[k]}return norm(a,80n*x.d*y.d)}
const sq=x=>mul(x,x),zero=Q(0),one=Q(1),half=Q(1,2);
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
const S=10n**80n;
let ulo=isqrt(5n*S*S),uhi=ulo+1n,clo=isqrt((5n*S+ulo)*S/8n),chi=isqrt((5n*S+uhi)*S/8n)+1n,rlo=isqrt((25n*S+9n*ulo)*S/10n),rhi=isqrt((25n*S+9n*uhi)*S/10n)+1n;
function imul([a,b],[c,d]){return[a*c/S,(b*d+S-1n)/S]}
let BI=[];
for(let i=0;i<8;i++){let a=[S,S];if(i&1)a=imul(a,[ulo,uhi]);if(i&2)a=imul(a,[clo,chi]);if(i&4)a=imul(a,[rlo,rhi]);BI.push(a)}
function sign(x){if(x.a.every(v=>v===0n))return 0;let l=0n,h=0n;for(let i=0;i<8;i++){let v=x.a[i],[a,b]=BI[i];if(v>=0){l+=v*a;h+=v*b}else{l+=v*b;h+=v*a}}if(l>0n)return 1;if(h<0n)return -1;throw Error("unresolved algebraic sign "+x.a.join(","))}
const cmp=(a,b)=>sign(sub(a,b)),abs=a=>sign(a)<0?neg(a):a,eq=(a,b)=>cmp(a,b)===0;
function approx(x){let D=Number(x.d),r=0;let v=[1,Math.sqrt(5),Math.cos(Math.PI/10),Math.sqrt((25+9*Math.sqrt(5))/10)];for(let i=0;i<8;i++)r+=Number(x.a[i])/D*[1,v[1]][i&1]*[1,v[2]][(i>>1)&1]*[1,v[3]][(i>>2)&1];return r}
const va=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],vs=(a,b)=>[sub(a[0],b[0]),sub(a[1],b[1])],vn=a=>[neg(a[0]),neg(a[1])],vm=(a,b)=>[mul(a[0],b),mul(a[1],b)],dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),n2=a=>dot(a,a),d2=(a,b)=>n2(vs(a,b)),perp=a=>[neg(a[1]),a[0]],same=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]);
const tau=mul(add(one,U),half),s=mul(sub(U,one),Q(1,4)),r=mul(C,mul(sub(Q(5),U),Q(1,5))),P=[r,zero],Qp=[add(one,mul(r,s)),half],Qm=[Qp[0],neg(half)],Sp=[add(r,C),s],Sm=[Sp[0],neg(s)],Ux=add(r,mul(tau,C)),Up=[Ux,half],Um=[Ux,neg(half)],Tp=[sub(Ux,C),add(half,s)],W=[mul(R,mul(tau,half)),mul(R,mul(Q(2),mul(s,C)))];
function rot(p,n=1){n=((n%5)+5)%5;while(n--)p=[sub(mul(s,p[0]),mul(C,p[1])),add(mul(C,p[0]),mul(s,p[1]))];return p}
const ref=p=>[p[0],neg(p[1])],Pn=rot(P),Qn=rot(Qm),O=[zero,zero];
const seg=(a,b)=>({type:0,a,b}),arc=(a,b,c,rs=one)=>({type:1,a,b,c,rs});
const proto=[];
let central=[];for(let i=0;i<5;i++)central.push(arc(rot(P,i),rot(P,i+1),rot(P,i+3)));
const V=[seg(P,Qm),seg(Qm,Sm),arc(Sm,Sp,P),seg(Sp,Qp),seg(Qp,P)];
const ET=[arc(P,Pn,rot(P,3)),seg(Pn,Qn),arc(Qn,Tp,P),arc(Tp,Qp,Pn),seg(Qp,P)];
const OT=[arc(Sm,Sp,P),seg(Sp,Up),arc(Up,Um,O,sq(R)),seg(Um,Sm)];
const F=[seg(Sp,Qp),arc(Qp,Tp,Pn),seg(Tp,W),arc(W,Up,O,sq(R)),seg(Up,Sp)];
function trans(A,f){return A.map(a=>a.type?arc(f(a.a),f(a.b),f(a.c),a.rs):seg(f(a.a),f(a.b)))}
const G=trans(F,p=>rot(ref(p)));
const tiles=[{color:0,tag:"C",edges:central}];for(let i=0;i<5;i++)for(let [A,c,tag] of [[V,1+(2*i)%5,"V"],[ET,1+(2*i+1)%5,"E"],[OT,0,"O"],[F,1+(2*i+3)%5,"F"],[G,1+(2*i+4)%5,"G"]])tiles.push({color:c,tag:tag+i,edges:trans(A,p=>rot(p,i))});
// Exact field identities for radii and skeleton.
function assert(x,msg){if(!x)throw Error(msg)}
assert(eq(n2(Up),sq(R))&&eq(n2(W),sq(R)),"outer radii");
for(let a of tiles)for(let e of a.edges)if(e.type){assert(eq(d2(e.a,e.c),e.rs)&&eq(d2(e.b,e.c),e.rs),"arc radius "+a.tag);assert(sign(cr(vs(e.a,e.c),vs(e.b,e.c)))!==0,"proper minor arc")}
// Does a direction lie in the closed minor arc? Exact cross signs, no trig.
function on(e,v){if(sign(n2(v))===0)return false;let a=vs(e.a,e.c),b=vs(e.b,e.c),s0=sign(cr(a,b));return s0*sign(cr(a,v))>=0&&s0*sign(cr(v,b))>=0}
// Compare absolute sum or difference of sqrt(A),sqrt(B) against 1, no radicals evaluated.
function absSumCmp(A,B,sg){let L=sub(add(A,B),one),P=mul(Q(4),mul(A,B));if(sg>0){if(sign(L)>0)return 1;return cmp(P,sq(L));}if(sign(L)<0)return -1;return cmp(sq(L),P)}
// Compare sqrt(A)+sg*sqrt(B) to integer k.
function sumCmp(A,B,sg,k){
 if(sg===1){if(k<0)return 1;if(k===0)return sign(add(A,B));let L=sub(Q(k*k),add(A,B));if(sign(L)<0)return 1;return cmp(mul(Q(4),mul(A,B)),sq(L))}
 if(k===0)return cmp(A,B);if(k<0)return -sumCmp(B,A,-1,-k);
 let L=sub(sub(A,B),Q(k*k));if(sign(L)<0)return -1;return cmp(sq(L),mul(Q(4*k*k),B))
}
function absCombo(A,B,sg,k){let a=sumCmp(A,B,sg,-1-k),b=sumCmp(A,B,sg,1-k);return a<0||b>0?1:a===0||b===0?0:-1}
function arcCombo(A,e,f,s1,s2){
 // distance |sqrt(A)+s2 sqrt(f.rs)-s1 sqrt(e.rs)|; radii either 1 or R
 if(eq(e.rs,one)&&eq(f.rs,one))return absCombo(A,zero,1,s2-s1);
 if(eq(e.rs,one))return absCombo(A,f.rs,s2,-s1);
 if(eq(f.rs,one))return absCombo(A,e.rs,-s1,s2);
 if(s1===s2)return cmp(A,one);
 return absSumCmp(A,mul(Q(4),e.rs),s2)
}

function inv(x){function cj(x,b){return {a:x.a.map((v,i)=>i&b?-v:v),d:x.d}}assert(x.a.slice(4).every(q=>q===0n),"not quartic");let y=cj(x,2),u=mul(x,y),v=cj(u,1),w=mul(u,v);assert(u.a.slice(2).every(q=>q===0n)&&w.a.slice(1).every(q=>q===0n)&&w.a[0]!==0n,"norm");return mul(mul(y,v),norm([w.d,...Array(7).fill(0n)],w.a[0]))}
let w=add(mul(s,inv(C)),inv(mul(Q(2),Ux))),f=mul(C,inv(mul(Q(2),Ux))),tan54=mul(mul(tau,half),inv(mul(Q(2),mul(s,C)))),A=mul(Q(5),inv(mul(sq(C),w))),B=mul(Q(10),tan54),g=mul(mul(A,f),inv(add(A,B))),coef=mul(mul(Q(4),sq(R)),add(mul(A,sq(sub(f,g))),mul(B,sq(g))));
assert(sign(g)>0&&cmp(g,f)<0,"depth fractions");assert(cmp(coef,Q(546,100))>0&&cmp(coef,Q(547,100))<0,"coefficient 5.46..5.47");
assert(eq(g,mul(sub(Q(3),U),Q(1,8))),"exact g"); // (3-sqrt5)/8 = .0954915
console.log(JSON.stringify({f:approx(f),A:approx(A),B:approx(B),g:approx(g),coef:approx(coef)}));
// Full reference core-edge deletion tags.
let pts=[];for(let i=0;i<5;i++)for(let [p,tag] of [[P,"P"],[Tp,"T"],[Up,"U"],[Um,"L"]])pts.push({p:rot(p,i),tag,i});
let bars=0,del=0;for(let i=0;i<20;i++)for(let j=0;j<i;j++)if(eq(d2(pts[i].p,pts[j].p),one)){
 bars++;let a=pts[i],b=pts[j],p=a.tag==="T"?a:b.tag==="T"?b:null,q=p===a?b:a;if(!p||!["U","L"].includes(q.tag))continue;
 del++;let target=(q.tag==="U"?"F":"G")+p.i,hit=[];
 for(let k=0;k<tiles.length;k++)for(let l=k;l<tiles.length;l++)if(tiles[k].color===tiles[l].color){
 let A=tiles[k].edges.map(e=>e.a),B=tiles[l].edges.map(e=>e.a);
 if((A.some(z=>same(z,p.p))&&B.some(z=>same(z,q.p)))||(A.some(z=>same(z,q.p))&&B.some(z=>same(z,p.p))))hit.push([tiles[k].tag,tiles[l].tag])
 }
 assert(JSON.stringify(hit)===JSON.stringify([[target,target]]),"deleted bar affects wrong family "+target);
}
assert(bars===30&&del===10,"30 core bars and ten T-cap deleted");
for(let tag of ["F0","G0"]){let corners=tiles.find(t=>t.tag===tag).edges.map(e=>e.a),c=[];for(let i=0;i<corners.length;i++)for(let j=0;j<i;j++)if(eq(d2(corners[i],corners[j]),one))c.push([i,j]);assert(JSON.stringify(c)===JSON.stringify([[4,2]]),"sole F/G contact "+tag)}
// Red point comparisons at U and L, including only U/L + U/s0 endpoint equalities.
for(let [p,contacts] of [[Up,[Um,Sm]],[Um,[Up,Sp]]]){
 let rec=[];
 for(let T of tiles.filter(t=>t.color===0)){
  let goal=T.tag==="O0"?-1:1,N=0,E=[];
  function test(q,label){N++;let v=cmp(d2(p,q),one);assert(v===goal||v===0,"bad red endpoint");if(v===0){assert(T.tag==="O0"&&contacts.some(a=>same(q,a)),"red equality endpoint");E.push(label)}}
  for(let j=0;j<T.edges.length;j++){
   let e=T.edges[j];test(e.a,"a"+j);test(e.b,"b"+j);
   if(e.type===0){if(goal===1){let v=vs(e.b,e.a),a=dot(v,vs(p,e.a));if(sign(a)>=0&&cmp(a,n2(v))<=0){assert(cmp(sq(cr(v,vs(p,e.a))),n2(v))>0,"red segment");N++}}}
   else{let z=vs(p,e.c),D=n2(z);assert(sign(D)!==0,"red anchor");for(let k of [1,-1])if(on(e,k===1?z:vn(z))){assert(absSumCmp(D,e.rs,-k)===goal,"red radial normal");N++}}
  }rec.push({tag:T.tag,N,E})
 }
 assert(rec.find(x=>x.tag==="O0").E.length===4,"O0 contact count");
 console.log(JSON.stringify(rec))
}
// Strict inward rays for F0 at its T,U maximal contact and for O0's U/s.
let Td=vs(Up,Tp),Tdirs=[vn(perp(vs(Tp,Pn))),vs(W,Tp)],Udirs=[vs(Sp,Up),[neg(half),Ux]];
for(let d of Tdirs){let z=dot(d,Td);assert(sign(z)>0&&cmp(mul(Q(9),sq(z)),n2(d))>0,"T inward projection >1/3");}
for(let d of Udirs){let z=dot(d,vn(Td));assert(sign(z)>0&&cmp(mul(Q(9),sq(z)),n2(d))>0,"U inward projection >1/3");}
let Ucone=[vs(Sp,Up),[half,neg(Ux)]],scone=[vs(Um,Sm),perp(vs(Sm,P))];
for(let d of Ucone)assert(sign(dot(d,vs(Sm,Up)))>0,"O U inward");
for(let d of scone)assert(sign(dot(d,vs(Up,Sm)))>0,"O s inward");
// Negative local y sector in F0 at U and its complementary angle.
// Old outgoing F0 U tangent points CCW to W, y>0; side U->S y<0.
assert(sign(Udirs[0][0])<0&&sign(Udirs[0][1])<0&&sign(Udirs[1][0])<0&&sign(Udirs[1][1])>0&&sign(cr(Udirs[1],Udirs[0]))>0,"F0 U wedge");
// T rays at angles -72 and 36 (exact unnormalized vectors).
let n36=[mul(tau,half),mul(Q(2),mul(s,C))],nNeg72=[s,neg(C)];
assert(sign(cr(n36,Tdirs[1]))===0&&sign(dot(n36,Tdirs[1]))>0,"T W ray");
assert(sign(cr(nNeg72,Tdirs[0]))===0&&sign(dot(nNeg72,Tdirs[0]))>0,"T Q ray");
// All cross-petal cap pairs strictly far (new red patches in all ten).
let cap=[];for(let i=0;i<5;i++)cap.push([rot(Up,i),i],[rot(Um,i),i]);let far=0;
for(let i=0;i<10;i++)for(let j=0;j<i;j++)if(cap[i][1]!==cap[j][1]){assert(cmp(d2(cap[i][0],cap[j][0]),one)>0,"cross-petal cap");far++}
assert(far===40,"forty cross-petal cap pairs");
console.log("All exact F/G and red contact inventories, strict cones, and cross-petal new red clearances verified.");

// Exterior blockers at T0 used in the exact four-point chain.
function strictBlockerAt(p,hue){let hit=[];for(let f of tiles.filter(t=>t.color===hue)){let E=f.edges.map(e=>e.a);for(let e of f.edges)if(!e.type)for(let k=1;k<16;k++)E.push(va(e.a,vm(vs(e.b,e.a),Q(k,16))));if(E.some(q=>cmp(d2(p,q),one)<0)&&E.some(q=>cmp(d2(p,q),one)>0))hit.push(f.tag)}assert(hit.length,"no strict blocker "+hue);return hit}
console.log(JSON.stringify({T0:[0,1,3].map(h=>[h,strictBlockerAt(Tp,h)]),U0:[1,2,3,5].map(h=>[h,strictBlockerAt(Up,h)]),L0:[1,2,4,5].map(h=>[h,strictBlockerAt(Um,h)])}));
assert(eq(d2(Tp,Pn),one)&&eq(d2(Tp,P),one),"T unit P points");
assert(tiles.find(t=>t.tag==="E0").edges.some(e=>same(e.a,Pn)),"E0 P1 anchor");
assert(tiles.find(t=>t.tag==="E4").edges.some(e=>same(e.a,P))&&tiles.find(t=>t.tag==="E4").edges.some(e=>cmp(d2(Tp,e.a),one)>0),"E4 P0 far contact");
// F-only wedge endpoints in (q,q') projection coordinates. Angles -72 to -36.
let eF=vs(Up,Tp),eG=vs(rot(Um),Tp),nA=[s,neg(C)],nB=[mul(tau,half),neg(mul(Q(2),mul(s,C)))];
assert(eq(n2(eF),one)&&eq(n2(eG),one)&&eq(dot(eF,eG),neg(s))&&eq(cr(eF,eG),C),"F/G axes");
assert(sign(dot(nA,eF))>0&&eq(dot(nA,eG),neg(mul(tau,dot(nA,eF)))),"lower wedge ratio -phi");
assert(sign(dot(nB,eF))>0&&eq(dot(nB,eG),neg(mul(inv(tau),dot(nB,eF)))),"upper wedge ratio -1/phi");
assert(sign(cr(nA,nB))>0,"wedge angular order");
for(let d of [nA,nB]){assert(sign(dot(d,vs(Pn,Tp)))<=0,"E0 opposite");assert(sign(dot(d,vs(P,Tp)))>=0,"E4 towards")}
assert(sign(dot(nB,vs(Pn,Tp)))<0&&sign(dot(nA,vs(P,Tp)))>0,"strict interior blockers");
let kk=mul(C,w),Klower=mul(Q(20),mul(sq(R),mul(sq(f),inv(mul(C,add(kk,Q(2)))))));
assert(cmp(Klower,Q(198,100))>0&&cmp(Klower,Q(199,100))<0,"chain lowercase coefficient");
console.log(JSON.stringify({chainCoefficient:approx(Klower),k:approx(kk),parameterQThreshold:approx(mul(Q(2),mul(f,inv(add(kk,Q(2))))))}));

// P0 lower sector only E4: true open-arc blockers, not P/T endpoint contacts.
let ua=[neg(s),neg(C)],ub=[s,neg(C)],nC=vs(rot(P,2),P),nV=vs(Sp,P),nE=vs(Tp,P);
assert(sign(cr(ua,ub))>0,"P lower cone");
assert(sign(dot(ua,nC))===0&&sign(dot(ub,nC))<0,"C anchor endpoint sign");
assert(sign(dot(ua,nV))<0&&sign(dot(ub,nV))===0,"V0 anchor endpoint sign");
assert(sign(dot(ua,nE))<0&&sign(dot(ub,nE))<0,"E0 anchor endpoint sign");
assert(tiles.find(x=>x.tag==="C").edges.some(e=>e.type&&same(e.c,P)&&same(e.a,rot(P,2))),"C actual arc");
assert(tiles.find(x=>x.tag==="V0").edges.some(e=>e.type&&same(e.c,P)&&same(e.b,Sp)),"V0 actual arc");
assert(tiles.find(x=>x.tag==="E0").edges.some(e=>e.type&&same(e.c,P)&&same(e.b,Tp)),"E0 actual upper arc");
console.log(JSON.stringify({P0:[3,4].map(h=>[h,strictBlockerAt(P,h)])}));
let v0=[zero,neg(one)],v1=rot(v0),n0=vs(Tp,P),n1=vs(Tp,Pn);
assert(sign(dot(v0,n0))<0&&sign(dot(v1,n1))>0,"leaf signs");
assert(sign(cr(ua,v0))>0&&sign(cr(v0,ub))>0,"strict forced P0 direction");
console.log("All P core-sector and four extra leaf attachment directions verified.");
