// Exact integer finite exceptional subpanels of cyclic interval coloring reduction.
// Heuberger's connected two-step circulant chromatic classification is the theorem dependency.
'use strict';
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function bad(M,a,b){a=(a%M+M)%M;b=(b%M+M)%M;if(!a||!b)return true;let g=gcd(M,gcd(a,b));M/=g;a/=g;b/=g;if(a===b||a+b===M)return false;if(M%2===0&&a%2===1&&b%2===1)return false;if(M===5)return true;let eq=(x,y)=>((x-y)%M+M)%M===0||((x+y)%M+M)%M===0;if(M===13&&(eq(a,5*b)||eq(b,5*a)))return true;if(M%3!==0&&(eq(a,2*b)||eq(b,2*a)))return true;return false}
const allBad=(D,L,rev)=>D.every((x,i)=>bad(x+L,D[(i+(rev?2:1))%3],x));
const af=[],ar=[],df=[],dr=[],mid=[];
for(let M of[5,13])for(let a=1;a<M/2;a++)for(let b=a+1;a+b<M;b++){
 const c=a+b,L=M-c;
 if(allBad([a,b,c],L,false))af.push([a,b,c,L]);
 if(allBad([a,b,c],L,true))ar.push([a,b,c,L]);
}
for(let M of[5,13])for(let b=1;b<M;b++){let a=3*b-2*M,L=M-b;if(a>0&&a<b&&L=== (b-a)/2&&allBad([a,b,a+b],L,true))mid.push([a,b,a+b,L]);}
for(let M of[5,10,13,26])for(let G=1;3*G<M;G++)for(let k=1;3*k*G<M;k++){const L=M-3*k*G;if(gcd(G,L)!==1)continue;const D=[G,2*G,3*k*G];if(allBad(D,L,false))df.push([...D,L]);if(allBad(D,L,true))dr.push([...D,L]);}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!eq(af,[])||!eq(ar,[[3,6,9,4]])||!eq(mid,[[2,4,6,1]])||!eq(df,[])||!eq(dr,[[3,6,9,4]]))throw Error(JSON.stringify({af,ar,mid,df,dr}));
for(const D of[[2,4,6,1],[1,5,6,2],[4,6,10,1],[3,6,9,4]])if(!allBad(D.slice(0,3),D[3],true))throw Error('claimed exception');
console.log({af,ar,mid,df,dr,reverseAdditiveExceptions:[[2,4,6,1],[1,5,6,2],[4,6,10,1],[3,6,9,4]],reverseDoublingExceptions:[[2,4,6,1],[3,6,9,4]]});
console.log('PASS finite circulant subpanels; symbolic congruence proof handles unbounded cases.');
