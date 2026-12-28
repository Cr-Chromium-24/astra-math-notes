'use strict';
// Independent positive-word construction for the index-three high-leaf lemma. No author word table.
function check(){let panels=0,seams=0,edges=0,smallGrids=0;
const nz=(a,b)=>{if(a===b)throw Error('monochrome');edges++},gcd=(a,b)=>b?gcd(b,a%b):a;
for(let L=3;L<=150;L+=3)for(let a=0;a<L;a++){const len=L/3;for(let u=0;u<L;u++){let enough=true;for(let j=0;j<len;j++)if((u+a*j)%L>=len){enough=false;break}if(enough&&a!==0&&a!==1&&a!==L-1)throw Error('grid exception');smallGrids++}}
for(let [q,t,j] of [[2,1,0],[2,1,1],[4,2,1]])for(let h=0;h<3;h++){
let W=Array.from({length:3**q},(_,v)=>Array.from({length:q},(_,t)=>Math.floor(v/3**t)%3));
function lift(u,v){let B=Array(q).fill(-1);for(let i=0;i<q;i++){if(u[i]===v[i])return;let k=(i+t)%q;if(i>k)continue;let L=[0,1,2].filter(c=>c!==u[i]&&c!==(v[(i+j)%q]+h)%3), R=[0,1,2].filter(c=>c!==u[k]&&c!==(v[(k+j)%q]+h)%3);let l=L.find(c=>R.some(d=>d!==c));if(l===undefined)return;B[i]=l;B[k]=R.find(d=>d!==l)}return B}
let words=[null];for(let b of [1,2]){let zero=W[0],end=Array(q).fill(b),found;outer:for(let u of W){let x=lift(zero,u);if(!x)continue;for(let v of W){let y=lift(u,v);if(!y)continue;let z=lift(v,end);if(z){found={A:[zero,u,v],B:[x,y,z]};break outer}}}if(!found)throw Error('no rectangle');words[b]=found;panels++}
for(let r=1;r<=10;r++)for(let b=0;b<3;b++){if(r===1&&!b)continue;let parts;for(let n=0;n<=r;n++)if((r+n)%3===b){parts=Array(r-n).fill(1).concat(Array(n).fill(2));break}if(!parts)throw Error('gain');let A=[],B=[],sum=0;for(let e of parts){for(let y of words[e].A)A.push(y.map(c=>(c+sum)%3));for(let y of words[e].B)B.push(y.map(c=>(c+sum)%3));sum=(sum+e)%3}let l=A.length;
for(let s=0;s<q;s++){seams++;function C(layer,o){return layer<l?A[layer][o%q]:(A[0][(o+s)%q]+b)%3}for(let n=0;n<l;n++)for(let f=0;f<q;f++)for(let y=0;y<3;y++){let w=(B[n][f]+y)%3;nz((C(n,f)+y)%3,(C(n+1,f)+y)%3);nz(w,(B[n][(f+t)%q]+y)%3);nz(w,(C(n,f)+y)%3);nz(w,(C(n+1,f+j)+h+y)%3);}}}
}
return {positiveRectangles:panels,seams,edges,independentGridChecks:smallGrids}}
if(typeof require==='function'&&require.main===module)console.log(JSON.stringify(check()));
