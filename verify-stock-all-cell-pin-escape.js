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
for(let n=0;n<=1;n++)for(let m=0;m<=1;m++)tile(n,m);


const E=[-68,-44,164,172], R=[39/4,15,137,155], Q1=[14,67,155,169], Q2=[66,67,134,156], S=[66,67,127,134];
const newBoxes=[[E,1],[R,4],[Q1,2],[Q2,2],[S,4]],hits=[],overlaps=[],vis=[];
for(const [B,h] of newBoxes){
 const P=polar(B);let v=0;
 for(const T of pieces){
  if(RR(B,T.b)[0]>=U*U)continue;
  v++;
  const key=T.b.join(',');
  const own=T.n===0&&T.m===0&&T.type==='stockfull';
  if(ov(P,T.poly,true)){
   assert(T.h===h,'old overlap really monochromatic');
   assert(B===E ? T.n===0&&T.m===1&&T.type==='stockfull'&&key==='-96,-64,128,192' : B===S&&own&&key==='64,128,96,128','only literal old overlaps');
   overlaps.push(B);
  }
  if((T.h&h)&&P.some(x=>T.poly.some(y=>dist(dif(x,y))>U*U))&&near(P,T.poly)){
   assert((B===Q2&&own&&key==='64,128,64,96')||(B===R&&own&&key==='64,128,96,128'),'only two interactions before trimming');
   hits.push(B);
  }
 }
 vis.push(v);
 assert(B[0]+B[2]-64>0&&B[1]+B[3]-64<256&&B[2]-B[1]>0&&B[3]-B[0]<256,'within four-node cutoff');
}
assert(hits.length===2&&hits[0]===R&&hits[1]===Q2,'exact untrimmed unit hits');
assert(overlaps.length===2&&overlaps[0]===E&&overlaps[1]===S,'exact actual overlaps');
// Retained old r has (x<67,y>127) or x>79; retained old q has y<70.
assert((67-39/4)**2+(155-127)**2<U*U&&79-15===U&&134-70===U,'both r remainders and q trim');
assert((67-39/4)**2+(155-127)**2<U*U,'same-r total rectangle');
assert(53**2+35**2<U*U&&24**2+8**2<U*U,'same-q and same-p total rectangles');
assert(R[3]===Q1[2]&&Q1[0]<R[1]&&Q2[3]>Q1[2]&&Q2[0]<Q1[1]&&S[3]===Q2[2],'positive width internal contacts');
assert(S[2]>=127&&S[0]+S[2]>192&&S[0]>65&&128-S[2]===1,'r stem true uncut overlap below y128');
assert(192-127===65&&79<128&&128-79>1&&65-64>=1,'step notch misses all neighboring disks');
assert(113-79>2&&128-79>1&&70>=64+6&&70<96,'old spine and untouched genuine points');
const equiv=(n,m)=>[n+m&1,ix(n,m)];
for(const [dx,dy] of [[1,1],[1,-1]]){
 const ph=gauges[ix(dx,dy)];for(let k=0;k<12;k++)assert(gauges[ix(k%6+dx,(k>=6?1:0)+dy)]===cp(ph,gauges[k]),'translation phases');
}
for(let i=0;i<12;i++)assert(gauges[ix(1-(i%6),-(i>=6?1:0))]===cp(A,gauges[i]),'half-turn phases');
// With opposite half-turn x'=256-x, only reflected shift -384 can approach in x.
assert(384-135>64&&384-46>64&&256-67-67>64,'same-orientation and opposite zero x shift');
assert(128+39/4-68>64&&164-(256-164)>64&&128+2*(39/4)>64,'opposite nearest x shift');
assert(384-(172-(256-172))>64,'nonzero y shift of opposite orientation');
const a=[-46*17-4,168*17+1],b=[10*17+4,138*17-1];
assert(dist(dif(b,a))===(64*17)**2,'old exact unit displacement');
for(const [p,B] of [[a,E],[b,R]])assert(p[0]>17*(B[0]+1/4)&&p[0]<17*(B[1]-1/4)&&p[1]>17*(B[2]+1/4)&&p[1]<17*(B[3]-1/4),'entire old disk in new branch');
assert((24*8-4*8)+(15-39/4)*18+53*14+22-1+(7-1)===2047/2,'gross new area');
assert((96-70)**2+2+108===786&&2047/2-786===475/2,'net positive area');
console.log('PASS',{pieces:pieces.length,screened:vis,overlaps:overlaps.length,trimmedHits:hits.length,netAreaNumerator:475});
