#!/usr/bin/env node
/* Replays the four reverse-resonance direction faces only; not the full physical root. */
"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a};
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("den");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const zero=Q(0),one=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),neg=a=>[-a[0],a[1]],cmp=(a,b)=>{let x=a[0]*b[1]-a[1]*b[0];return x<0n?-1:x>0n?1:0},isqrt=x=>{if(x<0n)throw Error("neg");if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)>>1n;if(z>=y)return y;y=z}};

const ia=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],is=(a,b)=>[sub(a[0],b[1]),sub(a[1],b[0])],im=(a,b)=>{let x=a.flatMap(u=>b.map(v=>mul(u,v))).sort(cmp);return[x[0],x[3]]},id=(a,b)=>{if(cmp(b[0],zero)<=0)throw Error("den");return im(a,[div(one,b[1]),div(one,b[0])])},ineg=a=>[neg(a[1]),neg(a[0])],ss=a=>{let x=a.map(sq).sort(cmp);return[cmp(a[0],zero)<=0&&cmp(a[1],zero)>=0?zero:x[0],x[1]]},sqrt=a=>{if(cmp(a[0],zero)<0)throw Error("sqrt");let D=10n**15n;let f=x=>isqrt(x[0]*D*D/x[1]);return[Q(f(a[0]),D),Q(f(a[1])+1n,D)]},N=x=>[Q(x),Q(x)],minq=(a,b)=>cmp(a,b)<=0?a:b,maxq=(a,b)=>cmp(a,b)>=0?a:b,absq=a=>cmp(a,zero)<0?neg(a):a;
const L=Q(1,3),H=Q(1,2),T=Q(2,3),err=Q(9,10000),coefs=[[7390,7407],[103173,103269],[-15307,-15256],[778555,780007],[49964,50036],[-21711,-21663],[237764,238052]].map(x=>x.map(y=>Q(y,100000)));
const bq=[Q(4,9),Q(2,9),Q(2,9),Q(1,9),Q(5,18),Q(5,18),Q(1,18),Q(2,9),Q(1,9),Q(1,9)],paths=[[1,0,3,4,8],[2,0,1,5,7],[3,0,2,6,9]];
const floorq=q=>q[0]>=0n?q[0]/q[1]:-((-q[0]+q[1]-1n)/q[1]);
function band(P,a,b){let k=Q(floorq(sub(P[0],a)));if(cmp(P[0],add(k,a))<0||cmp(P[1],add(k,b))>0)return null;return P.map(x=>sub(x,k))}
const prop=P=>!!band(P,L,T),near=P=>!!band(P,Q(-1,6),Q(1,6));
function lfExact(P,W){
 if(prop(P)&&(prop(W)||near(W)))return true;
 for(let PP of[P,ineg(P)]){let a=band(PP,zero,L);if(!a||cmp(a[0],zero)<=0)continue;let X=im(N(2),W);for(let QQ of[X,ineg(X)]){let d=band(QQ,L,H);if(d&&cmp(add(a[0],d[0]),T)>=0)return true}
 let dz=band(X,neg(L),L);if(!dz)continue;let D=maxq(absq(dz[0]),absq(dz[1]));if(cmp(D,zero)===0)return true;
 let mid=div(add(a[0],a[1]),Q(2)),q0=floorq(div(L,mid));
 for(let q=q0-1n>0n?q0-1n:1n;q<=q0+1n&&q<=1000000n;q++){
  if(q%2n===0n){if(q>=2n&&cmp(a[0],div(L,Q(q+1n)))>=0&&cmp(a[1],div(sub(L,D),Q(q)))<=0)return true}
  else{let eps=sub(L,mul(Q(q),mid));if(cmp(eps,zero)<=0)continue;let j0=floorq(div(mid,eps));for(let j=j0-1n>0n?j0-1n:1n;j<=j0+1n&&j<=1000000n;j++){let lo=div(add(mul(Q(j),L),D),Q(1n+j*q)),hi=div(sub(mul(Q(j+1n),L),D),Q(1n+(j+1n)*q));if(cmp(lo,div(L,Q(q+1n)))>0&&cmp(hi,div(L,Q(q)))<0&&cmp(a[0],lo)>=0&&cmp(a[1],hi)<=0)return true}}
 }
 }
 return false;
}
function dev(R){let[a,b,c,f]=R,[A,B,C,F,G,H,J]=coefs;return[a,b,c,f,ia(im(A,a),im(B,b)),ia(im(A,a),im(B,c)),ia(im(C,a),im(F,f)),ia(im(G,b),im(G,c)),ia(im(H,b),im(J,f)),ia(im(H,c),im(J,f))]}
function doublePhaseCriterion(R){
 if(!prop(R[0]))return false;
 const scaleI=(P,k)=>k<0?ineg(P.map(x=>mul(Q(-k),x))):P.map(x=>mul(Q(k),x));
 for(let a of [1,-1])for(let b of [1,-1]){
 let dA=band(scaleI(R[3],2*a),L,H),dB=band(scaleI(R[4],2*b),L,H);
 if(!dA||!dB)continue;let bA=[sub(T,dA[1]),sub(T,dA[0])],bB=[sub(T,dB[1]),sub(T,dB[0])];
 const selfOk=(P,V)=>[P,ineg(P)].some(W=>band(W,V[1],L)!==null);
 if(!selfOk(R[1],bA)||!selfOk(R[2],bB))continue;
 let diff=is(scaleI(R[4],-b),scaleI(R[3],-a)),S=[ia(diff,R[5]),is(diff,R[5])];
 let J1=[bB[1],add(L,minq(zero,sub(bB[0],bA[1])))],J2=[add(T,maxq(zero,sub(bB[1],bA[0]))),sub(one,bA[1])];
 if(S.every(z=>[J1,J2].some(([a,b])=>cmp(a,b)<=0&&band(z,a,b))))return true;
 }return false
}
function test(V,w){let[r,j,k,f,den=20]=w;if(!Array.isArray(w)||(w.length!==4&&w.length!==5)||!w.every(Number.isSafeInteger)||r<0||r>=18||j<1||den<1||k<0||k>15)throw Error("witness");let t=Q(j,den);if(cmp(t,Q(1,1000))<=0)throw Error("too small");let W=[sub(t,err),add(t,err)];if(cmp(W[0],zero)<=0)throw Error("time");function P(i){return is([mul(Q(r),bq[i]),mul(Q(r),bq[i])],im(V[i],W))}if(k>=4){let [i,j,v,u,x,y]=[[1,2,3,7,9,8],[0,1,2,4,7,5],[0,1,3,4,8,6],[0,2,3,5,9,6]][Math.floor((k-4)/3)];let order=[[i,j,v,u,y,x],[j,i,v,u,x,y],[v,i,j,y,x,u]][(k-4)%3];return doublePhaseCriterion(order.map(P))}if(k<3){let[m,a,b,u,v]=paths[k];return prop(P(m))&&lfExact(P(a),P(u))&&lfExact(P(b),P(v))}return [0,3,5,6].includes(f)&&prop(P(1))&&prop(P(2))&&prop(P(3))&&[7,8,9].every((i,z)=>f>>z&1?near(P(i)):prop(P(i)))}
function constantsCone(){
 let I=(a,b)=>[Q(a,1000000),Q(b,1000000)],R=[I(507710,507730),I(777860,778030),I(777860,778030),I(1461900,1461960)];
 function pair(i,j){let r=R[i],s=R[j],rr=ss(r),ss0=ss(s),q=id(is(ia(rr,ss0),N(1)),im(N(2),im(r,s))),den=im(N(4),im(im(r,s),sqrt(is(N(1),ss(q)))));return [id(im(is(ia(rr,N(1)),ss0),sqrt(is(im(N(4),rr),N(1)))),den),id(im(is(ia(ss0,N(1)),rr),sqrt(is(im(N(4),ss0),N(1)))),den)]}
 let B=[...pair(0,1),...pair(0,3),pair(1,2)[0],...pair(1,3)];for(let i=0;i<B.length;i++)if(cmp(B[i][0],coefs[i][0])<0||cmp(B[i][1],coefs[i][1])>0)throw Error("coefficient "+i);
 let other=pair(1,2)[1];if(cmp(other[0],coefs[4][0])<0||cmp(other[1],coefs[4][1])>0)throw Error("second equal derivative");
 return true;
}
const faces=[[[-1,1],[0,1],[1,1],[0,1]],[[1,1],[0,1],[0,1],[0,1]],[[-1,1],[0,1],[0,1],[1,1]],[[-1,-1],[0,1],[0,1],[0,1]]].map(R=>R.map(q=>q.map(x=>Q(x))));
function clipR(R){let Z=R.map(x=>x.slice());Z[1][1]=minq(Z[1][1],Z[2][1]);Z[2][0]=maxq(Z[2][0],Z[1][0]);return cmp(Z[1][0],Z[1][1])>0||cmp(Z[2][0],Z[2][1])>0?null:Z}
function verifyCone(trees){if(!Array.isArray(trees)||trees.length!==4)throw Error('wrong number of direction faces');constantsCone();let baseTriangle=[0,1,2,4,5,7].map(i=>[bq[i],bq[i]]);if(!doublePhaseCriterion(baseTriangle))throw Error('exact zero-scale failed');let stats={nodes:0,leaves:0,empty:0,front:0,fail:0,maxDepth:0},rem=[];
 function walk(t,R,face,path){stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,path.length);let Z=clipR(R);if(!Z){if(t!==0)throw Error("empty token");stats.empty++;return}if(t===-2){stats.front++;rem.push({face,path,R:Z.map(x=>x.map(q=>q.map(String)))});return}
 if(t[0]===-1){let q=t[1],m=div(add(Z[q][0],Z[q][1]),Q(2)),A=Z.map(x=>x.slice()),B=Z.map(x=>x.slice());A[q][1]=m;B[q][0]=m;walk(t[2],A,face,path+"L");walk(t[3],B,face,path+"R");return}
 if(test(dev(Z),t)){stats.leaves++;return}stats.fail++;rem.push({face,path,R:Z.map(x=>x.map(q=>q.map(String))),failed:t})}
 for(let i=0;i<4;i++)walk(trees[i],faces[i],i,"");return {stats,rem}
}

const fs=require("fs"),path=require("path");
const tree=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,"i133-reverse-local-directions.json"),"utf8"));
const ans=verifyCone(tree);if(ans.stats.nodes!==3532||ans.stats.leaves!==1768||ans.stats.empty!==0||ans.stats.front!==0||ans.stats.fail!==0||ans.stats.maxDepth!==33)throw Error(JSON.stringify(ans.stats));
console.log(JSON.stringify(ans.stats));
