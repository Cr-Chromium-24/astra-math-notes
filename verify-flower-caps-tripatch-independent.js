"use strict";
// Independent Cold verifier, December 29. Exact recursive radical-tower field signs,
// independent geometry and point-extremum generator; two exact velocity solves.
function ok(v,s){if(!v)throw Error(s);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);ok(d!==0n,"division0");if(d<0){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g]}
const Q0={q:(n,d=1)=>rat(n,d),a:(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),n:x=>[-x[0],x[1]],m:(x,y)=>rat(x[0]*y[0],x[1]*y[1]),iv:x=>rat(x[1],x[0]),sg:x=>x[0]>0n?1:x[0]<0n?-1:0,ap:x=>Number(x[0])/Number(x[1])};
function tower(F,D){
 let z=F.q(0),one=F.q(1),sub=(x,y)=>F.a(x,F.n(y));
 return {q:(n,d=1)=>[F.q(n,d),z],up:x=>[x,z],root:[z,one],
 a:(x,y)=>[F.a(x[0],y[0]),F.a(x[1],y[1])],n:x=>[F.n(x[0]),F.n(x[1])],
 m:(x,y)=>[F.a(F.m(x[0],y[0]),F.m(D,F.m(x[1],y[1]))),F.a(F.m(x[0],y[1]),F.m(x[1],y[0]))],
 iv:x=>{let c=F.iv(sub(F.m(x[0],x[0]),F.m(D,F.m(x[1],x[1]))));return[F.m(x[0],c),F.n(F.m(x[1],c))]},
 sg:x=>{let a=F.sg(x[0]),b=F.sg(x[1]);if(!a)return b;if(!b||a===b)return a;let v=F.sg(sub(F.m(x[0],x[0]),F.m(D,F.m(x[1],x[1]))));return v===0?0:v>0?a:b;},
 ap:x=>F.ap(x[0])+Math.sqrt(F.ap(D))*F.ap(x[1])};
}
const Q1=tower(Q0,Q0.q(5)),rt5=Q1.root;
const Q2=tower(Q1,Q1.m(Q1.a(Q1.q(5),rt5),Q1.q(1,8)));
const Q3=tower(Q2,Q2.up(Q1.m(Q1.a(Q1.q(25),Q1.m(Q1.q(9),rt5)),Q1.q(1,10))));
function geometry(F,root5,c,R){
 let {a,n,m,iv,sg,ap,q}=F,sub=(x,y)=>a(x,n(y)),d=(x,y)=>m(x,iv(y)),sq=x=>m(x,x),cmp=(x,y)=>sg(sub(x,y)),eq=(x,y)=>cmp(x,y)===0;
 let one=q(1),zero=q(0),two=q(2),half=q(1,2),s=m(sub(root5,one),q(1,4)),tau=m(a(root5,one),half),r=iv(m(two,c));
 const add=(v,w)=>v.map((x,i)=>a(x,w[i])),neg=v=>v.map(n),dif=(v,w)=>add(v,neg(w)),sc=(v,x)=>v.map(y=>m(y,x)),dot=(v,w)=>a(m(v[0],w[0]),m(v[1],w[1])),cr=(v,w)=>sub(m(v[0],w[1]),m(v[1],w[0])),perp=v=>[n(v[1]),v[0]],len=v=>dot(v,v),dist=(v,w)=>len(dif(v,w)),same=(v,w)=>v.every((x,i)=>eq(x,w[i]));
 const P=[r,zero],Q=[a(one,m(r,s)),half],qminus=[Q[0],n(half)],S=[a(r,c),s],Sm=[S[0],n(s)],X=a(r,m(tau,c)),U=[X,half],L=[X,n(half)],T=[sub(X,c),a(half,s)],W=R?[m(R,m(tau,half)),m(R,m(two,m(s,c)))]:null,O=[zero,zero];
 function rot(v,i=1){i=(i%5+5)%5;while(i--)v=[sub(m(s,v[0]),m(c,v[1])),a(m(c,v[0]),m(s,v[1]))];return v;}
 const rf=v=>[v[0],n(v[1])];
 ok(eq(a(sq(c),sq(s)),one),"orthogonal rotation");ok(same(rot(P,5),P),"rotate");
 let P1=rot(P),q1=rot(qminus);
 let cells=null;
 if(R){
  // A vertex list and center for its next side. null center denotes segment.
  const prototypes=[
    ["V",0,[P,qminus,Sm,S,Q],[null,null,P,null,null]],
    ["E",1,[P,P1,q1,T,Q],[rot(P,3),null,P,P1,null]],
    ["O",null,[Sm,S,U,L],[P,null,O,null]],
    ["F",3,[S,Q,T,W,U],[null,P1,null,O,null]]
  ];
  let Gv=prototypes[3][2].map(p=>rot(rf(p))),Gc=prototypes[3][3].map(p=>p==null?null:rot(rf(p)));
  prototypes.push(["G",4,Gv,Gc]);
  cells=[{tag:"C",hue:0,v:Array.from({length:5},(_,i)=>rot(P,i)),ct:Array.from({length:5},(_,i)=>rot(P,i+3))}];
  for(let i=0;i<5;i++)for(let [tag,hue,v,ct] of prototypes){
   cells.push({tag:tag+i,hue:hue===null?0:1+(2*i+hue)%5,v:v.map(p=>rot(p,i)),ct:ct.map(p=>p==null?null:rot(p,i))});
  }
  ok(eq(len(U),sq(R))&&eq(len(W),sq(R)),"outer circle");
  for(let B of cells)for(let j=0;j<B.v.length;j++){
    let p=B.v[j],u=B.v[(j+1)%B.v.length],o=B.ct[j];
    if(o!==null)ok(eq(dist(p,o),dist(u,o))&&sg(cr(dif(p,o),dif(u,o)))!==0,"actual short arc "+B.tag);
  }
 }
 return {F,a,n,m,iv,sg,ap,q,sub,d,sq,cmp,eq,one,zero,s,c,tau,r,P,Q,qminus,S,Sm,X,U,L,T,W,O,rot,rf,add,neg,dif,sc,dot,cr,perp,len,dist,same,cells,R};
}
const K=geometry(Q3,Q3.up(Q2.up(rt5)),Q3.up(Q2.root),Q3.root);
function checkStatic(G){let {a,n,m,q,iv,d,sg,eq,sub,sq,cmp,s,c,tau,P,Q,qminus,S,Sm,X,U,L,T,W,O,rot,rf,add,neg,dif,sc,dot,cr,perp,len,dist,same,cells,R,one,zero}=G;
 let map=Object.fromEntries(cells.map(C=>[C.tag,C]));
 // independently derive candidates for point versus a cell boundary.
 function candidates(p,C,goal){
  let out=[];
  let push=(v,tag,point=null)=>out.push({v,tag,point});
  function arcContains(v,u,z){let r=sg(cr(u,z));return r*sg(cr(u,v))>=0&&r*sg(cr(v,z))>=0;}
  // sign(A+B-1 + sig*2 sqrt(A B)) determined exactly by squaring only opposed signs.
  function radicalSign(A,B,sig){
   let L=sub(a(A,B),one),l=sg(L),M=m(q(4),m(A,B));
   if(!sg(M))return l;
   if(!l||l===sig)return sig;
   let t=cmp(sq(L),M);return t===0?0:t>0?l:sig;
  }
  for(let j=0;j<C.v.length;j++){
   let x=C.v[j],y=C.v[(j+1)%C.v.length],o=C.ct[j];
   for(let [u,k] of [[x,"a"],[y,"b"]])push(cmp(dist(p,u),one),k+j,u);
   if(o===null){
    if(goal===1){let v=dif(y,x),w=dif(p,x),f=dot(w,v);if(sg(f)>=0&&cmp(f,len(v))<=0)push(cmp(sq(cr(w,v)),len(v)),"foot"+j);}
   }else{
    let w=dif(p,o),A=len(w),B=dist(x,o);
    if(!sg(A))push(cmp(B,one),"anchor"+j);
    else for(let eps of [-1,1])if(arcContains(eps===1?w:neg(w),dif(x,o),dif(y,o)))push(radicalSign(A,B,-eps),"normal"+j+":"+eps);
   }
  }
  return out;
 }
 function inventory(p,hue,maxTag,equalities){
  let summary=[];
  for(let C of cells.filter(z=>z.hue===hue)){
   let g=C.tag===maxTag?-1:1,rec=candidates(p,C,g),match=equalities[C.tag]||[];
   for(let z of rec)ok(z.v===0||z.v===g,"point extremum "+C.tag+" "+z.tag);
   let zeros=rec.filter(x=>!x.v);
   for(let z of zeros)ok(match.some(u=>typeof u==="string"?u===z.tag:z.point&&same(u,z.point)),"unexpected zero "+C.tag+" "+z.tag);
   for(let u of match)ok(zeros.some(z=>typeof u==="string"?u===z.tag:z.point&&same(u,z.point)),"missing equality "+C.tag);
   summary.push([C.tag,rec.length,zeros.map(z=>z.tag)]);
  }
  return summary;
 }
 console.log("P hue1",JSON.stringify(inventory(P,1,"V0",{V0:[Sm,S,"anchor2"],E2:[rot(P,2),rot(P,3),"anchor0"]})));
 console.log("U hue4",JSON.stringify(inventory(U,4,"F0",{F0:[T]})));
 console.log("L hue3",JSON.stringify(inventory(L,3,"G4",{G4:[rf(T)]})));
 console.log("U red",JSON.stringify(inventory(U,0,"O0",{O0:[L,Sm]})));
 console.log("L red",JSON.stringify(inventory(L,0,"O0",{O0:[U,S]})));
 function blocker(p,tag){
  let C=map[tag],near=null,far=null;
  for(let j=0;j<C.v.length;j++){
   let x=C.v[j],y=C.v[(j+1)%C.v.length],test=[x];
   if(C.ct[j]===null){for(let f of [1,2,3,4,5,6,7])test.push(add(x,sc(dif(y,x),q(f,8))));}
   for(let x of test){let v=cmp(dist(x,p),one);if(v<0)near=x;if(v>0)far=x;}
  }
  ok(near&&far,"strict point blockers "+tag);return [tag,near.map(G.ap),far.map(G.ap)];
 }
 console.log("strict witnesses",JSON.stringify([["P",P,["F0","G4"]],["U",U,["V0","E0","G4","G0"]],["L",L,["V0","F4","F0","E4"]],["T",T,["O0","V0","V1"]]].map(([tag,p,cs])=>[tag,cs.map(x=>blocker(p,x))])));
 let tags=[],pts=[];for(let i=0;i<5;i++)for(let [l,p] of [["P",P],["T",T],["U",U],["L",L]]){tags.push(l+i);pts.push(rot(p,i))}
 let bars=[],caps=[],trip=[];
 for(let i=0;i<20;i++)for(let j=0;j<i;j++)if(eq(dist(pts[i],pts[j]),one)){
  let a=tags[i],b=tags[j];bars.push([a,b]);
  if(a[0]==="L"&&b[0]==="U"&&a[1]===b[1])caps.push([i,j,"O"+a[1]]);
  if(a[0]==="T"&&"UL".includes(b[0])||b[0]==="T"&&"UL".includes(a[0])){let p=a[0]==="T"?a:b,z=a[0]==="T"?b:a;trip.push([i,j,(z[0]==="U"?"F":"G")+p[1]])}
 }
 ok(bars.length===30&&caps.length===5&&trip.length===10,"30 core bars/deletions");
 for(let [i,j,want] of [...caps,...trip]){let t=[];
  for(let B=0;B<cells.length;B++)for(let A=0;A<=B;A++)if(cells[A].hue===cells[B].hue){let hit=(C,p)=>C.v.some(x=>same(x,p));if(hit(cells[A],pts[i])&&hit(cells[B],pts[j])||hit(cells[A],pts[j])&&hit(cells[B],pts[i]))t.push(cells[A].tag+"/"+cells[B].tag);}
  ok(t.length===1&&t[0]===want+"/"+want,"only endpoint family "+want)
 }
 console.log("bars",bars.length,caps.length,trip.length);
 function cellContacts(tag,want){let Z=map[tag],c=[];for(let i=0;i<Z.v.length;i++)for(let j=0;j<i;j++)if(eq(dist(Z.v[i],Z.v[j]),one))c.push([j,i].join(","));ok(c.join(";")===want,"within contacts "+tag);}
 cellContacts("O0","0,2;1,3;2,3");cellContacts("F0","2,4");cellContacts("G0","2,4");
 let capspts=pts.filter((p,i)=>"UL".includes(tags[i][0])),F=0,G0=0;
 for(let i=0;i<10;i++)for(let j=0;j<i;j++){let v=cmp(dist(capspts[i],capspts[j]),one);if((i>>1)===(j>>1)){ok(!v,"same petal");G0++;}else{ok(v>0,"cross petal gap");F++;}}
 ok(F===40&&G0===5,"cap counts");
 let side=dif(S,U),oc=[side,[q(1,2),n(X)]],scn=[dif(L,Sm),perp(dif(Sm,P))];
 for(let v of oc)ok(sg(dot(v,dif(Sm,U)))>0&&sg(v[1])<0,"O upper cone");
 for(let v of scn)ok(sg(dot(v,dif(U,Sm)))>0,"O inner lower cone");
 ok(sg(cr(oc[0],oc[1]))>0,"nonreflex outer cone");
 ok(sg(dot(side,dif(T,U)))>0&&sg(dot(oc[1],dif(T,U)))<0,"upper recolor split");
 ok(sg(dot(dif(S,L),perp(dif(S,P))))>0,"sqrt(t) sign");
 let e=dif(U,T),h=perp(e),Td=[neg(perp(dif(T,rot(P)))),dif(W,T)],Ud=[side,[q(-1,2),X]];
 for(let [dirs,nor] of [[Td,e],[Ud,neg(e)]])for(let v of dirs){let z=dot(v,nor);ok(sg(z)>0&&cmp(m(q(9),sq(z)),len(v))>0,"inward normalized projection >1/3");}
 let n36=[m(tau,q(1,2)),m(q(2),m(s,c))],n54=[n36[1],n36[0]],na=[s,n(c)],nb=[n36[0],n(n36[1])];
 ok(sg(cr(n36,dif(Q,P)))>0&&sg(cr(dif(Q,P),n54))>0,"E0 tangent");
 ok(eq(cr(na,Td[0]),zero)&&sg(dot(na,Td[0]))>0&&eq(cr(n36,Td[1]),zero)&&sg(dot(n36,Td[1]))>0,"T rays");
 let eg=dif(rot(L),T);
 ok(eq(len(e),one)&&eq(len(eg),one)&&eq(dot(e,eg),n(s))&&eq(cr(e,eg),c),"chain axes");
 ok(sg(dot(na,e))>0&&sg(dot(nb,e))>0&&eq(dot(na,eg),n(m(tau,dot(na,e))))&&eq(dot(nb,eg),n(m(iv(tau),dot(nb,e)))),"wedge ratios");
 ok(sg(cr(na,nb))>0,"wedge order");
 for(let v of [na,nb]){ok(sg(dot(v,dif(rot(P),T)))<=0,"E0 blocker sign");ok(sg(dot(v,dif(P,T)))>=0,"E4 blocker sign");}
 ok(sg(dot(nb,dif(rot(P),T)))<0&&sg(dot(na,dif(P,T)))>0,"strict blockers");
 ok(eq(dist(T,P),one)&&eq(dist(T,rot(P)),one),"actual T P unit");
 let ua=[n(s),n(c)],ub=[s,n(c)],nc=dif(rot(P,2),P),nv=dif(S,P),ne=dif(T,P);
 ok(sg(cr(ua,ub))>0&&eq(dot(ua,nc),zero)&&sg(dot(ub,nc))<0&&sg(dot(ua,nv))<0&&eq(dot(ub,nv),zero)&&sg(dot(ua,ne))<0&&sg(dot(ub,ne))<0,"P forced arc signs");
 for(let [tag,endpoint] of [["C",rot(P,2)],["V0",S],["E0",T]]){let C=map[tag];ok(C.ct.some((p,j)=>p!==null&&same(p,P)&&(same(C.v[j],endpoint)||same(C.v[(j+1)%C.v.length],endpoint))),"actual unit P arc");}
 let v0=[zero,q(-1)],v1=rot(v0);ok(sg(dot(v0,dif(T,P)))<0&&sg(dot(v1,dif(T,rot(P))))>0,"leaf direction signs");
 ok(cmp(m(q(4),sq(dot(v0,dif(T,P)))),one)>0&&cmp(m(q(4),sq(dot(v1,dif(T,rot(P))))),one)>0,"leaf derivative margin");
 console.log("cones, contacts, all rotated cap pair gaps and leaf directions PASS");
 let R2=sq(R),width=a(d(s,c),iv(m(q(2),X))),lam=m(q(1,2),sub(m(q(15),G.F.up(Q2.up(rt5))),q(25))),kap=d(q(2),a(one,m(q(2),m(X,d(s,c))))),f=d(c,m(q(2),X));
 let calc=(i,lo,hi)=>ok(cmp(i,lo)>0&&cmp(i,hi)<0,"const interval");
 let wedge=d(m(q(250),R2),m(q(9),c)),outer=m(R2,m(width,sq(lam))),sym=m(q(5),m(R2,m(width,sq(kap))));
 let A=d(q(5),m(sq(c),width)),B=m(q(10),d(n54[1],n54[0])),g=d(m(A,f),a(A,B)),tripcoef=m(q(4),m(R2,a(m(A,sq(sub(f,g))),m(B,sq(g))))),kk=m(c,width),chaincoef=d(m(q(20),m(R2,sq(f))),m(c,a(kk,q(2))));
 ok(eq(kap,m(q(1,2),sub(m(q(3),G.F.up(Q2.up(rt5))),q(5)))),"kappa identity");
 ok(eq(g,m(q(1,8),sub(q(3),G.F.up(Q2.up(rt5))))),"split identity");
 calc(wedge,q(131),q(132));calc(outer,q(46),q(47));calc(sym,q(93,10),q(94,10));calc(tripcoef,q(546,100),q(547,100));calc(chaincoef,q(198,100),q(199,100));
 console.log("coefficients",JSON.stringify([wedge,outer,sym,tripcoef,chaincoef].map(G.ap)));
}
checkStatic(K);
const V=geometry(Q2,Q2.up(rt5),Q2.root,null);
function solveVelocity(deleted){
 let {a,n,m,q,sg,eq,sub,iv,dot,dif,dist,one,zero,P,T,U,L,rot,ap,c}=V;
 let pts=[],tag=[];for(let i=0;i<5;i++)for(let [l,p] of [["P",P],["T",T],["U",U],["L",L]]){pts.push(rot(p,i));tag.push(l+i)}
 const row=()=>Array(41).fill(zero);let M=[],bar=0;
 for(let i=0;i<20;i++)for(let j=0;j<i;j++)if(eq(dist(pts[i],pts[j]),one)){
  bar++;if([tag[i],tag[j]].sort().join(":")===deleted)continue;
  let p=dif(pts[i],pts[j]),r=row();for(let k=0;k<2;k++){r[2*i+k]=p[k];r[2*j+k]=n(p[k]);}M.push(r);
 }
 for(let i=0;i<20;i++)if("UL".includes(tag[i][0])){let r=row();r[2*i]=pts[i][0];r[2*i+1]=pts[i][1];r[40]=q(1,2);M.push(r);}
 let r=row();r[1]=one;M.push(r);ok(bar===30&&M.length===40,"velocity rows");
 // forward elimination and backward substitution (exact recursive field arithmetic).
 for(let i=0;i<40;i++){
  let j=i;while(j<40&&!sg(M[j][i]))j++;ok(j<40,"velocity pivot");[M[i],M[j]]=[M[j],M[i]];
  let rec=iv(M[i][i]);for(let j=i+1;j<40;j++)if(sg(M[j][i])){let z=m(M[j][i],rec);for(let h=i+1;h<=40;h++)M[j][h]=sub(M[j][h],m(z,M[i][h]));M[j][i]=zero;}
 }
 let x=Array(40);for(let i=39;i>=0;i--){let z=M[i][40];for(let j=i+1;j<40;j++)z=sub(z,m(M[i][j],x[j]));x[i]=m(z,iv(M[i][i]));}
 if(deleted==="L0:U0"){let ell=sub(x[5],x[7]);ok(eq(ell,m(q(1,2),sub(m(q(15),Q2.up(rt5)),q(25)))),"lambda exact");console.log("outer velocity",ap(ell));}
 else{let ell=dot(dif(T,P),[sub(x[2],x[0]),sub(x[3],x[1])]);ok(eq(ell,m(q(5,3),Q2.up(rt5))),"wedge ell exact");ok(eq(x[0],m(m(c,q(1,9)),sub(m(q(5),Q2.up(rt5)),q(11)))),"wedge P exact");console.log("wedge velocity",ap(ell),ap(x[0]));}
}
solveVelocity("L0:U0");
solveVelocity("P0:T0");
console.log("PASS independent recursive exact tower and all listed checks");
