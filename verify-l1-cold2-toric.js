const res=(function(){
"use strict";
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
const mod=(a,m)=>(a%m+m)%m,lc=(a,b)=>a*b/gcd(a,b);
function bez(a,b){if(b===0)return [Math.abs(a),Math.sign(a),0];let [h,u,v]=bez(b,a%b);return[h,v,u-Math.trunc(a/b)*v]}
function common(d,...slopes){return 3*d*slopes.filter(x=>x!==0).map(Math.abs).reduce(lc,1)}
function intervals(s,o,d,u,v,L,closed=false){
o=mod(o,d);if(s===0){let x=3*o;return ((closed?u*d<=x&&x<=v*d:u*d<x&&x<v*d)||(closed&&v===3&&o===0))?[[0,L]]:[]}
if(s<0){s=-s;o=mod(-o,d);[u,v]=[3-v,3-u]}
let h=L/(3*d*s);if(!Number.isInteger(h))throw Error('scale');let out=[];
for(let n=-1;n<=s;n++){let a=Math.max(0,(3*d*n+u*d-3*o)*h),b=Math.min(L,(3*d*n+v*d-3*o)*h);if(a<b)out.push([a,b])}return out
}
function and(X,Y){let out=[],j=0;for(let [a,b] of X){while(j<Y.length&&Y[j][1]<=a)j++;for(let k=j;k<Y.length&&Y[k][0]<b;k++){let l=Math.max(a,Y[k][0]),r=Math.min(b,Y[k][1]);if(l<r)out.push([l,r])}}return out}
function maxlen(X){let m=0;for(let [a,b] of X)m=Math.max(m,b-a);return m}
const cap=(a,b,c)=>Math.min(Math.floor(56/a),b?Math.floor(56/b):Infinity,c?Math.floor(113/Math.abs(c)):Infinity);
function identity(){let count=0,fail=[],worst=null,ratio=[0,1];let cache=new Map;for(let a=1;a<=56;a++)for(let b=1;b<=56;b++){if(a===b)continue;let L=common(1,a,b),X=and(intervals(a,0,1,0,1,L),intervals(b,0,1,1,2,L));if(!X.length)throw Error('missing WT overlap');
for(let c=-113;c<=113;c++){if(gcd(gcd(a,b),c)!==1)continue;count++;let D=common(1,a,b,c),r=D/L;if(!Number.isInteger(r))throw Error('refine scale');
let key=c+','+D;if(!cache.has(key))cache.set(key,intervals(c,0,1,1,3,D,true));let Y=cache.get(key),Z=X.map(([a,b])=>[a*r,b*r]),len=maxlen(and(Z,Y));if(!len){fail.push([a,b,c]);continue}let n=D*cap(a,b,c);if(n*ratio[1]>ratio[0]*len){ratio=[n,len];worst=[a,b,c,D,len]}}
}return{count,fail,ratio,worst}}
function multi(n){let f=0;for(let a=2;a*a<=n;a++)if(n%a===0){f++;while(n%a===0)n/=a}return f+(n>1)>=2}
function cyclic(d){let unseen=new Uint8Array(d*d);unseen.fill(1);let out=[];for(let i=0;i<d;i++)for(let j=0;j<d;j++){if(!unseen[i*d+j]||gcd(d,gcd(i,j))!==1)continue;out.push([i,j]);for(let t=1;t<=d;t++)if(gcd(t,d)===1)unseen[(t*i%d)*d+(t*j%d)]=0}return out}
function groups(fail){let dirs=fail.slice(),count=0,removed=[0,0,0,0,0],remaining=[],ratio=[0,1],worst=null,rep=new Map;for(let a=1;a<=56;a++)for(let c=-113;c<=113;c++)if(gcd(a,c)===1)dirs.push([a,a,c],[a,0,c]);
for(let [a,b,c] of dirs){let [h,u,v]=bez(a,b),[one,r,s]=bez(h,c);if(one!==1||u*a+v*b!==h||r*h+s*c!==1)throw Error('bezout');
for(let d=1;d<=cap(a,b,c);d++){if((!b&&d<10)||(a===b&&d===1)||(a===c&&d===1))continue;
if(!rep.has(d))rep.set(d,cyclic(d));let L=common(d,a,b,c);
for(let [i,j] of rep.get(d)){count++;let x=mod(-a/h*s*j-v*i,d),y=mod(-b/h*s*j+u*i,d),z=mod(r*j,d);
if(!b){let n=d/gcd(d,y);if(n<10||n%3===0||!multi(n)){removed[0]++;continue}}
if(a===b&&x===y){removed[1]++;continue}if(a===c&&x===z){removed[2]++;continue}if(!c&&!z){removed[3]++;continue}
let len=0;for(let t=0;t<d;t++){let X=intervals(a,t*x,d,0,1,L),Y=intervals(b,t*y,d,1,2,L),Z=intervals(c,t*z,d,1,3,L,true);len=Math.max(len,maxlen(and(and(X,Y),Z)))}
if(!len){remaining.push([a,b,c,d,x,y,z]);continue}removed[4]++;let n=d*L;if(n*ratio[1]>ratio[0]*len){ratio=[n,len];worst=[a,b,c,d,x,y,z,L,len]}
}}}return{count,removed,remaining,ratio,worst}}
let I=identity();let G=groups(I.fail);return{identity:{count:I.count,fail:I.fail.length,exception:I.fail.filter(([a,b,c])=>a!==c),ratio:I.ratio,worst:I.worst},groups:G}

})();
if(JSON.stringify(res)!=="{\"identity\":{\"count\":586722,\"fail\":1930,\"exception\":[[1,4,2],[3,1,-2],[3,2,-1],[4,1,2]],\"ratio\":[1008,1],\"worst\":[2,3,8,72,1]},\"groups\":{\"count\":75647,\"removed\":[17362,4909,1225,71,52074],\"remaining\":[[1,4,2,1,0,0,0],[3,1,-2,1,0,0,0],[3,2,-1,1,0,0,0],[4,1,2,1,0,0,0],[1,1,-1,3,1,2,0],[1,1,2,2,1,0,0]],\"ratio\":[18150,53],\"worst\":[1,0,-2,55,0,1,1,330,53]}}")throw Error('cold census mismatch');console.log(JSON.stringify(res));
