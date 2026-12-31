// Node.js, no packages. All numbers used in the core are small exact integers.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function orbitReps(n,h) {
  const seen=new Set();
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
    if(gcd(n,gcd(a,gcd(b,c)))!==1) continue;
    let best=null;
    for(let v=0;v<n;v++)for(let u=1;u<=n;u++)if(gcd(u,n)===1){
      const y=[0,a,b,c].map((x,i)=>(u*x+h[i]*v)%n);
      const ord=z=>z.sort((x,y)=>x-y);
      const w=h[2]===1?ord(y):ord(y.slice(0,2)).concat(ord(y.slice(2)));
      const s=w.join(""); if(best===null||s<best)best=s;
    }
    seen.add(best);
  }
  return [...seen].sort();
}
const frac=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
function firstFailure(n,h,key){
  const a=[...key].map(Number),B=h[2]*(3*n/gcd(3,n)),g=4*B;
  for(let i=0;i<B/h[1];i++)for(let j=0;j<B/h[2];j++)for(let k=0;k<B/h[3];k++)for(const [v,w,z] of frac){
    const x=[0,4*i+v,4*j+w,4*k+z];
    let ok=false;
    for(let t=0;t<n&&!ok;t++){
      const p=x.map((v,o)=>(v+(g/(h[o]*n))*t*a[o])%(g/h[o]));
      for(let m=0;m<4&&!ok;m++)for(let s=0;s<h[m];s++){
        const start=p[m]+s*g/h[m];let ct=0;
        for(let o=0;o<4;o++){
          const per=g/h[o],dist=(start-p[o]+g)%per;
          if(3*dist<=per)ct++;
        }
        if(ct>=3){ok=true;break;}
      }
    }
    if(!ok)return x;
  }
  return null;
}
for(const h of [[1,1,1,1],[1,1,2,2]])for(let n=1;n<=(h[2]===1?7:5);n++){
  const S=orbitReps(n,h),bad=[];
  for(const key of S){const x=firstFailure(n,h,key);if(x!==null)bad.push([key,x]);}
  console.log(h.join(""),n,S.length,JSON.stringify(bad));
}

