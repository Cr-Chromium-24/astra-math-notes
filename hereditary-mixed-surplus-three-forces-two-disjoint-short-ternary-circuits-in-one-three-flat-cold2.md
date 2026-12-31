# Independent Cold2 review: hereditary mixed surplus three localizes a pair of short ternary circuits

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Verdict: PASS, with the stated disjunction and outer hypotheses.** I used the frozen v1 of this paper and the frozen two-disjoint-ternary-bases §§1–3,6, density-five residual §§1–3, rank-one quartet affine classification (statement and speed list), and cyclic lift/two-cut §§1–3,5. No other review was consulted. The earlier global two-ternary-bases theorem is not applicable as a black-box conclusion here. Its classification concerns only the constraint kernel of A, which remains applicable; below I also reproduced the classification independently.

### Packing, actual pivot, and localization

The rational and actual ambient ternary matroids both have total rank r, since the integer-generated H is free of rank r and F generates H/3H. Adding the uniform matroid of rank m gives the full matroid-union inequalities: for |X|≥m this is precisely the hypothesis and for |X|<m the uniform term suffices. An independent partition exists; its three cardinal upper bounds r,r,m sum to |F|, so each is attained. In particular the rational basis B is not assumed to be a ternary basis, and A=F\B spans V with kernel dimension m. A global functional nonzero on A immediately works. If zero only possibly at y within A, its being nonzero on a genuine B-coordinate slot used by y suffices, since any relation involving y and the zero B marks would force that slot's nonzero coordinate to vanish. Every outside physical unit y uses at least two rational B slots (distinct unoriented axes). These implications never reduce rational coefficients of unknown 3-denominator.

For an inclusion-minimal blocker, dual constraint rank s≤m. The row-kernel columns cannot be zero (unconstrained sign), or repeated projectively: the two nonzero summands on a repeated projective line can realize all three net values, so any relaxed solution fills both. Minimality means no signed sum equals zero but every one-slot deletion can sum to zero; after relaxing the missing slot its value must be zero since the full sign tuple is impossible. Check full row rank as well. My bitset subset dynamic program and enumeration of *all* invertible row maps (appendix) give precisely four masks up to the allowed operations, and projective orbit counts 1,1,234,78. The loop case is s=1; the rank-two kernel is the four-point pencil; the rank-three kernels have n=6 and 7. At saturation other A slots can be varied independently modulo V_S. By taking differences of genuine extensions with those signs fixed or changed one at a time, the common annihilator U_y of characters vanishing only at y within A lies in V_S. On V_S it is the annihilator of the local near families. The code gives the precise distinct U_y planes for n=6,7, and verifies the collinear triple in the indicated seven-mark three-space.

In a vector three-space, a set with no circuit of size ≤3 has no loops, no parallel pair and no collinear triple of projective points. A hypothetical 5-set has all lines through each chosen point meeting the 5-set in two points (four other points on four lines), so every line through an outside point meets the 5-set evenly, impossible. Thus at most four. Four concurrent projective lines each containing two such chosen slots would give ≥5 if the common point is chosen and ≥8 otherwise, in either case impossible. These statements apply inside the indicated three-space, not to B globally.

- Saturated pencil: select any three of its four distinct points as an A circuit. Without any pivot, two indexed B support slots lie in the one-dimensional space of the omitted mark, and therefore contain a loop or a parallel pair. Both circuits are in the pencil space.
- Saturated six: in V_S pick its 4th,5th,6th marks. They sum to zero with no pair parallel. With no B short circuit there, its projective B set has ≤4 members. Each of the six distinct U_y contains a pair, and no third point. Six different projective lines then use all six pairs on exactly four B slots. Each relevant physical y is a genuine rational linear combination of exactly its two slots with nonzero coefficients, making their physical dot product rational from the norm equation. Any three of the four would have all three mutual dot products rational. Two distinct axes form a real basis of the plane; inverting their nonsingular rational Gram matrix gives rational coordinates for the third. This contradicts rational B independence. This argument uses physical dimension two essentially.
- Saturated seven: the first four near-annihilators form four separate lines through 0122 in K={first coordinate zero}. The original A indices 2,3,4 are a true ternary circuit already in K. Absence of B short circuits there forbids the four required pairs by the cap argument. Dimension four for the whole blocker is *not* used as the bound on the union of the two circuits.

### Residual pencil, then loops

