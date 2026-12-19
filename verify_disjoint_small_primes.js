"use strict";
// Exact finite offset / local core test for disjoint prime indices 7 and 13.

const nv=([a,b])=>a*a+a*b+b*b,dt=([a,b],[c,d])=>2*a*c+a*d+b*c+2*b*d,ad=(a,b)=>[a[0]+b[0],a[1]+b[1]],sb=(a,b)=>[a[0]-b[0],a[1]-b[1]],rt=([a,b])=>[-b,a+b],mult=([a,b],[c,d])=>[a*c-b*d,b*c+(a+b)*d],jj=([a,b])=>[-a-2*b,2*a+b];
const H=[];let ju=[1,0];for(let k=0;k<6;k++){H.push(ju);ju=rt(ju);}
function parms(p){let dd=[],a=p===7?[2,1]:[3,1],b=p===7?[3,-1]:[4,-1];
for(let x=1;x<=10;x++)for(let y=0;y<=10;y++){let d=[x,y],n=nv(d);if(n>=4*p)continue;
for(let s of [1,-1]){
 const cmp=(w,T)=>{let A=2*(nv(w)+p-T)+dt(w,d),B=s*dt(w,jj(d));if(A===0)return Math.sign(B);if(B===0||Math.sign(A)===Math.sign(B))return Math.sign(A);
 const r=A*A*3*n,t=B*B*(4*p-n);if(!Number.isSafeInteger(r)||!Number.isSafeInteger(t)||!Number.isSafeInteger(r-t))throw Error("integer bound");return Math.sign(A)*Math.sign(r-t);};
 if(H.concat(H).some((z,i)=>cmp(mult(z,i<6?a:b),0)===0))continue;
 dd.push({d,n,s,p,cmp,a,b});}}return dd;}
const baseF=[[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1]],[[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,-1],[1,1],[2,-1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2],[-1,0],[0,-1]]];
function model(P,R=5){const {a,b,cmp,p}=P,V=[],Ix=new Map;for(let t=0;t<2;t++)for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){
 let z=[i,j];Ix.set([t,i,j]+'',V.length);V.push({t,z,k:mult(z,t?a:b),inn:Math.abs(i)<=R-3&&Math.abs(j)<=R-3});}
const nb=V.map(z=>[]),near=V.map(z=>[]),size=V.length;
for(let h=0;h<size;h++){const x=V[h];for(let l=h+1;l<size;l++){const y=V[l];
 let r=x.t===y.t?nv(sb(x.k,y.k))-p:cmp(sb(y.k,x.k),p);
 if(r>0)continue;const dest=r<0?near:nb;dest[h].push(l);dest[l].push(h);}}
const member=(k,t)=>{let l=t?a:b;const w=mult(k,[l[0]+l[1],-l[1]]);return w.every(x=>x%p===0)};
for(let i=0;i<size;i++){let w=V[i];let cross=[w.k,w.t?ad(w.k,P.d):sb(w.k,P.d)].filter(k=>member(k,1-w.t)).length;w.inn=nb[i].length===6+cross;}
const forbid=new Map;
for(let i=0;i<size;i++){const {z,t}=V[i];for(let k=0;k<6;k++)for(let sign of [-1,1])for(let pat of baseF){
 let d=H[k],e=H[(k+sign+6)%6];let ls=pat.map(([v,w])=>Ix.get([t,z[0]+v*d[0]+w*e[0],z[1]+v*d[1]+w*e[1]]+''));
 if(ls.every(v=>v!==undefined)){ls.sort((a,b)=>a-b);forbid.set(ls+'',ls);}}}
const L=[...forbid.values()],zero=[Ix.get('0,0,0'),Ix.get('1,0,0')];
function prop(q){for(;;){let ch=false;for(let i=0;i<size;i++)if(q[i]===1){for(let v of near[i]){if(q[v]===1)return false;if(!q[v]){q[v]=-1;ch=true;}}}
for(let i=0;i<size;i++){let l=nb[i],s=0,k=0;for(let v of l){if(q[v]===1)s++;if(q[v]>=0)k++;}if(s>4)return false;if(s===4)for(let v of l)if(!q[v]){q[v]=-1;ch=true;}
if(!V[i].inn||q[i]<0)continue;if(k<4){if(q[i]===1)return false;q[i]=-1;ch=true;}if(k===4&&q[i]===1)for(let v of l)if(!q[v]){q[v]=1;ch=true;}}
for(let l of L){let n=0,v;for(let j of l)if(q[j]===1)n++;else v=j;if(n===l.length)return false;if(n===l.length-1&&!q[v]){q[v]=-1;ch=true;}}
if(!ch)return true;}}
let nodes=0;function search(q,dp){nodes++;if(!prop(q))return false;if(!dp)return true;let best=-1,score=-1000;for(let i=0;i<size;i++)if(q[i]===1&&V[i].inn){let f=0,u=[];for(let v of nb[i])if(q[v]===1)f++;else if(!q[v])u.push(v);if(f>=4||u.length<=4-f)continue;
 let w=5*(-u.length)-nv(V[i].z)*.01;if(w>score){best=u[0];score=w;}}
 if(best<0)return true;for(let v of [1,-1]){let s=q.slice();s[best]=v;if(search(s,dp-1))return true;}return false;}
const run=(dp)=>{nodes=0;let q=new Int8Array(size);for(let j of zero)q[j]=1;return search(q,dp)};
return {V,nb,near,L,Ix,run,prop,search,getNodes:()=>nodes};}

const expect={7:[12,192],13:[42,604]};for(const p of [7,13]){
 let pr=parms(p),survive=0,nodes=0;
 for(const P of pr){const M=model(P,5);if(M.run(12))survive++;nodes+=M.getNodes();}
 console.log(p,pr.length,survive,nodes);
 if(survive||pr.length!==expect[p][0]||nodes!==expect[p][1])throw Error("unexpected sieve");
}
