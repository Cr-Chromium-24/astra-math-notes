// Cold2 independent finite tests. The synthetic integral examples test the local algebra, not Euclidean menus.
"use strict";
const mod=(x,n)=>((x%n)+n)%n, gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b, must=(b,err)=>{if(!b)throw Error(err)};
const spaces=[[1,0],[0,1],[1,1],[1,2],null]; // four one-spaces and the full local plane
const tally={smithData:0,smithSubspaces:0,commonGroupPairs:0,mixedPencilOffsets:0,dualPairs:0,syntheticCharacters:0,syntheticWords:0,weight3Signed:0};
for(let d=1;d<=8;d++)for(let D=1;D<=8;D++){
 const n=3*lcm(d,D), denomin=[n/(3*d),n/(3*D)], gp=new Map();
 for(let x=-d;x<=d;x++)for(let y=-D;y<=D;y++){
  let t=lcm(d/gcd(d,Math.abs(x)),D/gcd(D,Math.abs(y)));
  let A=mod(t*x/d,3), B=mod(t*y/D,3);
  must(Number.isInteger(A)&&Number.isInteger(B),"order");
  for(const u of spaces){
   const aligned=!!u&&(A||B)&&!mod(A*u[1]-B*u[0],3);
   let nongrid=true,open=true,near0=true,avoid0=true,eligible=0;
   for(let p=0;p<3*d;p++)for(let q=0;q<3*D;q++){
    if(u?!mod(p*u[0]+q*u[1],3):!mod(p,3)&&!mod(q,3))continue;
    eligible++;const z=mod(x*p*denomin[0]+y*q*denomin[1],n);
    nongrid&&=!!mod(3*z,n); open&&=3*z>n&&3*z<2*n; near0&&=3*z<n||3*z>2*n; avoid0&&=z!==0;
   }
   must(!!eligible&&!open&&near0===(!mod(x,3*d)&&!mod(y,3*D))&&avoid0===!!aligned&&nongrid===!!(t%3===0&&aligned),"eligible character classifications");
   tally.smithSubspaces++;
  }
  if(t%3===0){
   const id=(i,j)=>Math.min(mod(i,d)*D+mod(j,D),mod(-i,d)*D+mod(-j,D));
   let k=id(t*x/3,t*y/3), key=Math.min(3*A+B,3*mod(-A,3)+mod(-B,3));
   must(key!==0,"injectivity");
   for(const [key2,k2] of gp){must((key2===key)===(k2===k),"actual order-three subgroup");tally.commonGroupPairs++}
   gp.set(key,k);
  }
  tally.smithData++;
 }
}
const rows=[[1,0],[0,1],[1,1],[1,2]];
for(let s=0;s<16;s++)for(let off=0;off<81;off++){
 let sz=Array(16).fill(0);
 for(let b=0;b<9;b++){let mask=0;for(let j=0;j<4;j++){
  const [x,y]=rows[j],g=s>>j&1?-1:1;
  if(!mod((b%3*x+Math.floor(b/3)*y)*g+Math.floor(off/3**j)%3,3))mask|=1<<j;
 }sz[mask]++}must(sz[15]?sz[0]===0&&[1,2,4,8].every(k=>sz[k]===2):sz[0]===2,"pencil orientations");tally.mixedPencilOffsets++;
}
for(let i=1;i<9;i++)for(let j=1;j<9;j++){
 let [x,y]=[i%3,Math.floor(i/3)],[X,Y]=[j%3,Math.floor(j/3)],m=0;
 for(let p=0;p<3;p++)for(let q=0;q<3;q++)if(mod(p*x+q*y,3)&&mod(p*X+q*Y,3))m++;
 must(m===(mod(x*Y-y*X,3)?4:6),"two simultaneously live");tally.dualPairs++;
}
// H=Z^3, M=<3e1,e2,e3>, U=<[3e1]>; a=e1,b=-e1+e2,c=e1+e3.
// W1=a+b=e2, W2=b+c=e2+e3, projected ternary coordinates 110,011. Y=0.
for(let p=0;p<9;p++)if(p%3)for(let q=0;q<3;q++)for(let r=0;r<3;r++){
 const as=[p,-p+3*q,p+3*r], bs=as.map(z=>[0,1,2].filter(b=>3<=mod(z+3*b,9)&&mod(z+3*b,9)<=6));
 must(bs.every(x=>x.length===1),"unique centralization");const b=bs.map(x=>x[0]),central=as.map((z,i)=>mod(z+3*b[i],9));
 must(!mod(q+b[0]+b[1],3)&&!mod(q+r+b[1]+b[2],3),"support identities");
 for(let h=-1;h<=1;h++)for(let k=-1;k<=1;k++){
  const lifts=[h,mod(h+k+1,3)-1,k], wt=lifts.filter(z=>z).length, carry=lifts[1]-h-k;
  const W=3*h*q+3*k*(q+r), signed=lifts.reduce((n,x,i)=>n+x*as[i],0)-W, phase=lifts.reduce((n,x,i)=>n+x*central[i],0);
  must(mod(signed-phase,9)===0&&mod(signed-carry*as[1],9)===0,"signed carry identity");
  must(wt!==1&&(wt===3?Math.abs(carry)===3&&mod(signed,9)!==0:carry===0&&mod(signed,9)===0),"low weight");
  if(wt===3)tally.weight3Signed++;tally.syntheticWords++;
 }
 tally.syntheticCharacters++;
}
console.log(JSON.stringify(tally));
