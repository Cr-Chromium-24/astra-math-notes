"use strict";
function ck(x,m){if(!x)throw Error(m)}
function listCycle(A,B,s,step){
 let p=A.length,L=A.map((a,i)=>7^((1<<a)|(1<<B[(i+s)%p])));
 for(let q=0;q<3;q++)if(L[0]>>q&1){
  let P=1<<q;
  for(let i=step%p;i!==0;i=(i+step)%p){
   let N=0;for(let j=0;j<3;j++)if((L[i]>>j&1)&&(P&~(1<<j)))N|=1<<j;
   P=N;if(!P)break;
  }
  if(P&~(1<<q))return true;
 }
 return false;
}
const panels=[{"p":43,"c":11,"d":11,"L":7,"t":20},{"p":73,"c":24,"d":24,"L":6,"t":25},{"p":19,"c":7,"d":7,"L":3,"t":9},{"p":19,"c":2,"d":7,"L":9,"A":[0,1,0,1,0,1,2,0,1,0,1,0,1,2,0,1,0,1,2]}];
function norm(d,p){d%=p;if(d<0)d+=p;return Math.min(d,p-d)}
function order(x,p){let a=x%p,k=1;while(a!==1){a=a*x%p;k++;ck(k<p,"order")}return k}
let out=[];
for(let {p,c,d,L,t,A} of panels){
 ck(order(c*c%p,p)===L,"actual residue order");
 if(A===undefined)A=Array.from({length:p},(_,k)=>Math.floor(3*(t*k%p)/p));
 ck(A.length===p&&A.every((a,i)=>a>=0&&a<3&&a!==A[(i+1)%p]),"middle cycle");
 ck(listCycle(A,A,d,1)&&listCycle(A,A,p-d,1),"same leaf");
 let S=[];for(let h=0;h<p;h++)if(listCycle(A,A,h,c))S.push(h);
 ck(S.includes(0),"pad by zero");
 let R=new Set([0]),sizes=[];
 for(let j=0;j<L;j++){let N=new Set;for(let r of R)for(let h of S)N.add((r+h)%p);R=N;sizes.push(R.size)}
 ck(R.size===p,"all twist residues covered");
 // Independently compute conservative mixed bad fine step set and show every
 // triangle requires at least one edge with the newly covered d.
 let K=[];
 for(let k=Math.floor(p/3)+1;2*k<p;k++){
  let a=norm(k*c,p);if(3*a>p||6*L*a>(L+3)*p)K.push(k)
 }
 let bad=[],D=new Map;
 for(let q=0;2*q<p;q++)if(!K.some(k=>3*norm(k*q,p)<p)){
  bad.push(q);for(let z=1;z<p;z++)if((z*z+4-q*q)%p===0)D.set(z,q)
 }
 let n=0;
 for(let x of D.keys())for(let y of D.keys()){
  let z=(2*p-x-y)%p;if(!D.has(z))continue;n++;
  ck([D.get(x),D.get(y),D.get(z)].includes(d),"all triangles use template");
 }
 ck(n===6,"triangle count");
 out.push({p,c,d,L,shifts:S,sizes,bad,triangleCount:n});
}
ck(JSON.stringify(out.map(x=>[x.p,x.c,x.d]))==="[[43,11,11],[73,24,24],[19,7,7],[19,2,7]]","panel identities");
console.log(JSON.stringify({PASS:true,panels:out}));
