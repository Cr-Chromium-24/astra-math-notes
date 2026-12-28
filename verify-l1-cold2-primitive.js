const res=(function(){
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function multi(n){let p=0;for(let q=2;q*q<=n;q++)if(n%q===0){p++;do{n/=q}while(n%q===0)}return p+(n>1)>=2}
function maskCoverage(){let ns=0,units=0,eligible=0,pairs=0,cover=[];for(let n=5;n<2000;n+=2){if(n%3===0||!multi(n))continue;ns++;let lo=Math.ceil(n/3),hi=Math.floor(2*n/3),h=hi-lo+1,L=Math.ceil(h/32),full=new Uint32Array(L);for(let i=0;i<h;i++)full[i>>>5]|=1<<(i&31);let A=[],biggest=0;for(let a=2;a*2<n;a++){if(gcd(a,n)!==1)continue;units++;let m=new Uint32Array(L),r=lo*a%n,c=0;for(let i=0;i<h;i++){if(r>=lo&&r<=hi){m[i>>>5]|=1<<(i&31);c++}r+=a;if(r>=n)r-=n}A.push([a,m,c]);biggest=Math.max(biggest,c)}A=A.filter(x=>x[2]+biggest>=h);eligible+=A.length;for(let i=0;i<A.length;i++){if(A[i][2]===h)throw Error('single cover');for(let j=0;j<i;j++){if(A[i][2]+A[j][2]<h)continue;pairs++;if(full.every((x,k)=>x===((A[i][1][k]|A[j][1][k])>>>0)))cover.push([n,A[i][0],A[j][0]])}}}return{ns,units,eligible,pairs,cover}}
return maskCoverage()
})();
if(JSON.stringify(res)!=="{\"ns\":349,\"units\":160649,\"eligible\":524,\"pairs\":265,\"cover\":[]}")throw Error('cold census mismatch');console.log(JSON.stringify(res));
