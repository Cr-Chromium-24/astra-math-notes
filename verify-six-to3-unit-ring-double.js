// Exact certificate for unit ring + at most 5 other radii <=3 with doubled center.
// Units: U=10^5. Probe coordinates multiplied by 200; no floating point geometry.
const probes=[[92150,50200,4950,1265,0,14],[92150,50200,4950,1265,0,75],[92150,50200,4950,1265,0,76],[92150,50200,4950,1265,0,78],[92150,50200,4950,1265,0,84],[92150,50200,4950,1265,0,86],[92150,50200,4950,1265,0,89],[92150,50200,4950,1265,0,90],[92150,50200,4950,1265,0,92],[92150,50200,4950,1265,0,96],[92150,50200,4950,1265,1,100],[92200,50010,4950,1305,0,85],[92200,50010,4950,1305,0,88],[92200,50010,4950,1305,0,90],[92200,50010,4950,1305,0,96],[92200,50100,4900,1331,0,54],[92000,50002,5250,1716,0,95],[92000,51002,5000,1702,1,30],[91250,52252,5500,1792,1,65],[90750,54002,5750,1631,0,2],[90750,54002,5750,1631,1,100],[90500,54502,6000,1745,1,100],[90250,55002,6250,1865,0,37],[90250,56002,6250,1782,0,75],[89500,57252,6750,1728,1,13],[89000,58252,7250,2003,1,61],[88750,59502,7250,1757,1,98],[88250,61002,7500,2021,0,36],[87750,61752,7750,1785,1,100],[89750,57002,6500,1605,0,73],[90250,55502,6250,1532,1,9],[91900,51000,5100,1347,0,74],[91900,51000,5100,1347,0,81],[91900,51000,5100,1347,0,83],[91900,51000,5100,1347,0,90],[91900,51000,5100,1347,1,100],[91250,52752,5500,1439,0,72],[91250,52752,5500,1439,0,82],[91250,52752,5500,1439,0,89],[91250,52752,5500,1439,0,90],[91250,52752,5500,1439,1,46],[88500,60002,7250,1711,0,62],[88500,60002,7250,1711,0,87],[88500,60002,7250,1711,1,79],[92050,50400,5050,1333,0,95],[91750,51252,5250,1394,0,73],[91750,51252,5250,1394,0,93],[91750,51252,5250,1394,1,100],[92200,50010,4900,1294,0,25],[88750,59252,7250,1711,0,46],[88250,60752,7500,1771,0,79],[92100,50400,5000,1296,0,76],[92100,50400,5000,1296,0,84],[92100,50400,5000,1296,0,86],[92100,50400,5000,1296,0,90],[92100,50400,5000,1296,0,93],[92100,50400,5000,1296,0,97],[92000,50502,5000,1410,1,28],[92000,50600,5050,1316,0,76],[92000,50600,5050,1316,0,89],[92000,50600,5050,1316,1,59],[91750,51502,5250,1446,0,74],[91750,51502,5250,1446,1,91],[88000,61252,7750,1788,1,100],[90500,55002,6000,1531,0,26],[90500,54752,6000,1569,0,59],[89000,59002,7000,1771,0,93],[90500,54252,6250,1865,1,100],[91500,52002,5250,1482,1,45],[91500,52002,5250,1482,1,100],[90500,55002,6000,1531,0,69],[92000,50600,5050,1316,0,47],[90500,54752,6000,1569,1,100],[90250,55502,6250,1532,1,100],[92150,50200,4950,1265,0,72],[91250,52752,5500,1439,1,100],[92200,50100,4900,1331,1,100],[88500,60002,7250,1711,0,61],[87750,61752,7750,1785,0,58],[92200,50010,4900,1294,0,68],[92200,50010,4950,1305,0,75],[88000,61252,7750,1788,0,60],[92050,50400,5050,1333,0,71],[92150,50200,4950,1265,0,70],[92200,50010,4900,1294,0,38],[92200,50050,4900,1281,0,70],[91750,51502,5250,1446,0,75],[91900,51000,5100,1347,0,48],[89500,57502,6750,1628,1,100],[91500,51752,5500,1571,1,100],[92150,50200,4950,1265,0,68],[88750,59252,7250,1711,1,100]];
const U=100000n,U2=U*U,T=200n,B=300,BIN=1000n;
function assert(ok,msg){if(!ok)throw Error(msg);}
function sq(x){return x*x}
function d2(a,b){return sq(a[0]-b[0])+sq(a[1]-b[1])}
function pointSegmentOutside(p,a,b){
 let ux=b[0]-a[0],uy=b[1]-a[1],vx=p[0]-a[0],vy=p[1]-a[1],den=sq(ux)+sq(uy),dot=ux*vx+uy*vy;
 assert(den>0n,"degenerate segment");
 if(dot<=0n)return d2(p,a)>U2;
 if(dot>=den)return d2(p,b)>U2;
 return sq(ux*vy-uy*vx)>U2*den;
}
function geom(X,Y,Z,R){
 assert(Y%2n===0n&&Y*2n>U&&Z>0n&&R>0n&&X-Z>R&&Y>2n*R&&3n*X-Z>U,"basic geometry");
 const P=[[R,0n],[X-Z,0n],[X+Z,Y/2n],[X-Z,Y],[R,Y],[0n,Y-R],[0n,R]];
 for(let a of P)for(let b of P)assert(d2(a,b)<U2,"diameter");
 // Different slab with |offset|>=9Y/2 has vertical separation >=7Y/2.
 assert(7n*Y>2n*U,"large horizontal-adjacent offset");
 // Consecutive slabs: independent edge tests for +-3Y/2.
 assert(2n*X>X+Z,"disjoint horizontal extents");
 for(let s of [-1n,1n]){
  let Q=P.map(([x,y])=>[x+2n*X,y+s*3n*Y/2n]);
  for(let [A,C] of [[P,Q],[Q,P]])for(let a of A)for(let j=0;j<C.length;j++)
   assert(pointSegmentOutside(a,C[j],C[(j+1)%C.length]),"same hue distance");
 }
}
function flagProbe(raw){
 let [X,Y,Z,R]=raw.slice(0,4).map(BigInt),knd=raw[4],t=BigInt(raw[5]);
 assert(0n<=t&&t<=100n,"probe parameter");
 let x,y;
 if(knd===0){x=T*R+2n*(X-Z-R)*t;y=0n;assert(x>=T*R&&x<=T*(X-Z),"horizontal seam");}
 else if(knd===1){x=0n;y=T*R+(Y-2n*R)*t;assert(y>=T*R&&y<=T*(Y-R),"vertical seam");}
 else if(knd===2){x=T*(X-Z)+4n*Z*t;y=Y*t;assert(0n<=y&&y<=T*Y/2n&&(x-T*(X-Z))*Y===4n*Z*y,"diagonal seam");}
 else throw Error("kind");
 assert(x>=0n&&x<=T*(X+Z)&&y>=0n&&y<=T*Y/2n,"probe box");
 const cutoff=BigInt(B)*BIN+R;
 // For |k|>=4, horizontal distance >=7X-Z. For |j|>=9, |k|<=3, vertical >=7Y.
 assert(7n*X-Z>cutoff&&7n*Y>cutoff,"omitted lattice points");
 let ds=[];
 for(let k=-3n;k<=3n;k++)for(let j=-8n;j<=8n;j++){
  let a=2n*k*X*T,b=(2n*j+k)*Y*T/2n,d=sq(x-a)+sq(y-b);
  assert(d>sq(T*R),"center in hole");
  assert(d<sq(T*(U-R))||d>sq(T*(U+R)),"unit circle hits hole");
  if(d<=sq(T*cutoff))ds.push(d);
 }
 let mask=0n;
 for(let i=0;i<B;i++){
  let l=BigInt(i)*BIN-R,h=BigInt(i+1)*BIN+R;if(l<0n)l=0n;
  let ll=sq(T*l),hh=sq(T*h);
  if(ds.some(d=>ll<=d&&d<=hh))mask|=1n<<BigInt(i);
 }
 return mask;
}
function pop(x){let c=0;while(x){x&=x-1n;c++}return c}
function verifyCover(pm,depth){
 let n=pm.length,masks=Array(B).fill(0n),pb=[];
 for(let j=0;j<n;j++){let p=1n<<BigInt(j),bins=[];for(let i=0;i<B;i++)if(pm[j]&(1n<<BigInt(i))){masks[i]|=p;bins.push(i)}pb.push(bins)}
 const all=(1n<<BigInt(n))-1n;
 // Global dominance: if coverage A is a subset of coverage B, replacing A by B never loses a covered probe or increases number of bins. 
 let bins=[...Array(B).keys()].filter(i=>masks[i]!==0n);
 bins=bins.filter(i=>!bins.some(j=>j!==i&&(masks[i]&~masks[j])===0n&&(masks[i]!==masks[j]||j<i)));
 let allowed=new Set(bins);pb=pb.map(a=>a.filter(i=>allowed.has(i)));
 let calls=0,memo=new Set;
 function rec(rem,left){
  calls++; if(!rem)return true;if(!left)return false;
  let key=rem+"_"+left;if(memo.has(key))return false;memo.add(key);
  let best=null;for(let j=0;j<n;j++)if(rem&(1n<<BigInt(j))){if(!best||pb[j].length<best.length)best=pb[j]}
  if(left===1){for(let b of best)if((rem&~masks[b])===0n)return true;return false;}
  // Local dominance for bins covering the chosen uncovered probe, valid by the same replacement argument on rem.
  let choices=[];for(let b of best){let m=rem&masks[b];if(!choices.some(c=>(m&~c.m)===0n)){choices=choices.filter(c=>(c.m&~m)!==0n);choices.push({b,m,n:pop(m)})}}
  choices.sort((a,b)=>b.n-a.n);
  for(let c of choices)if(rec(rem&~c.m,left-1))return true;
  return false;
 }
 let yes=rec(all,depth);return {yes,calls,unique:memo.size,undominatedBins:bins.length};
}
function run(){
 let cfg=new Set,pm=[];
 for(let p of probes){const key=p.slice(0,4).join(".");if(!cfg.has(key)){geom(...p.slice(0,4).map(BigInt));cfg.add(key)}pm.push(flagProbe(p));}
 let res=verifyCover(pm,5);
 assert(!res.yes,"cover exists");
 return {geometries:cfg.size,probes:pm.length,branches:res.calls,unique:res.unique,undominatedBins:res.undominatedBins,flagCounts:pm.map(pop)};
}


const expected={"geometries":38,"probes":92,"branches":564070,"unique":484902,"undominatedBins":228,"flagCounts":[51,41,40,45,50,53,49,50,49,58,39,49,53,50,58,52,72,79,88,58,37,41,65,67,75,88,56,59,37,61,69,42,46,50,54,37,46,55,52,52,76,43,47,71,56,45,56,41,55,56,63,41,51,55,48,53,60,75,40,50,69,44,72,38,55,54,64,41,70,40,45,44,39,41,40,41,40,44,45,44,43,44,41,42,45,42,45,45,42,42,45,45]};
const result=run();
assert(JSON.stringify(result)===JSON.stringify(expected),"replay counts");
console.log(JSON.stringify(result,null,2));
