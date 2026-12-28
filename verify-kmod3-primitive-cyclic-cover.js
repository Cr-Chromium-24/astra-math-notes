// Exact integer small-conductor continuation for k=0 primitive cyclic coverage.
// The universal N>=2000 part is symbolic in the companion theorem.
function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a}
function multi(n){let p=0;for(let q=2;q*q<=n;q++)if(n%q===0){p++;while(n%q===0)n/=q}return p+(n>1?1:0)>=2}
function finiteCovers(){let Ncount=0,unitCount=0,pairCount=0,fail=[],candidates=0;for(let N=5;N<2000;N+=2){if(N%3===0||!multi(N))continue;Ncount++;let lo=Math.ceil(N/3),hi=Math.floor(2*N/3),h=hi-lo+1,A=[],max=0;for(let a=2;2*a<N;a++)if(gcd(a,N)===1){unitCount++;let c=0;for(let x=lo;x<=hi;x++){let u=x*a%N;if(u>=lo&&u<=hi)c++}A.push([a,c]);if(c>max)max=c}
A=A.filter(([a,c])=>c+max>=h);candidates+=A.length;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let [a,c]=A[i],[b,d]=A[j];if(c+d<h)continue;pairCount++;let ok=false;for(let x=lo;x<=hi;x++){let y=x*a%N,z=x*b%N;if((y<lo||y>hi)&&(z<lo||z>hi)){ok=true;break}}if(!ok)fail.push([N,a,b])}}
return {Ncount,unitCount,candidates,pairCount,fail}}

const R=finiteCovers();if(R.Ncount!==349||R.unitCount!==160649||R.candidates!==524||R.pairCount!==265||R.fail.length)throw Error('finite census');console.log(JSON.stringify(R));
