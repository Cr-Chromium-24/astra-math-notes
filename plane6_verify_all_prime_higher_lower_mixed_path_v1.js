"use strict";
function ck(x,m){if(!x)throw Error(m)}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
let panels=0,remaining=[];
for(let p=11;p<=64;p++)if(prime(p))for(let d=2;d<=(p-1)/2;d++){
 panels++;let z=d*d%p,x=z,ell=1;while(x!==1){x=x*z%p;ell++}
 let ok=false;for(let k=1;k<p;k++){let B=Math.min(k,p-k),C=d*k%p;C=Math.min(C,p-C);
 if(3*B<p)continue;
 if(3*C>=p||6*ell*C>=(ell+3)*p){ok=true;break}
 }if(!ok)remaining.push([p,d,ell])
}
ck(panels===221&&JSON.stringify(remaining)==="[[13,2,6],[13,5,2]]","finite phase pairs");
ck(3*27>80,"2/5 minus 1/16 exceeds 1/3");
ck(24*2<65,"large prime doubled speed bound");
function leaf(p,d,f,s){let L=f.map((x,k)=>7^(1<<x|1<<f[(k+s)%p]));for(let a=0;a<3;a++)if(L[0]>>a&1){let M=1<<a;for(let i=1;i<p;i++){let v=0;for(let c=0;c<3;c++)if((L[i*d%p]>>c&1)&&(M&~(1<<c)))v|=1<<c;M=v;if(!M)break}if(M&~(1<<a))return true}return false}
const P=[[2,6,[0,1,0,2,0,1,2,0,1,0,2,1,2],[0,1,6,7,12]],[5,2,[0,1,0,2,0,1,2,0,1,2,0,1,2],[0,1,4,6,7,9,12]]];
for(let[d,ell,f,T]of P){let p=13;ck(f.length===p&&f.every((a,k)=>a!==f[(k+1)%p]),"middle cycle");
 ck(leaf(p,1,f,2)&&leaf(p,1,f,p-2)&&leaf(p,1,f,0),"same leaf higher");
 for(let s of T)ck(leaf(p,d,f,s),"positive transition");
 let S=new Set([0]);for(let j=0;j<ell;j++)S=new Set([...S].flatMap(a=>T.map(b=>(a+b)%p)));ck(S.size===p&&T.includes(0),"all twists");
}
console.log(JSON.stringify({PASS:true,panels,remaining,positiveHigherSpecials:P.map(([d,ell,f,T])=>[d,ell,T.length])}));