"use strict";
// Local no-quadrangle screen for a five-way star. Standalone JS (ES2022).
// The labels of A,B,E,D,C,M are 0,1,2,3,4,5; a rim vertex has index >= 0.
// perms(a) returns injective words of all lengths, including the empty word.
const arr=n=>Array.from({length:n},(_,i)=>i), hues=arr(6), s=-2,t=-3,p=-1;
function perms(a){let L=[[]];for(let k=0;k<L.length;k++)for(let i of a)if(!L[k].includes(i))L.push(L[k].concat(i));return L}
const full=h=>perms(h).filter(k=>k.length===h.length);
const distinct=h=>h.length===new Set(h).size;
const count={words:0,stars:0,ring:0,blocks:0,links:0};
const inc=k=>count[k]++;
const results=[];
function check(x){if(!x)throw Error("unexpected local configuration/count")}
function visit(A,B,E,D,C){
 inc('words');
 const shape=[A,B,E,D,C].map(a=>a.join("")).join("/");
 const q=0,x=2,y=3,r=5,v=r+E.length,w=v+2,z=w+1,n=z+2,I=arr(n);
 const R=[q,r,v],J=[x,y,w,z];
 // For each central sector F[i], edge j starts at vertex j with neighbor hue h[j].
 const paths=[[q,1,x,s],[s,y,4,r],arr(v-r+1).map(j=>r+j),[v,v+1,w,t],[t,z,z+1,q]];
 const rows=[A.concat(5),[5,...B],E,D.concat(5),[5,...C]];
 const F=paths.map((l,h)=>({V:[p,...l],h:[(h+4)%5,...rows[h],(h+1)%5]}));
 const arc=[...A,5,...B,...E,...D,5,...C];
 const own=j=>arr(5).filter(h=>F[h].V.includes(j));
 const H={},O={};H[p]=arr(5);H[s]=[0,1,5];H[t]=[3,4,5];O[s]=O[t]=[5];
 // O[j] is the ordered list of exterior tiles at j; H[j] includes all tiles there.
 const opts=I.map(i=>{
   let a=arc[(i+n-1)%n],b=arc[i],parent=own(i);
   let max=R.includes(i)?5:J.includes(i)?4:3;
   if(a===b)return [[a]];
   return perms(hues.filter(k=>!parent.includes(k)&&k!==a&&k!==b)).map(f=>[a,...f,b]).filter(f=>f.length+parent.length<=max);
 });
 const uses=F.map(()=>new Set()),sp=new Set(),free=[],trail=[];
 // Keep only the inexpensive unit-distance test involving p or a short tip.
 function force(a,b){
   if(a===b)return false;
   if(a===p||b===p)return Math.max(a,b)>=0;
   if(Math.min(a,b)<0){let X=Math.min(a,b),j=Math.max(a,b);return j===q||j===(X===s?r:v)}
   return true;
 }
 // uses records sponsored edge hues, sp records already active spokes.
 function corner(j){
   for(let i of own(j)){
     let {V,h}=F[i],u=V.indexOf(j);
     for(let c of H[j])if(c!==i&&c!==h[u]&&c!==h[(u+h.length-1)%h.length]){
       let e=h.indexOf(c);
       if(e<0){
         for(let [g,k,l] of free)if(i===g&&c===k&&!force(l,j))return false;
         free.push([i,c,j]);continue;
       }
       if(uses[i].has(c))return false;
       let l=V[e],k=V[(e+1)%V.length],a=l===p?k:k===p?l:null;
       if(a!==null&&sp.has(a))return false;
       if(!force(l,j)||!force(k,j))return false;
       if(a!==null)sp.add(a);uses[i].add(c);trail.push([i,c,a]);
     }
   }
   return true;
 }
 if(![p,s,t].every(corner))return;
 const seq=I.slice().sort((a,b)=>opts[a].length-opts[b].length);
 function run(k){
   if(k===n){inc('stars');test();return}
   let j=seq[k],l=trail.length,u=free.length;
   for(let a of opts[j]){
     H[j]=own(j).concat(a);O[j]=a;if(!distinct(H[j]))continue;
     if(corner(j))run(k+1);
     while(trail.length>l){let [d,c,g]=trail.pop();uses[d].delete(c);if(g!==null)sp.delete(g)}
     free.length=u;
   }
 }
 function test(){
   // Absorb only triangular U,V into the star by deleting their 5 from O (not H).
   let X=[],ev=[];
   function put(j,adj){X.push({j,adj,h:H[j],id:X.length})}
   for(let j=0;j<n;j++){
    if(j===x||j===w){
      let L=O[j],R0=O[j+1];
      if(L.at(-2)===R0[1]){
        put(j,L.slice(0,-1));put(j+1,R0.slice(1));j++;
      }else{
        put(j,L);put(j===x?s:t,[5]);
      }
    }else put(j,O[j]);
   }
   check(distinct(X.map(g=>g.j)) && X.filter(g=>g.j>=0).length===n);
   // One new exterior cell at every change of hue, including point contacts.
   for(let g of X)for(let k=1;k<g.adj.length;k++)ev.push({id:ev.length,h:g.adj[k],l:g.id});
   const V=X.map(o=>({own:own(o.j),f:o.h,j:o.j}));
   const edge=(j,k)=>F.findIndex(({V})=>V.includes(j)&&V[(V.indexOf(j)+1)%V.length]===k);
   let G=ev.length;
   if(!G)throw Error("all same");
   for(let d of ev){
     let a=(d.id+1)%G,b=(d.id+G-1)%G;
     d.e=ev[a].l;d.path=arr(1+(d.e+X.length-d.l)%X.length).map(i=>(d.l+i)%X.length);
     if(X[d.l].j<0||X[d.e].j<0)throw Error("short transition");
     let co=d.path.slice(0,-1).map(i=>edge(X[i].j,X[(i+1)%X.length].j));
     d.adj=[ev[b].h,...co.map(i=>i<0?5:i),ev[a].h];
     d.act=co.map(i=>i>=0&&uses[i].has(d.h));
     if(!distinct(d.adj.concat(d.h))||d.adj.length>5)return;
   }
   let r0={V,D:ev,key:shape+" "+I.map(j=>O[j].join("")).join("/")};
   inc('ring');
   processR(r0);
 }
 run(0);
}

