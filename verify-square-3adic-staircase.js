/* Exact positive certificates for 3-adic staircase square selector. */
const assert=(p,m)=>{if(!p)throw Error(m)};
function word(z,L,N){let d=Array.from({length:L},(_,i)=>(z>>i&1)?1:-1),B=[0];assert(d.reduce((a,b)=>a+b,0)*(N/L)%3===0,"period closure");for(let i=1;i<N;i++)B.push((B[i-1]+d[(i-1)%L]+3)%3);assert(B.every((x,i)=>x!==B[(i+1)%N]),"middle self");return B}
function equiv(B,d){let q=(B[d%B.length]-B[0]+3)%3;assert(q!==0&&B.every((x,i)=>((B[(i+d)%B.length]-x+3)%3)===q),"equivariance")}
function leaf(B,a,d){let N=B.length,seen=Array(N).fill(false),L=B.map((x,i)=>7&~(1<<x)&~(1<<B[(i+d)%N]));for(let i=0;i<N;i++)if(!seen[i]){let cyc=[],j=i;do{seen[j]=true;cyc.push(j);j=(j+a)%N}while(j!==i);let good=false;for(let c=0;c<3&&!good;c++)if(L[i]>>c&1){let mask=1<<c;for(let k=1;k<cyc.length;k++){let nmask=0;for(let h=0;h<3;h++)if((L[cyc[k]]>>h&1)&&(mask&~(1<<h)))nmask|=1<<h;mask=nmask;}if(mask&~(1<<c))good=true}if(!good)return false}return true}
// Index d=0..13, low outsider self a=6 or a=12; z encodes 9 signed increments.
const W={6:[1,27,3,9,1,3,75,5,5,9,3,27,1,17],12:[1,3,1,1,3,1,1,3,1,1,1,1,9,1]};
let n=0;
for(let a of [6,12])for(let d=0;d<=13;d++){let B=word(W[a][d],9,27);equiv(B,9);assert(leaf(B,a,d)&&leaf(B,a,(27-d)%27),"low leaf "+a+","+d);n++;}
// Core leaf shift unit +/-1 mod 9 and doubled cross divisible by 3.
let B=word(1,3,9);equiv(B,3);for(let d of [0,3,6]){assert(leaf(B,1,d),"core leaf "+d);n++}
// Optional direct checks of the other leaf in the finite quotients for ALL displacements.
for(let a of [6,12])for(let d=0;d<=13;d++){let B=word(W[a][d],9,27);for(let e=0;e<27;e++)assert(leaf(B,9,e),"high leaf "+a+","+d+","+e)}
for(let e=0;e<9;e++)assert(leaf(B,3,e),"low leaf "+e);
console.log("PASS "+n+" positive panels, 756+9 all-cross extension checks");
