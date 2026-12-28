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


function inside(e,u){let a=vs(e.a,e.c),b=vs(e.b,e.c),w=va(a,b),q=dot(w,u);return sign(q)>0 && sign(sub(mul(e.rs,sq(q)),mul(n2(u),sq(add(e.rs,dot(a,b))))))>=0}
const rad=e=>eq(e.rs,one)?one:R;
let totals={PA:0,AA:0,PS:0,SA:0},ex={PA:0,AA:0,PS:0,SA:0},pairs=0,anchor=new Set;
function close(a,b,mode){
 const central=a.tag==="C"&&(b.tag==="C"||b.tag[0]==="O")||b.tag==="C"&&a.tag[0]==="O";
 function stat(k){totals[k]++;if(!central)ex[k]++}
 const A=a.edges,B=b.edges,un=E=>E.map(e=>e.a).filter((v,i,all)=>!all.slice(0,i).some(w=>same(w,v)));
 function pv(E,v){
  for(let e of E){if(e.type){let u=vs(v,e.c),D=n2(u);if(!sign(D)){if(eq(e.rs,one)){let k=pairHue(a.tag+"/"+b.tag);if(vertexOwner(v)===k&&(edgeOwner(e)===k||vertexOwner(e.a)===k||vertexOwner(e.b)===k))throw Error("same hue anchor");anchor.add([a.tag,b.tag,lab(v),lab(e.a),lab(e.b)].join("/"))}continue}let sg=mode===1?-1:1,ar=rad(e);if(!inside(e,sg<0?vn(u):u))continue;let L=sub(add(D,e.rs),one);if(sign(L)===sg&&eq(sq(L),mul(Q(4),mul(D,e.rs))))stat('PA')}
  else if(mode<0){let line=vs(e.b,e.a),w=vs(v,e.a),x=dot(line,w),len=n2(line);if(sign(x)>=0&&cmp(x,len)<=0&&eq(sq(cr(line,w)),len))stat('PS')}}
 }
 function sa(e,f){let u=vs(e.b,e.a),w=vs(f.c,e.a),pr=dot(w,u),U=n2(u),area=cr(u,w);if(sign(pr)<0||cmp(pr,U)>0)return;
  for(let j of[1,-1]){if(!inside(f,j>0?perp(u):vn(perp(u))))continue;for(let k of [1,-1]){let z=sub(Q(k),mul(Q(j),rad(f)));if(sign(z)===sign(area)&&eq(sq(area),mul(U,sq(z))))stat('SA')}}}
 for(let p of un(A))pv(B,p);for(let p of un(B))pv(A,p);
 for(let e of A)for(let f of B){if(e.type&&f.type){let u=vs(f.c,e.c),D=n2(u);if(!sign(D)){if(!eq(rad(e),rad(f)))throw Error("coincident distinct radii");continue}for(let i of[1,-1])for(let j of[1,-1]){if(!inside(e,i>0?u:vn(u))||!inside(f,j>0?u:vn(u)))continue;for(let k of[1,-1]){let z=add(sub(mul(Q(i),rad(e)),mul(Q(j),rad(f))),Q(k));if(sign(z)>0&&eq(sq(z),D))stat("AA")}}}else if(mode<0&&e.type!==f.type){if(e.type)sa(f,e);else sa(e,f)}}
 pairs++;
}
for(let a of tiles)for(let b of tiles){if(a===b)close(a,b,1);else if(a.color===b.color)close(a,b,-1)}
if(Object.values(ex).some(Boolean))throw Error("unexpected noncentral equality "+JSON.stringify(ex));
const axes=[];
for(let k=0;k<5;k++){let p=rot(P,k),s1=rot(Sp,k),s2=rot(Sm,k),u1=rot(Up,k),u2=rot(Um,k),n=vs(p,rot(P,k+3)),m=vs(p,rot(P,k+2)),d1=vs(s1,p),d2=vs(s2,p);if(!same(d1,n)||!same(d2,m)||sign(cr(n,vs(u1,p)))!==0||sign(dot(n,vs(u1,p)))<=0||sign(cr(m,vs(u2,p)))!==0||sign(dot(m,vs(u2,p)))<=0)throw Error("old cone rays");if(sign(dot(vs(s1,u2),vn(perp(n))))>=0||sign(dot(vs(s2,u1),perp(m)))>=0)throw Error("endpoint movement");let mid=vm(va(s1,u1),half),maxX=add(P[0],one),mid0=rot(mid,-k);if(sign(sub(mid0[0],maxX))<=0)throw Error("midpoint crosscut lacks uniform horizontal clearance");axes.push(k)}
return {pairs,totals,noncentral:ex,anchorIncidences:anchor.size,normalChecks:axes.length};
