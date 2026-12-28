// First independent exact arithmetic check for 23 direction theorem.
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m)};
const Lnum=3n*163840n+9n*1280n+729n,Lden=1310720n;
ck(Lnum===503769n,"Taylor lower numerator");
// t=alpha/pi > (7/22)L. These are normalized strict margins.
const P=7n*Lnum,Q=22n*Lden;
const eMargin=90n*P-11n*Q;
const dMargin=42n*P-5n*Q;
const oMargin=414n*P-50n*Q; // 3*(138t - 50/3)
ck(eMargin>0n,"E-w normalized");
ck(dMargin>0n,"delta normalized");
ck(oMargin>0n,"O exceeds 2E normalized");
// Independent simple width bounds, sqrt15/4 > 19/20 and sqrt3/2 >17/20.
ck(15n*25n>361n,"G(a)>19/20");
ck(3n*100n>289n,"G(b)>17/20");
ck(19n+17n===36n,"sum strict >9/5");
ck(55n<64n,"2G(m)=sqrt55/4<2");
console.log({lower:[Lnum.toString(),Lden.toString()],margins:[eMargin,dMargin,oMargin].map(x=>x.toString()),width:"strict >9/5",status:"PASS"});
