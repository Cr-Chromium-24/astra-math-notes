"use strict";
// Standalone independent finite check: no pentavalent star in a separated
// tiling. Run with an ES2022 engine. No imports or data files.
// Part I: generate central stars, including E triangles, all long-tip
// valences 3 through 5, and every possible short-tip sharing pattern.
function angularStars(start=0,end=3840){
// The labels of A,B,E,D,C,M are 0,1,2,3,4,5; a rim vertex has index >= 0.
// perms(a) returns injective words of all lengths, including the empty word.
const arr=n=>Array.from({length:n},(_,i)=>i), hues=arr(6), s=-2,t=-3,p=-1;
function perms(a){let L=[[]];for(let k=0;k<L.length;k++)for(let i of a)if(!L[k].includes(i))L.push(L[k].concat(i));return L}
const full=h=>perms(h).filter(k=>k.length);
const pc=arr(64).map(m=>perms(hues.filter(i=>(1<<i)&m)));
const complement=h=>pc[h.reduce((m,v)=>m&~(1<<v),63)];
const distinct=h=>h.length===new Set(h).size;
const count={words:0,stars:0,ring:0};
const inc=k=>count[k]++;
const results=[];
function check(x){if(!x)throw Error("unexpected local configuration/count")}
function visit(A,B,E,D,C){
 inc('words');
 const shape=[A,B,E,D,C].map(a=>a.join("")).join("/");
 const q=0,x=A.length,y=x+1,r=y+B.length,v=r+E.length,w=v+D.length,z=w+1,n=z+C.length,I=arr(n);
 const R=[q,r,v],J=[x,y,w,z];
 // For each central sector F[i], edge j starts at vertex j with neighbor hue h[j].
 const range=(a,b)=>arr(b-a+1).map(i=>(a+i)%n);
 const paths=[[...range(q,x),s],[s,...range(y,r)],range(r,v),[...range(v,w),t],[t,...range(z,n)]];
 const rows=[A.concat(5),[5,...B],E,D.concat(5),[5,...C]];
 const F=paths.map((l,h)=>({V:[p,...l],h:[(h+4)%5,...rows[h],(h+1)%5]}));
 const arc=[...A,5,...B,...E,...D,5,...C];
 const OWN={};for(let i of [p,s,t,...I])OWN[i]=[0,1,2,3,4].filter(h=>F[h].V.includes(i)); const own=j=>OWN[j];
 const H={},O={};H[p]=arr(5);H[s]=[0,1,5];H[t]=[3,4,5];O[s]=O[t]=[5];
 // O[j] is the ordered list of exterior tiles at j; H[j] includes all tiles there.
 const opts=I.map(i=>{
   let a=arc[(i+n-1)%n],b=arc[i],parent=own(i);
   let max=R.includes(i)||J.includes(i)?5:i>r&&i<v&&E.length===2?4:3;
   if(a===b)return parent.length===2&&!(E.length===1&&i!==q)?[[a]]:[];
   if(parent.includes(a)||parent.includes(b))return [];
   return complement(parent.concat(a,b)).map(f=>[a,...f,b]).filter(f=>f.length+parent.length<=max);
 });
 const uses=F.map(()=>new Set()),sp=new Set(),free=[],trail=[],marks=[];
 // Within a central face only the two rim extremes can mark a rim pair.
 // Its short tip can be a unit only from the long tip.
 function force(a,b,i){
   if(a===b)return false;
   if(a===p||b===p)return Math.max(a,b)>=0;
   if(Math.min(a,b)<0){let X=Math.min(a,b),j=Math.max(a,b);return j===q||j===(X===s?r:v)}
   let rc=paths[i].filter(j=>j>=0);if(![a,b].includes(rc[0])||![a,b].includes(rc.at(-1)))return false;
   marks.push(i);return true;
 }
 // uses records sponsored edge hues, sp records already active spokes.
 if(opts.some(l=>!l.length))return;
 function corner(j){
   for(let i of own(j)){
     let {V,h}=F[i],u=V.indexOf(j);
     for(let c of H[j])if(c!==i&&c!==h[u]&&c!==h[(u+h.length-1)%h.length]){
       let e=h.indexOf(c);
       if(e<0){
         for(let [g,k,l] of free)if(i===g&&c===k&&!force(l,j,i))return false;
         free.push([i,c,j]);continue;
       }
       if(uses[i].has(c))return false;
       let l=V[e],k=V[(e+1)%V.length],a=l===p?k:k===p?l:null;
       if(a!==null&&sp.has(a))return false;
       if(!force(l,j,i)||!force(k,j,i))return false;
       if(a!==null)sp.add(a);uses[i].add(c);trail.push([i,c,a]);
     }
   }
   return true;
 }
 if(![p,s,t].every(corner))return;

 for(let j of I){
   let l=trail.length,u=free.length,m=marks.length;
   opts[j]=opts[j].filter(a=>{
     H[j]=own(j).concat(a);

     let ok=corner(j);
     while(trail.length>l){let [d,c,g]=trail.pop();uses[d].delete(c);if(g!==null)sp.delete(g)}
     free.length=u;marks.length=m;
     return ok;
   });
   if(!opts[j].length)return;
 }

 const seq=I.slice().sort((a,b)=>opts[a].length-opts[b].length);
 function run(k){
   if(k===n){inc('stars');test();return}
   let j=seq[k],l=trail.length,u=free.length,m=marks.length;
   for(let a of opts[j]){
     H[j]=own(j).concat(a);O[j]=a;if(!distinct(H[j]))continue;
     if(corner(j))run(k+1);
     while(trail.length>l){let [d,c,g]=trail.pop();uses[d].delete(c);if(g!==null)sp.delete(g)}
     free.length=u;marks.length=m;
   }
 }
 function test(){
   for(let [a,h,tile] of [[q,0,A],[r,1,B],[v,3,D],[q,4,C]]){
     if(H[a].length===3&&tile.length===1&&marks.includes(h))return;
   }
   // Attach the triangular missing tiles locally, without changing any fan.
   let X=[],ev=[],wrapped=new Set();
   function put(j,adj){X.push({j,adj,id:X.length})}
   for(let j=0;j<n;j++){
    if(j===x||j===w){
      let L=O[j],R0=O[j+1];
      if(L.at(-2)===R0[1]){
        if(H[j].length===5||H[j+1].length===5)return;
        put(j,L.slice(0,-1));put(j+1,R0.slice(1));wrapped.add(j);j++;
      }else{
        put(j,L);put(j===x?s:t,[5]);
      }
    }else put(j,O[j]);
   }
   check(distinct(X.map(i=>i.j))&&X.filter(i=>i.j>=0).length===n);
   // One new exterior cell at every change of hue, including point contacts.
   for(let g of X)for(let k=1;k<g.adj.length;k++)ev.push({id:ev.length,h:g.adj[k],l:g.id});
   const V=X.map(o=>({j:o.j}));
   const edge=(j,k)=>F.findIndex(({V})=>V.includes(j)&&V[(V.indexOf(j)+1)%V.length]===k);
   let G=ev.length;
   if(!G)throw Error("all same");
   for(let d of ev){
     let a=(d.id+1)%G,b=(d.id+G-1)%G;
     d.e=ev[a].l;d.path=arr(1+(d.e+X.length-d.l)%X.length).map(i=>(d.l+i)%X.length);
     if(X[d.l].j<0||X[d.e].j<0)throw Error("short transition");
     let co=d.path.slice(0,-1).map(i=>edge(X[i].j,X[(i+1)%X.length].j));
     d.adj=[ev[b].h,...co.map(i=>i<0?5:i),ev[a].h];
     if(!distinct(d.adj.concat(d.h))||d.adj.length>5)return;
   }
   let r0={V,D:ev,key:shape+" "+I.map(j=>O[j].join("")).join("/")};
   inc('ring');
   if(angular(r0,{q,x,y,r,v,w,z,n,I,H,O,paths,marks,wrapped}))results.push(r0.key);
 }
 run(0);
}

// Angular units: 60 degrees. M[i][j] bounds 32 times (angle j - angle i).
function angular(R,C){
 const {q,x,y,r,v,w,z,n,H,O,I,marks,wrapped}=C,{D,V}=R;
 const J=32,T=6*J, M=Array.from({length:n+1},(_,i)=>{let row=new Int16Array(n+1);row.fill(1000);row[i]=0;return row;});
 let fail=false;
 function cap(i,j,k){if(M[i][j]>k){M[i][j]=k;if(k+M[j][i]<0)fail=true}}
 function bounds(i,j,l,h){let f=i>j?T:0;cap(i,j,h-f);cap(j,i,f-l)}
 function unit(i,j){bounds(i,j,J,J)}
 function far(i,j){bounds(i,j,J,T-J)}
 bounds(q,n,T,T);bounds(q,r,2*J+1,3*J-1);unit(r,v);
 for(let i of I)bounds(i,i+1,1,J);
 const PL=[q,y,r,v,z],PR=[x,r,v,w,n];
 for(let h=0;h<5;h++)bounds(PL[h],PR[h],marks.includes(h)?J:1,J);
 for(let i of [q,r,v]){
    let a=(i+n-1)%n,b=i+1;
    bounds(a,b,1,2*J-1);
    for(let j of [a,b]){
      let k=j===a?[a,i]:[i,b];
      if(H[i].length===3)bounds(...k,1,J-1);
      if(H[i].length===5&&H[j].length>3)unit(...k);
    }
 }
 for(let [a,i,b] of [[q,x,0],[r,y,1],[v,w,3],[q,z,4]])
    if(H[a].length===5&&(H[i].length>3||C.paths[b].length>3))unit(PL[b],PR[b]);
 for(let [a,b] of [[x,y],[w,z]])if(H[a].length===5||H[b].length===5)unit(a,b);
 for(let d of D){
    let i=V[d.l].j,j=V[d.e].j; d.i=i;d.j=j;
    bounds(i,j,0,J);
 }
 for(let d of D)for(let e of D)if(d!==e&&d.h===e.h)far(d.j,e.i);
 // Compare all lower and upper bounds on the limiting direction of each spoke.
 let low=PL.map((a,h)=>[[PR[h],0]]),high=PL.map(i=>[[i,T/2]]);
 for(let i of I)for(let h of O[i]){
    if(h===5){
       for(let [a,b] of [[x,y],[w,z]])if(i!==a&&i!==b){far(a,i);far(b,i)}
    }else{
       far(i,PL[h]);far(i,PR[h]);
       let add=i<PL[h]?T:0;low[h].push([i,add-T/2]);high[h].push([i,add]);
    }
 }
 for(let i=0;i<5;i++)for(let a of [i,i+1])for(let b of [i,i+1]){
    for(let [g,m] of low[a%5])for(let [k,l] of high[b%5])cap(k,g,l-m+(b===5?T:0)-(a===5?T:0));
 }
 if(fail)return false;
 for(let k=0;k<=n;k++)for(let i=0;i<=n;i++)if(M[i][k]<1000){
    let u=M[i][k],a=M[k],b=M[i];
    for(let j=0;j<=n;j++)if(b[j]>u+a[j])b[j]=u+a[j];
    if(b[i]<0)return false;
 }
 R.lb=(i,j)=>(i>j?T:0)-M[j][i];
 for(let d of D)d.mark=R.lb(d.i,d.j)===J;
 // At least one exterior cell must be able to cover the outward radial ray.
 for(let j of I) {
    if(wrapped.has(j)&&R.lb(j,j+1)<J||wrapped.has(j-1)&&R.lb(j-1,j)<J)continue;
    let available=false;
    for(let d of D)if(d.path.some(idx=>V[idx].j===j)&&!(d.mark&&(d.i===j||d.j===j))){available=true;break}
    if(!available)return false;
 }
 return true;
}

let idx=0;
for(let A of full([2,3]))for(let B of full([3,4]))
 for(let E of full([0,4,5]))
  for(let D of full([0,1]))for(let C of full([1,2])){
   if(idx>=start&&idx<end)visit(A,B,E,D,C);
   idx++;
  }
check(idx===3840);
return {count,results};
}

