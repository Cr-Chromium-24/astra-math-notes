const unitDetails=new Map();function addDetail(type,...v){let k=type+':'+v.join(' | ');unitDetails.set(k,1+(unitDetails.get(k)||0));} 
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

const VOWN=[];
function addOwn(p,c,tag){let a=VOWN.find(a=>same(a.p,p));if(a){assert(a.c===c,"vertex owner mismatch");return}VOWN.push({p,c,tag})}
const cv=i=>1+((2*((i%5+5)%5))%5),ce=i=>1+((2*((i%5+5)%5)+1)%5),cf=i=>1+((2*((i%5+5)%5)+3)%5),cg=i=>1+((2*((i%5+5)%5)+4)%5);
for(let i=0;i<5;i++){
 addOwn(rot(P,i),cv(i),"P"+i);addOwn(rot(Qp,i),ce(i),"Q+"+i);addOwn(rot(Qm,i),ce(i-1),"Q-"+i);addOwn(rot(Sp,i),0,"S+"+i);addOwn(rot(Sm,i),0,"S-"+i);
 addOwn(rot(Up,i),cf(i),"U+"+i);addOwn(rot(Um,i),cg(i-1),"U-"+i);addOwn(rot(Tp,i),ce(i),"T"+i);addOwn(rot(W,i),cf(i),"W"+i);
}
function vertexOwner(p){let v=VOWN.find(a=>same(a.p,p));if(!v)throw Error("vertex owner unknown");return v.c}
const edgeClasses=[];
function edgeSame(e,f){return e.type===f.type&&(same(e.a,f.a)&&same(e.b,f.b)||same(e.a,f.b)&&same(e.b,f.a))&&(!e.type||(same(e.c,f.c)&&eq(e.rs,f.rs)))}
for(let a of tiles)for(let e of a.edges){let q=edgeClasses.find(x=>edgeSame(x.edge,e));if(!q)edgeClasses.push(q={edge:e,tiles:[]});q.tiles.push(a)}
const rank=a=>({C:0,O:1,E:2,V:3,F:4,G:5})[a.tag[0]];
for(let a of edgeClasses)a.owner=a.tiles.slice().sort((a,b)=>rank(a)-rank(b))[0].color;
function edgeOwner(e){let a=edgeClasses.find(a=>edgeSame(a.edge,e));if(!a)throw Error("edge owner unknown");return a.owner}
function directionOwner(e,v){for(let p of[e.a,e.b]){let u=vs(p,e.c);if(sign(cr(u,v))===0&&sign(dot(u,v))>0)return vertexOwner(p)}return edgeOwner(e)}
const lab=p=>VOWN.find(a=>same(a.p,p))?.tag||'O';function dirLab(e,v){for(let p of[e.a,e.b]){let w=vs(p,e.c);if(sign(cr(w,v))===0&&sign(dot(w,v))>0)return lab(p)}return '@'+lab(e.c)+'>'+lab(e.a)+'<'+lab(e.b)};function pairHue(tag){return tiles.find(a=>a.tag===tag.split("/")[0]).color}

function nonCriticalOuter(p){if(!eq(n2(p),sq(R)))return false;return !VOWN.some(v=>v.tag[0]==="U"&&same(v.p,p))}
function nonCriticalOuterDir(e,v){if(!eq(e.rs,sq(R))||!same(e.c,O))return false;for(let p of[e.a,e.b])if(sign(cr(vs(p,e.c),v))===0&&sign(dot(vs(p,e.c),v))>0)return nonCriticalOuter(p);return true}
let noncrit=0;
function flagOuter(yes,tag){if(yes){noncrit++;throw Error("noncritical outer equality "+tag)}}
for(let v of VOWN)assert(tiles.some(a=>a.color===v.c&&a.edges.some(e=>same(e.a,v.p)||same(e.b,v.p))),"vertex ownership actual incident");

