const res=(function(){
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
const mod=(x,d)=>(x%d+d)%d,lcm=(a,b)=>a*b/gcd(a,b);
function bez(a,b){if(!b)return[Math.abs(a),Math.sign(a),0];let[h,u,v]=bez(b,a%b);return[h,v,u-Math.trunc(a/b)*v]}
function triangle(a,b,d,x,y,sign,L){
let B=sign*b,Y=sign*y,E=new Set([0,L]);
function events(s,o,target3){if(s===0)return;let m=3*d*s,fac=L/m;if(!Number.isInteger(fac))throw Error('scale');for(let j=-Math.abs(s)-3;j<=Math.abs(s)+3;j++){let k=(d*target3+3*d*j-3*o)*fac;if(k>0&&k<L)E.add(k)}}
events(a,x,0);events(a,x,1);events(B,Y,0);events(B,Y,1);events(B-a,Y-x,0);events(B+a,Y+x,1);
let Z=[...E].sort((a,b)=>a-b),max=0;for(let k=1;k<Z.length;k++){let l=Z[k-1],r=Z[k],num=l+r,D=2*L,ax=mod(x*(D/d)+a*num,D),by=mod(Y*(D/d)+B*num,D);if(3*ax<=D&&3*by<=D&&by>=ax&&3*(ax+by)>=D)max=Math.max(max,r-l)}return max
}
let count=0,fail=[],ratio=[0,1],worst=null;
for(let a=1;a<=13;a++)for(let b=0;b<=13;b++){if(gcd(a,b)!==1)continue;let [one,r,s]=bez(a,b);
for(let d=1;d*d*(a*a+b*b)<189;d++){if((!b&&d!==10)||(a===b&&d===1))continue;count++;let L=3*d*[a,b,Math.abs(a-b),a+b].filter(Boolean).reduce(lcm,1),best=0;
for(let t=0;t<d;t++)for(let sign of [1,-1])best=Math.max(best,triangle(a,b,d,mod(-s*t,d),mod(r*t,d),sign,L));
if(!best)fail.push([a,b,d]);else if(d*L*ratio[1]>ratio[0]*best){ratio=[d*L,best];worst=[a,b,d,L,best]}
}}
return{count,fail,ratio,worst}
})();
if(JSON.stringify(res)!=="{\"count\":135,\"fail\":[[2,1,1]],\"ratio\":[1620,18],\"worst\":[1,4,3,540,18]}")throw Error('cold census mismatch');console.log(JSON.stringify(res));