// Complete one exterior cell. Edge 0 is incoming; b is outgoing.
// X,Y are the point-neighbor hues at the two poles, when specified.
function assign(d,w,X,Y,R) {
 let {V}=R,b=d.path.length, t=(b+1)%(b+1+w.length),E=d.adj.concat(w);
 if(E.length<3||E.length>5||E.length===4)return;
 let J=arr(E.length),n=E.length,P=J.map(()=>[]);
 d.path.forEach((l,i)=>P[i+1]=V[l].f.filter(x=>x!==d.h&&x!==E[i]&&x!==E[i+1]));
 if(X)P[0]=X;if(Y)P[t]=Y;
 let hit=new Set(),U=J.map(()=>J.map(()=>false));
 let mark=(i,j)=>U[i][j]=U[j][i]=true;
 for(let h of hues){
    let seen=J.filter(i=>P[i].includes(h));
    if(!seen.length)continue;
    let j=E.indexOf(h);
    if(j<0){for(let i of seen)for(let l of seen)if(l!==i)mark(i,l)}
    else {
      if(seen.length>1||j>0&&j<b&&d.act[j-1])return;
      hit.add(j);mark(seen[0],j);mark(seen[0],(j+1)%n);
    }
 }
 // Independent marked unit pairs must alternate around the boundary.
 for(let i of J)for(let j of J)if(i<j&&U[i][j]){
    for(let k of J)for(let l of J)if(k<l&&U[k][l]&&distinct([i,j,k,l])&&((k>i&&k<j)===(l>i&&l<j)))return;
 }

 // At a four-valent long tip the sole outward edge is opposite a long spoke.
 const tip=id=>V[id].own.length===2&&V[id].j>=0&&V[id].f.length===4;
 if(U[0][1]&&tip(d.l)||U[t][b]&&tip(d.e))return;
 return {d,w,b,hit};
}
// Enumerate a common pole from one nonempty free word through the next.
function blocks(R){
 let {D}=R,m=D.length,out=[];
 let options=D.map(d=>perms(hues.filter(i=>!d.adj.includes(i)&&i!==d.h)).map(w=>assign(d,w,null,null,R)).filter(Boolean));
 for(let head of arr(m))for(let len of [2,3,4,5]){
   let s=arr(len).map(j=>D[(head+j)%m]),h=s.map(d=>d.h);
   if(!distinct(h))continue;
   let mid=s.slice(1,-1).map(d=>options[d.id].find(o=>!o.w.length));
   if(mid.some(k=>!k))continue;
   for(let tail of perms(hues.filter(i=>!h.includes(i)))){
     let F=h.concat(tail),n=F.length;if(n<3||n>5)continue;
     let first=options[head].filter(o=>o.w[0]===F[n-1]);
     let last=options[s.at(-1).id].filter(o=>o.w.at(-1)===F[len%n]);
     let P=h.map((t,j)=>F.filter((_,k)=>![j,(j+n-1)%n,(j+1)%n].includes(k)));
     for(let l of first)for(let r of last){
        let elev=[l,...mid,r],cells=elev.map((o,j)=>assign(o.d,o.w,j?P[j]:null,j===0?P[j]:null,R));
        if(cells.some(o=>!o))continue;
        if(pass(cells))out.push({F,P,cells,l,r});
     }
   }
 }
 return out;
}
// Adjacent cells may not both activate their common edge.
function pass(cells){
 for(let j=1;j<cells.length;j++){
    if(cells[j].hit.has(0)&&cells[j-1].hit.has(cells[j-1].b))return false;
 }
 return true;
}

