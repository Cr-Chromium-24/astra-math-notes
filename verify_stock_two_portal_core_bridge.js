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

const R=[72,74,126,155], Q1=[72,74,155,187], Q2=[32,74,186,202];
const V=[-10,-8,126,155], S1=[-10,-8,155,187], S2=[-10,2,186,189], Z=[2,32,186,202];
const assigned=[[R,4],[Q1,2],[Q2,2],[V,32],[S1,8],[S2,8],[Z,16]];
let visited=0, overlap=[],unit=[];
for(const [B,h] of assigned){
 const P=polar(B);
 for(const T of pieces){
   const [l,hi]=RR(B,T.b);
   if(l>=U*U)continue;
   visited++;
   if(l===0&&ov(P,T.poly,true)){
      assert(T.h===h,'overlap of distinct prescribed hues');
      overlap.push([B,T.n,T.m,T.type,T.b]);
   }
   if(!(T.h&h)||hi<=U*U)continue;
   if(T.poly.length===3){
      if(!P.some(x=>T.poly.some(y=>dist(dif(x,y))>U*U))||!near(P,T.poly))continue;
   }
   if(h===2&&T.n===0&&T.m===0&&T.h===2&&T.type==='stockfull'&&
      T.b.join(',')==='64,128,64,96'){
     unit.push(['right cap', B]);
     assert(B[2]>=155,'vertical separation after right q cap y>=91 removed');
   }else{
     assert(h===8&&T.n===0&&T.m===0&&T.h===8&&T.type==='stockfull'&&
      T.b.join(',')==='-32,0,64,128','unit outside trimmed regions');
     assert(B[2]>=155&&B[3]<=189&&B[0]>=-10&&B[1]<=2,'left s safe at either end after band trim');
     unit.push(['left band', B]);
   }
 }
}
assert(overlap.length===2&&overlap[0][0]===R&&overlap[0][1]===0&&overlap[0][2]===0&&
       overlap[0][3]==='stockfull'&&overlap[0][4].join(',')==='64,128,96,128','right anchor');
assert(overlap[1][0]===V&&overlap[1][1]===0&&overlap[1][2]===0&&
       overlap[1][3]==='stockfull'&&overlap[1][4].join(',')==='-64,0,96,128','left anchor');
assert(unit.length===3&&unit[0][1]===Q1&&unit[1][1]===S1&&unit[2][1]===S2,'only two stock panels must be trimmed');
assert(63**2+10**2===4069&&4069<U*U,'upper retained end of s stock triangle');
assert(12**2+34**2<U*U&&30**2+16**2<U*U,'new s and u diameters less than one');
assert((74-32)**2+(202-155)**2===3973&&3973<U*U,'same-q union has diameter less than one');
assert(2**2+29**2<U*U,'same-r stem has diameter less than one');
assert(2*57**2>80**2,'core position 168/128>3/5+1/sqrt(2)');
assert(171/128<3/2,'far sides of core are automatic');
assert(6-76/64>1,'distinct translated branch boxes cannot interact');

for(const [B]of assigned){
 assert(B[0]+B[2]-64>0&&B[1]+B[3]-64<256&&B[2]-B[1]>0&&B[3]-B[0]<256,'all branch coordinate bounds in (0,2)');
}
assert(2*191**2>128**2&&2*319**2>128**2,'other joint rows/columns beyond finite atlas');
for(const [dx,dy] of [[1,1],[1,-1]]){
 const phase=gauges[ix(dx,dy)];for(let i=0;i<12;i++){const n=i%6,m=i>=6?1:0;
  assert(gauges[ix(n+dx,m+dy)]===cp(phase,gauges[ix(n,m)]),'orientation-preserving phase symmetry');
 }
}
for(let i=0;i<12;i++){const n=i%6,m=i>=6?1:0;
 assert(gauges[ix(1-n,-m)]===cp(A,gauges[ix(n,m)]),'half-turn phase symmetry');
}
assert(2*24**2===1152&&2**2/2===2,'diamond and overlap area');
assert(256-74-74===108&&-10-(256+10-384)===108,'nearest opposite copies separated in x');
assert(384-122>64&&384-(74+10)>64&&108>64,'all copies strictly more than one apart');
assert(2*(155-126-2)+2*(187-155)+42*16-2-5**2===763,'positive net area');
assert(763+1152-2===1913,'net area with attached diamond');
const sTrim=1024-27**2/2-2;
assert(sTrim===657.5,'exact left band area');
assert(2*(1913+54+98+480-2-sTrim)===3771,'net joined area numerator at scale 8192');
console.log('PASS',{pieces:pieces.length,visited,overlap,unit,netAreaNumerator:3771,netAreaDenominator:8192});