// Part II: tile states, fan rows, and cyclic support.
// Independent local-state and exact cyclic fan support audit. ES2022.
// In a sector record use h[j] for the neighbor of outgoing edge j,
// and P[j] for the consecutive point hues beyond h[j] in its fan.
function assert(v,t){if(!v)throw Error(t)}
const indices=n=>Array.from({length:n},(_,i)=>i);
const pal=indices(6),lowList=[],highRows=[];
function perms(a){if(!a.length)return [[]];let out=[];
 for(let x of a)for(let p of perms(a.filter(h=>h!==x)))out.push([x,...p]);return out}
const rotate=(a,k)=>a.slice(k).concat(a.slice(0,k)),rev=a=>a.slice().reverse();
function at(a,j){return {i:a.i,h:rotate(a.h,j),P:rotate(a.P,j)}}
function mirror(a){return {i:a.i,h:rev(a.h),P:[rev(a.P[0]),...rev(a.P.slice(1)).map(rev)]}}
// Order observed residual hues by first use; every unused name is immaterial.
function norm(a){
 let map=a.h.slice();
 let P=a.P.map(w=>w.map(i=>{if(!map.includes(i))map.push(i);return map.indexOf(i)}));
 return {i:5,h:indices(a.h.length),P};
}
const stateName=a=>a.P.map(w=>w.join("")).join(".");
function analyze(s){
 let k=s.h.length, id=indices(k);
 let link=id.map(()=>id.map(()=>false)), on=new Set(),point=new Map();
 function mark(a,b){link[a][b]=link[b][a]=true}
 for(let a of id){
   let b=(a+1)%k,start=s.P[a][0]??s.h[(a+k-1)%k],end=s.P[b].at(-1)??s.h[b];
   if(start===end)return false; // Neighbor beyond common edge must differ.
   for(let c of s.P[a]){
     let j=s.h.indexOf(c);
     if(j<0){
        if(!point.has(c))point.set(c,[]);
        for(let l of point.get(c))mark(l,a);
        point.get(c).push(a);
     }else{
        if(on.has(j)||j===a||(j+1)%k===a)return false;
        on.add(j);mark(a,j);mark(a,(j+1)%k);
     }
   }
   if(s.P[a].length===2)for(let h=2;h<=k-2;h++)mark(a,(a+h)%k);
 }
 for(let a of id)for(let b=a+1;b<k;b++)for(let c=b+1;c<k;c++)for(let d=c+1;d<k;d++)
   if(link[a][b]&&link[c][d]||link[a][d]&&link[b][c])return false;
 let long=id.map(a=>link[a][(a+1)%k]);
 for(let j of id)if(!s.P[j].length&&long[j]&&long[(j+k-1)%k])return false;
 s.on=id.map(j=>on.has(j));s.long=long;
 return true;
}
function low(){
 for(let k=3;k<=5;k++){
   let h=indices(k),P=[];
   function step(){
     let j=P.length;
     if(j===k){let s={i:5,h,P:P.slice()};if(analyze(s))lowList.push(s);return}
     P.push([]);step();P.pop();
     for(let c=0;c<5;c++)if(c!==j&&c!==(j+k-1)%k){P.push([c]);step();P.pop()}
   }
   step();
 }
 assert(lowList.length===170,'low count');
}
// Convert the five outer words and exterior fans to complete sector rows.
function decode(key){
 let [a,b]=key.split(" "),raw=u=>u.split("/").map(w=>w.split("").map(Number));
 let [A,B,E,D,C]=raw(a),O=raw(b);
 let x=A.length,y=x+1,r=y+B.length,v=r+E.length,w=v+D.length,z=w+1;
 let cen=j=>j===0?[4,0]:j<=x?[0]:j<r?[1]:j===r?[1,2]:j<v?[2]:j===v?[2,3]:j<=w?[3]:[4];
 let rim=O.map((l,j)=>cen(j).concat(rev(l))), part=(l,h)=>rim.slice(l,h+1);
 let s=[0,1,5],t=[3,4,5],p=[4,3,2,1,0];
 let V=[[p,...part(0,x),s],[p,s,...part(y,r)],[p,...part(r,v)],[p,...part(v,w),t],[p,t,...rim.slice(z),rim[0]]];
 let H=[[4,...A,5,1],[0,5,...B,2],[1,...E,3],[2,...D,5,4],[3,5,...C,0]];
 return H.map((h,i)=>{
   let P=V[i].map((a,j)=>{
     let fan=rotate(a,a.indexOf(i));
     assert(fan[0]===i&&fan[1]===h[j]&&fan.at(-1)===h[(j+h.length-1)%h.length],"fan mismatch");
     return fan.slice(2,-1);
   });
   return {i,h,P};
 });
}
function high(keys){
 let rows=keys.map(decode).filter(A=>A.every(analyze));
 let trace=[rows.length];
 while(true){
   let roots=new Set();
   for(let A of rows)for(let a of A)for(let g of [a,mirror(a)])roots.add(stateName(norm(g)));
   let old=rows.length;
   rows=rows.filter(A=>A.every(a=>a.P.every((P,j)=>P.length<2||roots.has(stateName(norm(at(a,j)))))));
   if(rows.length===old)break;trace.push(rows.length);
 }
 let extra=new Map();
 for(let A of rows){
   for(let row of [rev(A),A.map(mirror)]){
     for(let a of row){
       assert(analyze(a),"reflection");
       for(let j of indices(a.h.length)){
         let b=norm(at(a,j)),id=stateName(b);if(extra.has(id))continue;
         assert(analyze(b),"rotation");extra.set(id,b);
       }
     }
     highRows.push(row);
   }
 }
 return {tr:trace,states:[...lowList,...extra.values()]};
}
// A word contains both full, oriented sector views at one endpoint.
// Symbols 6,7,8 mark the number of point labels; 9 separates sectors.
const seamIndex=new Map(),mate=[],sides=[];
function word(a,j,f=pal){
 let w=[f[a.i]],k=a.h.length;
 for(let l=0;l<k;l++){
    let t=(l+j)%k;w.push(f[a.h[t]],6+a.P[t].length);
    for(let u of a.P[t])w.push(f[u]);
 }
 return w;
}
function name(x,y){
 let m=[-1,-1,-1,-1,-1,-1],i=0,o="";
 for(let p of x)o+=p>=6?p:m[p]<0?(m[p]=i++):m[p];
 o+='9';
 for(let p of y)o+=p>=6?p:m[p]<0?(m[p]=i++):m[p];
 return o;
}
function intern(k,w){
 let id=seamIndex.get(k);
 if(id===undefined){id=sides.length;seamIndex.set(k,id);sides.push(w)}
 else assert(sides[id]===w,"size mismatch");
 return id;
}
function seam(a,b){
 let tag=name(a.now,b.front),id=seamIndex.get(tag);
 if(id!==undefined)return id;
 id=intern(tag,a.n);
 let op=intern(name(b.before,a.after),b.n);
 assert(mate[op]===undefined||mate[op]===id,"reverse ambiguity");mate[id]=op;mate[op]=id;
 return id;
}
function fan(a,j){
 let k=a.h.length;
 return [a.i,a.h[j],...a.P[j],a.h[(j+k-1)%k]];
}
function node(a,s,t) {
 let n=a.h.length;
 return {n,now:word(a,0,s),after:word(a,1,s),front:word(a,0,t),before:word(a,n-1,t),
   end:fan(a,1).map(c=>s[c]).join(""),start:rotate(fan(a,n-1),1).map(c=>t[c]).join(""),
   outMark:a.long[0],inMark:a.long[n-1],outActive:a.on[0],inActive:a.on[n-1]};
}
// t=3,4 normalized root sectors. A shift by one sends the successor
// to its actual place in the fan.
function graph(states,t){
 let slot=[],left=new Map(),seen=new Set();
 for(let a of states)if(a.P[0].length===t-3){
   let F=fan(a,0);
   for(let ext of perms(pal.slice(t))){
     let rem=ext.slice(),u=pal.map(h=>F.includes(h)?F.indexOf(h):rem.pop()),
         v=u.map(h=>h<t?(h+1)%t:h), x=node(a,u,v);
     let k=x.now.join("");if(seen.has(k))continue;seen.add(k);
     if(!left.has(x.start))left.set(x.start,[]);
     left.get(x.start).push(slot.length);slot.push(x);
   }
 }
 let adj=slot.map((a,i)=>{
    let row=[];
    for(let j of left.get(a.end)||[]){
       let b=slot[j];if(a.outActive&&b.inActive)continue;
       let p=seam(a,b);row.push({p,j,l:a.outMark||b.inMark});
    }
    return row;
 });
 return {t,adj};
}
function rootRows(){
 let fan5=[];
 for(let A of highRows){
   let w=A.map(a=>node(a,pal,pal)),row=[];let good=true;
   for(let j=0;j<5;j++){
     let a=w[j],b=w[(j+1)%5];assert(a.end===b.start,"central pair mismatch");
     if(a.outActive&&b.inActive)good=false;
     row.push(seam(a,b));
   }
   if(good)fan5.push(row);
 }
 return fan5;
}
function walks(graph,ok,use){
 let {t,adj}=graph;
 let choices=adj.map(a=>a.filter(e=>ok[e.p])),path=indices(t);
 // Find completions through the last vertex using end membership.
 let exits=choices.map(a=>new Map(a.map(e=>[e.j,e])));

 function extend(r,i,k,longs){
   for(let e of choices[i]){
     if(e.j<r||e.l&&(t===3?longs:k>=2&&(longs&(1<<(k-2)))))continue;
     path[k]=e.p;
     let updated=longs|(e.l?1<<k:0);
     if(k===t-2){
        let f=exits[e.j].get(r);
        if(!f||f.l&&(t===3?updated:updated&2))continue;
        path[k+1]=f.p;use(path);
     }else extend(r,e.j,k+1,updated);
   }
 }
 for(let i=0;i<adj.length;i++)extend(i,i,0,0);
}
function rowID(a){
 let k=a.join('.');
 for(let j=1;j<a.length;j++){let b=rotate(a,j).join('.');if(b<k)k=b}
 return k;
}
function gather(keys){
 low();let {tr,states}=high(keys);
 let G=[graph(states,3),graph(states,4)],five=rootRows();
 assert(sides.every((k,j)=>mate[mate[j]]===j),"bad reversal");
 let has=new Uint8Array(sides.length),ok=new Uint8Array(sides.length);
 for(let a of five)for(let p of a)has[p]=1;
 for(let g of G)for(let b of g.adj)for(let e of b)has[e.p]=1;
 for(let i=0;i<has.length;i++)ok[i]=has[i]&&has[mate[i]]?1:0;
 let tr2=[];
 while(true){
    let mark=new Uint8Array(sides.length);
    for(let r of five)if(r.every(p=>ok[p]))for(let p of r)mark[p]=1;
    for(let g of G)walks(g,ok,a=>{for(let p of a)mark[p]=1});
    let n=0,changed=false;
    for(let p=0;p<sides.length;p++){
       if(ok[p]&&(!mark[p]||!mark[mate[p]])){ok[p]=0;changed=true}
       n+=ok[p];
    }
    tr2.push(n);if(!changed)break;
 }
 let fanMap=new Map();
 function push(a){let k=rowID(a);if(!fanMap.has(k))fanMap.set(k,a.slice())}
 for(let r of five)if(r.every(p=>ok[p]))push(r);
 for(let g of G)walks(g,ok,push);
 let rows=[...fanMap.values()];
 return {tr,states:states.length,tr2,rows};
}
// Coarse closure: a sector at a vertex moves between two directed
// seams. A real k-gon is an exact closed walk of length k in this graph.
function adjacency(rows) {
 let out=Array.from({length:sides.length},()=>new Set());
 for(let a of rows){
    let u=a.at(-1);
    for(let v of a){out[mate[u]].add(v);u=v}
 }
 let two=out.map(a=>{
    if(!a.size)return null;
    let s=new Set(); for(let j of a)for(let v of out[j])s.add(v);
    return s;
 });
 function walk(a,b,n){
    if(!two[a])return false;
    if(n===1)return out[a].has(b);
    if(n===2)return two[a].has(b);
    for(let v of (n===3?out[a]:two[a]))if(two[v]&&two[v].has(b))return true;
    return false;
 }
 return {out,two,walk};
}
function size(rows){
 let c=[0,0,0,0,0,0];for(let a of rows)c[a.length]++;
 return c.slice(3);
}
function coarse(rows){
 let trace=[size(rows)];
 for(;;){
    let {walk,out}=adjacency(rows),ok=rows.filter(a=>{
       let prev=a.at(-1);
       for(let p of a){
          if(!out[p].size||!walk(p,mate[prev],sides[p]-1))return false;
          prev=p;
       }
       return true;
    });
    if(ok.length===rows.length)return {rows,trace};
    rows=ok;trace.push(size(rows));
 }
}
function pairBase(rows){
 let key=[],next=[],prev=[],match=Array.from({length:sides.length},()=>[]),id=[];
 for(let j=0;j<rows.length;j++){
    let a=rows[j],k=key.length;
    for(let i=0;i<a.length;i++){
       let code=a[i];
       match[code].push(key.length);
       key.push(code);id.push(j);
       next.push(k+(i+1)%a.length);prev.push(k+(i+a.length-1)%a.length);
    }
 }
 return {rows,key,next,prev,match,id};
}
function prefit(rows,trace=[]){
 for(;;){
    let T=pairBase(rows),{key,next,prev,match,id}=T;
    let {walk}=adjacency(rows),count=new Int32Array(key.length);
    let seen=0;
    for(let i=0;i<key.length;i++){
       let a=key[i],b=mate[a];if(a>b)continue;

       for(let j of match[b]){
          if(a===b&&j<i)continue;
          if(!walk(key[next[j]],mate[key[prev[i]]],sides[a]-2))continue;
          if(!walk(key[next[i]],mate[key[prev[j]]],sides[b]-2))continue;
          count[i]++;count[j]++;seen++;
       }
    }
    let no=new Set();for(let i=0;i<key.length;i++)if(!count[i])no.add(id[i]);
    trace.push([...size(rows),seen,no.size]);
    if(!no.size)return {rows,trace};
    rows=rows.filter((a,j)=>!no.has(j));
 }
}

