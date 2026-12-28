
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

function checkPoint(p,hue,owner,contact){
 let rec=[];
 for(let T of tiles.filter(t=>t.color===hue)){
  let goal=T.tag===owner?-1:1,eqs=[],N=0;
  function test(q,label){N++;let v=cmp(d2(p,q),one);assert(v===goal||v===0,"bad endpoint "+T.tag);if(v===0){assert(T.tag===owner&&same(q,contact),"wrong endpoint equality "+T.tag);eqs.push(label)}}
  for(let j=0;j<T.edges.length;j++){
   let e=T.edges[j];test(e.a,"a"+j);test(e.b,"b"+j);
   if(e.type===0){if(goal===1){let v=vs(e.b,e.a),a=dot(v,vs(p,e.a));if(sign(a)>=0&&cmp(a,n2(v))<=0){assert(cmp(sq(cr(v,vs(p,e.a))),n2(v))>0,"non-strict segment "+T.tag);N++}}}
   else {let w=vs(p,e.c),A=n2(w);assert(sign(A)!==0,"unexpected anchor "+T.tag);for(let k of [1,-1])if(on(e,k===1?w:vn(w))){let q=absSumCmp(A,e.rs,-k);assert(q===goal,"unexpected arc normal "+T.tag);N++}}
  }
  rec.push({tag:T.tag,N,eqs})
 }
 assert(rec.find(x=>x.tag===owner).eqs.length===2,"wrong contact count");
 return rec
}
console.log(JSON.stringify({up:checkPoint(Up,4,"F0",Tp),lo:checkPoint(Um,3,"G4",ref(Tp))}));
// Check unique old unit contacts versus previously fixed O0's antipodal inner S endpoint.
// The prior complete old extrema inventory supplies that no other unit O0/O0 pairs occur.
// Four strict blocker hues at U: V0,E0,G0,G4, endpoint comparisons.
function strictBlockers(p,hues){
 let rec=[];
 for(let hue of hues){
   let W=[];
   for(let f of tiles.filter(f=>f.color===hue)){let E=f.edges.map(e=>e.a);for(let e of f.edges)if(!e.type)for(let k=1;k<16;k++)E.push(va(e.a,vm(vs(e.b,e.a),Q(k,16))));let near=E.find(q=>cmp(d2(p,q),one)<0),far=E.find(q=>cmp(d2(p,q),one)>0);if(near&&far)W.push(f.tag)}
   assert(W.length,"no strict blocker "+hue);rec.push([hue,W])
 }
 return rec
}
console.log(JSON.stringify({up:strictBlockers(Up,[1,2,3,5]),lo:strictBlockers(Um,[1,2,4,5])}));
// Exact rational interval derivative of the twenty-vertex flex with U0,L0 deleted.
function iv(x){let lo=0n,hi=0n;for(let i=0;i<8;i++){let a=x.a[i],[b,c]=BI[i];if(a>=0n){lo+=a*b;hi+=a*c}else{lo+=a*c;hi+=a*b}}return [floor(lo,x.d),ceil(hi,x.d)]}
function floor(a,b){assert(b>0n,"floor denominator");let q=a/b,r=a%b;return a<0n&&r!==0n?q-1n:q}
function ceil(a,b){return -floor(-a,b)}
function plus(a,b){return [a[0]+b[0],a[1]+b[1]]}
function minus(a,b){return [a[0]-b[1],a[1]-b[0]]}
function times(a,b){let p=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]],l=p.reduce((x,y)=>x<y?x:y),h=p.reduce((x,y)=>x>y?x:y);return [floor(l,S),ceil(h,S)]}
function recip(a){if(a[0]>0n)return [floor(S*S,a[1]),ceil(S*S,a[0])];if(a[1]<0n){let z=recip([-a[1],-a[0]]);return [-z[1],-z[0]]}throw Error("zero pivot")}
function width(a){return a[0]>0n?a[0]:a[1]<0n?-a[1]:0n}
let pts=[],tags=[];for(let i=0;i<5;i++)for(let [p,tag] of [[P,"P"],[Tp,"T"],[Up,"U"],[Um,"L"]]){pts.push(rot(p,i));tags.push(tag+i)}
let M=[],n=40,bar=0;
function row(){return Array(n+1).fill(zero)}
for(let i=0;i<20;i++)for(let j=0;j<i;j++)if(eq(d2(pts[i],pts[j]),one)){
 bar++;if(tags[i]==="L0"&&tags[j]==="U0")continue;
 let a=row(),d=vs(pts[i],pts[j]);a[2*i]=d[0];a[2*i+1]=d[1];a[2*j]=neg(d[0]);a[2*j+1]=neg(d[1]);M.push(a)
}
assert(bar===30&&M.length===29,"bar count");
for(let i=0;i<20;i++)if(/[UL]/.test(tags[i])){let a=row();a[2*i]=pts[i][0];a[2*i+1]=pts[i][1];a[n]=half;M.push(a)}
let a=row();a[1]=one;M.push(a);assert(M.length===n,"row count");
let exactRows=M.map(r=>r.slice());M=M.map(r=>r.map(iv));let pivotMin=S*100n;
for(let i=0;i<n;i++){
 let j=i;for(let k=i+1;k<n;k++)if(width(M[k][i])>width(M[j][i]))j=k;
 [M[i],M[j]]=[M[j],M[i]];let w=width(M[i][i]);assert(w>0n,"pivot");if(w<pivotMin)pivotMin=w;let r=recip(M[i][i]);for(let k=i+1;k<=n;k++)M[i][k]=times(M[i][k],r);M[i][i]=[S,S];
 for(let j=0;j<n;j++)if(j!==i){let u=M[j][i];for(let k=i+1;k<=n;k++)M[j][k]=minus(M[j][k],times(u,M[i][k]));M[j][i]=[0n,0n]}
}
const vel=M.map(r=>r[n]),ell=minus(vel[5],vel[7]); // U0_y-L0_y
function num(a){return a.map(v=>Number(v)/Number(S))}
assert(ell[0]*100n>427n*S&&ell[1]*100n<428n*S,"4.27 < ell' < 4.28");
console.log(JSON.stringify({ell:num(ell),P0x:num(vel[0]),Uy:num(vel[5]),Ly:num(vel[7]),minPivot:Number(pivotMin)/Number(S)}));
// Verify tan18 = sin18 / cos18, right cone tangent width = 1/(2U_x).
// Sharp coefficient in Delta^2 is R0^2 * ell'^2*(tan18+1/(2U_x)).
let widthI=plus(times(iv(s),recip(iv(C))),recip(iv(mul(Q(2),Ux))));
let coeff=times(times(iv(sq(R)),times(ell,ell)),widthI);
console.log(JSON.stringify({width:num(widthI),coeff:num(coeff)}));
assert(coeff[0]>46n*S&&coeff[1]<47n*S,"coefficient 46..47");

