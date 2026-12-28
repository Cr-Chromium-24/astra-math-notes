// Exact uniform multiplier for all possible 16-support collision pivots.
function run(){
 let V=[];for(let a of[-2,2])for(let b of[-2,2])V.push([a,b,0]);
 for(let a of[-2,2])V.push([a,0,0],[0,a,0]);
 for(let a of[-1,1])for(let b of[-1,1])for(let c of[-1,1])V.push([a,b,c]);
 let R=new Map;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
  let w=V[i].map((x,k)=>x-V[j][k]);R.set(w.join(),w);
 }
 for(let w of [[1,0,0],[0,1,0],[1,1,0],[1,-1,0]])R.set(w.join(),w);
 R=[...R.values()];
 const S=new Set();function set(n){if(n)S.add(Math.abs(n))}
 for(let a of R){for(let x of a)set(x);for(let b of R){
  set(a[0]*b[1]-a[1]*b[0]);set(a[0]*b[2]-a[2]*b[0]);set(a[1]*b[2]-a[2]*b[1]);
  for(let c of R)set(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]));
 }}
 function gcd(a,b){return b?gcd(b,a%b):a}
 let D=1n;for(let n of S){let d=BigInt(n);D=D/gcd(D,d)*d}
 let vals=[...S].sort((a,b)=>a-b);
 if(D!==221760n||R.length!==64||vals.join()!=='1,2,3,4,6,8,10,12,14,16,18,20,24,28,32,36,40,44,48,56,64')throw Error('census');
 let D0=D,f=[];for(let d of [2n,3n,5n,7n,11n]){let k=0;while(D0%d===0n){D0/=d;k++}f.push([Number(d),k])}
 if(D0!==1n||JSON.stringify(f)!=='[[2,6],[3,2],[5,1],[7,1],[11,1]]')throw Error('factor');
 return {PASS:true,rows:R.length,vals,multiplier:String(D),factors:f}
}
console.log(JSON.stringify(run()));
