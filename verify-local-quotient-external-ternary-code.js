// Finite sanity checks for the local-quotient external-code lemma.
// All grid and arc membership tests use integer numerators.
"use strict";
const mod=(a,n)=>((a%n)+n)%n;
const assert=(b)=>{if(!b)throw Error("failed")};
const central=(x,m)=>3*mod(x,m)>=m&&3*mod(x,m)<=2*m;
let roots=0,pencils=0,tags=0,shifts=0,weight3=0,indices=0;
for(let t=1;t<=120;t++)for(let h=0;h<3;h++){
 const den=3*t, res=Array.from({length:t},(_,a)=>h+3*a);
 assert(!res.every(z=>3*z>den&&3*z<2*den));
 assert(res.every(z=>3*z<den||3*z>2*den)===(t===1&&h===0)); roots++;
}
const pencil=[[1,0],[0,1],[1,1],[1,2]];
for(let k=0;k<81;k++){let n=k,v=[];for(let j=0;j<4;j++){v.push(n%3);n=Math.floor(n/3)}
 let all=false,concur=false,single=[false,false,false,false];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
 let mask=0;pencil.forEach(([u,w],j)=>{if(mod(v[j]+a*u+b*w,3)===0)mask|=1<<j});
 if(!mask)all=true;if(mask===15)concur=true;single=single.map((v,j)=>v||mask===(1<<j));}
 assert(all!==concur&&(!concur||single.every(Boolean)));pencils++;
}
for(const [u,v] of pencil)for(let p=0;p<3;p++)for(let q=0;q<3;q++){
 let ds=mod(v*p-u*q,3);assert((ds===0)===[0,1,2].some(k=>mod(k*u-p,3)===0&&mod(k*v-q,3)===0));tags++;
}
for(let t=2;t<=70;t++)for(let a=0;a<3*t;a++){
 let choices=[0,1,2].filter(b=>central(a+b*t,3*t));
 assert(choices.length===(a%t?1:2));shifts++;
 if(a%t){const z=mod(a+t*choices[0],3*t);assert(z>t&&z<2*t)}
}
for(let t=2;t<=32;t++)for(let a=t+1;a<2*t;a++)for(let b=t+1;b<2*t;b++)for(let c=t+1;c<2*t;c++){
 assert(mod(a+b+c,3*t)!==0);weight3++;
}
for(let t=1;t<=80;t++)for(let d=1;d<=Math.min(8,t);d++){
 const vals=new Set;for(let n=0;n<3*t;n++)if(3*n%t===0)vals.add(mod(3*n/t*d,3));
 assert(vals.size===((t%3===0&&d%3!==0)?3:1));indices++;
}
console.log(JSON.stringify({roots,pencils,tags,shifts,weight3,indices}));
