// Independent audit of local lattice tests. Plain JavaScript, no dependencies.
// H = Z^2; M = m Z x n Z. Work in H/3M by literal residues. Exact integers only.
"use strict";
function check(b,s){if(!b)throw new Error(s);}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,n)=>((a%n)+n)%n;
const dirs=[[1,0],[0,1],[1,1],[1,2]];
const dims=[1,2,3,4,6,9,12];
let lattices=0,guarded=0,quotientPairs=0,coverage=0,examples=0;
let dim2=0,weight3Pass=0,strictNongrid=0,unequalOrders=0;
for(const m of dims)for(const n of dims){
  lattices++;
  const den=3*lcm(m,n);
  const byU=dirs.concat([[0,0]]).map(([u,v],index)=>{
    const fs=[];
    for(let k=0;k<3*m;k++)for(let l=0;l<3*n;l++){
      if(index===4? k%3===0&&l%3===0 : (u*k+v*l)%3===0)continue;
      fs.push([k*(den/(3*m)),l*(den/(3*n))]);
    } return fs;
  });
  let subgroups=[];
  for(let x=0;x<3*m;x++)for(let y=0;y<3*n;y++){
    const t=lcm(m/gcd(x,m),n/gcd(y,n));
    const a=t*x/m%3,b=t*y/n%3;
    check(Number.isInteger(a)&&Number.isInteger(b),"order formula");
    for(let ui=0;ui<5;ui++){
      let all0=true,allC=true,all2C=true,no0=true,nongrid=true;
      for(const [k,l] of byU[ui]){
        const z=(k*x+l*y)%den;
        all0=all0&&z===0;
        allC=allC&&3*z>den&&3*z<2*den;
        all2C=all2C&&(3*z<den||3*z>2*den);
        no0=no0&&z!==0;
        nongrid=nongrid&&(3*z)%den!==0;
        if(!all0&&!allC&&!all2C&&!no0&&!nongrid)break;
      }
      const line=ui<4&&(a!==0||b!==0)&&
        mod(a*dirs[ui][1]-b*dirs[ui][0],3)===0;
      check(all0===(x===0&&y===0),"weight zero");
      check(!allC,"weight one");
      check(all2C===(x===0&&y===0),"weight two");
      check(no0===line,"weight three");
      check(nongrid===(line&&t%3===0),"individual active");
      guarded++; if(ui===4)dim2++; if(no0)weight3Pass++;
      if(nongrid)strictNongrid++;
    }
    if(x<m&&y<n&&t%3===0){
      check(a!==0||b!==0,"index line collapsed");
      const A=(t*x/3)%m,B=(t*y/3)%n;
      const ids=[A*n+B,((2*A)%m)*n+(2*B)%n].sort((a,b)=>a-b);
      subgroups.push({a,b,key:ids.join("/"),t});
    }
  }
  for(const P of subgroups)for(const Q of subgroups){
    const sameLine=mod(P.a*Q.b-P.b*Q.a,3)===0;
    check((P.key===Q.key)===sameLine,"common order-three subgroup");
    quotientPairs++; if(sameLine&&P.t!==Q.t)unequalOrders++;
  }
}
// Affine evaluation proof independent of fixing orientations: zero to four bad rows.
for(let s=0;s<16;s++)for(let d=0;d<81;d++){
  const digits=[d%3,Math.floor(d/3)%3,Math.floor(d/9)%3,Math.floor(d/27)%3];
  let hist=Array(16).fill(0);
  for(let x=0;x<3;x++)for(let y=0;y<3;y++){
    let mask=0;
    dirs.forEach(([u,v],i)=>{
      if(mod(digits[i]+((s>>i)&1?-1:1)*(u*x+v*y),3)===0)mask+=2**i;
    }); hist[mask]++;
  }
  check(hist[15]===0?hist[0]>=2:
    hist[0]===0&&hist[15]===1&&[1,2,4,8].every(j=>hist[j]===2),"pencil coverage");
  coverage++;
}
// A real limit on extrapolation from the shift equation only. Plus/minus a nongrid u.
for(let h=1;h<=2;h++)for(let j=0;j<3;j++){
  const u=h+3*j,v=mod(-u,9); // 3u = h/3 modulo one.
  const shift=q=>[0,1,2].filter(s=>{const z=mod(q+3*s,9);return 3<=z&&z<=6;});
  const a=shift(u),b=shift(v);
  check(a.length===1&&b.length===1&&(a[0]+b[0])%3===0,"paired shift limitation");
  examples++;
}
console.log(JSON.stringify({lattices,guarded,dim2,weight3Pass,strictNongrid,
  quotientPairs,unequalOrders,coverage,examples}));