let OC={end:0,anchor:0,pa:0,aa:0};
function exclude(c,a,b,key){if(a===c&&b===c)throw Error("boundary mono equality "+key);}
let counts={end:0,pa:0,ps:0,aa:0,sa:0,eq:0};
function ck(s,mode,tag){counts.eq+=s===0?1:0;if(mode===1?s>0:s<0)throw Error("distance violation "+mode+" "+tag+" sign "+s)}
function pointSeg(p,e,tag){let v=vs(e.b,e.a),w=vs(p,e.a),L=n2(v),t=dot(v,w);if(sign(t)>=0&&cmp(t,L)<=0){counts.ps++;let S=cmp(sq(cr(v,w)),L);if(S===0)throw Error("point-seg equality requires separate analysis");ck(S,-1,tag+" point-seg")}}
function pointArc(p,e,mode,tag){let v=vs(p,e.c),A=n2(v);if(sign(A)===0){counts.pa++;let S=cmp(e.rs,one);if(S===0){OC.anchor++;flagOuter(nonCriticalOuter(p)||eq(e.rs,sq(R)),tag);let c=pairHue(tag),a=vertexOwner(p);exclude(c,a,edgeOwner(e),tag+" anchor arc");exclude(c,a,vertexOwner(e.a),tag+" anchor endpoint a");exclude(c,a,vertexOwner(e.b),tag+" anchor endpoint b")}ck(S,mode,tag+" point-anchor");return}
 if(on(e,mode===1?vn(v):v)){counts.pa++;let S=absSumCmp(A,e.rs,mode===1?1:-1);if(S===0){OC.pa++;addDetail("PA",tag,lab(p),lab(e.c),dirLab(e,mode===1?vn(v):v));flagOuter(nonCriticalOuter(p)||nonCriticalOuterDir(e,mode===1?vn(v):v),tag);exclude(pairHue(tag),vertexOwner(p),directionOwner(e,mode===1?vn(v):v),tag+" point-arc")}ck(S,mode,tag+" point-arc")}
}
function arcArc(e,f,mode,tag){let v=vs(f.c,e.c),A=n2(v);if(sign(A)===0){let target=mode===1?-1:1,ok=false;for(let a of [e.a,e.b]){let u=vs(a,e.c);if(on(f,target===-1?vn(u):u))ok=true}for(let b of [f.a,f.b]){let u=vs(b,f.c);if(on(e,target===-1?vn(u):u))ok=true}if(ok){counts.aa++;let S=absSumCmp(e.rs,f.rs,mode===1?1:-1);if(S===0)throw Error("concentric equality requires separate analysis");ck(S,mode,tag+" concentric")}return}
 for(let s1 of [-1,1])for(let s2 of [-1,1])if(on(e,s1<0?vn(v):v)&&on(f,s2<0?vn(v):v)){counts.aa++;let S=arcCombo(A,e,f,s1,s2);if(S===0){OC.aa++;addDetail("AA",tag,lab(e.c),lab(f.c),dirLab(e,s1<0?vn(v):v),dirLab(f,s2<0?vn(v):v));flagOuter(nonCriticalOuterDir(e,s1<0?vn(v):v)||nonCriticalOuterDir(f,s2<0?vn(v):v),tag);exclude(pairHue(tag),directionOwner(e,s1<0?vn(v):v),directionOwner(f,s2<0?vn(v):v),tag+" common-normal")}ck(S,mode,tag+" common-normal")}
}
function segArc(e,f,tag){let v=vs(e.b,e.a),L=n2(v),w=vs(f.c,e.a),t=dot(v,w);if(sign(t)<0||cmp(t,L)>0)return;let s=cr(v,w),n=perp(v),A=sq(s),B=f.rs;
 for(let sg of [-1,1])if(on(f,sg>0?n:vn(n))){let plus=sign(s)*sg>=0,l=sub(add(A,mul(B,L)),L),rhs=mul(Q(4),mul(A,mul(B,L))),cs;if(plus)cs=sign(l)>0?1:cmp(rhs,sq(l));else cs=sign(l)<0?-1:cmp(sq(l),rhs);counts.sa++;if(cs===0)throw Error("segment-arc equality requires separate analysis");ck(cs,-1,tag+" segment-arc")}
}
function verifyPair(a,b,mode){let tag=a.tag+"/"+b.tag;
 for(let e of a.edges)for(let f of b.edges){
 for(let p of [e.a,e.b])for(let q of [f.a,f.b]){counts.end++;let S=cmp(d2(p,q),one);if(S===0){OC.end++;addDetail("END",tag,lab(p),lab(q));flagOuter(nonCriticalOuter(p)||nonCriticalOuter(q),tag);exclude(pairHue(tag),vertexOwner(p),vertexOwner(q),tag+" endpoint")}ck(S,mode,tag+" endpoints")}
 if(f.type){for(let p of [e.a,e.b])pointArc(p,f,mode,tag)}else if(mode===-1){for(let p of [e.a,e.b])pointSeg(p,f,tag)}
 if(e.type){for(let p of [f.a,f.b])pointArc(p,e,mode,tag)}else if(mode===-1){for(let p of [f.a,f.b])pointSeg(p,e,tag)}
 if(e.type&&f.type)arcArc(e,f,mode,tag);else if(mode===-1&&e.type!==f.type){if(e.type)segArc(f,e,tag);else segArc(e,f,tag)}
 }
}
for(let a of tiles)verifyPair(a,a,1);
for(let a of tiles)for(let b of tiles)if(a!==b&&a.color===b.color)verifyPair(a,b,-1);


