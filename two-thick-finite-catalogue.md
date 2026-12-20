# Small components: finite catalogue and four exact exclusions

AI-assisted working manuscript, independently checked, not peer reviewed.

[Proof guide and theorem](two-thick-small-interface.md). Prior foundations: [finite critical interface](finite-critical-interface.md) and [small-supplier bound](three-pin-small-supplier.md). [Part 1](two-thick-small-blocks.md).

## A finite catalogue of small low cacti in the two-thick one-spare branch

Use the exact hypotheses of the previous pruning: G is a marked planar unit-distance vertex-7-critical graph on distinct sites, H is five-colorable, exactly three low components, and two pin-cover numbers >156. The small C has a mixed four-cover S containing all helpful singleton highs, unique spare block factor, at least seven original blocks, two or three low leaves, and only triangular cycle blocks. Every leaf sees a distinct triple of S and no outside high sees two leaves. Every terminal block is a bridge. “Selected” means selected in the full vertex-disjoint original-block factor of the spare hue.

**The pair-slot bound.** There are six unordered pairs of S highs, each sharing at most two low unit neighbors. Thus at most 12 incidences (low, unordered pair of its marked S high pins). Each degree-one low leaf consumes three incidences because it sees exactly three S highs. Each degree-two low consumes at least one: it has four high pins, at most two outside S. Write l=the number of leaves and r=the number of internal-degree-two lows; then 3l+r≤12. In particular r≤6 for l=2 and r≤3 for l=3. Repeated consumption of a pair at several lows is correctly counted separately against its capacity two. This strengthens the earlier 30-site bound without new external estimates.

### 1. Two leaves: seven block words up to reflection

The block-cut tree is a path, and the statuses of successive blocks strictly alternate (every cut belongs to just two blocks and exactly one selected block); first and last selected. Every triangle has exactly two cut sites and one noncut, so it is selected. If k blocks are selected and t among them triangles, b=2k−1 total blocks, n=2k+t low sites. The 2t triangle cut sites are distinct (selected blocks disjoint) and are precisely the nonleaf sites of internal degree≥3. Hence
    r=n−2−2t=2k−t−2.
The first and last selected blocks are terminal bridges, so t≤k−2 and r≥k. Since b≥7 and r≤6, only k=4,5,6 remain. More explicitly:
- k=4: t=0,1,2 (any of the two interior selected blocks may be triangular).
- k=5: t=2 or 3 (among three interior selected blocks).
- k=6: t=4 (all four interior selected blocks triangular).
This is nine words before reversal, seven up to reversal. In each, the omitted bridge blocks join successive selected blocks at distinct sites along the path; for a selected triangle the two specified cut sites are equivalent up to the triangle's symmetry. There is no hidden orientation multiplicity for the abstract low graph. Here n≤16. These are candidate C graphs, not existence assertions.

### 2. Three leaves: only two nine-site seven-block types

The block-cut tree has exactly one degree-three node. Every triangle away from a branching block has exactly one noncut site and must be selected. In the cases below t counts selected triangles, k selected blocks, b all original blocks, n=2k+t. All three terminal blocks are selected bridges, giving t≤k−3.

**Branching node is a cut site.** All triangles are selected and all omitted blocks bridges. A block-count identity gives b=2k−1: the total sizes of omitted blocks equal b−1, since all blocks satisfy Σ(|B|−1)=n−1 and the selected block sizes sum to n. Exactly one of the three incident blocks at the branching cut is selected. Let I=1 if the cut belongs to a selected triangle, else 0. Every triangle has two cut sites; these are all distinct, and the branching cut is the only other possible degree≥3 nonleaf (it has degree 3 or 4 depending on I). Thus r=n−3−(2t+1−I)=2k−t−4+I≥k−1+I. With r≤3 and b≥7, this forces k=4,t=1,I=0 and b=7. The one selected block at the branch cut is a terminal bridge: it is not triangular and all but the unique triangle among the four selected blocks are terminals. Its arm has length one. The two other arms start omitted and end selected, so their block lengths are 2 and 4. The unique nonterminal selected block on the 4-arm is the triangle. This gives a central low cut with arms of one bridge, two bridges, and [bridge, triangle, bridge, bridge].

**Branching node is a selected triangle block.** All triangles are selected, so b=2k−1. The central selected triangle has three cut sites, other selected triangles two, all distinct. Thus r=n−3−(2t+1)=2k−t−4≥k−1. Again k=4,t=1,b=7. Each arm starts omitted and ends selected, so all three have even positive block length; their total is six, so all lengths are two. This gives a triangle with three two-edge bridge arms.

**Branching node is an omitted triangle block.** All other triangles are selected. If z bridges are omitted as well, b=k+z+1 and 2z+3=b−1, hence z=k−3 and b=2k−2. Let m count selected triangles meeting a vertex of the omitted center (these are the initial blocks of arms). The nonleaf sites of degree≥3 are precisely the triangle cut sites, numbering 3+2t−m (the m shared ones would otherwise be counted twice). Thus
    r=n−3−(3+2t−m)=2k−t−6+m≥k−3+m.
