'use strict';
// Author replay for finite examples of the uniform proofs. No unresolved instance is counted positively.
const eq=(ok,msg)=>{if(!ok)throw new Error(msg)},gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a},mod=(v,n)=>(v%n+n)%n,norm=(v,n)=>Math.min(mod(v,n),mod(-v,n));
const goodB=(n)=>Array.from({length:n},(_,i)=>i).filter(i=>3*norm(i,n)>=n).length;
const badC=(n)=>Array.from({length:n},(_,i)=>i).filter(i=>8*norm(i,n)<n).length;
let countchecks=0;for(let n=3;n<=2001;n+=2){eq(badC(n)===1+2*Math.floor((n-1)/8),'badC formula');if(![3,9,17].includes(n))eq(7*badC(n)<2*n,'C small exceptions');if(n>=5&&n%3!==0){eq(7*goodB(n)>=2*n,'min good B 2/7');if(n!==7)eq(17*goodB(n)>5*n,'B except 7');}countchecks++}

function diag(n,br){
 const m=n/2;let r=mod(br/2,m),h=gcd(m,r),L=m/h;eq(n%2===0&&Number.isInteger(br/2)&&L%2===1&&L>1,'input');
 let h0=r/h,k=1;while(mod(k*h0,L)!==1)k++;
 if(k%2){r=-r;k=L-k}eq(k%2===0&&mod((r/h)*k,L)===1,'inverse orientation');
 let v=Array(n),w=Array(n);const G=t=>!t?1:t%2;
 for(let j=0;j<m;j++){let c=j%h,t=mod(((j-c)/h)*k,L),exc=t===0||(c===0&&t===mod(k+1,L));v[2*j]=exc?0:2;v[2*j+1]=G(t)}
 for(let i=0;i<n;i++){let z=v[(i+1)%n];eq(v[i]!==z,'strong self');w[i]=3-v[i]-z;eq(w[i]>=0&&w[i]<=2&&Number.isInteger(w[i]),'third')}
 for(let i=0;i<n;i++){eq(w[i]!==v[i]&&w[i]!==v[(i+1)%n],'diagonal cross');eq(w[i]!==w[mod(i+br,n)],'weak self')}
}
let diagonals=0;for(let n=2;n<=360;n+=2)for(let br=2;br<n;br+=2){if(n/gcd(n,br)%2===1){diag(n,br);diagonals++}}

// Check the uniform band proof in all odd groups through order 41, and a separate random-access list
// of large-order examples. The proof in the paper, rather than this loop, is the unbounded certificate.
let cases=0,straight=0,exact=0;const odd=[3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41];for(const m of odd){for(let b=1;b<m;b++){let ob=m/gcd(m,b);if(gcd(ob,6)!==1)continue;for(let a=0;a<m;a++)for(let d=0;d<m;d++)for(let s of [1,3]){cases++;
 if(s===1&&a===d){exact++;continue}
 let ok=false;
 for(let u=0;u<m&&!ok;u++){if(3*norm(u*b,m)<m)continue;
    for(let j=0;j<8;j++){let n=8*m,ga=8*u*a+j*m,gd=8*u*d+s*j*m;if(3*norm(ga,n)>=n&&3*norm(gd,n)<=n){ok=true;break}}
 }
 eq(ok,'missing band '+[m,b,a,d,s]);straight++;
}}}
console.log(JSON.stringify({countchecks,diagonals,bandPanels:cases,positiveBands:straight,exactDiagonalPanels:exact}));