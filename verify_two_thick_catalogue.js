
function shapes(){
 const res=[];
 function make(name){return {name, n:0, leaves:[], E:[], var:[], block:[], v(){return this.n++;}, b(vs, sel){for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++)this.E.push([vs[i],vs[j]]);if(!sel||vs.length===3)this.var.push(vs);this.block.push(vs);}}}
 {const o=make('3L cut');let [a,l,b,m,c,d,e,f,r]=Array.from({length:9},()=>o.v());
 o.leaves=[l,m,r];
 for(const E of [[a,l],[b,m],[f,r],[c,d,e]])o.b(E,true);
 for(const E of [[a,b],[a,c],[d,f]])o.b(E,false);res.push(o);}
 {const o=make('3L triangle');let u=[o.v(),o.v(),o.v()];o.b(u,true);for(let a of u){let b=o.v(),l=o.v();o.b([a,b],false);o.b([b,l],true);o.leaves.push(l);}res.push(o);}
 for(let k=4;k<=6;k++)for(let w=0;w<1<<(k-2);w++){let word=[0,...Array.from({length:k-2},(_,i)=>w>>i&1),0],t=word.reduce((r,x)=>r+x,0);
  if(t<2*k-8||word.join('')>word.slice().reverse().join(''))continue;
  const o=make('2L '+word.join(''));
  let old=-1;for(let i=0;i<k;i++){let l=o.v(),r=o.v();if(i===0)o.leaves.push(l);if(i===k-1)o.leaves.push(r);
   o.b(i>0&&i<k-1&&word[i]?[l,r,o.v()]:[l,r],true);if(old>=0)o.b([old,l],false);old=r;}
  res.push(o);
 }
 return res;
}
const bits=x=>{let a=[];while(x){a.push(31-Math.clz32(x&-x));x&=x-1;}return a;};
const mask=a=>a.reduce((r,x)=>r|1<<x,0);
function run(G, ms, maxNodes){
 const N=G.n,all=(1<<N)-1, start=Date.now(), stopAt=start+ms, T={pre:0,anchors:0,palette:0,nodes:0,cap:0,model:null}, pc=new Uint8Array(all+1);
 for(let i=1;i<=all;i++)pc[i]=pc[i&(i-1)]+1;
 const leafBits=mask(G.leaves), interior=bits(all^leafBits), LN=Array(N).fill(0);
 for(const [a,b] of G.E){LN[a]|=1<<b;LN[b]|=1<<a;}
 const min=LN.map(m=>4-pc[m]);
 const capacity=new Int8Array(N*N),dist=new Int8Array(N*N), used=new Int8Array(N*N);
 const ID=(a,b)=>Math.min(a,b)*N+Math.max(a,b);
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++){capacity[ID(a,b)]=2-pc[LN[a]&LN[b]];if(LN[a]>>b&1)dist[ID(a,b)]=1;}
 const mb=G.block.map(mask),sup=new Set();
 for(let m=0;m<1<<mb.length;m++){let s=0,ok=true;for(let j of bits(m)){if(s&mb[j]){ok=false;break;}s|=mb[j];}if(ok)sup.add(s);}
 let loss=new Set();for(let s of sup)for(let t of sup){let m=s^t;if(m&&(s&t)===t&&pc[m&leafBits]<=1)loss.add(m);}
 function data(m){
  const list=bits(m), pairs=[], req=[];
  if(list.some(v=>pc[LN[v]&m]>2))return null;
  for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){let k=ID(list[i],list[j]);if(capacity[k]===0)return null;pairs.push(k);}
  let rem=m;
  while(rem){let x=bits(rem)[0], Q=[x],vis=1<<x;for(let k=0;k<Q.length;k++)for(let j of bits(LN[Q[k]]&m&~vis)){vis|=1<<j;Q.push(j);}
   if(Q.length>6)return null;const v=Q.find(x=>pc[LN[x]&vis]<2);if(v===undefined)return null;
   let u=v,p=-1,L=[];for(let i=0;i<Q.length;i++){L.push(u);let z=bits(LN[u]&vis).find(y=>y!==p);p=u;u=z;}
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let k=ID(L[i],L[j]),d=[0,1,3,4,3,1][j-i];if(dist[k]&&dist[k]!==d)return null;req.push([k,d]);}
   rem&=~vis;
  }
  return {m,list,pairs,req};
 }
 const outs=Array.from(loss).map(data).filter(x=>x), by=Array.from({length:N},(_,i)=>outs.filter(x=>x.m>>i&1));
 const high=[], regs=[], sums=new Int8Array(N);
 let caps=G.leaves.length===2?[leafBits,leafBits,1<<G.leaves[0],1<<G.leaves[1]]:[leafBits,...G.leaves.map(v=>leafBits^(1<<v))];
 const S=caps.map(m=>{let L=[];const I=all^leafBits;for(let sub=I;;sub=(sub-1)&I){let D=data(sub|m);if(D)L.push(D);if(!sub)break;}return L;});
 const targetVars=G.var.map(mask), ne=targetVars.map((m,i)=>targetVars.map((v,j)=>i!==j&&!!(m&v)));
 function checkLimit(){if(++T.nodes>maxNodes||((T.nodes&1023)===0&&Date.now()>stopAt))throw 'limit';}
 function push(O,isOut){
   const req=O.req.slice();
   for(let j=0;j<high.length;j++){let m=high[j].m&O.m;if(pc[m]>2)return false;
     if(isOut&&j>=4&&pc[m]===2){const z=bits(m);req.push([ID(z[0],z[1]),3]);}}
   for(let p of O.pairs)if(used[p]>=capacity[p]||(dist[p]===4&&used[p]))return false;
   const restore=[];
   for(let [p,x] of req){if((dist[p]&&dist[p]!==x)||(x===4&&used[p]>0)){for(const v of restore)dist[v]=0;return false;}
     if(!dist[p]){dist[p]=x;restore.push(p);}
   }
   high.push(O);regs.push(restore);for(let p of O.pairs)used[p]++;return true;
 }
 function pop(){const O=high.pop(),r=regs.pop();for(let p of r)dist[p]=0;for(let p of O.pairs)used[p]--;}
 function simple(O,C){return O.pairs.every(p=>used[p]<capacity[p]&&!(dist[p]===4&&used[p]))&&O.req.every(([p,d])=>(!dist[p]||dist[p]===d)&&!(d===4&&used[p]))&&high.every(x=>pc[x.m&O.m]<=2);}
 let outsideColors=[];
 function finish(rem,SC,Vs){
   checkLimit();
   let D=null, ci=-1;
   for(let c=0;c<5;c++)if(rem[c]){
      for(let v of bits(rem[c])){
       const h=by[v].filter(O=>(O.m&rem[c])===O.m&&simple(O,c));
       if(!h.length)return false;
       if(D===null||h.length<D.length){D=h;ci=c;}
      }
   }
   if(D===null){T.model={high:high.map((o,i)=>[o.list,i<4?SC[i]:outsideColors[i-4]]),Vs};return true;}
   for(let O of D)if(push(O,true)){rem[ci]^=O.m;outsideColors.push(ci);
     if(finish(rem,SC,Vs))return true;
     outsideColors.pop();rem[ci]^=O.m;pop();}
   return false;
 }
 function color(SC){
  let r=Array(5).fill(all);
  for(let j=0;j<4;j++){let c=SC[j],m=high[j].m;if((r[c]&m)!==m)return false;r[c]^=m;}
  let domain=targetVars.map(m=>[0,1,2,3,4].filter(c=>!high.some((x,j)=>SC[j]===c&&(x.m&m))));
  let val=Array(domain.length).fill(-1);
  function assign(){
   checkLimit();
   const available=domain.map((a,i)=>val[i]!==-1?null:a.filter(c=>!ne[i].some((b,j)=>b&&val[j]===c)));
   let u=available.findIndex(a=>a!==null);if(u<0){
     T.palette++;let r2=r.slice();for(let i=0;i<val.length;i++)r2[val[i]]&=~targetVars[i];
     return finish(r2,SC,val.slice());
   }
   for(let i=0;i<available.length;i++)if(available[i]&&available[i].length<available[u].length)u=i;
   for(let c of available[u]){val[u]=c;if(assign())return true;}val[u]=-1;return false;
  }
  return assign();
 }
 function anchors(j){
   checkLimit();
   if(j===4){T.anchors++;return (G.leaves.length===2?[[0,1,2,2],[0,1,2,3]]:[[0,1,2,3]]).some(color);}
   let need=0,forbid=0;
   for(let i=0;i<N;i++){
     if(sums[i]+(3-j)<min[i])need|=1<<i;
     if(sums[i]===6-pc[LN[i]])forbid|=1<<i;
   }
   for(let O of S[j])if((O.m&need)===need&&!(O.m&forbid)){
     checkLimit();
     if(push(O,false)){
       for(let i of O.list)sums[i]++;
       if(anchors(j+1))return true;
       for(let i of O.list)sums[i]--;pop();
     }
   }
   return false;
 }
 let status;try{status=anchors(0)?'RELAXED MODEL':'UNSAT'}catch(e){if(e!=='limit')throw e;status='CAP'}
 return {status,N,leaves:G.leaves,loss:loss.size,outs:outs.length,S:S.map(L=>L.length),time:Date.now()-start,...T};
}

const exact={ '3L cut':46400, '3L triangle':70627, '2L 0000':32845, '2L 0010':329355 };
for (const G of shapes().filter(G=>Object.hasOwn(exact,G.name))) {
  const ans=run(G,Infinity,Infinity);
  console.log(G.name,ans.status,ans.anchors,ans.palette,ans.nodes);
  if(ans.status!=='UNSAT' || ans.nodes!==exact[G.name]) throw Error('Unexpected replay count for '+G.name);
}
