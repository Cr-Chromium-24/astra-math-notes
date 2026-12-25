const d=635087n,k=399n,W=398n,M=200n;
for(let p=2n;p*p<=d;p++) if(d%p===0n) throw Error('not prime');
if(d%8n!==7n || d%5n!==2n)throw Error('radicand');
const margin=(d+1n)**2n-4n*d*(k-1n)**2n;
if(margin!==935483152n || !(margin>0n))throw Error('Weil');
if(!(2n*(k-1n)<2n*W+1n) || !(2n*(M-1n)>=W))throw Error('dyadic');
let e=(d-1n)/2n,b=5n,r=1n;
while(e){if(e&1n)r=r*b%d;b=b*b%d;e >>= 1n;}
if(r!==d-1n)throw Error('5 square');
console.log(String(margin),String(r));
