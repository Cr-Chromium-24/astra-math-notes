// Exact four-colour endpoint-order verification, independent of arc merging.
const gcd=(x,y)=>y?gcd(y,x%y):x, lcm=(x,y)=>x/gcd(x,y)*y;
const permutations=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
const exceptional=[[1,1,3,4],[1,1,3,5],[1,1,3,6],[1,1,3,7],
 [1,1,3,8],[1,1,3,9],[1,1,3,10],[1,1,3,11],[1,1,4,5],[1,1,4,6],
 [1,1,4,7],[1,1,5,6],[1,1,4,4],[1,2,2,3]];
function study(K,stop=false) {
 const L=3*K.reduce(lcm),P=4*L, periods=K.map(n=>P/n);
 const inSafe=(t,u,period)=>{const residue=(t-u+P)%period;
  return residue===0 || 3*residue>=period;};
 let models=0,covered=0;
 const safe1=Array.from({length:P},(_,t)=>t).filter(t=>inSafe(t,0,periods[0]));
 for(const [r,s,v] of permutations) for(let a=r;a<periods[1];a+=4) {
   const safe12=safe1.filter(t=>inSafe(t,a,periods[1]));
   for(let b=s;b<periods[2];b+=4) {
     const safe123=safe12.filter(t=>inSafe(t,b,periods[2]));
     for(let c=v;c<periods[3];c+=4) {
       ++models;
       if(!safe123.some(t=>inSafe(t,c,periods[3]))) {
         ++covered;if(stop)return [models,covered];
       }
     }
   }
 }
 return [models,covered];
}
let total=0;
for(const K of exceptional){const [n,e]=study(K);if(e)throw Error("unexpected cover");total+=n;console.log(K.join(",")+" "+n+" 0");}
console.log("total "+total);
for(const K of [[1,1,2,2],[1,1,1,5],[1,1,2,3]])console.log("control "+K.join(",")+" "+study(K,true).join(","));

