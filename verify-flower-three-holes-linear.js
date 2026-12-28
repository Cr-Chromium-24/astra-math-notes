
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

let checks={Sminus:0,Ured:0,Uforward:0},test="";
ck=function(sg,mode,tag){checks[test]++;if(mode===1?sg>0:sg<0)throw Error("bad bound "+tag);if(sg===0)throw Error("unexpected equality "+test+" "+tag)};
function pointTile(p,a,mode,allow=[]){for(let e of a.edges){for(let q of[e.a,e.b]){let sg=cmp(d2(p,q),one);if(sg===0&&allow.some(x=>same(x,q))){checks[test]++;continue}ck(sg,mode,a.tag+" endpoint")}if(e.type){
 let v=vs(p,e.c),A=n2(v);if(sign(A)===0){ck(cmp(e.rs,one),mode,a.tag+" anchor")}else if(on(e,mode===1?vn(v):v)){
 let dir=mode===1?vn(v):v,S=absSumCmp(A,e.rs,mode===1?1:-1);
 if(S===0&&[e.a,e.b].some(q=>allow.some(x=>same(x,q))&&sign(cr(vs(q,e.c),dir))===0&&sign(dot(vs(q,e.c),dir))>0)){checks[test]++;continue}
 ck(S,mode,a.tag+" arc")
 }
 }else if(mode===-1)pointSeg(p,e,a.tag)
}}

const Hs=[],Ss=[],Ts=[];for(let i=0;i<5;i++){
 let plus=[0,1,4].includes(i),fi=1+(2*i+3)%5,gi=1+(2*i+4)%5,li=1+(2*i+2)%5,ei=1+(2*i+1)%5;
 Hs.push({p:rot(Up,i),label:'U'+i,targets:[plus?0:fi]},{p:rot(Um,i),label:'L'+i,targets:[plus?li:0]});Ss.push({p:rot(plus?Sm:Sp,i),label:'S'+i,targets:[plus?li:fi]});
 if(i!==1)Ts.push({p:rot(Tp,i),label:'T'+i,targets:i===0?[ei,fi]:i===2?[ei,gi]:[ei]});}
const all=[...Hs,...Ss,...Ts],hs=[0,3,4].map(i=>rot(P,i));
function eqList(p,hue,near,allows,lab){test=lab;checks[test]=0;for(let a of tiles)if(a.color===hue)pointTile(p,a,a.tag===near?1:-1,allows[a.tag]||[]);}
for(let i=0;i<5;i++){let plus=[0,1,4].includes(i),u=rot(Up,i),l=rot(Um,i),Spt=rot(plus?Sm:Sp,i),red=plus?u:l,opp=plus?l:u,tc=(plus?i+4:i)%5,nr=plus?1+(2*i+2)%5:1+(2*i+3)%5,nn=plus?'G'+tc:'F'+tc;
 eqList(red,0,'O'+i,{['O'+i]:[opp,Spt]},'red'+i);
 eqList(opp,nr,nn,{[nn]:[rot(Tp,tc)]},'nonred'+i);
 eqList(Spt,nr,nn,{},'strictS'+i);}
for(let i of [0,2,3,4]){let x=rot(Tp,i),ei=1+(2*i+1)%5;eqList(x,ei,'E'+i,{['E'+i]:[rot(P,i),rot(P,i+1)]},'T'+i+'E');}
eqList(Tp,4,'F0',{F0:[Up],E1:[rot(P,1)]},'T0F');eqList(rot(Tp,2),1+(2*2+4)%5,'G2',{G2:[rot(Um,3)],E1:[rot(P,2)]},'T2G');
const q=vs(Qp,P),s36=mul(Q(2),mul(s,C)),c36=mul(tau,half),w36=[c36,s36];assert(sign(cr(w36,q))>0&&sign(q[0])>0&&sign(q[1])>0,'QP angle strictly above36 and below90');
const near=vs(Tp,rot(P,1));for(let d of [vs(rot(Qp,1),rot(P,1)),rot(perp(vs(P,rot(P,3))),1)])assert(sign(dot(near,d))<0,'remote E1 directions open away from T');
for(let i=0;i<all.length;i++)for(let j=0;j<i;j++){if(all[i].targets.some(k=>all[j].targets.includes(k)))assert(!eq(d2(all[i].p,all[j].p),one),'new matching pair '+all[i].label+' '+all[j].label);}
for(let [i,j] of [[0,1],[2,2]])assert(1+(2*j)%5!==1+(2*i+1)%5&&1+(2*j)%5!==(i===0?4:1+(2*i+4)%5),'protected P old owner separate');
console.log('THREE-HOLE EXACT CONTACTS PASS',checks,'matched-centre pairs checked, proximal/far split transverse.');

/* Additional linear estimates. Every displayed normal is a unit vector. */
function gtProjection(z,p,v,mu,tag){const n=vs(z,p),D=dot(n,v);assert(eq(n2(n),one)&&sign(D)>0&&cmp(sq(D),mul(sq(mu),n2(v)))>0,'slope '+tag)}
const L30=Q(3,10),L51=Q(51,100),L55=Q(11,20);
gtProjection(Up,Um,vs(Sm,Um),L30,'red U to lower tip, ray to S-');
gtProjection(Up,Um,perp(Um),L30,'red U to lower tip, ray along O toward U');
gtProjection(Up,Sm,vs(Um,Sm),L30,'red U to S-, ray to L');
gtProjection(Up,Sm,perp(vs(Sm,P)),L30,'red U to S-, ray toward S+ on circle');
gtProjection(Tp,Up,vs(Sp,Up),L51,'T/F remaining contact U, ray to S+');
gtProjection(Tp,Up,perp(Up),L51,'T/F remaining contact U, ray to W');
gtProjection(Tp,P,perp(vs(P,rot(P,3))),L55,'T/E corner P centre arc');
gtProjection(Tp,P,vs(Qp,P),L55,'T/E corner P straight ray');
gtProjection(Up,Tp,vn(perp(vs(Tp,Pn))),L55,'U/F corner T toward Q');
gtProjection(Up,Tp,vs(W,Tp),L55,'U/F corner T toward W');
// Unit displacement = Delta, hole radius is 4096 Delta.
for(let [B,b,mu,tag]of [[4096,2048,L55,'T solid / hole'],[2048,1024,L55,'H nonred / T'],[1024,256,L30,'H red / H'],[256,128,L51,'split F / H'],[128,64,L55,'H nonred / split'],[64,16,L30,'H red / H final']])assert(cmp(mul(mu,Q(B-1)),Q(b+1))>0,'radial reserves '+tag);
assert((16-1)/2>2,'radial old margin');
console.log('THREE-HOLE 4096-DELTA PASS: ten transverse directions, six reserve inequalities.');