// Link blocks across a common nonempty word and complete its two pole fans.
function link(R,B){
 let ids=new Map();for(let b of B){if(!ids.has(b.l))ids.set(b.l,[]);ids.get(b.l).push(b)}
 let links=[];
 for(let x of B)for(let y of ids.get(x.r)||[]){
   let o=assign(x.r.d,x.r.w,x.P.at(-1),y.P[0],R);
   if(!o)continue;
   // For a single free edge, compare the far endpoint labels of its neighbor.
   if(o.w.length===1){
     let j=x.cells.length%x.F.length,K=x.F[j],L=x.F[(j+1)%x.F.length],Rp=y.F.at(-2);
     check(K===o.w[0]&&K===y.F.at(-1));
     if(L===Rp)continue;
     if(y.F.length===y.cells.length){
        let z=y.r;
        if(L!==(z.w.at(-2)??z.d.adj.at(-1)))continue;
     }
     if(x.F.length===x.cells.length){
       let z=x.l;
       if(Rp!==(z.w[1]??z.d.adj[0]))continue;
     }
   }
   links.push({x,y,o});
 }
 let map=new Map();for(let e of links){if(!map.has(e.x))map.set(e.x,[]);map.get(e.x).push(e)}
 for(let e of links) e.next=(map.get(e.y)||[]).filter(f=>pass([e.o,...e.y.cells.slice(1,-1),f.o]));
 // Every true cyclic list survives iterative deletion of sources and sinks.
 let N=links.length+1;
 while(N>links.length){
   N=links.length; let S=new Set(links),joint=new Set();
   for(let e of links)for(let f of e.next)if(S.has(f))joint.add(f);
   links=links.filter(e=>joint.has(e)&&e.next.some(f=>S.has(f)));
 }
 return links;
}
function processR(r){
 let B=blocks(r),L=link(r,B);
 count.blocks+=B.length;count.links+=L.length;

 if(!L.length)return;
 const [shape,word]=r.key.split(" "),fans=word.split("/");
 check(shape==="32/34/5/01/21" && fans[5]==="45" && fans[6]==="50");
 const W=r.D.find(d=>d.h===5&&d.path.length===2&&
                         r.V[d.l].j===5&&r.V[d.e].j===6);
 check(W && W.adj.join("")==="420");
 let found=false;
 for(let b of new Set(L.map(e=>e.x))){
    if(!b.cells.some(c=>c.d===W))continue;
    found=true;
    check(b.cells[1].d===W&&b.cells.map(c=>c.w.join("")).join("/")==="02//24");
    check(b.F.join("")==="450");
 }
 check(found);
 results.push(r.key);
}
for(let A of full([2,3]))for(let B of full([3,4]))
 for(let E of [[0],[4],[5],...full([0,4,5])])
  for(let D of full([0,1]))for(let C of full([1,2]))visit(A,B,E,D,C);
check(count.words===144&&count.stars===327&&count.ring===217&&
      count.blocks===11175&&count.links===138&&results.length===5);
console.log(JSON.stringify({count,results,forced:"02//24 450"},null,2));
