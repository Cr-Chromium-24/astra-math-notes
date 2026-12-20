// Exact finite phase and periodicity replay for the all-short stock brick.
const I='pqrsuv', perm=f=>[...I].map(f).join('');
const cyc=(...ss)=>perm(v=>{const S=ss.find(s=>s.includes(v))||v;return S[(S.indexOf(v)+1)%S.length]});
const cp=(a,b)=>perm(v=>a[I.indexOf(b[I.indexOf(v)])]), inv=a=>perm(v=>I[a.indexOf(v)]);
const cn=(g,a)=>cp(cp(g,a),inv(g));const seq=(...a)=>a.reduce(cp,I);
const assert=(ok,what)=>{if(!ok)throw Error(what);};
const sigma=cyc('qur','vps'),F=cyc('pu','qs','rv'),H=cp(sigma,F),X=cyc('qv');
const T=cyc('rs'), f=cyc('ru','sv'), g='rupqsv';
const A=cn(T,H), C=cn(g,H), B=cn(f,cp(H,X)), B0=cn(f,H);
assert(H==='rvpusq'&&A==='svuprq'&&C==='rspqvu'&&B==='uqvspr','transports');
for(const G of [A,C,B])assert(cp(G,G)===I,'inverse');
const shortFace=seq(A,C,B);
assert(shortFace===cyc('pq','sv')&&cp(shortFace,shortFace)===I,'face closure');
const P='prsu';
for(const v of P){const k=I.indexOf(f[I.indexOf(v)]);assert(B[k]===B0[k],'P cone agreement');}
const GH=cp(A,C), GV=seq(B,C,B,A);
assert(GH==='upsvqr'&&GV==='quvrps'&&GH!==I&&cp(GH,GV)===I&&seq(GH,GH,GH)===I,'period elements');
const M=(n,k)=>((n%k)+k)%k;
const ix=(n,m)=>M(n-2*Math.floor(m/2),6)+6*M(m,2);
const gauges=Array(12).fill(null);gauges[0]=I;const Q=[0];let checks=0;
for(let j=0;j<Q.length;j++){
 const z=Q[j],n=z%6,m=z>=6?1:0,even=(n+m)%2===0;
 for(const [nx,mx,E] of [[n+1,m,even?A:C],[n-1,m,even?C:A],[n,m+(even?1:-1),B]]){
  const k=ix(nx,mx),w=cp(gauges[z],E);
  if(gauges[k]===null){gauges[k]=w;Q.push(k);}
  assert(gauges[k]===w,'torus gauge');checks++;
 }
}
assert(Q.length===12&&checks===36,'torus coverage');
assert(gauges[ix(2,0)]===GH&&gauges[ix(0,2)]===GV&&ix(6,0)===0&&ix(2,2)===0,'torus periods');
assert(2*1142**2>1280**2,'short directed lower bound'); // 3/2-1/128-3/5=1142/1280.
assert(2*9**2>5**2,'different columns farther than both transverse bands plus 1/sqrt(2)');
assert(2*64**2>65**2,'sqrt(2)-2/128>1');
assert(2*100**2>89**2,'near cap longitudinal margin');
assert(2*(7**2+4**2)===130,'diameter');

const H0=["200c0c0c0c2008080808080808080808","20040404040c0c200808080808080808","200404040404040c0c10081008080808","2004040404040404040c101010080808","20040404040404040410101010100808","20040404040404010110101010101010","04040404040401010101101010101010","04040401010101010101010101101010","04040401010101010101010101101010","04040101010101010101010101011010","04040101010101010101010101011010","04010101010101010101010101010110","04010101010101010101010101010110","04010101010101010101010101010110","04010101010101010101010101010110","40010101010101010101010101010140"], U=64;
const masks=H0.flatMap(s=>s.match(/../g).map(x=>parseInt(x,16)));
const polar=(b)=>[[b[0],b[2]],[b[1],b[2]],[b[1],b[3]],[b[0],b[3]]];
const box=(i,j,w=1)=>[i,i+w,j,j+w];
const bb=(P)=>[Math.min(...P.map(p=>p[0])),Math.max(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[1]))];
const RR=(B,C)=>[Math.max(0,B[0]-C[1],C[0]-B[1])**2+Math.max(0,B[2]-C[3],C[2]-B[3])**2,
 Math.max(Math.abs(B[1]-C[0]),Math.abs(B[0]-C[1]))**2+Math.max(Math.abs(B[3]-C[2]),Math.abs(B[2]-C[3]))**2];
