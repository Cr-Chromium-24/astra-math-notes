# Independent Cold 1: the mixed hereditary packing and two localized actual ternary circuits

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Verdict: PASS**, including the necessary double-circuit conclusion for the indicated class of density-five minimum non-W quartets. The dichotomy uses different matroids, is not exclusive, and gives no non-W or non-six-colorability witness in the negative branch. The short circuits are minimal dependencies of original indexed marks in their common true ternary quotient, not generally actual rational relations. All three dimensions in the common-subspace bounds below are vector dimensions, not projective dimensions.

### Packing, quantifiers, and pivot

* The finite true group H on a finite list of physical vectors is free of rank r. The true marked columns span H/3H of dimension r, since the marks generate H over Z. Rational marks also span rank r. On the same indexed set use these two linear matroids and the uniform matroid of rank m. For |X|≥m the hereditary hypothesis is exactly the partition inequality; for |X|<m the uniform term equals |X|. I checked the unequal-matroid statement in Jack Edmonds, [*Matroid Partition*, Theorem 1 and Application 1](https://www.researchgate.net/profile/Jack-Edmonds-2/publication/226200830_Matroid_Partition/links/0deec51d1e5ee4de7b000000/Matroid-Partition.pdf). Since |F|=r+r+m, every independent part must fill its own rank bound. Thus B is a rational basis, and its complement A has cardinality r+m, spans the actual V, and has total ternary nullity m. No assumption whatsoever that B is independent in V has entered. Fix *any* such partition for the proof.
* A physical unit mark y outside B has at least two nonzero rational coordinates in B: proportional real unit vectors are equal as unoriented axes. If a near-character is nonzero on A minus y and on some b in that true support, its zero B slots are independent, and their span cannot contain y by uniqueness of rational coordinates. This gives the desired independent actual zero set, regardless of the denominators in the rational B expansion. Failure of all characters implies, in particular, failure of every such pivot. Thus each of y's true support slots has residue in the common annihilator of the full feasible near family when that family exists. We do not identify rational coordinate reduction with any mod-three expansion.

### Local blocker classification and localized witnesses

* I checked the exact input *Two disjoint ternary bases give a genuine ternary/binary factor*, §§1–3, 6. The necessary kernel classification uses only A: minimality removes zero columns in the *dependency-row matrix* and excludes repeated projective columns there (two nonzero summands on one line can represent any scalar). At most 13 projective columns remain. This assertion is about a kernel representation and does not say that the original marked matroid is simple. The independent code below enumerates signed sums for every projective mask, checks minimality after each deletion, computes all invertible row matrices by elementary elimination and verifies the orbits without using the author's generator traversal. It finds 1, 1 and 312 masks at ranks 1, 2 and 3, the last split into 234 and 78. If A is loop-free and is nowhere-zero feasible we are done immediately. Otherwise s∈{2,3}, s≤m. Saturation s=m gives actual independent complement columns modulo span(S) since kernel inclusion has equal dimensions. Signs independently variable there imply the near-annihilator is exactly the local near-annihilator inside span(S), with no hidden coordinates.
* Four-point pencil: S contains three *indexed* nonproportional columns in its plane, a circuit since each pair is independent. The at least two B slots required in one vector line give a singleton loop or parallel pair. They and the A triple lie in the same plane and are disjoint by the original partition.
* Six-mark type: the last three displayed columns sum to zero and any two are independent. They are an A triple within the three-space. The six near families are feasible with two solutions each locally and give six distinct vector planes. If B in that three-space contains neither loop nor parallel pair nor dependent triple, its residues are a cap. The bound four follows by selecting five, observing each of the four lines through any selected point must contain exactly one other selected point, then counting the five on four lines through an exterior point in blocks of size 0 or 2. Thus at most four B slots are available, and each near plane has exactly two by pivot failure and absence of a short circuit. Distinct planes give distinct pairs, since those two residues are independent and span the plane. In particular exactly four slots are used, and all six pairs occur; each P_y is exactly its corresponding two actual B slots. For each pair (b,c), a true unit y=t b+u c with both t,u nonzero rational gives 2tu⟨b,c⟩=1−t²−u². Any three of the four B slots therefore have all pairwise inner products rational. Two distinct physical axes are an actual real basis of the plane and have nonsingular two-by-two rational Gram matrix; expressing the third by its two rational inner products gives rational coefficients. That contradicts rational independence of B. This step cannot be performed on arbitrary unmarked residue vectors. There must be an original short B circuit inside the same three-space as the A triple. Direct exhaustive cap computation actually gives one combinatorial cap covering all six planes twice before the physical norm contradiction.
* Seven-mark type: the rows have the asserted kernel and dimension, in the displayed four-dimensional model; signed reorderings transport marked circuits exactly. The first four near planes lie in K (coordinate one zero), all contain the line 0122, and are distinct. The actual A marks numbered 2,3,4 have sum zero and pairwise independent columns there. Under pivot failure each of the four lines of the projective plane K through the common point contains at least two B slots, impossible for a cap: at least five distinct cap points if the center is used, at least eight if it is not. Consequently the short B circuit and the specified A circuit lie in K, not merely in the full four-space.
* Unsaturated loop-free case: s=2,m=3 are forced. For the pencil plane P, the quotient V/P has exactly one relation on the remaining T with nonempty support I, and lifting gives ∑cᵢvᵢ=p∈P. Evaluations on T extending one fixed pencil dual value ν obey exactly this one scalar affine equation; off-I signs vary independently. Rescaling coordinates by cᵢ reduces to a sum of signs. At Hamming weight j the sum is k−2j. At any admissible interior j, swapping opposite signs obtains a nonzero multiple of each eᵢ−eⱼ as an attainable difference, hence the direction space of the entire target hyperplane. Interior weights 1,2,3 suffice for k≥4; for k=3 they give all nonzero targets, for k=2 target 0. At k=1, a nonzero target is feasible and the affine dimension is zero as required. Pick the pencil kernel line through p when target zero is required and off p when a nonzero target is required; at k=1, p=0 would be an actual A loop. The fixed-ν extension differences generate (V/P)*, including off-I coordinates, leaving a common annihilator contained in the one line ker ν on P. The required two B slots there already contain a short circuit. The old A triple lies in P.
* The exceptional k=3,p=0 has original I span Q of rank 2 and also rank 2 after projection, hence Q∩P=0. The off-I coordinates split off, since the full remaining quotient relation is exhausted by I. The feasible signs on Q are opposite multiples of one nonzero functional. Its annihilator is a line ℓ. Signs on P and Q can be reversed independently and off-I coordinates can be varied one by one, so the full annihilator is **exactly** ker ν ⊕ ℓ. The four available near planes are four distinct projective lines through one point in the one three-space P⊕ℓ. The pencil cap argument forces a short B circuit in that space together with the A triple in P. This particular common space would be missed by simply working in P⊕Q.
* All these disjointness statements are on original indices: the A circuit belongs to S; its companion uses B. Thus they hold for each fixed mixed partition with loop-free A, without asserting the same two circuits for every partition. If the full marked matroid is simple, two disjoint circuits of size ≤3 are triples at six distinct projective points; they cannot fit into one vector plane (only four points), so their common span has dimension exactly three and the projective lines are distinct.

### A with loops

Two true loops in A give two disjoint singleton circuits (zero-dimensional joint span). With one loop y, *any* short circuit in F minus y already pairs with y, with joint dimension at most two. This covers B loops as well. Otherwise choose a genuine ternary basis D in A minus y (a loop contributes no span); besides it there are m−1≤2 extra forms. A form supported on 0, 1, or 2 slots makes itself or a sublist with those positions a forbidden short circuit. For k≥3, independent random signs give pₖ of zero by p₁=0, pₖ₊₁=(1−pₖ)/2. Thus the unique maximum in this range is p₄=3/8, since p₃=1/4, p₅=5/16 and the interval [5/16,3/8) is invariant. The union bound gives strictly greater than 1/4 feasible unless two four-term zero sets are disjoint. If their supports meet in at most two positions the private signs for each form include at least two and reach all three required targets. For a three-position intersection, both signed partial sums can be made nonzero at once (each bad fraction 1/4); use the remaining private signs to cancel. With identical supports, orient one form to all plus; up to reversing the other form its sign changes have size 0,1,2. Zero or two flips give a common zero; at one flip the difference is a nonzero single coordinate, producing an actual dependent triple of marked indices, excluded. This proves the strict threshold, not a non-strict substitute. The checker exhausts the signed overlap profiles independently. A codimension ≥2 linear space meets the cube in at most 2^(r−2) points by an injective subset-of-coordinates projection. Thus the common annihilator of feasible signs has dimension ≤1. At least two distinct B slots in it would already give a short circuit outside y, impossible. One genuine pivot at y exists. This is not a proof that a single loop is *always* harmless without the specified absence of another short circuit.

### Quartet and winding scope

I read the cited *Density-five fullspan residual modthree quartet or two-deletion scalar structure*, especially §§1–3; *Rank-one quartet complete affine obstruction types and torsion collapse*; *Rank-one quartet cyclic lift and two-cut zero-winding extension*, §§1–3,5; and the definition in *Zero-winding lifted parity and one-direction index*, §1. For the specified nonspanning high flat, the assertions used are: F is a true rational flat of rank R−1, size 2r+3, every sublist of F has ambient m₃≤3, F has a genuine scalar-six-band phase, Γ has free rank one and no 3-primary torsion, and any three of the four outside marks generate Γ. Thus H/3H embeds into G/3G: if 3g∈H then the quotient class has order dividing three, so g∈H. Ambient and old ranks agree on each X⊆F; this supplies the exact hereditary mixed hypothesis, not an assumption that both packed bases are ternary.

If (1) holds, the old phase on H has bad lifts identically zero and independent bad marks; it is P and W with zero old winding. If the true height is nonzero mod three on each outsider, extend the functional on the subspace H/3H freely; the three shifts by h put four zero incidences in three bins, one bin of size at most one. Its possible single zero outsider is rationally independent modulo every old mark by h, giving genuine full P. In the remaining height analysis the unrelated scalar phase on F, **not** a presumed scalar version of this ternary phase, is what invokes the classification of possible affine failures on actual Γ. Otherwise divisibility and an affine solution give scalar on D, hence W. Its list gives the torsion-free speeds (1,1,1,n) or (1,1,2,n) with the stated exclusions, or the all-one torsion pair case. In the first family n≥2 and the second n≥4, the separately proved cyclic/two-cut theorem applies to every old W phase with zero old winding, for arbitrary intercepts at the permitted speeds; it concludes full W, not necessarily full P. The remaining n=1 in the first and n=2 in the second, and the torsion case, all have unit heights mod three as required by the direct P shift (n=3 of the second was never an infeasible abstract type). In all cases (1) contradicts minimum non-W. This proves necessity of (2) for every eligible high flat; neither existence of such a minimum nor obstruction from (2) is claimed. The earlier geometric and flatness dependencies of the cited structural results are retained.

### Standalone independent exact replay

```js
// Node.js with no dependencies. All ranks, dot products and sums are over F3.
const ck=(a,m)=>{if(!a)throw Error(m);}, md=x=>(x%3+3)%3;
const vs=(n,b=3)=>Array.from({length:b**n},(_,j)=>Array.from({length:n},(_,i)=>Math.floor(j/b**(n-i-1))%b));
const dot=(a,b)=>md(a.reduce((s,x,i)=>s+x*b[i],0));
const norm=v=>v.map(x=>md(x*v.find(y=>y!==0)));
function rank(a){if(!a.length)return 0;const b=a.map(r=>r.slice());let q=0;
  for(let j=0;j<b[0].length;j++){let k=b.findIndex((r,i)=>i>=q&&r[j]);
    if(k<0)continue;[b[q],b[k]]=[b[k],b[q]];const piv=b[q][j];
    b[q]=b[q].map(x=>md(x*piv));
    for(let i=q+1;i<b.length;i++){const y=b[i][j];b[i]=b[i].map((x,l)=>md(x-y*b[q][l]));}q++;}return q;}
const cases=[['1'],['0111','1012'],['000111','011001','102010'],['0000111','0111000','1012012']];
for(let s=1;s<=3;s++){
  const V=vs(s),P=V.filter(v=>v.find(x=>x)!==undefined&&v.find(x=>x)===1);
  const key=(v)=>v.join(''), idx=new Map(P.map((v,i)=>[key(v),i]));
  const mapmask=a=>a.reduce((m,v)=>m|(1<<idx.get(key(norm(v)))),0);
  const refs=cases.filter(rows=>rows.length===s).map(rows=>[...rows[0]].map((_,j)=>rows.map(r=>+r[j])));
  const os=refs.map(()=>new Set());const mats=vs(s*s);
  for(const f of mats){const M=Array.from({length:s},(_,i)=>f.slice(i*s,(i+1)*s));
    if(rank(M)!==s)continue;
    refs.forEach((c,i)=>os[i].add(mapmask(c.map(x=>M.map(z=>dot(z,x))))));}
  const masks=Array.from({length:1<<P.length},()=>new Set());masks[0].add('0'.repeat(s));
  let n=0;
  for(let m=1;m<masks.length;m++){let j=0;while(!(m>>j&1))j++;
    for(const old of masks[m^(1<<j)])for(const t of [1,2])
      masks[m].add(P[j].map((x,k)=>md(+old[k]+t*x)).join(''));
    const use=P.map((_,i)=>i).filter(i=>m>>i&1),zero='0'.repeat(s);
    const is=rank(use.map(i=>P[i]))===s&&!masks[m].has(zero)&&use.every(i=>masks[m^(1<<i)].has(zero));
    ck(os.filter(o=>o.has(m)).length===+is,'signed kernel orbit');n+=is;}
  console.log('kernel rank '+s+': '+n+' minimal masks; orbit sizes '+os.map(o=>o.size).join(','));
}
const local=[['001 010 100 011 102 220',cases[2]],['0001 0010 0100 0220 1000 1211 1122',cases[3]]];
const read=s=>[...s].map(Number);
const capPts=vs(3).filter(v=>v.find(x=>x)===1);
const caps=[];
for(let b=0;b<1<<13;b++){let a=capPts.filter((_,i)=>b>>i&1),ok=true;
  for(let i=0;i<a.length&&ok;i++)for(let j=0;j<i&&ok;j++)for(let k=0;k<j&&ok;k++)
    ok=rank([a[i],a[j],a[k]])===3;
  if(ok)caps.push(a);}
ck(Math.max(...caps.map(a=>a.length))===4,'PG(2,3) cap');
for(const [raw,rows] of local){
  const a=raw.split(' ').map(read), d=a[0].length,V=vs(d),P=V.filter(x=>x.find(u=>u)===1);
  ck(rank(a)===d&&rank(rows.map(read))===a.length-d,'whole kernel');
  for(const r of rows.map(read))for(let i=0;i<d;i++)ck(dot(r,a.map(x=>x[i]))===0,'dependency');
  const n=a.map((_,i)=>V.filter(z=>a.every((x,j)=>(dot(z,x)===0)===(i===j))));
  const u=n.map(z=>P.filter(x=>z.every(v=>dot(v,x)===0)));
  ck(u.every(U=>U.length===4)&&new Set(u.map(U=>JSON.stringify(U))).size===a.length,'near planes');
  const triple=(d===3?[3,4,5]:[1,2,3]).map(i=>a[i]);
  ck(rank(triple)===2&&triple.every((v,i)=>triple.slice(0,i).every(w=>rank([v,w])===2)),'actual A triple');
  let lines=d===3?u:u.slice(0,4).map(U=>U.map(v=>{ck(!v[0],'outside K');return v.slice(1);}));
  if(d===4)ck(lines.every(U=>U.some(v=>v.join('')==='122')),'pencil center');
  const profiles=caps.filter(c=>lines.every(U=>U.filter(v=>c.some(w=>v.join()===w.join())).length>=2));
  if(d===3){for(const c of profiles){ck(c.length===4,'cap4');
    ck(new Set(lines.map(U=>c.filter(v=>U.some(w=>w.join()===v.join())).map(v=>v.join('')).join('/'))).size===6,'K4 pairs');}}
  else ck(!profiles.length,'four-plane pencil');
  console.log(d+'-space: near counts='+n.map(x=>x.length)+'; caps covering every local line twice='+profiles.length);
}
for(let k=1;k<=8;k++){const xs=vs(k,2).map(x=>x.map(t=>1+t));const dims=[];
  for(let t=0;t<3;t++){const z=xs.filter(v=>md(v.reduce((a,b)=>a+b,0))===t);
    const d=z.length?rank(z.map(v=>v.map((a,i)=>md(a-z[0][i])))):-1;dims.push(d);
    if(k>=4||k===3&&t!==0||k===2&&t===0||k===1&&t!==0)ck(d===k-1,'full affine span');}
  if(k===3)ck(dims[0]===1,'exceptional line');}
let disjoint=[];
for(let overlap=0;overlap<=4;overlap++)for(const flips of vs(overlap,2)){
  const n=8-overlap, s=vs(n,2).map(v=>v.map(t=>t+1)),i1=[0,1,2,3];
  const i2=i1.slice(0,overlap).concat(Array.from({length:4-overlap},(_,j)=>j+4));
  let both=0,neither=0,a0=0,b0=0;
  for(const z of s){let a=md(i1.reduce((p,i)=>p+z[i],0))===0;
    let b=md(i2.reduce((p,i,j)=>p+(flips[j]?-1:1)*z[i],0))===0;
    both+=a&&b;neither+=!a&&!b;a0+=a;b0+=b;}
  ck(8*a0===3*s.length&&8*b0===3*s.length,'zero measure');
  if(!both)disjoint.push([overlap,flips.reduce((a,b)=>a+b,0)]);
  ck((4*neither>s.length)===(both>0),'strict one-quarter');
}
ck(disjoint.length===8&&disjoint.every(([k,f])=>k===4&&(f===1||f===3)),'one-slot obstruction');
console.log('sign-slice dimensions verified k=1..8; excluded disjoint support-four profiles='+disjoint.length);

```

Output:
```
kernel rank 1: 1 minimal masks; orbit sizes 1
kernel rank 2: 1 minimal masks; orbit sizes 1
kernel rank 3: 312 minimal masks; orbit sizes 234,78
3-space: near counts=2,2,2,2,2,2; caps covering every local line twice=1
4-space: near counts=4,4,4,4,4,4,4; caps covering every local line twice=0
sign-slice dimensions verified k=1..8; excluded disjoint support-four profiles=8
```
The finite slice replay is only a cross-check for k≤8. The swap-of-opposites argument proves the unbounded-k assertion analytically.