console.log("CLOSED FLOWER BOUNDARY AND NONCRITICAL OUTER GAP PASS",JSON.stringify({counts,OC,vertices:VOWN.length,edges:edgeClasses.length,outerCount:edgeClasses.filter(a=>a.tiles.length===1).length,noncrit}));

let rays=new Map();for(let ec of edgeClasses){let ed=ec.edge;for(let [p,q] of [[ed.a,ed.b],[ed.b,ed.a]]){let name=lab(p),v;if(ed.type){let k=vs(p,ed.c),L=vs(q,ed.c);v=sign(cr(k,L))>0?perp(k):vn(perp(k))}else v=vs(q,p);if(!rays.has(name))rays.set(name,[]);let w=rays.get(name);for(let a of w){if(sign(cr(v,a))===0&&sign(dot(v,a))>0)throw Error('equal outgoing ray at '+name)}w.push(v)}}let bad=[...unitDetails.keys()].filter(k=>{let [type,tags]=k.split(':');let [a,b]=tags.split(' | ')[0].split('/');return type!='END'&& !(a==='C'&&(b==='C'||b[0]==='O')||b==='C'&&a[0]==='O')});assert(!bad.length, bad);console.log('SEPARATE UNIT ANCHORS / NO DEGENERATE OUTGOING TANGENTS',rays.size);
// Each old unit involving S sites occurs as a V self / red central-outer anchor,
// or as an O self endpoint inequality to the opposite cap. The latter shortens.
for(let k of unitDetails.keys())if(k.startsWith('END:')){let [pair,a,b]=k.slice(4).split(' | ');for(let [x,y]of [[a,b],[b,a]]){if(!x.startsWith('S'))continue;let i=x.slice(2);if(y==='P'+i){assert(pair==='V'+i+'/V'+i||pair==='C/O'+i||pair==='O'+i+'/C','bad S/P test '+k)}else{assert(pair==='O'+i+'/O'+i&&y===(x[1]==='+'?'U-':'U+')+i,'unplanned S contact '+k)}}}
assert(same(vs(Sp,P),vs(P,rot(P,3)))&&same(vs(Sm,P),vs(P,rot(P,2))),'original extreme normals');
assert(sign(dot(vs(Sp,Um),vn(perp(vs(Sp,P)))))<0&&sign(dot(vs(Sm,Up),perp(vs(Sm,P))))<0,'moving S tangentially inward shortens both selected distances');
assert(sign(dot(vs(Sp,P),vs(Up,Sp)))>0&&sign(dot(vs(Sm,P),vs(Um,Sm)))>0,'O sides leave the inner unit disk');
assert(sign(cr(vs(Qn,P),vs(Tp,P)))!==0,'virtual centre for Qn,T, transverse circles');
console.log('Single-hole extra geometry PASS');


/* Certified derivatives of the P0T0 flex, parameter t=R(t)^2−R0^2. */
const D=10n**70n;
function dn(a,b){if(b<0n)return dn(-a,-b);let q=a/b;return a%b<0n?q-1n:q}
const up=(a,b)=>-dn(-a,b),imin=a=>a.reduce((x,y)=>x<y?x:y),imax=a=>a.reduce((x,y)=>x>y?x:y);
function iv(x){let l=0n,h=0n;for(let i=0;i<8;i++){let a=x.a[i],[k,m]=BI[i];l+=a*(a>=0n?k:m);h+=a*(a>=0n?m:k)}return [dn(l*D,S*x.d),up(h*D,S*x.d)]}
function iadd([a,b],[c,d]){return [a+c,b+d]}function isub([a,b],[c,d]){return[a-d,b-c]}
function times([a,b],[c,d]){let z=[a*c,a*d,b*c,b*d];return[dn(imin(z),D),up(imax(z),D)]}
function over([a,b],[c,d]){if(c<=0n&&d>=0n)throw Error('uncertain pivot');let pairs=[[a,c],[a,d],[b,c],[b,d]];return[imin(pairs.map(([x,y])=>dn(x*D,y))),imax(pairs.map(([x,y])=>up(x*D,y)))]}
let pts=[],ed=[];for(let i=0;i<5;i++){pts.push(...[P,Tp,Up,Um].map(w=>rot(w,i)));let k=4*i,n=4*((i+1)%5),n2=4*((i+2)%5);ed.push([k,n2],[k,k+1],[n,k+1],[k+2,k+1],[n+3,k+1],[k+2,k+3],[k+2,-1],[k+3,-1])}

