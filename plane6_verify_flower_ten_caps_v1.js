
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
let counts={end:0,pa:0,ps:0,aa:0,sa:0,eq:0};
function ck(s,mode,tag){counts.eq+=s===0?1:0;if(mode===1?s>0:s<0)throw Error("distance violation "+mode+" "+tag+" sign "+s)}
function pointSeg(p,e,tag){let v=vs(e.b,e.a),w=vs(p,e.a),L=n2(v),t=dot(v,w);if(sign(t)>=0&&cmp(t,L)<=0){counts.ps++;ck(cmp(sq(cr(v,w)),L),-1,tag+" point-seg")}}
function pointArc(p,e,mode,tag){let v=vs(p,e.c),A=n2(v);if(sign(A)===0){counts.pa++;ck(cmp(e.rs,one),mode,tag+" point-anchor");return}
 if(on(e,mode===1?vn(v):v)){counts.pa++;ck(absSumCmp(A,e.rs,mode===1?1:-1),mode,tag+" point-arc")}
}
function arcArc(e,f,mode,tag){let v=vs(f.c,e.c),A=n2(v);if(sign(A)===0){let target=mode===1?-1:1,ok=false;for(let a of [e.a,e.b]){let u=vs(a,e.c);if(on(f,target===-1?vn(u):u))ok=true}for(let b of [f.a,f.b]){let u=vs(b,f.c);if(on(e,target===-1?vn(u):u))ok=true}if(ok){counts.aa++;ck(absSumCmp(e.rs,f.rs,mode===1?1:-1),mode,tag+" concentric")}return}
 for(let s1 of [-1,1])for(let s2 of [-1,1])if(on(e,s1<0?vn(v):v)&&on(f,s2<0?vn(v):v)){counts.aa++;ck(arcCombo(A,e,f,s1,s2),mode,tag+" common-normal")}
}
function segArc(e,f,tag){let v=vs(e.b,e.a),L=n2(v),w=vs(f.c,e.a),t=dot(v,w);if(sign(t)<0||cmp(t,L)>0)return;let s=cr(v,w),n=perp(v),A=sq(s),B=f.rs;
 for(let sg of [-1,1])if(on(f,sg>0?n:vn(n))){let plus=sign(s)*sg>=0,l=sub(add(A,mul(B,L)),L),rhs=mul(Q(4),mul(A,mul(B,L))),cs;if(plus)cs=sign(l)>0?1:cmp(rhs,sq(l));else cs=sign(l)<0?-1:cmp(sq(l),rhs);counts.sa++;ck(cs,-1,tag+" segment-arc")}
}
function verifyPair(a,b,mode){let tag=a.tag+"/"+b.tag;
 for(let e of a.edges)for(let f of b.edges){
 for(let p of [e.a,e.b])for(let q of [f.a,f.b]){counts.end++;ck(cmp(d2(p,q),one),mode,tag+" endpoints")}
 if(f.type){for(let p of [e.a,e.b])pointArc(p,f,mode,tag)}else if(mode===-1){for(let p of [e.a,e.b])pointSeg(p,f,tag)}
 if(e.type){for(let p of [f.a,f.b])pointArc(p,e,mode,tag)}else if(mode===-1){for(let p of [f.a,f.b])pointSeg(p,e,tag)}
 if(e.type&&f.type)arcArc(e,f,mode,tag);else if(mode===-1&&e.type!==f.type){if(e.type)segArc(f,e,tag);else segArc(e,f,tag)}
 }
}
for(let a of tiles)if(a.tag==="C"||a.tag.endsWith("0"))verifyPair(a,a,1);
for(let a of tiles)if(a.tag==="C"||a.tag.endsWith("0"))for(let b of tiles)if(a!==b&&a.color===b.color)verifyPair(a,b,-1);
console.log("PASS",counts);

