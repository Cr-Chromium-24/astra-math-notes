// Run using node. Exact BigInt only.
const assert=require('assert/strict');
const U=[[-1,0,1],[-60,11,61],[-5,-12,13],[-35,12,37],[-39,-760,761],[-4,3,5]];
const expected=['--++++','---+++','-++++-','--++++','-+++++','+-++++'];
const mod=x=>((x%6)+6)%6;
function sgn(p,q){
 if(p===0n&&q===0n)return 0;
 if(p>=0n&&q>=0n)return 1;
 if(p<=0n&&q<=0n)return -1;
 let delta=p*p-3n*q*q;
 if(delta>0n)return p>0n?1:-1;
 if(delta<0n)return q>0n?1:-1;
 return 0;
}
assert(4n*(25n*25n+9n*9n)>9n*17n*17n);
for(let h=0;h<6;h++){
 let [u,v,w]=U[h].map(BigInt);
 assert(u*u+v*v===w*w);
 let a=25n*w+17n*u,b=9n*w+17n*v,d=17n*w;
 assert((17n*a-25n*d)**2n+(17n*b-9n*d)**2n===17n**2n*d*d);
 let S=a*a+b*b;
 assert(S>0n&&4n*S<9n*d*d&&S!==d*d);
 const s=[[S-2n*a*d,0n],[S-a*d,-b*d],[S+a*d,-b*d],[S+2n*a*d,0n],[S+a*d,b*d],[S-a*d,b*d]].map(x=>sgn(...x));
 assert(s.every(x=>x!==0));assert.equal(s.map(x=>x<0?'-':'+').join(''),expected[h]);
 let ok;
 if(h<=1){assert(S<d*d);ok=s[mod(h+1)]<0&&s[mod(h+2)]>0;}
 else{
  assert(S>d*d);
  if(h<=3){let j=mod(h-3);ok=s[j]<0&&s[mod(j+1)]<0;}
  else {let j=mod(h-4);ok=s[j]<0&&s[mod(j-1)]>0&&s[mod(j+1)]>0;}
 }
 assert(ok);
 console.log('PASS hue',h, '('+a+','+b+')/'+d,expected[h]);
}
console.log('PASS exact six-hue exterior pin');

