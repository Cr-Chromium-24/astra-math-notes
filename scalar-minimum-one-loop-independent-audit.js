const FULL = 65535;
function add(S,x) {
  let T=S;
  for(let v=0;v<16;v++) if((S>>>v)&1) T |= 1<<(v^x);
  return T;
}
const spaces=[1], ids=new Map([[1,0]]);
for(let i=0;i<spaces.length;i++) for(let x=0;x<16;x++){
  let t=add(spaces[i],x);
  if(!ids.has(t)){ids.set(t,spaces.length);spaces.push(t)}
}
const trans=spaces.map(s=>Array.from({length:16},(_,x)=>ids.get(add(s,x))));
const full=ids.get(FULL);
const js=[];
for(let m=0;m<1024;m++){
 let q=0;for(let i=0;i<10;i++)if(m>>i&1)q++;
 if(q===4)js.push(m)
}
const low=new Array(1024);
for(let m=1;m<1024;m++)low[m]=Math.log2(m&-m);
function spans(B){
 const S=new Uint8Array(1024);
 for(let m=1;m<1024;m++){
   const i=low[m];S[m]=trans[S[m&~(1<<i)]][B[i]]
 }
 return S;
}
const counts=[0,0,0,0], surv=[];
function visit(a,start){
 if(a.length<6){for(let n=start;n<=15;n++)visit([...a,n],n);return}
 const B=[1,2,4,8,...a], S=spans(B);counts[0]++;
 if(B.some((_,i)=>S[1023^(1<<i)]!==full))return;
 let feasible=false,mx=-1;
 for(let j of js){
   const t=1023^j;
   if(S[j]!==full||S[t]!==full)continue;
   feasible=true;let c=0;
   for(let i=0;i<10;i++)if((t>>i&1)&&S[t^(1<<i)]!==full)c++;
   mx=Math.max(mx,c)
 }
 if(!feasible)return;
 counts[1]++;
 if(new Set(B).size===10)return;
 counts[2]++;
 if(mx>=2)return;
 counts[3]++;surv.push(B)
}
visit([],1);
const GL=[];
function maps(images,span){
 if(images.length===4){
   let a=new Array(16).fill(0);
   for(let x=1;x<16;x++){
     const q=x&-x;
     a[x]=a[x^q]^images[Math.log2(q)]
   }
   GL.push(a);return
 }
 for(let u=1;u<16;u++)
   if(!(span>>u&1))maps([...images,u],add(span,u))
}
maps([],1);
function canonical(B){
 let best=null;
 for(let f of GL){
   const Y=B.map(x=>f[x]),s=new Set(Y);
   if(![1,2,4,8].every(x=>s.has(x)))continue;
   const k=Y.sort((a,b)=>a-b).map(x=>x.toString(16)).join('');
   if(best===null||k<best)best=k
 }
 return best
}
function tally(arr){
 const out={};
 for(let B of arr){let k=canonical(B);out[k]=(out[k]||0)+1}
 return Object.entries(out).sort();
}
console.log({spaces:spaces.length,GL:GL.length,counts,
 orbits:tally(surv)});

function span(A){return A.reduce((s,x)=>add(s,x),1)}
function rank(A){let z=span(A),q=0;for(let v=0;v<16;v++)q+=(z>>>v)&1;return Math.log2(q)}
const certs={
 "1122447788":[[[2,4,6,7,8],10,[1,3,5,9]],[[1,4,5,6,8],10,[2,3,7,9]]],
 "1122447789":[[[2,4,6,7,8],10,[1,3,5,9]],[[1,4,5,6,8],10,[2,3,7,9]]],
 "112244778b":[[[2,4,6,7,8],10,[1,3,5,9]],[[1,4,5,6,8],10,[2,3,7,9]]],
 "1123468ace":[[[3,6,8,9,10],2,[1,4,5,7]],[[3,5,7,8,10],2,[1,4,6,9]]],
 "1112468ace":[[[2,3,6,8,9],4,[1,5,7,10]],[[1,3,6,8,9],4,[2,5,7,10]],[[2,3,5,8,10],4,[1,6,7,9]],[[1,3,5,8,10],4,[2,6,7,9]]],
 "1122478bcf":[[[2,3,4,9,10],5,[1,6,7,8]],[[1,3,4,9,10],5,[2,6,7,8]],[[2,3,4,7,8],5,[1,6,9,10]],[[1,3,4,7,8],5,[2,6,9,10]]]
};
for(const [key,rows] of Object.entries(certs)){
 const B=[0,...key.split('').map(c=>parseInt(c,16))];
 for(const [Q,p,J] of rows){
  const rr=[rank(Q.map(i=>B[i])),
   rank([...Q,p].map(i=>B[i])),rank(J.map(i=>B[i])),
   new Set([...Q,p,...J]).size];
  if(rr.join()!=="3,4,4,10")throw Error(key+": "+rr);
 }
}
console.log("all 16 original certificates passed");

