'use strict';
// Exact char2 angular subgroup order17325 (degree60). Shard i ranges inclusive.
// All field operations exact two 30-bit limbs, table built by monomial shifts.
const N=17325,n=8662,F=60,f=0x11045114db1351adn,top=1n<<60n,MASK=(1<<30)-1,mb=(1n<<30n)-1n;
const ck=(p,m)=>{if(!p)throw Error(m)},deg=x=>x?x.toString(2).length-1:-1;
function rem(a,b){let k=deg(b);while(deg(a)>=k)a^=b<<BigInt(deg(a)-k);return a}
function quo(a,b){let q=0n,k=deg(b);while(deg(a)>=k){let j=deg(a)-k;q^=1n<<BigInt(j);a^=b<<BigInt(j)}ck(!a,'divide');return q}
function ord(a,N){let x=1,k=0;do{x=x*a%N;k++;ck(k<=N,'ord')}while(x!==1);return k}
function init(){
 // Verify degree-60 irreducible factor via Phi1925, modular order60.
 let ds=Array.from({length:1925},(_,i)=>i+1).filter(x=>1925%x===0),P=new Map;
 for(let d of ds){let a=(1n<<BigInt(d))^1n;for(let e of ds)if(e<d&&d%e===0)a=quo(a,P.get(e));P.set(d,a)}
 ck(ord(2,1925)===F&&deg(f)===F&&rem(P.get(1925),f)===0n,'field factor');
 ck((top-1n)%BigInt(N)===0n,'order divides');
 function xx(a){a<<=1n;return a&top?a^f:a}
 function mul(a,b){let c=0n;while(b){if(b&1n)c^=a;b>>=1n;a=xx(a)}return c}
 function power(a,k){let c=1n;while(k){if(k&1n)c=mul(c,a);k>>=1n;a=mul(a,a)}return c}
 function inv(a){let u=a,v=f,g=1n,h=0n;while(u!==1n){ck(u!==0n,'unit');let j=deg(u)-deg(v);if(j<0){[u,v]=[v,u];[g,h]=[h,g];j=-j}u^=v<<BigInt(j);g^=h<<BigInt(j)}return rem(g,f)}
 let g=0n,base=0n;for(let a=2n;a<1000n;a++){let z=power(a,(top-1n)/BigInt(N));if(z&&power(z,BigInt(N))===1n&&[3,5,7,11].every(p=>power(z,BigInt(N/p))!==1n)){g=z;base=a;break}}ck(g!==0n,'root');
 let powers=[],x=1n;for(let i=0;i<N;i++){powers.push(x);x=mul(x,g)}ck(x===1n&&new Set(powers).size===N,'exact order');
 return {g,base,powers,mul,inv};
}
function scan(first,last){
 ck(Number.isInteger(first)&&Number.isInteger(last)&&first>=1&&last<=n&&first<=last,'row range');
 let {g,base,powers,mul,inv}=init();
 const AL=new Uint32Array(N),AH=new Uint32Array(N),IL=new Uint32Array(n+1),IH=new Uint32Array(n+1),AB=new Uint8Array((n+1)*8),IB=new Uint8Array((n+1)*8),av=[],iv=[];
 const lo=x=>Number(x&mb),hi=x=>Number(x>>30n);
 for(let i=0;i<N;i++){
  let a=powers[i]^powers[(N-i)%N];AL[i]=lo(a);AH[i]=hi(a);
  if(i>0&&i<=n){let b=inv(a);ck(mul(a,b)===1n,'inverse');IL[i]=lo(b);IH[i]=hi(b);av[i]=a;iv[i]=b;
   for(let k=0;k<8;k++){AB[8*i+k]=Number(a&255n);IB[8*i+k]=Number(b&255n);a>>=8n;b>>=8n}
  }
 }
 let cap=1;while(cap<4*(n+1))cap*=2;const hm=cap-1,KL=new Uint32Array(cap),KH=new Uint32Array(cap),KV=new Int32Array(cap).fill(-1);
 function hash(a,b){return (Math.imul(a,0x9e3779b1)^Math.imul(b,0x85ebca6b))&hm}
 function get(a,b){let h=hash(a,b);while(KV[h]!==-1){if(KL[h]===a&&KH[h]===b)return KV[h];h=(h+1)&hm}return -1}
 for(let i=0;i<=n;i++){let a=AL[i],b=AH[i];ck(get(a,b)===-1,'trace unique');let h=hash(a,b);while(KV[h]!==-1)h=(h+1)&hm;KL[h]=a;KH[h]=b;KV[h]=i}
 const rlo=lo(f^top),rhi=hi(f^top),TA=new Uint32Array(2048),UA=new Uint32Array(2048),TI=new Uint32Array(2048),UI=new Uint32Array(2048),BL=new Uint32Array(64),BH=new Uint32Array(64);
 function build(a,b,L,H){
  for(let k=0;k<60;k++){BL[k]=a;BH[k]=b;let c=b>>>29;b=((b<<1)|(a>>>29))&MASK;a=(a<<1)&MASK;if(c){a^=rlo;b^=rhi}}
  for(let k=0;k<8;k++){let o=k*256;L[o]=H[o]=0;for(let s=1;s<256;s++){let bit=s&-s,p=31-Math.clz32(bit),t=o+s-bit;L[o+s]=L[t]^BL[8*k+p];H[o+s]=H[t]^BH[8*k+p]}}
 }
 let pairs=[],tests=0,checks=0;
 for(let i=first;i<=last;i++){
  build(AL[i],AH[i],TA,UA);build(IL[i],IH[i],TI,UI);
  let l0=0,h0=0;for(let k=0;k<8;k++){l0^=TA[k*256+IB[8*i+k]];h0^=UA[k*256+IB[8*i+k]]}ck(l0===1&&h0===0,'inverse table');
  for(let j=i;j<=n;j++){
   tests++;
   let a=AL[i+j]^AL[j-i],b=AH[i+j]^AH[j-i],p=8*j,off=0;
   for(let k=0;k<8;k++,off+=256){let ix=off+IB[p+k],iy=off+AB[p+k];a^=TA[ix]^TI[iy];b^=UA[ix]^UI[iy]}
   let d=get(a,b);
   // positive edges all checked again by independent raw field multiplication;
   // sparse negative checks are corroboration, complete absence follows exact table/hash.
   if(d!==-1||j===i||j===n||j%1024===0){let z=mul(av[i],av[j])^mul(av[i],iv[j])^mul(av[j],iv[i]);ck(lo(z)===a&&hi(z)===b,'independent table');checks++}
   if(d!==-1)pairs.push([i,j,d])
  }
 }
 ck(tests===(last-first+1)*(2*n-first-last+2)/2,'pair coverage');
 return {first,last,N,poly:f.toString(16),g:g.toString(16),base:String(base),tests,checks,pairs};
}
function finish(shards){
 let n0=0,nTests=0,all=[],g=shards[0].g;
 for(let S of shards){ck(S.first===n0+1&&S.last>=S.first&&S.N===N&&S.g===g&&S.poly===f.toString(16),'shard coverage');n0=S.last;nTests+=S.tests;all.push(...S.pairs)}
 ck(n0===n&&nTests===n*(n+1)/2,'complete scan');
 let adj=Array.from({length:n+1},()=>[]),D=new Map,sz=n+1;
 function set(i,j,k){ck(i>=1&&j>=1&&i<=n&&j<=n&&k>=0&&k<=n&&!D.has(i*sz+j),'edge');D.set(i*sz+j,k);adj[i].push(j)}
 function at(i,j){return D.get(i*sz+j)??-1}
 for(let [i,j,k]of all){ck(i<=j,'unordered');set(i,j,k);if(i!==j)set(j,i,k)}
 let eg=gcdI;
 function gcdI(a,b){return b?gcdI(b,a%b):a}
 function scalar(ss,cs,tri=false){let G=N;for(let m of [...ss,...cs])G=eg(G,m);let W=N/G,S=ss.map(x=>x/G),C=cs.map(x=>x/G);
  for(let k=1;k<W;k++){
   if(S.some(x=>{let t=x*k%W;return 3*t<W||3*t>2*W}))continue;
   let flips=0,bad=false;for(let x of C){let t=x*k%W;if(3*t>=W&&3*t<=2*W)continue;if(6*t<=W||6*t>=5*W)flips++;else{bad=true;break}}
   if(!bad&&(!tri||!(flips%2)))return true;
  }return false
 }
 let memo=new Map;function good(i,j,k){let key=i+','+Math.min(j,k)+','+Math.max(j,k);if(!memo.has(key))memo.set(key,scalar([2*i,2*j,2*k],[at(i,j),at(i,k)]));return memo.get(key)}
 function tri(i,j,k){return scalar([2*i,2*j,2*k],[at(i,j),at(i,k),at(j,k)],true)}
 let core=0,complete=0,triangle=0,badOne=0,repeat=0,second=0,residual=[],projected=0;
 for(let i=1;i<=n;i++)for(let j of adj[i])if(j>=i)for(let k of adj[i])if(k>=j&&at(j,k)>=0){
  core++;let C=adj[i].filter(a=>at(j,a)>=0&&at(k,a)>=0);complete+=C.length*C.length;
  if(i===k||tri(i,j,k)){triangle+=C.length*C.length;continue}
  let F=C.filter(a=>!good(i,j,a)&&!good(j,k,a)&&!good(k,i,a)),R=C.filter(a=>!good(i,k,a)&&!good(k,j,a)&&!good(j,i,a));badOne+=F.length*R.length;
  for(let a of F)for(let b of R){let V=[i,j,k,a,b];
   if(V.some(x=>V.filter(y=>x===y).length>=3)){repeat++;continue}
   if(good(i,a,b)||good(j,a,b)||good(k,a,b)){second++;continue}
   if(V.every(x=>x%(N/7)===0)&&[0,1,2].every(i=>V.slice(i+1).every(y=>V[i]===y?at(V[i],y)===Math.min(2*y,N-2*y):at(V[i],y)===N/3))){projected++;continue}
   residual.push(V)
  }
 }
 return {N,tests:nTests,pairs:all.length,core,complete,triangle,badOne,repeat,second,projected,remaining:residual.length,residual};
}

// Standalone Node wrapper. Run scan for each closed i interval in manifest,
// then finish with the nine JSON files.
if(typeof require==='function'&&typeof module==='object'&&require.main===module){
 const fs=require('fs'),args=process.argv.slice(2);
 if(args[0]==='scan'){console.log(JSON.stringify(scan(Number(args[1]),Number(args[2]))));}
 else if(args[0]==='finish'||args[0]==='verify'){
  const S=args.slice(1).map(p=>JSON.parse(fs.readFileSync(p,'utf8')));
  if(args[0]==='verify')for(const old of S){const fresh=scan(old.first,old.last);for(const key of ['first','last','N','poly','g','base','tests','checks','pairs'])ck(JSON.stringify(fresh[key])===JSON.stringify(old[key]),'shard mismatch '+old.first+' '+key);}
  const R=finish(S);console.log(JSON.stringify(R));if(R.remaining)process.exitCode=1;
 }
 else throw Error('usage: node checker.js scan first last OR [finish|verify] shard0.json ... shard8.json');
}
