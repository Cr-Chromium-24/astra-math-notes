
'use strict';
// A 5+5 ring's unit graph is a subgraph of disjoint C6s.
// In the cross graph all components are isolated, paths on <=5, or C6.
function run() {
  const pc = n => {let r=0; while(n){n&=n-1;r++} return r};
  const edges=[];
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
  const pm=edges.map(([i,j])=>(1<<i)|(1<<j));
  const common=Array(1024).fill(31),used=Array(1024).fill(0);
  for(let m=1;m<1024;m++){let b=m&-m;common[m]=common[m^b]&pm[31-Math.clz32(b)];used[m]=used[m^b]|pm[31-Math.clz32(b)];}
  const forests=[];
  for(let m=0;m<1024;m++){
    if(pc(m)>4)continue;
    let g=Array(5).fill(0),p=[0,1,2,3,4],ok=true;
    const root=i=>p[i]===i?i:root(p[i]);
    for(let k=0;k<10;k++)if((m>>k)&1){
      const [i,j]=edges[k],a=root(i),b=root(j);
      if(a===b){ok=false;break}
      p[a]=b;g[i]|=1<<j;g[j]|=1<<i;
    }
    if(ok&&g.every(n=>pc(n)<=2))forests.push([m,g]);
  }
  // [A count, B count, number of vertices, start shore (0=A)]
  const shapes=[[1,0,1,0],[0,1,1,1],[1,1,2,0],[2,1,3,0],[1,2,3,1],
                [2,2,4,0],[3,2,5,0],[2,3,5,1],[3,3,6,0]];
  const crossPatterns=[];
  function cross(a,b,start,seq){
    if(a===5&&b===5){
      let A=0,B=0,next=10, adj=Array(5).fill(0),match=[],sum=[];
      const add=(i,j)=>{if(i>=5)[i,j]=[j,i];adj[i]|=1<<(j-5)};
      for(const typ of seq){
        const [,,k,o]=shapes[typ],v=[];
        for(let j=0;j<k;j++)v.push((j+o)%2 ? 5+B++ : A++);
        for(let j=1;j<k;j++)add(v[j-1],v[j]);
        if(k===6)add(v[0],v[5]);
        if(k===2)sum.push([...v,next++]);
        if(k===3)sum.push(v);
        if(k===4){match.push([v[0],v[3],0]);sum.push(v.slice(0,3));}
        if(k===5){match.push([v[0],v[3],0],[v[4],v[1],0]);sum.push([v[0],v[2],v[4]]);}
        if(k===6){match.push([v[0],v[3],0],[v[2],v[5],0],[v[4],v[1],0]);sum.push([v[0],v[2],v[4]]);}
      }
      crossPatterns.push([seq,adj,match,sum,next]);return;
    }
    for(let i=start;i<shapes.length;i++){
      const [u,v]=shapes[i];
      if(a+u<=5&&b+v<=5)cross(a+u,b+v,i,[...seq,i]);
    }
  }
  cross(0,0,0,[]);
  function paths(mask,offset){
    let g=Array.from({length:5},()=>[]);for(let k=0;k<10;k++)if((mask>>k)&1){const [i,j]=edges[k];g[i].push(j);g[j].push(i);}
    let seen=0,ps=[];
    for(let i=0;i<5;i++)if(g[i].length===1&&!(seen>>i&1)){
      let p=[],prev=-1,j=i;
      while(j!==undefined){p.push(j+offset);seen|=1<<j;let l=g[j].find(t=>t!==prev);prev=j;j=l;}
      ps.push(p);
    }
    return ps;
  }
  const zero=x=>x[0]===0n&&x[1]===0n;
  const plus=(x,y)=>[x[0]+y[0],x[1]+y[1]];
  const minus=(x,y)=>[x[0]-y[0],x[1]-y[1]];
  const times=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]+x[1]*y[1]];
  const rot=[[1n,0n],[0n,1n],[-1n,1n],[-1n,0n],[0n,-1n],[1n,-1n]];
  // A theoretical case survives unless a unit-direction contradiction
  // or elimination of all directional coefficients with nonzero d occurs.
  function reject(ma,mb,eq,sum,next,sg,ps){
    let g=Array.from({length:next},()=>[]);
    const add=(i,j,k)=>{g[i].push([j,k]);g[j].push([i,(6-k)%6]);};
    for(let [i,j,k] of eq)add(i,j,k);
    for(let i=0;i<ps.length;i++)for(let j=1;j<ps[i].length;j++)add(ps[i][j-1],ps[i][j],(sg>>i&1)?1:5);
    let ids=Array(next).fill(-1),r=Array(next).fill(0),cnt=0;
    for(let i=0;i<next;i++)if(ids[i]===-1){
      ids[i]=cnt++;let q=[i];
      while(q.length){let v=q.pop();for(let [j,k] of g[v]){
        let w=(r[v]+k)%6;
        if(ids[j]===-1){ids[j]=ids[v];r[j]=w;q.push(j)}else if(w!==r[j])return 1;
      }}
    }
    for(let z=0;z<2;z++)for(let e=0;e<10;e++){
      let [i,j]=edges[e].map(t=>t+5*z);
      if(ids[i]===ids[j]){
        let k=(r[i]+6-r[j])%6;
        if(!k || ((k===1||k===5)&&!((z?mb:ma)>>e&1)))return 1;
      }
    }
    let mat=sum.map(eq=>{
      const row=Array.from({length:cnt+1},()=>[0n,0n]);
      for(let i of eq)row[ids[i]]=plus(row[ids[i]],rot[r[i]]);
      row[cnt]=[1n,0n];return row;
    });
    let h=0;
    for(let i=0;i<cnt;i++){
      let k=mat.findIndex((row,k)=>k>=h&&!zero(row[i]));if(k<0)continue;
      [mat[h],mat[k]]=[mat[k],mat[h]];
      for(let j=h+1;j<mat.length;j++)if(!zero(mat[j][i])){
        let p=mat[h][i],q=mat[j][i];
        mat[j]=mat[j].map((t,l)=>minus(times(p,t),times(q,mat[h][l])));
      }
      h++;
    }
    if(mat.some(row=>!zero(row[cnt])&&row.slice(0,cnt).every(zero)))return 2;
    return 0;
  }
  let stats=[],all=0,rotBad=0,sumBad=0;
  for(let [seq,adj,matched,sum,next] of crossPatterns){
    const crossAllowed=[];
    for(let i=0;i<10;i++){let [a,b]=edges[i],out=adj[a]|adj[b],r=0;for(let j=0;j<10;j++)if(!(pm[j]&out))r|=1<<j;crossAllowed.push(r);}
    let adjRev=Array(5).fill(0),possibleShared=[];
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){
      if(adj[i]>>j&1)adjRev[j]|=1<<i;
      else possibleShared.push([i,j]);
    }
    let N=0,R=0,L=0;
    for(let [ma,ga] of forests)for(let [mb,gb] of forests){
      let js=Array(10).fill(0),A=31,B=31,UA=0,UB=0,any=false;
      for(let i=0;i<10;i++)if(!(ma>>i&1)){
        js[i]=crossAllowed[i]&~mb;
        if(js[i]){any=true;A&=pm[i];B&=common[js[i]];UA|=pm[i];UB|=used[js[i]];}
      }
      if(!any)throw Error('abstract (5,5) failure '+seq);
      const joined=A|(B<<5);
      const pool=pc(UA)+pc(UB);
      if(pool>7)continue;
      let reducedPoolIfShared=[];
      for(let [i,j] of possibleShared)if(ga[i]===adjRev[j]&&gb[j]===adj[i]){
        if((UA>>i&1)&&(UB>>j&1)&&js.every((mask,k)=>!(pm[k]>>i&1)||!(used[mask]>>j&1)))
          reducedPoolIfShared.push([i,j]);
      }
      let candidate=pool<=5 || (pool===6&&reducedPoolIfShared.length>0);
      if(pool===7)for(let [i,j] of reducedPoolIfShared)for(let [k,l] of reducedPoolIfShared)
        if(i!==k&&j!==l)candidate=true;
      if(!candidate)continue;
      N++;all++;
      const ps=[...paths(ma,0),...paths(mb,5)];
      for(let sg=0;sg<1<<ps.length;sg++){
        let why=reject(ma,mb,matched,sum,next,sg,ps);
        if(!why)throw Error('unexcluded case '+JSON.stringify([seq,adj,ma,mb,sg]));
        if(why===1){R++;rotBad++;}else{L++;sumBad++;}
      }
    }
    if(N)stats.push([seq.join(','),N,R,L]);
  }
  return {forests:forests.length,crossShapes:crossPatterns.length,candidates:all,
          byShape:stats,rotationConflicts:rotBad,sumConflicts:sumBad};
}

if (typeof module !== 'undefined') module.exports = run;
if (typeof require !== 'undefined' && require.main === module) console.log(JSON.stringify(run(),null,2));
