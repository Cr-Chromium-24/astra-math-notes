
// Independent exact vertex-slice and explicit-short-witness checker.
// No numerical tolerance, graph solver or reuse of the author's width formula.
function ok(x,m){if(!x)throw Error(m)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a}
function partitions(n,max=n){if(!n)return[[]];let out=[];for(let k=Math.min(n,max);k>=1;k--)for(let tail of partitions(n-k,k))out.push([k,...tail]);return out}
function properPartitions(n){return partitions(n).filter(a=>a.length>=2&&a.reduce(gcd,0)===1)}
function primitive(a,b){let g=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)g=gcd(g,a[i]*b[j]-a[j]*b[i]);return g===1}
function vertices(a,target,scale,upper=1){let V=[];for(let j=0;j<a.length;j++){let others=a.map((_,i)=>i).filter(i=>i!==j);for(let mask=0;mask<1<<others.length;mask++){let rem=target,t=Array(a.length).fill(0);for(let z=0;z<others.length;z++)if(mask>>z&1){let i=others[z];t[i]=scale*upper;rem-=a[i]*upper}if(rem<0||rem>a[j]*upper)continue;let v=scale*rem/a[j];ok(Number.isInteger(v),'exact vertex denominator');t[j]=v;V.push(t)}}return V}
function intervals(a,b,out,target,scale,upper=1){let vs=vertices(a,target,scale,upper),vals=vs.map(t=>t.reduce((s,v,i)=>s+v*b[i],0));ok(vals.length>0,'nonempty slice');let M=b.concat(out).reduce((s,v)=>s+v,0);return [scale*M+Math.min(...vals),scale*M+Math.max(...vals)+scale*upper*out.reduce((s,v)=>s+v,0)]}
function witness(a,b,t){for(let size=1;size<=30;size++)for(let x=-size;x<=size;x++)for(let y=-size;y<=size;y++){if(Math.max(Math.abs(x),Math.abs(y))!==size)continue;let c=a.map((v,i)=>x*v+y*b[i]),len=c.reduce((s,v)=>s+Math.abs(v),0);if(len>0&&len<t)return{x,y,c,len}}return null}
function vectors(bounds,cb,i=0,b=[]){if(i===bounds.length){cb(b);return}let[lo,hi]=bounds[i];for(let x=lo;x<=hi;x++)vectors(bounds,cb,i+1,b.concat(x))}
const records=[],allWitness=[];
for(let t of [4,5])for(let a0 of properPartitions(t)){
 let raw=0,prim=0,short=0,maxWitness=0;
 let bounds=a0.map((x,i)=>t===4?(i===0?[0,x-1]:[-6,6]):[0,4*x-1]);
 for(let out of [[],[1],[2],[1,1]])vectors(bounds,b0=>{
   if(t===4&&a0.every(x=>x===1)&&b0.some((v,i)=>i&&v<b0[i-1]))return;
   if(t===5&&Math.min(...b0.map((v,i)=>12*v/a0[i]))>=12)return;
   let [lo,hi]=intervals(a0,b0,out,6-t,12),next=36*Math.ceil(lo/36);
   if(next<=hi)return;
   raw++;let a=a0.concat(out.map(()=>0)),b=b0.concat(out);
   if(!primitive(a,b))return;prim++;
   let w=witness(a,b,t);ok(w!==null,'primitive residual');short++;maxWitness=Math.max(maxWitness,Math.abs(w.x),Math.abs(w.y));allWitness.push({t,a,b,interval:[lo,hi],w});
 });
 records.push({t,a:a0,raw,prim,short,maxWitness});
}
let expected=[[4,[3,1],17,11,11],[4,[2,1,1],13,13,13],[4,[1,1,1,1],3,3,3],
 [5,[4,1],11,5,5],[5,[3,2],19,7,7],[5,[3,1,1],11,7,7],[5,[2,2,1],19,17,17],[5,[2,1,1,1],15,15,15],[5,[1,1,1,1,1],11,11,11]];
ok(JSON.stringify(records.map(z=>[z.t,z.a,z.raw,z.prim,z.short]))===JSON.stringify(expected),'independent arithmetic census');
ok(allWitness.length===89,'all witnesses count');
console.log(JSON.stringify({records,primitiveWitnesses:allWitness.length,maxCoefficient:Math.max(...allWitness.map(z=>Math.max(Math.abs(z.w.x),Math.abs(z.w.y))))}));
