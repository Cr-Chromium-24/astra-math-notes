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
console.log('PASS',{torus:Q.length,directedChecks:checks,shortFace,GH,GV});