// Full occurrence graph. Test both tile walks at every stitched pair.
function dense(rows,limit=1) {
 let rounds=[];
 for(let turn=0;turn<limit;turn++){
   let {key,next,prev,match,id}=pairBase(rows),m=key.length,{walk}=adjacency(rows);
   let fwd=key.map(()=>new Set()),back=key.map(()=>new Set()),pairs=[];
   for(let a=0;a<m;a++){
       let p=key[a],q=mate[p];
       if(p>q)continue;
       for(let b of match[q]){
          if(p===q&&b<a)continue;
          if(!walk(key[next[b]],mate[key[prev[a]]],sides[p]-2))continue;
          if(!walk(key[next[a]],mate[key[prev[b]]],sides[q]-2))continue;
          pairs.push([a,b]);
          fwd[a].add(next[b]);back[next[b]].add(a);
          fwd[b].add(next[a]);back[next[a]].add(b);
       }
   }
   function more(adj,i,cache){
      if(cache[i])return cache[i];
      let out=new Set();
      for(let j of adj[i])for(let h of adj[j])out.add(h);
      cache[i]=out;return out;
   }
   let left=[],right=[],count=new Uint32Array(m),kept=0;
   function supports(a,b){
      let k=sides[key[a]],x=next[b];
      let L=k===3?fwd[x]:more(fwd,x,left);
      let R=k===5?more(back,a,right):back[a];
      if(L.size>R.size){let z=L;L=R;R=z}
      for(let v of L)if(R.has(v))return true;
      return false;
   }
   for(let i=0;i<pairs.length;i++){
      let [a,b]=pairs[i];
      if(supports(a,b)&&supports(b,a)){count[a]++;count[b]++;kept++}
   }
   let no=new Set();for(let i=0;i<m;i++)if(!count[i])no.add(id[i]);
   rows=rows.filter((a,j)=>!no.has(j));rounds.push([...size(rows),pairs.length,kept]);
   if(!no.size||!size(rows)[2])break;
 }
 return {rows,rounds};
}
function conclude(keys){
 assert(keys.length===1637&&new Set(keys).size===1637,"angular count");
 let gen=gather(keys),a=coarse(gen.rows),b=prefit(a.rows),d=dense(b.rows,4);
 let answer={angular:keys.length,rotations:gen.tr,tileStates:gen.states,seamPruning:gen.tr2,
   fanRows:size(gen.rows),coarse:size(a.rows),endpoint:size(b.rows),dense:d.rounds};
 assert(gen.states===616&&gen.tr.at(-1)===1332,"state counts");
 assert(answer.fanRows.join()==="3642,16164,1039","fan counts");
 assert(answer.coarse.join()==="1132,4139,89","coarse counts");
 assert(answer.endpoint.join()==="878,2845,34","endpoint counts");
 assert(!size(d.rows)[2],"five-way fan survived");
 return answer;
}
const data=angularStars();
console.log(JSON.stringify({initial:data.count,...conclude(data.results)},null,2));