for (let broken of [3,5]){
let A=ed.map(([a,b])=>Array.from({length:41},(_,j)=>{if(j===40)return iv(b===-1?half:zero);let v=b===-1?pts[a][j%2]:sub(pts[a][j%2],pts[b][j%2]);return iv((j>>1)===a?v:(j>>1)===b?neg(v):zero)}));
A[broken]=Array.from({length:41},(_,j)=>iv(j===1?one:zero)); // P0_y'=0
function amin([l,h]){return l>0n?l:h<0n?-h:0n}
for(let i=0;i<40;i++){let m=i;for(let k=i+1;k<40;k++)if(amin(A[k][i])>amin(A[m][i]))m=k;[A[i],A[m]]=[A[m],A[i]];let d=A[i][i];for(let j=i+1;j<=40;j++)A[i][j]=over(A[i][j],d);A[i][i]=iv(one);for(let k=0;k<40;k++)if(k!==i){let w=A[k][i];if(w[0]===0n&&w[1]===0n)continue;for(let j=i+1;j<=40;j++)A[k][j]=isub(A[k][j],times(w,A[i][j]));A[k][i]=iv(zero)}}

const vel=A.map(a=>a[40]),[aa,bb]=ed[broken],nn=vs(pts[aa],pts[bb]);
const ds=iadd(times(iv(nn[0]),isub(vel[2*aa],vel[2*bb])),times(iv(nn[1]),isub(vel[2*aa+1],vel[2*bb+1])));
const upL=broken===3?Q(7,3):Q(43,10),mu=broken===3?Q(1,2):Q(3,10),H=broken===3?32:72;
assert(ds[0]>0n&& ds[1]<iv(upL)[0],'omitted arc length speed bound');
for(let i of [aa,bb]){let norm2=iadd(times(vel[2*i],vel[2*i]),times(vel[2*i+1],vel[2*i+1]));assert(norm2[1]<iv(Q(25,4))[0],'endpoint speed under 5/2');}
assert(cmp(mul(mu,sub(mul(Q(H),Q(4,17)),Q(5,2))),upL)>0,'hole radius '+H);
}
function cornerSlope(z,p,v,h){let n=vs(z,p),w=dot(n,v);assert(eq(n2(n),one)&&sign(w)>0&&cmp(sq(w),mul(sq(h),n2(v)))>0,'corner transverse');}
const a3=Q(3,10),a5=Q(1,2);
cornerSlope(Um,Up,vs(Sp,Up),a3);cornerSlope(Um,Up,vn(perp(Up)),a3);
cornerSlope(Up,Um,vs(Sm,Um),a3);cornerSlope(Up,Um,perp(Um),a3);
cornerSlope(Up,Sm,vs(Um,Sm),a3);cornerSlope(Up,Sm,perp(vs(Sm,P)),a3);
cornerSlope(Sm,Up,vs(Sp,Up),a3);cornerSlope(Sm,Up,vn(perp(Up)),a3);
cornerSlope(Up,Tp,vn(perp(vs(Tp,Pn))),a5);cornerSlope(Up,Tp,vs(W,Tp),a5);
cornerSlope(Tp,Up,vs(Sp,Up),a5);cornerSlope(Tp,Up,perp(Up),a5);
let fail=[];for(let k of unitDetails.keys()){if(!k.startsWith('END:'))continue;let [pair,a,b]=k.slice(4).split(' | ');if(a==='U+0'&&b==='T0'||a==='T0'&&b==='U+0') assert(pair==='F0/F0','unexpected exterior T/U lower bound '+k);
if(a==='U+0'&&b==='U-0'||a==='U-0'&&b==='U+0')assert(pair==='O0/O0','unexpected exterior U/L lower bound '+k);
if(pair==='F0/F0')assert([a,b].sort().join(' ')===['U+0','T0'].sort().join(' '),'extra F0 equality '+k);
if(pair==='O0/O0')assert([['U+0','U-0'],['S+0','U-0'],['S-0','U+0']].some(p=>p.sort().join(' ')===[a,b].sort().join(' ')),'extra O0 equality '+k);}
console.log('EXTERIOR AND INTERMEDIATE ENDPOINT HOLES PASS: UT 32 Delta, UL 72 Delta; 12 transverse rays; both flex rates.');