In the only unsaturated loop-free possibility (m,s)=(3,2), the remaining T has one relation modulo P, with nonzero coefficients on indexed I and actual lifted right side p∈P. A near-character ν on P kills just one pencil line; subsequent extension is exactly one affine sign equation, with every off-I choice independent. At fixed k=|I|, an interior Hamming layer yields differences spanning the sum-zero direction space via swaps, since all coordinate pairs can occur as opposite signs. For k≥4 the interior counts 1,2,3 give every residue. For k=3 and p≠0 choose ν(p)≠0; for k=2 choose ν(p)=0 (one of the pencil lines is its span when p≠0); for k=1, p≠0 by no loops, and choose ν(p)≠0 (the affine hyperplane is a singleton). Therefore the differences of genuine extensions span P's dual annihilator. The common kernel is inside the pencil line, giving a B circuit of size ≤2, together with an original pencil triple. If k=3,p=0, the three I marks have exactly one relation in V and modulo P; their plane Q meets P trivially. The two opposite admissible signed evaluations on Q have a common kernel line L. Both signs of ν and both signs on Q are independent; other slots form a free complement. The four near kernels are precisely L plus each successive pencil line. In P⊕L (dimension three) use the same concurrent-line bound and the pencil's original A triple. This proof covers loops in B whenever A is loop-free.

For ≥2 loops in A the two indexed singleton circuits answer (2). For exactly one loop y it is enough to handle F\{y} with no short circuit, since any other short circuit pairs with y in dimension ≤2. Delete y, choose a true ternary basis in A and allow all sign-cube evaluations. Each of ≤2 extra forms has ≥3 nonzero slots or one gets a short circuit. For k-term support the zero proportion satisfies p₁=0 and p_{k+1}=(1−p_k)/2; p₃=1/4,p₄=3/8 and only p₄ attains 3/8 for k≥3. The union bound therefore gives good proportion >1/4 unless there are two four-forms with disjoint zero sets. To check that corner, supports meeting in ≤2 can always reach both targets with the independent remaining signs, because two signs can sum to every residue. At intersection size three, the two partial forms each vanish with probability 1/4, so some choice makes both nonzero, cancelable separately. On identical supports, up to reversing the second form and changing signs, Hamming distance 0,1,2 remains. Distance 0 or 2 allows a common zero (choose opposing signs within the flipped pair and its complement at distance 2); at distance 1 the difference gives a genuine dependence on the two extras and one basis slot. The independent replay below enumerates every normalized overlap and finds exactly the forbidden type (intersection 4, one flip). Thus the feasible signs have proportion strictly >1/4. A codimension-c linear subspace meets the cube in at most 2^{r−c} points by an injective coordinate projection, so the good signs have common annihilator of dimension ≤1. The rational support P_y has ≥2 distinct slots with no tiny circuit, hence not all can be in that line; a pivot succeeds. No assertion that one loop in the presence of other short circuits is harmless is needed.

### Result and actual outer extension

For loop-free A, failure produces one B circuit and one A circuit localized in the same actual ternary space of dimension ≤3. For loops, the disjoint indexed circuits are as above. In the simple case each has size three, and six distinct points cannot fit into one projective line of size four. They therefore comprise two distinct lines in the same projective plane. No ternary dependence has been promoted to a rational one. The two alternatives can coexist.

If the whole group G has the stated mod-three embedding and height killing F and prime to three at each outsider, extend χ linearly; of the three height translates, the sum of outside zero counts is four, so some choice has ≤1. Such an outside zero is rationally independent modulo the entire old flat. Rationally independent zeros support the actual binary map on their own generated subgroup; nonzeros map to the central third. This is full P. For the minimum high-m₃ corollary the density-five residual theorem gives exactly r=R−1, |F|=2r+3, the hereditary bound, scalar F, genuine quotient with no 3-torsion and generation by every triple, so the ambient and old ternary ranks agree. The independent-zero ternary phase on old F also gives W with zero bad winding (the signed lifts of the bad marks are all zero). For the separate scalar affine test, a scalar extension from the known old scalar witness would contradict non-W, so apply the **necessary** Γ/speed list: free 111n, free 112n with n≥2 not 3 mod 6, or Z⊕Z/2 with all heights one. For 111n, n≥2, and 112n, n≥4, the prior zero-old-winding theorem gives **W**, sufficient to contradict the genuine minimum but not asserted to give P. For all remaining types (all 1 or 1122) the direct mod-three height test gives P. These conditional deductions do not say that a short-circuit pair is a non-W witness, that a minimum exists, or that the plane is six-colorable.

### Independent runnable finite classification and diagnostics (Node.js)