function conjug(x,bit){return {a:x.a.map((v,i)=>i&bit?-v:v),d:x.d}}
function inverse(x){assert(x.a.slice(4).every(q=>q===0n),"not in quartic");let y=conjug(x,2),u=mul(x,y);assert(u.a.slice(2).every(v=>v===0n),"quadratic norm");let v=conjug(u,1),w=mul(u,v);assert(w.a.slice(1).every(q=>q===0n)&&w.a[0]!==0n,"nonzero rational norm");return mul(mul(y,v),norm([w.d,...Array(7).fill(0n)],w.a[0]))}
let Mx=exactRows.map(r=>r.slice());
for(let i=0;i<n;i++){
 let j=i;while(j<n&&Mx[j][i].a.every(v=>v===0n))j++;
 assert(j<n,"exact pivot");[Mx[i],Mx[j]]=[Mx[j],Mx[i]];
 let inv=inverse(Mx[i][i]);for(let k=i+1;k<=n;k++)Mx[i][k]=mul(Mx[i][k],inv);Mx[i][i]=one;
 for(let j=0;j<n;j++)if(j!==i){let u=Mx[j][i];if(!u.a.every(v=>v===0n))for(let k=i+1;k<=n;k++)Mx[j][k]=sub(Mx[j][k],mul(u,Mx[i][k]));Mx[j][i]=zero}
}
let v=Mx.map(a=>a[n]),ellExact=sub(v[5],v[7]);
assert(eq(ellExact,mul(sub(mul(Q(15),U),Q(25)),half)),"exact derivative guessed formula");
console.log("Exact ell'=(15 sqrt(5)-25)/2 verified.");

// The deleted bar appears in the same-colour endpoint inventory only in O0/O0.
let deleteTags=[];
for(let i=0;i<tiles.length;i++)for(let j=i;j<tiles.length;j++)if(tiles[i].color===tiles[j].color){
 let A=tiles[i].edges.map(e=>e.a),B=tiles[j].edges.map(e=>e.a);
 if((A.some(a=>same(a,Up))&&B.some(b=>same(b,Um)))||(A.some(a=>same(a,Um))&&B.some(b=>same(b,Up))))deleteTags.push([tiles[i].tag,tiles[j].tag])
}
assert(JSON.stringify(deleteTags)===JSON.stringify([["O0","O0"]]),"deleted bar touches more tests");
let corners=tiles.find(t=>t.tag==="O0").edges.map(e=>e.a),os=[];
for(let i=0;i<corners.length;i++)for(let j=0;j<i;j++)if(eq(d2(corners[i],corners[j]),one))os.push([i,j]);
assert(JSON.stringify(os)===JSON.stringify([[2,0],[3,1],[3,2]]),"wrong O0 endpoint contact set");
console.log(JSON.stringify({deleteTags,os}));
// Local outgoing rays at U and s: O0/O0 old unit pair strictly decreases
// into both cones, on each of the two bounding directions at each endpoint.
let Ucone=[vs(Sp,Up),[half,neg(Ux)]];
let scone=[vs(Um,Sm),perp(vs(Sm,P))];
for(let d of Ucone)assert(sign(dot(d,vs(Sm,Up)))>0,"U cone contact s");
for(let d of scone)assert(sign(dot(d,vs(Up,Sm)))>0,"s cone contact U");
for(let d of Ucone)assert(sign(d[1])<0,"U cone strictly down");
assert(sign(cr(Ucone[0],Ucone[1]))>0,"nonreflex U cone");
let side=vs(Sp,Up),ct=vs(Tp,Up);
assert(sign(dot(side,ct))>0&&sign(dot(Ucone[1],ct))<0,"strict F0 sign change inside U cone");
assert(sign(dot(vs(Sp,Um),perp(vs(Sp,P))))>0,"inward S perturbation sign"); // S moves by -Rot90(S-P), so the S-L squared distance has negative first derivative.
console.log("Strict cone contact and O0 vertex inventory checked.");
