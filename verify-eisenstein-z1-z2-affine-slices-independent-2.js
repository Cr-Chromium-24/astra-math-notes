
function dot(a,b){return a.reduce((s,v,i)=>s+v*b[i],0)}
function mod(a,m){return ((a%m)+m)%m}
function pivows(a,b){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let d=a[i]*b[j]-a[j]*b[i];if(d)return [i,j,d]}return null}
function belongs(a,b,z,piv,int){
 let [i,j,d]=piv,x=z[i]*b[j]-z[j]*b[i],y=a[i]*z[j]-a[j]*z[i];
 if(int&&(x%d||y%d))return false;
 return z.every((v,k)=>x*a[k]+y*b[k]===d*v)
}
function short(n,len,at=0,prefix=[],out=[]){if(at===n){if(len===0)out.push(prefix);return out}for(let v=-len;v<=len;v++)short(n,len-Math.abs(v),at+1,[...prefix,v],out);return out}
// Exact greedy fractional-knapsack linear extrema of scaled b on a·x=t.
function opt(a,b,t,sign){let S=12,Y=0,remaining=t*S,J=[];for(let i=0;i<a.length;i++)if(a[i])J.push(i);else if(sign*b[i]>0)Y+=b[i]*S;
 J.sort((i,j)=>sign*(b[j]*a[i]-b[i]*a[j]));
 for(let i of J){let w=Math.min(S*a[i],remaining);if(w%a[i])throw Error("noninteger scale");Y+=(w/a[i])*b[i];remaining-=w}
 if(remaining)throw Error("no slice");return Y
}
function test(a,box){
 let n=a.length,raw=0,valid=0,fail=[0,0],Z=short(n,2),axis=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
 function rec(i,b){
 if(i<n){for(let v=i===0?0:-box;v<=(i===0?a[0]-1:box);v++)rec(i+1,[...b,v]);return}raw++;
 if(n<=3?mod(b.reduce((a,b)=>a+b,0),2):b.some(v=>mod(v-b[0],2)))return;
 let piv=pivows(a,b);if(!piv)return;if(n>2&&axis.some(z=>belongs(a,b,z,piv,false)))return;if(Z.some(z=>belongs(a,b,z,piv,true)))return;
 valid++;
 for(let j of [0,1])for(let k=0;k<3;k++){
 let target=12*mod(k-b.reduce((a,b)=>a+b,0),3),levels=j===0?[2]:[0,3],ok=false;
 for(let t of levels){let lo=opt(a,b,t,-1),hi=opt(a,b,t,1);if(lo>hi)throw Error("bad opt");if(lo+mod(target-lo,36)<=hi)ok=true}
 if(!ok)fail[j]++;
 }
 }
 rec(0,[]);return {a,raw,valid,fail};
}
for(let a of [[3,1,0],[2,2,0],[2,1,1],[2,2,0,0],[1,1,1,1],[4,0],[3,1],[2,2]])console.log(JSON.stringify(test(a,7)));
