// Independent Cold1 exhaustive vertex enumeration of quarterMixed,
// using box vertices and single fractional coordinates on active mass boundaries,
// not the author's greedy knapsack. All objectives scaled by 48.
const absSum=a=>a.reduce((s,x)=>s+Math.abs(x),0), sum=a=>a.reduce((s,x)=>s+x,0);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const partition=(n,top=n,p=[])=>n===0?[p]:Array.from({length:Math.min(n,top)},(_,i)=>i+1).flatMap(k=>partition(n-k,k,[...p,k]));
const outside=[[],[1],[2],[1,1]];
function enumerate(limits,callback,a=[]){if(a.length===limits.length)return callback(a);const l=limits[a.length];for(let z=-l;z<=l;z++)enumerate(limits,callback,[...a,z]);}
function vertexRange(a,d,L,U){
 const n=d.length,values=[];
 for(let mask=0;mask<2**n;mask++){
   let m=0,v=0;for(let i=0;i<n;i++)if(mask>>i&1){m+=4*d[i];v+=48*a[i]}
   if(L<=m&&m<=U)values.push(v);
 }
 for(let j=0;j<n;j++)for(let mask=0;mask<2**n;mask++)if(!(mask>>j&1)){
   let m=0,v=0;for(let i=0;i<n;i++)if(mask>>i&1){m+=4*d[i];v+=48*a[i]}
   for(let p of [L,U]){
     let x=p-m;if(x>=0&&x<=4*d[j]){let val=v+12*x*a[j]/d[j];if(!Number.isInteger(val))throw Error("not integral");values.push(val)}
   }
 }
 if(!values.length)throw Error("no vertex");
 return [Math.min(...values),Math.max(...values)]
}
let stats=[0,0,0],survs=[];
for(let [N,L,U] of [[2,0,1],[3,3,9],[4,0,5]])for(let d of partition(N).filter(p=>p[0]!==4))for(let o of outside){
 let lim=d.map(k=>N===3?5:Math.ceil(Math.max(3,12*k/U))-1);
 enumerate(lim,a=>{
 stats[0]++;
 let all=a.concat(o),norm=absSum(all);
 if(norm<5||all.reduce((g,x)=>gcd(g,x),0)!==1||2*Math.max(...all.map(Math.abs))>=norm||(N===3&&norm!==5))return;
 stats[1]++;
 let [lo,hi]=vertexRange(a,d,L,U),B=sum(o),M=sum(all),low=48*M+lo,high=48*M+hi+48*B;
 if(144*Math.ceil(low/144)<=high)return;
 if(o.length===0&&a.every((v,i)=>v*d[0]===a[0]*d[i]))return;
 stats[2]++;survs.push({a:all,d:d.concat(o.map(()=>0))});
 });
}
if(stats.join(",")!=="12180,2864,6")throw Error("count mismatch");
if(!survs.every(r=>r.d.join(",")==="1,1,0"&&r.a[2]===1&&Math.abs(r.a[0])===Math.abs(r.a[1])&&[2,3].includes(Math.abs(r.a[0]))))throw Error("residual mismatch");
const result={independent_vertex_quarter:stats,survs,status:"PASS"};
if(typeof console!=="undefined")console.log(JSON.stringify(result));if(typeof text==="function")text(result);
