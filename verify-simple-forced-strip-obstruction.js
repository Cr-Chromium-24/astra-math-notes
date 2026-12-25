const assert=require('assert/strict');
function sign(p,q){if(p===0n&&q===0n)return 0;if(p>=0n&&q>=0n)return 1;if(p<=0n&&q<=0n)return -1;let s=p*p-3n*q*q;return s>0n?(p>0n?1:-1):s<0n?(q>0n?1:-1):0}
for(let [a,b,d] of [[24n,-3n,20n],[1499n,810n,1000n]]){
 const S=a*a+b*b, P=S-a*d,Q=b*d,T=S-3n*d*d+a*d;
 assert(S>d*d&&10000n*S<29241n*d*d);
 assert(S-2n*a*d<0n&&sign(P,-Q)>0&&sign(P,Q)>0&&sign(T,-Q)<0);
 console.log('PASS strict forced point',String(a),String(b),String(d));
}
assert(29241n<30000n);
assert(299n*299n+960n*960n>1000000n);
console.log('PASS strict distance and radius inequalities');

for(let [a,b,d] of [[1213n,-164n,1000n],[1498n,796n,1000n]]){const S=a*a+b*b,P=S-a*d,Q=b*d,T=S-3n*d*d+a*d;assert(S>d*d&&1000000n*S<1697n**2n*d*d);assert(S-2n*a*d<0n&&sign(P,-Q)>0&&sign(P,Q)>0&&sign(T,-Q)<0);console.log('PASS sharpened strict forced point',String(a),String(b),String(d));}
assert(285n**2n+960n**2n>1000n**2n);console.log('PASS radius 1.697 fixture');
