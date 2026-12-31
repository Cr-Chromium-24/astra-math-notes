// Exact continuous-offset classes for four positive integer speeds, U = [1/6,5/6].
function gcd(a,b) { while (b) [a,b]=[b,a%b]; return a; }
function lcm(a,b) { return a/gcd(a,b)*b; }
function mod(a,b) { return (a%b+b)%b; }

function fourthCanCover(K,M,u) {
  const ks=K.slice(0,3), m=K[3], pts=new Set([0,M]);
  for(let i=0;i<3;i++) {
    const k=ks[i], P=M/k;
    for(let j=0;j<k;j++) {
      const a=mod(u[i]+j*P,M);
      pts.add(a); pts.add(mod(a+P/3,M));
    }
  }
  const xs=Array.from(pts).sort((a,b)=>a-b), img=[];
  function tripleSafeDoubled(z) {
    return ks.every((k,i)=>{
      const P=2*M/k, r=mod(z-2*u[i],P);
      return !(r>0 && 3*r<P);
    });
  }
  // Return false if the image already contains the whole circle.
  function addImage(a,b) {
    const d=m*(b-a);
    if(d>=M) return false;
    const v=mod(m*a,M), w=v+d;
    if(w<=M) img.push([v,w]);
    else img.push([v,M],[0,w-M]);
    return true;
  }
  for(let j=0;j+1<xs.length;j++) {
    const a=xs[j], b=xs[j+1];
    if(tripleSafeDoubled(a+b) && !addImage(a,b)) return false;
    if(tripleSafeDoubled(2*a)) addImage(a,a);
  }
  if(img.length===0) throw Error("three open bad sets cannot cover");
  img.sort((a,b)=>a[0]-b[0]);
  const first=img[0][0]; let end=img[0][1], maxGap=0;
  for(let j=1;j<img.length;j++) {
    maxGap=Math.max(maxGap,img[j][0]-end);
    end=Math.max(end,img[j][1]);
  }
  maxGap=Math.max(maxGap,first+M-end);
  return 3*maxGap>2*M;
}
function classify(K) {
  const L=6*K.reduce(lcm), M=3*L;
  let cells=0;
  for(let i=0;i<L/K[1];i++) for(let j=0;j<L/K[2];j++)
    for(let s=1;s<=2;s++) {
      const u=[0,3*i+s,3*j+(3-s)]; cells++;
      if(fourthCanCover(K,M,u)) return {cover:true,cells};
    }
  return {cover:false,cells};
}
const small=[];
for(let l=3;l<=5;l++) for(let m=l+1;(l-2)*m<4*l;m++)
  small.push([1,1,l,m]);
small.push([1,1,4,4],[1,2,2,3]);
const counts=[3456,5400,864,10584,13824,1944,21600,26136,
              7200,2592,14112,12960,288,648];
let total=0;
for(let j=0;j<small.length;j++) {
  const r=classify(small[j]);
  if(r.cover || r.cells!==counts[j]) throw Error(JSON.stringify([small[j],r]));
  console.log(small[j].join(",")+" : "+r.cells+" safe");
  total+=r.cells;
}
if(small.length!==14 || total!==121608) throw Error("bad total");
for(const K of [[1,1,2,2],[1,1,1,5]])
  if(!classify(K).cover) throw Error("missed strict cover");
if(classify([1,1,2,3]).cover) throw Error("false cover");
console.log("14 tables, "+total+" cells, 0 failures; controls passed");

