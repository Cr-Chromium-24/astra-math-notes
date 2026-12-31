const result = new Function(`

const mod=x=>((x%3)+3)%3;
const dot=(a,b)=>mod(a.reduce((s,v,i)=>s+v*b[i],0));
const perm=(a,b,c)=>mod(a[0]*(b[1]*c[2]+b[2]*c[1])+a[1]*(b[0]*c[2]+b[2]*c[0])+a[2]*(b[0]*c[1]+b[1]*c[0]));
const col=[];
for(let v=1;v<27;v++){let a=[v%3,Math.floor(v/3)%3,Math.floor(v/9)];if(a.filter(x=>x).length>=2&&a.find(x=>x)===1)col.push(a)}
const dist=Array(11).fill(0);let max=0,maxsets=[];
for(let m=0;m<1<<col.length;m++){let a=col.filter((_,i)=>m>>i&1);let good=true;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let k=j+1;k<a.length;k++)if(perm(a[i],a[j],a[k]))good=false;
if(good){dist[a.length]++;if(a.length>max){max=a.length;maxsets=[]}if(a.length===max)maxsets.push(a)}}
const P=Array.from({length:9},(_,i)=>[i%3,(i/3)|0]),n=[[1,0],[0,1],[1,1],[1,2]];
const H=n.flatMap((a,i)=>[0,1,2].map(t=>({i,t,mask:P.reduce((m,p,j)=>m|(dot(a,p)===t?1<<j:0),0)})));
let covers={};for(let m=1;m<1<<H.length;m++){let a=H.filter((_,i)=>m>>i&1);if(a.length!==4&&a.length!==5)continue;
if(a.reduce((v,h)=>v|h.mask,0)!==511)continue;
if(a.some((_,i)=>a.reduce((v,h,j)=>v|(i===j?0:h.mask),0)===511))continue;
let pat=n.map((_,i)=>a.filter(h=>h.i===i).length).sort((a,b)=>b-a).join('');
covers[a.length+":"+pat]=(covers[a.length+":"+pat]||0)+1;
}
return {col,dist,max,maxsets,covers};
`)();
console.log(JSON.stringify(result));