It follows that k≤6, while b≥7 even gives k≥5. All arms start selected and end selected, so lengths odd. At k=5,b=8, their total is seven. Lengths 1,1,5 are forbidden by the adjacent-pendant obstruction (two length-one terminals at different central triangle sites). With lengths 1,3,3 every nonterminal selected block is first on a 3-arm, so t=m and r=4, exceeding three. At k=6,b=10, r≤3 requires t−m≥3 and t≤3, hence t=3,m=0. All nonterminal selected blocks would then be triangles, but some arm has length≥3 (total nine), whose first selected block is nonterminal, triangular and touches the center. This contradicts m=0. No omitted-center case survives.

Therefore a seven-block-or-larger C in this two-thick H≤5 branch is drawn from the stated seven two-leaf words up to reversal or TWO three-leaf types above, nine abstract graph candidates altogether. In particular n≤16 (three-leaf candidates both have nine lows). The finite catalogue does not assert realizability of any candidate, nor bound the remaining high graph or the two thick components. The result uses actual low graph geometry through unit codegrees and the earlier helpful-pin exclusions, not an exhaustive search over continuum positions.

---

## Exact elimination of the three-leaf shapes and two path words

The finite catalogue in the two-thick single-spare branch leaves nine small C candidates up to reversal. A lightweight exact incidence search eliminates both three-leaf candidates and the seven-block two-leaf words with no or with one interior triangle. It does NOT eliminate the remaining five two-leaf words (the pilot there hit execution bounds and is not evidence of impossibility). Thus C in the specified marked Euclidean seven-critical branch, with exactly three low components, H five-colorable and two pin covers >156, must have exactly two leaves and be a block path with at least two triangle blocks. Its remaining selected-block words (0=bridge,1=triangle) are 0110, 01010, 00110, 01110, 011110 up to reversal. No conclusion for H needing six or for fewer than two thick suppliers.

### Exact search and soundness

The following code exhausts only necessary combinatorial/geometric constraints. It constructs each low graph's marked adjacency, original blocks, four distinguished high cover anchors S, and all legal differences of nested spare-bearing supports (unions of pairwise disjoint whole original blocks). Every outside high pin has a nonempty attachment from that list and sees at most one leaf. At two leaves, S has two anchors touching both, one touching only the first leaf, and one only the second; normalize their hues as 0,1,2,2-or-3. At three distinct leaf triples the anchors consist of one touching all three and one missing each leaf, and they are pairwise of different hues (every pair co-occurs at one leaf); normalize to 0,1,2,3. The code enumerates every possible interior attachment for each anchor, checks the required ≥t_v−2 S pins at each low of t_v high neighbors, and refines as follows.

Each selected bridge contributes only the spare hue; each selected triangle contributes the spare and one original hue; each unselected bridge contributes one original hue, and all unselected triangle cases have already been eliminated in the catalogue. Original block variables may not collide at a shared low and may not equal any marked S hue present anywhere on their block. Once variables are assigned, for each of five original hues its residual low demand consists of exactly the low sites not already covered by S for that hue, on whose bad-list palettes it is absent. Their partition into nonempty outside attachments is exhaustive (each low sees one pin of each demanded hue in the tight list). At each recursion the code chooses a still-uncovered low-hue task with the smallest necessary menu; this only changes search order.

Additional necessary placement filters:
- Any two distinct lows can share at most two unit neighbors in total. The code subtracts their known common low neighbors in the marked graph, then limits all candidate common highs to that remaining budget.
- Any two highs can share at most two lows.
- Around one high, the graph on its marked low neighbors is contained in a collection of six-vertex unit rings (angular steps ±π/3); the marked low cactus has no six-cycle, so each connected induced marked component of this attachment must be a path with ≤6 vertices. Steps along such a path cannot reverse without repeating a site. Hence two of its sites j path-steps apart have squared distances [0,1,3,4,3,1][j]. The code combines the distance labels from all high attachments and marked low edges and rejects inconsistent labels. When squared distance is 4, the pair has only one common unit neighbor.
- Two outside high sites sharing a low must themselves be marked unit-adjacent (otherwise their pin edge escapes S). If they share two lows, those lows are their two distinct equilateral apices, so their squared distance must be 3. The code imposes this exact label as well. No further high-high constraints are needed.

Every actual candidate satisfies all these necessary checks even if some geometric unit pairs have been left unmarked. There is no rounding or calling an UNSAT solver; the exhaustive recursion executes on small integer bit masks. Count of full anchor assignments / color-palette assignments reached / recursive nodes:
- cut-branch 3-leaf: 172 / 2462 / 46400.
- triangle-branch 3-leaf: 360 / 5802 / 70627.
- P8: 100 / 722 / 32845.
- 0010 (one triangle): 2964 / 32696 / 329355.
All reach zero complete relaxed model. The partly searched five additional catalogue members are not reported as excluded.

### Standalone JavaScript replay

```js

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
```