const dif=([x,y],[z,w])=>[x-z,y-w],dist=([x,y])=>x*x+y*y;
const proj=(D,v)=>[Math.min(...D.map(a=>a[0]*v[0]+a[1]*v[1])),Math.max(...D.map(a=>a[0]*v[0]+a[1]*v[1]))];
function ov(P,Q,strict){
 for(const D of [P,Q])for(let i=0;i<D.length;i++){
   const [u,v]=dif(D[(i+1)%D.length],D[i]), n=[v,-u],[a,b]=proj(P,n),[c,d]=proj(Q,n);
   if(strict?b<=c||d<=a:b<c||d<a)return false;
 }
 return true;
}
function less(P,a,b){
 const [x,y]=dif(P,a),[u,v]=dif(b,a),d=x*u+y*v,n=u*u+v*v;
 if(d<=0)return x*x+y*y<U*U;
 if(d>=n)return (x-u)**2+(y-v)**2<U*U;
 return (x*v-y*u)**2<U*U*n;
}
function near(P,Q){
 if(ov(P,Q,false))return true;
 for(const [D,E]of[[P,Q],[Q,P]])for(const x of D)for(let j=0;j<E.length;j++)if(less(x,E[j],E[(j+1)%E.length]))return true;
 return false;
}
const triangles=[[[0,0],[64,0],[32,32]],[[0,0],[0,64],[32,32]],[[64,0],[64,64],[32,32]],[[0,64],[64,64],[32,32]]];
const pieces=[];
function tile(n,m){
 const k=(n+m)&1,dx=3*(n-m)*U,dy=3*(n+m)*U, G=gauges[ix(n,m)];
 const F=([x,y])=>[dx+(k?U-x:x),dy+(k?U-y:y)];
 const pm=(x)=>[...G].reduce((a,c,i)=>a|((x>>i&1)<<I.indexOf(c)),0);
 const push=(P,h,type)=>{const poly=P.map(F);pieces.push({poly,b:bb(poly),h:pm(h),type,n,m});};
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){
  const h=masks[j*16+i];if(h===64)continue;
  push(polar(box(4*i,4*j,4)),h,'Q');
 }
 // The four true center disk/cap envelopes, and all six retained upper remote
 // stock charts (conservatively include whole E/N and radius 1/64).
 for(const [x,y,r,h] of [
   [0,0,3,32],[64,0,3,8],[0,64,6,15],[64,64,6,51],
   [128,64,1,11],[64,128,1,52],[128,128,1,29],
   [-64,64,1,19],[0,128,1,44],[-64,128,1,53],
   [-64,-64,1,15]])push(polar(box(x-r,y-r,2*r)),h,'disk');
 let kind=0;for(const [F,C] of [[([x,y])=>[64+x,64+y],[1,5,3,2]],[([x,y])=>[-x,64+y],[1,3,4,5]],[([x,y])=>[-x,-y],[4,5,0,1]]]){
  for(let i=0;i<4;i++)push(triangles[i].map(F),1<<C[i],kind<2?'stockfull':'stock');kind++;
 }
}

