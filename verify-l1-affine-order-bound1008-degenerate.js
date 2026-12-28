
function gcd(a,b){while(b){[a,b]=[b,a%b]}return Math.abs(a)}
function egcd(a,b){if(!b)return[a>=0?a:-a,a>=0?1:-1,0];let[h,s,t]=egcd(b,a%b);return[h,t,s-Math.trunc(a/b)*t]}
function mod(x,d){return ((x%d)+d)%d}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function valid(A,B,d,alpha,beta){
 alpha=mod(alpha,d);beta=mod(beta,d);
 for(let sg of [1,-1]){
 let C=sg*B,o=mod(sg*beta,d);
 for(let i=-1;i<=A;i++)for(let j=-B-1;j<=B+1;j++){
 let x=3*alpha-3*d*i,y=3*o-3*d*j, X=3*d*A,Y=3*d*C;
 // x+X θ≥0, ≤d; y+Yθ≤d, y+Yθ≥x+Xθ, y+Yθ+x+Xθ≥d
 let L=[0,1], R=[1,1],good=true;
 for(let [a,b] of [[-X,x],[X,d-x],[Y,d-y],[X-Y,y-x],[-X-Y,x+y-d]]){
 if(a===0){if(b<0){good=false;break}}else if(a>0){let z=[b,a];if(cmp(z,R)<0)R=z}else{let z=[-b,-a];if(cmp(z,L)>0)L=z}
 }
 if(good&&cmp(L,R)<0)return true;
 }
 }
 return false
}
function all(){
 let count=0,remaining=[],removed=0;
 for(let A=1;A<=13;A++)for(let B=0;B<=13;B++){
 if(gcd(A,B)!==1)continue;let [i,r,s]=egcd(A,B);if(i!==1||r*A+s*B!==1)throw Error('egcd');
 for(let d=1;d*d*(A*A+B*B)<189;d++){
 if(B===0&&d!==10)continue;if(A===B&&d===1)continue;count++;
 let alpha=mod(-s,d),beta=mod(r,d),hit=false;
 for(let q=0;q<d;q++)if(valid(A,B,d,q*alpha,q*beta)){hit=true;break}
 if(hit)removed++;else remaining.push([A,B,d,alpha,beta]);
 }
 }
 return{count,removed,remaining}
}

function longest(A,B,d,alpha,beta){
 alpha=mod(alpha,d);beta=mod(beta,d);
 let best=[0,1];
 for(let sg of [1,-1]){let C=sg*B,o=mod(sg*beta,d);
 for(let i=-1;i<=A;i++)for(let j=-B-1;j<=B+1;j++){
 let x=3*alpha-3*d*i,y=3*o-3*d*j,X=3*d*A,Y=3*d*C,L=[0,1],R=[1,1],good=true;
 for(let [a,b] of [[-X,x],[X,d-x],[Y,d-y],[X-Y,y-x],[-X-Y,x+y-d]]){
 if(a===0){if(b<0){good=false;break}}else if(a>0){let z=[b,a];if(cmp(z,R)<0) R=z}else{let z=[-b,-a];if(cmp(z,L)>0)L=z}
 }
 if(good&&cmp(L,R)<0){let val=[R[0]*L[1]-L[0]*R[1],R[1]*L[1]];if(cmp(val,best)>0)best=val}
 }
 }return best
}
function sharp(){let count=0,fail=[],max=[0,1],worst=null;for(let A=1;A<=13;A++)for(let B=0;B<=13;B++){
 if(gcd(A,B)!==1)continue;let [one,r,s]=egcd(A,B);for(let d=1;d*d*(A*A+B*B)<189;d++){
 if(B===0&&d!==10)continue;if(A===B&&d===1)continue;count++;let alpha=mod(-s,d),beta=mod(r,d),best=[0,1];for(let q=0;q<d;q++){let val=longest(A,B,d,q*alpha,q*beta);if(cmp(val,best)>0)best=val}
 if(!best[0]){fail.push([A,B,d,alpha,beta]);continue}let val=[d*best[1],best[0]];if(cmp(val,max)>0){max=val;worst=[A,B,d,alpha,beta,best]}
 }}
 return{count,fail,max,worst,bound:Math.floor(max[0]/max[1])}
}

const res=sharp();if(res.count!==135||JSON.stringify(res.fail)!==JSON.stringify([[2,1,1,0,0]])||res.max[0]!==90*res.max[1])throw Error('exact maximum mismatch');
console.log(JSON.stringify({res,pass:true}));
