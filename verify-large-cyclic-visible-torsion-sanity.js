// Exact finite sanity check implementing the independent Cold2 review's specified
// generating triples, mixed-pair residue order, and actual short relation tests.
// The manuscript's uniform analytic proof does not rely on this enumeration.
let totals={all:0,grid:0,width:0,res:0,rep:0,other:0};
function gcd(a,b){while(b){[a,b]=[b,a%b]}return Math.abs(a)}
const triples=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],h=[1,1,2,2],mixed=[[0,2],[0,3],[1,2],[1,3]];
const short=triples.map(T=>{let c=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let d=-3;d<=3;d++){let l=Math.abs(a)+Math.abs(b)+Math.abs(d);if(l>0&&l<=3&&h[T[0]]*a+h[T[1]]*b+h[T[2]]*d===0)c.push([a,b,d])}return c});
for(let n=6;n<=30;n++)for(let u=0;u<n;u++)for(let v=0;v<n;v++)for(let w=0;w<n;w++){
  if(gcd(gcd(gcd(n,u),v),w)!==1)continue;
  totals.all++;let t=[0,u,v,w],ok=false;
  for(let [i,j] of mixed){const g=gcd(n,t[j]-2*t[i]);for(let l=0;l<4;l++)if(l!==i&&l!==j&&g/gcd(g,t[l]-h[l]*t[i])>=3)ok=true;}
  if(ok){totals.grid++;continue}
  for(let ti=0;ti<triples.length;ti++){
    const T=triples[ti],i=T.find(j=>h[j]===1),m=n/T.reduce((d,j)=>gcd(d,t[j]-h[j]*t[i]),n);
    if(m*T.reduce((s,j)=>s+h[j],0)<24)continue;
    if(short[ti].every(c=>T.reduce((s,j,k)=>s+c[k]*t[j],0)%n!==0)){ok=true;break}
  }
  if(ok){totals.width++;continue}
  if(v===w&&v===u&&u!==0)totals.res++;else if(u===0&&v===w)totals.rep++;else totals.other++;
}
const expect=JSON.stringify({all:198304,grid:111080,width:86688,res:268,rep:268,other:0});
if(JSON.stringify(totals)!==expect)throw Error("Unexpected counts: "+JSON.stringify(totals));
console.log(JSON.stringify(totals));