for(let n=0;n<=2;n++)for(let m=0;m<=1;m++)tile(n,m);
const K=gauges[ix(2,1)];
const turn=([x,y])=>[256-x,640-y], pm=(P,m)=>[...P].reduce((a,b,i)=>a|((m>>i&1)<<I.indexOf(b)),0);
const dP=[[8,224],[32,200],[56,224],[32,248]];
const srcs=[
 [polar([72,74,126,155]),4,'r-stem'],[polar([72,74,155,187]),2,'q-stem'],
 [polar([32,74,186,202]),2,'q-room'],[dP,1,'p-core'],
 [polar([-10,-8,126,155]),32,'v-stem'],[polar([-10,-8,155,187]),8,'s-stem'],
 [polar([-10,2,186,189]),8,'s-wing'],[polar([2,32,186,202]),16,'u-room']
];
for(const [P,h,z]of srcs){
 pieces.push({poly:P,b:bb(P),h,type:z,n:'room0',m:0});
 const W=P.map(turn);
 pieces.push({poly:W,b:bb(W),h:pm(K,h),type:z,n:'room1',m:1});
}
const fb=(x,y)=>[32+x-y,32+x+y];
const diag=(a,b,c,d)=>[fb(a,c),fb(b,c),fb(b,d),fb(a,d)];
function isUnit(P,T){
 if(RR(bb(P),T.b)[0]>=U*U)return false;
 return P.some(x=>T.poly.some(y=>dist(dif(x,y))>U*U))&&near(P,T.poly);
}
function blockers(P){
 const out=[];
 for(const T of pieces){
   if(RR(bb(P),T.b)[0]>=U*U)continue;
   if(ov(P,T.poly,true))out.push({type:T.type,n:T.n,m:T.m,b:T.b,h:T.h,why:'overlap'});
   if(isUnit(P,T))out.push({type:T.type,n:T.n,m:T.m,b:T.b,h:T.h,why:'unit'});
 }
 return out;
}

const word='vrqsvprs', strips=[];
assert(K===cyc('pq','sv'),'face half-turn gauge');
assert([...word].reverse().map(v=>K[I.indexOf(v)]).join('')===word,'symmetric strip word');
let geometric=0, rejection=0, overlap=0,relevant=[],paletteMasks=[];
for(let j=0;j<8;j++){
 const a=108+21*j, h=1<<I.indexOf(word[j]), w=(j===0||j===7)?17:20, P=diag(a,a+21,96-w,96+w), B=bb(P);
 strips.push({P,h,a,b:a+21});
 const L=[];
 for(const T of pieces)if(RR(B,T.b)[0]<U*U){
   geometric++;
   if(ov(P,T.poly,true)){overlap++;assert(false,'old-to-new positive area overlap');}
   if(!isUnit(P,T))continue;
   L.push(T.h);rejection++;
   assert(!(h&T.h),'old-to-new candidate same-color unit pair');
 }
 relevant.push(L.length);
 paletteMasks.push(63^L.reduce((s,x)=>s|x,0));
}
assert(2*(21**2+40**2)===4082&&4082<U*U,'each strip diameter under one');
for(let i=0;i<strips.length;i++)for(let j=i+1;j<strips.length;j++)if(strips[i].h===strips[j].h)
 assert(2*(strips[j].a-strips[i].b)**2>U*U,'same-color strips are apart by more than one');
assert(2*(6*21*40+2*21*34)===12936&&12936/(64**2)===1617/512,'exact added area per face');
assert(2*76**2>64**2&&2*108**2>64**2,'other old attached rooms excluded via their elementary-cell bounds');
assert(2*(192-40)**2>64**2&&2*(384-168)**2>64**2,'distinct newly striped rooms farther than one');
assert(193===128*(3/2+1/128),'old tile reach in scale128');
assert(2*(152+191)**2>128**2&&2*(216+191)**2>128**2,'other old node chart rows/cols excluded');
assert(319**2+127**2===2*58945,'diameter bound');
console.log('PASS',{pieces:pieces.length,geometric,rejection,overlap,relevant,paletteMasks,word});
