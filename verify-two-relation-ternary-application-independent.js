
// Independent exact cold replay; generate partitions, use knapsack extrema,
// enumerate small candidate vector c itself and check rational span (not Cramer coefficient box).
function assert(x,m){if(!x)throw Error(m)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function partitions(n,max=n,P=[]){if(!n)return [P];let out=[];for(let k=Math.min(n,max);k>=1;k--)out.push(...partitions(n-k,k,[...P,k]));return out}
function extreme(a,b,target,sgn){
 let I=a.map((x,i)=>i).sort((i,j)=>sgn*(b[j]*a[i]-b[i]*a[j]));
 let r=target,v=0;
 for(let i of I){let take=Math.min(r,a[i]);v+=12*b[i]*take/a[i];r-=take;if(!r)break}
 assert(r===0&&Number.isInteger(v),'integer exact extremum');
 return v
}
function isPrimitive(a,b){
 let d=0,pair;
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let D=a[i]*b[j]-a[j]*b[i];d=gcd(d,D);if(D)pair=[i,j,D]}
 return d===1?pair:null
}
function shortWitness(a,b,t,pair){
 let [i,j,D]=pair,n=a.length,c=Array(n).fill(0);
 function inSpan(){
   let x=c[i]*b[j]-c[j]*b[i],y=a[i]*c[j]-a[j]*c[i];if(x===0&&y===0)return false;
   if(x%D||y%D)return false;
   return c.every((z,k)=>D*z===x*a[k]+y*b[k])
 }
 function search(k,left){if(k===n)return inSpan();for(let z=-left;z<=left;z++){c[k]=z;if(search(k+1,left-Math.abs(z)))return true}return false}
 return search(0,t-1)?c.slice():null
}
let R=[],sum=0;
for(let t of [4,5])for(let a0 of partitions(t).filter(a=>a.length>=2&&a.reduce(gcd,0)===1)){
 let raw=0,primitive=0,shorter=0;
 let witnesses=[];
 for(let B=0;B<=2;B++)for(let out of partitions(B)){
   let a=[...a0,...out.map(()=>0)],n=a0.length,b0=Array(n).fill(0);
   function go(i){
     if(i<n){let [lo,hi]=t===4?(i===0?[0,a0[0]-1]:[-6,6]):[0,4*a0[i]-1];
       for(let q=lo;q<=hi;q++){b0[i]=q;go(i+1)}return}
     if(t===4&&a0[0]===1&&b0.some((v,i)=>v<0||i>0&&v<b0[i-1]))return;
     if(t===5&&Math.min(...a0.map((v,i)=>12*b0[i]/v))>=12)return;
     let b=[...b0,...out],M=b.reduce((s,x)=>s+x,0);
     let A=12*M+extreme(a0,b0,t===4?2:1,-1),C=12*M+extreme(a0,b0,t===4?2:1,1)+12*B;
     if(36*Math.ceil(A/36)<=C)return;
     raw++;
     let P=isPrimitive(a,b);if(!P)return;
     primitive++;
     let w=shortWitness(a,b,t,P);
     assert(w,'unexpected primitive survivor '+JSON.stringify({a,b,t,A,C}));
     shorter++;witnesses.push(w);sum++;
   }
   go(0)
 }
 R.push([t,a0.join(','),raw,primitive,shorter]);
}
let expected=[[4,'3,1',17,11,11],[4,'2,1,1',13,13,13],[4,'1,1,1,1',3,3,3],[5,'4,1',11,5,5],[5,'3,2',19,7,7],[5,'3,1,1',11,7,7],[5,'2,2,1',19,17,17],[5,'2,1,1,1',15,15,15],[5,'1,1,1,1,1',11,11,11]];
assert(JSON.stringify(R)===JSON.stringify(expected),'count mismatch '+JSON.stringify(R));
console.log(JSON.stringify({R,primitiveShorterWitnesses:sum}));