This enumerates signed-sum reachability on all subsets of the projective dual points, compares with the full invertible row-map orbits, separately enumerates primal near-annihilators, and tests the cap and four-form overlap counts. The inherited outer theorems are used only at their stated interfaces.
```js
const V=(n,k=3)=>Array.from({length:k**n},(_,a)=>Array.from({length:n},(_,i)=>Math.floor(a/k**i)%k));
const id=x=>x.reduceRight((a,b)=>3*a+b,0), dot=(a,b)=>a.reduce((v,e,i)=>v+e*b[i],0)%3;
const nz=a=>a.find(x=>x!==0), canon=a=>a.map(x=>x*nz(a)%3);
const digits=s=>Array.from(s,Number);
const models=[['1'],['0111','1012'],['000111','011001','102010'],['0000111','0111000','1012012']];
for(let s=1;s<=3;s++){
  const A=V(s),P=A.filter(a=>nz(a)===1),ix=new Map(P.map((a,i)=>[id(a),i]));
  const span=(list)=>!P.some(f=>list.every(v=>dot(f,v)===0));
  const N=1<<P.length,bal=new Uint8Array(N),members=new Map();
  // Exact signed sums in F3^s. bit u denotes inclusion of the vector with encoding u.
  const reachable=new Int32Array(N); reachable[0]=1;bal[0]=1;
  const step=P.map(p=>A.map(v=>[1,2].reduce((b,t)=>b|(1<<id(v.map((c,i)=>(c+t*p[i])%3))),0)));
  for(let m=1;m<N;m++){
    let k=31-Math.clz32(m&-m),prev=reachable[m^(1<<k)],u=0;
    while(prev){let j=31-Math.clz32(prev&-prev);u|=step[k][j];prev&=prev-1;}
    reachable[m]=u;bal[m]=u&1;
    if(!bal[m]&&P.every((_,j)=>!(m&(1<<j))||bal[m^(1<<j)])&&span(P.filter((_,j)=>m&(1<<j))))members.set(m,0);
  }
  for(const rows of models.filter(M=>M.length===s)){
    const cols=Array.from({length:rows[0].length},(_,j)=>rows.map(f=>+f[j]));
    const orbit=new Set();
    for(const a of V(s,s===1?3:3**s)){ // ordered list of encoded s row vectors
      const mat=a.map(u=>A[u]);if(!span(mat))continue;
      let m=0;for(const col of cols){const p=canon(mat.map(f=>dot(f,col)));m|=1<<ix.get(id(p));}
      orbit.add(m);
    }
    for(const m of orbit){if(!members.has(m)||members.get(m))throw Error("orbit");members.set(m,1);}
    console.log("dual",s,cols.length,orbit.size);
  }
  if([...members.values()].includes(0))throw Error("unclassified");
}
for(const [rows,S] of [[models[2],['001','010','100','011','102','220']],
                       [models[3],['0001','0010','0100','0220','1000','1211','1122']]]){
 const columns=S.map(digits),A=V(S[0].length),P=A.filter(x=>nz(x)===1);
 const F=A.map(f=>columns.map(x=>dot(f,x)));
 if(new Set(F.map(id)).size!==A.length ||F.some(z=>rows.some(row=>dot(z,digits(row)))))throw Error("kernel");
 const U=columns.map((v,j)=>{const near=A.filter((f,i)=>F[i].every((h,k)=>(h===0)===(k===j)));
  return P.filter(p=>near.every(f=>dot(p,f)===0)).map(v=>v.join('')).sort();});
 if(U.some(u=>u.length!==4)||new Set(U.map(u=>u.join())).size!==S.length)throw Error("U");
 if(S.length===7&&(!U.slice(0,4).every(u=>u.includes('0122')&&u.every(p=>p[0]==='0'))||
    [0,1,2,3].some(i=>[1,2,3].reduce((z,k)=>z+columns[k][i],0)%3)))throw Error("incidence");
 console.log("planes",S.length,U.map(u=>u.join('/')).join(' '));
}
// Enumerate all five-point caps in PG(2,3), and face-by-face intersection
// of zero sets of two four-slot forms on a sign cube, up to slot flips and permutation.
const P=V(3).filter(p=>nz(p)===1);let cap=0,largest=0;
for(let m=0;m<1<<13;m++){let Q=P.filter((_,i)=>m&(1<<i));
 if(P.every(f=>Q.filter(p=>dot(f,p)===0).length<=2)){
   if(Q.length===5)cap++;largest=Math.max(largest,Q.length);
 }}
console.log("cap",cap,largest);
let empty=[];
for(let t=0;t<=4;t++)for(let h=0;h<=Math.floor(t/2);h++){
 let pairs=V(8-t,2).map(a=>a.map(z=>1+z));
 const common=pairs.filter(x=>dot(x.slice(0,4),[1,1,1,1])===0&&
  (x.slice(0,t).reduce((z,b,i)=>z+b*(i<h?2:1),0)+x.slice(4).reduce((a,b)=>a+b,0))%3===0).length;
 if(!common)empty.push([t,h]);
}
console.log("disjoint zero sets",JSON.stringify(empty));
```
Exact output:
```
dual 1 1 1
dual 2 4 1
dual 3 6 234
dual 3 7 78
planes 6 001/120/121/122 010/101/111/121 012/100/112/121 011/101/112/120 012/102/111/120 012/101/110/122
planes 7 0001/0120/0121/0122 0010/0102/0112/0122 0011/0100/0111/0122 0012/0101/0110/0122 0120/1000/1120/1210 0120/1001/1121/1211 0120/1002/1122/1212
cap 0 4
disjoint zero sets [[4,1]]
```
