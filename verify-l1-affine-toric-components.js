function gcd(a,b){while(b){let t=a%b;a=b;b=t}return Math.abs(a)}
function fracCmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function intervals(A,B){let i=0,j=0,out=[];while(i<A&&j<B){let l1=[3*i,3*A],r1=[3*i+1,3*A],l2=[3*j+1,3*B],r2=[3*j+2,3*B],l=fracCmp(l1,l2)>=0?l1:l2,r=fracCmp(r1,r2)<=0?r1:r2;if(fracCmp(l,r)<0)out.push([l,r]);if(fracCmp(r1,r2)<=0)i++;else j++}return out}
function insideLower(l,r,C){if(C<0){[l,r]=[r,l]}let x=l[0]*C,y=r[0]*C,a=l[1],b=r[1],m=Math.floor(x/a);return x>=m*a&&3*y<=(3*m+1)*b}
function dirs(){let fail=[],cnt=0;for(let A=1;A<=56;A++)for(let B=1;B<=56;B++){if(A===B)continue;let L=intervals(A,B);if(!L.length)throw Error('empty nonidentical WT');for(let C=-113;C<=113;C++){if(C===0||gcd(gcd(A,B),C)!==1)continue;cnt++;if(L.every(([l,r])=>insideLower(l,r,C)))fail.push([A,B,C])}}return{cnt,fail}}

function egcd(a,b){if(b===0)return[a>=0?a:-a,a>=0?1:-1,0];let [h,s,t]=egcd(b,a%b);return[h,t,s-Math.trunc(a/b)*t]}
function mod(n,d){return ((n%d)+d)%d}
function parts(m,o,d,u,v,closedConst=false){
 o=mod(o,d);if(m===0){let x=3*o,ok=closedConst?(x>=u*d&&x<=v*d):(x>u*d&&x<v*d);if(closedConst&&v===3&&o===0)ok=true;return ok?[[[0,1],[1,1]]]:[]}
 if(m<0){m=-m;o=mod(-o,d);[u,v]=[3-v,3-u]}
 let out=[],den=3*d*m;
 for(let n=-1;n<=m;n++){let l=3*d*n+u*d-3*o, r=3*d*n+v*d-3*o;l=Math.max(0,l);r=Math.min(den,r);if(l<r)out.push([[l,den],[r,den]])}
 return out;
}
function intersects(I,J,K){let i=0,j=0,k=0;while(i<I.length&&j<J.length&&k<K.length){
 let L=[I[i][0],J[j][0],K[k][0]].reduce((x,y)=>fracCmp(x,y)>=0?x:y);
 let R=[I[i][1],J[j][1],K[k][1]].reduce((x,y)=>fracCmp(x,y)<=0?x:y);
 if(fracCmp(L,R)<0)return true;
 if(fracCmp(I[i][1],R)===0)i++;if(fracCmp(J[j][1],R)===0)j++;if(fracCmp(K[k][1],R)===0)k++;
 }return false}
function check(A,B,C,d,alpha,beta,gamma){
 return intersects(parts(A,alpha,d,0,1),parts(B,beta,d,1,2),parts(C,gamma,d,1,3,true))
}
function candidateDirs(){
 let out=dirs().fail;
 for(let A=1;A<=56;A++)for(let C=-113;C<=113;C++)if(gcd(A,C)===1){out.push([A,A,C],[A,0,C])}
 return out;
}
function isCanonical(i,j,d){
 for(let q=2;q<d;q++)if(gcd(q,d)===1){let a=(q*i)%d,b=(q*j)%d;if(a<i||(a===i&&b<j))return false}return true;
}
function allGroups(){
 let count=0,remaining=[],removed=[0,0,0,0,0,0],byType=[0,0,0,0];
 for(let [A,B,C] of candidateDirs()){
 let type=B===0?0:B===A?1:C===A?2:3;
 let [h,u,v]=egcd(A,B), [one,r,s]=egcd(h,C);if(one!==1||u*A+v*B!==h||r*h+s*C!==1)throw Error('egcd');
 let lim=Math.min(Math.floor(56/A),B===0?Infinity:Math.floor(56/B),C===0?Infinity:Math.floor(113/Math.abs(C)));
 for(let d=1;d<=lim;d++){
 if((B===0&&d<10)||(B===A&&d===1)||(C===A&&d===1))continue;
 for(let i=0;i<d;i++)for(let j=0;j<d;j++){
 if(gcd(gcd(i,j),d)!==1||!isCanonical(i,j,d))continue;
 count++;byType[type]++;
 let alpha=mod(-A/h*s*j-v*i,d),beta=mod(-B/h*s*j+u*i,d),gamma=mod(r*j,d);
 if(B===0){let N=d/gcd(beta,d);if(N<10||N%3===0){removed[0]++;continue}let p=2;while(N%p!==0)p++;let t=N;while(t%p===0)t/=p;if(t===1){removed[0]++;continue}}
 if(B===A&&alpha===beta){removed[1]++;continue}
 if(C===A&&alpha===gamma){removed[2]++;continue}
 if(C===0&&gamma===0){removed[3]++;continue}
 let good=false;for(let q=0;q<d;q++)if(check(A,B,C,d,q*alpha,q*beta,q*gamma)){good=true;break}
 if(good){removed[4]++;continue}
 remaining.push([A,B,C,d,alpha,beta,gamma,type]);
 }
 }
 }
 return{count,remaining,removed,byType}
}

const result=allGroups(),expected=[[1,4,2,1,0,0,0,3],[3,1,-2,1,0,0,0,3],[3,2,-1,1,0,0,0,3],[4,1,2,1,0,0,0,3],[1,1,-1,3,1,2,0,1],[1,1,2,2,1,0,0,1]];
if(result.count!==75647||JSON.stringify(result.removed)!==JSON.stringify([17362,4909,1225,71,52074,0])||JSON.stringify(result.byType)!==JSON.stringify([23262,43923,7634,828])||JSON.stringify(result.remaining)!==JSON.stringify(expected))throw Error('unexpected toric group menu');
console.log(JSON.stringify(result));