function support(e,n,h){
 if(cmp(dot(n,e.a),h)>0||cmp(dot(n,e.b),h)>0)return false;
 if(e.type&&sign(n2(n))&&on(e,n)){let d=sub(h,dot(n,e.c));return sign(d)>=0&&cmp(sq(d),mul(e.rs,n2(n)))>=0}
 return true
}
function tileSupport(a,n,h,tag){for(let e of a.edges)assert(support(e,n,h),"support "+tag+" "+a.tag)}
function wedgeSupport(a,l,r,tag){tileSupport(a,vn(perp(l)),zero,tag+" left");tileSupport(a,perp(r),zero,tag+" right")}
const e0=[one,zero],e36=[mul(tau,half),mul(Q(2),mul(s,C))],e72=rot(e0),e18=[C,s],em18=ref(e18),em36=ref(e36);
wedgeSupport(tiles.find(a=>a.tag==="V0"),em36,e36,"V wedge");
wedgeSupport(tiles.find(a=>a.tag==="E0"),e0,e72,"E wedge");
wedgeSupport(tiles.find(a=>a.tag==="F0"),e0,e36,"F wedge");
wedgeSupport(tiles.find(a=>a.tag==="G0"),e36,e72,"G wedge");
wedgeSupport(tiles.find(a=>a.tag==="O0"),em18,e18,"O wedge");
function interval(a){let i=Number(a.tag[1]),t=a.tag[0];return t==="V"?[2*i-1,2*i+1]:t==="E"?[2*i,2*i+2]:t==="F"?[2*i,2*i+1]:[2*i+1,2*i+2]}
for(let i=0;i<tiles.length;i++)for(let j=0;j<i;j++){let a=tiles[i],b=tiles[j];if(!a.color||a.color!==b.color)continue;let [l,r]=interval(a),[u,v]=interval(b);for(let k of [-10,0,10])assert(r<u+k||v+k<l,"same-hue sectors disjoint")}
for(let e of central){assert(!on(e,e.c),"central farthest orientation absent");assert(cmp(n2(e.a),sq(r))===0&&cmp(n2(e.b),sq(r))===0,"central radial")}
assert(cmp(n2(Sp),Q(9,4))>0,"outer petal min radius >1.5");
// Simplicity/radial-order checks of prototype paths.
const inc=(a,b)=>sign(cr(a,b))>0,ori=e=>sign(cr(vs(e.a,e.c),vs(e.b,e.c)));
for(let e of central)assert(ori(e)>0,"central angular orientation");
for(let z of [Qm,Sm,Sp,Qp])assert(sign(sub(z[0],P[0]))>0,"V convex polar halfplane");
assert(inc(vs(Qm,P),vs(Sm,P))&&inc(vs(Sm,P),vs(Sp,P))&&inc(vs(Sp,P),vs(Qp,P)),"V angular about P");
for(let e of ET.filter(e=>e.type))if(!same(e.a,P)||!same(e.b,Pn)){assert(!on(e,vn(e.c)),"E outer nearest-origin orientation absent");assert(cmp(n2(e.a),sq(r))>0&&cmp(n2(e.b),sq(r))>0,"E radial outer");assert(ori(e)<0,"E outer arc orientation")}
assert(sign(dot(P,vs(Qp,P)))>0&&sign(dot(Pn,vs(Qn,Pn)))>0,"E side outward");
assert(inc(P,Qp)&&inc(Qp,Tp)&&inc(Tp,Qn)&&inc(Qn,Pn),"E outer angular order");
assert(inc(Sp,Up)&&inc(Up,Qp)&&inc(Qp,Tp)&&eq(cr(Tp,W),zero)&&sign(dot(Tp,W))>0,"F angular order");
assert(ori(F[1])>0&&ori(F[3])<0,"F arc orientations");
assert(sign(dot(Sp,vs(Up,Sp)))>0&&sign(dot(Sp,vs(Qp,Sp)))<0&&sign(cr(vs(Up,Sp),vs(Qp,Sp)))!==0,"F radial branches at S");
assert(cmp(sq(add(one,r)),sq(R))<0,"inner F arcs below outer circle");
assert(sign(dot(vs(Up,P),vs(Sp,P)))>0&&eq(cr(vs(Up,P),vs(Sp,P)),zero),"O upper side radial about P");
assert(sign(dot(vs(Um,P),vs(Sm,P)))>0&&eq(cr(vs(Um,P),vs(Sm,P)),zero),"O lower side radial about P");
assert(ori(OT[0])>0&&ori(OT[2])<0,"O arc orientations");
assert(cmp(C,Q(0))>0&&cmp(s,Q(0))>0&&cmp(R,r)>0&&cmp(r,one)<0,"origin inside unit arcs");
// Specific patch geometry and red safety.
let G4=tiles.find(a=>a.tag==="G4");
for(let tag of ["V1","E3","F2"])tileSupport(tiles.find(a=>a.tag===tag),e0,one,"other hue3 left");
tileSupport(G4,e0,Ux,"G4 x bound");tileSupport(G4,[zero,one],zero,"G4 y bound");
tileSupport(G4,[s,C],mul(s,r),"G4 lower side ray");
let X0=sub(Ux,Sp[0]),Y0=add(half,s);
assert(cmp(X0,s)>0&&cmp(X0,one)<0,"X0 decreasing branch");
assert(eq(add(sq(X0),sq(Y0)),one),"contact triangle");
assert(eq(add(mul(C,Y0),mul(s,X0)),C),"g baseline");
assert(eq(add(mul(C,half),mul(s,sub(Ux,r))),C),"U baseline");
assert(same(vs(vm(P,Q(2)),rot(P,2)),Sm),"S- central support");
assert(sign(sub(Sp[0],rot(P,2)[0]))>0&&sign(sub(rot(P,2)[1],Sm[1]))>0,"central outward monotonic");
assert(sign(sub(mul(C,X0),mul(s,sub(half,s))))>0,"S+ comparison line");
assert(cmp(add(sq(X0),sq(sub(half,s))),one)<0,"R same side rectangle diameter");
assert(cmp(Ux,Q(206,100))>0,"15deg support rational lower");
assert(cmp(add(mul(Q(206,100),Q(258,1000)),mul(half,Q(965,1000))),one)>0,"15deg tangent support >1");
let t=Q(13*314,120*100);assert(cmp(mul(Q(3),sub(t,mul(Q(1,6),mul(sq(t),t)))),one)>0,"sin19.5 lower >1/3");
assert((258n**2n*4n-2n*1000n**2n)<0n && (2n*1000n**2n-4n*258n**2n)**2n>3n*1000n**4n,"sin15 rational lower");
assert((4n*965n**2n-2n*1000n**2n)>0n && (4n*965n**2n-2n*1000n**2n)**2n<3n*1000n**4n,"cos15 rational lower");
const eps=Q(1,2000);
assert(cmp(add(half,mul(Q(2),eps)),mul(Q(1,4),add(Ux,eps)))<0,"Q angle<arctan 1/4<18deg");
assert(cmp(s,mul(Q(1,4),C))>0,"tan18>1/4");
assert(cmp(mul(Q(2),sq(eps)),one)<0,"patch own diameter");
assert(cmp(R,Q(2))>0,"patch radius>2");
console.log("PATCH PASS",counts);
