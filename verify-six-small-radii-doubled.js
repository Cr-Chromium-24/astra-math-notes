// Exact certificate for 6 arbitrary concentric radii <=2.28 with doubled center.
// Units: U=10^5. Probe coordinates multiplied by 200; no floating point geometry.
const probes=[[92150,50200,4950,1265,0,1],[92200,50010,4950,1305,1,95],[92200,50100,4900,1331,0,88],[92150,50100,5000,1350,2,81],[92000,50002,5250,1716,1,75],[91750,50502,5250,1932,0,68],[92000,51002,5000,1702,2,61],[91500,51752,5500,1571,1,55],[91250,52252,5500,1792,0,48],[91250,52752,5250,1728,2,41],[91250,53252,5500,1809,1,35],[90750,54002,5750,1631,0,28],[90500,54502,6000,1745,2,21],[90250,55002,6250,1865,1,15],[90000,55502,6500,1988,0,8],[90250,56002,6250,1782,2,1],[89750,56752,6500,1631,0,95],[89500,57252,6750,1728,2,88],[89250,57752,7000,1827,1,82],[89000,58252,7250,2003,0,75],[88750,58752,7250,2069,2,68],[88750,59502,7250,1757,1,62],[88500,60002,7500,2007,0,55],[88250,60502,7250,1871,2,48],[88250,61002,7500,2021,1,42],[87750,61752,7750,1785,0,35],[92150,50200,4950,1265,0,76],[89750,57002,6500,1605,0,78],[90750,54002,5750,1631,1,100],[92150,50200,4950,1265,0,75],[89500,57502,6750,1628,0,66],[90250,55502,6250,1532,0,69],[91900,51000,5100,1347,0,75],[91250,52752,5500,1439,0,72],[89000,58752,7000,1633,0,75],[89000,58752,7000,1633,0,76],[89500,57502,6750,1628,0,77],[88500,60002,7250,1711,0,86],[92050,50400,5050,1333,0,51],[91750,51252,5250,1394,1,100],[92200,50010,4900,1294,0,77],[89750,56752,6500,1631,0,76],[89750,57002,6500,1605,0,79],[89250,58252,6750,1744,0,76],[88750,59252,7250,1711,0,88],[88750,59502,7250,1757,0,63],[89000,58752,7000,1633,0,88],[87750,61752,7750,1785,0,100],[88250,60502,7500,1757,0,73],[88250,60752,7500,1771,0,85],[88750,59252,7250,1711,0,63],[89750,56752,6500,1631,0,65],[92200,50010,4900,1294,0,92],[92100,50400,5000,1296,0,84],[92150,50200,4950,1265,0,82],[88500,60002,7250,1711,0,74],[92000,50502,5000,1410,0,76],[92200,50050,4900,1281,0,100],[92200,50010,4900,1294,0,85],[92000,50600,5050,1316,0,47],[90000,56252,6250,1614,0,78],[92150,50200,4950,1265,0,92],[92200,50010,4900,1294,0,83],[91750,51502,5250,1446,0,74],[92100,50400,5000,1296,0,90],[89000,58752,7000,1633,0,64],[88000,61252,7750,1788,0,73],[90000,56002,6250,1712,0,66],[92150,50200,4950,1265,2,50],[92000,50502,5000,1410,2,50],[88750,59502,7250,1757,0,100],[89750,56752,6500,1631,0,67],[88250,60752,7500,1771,0,99],[90500,55002,6000,1531,0,70],[92150,50200,4950,1265,0,99],[89250,58002,6750,1732,0,65],[90250,55502,6250,1532,0,68],[89750,56752,6500,1631,0,74],[90500,54752,6000,1569,0,90],[89750,57002,6500,1605,0,66],[89500,57752,6750,1753,0,88],[89000,59002,7000,1771,0,63],[88000,61252,7750,1788,1,100],[88750,59502,7250,1757,0,72],[92000,50600,5050,1316,0,83],[92150,50200,4950,1265,1,100],[89750,56752,6500,1631,0,78],[92200,50050,4900,1281,0,75],[92150,50200,4950,1265,0,72],[92200,50010,4900,1294,0,100],[90500,54252,6250,1865,1,100],[90500,55002,6000,1531,0,80],[88500,60002,7250,1711,0,89],[91500,52002,5250,1482,1,100]];
const U=100000n,U2=U*U,T=200n,B=228,BIN=1000n;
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
 let res=verifyCover(pm,6);
 assert(!res.yes,"cover exists");
 return {geometries:cfg.size,probes:pm.length,branches:res.calls,unique:res.unique,undominatedBins:res.undominatedBins,flagCounts:pm.map(pop)};
}

const expected={"geometries":55,"probes":94,"branches":987319,"unique":845966,"undominatedBins":156,"flagCounts":[37,42,34,55,55,42,64,57,36,59,60,39,61,63,42,34,36,62,58,31,67,53,40,39,64,41,23,24,25,24,25,25,26,26,24,24,25,25,26,26,26,25,26,26,26,26,26,26,26,26,25,26,27,27,27,26,26,27,28,27,27,27,27,27,27,25,26,26,27,27,27,25,27,27,28,27,26,27,28,26,27,27,27,26,28,28,27,26,28,28,27,28,27,24]};
const result=run();
assert(JSON.stringify(result)===JSON.stringify(expected),"replay counts");
console.log(JSON.stringify(result,null,2));
