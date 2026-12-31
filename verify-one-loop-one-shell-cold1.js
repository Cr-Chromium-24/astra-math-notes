// Independent finite sanity tests for the one-loop, one-shell audit.
// Run with node. Every congruence/central-third test uses exact small integers.
"use strict";
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function mod(x,m){return (x%m+m)%m}
function cen(x,m){let a=mod(x,m);return 3*a>=m && 3*a<=2*m}
function ok(x){if(!x)throw Error("audit check failed")}
let nondiv=0,div=0,twocover=0,uncovered=0,mat=0,pencil=0,recip=0;
for(let u=2;u<=11;u++)for(let v=1;v<=8;v++)for(let w=1;w<=8;w++){
 if(u%3===0||v%3===0||w%3===0||gcd(u,gcd(v,w))!==1)continue;
 for(let k=1;k<=12;k++)for(let k2=1;k2<=8;k2++){
  if(k%u){
   let M=3*u,yes=false;
   for(let x=u;x<=2*u;x++)if(cen(3*k*x,M)){
    for(let y of [u,2*u])for(let z of [u,2*u])if(mod(u*x+v*y+w*z,M)===0){
     ok(cen(x,M)&&cen(y,M)&&cen(z,M)&&mod(3*k2*y,M)===0&&mod(3*z,M)===0);yes=true;
    }
   }
   ok(yes);nondiv++;
  }else{
   let s=k/u,b=s*v,L=9*k2*b/gcd(k2,b),M=u*L,yes=false;
   for(let y=L/3;y<=2*L/3;y++){
    if(!cen(3*k2*y,L)||!cen(3*b*y,L))continue;
    for(let z of [L/3,2*L/3])for(let n=0;n<u;n++){
     let x=mod(-v*y-w*z,L)+n*L;
     if(!cen(x,M))continue;
     ok(mod(u*x+v*u*y+w*u*z,M)===0 && cen(3*k*x,M) && cen(3*k2*y,L) && mod(3*z,L)===0);
     yes=true;
    }
    if(yes)break;
   }
   ok(yes);div++;
  }
 }
}
for(let i=1;i<=8;i++)for(let j=1;j<=8;j++)for(let a=0;a<12;a++)for(let b=0;b<12;b++){
 let M=36*i*j/gcd(i,j),A=a*M/12,B=b*M/12,yes=false,both=false;
 for(let t=0;t<M;t++){
  const x=A+i*t,y=B+j*t,c=cen(x,M),d=cen(y,M);
  if(c&&d){yes=both=true;break}
  if((c&&mod(y,M)===0)||(d&&mod(x,M)===0))yes=true;
 }
 ok(yes&&(i===j||both));if(both)twocover++;else uncovered++;
}
const coeffs=[[1,0],[0,1],[2,2]];
for(let w=1;w<3**5;w++){
 let t=w,d=[];for(let h=0;h<5;h++){d.push(t%3);t=Math.floor(t/3)}
 let nz=d.slice(2).filter(x=>x!==0).length;if(!nz)continue;
 for(let mask=1;mask<8;mask++){
  let allow=true;
  for(let j=0;j<3;j++)if(mask&(1<<j)){
   let [p,q]=[0,1,2].filter(x=>x!==j),found=false;
   for(let a=0;a<3;a++)for(let b=0;b<3;b++){
    if((a*coeffs[p][0]+b*coeffs[q][0])%3===d[0]&&(a*coeffs[p][1]+b*coeffs[q][1])%3===d[1]){
     ok(!found);found=true;
     if((a!==0)+(b!==0)+nz!==2)allow=false;
    }
   }ok(found)
  }
  if(!allow)continue;
  if(nz===2){ok(d[0]===0&&d[1]===0)}
  else{ok(nz===1);let same=-1;for(let j=0;j<3;j++)for(let sign of [1,2]){
   if((sign*coeffs[j][0])%3===d[0]&&(sign*coeffs[j][1])%3===d[1])same=j;
  }ok(same>=0&&!(mask&(1<<same)))}
  mat++;
 }
}
const tags=[[1,0],[0,1],[1,1],[1,2]];
for(let omitted=0;omitted<4;omitted++)for(let offsets=0;offsets<27;offsets++)
for(let allowed=1;allowed<8;allowed++)for(let forced=0;forced<3;forced++){
 let used=[0,1,2,3].filter(x=>x!==omitted),yes=false;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  const e=j=>(a*tags[j][0]+b*tags[j][1])%3;
  if(e(omitted)!==forced)continue;
  let bad=0;for(let z=0;z<3;z++)if((e(used[z])+Math.floor(offsets/(3**z)))%3===0)bad|=1<<z;
  if(bad===0||(!(bad&(bad-1))&&(allowed&bad)))yes=true;
 }
 ok(yes);pencil++;
}
for(let x=1;x<=160;x++)for(let y=x;y<=160;y++){
 for(let a of [1,-1])for(let b of [1,-1])for(let c of [1,-1]){
  ok(a*y*(x+y)+b*x*(x+y)+c*x*y!==0);recip++;
 }
}
console.log(JSON.stringify({nondiv,div,twocover,uncovered,mat,pencil,recip}));
