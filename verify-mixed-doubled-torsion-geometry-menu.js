'use strict';
// All finite guards are rational integer comparisons, with classical 3.14159 < pi < 22/7.
function verify(){
 const ok=(v,s)=>{if(!v)throw Error(s)},g=(a,b)=>b?g(b,a%b):a;
 const P=487n*314159n,D=6250n*100000n,S=2n*P,Q=D;
 // cos(t) <= 1-t^2/2+t^4/24 for 0<t<1, and sin(t) >= t-t^3/6+t^5/120-t^7/5040.
 const cN=24n*D**4n-12n*P**2n*D**2n+P**4n,cD=24n*D**4n;
 const sN=5040n*S*Q**6n-840n*S**3n*Q**4n+42n*S**5n*Q**2n-S**7n,sD=5040n*Q**7n;
 ok((2n*cN-cD)*sD<2n*sN*cD,'positive triangle inequality at left endpoint');
 ok(10n*sN>4n*sD,'fast radius < 5/4'); // sin(2t)>2/5
 ok(22n*19n<7n*12n*5n,'pi/12 < 5/19'); // R_U > 19/10 on the short interval
 // At t <= pi/10, sin(t)<5/16 by sin(t) <= t-t^3/6+t^5/120 and t <= 11/35.
 const A=11n,B=35n;ok(16n*(120n*A*B**4n-20n*A**3n*B**2n+A**5n)<5n*120n*B**5n,'slow core radius >8/5');
 const W=[2,3,5,7,11,13],prod=W.reduce((x,p)=>x*p,1),phi=W.reduce((x,p)=>x*(p-1),1);
 ok(prod===30030&&phi===5760,'six primorial');const dn=6250-12*487,dd=12*6250; // length 1/12 - 487/6250
 ok(dn*80000*phi>dd*64*prod,'at most six distinct primes, n>80000');
 ok(dn*720>dd,'at least seven distinct primes');
 const groups=[[],[]];for(let n=2;n<=80000;n++){let l=Math.floor((487*n+6249)/6250);
 for(let j=0;j<2;j++){let h=j===0?Math.floor(n/12):Math.floor(n/10),success=false;
 for(let k=l;k<=h;k++)if(g(k,n)===1){success=true;break}if(!success)groups[j].push(n)}}
 const pp=n=>{if(n<2)return false;let p=2;while(p*p<=n&&n%p)p++;if(p*p>n)return true;while(n%p===0)n/=p;return n===1};
 const summary=groups.map(a=>{let b=a.filter(x=>x%3),c=b.filter(x=>!pp(x)&&!(x%2===0&&pp(x/2)));return {all:[a.length,a[a.length-1]],primeTo3:[b.length,b[b.length-1]],ifPrimePowerAndTwicePrimePowerAlreadyExcluded:c}});
 ok(summary[0].all[0]===195&&summary[0].all[1]===708&&summary[0].primeTo3[0]===108&&summary[0].primeTo3[1]===682,'unconditional table');
 ok(summary[1].all[0]===48&&summary[1].all[1]===228&&summary[1].primeTo3[0]===23&&summary[1].primeTo3[1]===170,'slow core table');
 return {summary,allOrders:groups[0],slowCoreOrders:groups[1]};
}
if(typeof require==='function'&&require.main===module)console.log(JSON.stringify(verify()));
