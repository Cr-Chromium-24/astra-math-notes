/* Positive-only cyclic certificates for the final four-level square reduction. */
const assert=(b,m)=>{if(!b)throw Error(m)};
function word(H,z){let N=3*H,d=Array.from({length:H},(_,i)=>(z>>i&1)?1:-1),B=[0],q=(d.reduce((a,b)=>a+b,0)%3+3)%3;assert(q!==0,"twist");for(let i=1;i<N;i++)B.push((B[i-1]+d[(i-1)%H]+3)%3);assert(B.every((x,i)=>x!==B[(i+1)%N]&&(B[(i+H)%N]-x+3)%3===q),"middle/equivariance");return B}
function leaf(B,a,d){let N=B.length,seen=new Uint8Array(N),L=B.map((x,i)=>7&~(1<<x)&~(1<<B[(i+d)%N]));for(let i=0;i<N;i++)if(!seen[i]){let cyc=[],j=i;do{seen[j]=1;cyc.push(j);j=(j+a)%N}while(j!==i);let good=false;for(let c=0;c<3&&!good;c++)if(L[i]>>c&1){let mask=1<<c;for(let k=1;k<cyc.length;k++){let nmask=0;for(let h=0;h<3;h++)if((L[cyc[k]]>>h&1)&&(mask&~(1<<h)))nmask|=1<<h;mask=nmask;if(!mask)break}if(mask&~(1<<c))good=true}if(!good)return false}return true}
function verifyFinal(W,L){let n=0,holes=[],cache=new Map();for(let a=1;a<=40;a++)if(a%3){assert(W[a].length===41,"width");for(let d=0;d<=40;d++){let z=W[a][d];if(z===null){holes.push([a,d]);continue}if(!cache.has(z))cache.set(z,word(27,z));let B=cache.get(z);assert(leaf(B,a,d)&&leaf(B,a,(81-d)%81),"positive81 "+a+","+d);n++}}
const expect=[[1,1],[2,3],[2,27],[26,3],[26,25],[26,27],[26,28],[28,3],[28,26],[28,27],[28,29],[40,27],[40,39]];
assert(n===1094&&JSON.stringify(holes)===JSON.stringify(expect),"missing panels");
let p=0;for(let d=0;d<=13;d++)if(L[d]!==null){let B=word(9,L[d]);assert(leaf(B,3,d)&&leaf(B,3,(27-d)%27),"low3 "+d);p++}assert(p===12&&L[1]===null&&L[5]===null,"low3 holes");
let Q=[];for(let u=28;u<=53;u++)if(u%3)Q.push(u);let disjoint=[];for(let a=1;a<=40;a++)if(a%3&&Q.every(u=>{let v=a*u%81;return !(v>27&&v<54)}))disjoint.push(a);assert(JSON.stringify(disjoint)===JSON.stringify([2,26,28,40]),"fractional AD character");
return {positive81:n,missing81:holes.length,positive27:p,disjoint}}
if(typeof require!=="undefined"&&typeof process!=="undefined"){const fs=require('fs');console.log("PASS "+JSON.stringify(verifyFinal(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),JSON.parse(fs.readFileSync(process.argv[3],'utf8')))))}
