# Independent Cold2 review: characteristic-three Gram specialization and the rank-three ternary blockers

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

**Verdict: PASS.** Source: `characteristic-three-gram-specialization-and-all-rank-three-ternary-blockers.md`, reviewed directly without consulting Cold1. The result is an actual nowhere-zero ternary character for planar unit menus of relation rank at most three under the stated good-reduction hypothesis. In relation rank at most two the additive version holds in every real Euclidean dimension. The application to quartet partitions uses the prior Prüfer-dilation implication as an input. No unrestricted physical Gram-ring claim follows.

## 1. Correct dependence space and obstruction reduction

Write M=Σ Z a_i. It is a finitely generated torsion-free abelian group, hence free of rank r, and M/3M has F3-dimension r. The marks span it. For S a subset of the indexed menu, the correct relation space is W_S=ker(F3^S→M/3M), so its dimension is bounded by |A|−r via zero extension. A prescribed evaluation on S is attainable exactly when it annihilates W_S: it descends to the column span and any linear functional there extends to the full vector space. Passing to the group of S alone in this statement would be erroneous.

For an inclusion-minimal impossible S, choose a basis of W_S as rows of U. A nowhere-zero assignment is exactly a signed sum of the columns of U equal to zero in F3^s. With the i-th condition relaxed, a solution must use y_i=0, for otherwise it was already a solution. Thus allowing one coordinate to vanish is equivalent, here, to deleting its column in the signed-sum test. A zero column cannot occur, since it can always be assigned a sign without changing a relaxed solution. If two columns lie on the same nonzero line, then the pair with both coefficients nonzero attains every possible element of that line (in F3, 1+1, 1−1 and −1−1 are all the residues). Replace their joint contribution in a relaxed solution without changing any other coordinate. Hence there are no proportional columns. Orientation changes absorb column signs, and row changes act by GL_s(3). Row rank zero gives no obstruction.

## 2. Independent complete classification and use of the certificate

I executed the author’s full §6 body without editing it, except to capture stdout. It tested all masks using signed-sum dynamic programming and orbit closure by elementary operations. I independently enumerated all ternary coefficient words on the full projective list: mark a support exactly when some word with that support has zero sum. This checks in a single enumeration all supports of sign assignments, including the empty one. For each full-rank candidate support m I required it not to be marked and every single-bit deletion to be marked. Rank was tested by Gaussian elimination, rather than the author’s dual-normal test. I enumerated every invertible linear map by its ordered independent column basis and applied it directly to the claimed representatives, rather than using the author’s group generators. I compared entire sets of masks and checked they were disjoint.

| s | subset masks tested | invertible linear maps | labeled minimal masks | representative : number of columns : orbit size |
|---|---:|---:|---:|---|
| 1 | 2 | 2 | 1 | 1 : 1 : 1 |
| 2 | 16 | 48 | 1 | 15 : 4 : 1 |
| 3 | 8,192 | 11,232 | 312 | 187 : 6 : 234; 127 : 7 : 78 |

The labels above use lexicographic residues, first nonzero coefficient one. For rank three the actual six columns are e3,e2,e2−e3,e1,e1+e3,e1+e2; the seven are e3,e2,e2+e3,e2−e3,e1,e1+e3,e1−e3. This is an exhaustive finite ingredient of the proof. The general characterization by signs and the minimality reduction explain why classification of these bounded lists addresses all r; no sample of planar inputs or sampling of Gram matrices suffices on its own.

## 3. Specialization and the geometric contradictions

For the actual subring R=Z[〈a_i,a_j〉] of ℝ containing 1, the ideal (3) is proper iff 1/3 is absent: an inverse of 3, if it exists, equals that real number. A maximal ideal containing (3) has nonzero residue field k of characteristic three. This does not suppose a homomorphism to F3 or a real ordering on k. In a Z-basis of M, the physical Gram matrix entries are integer linear combinations of the original Gram entries. Its real rank ≤2 implies each 3×3 minor vanishes literally in the true ring, hence also in k. The quotient L of M⊗k by the radical of this reduced form is a nondegenerate symmetric space of dimension ≤2. Mark squares are still one in L. The integer lift of any row of W_S gives a vector in 3M, hence its image in M⊗k and L is zero. One does **not** need an integral zero relation supported inside S. Reversing any signed mark along with its U column preserves the relations and its unit norm.

For unit x,y,z with x+y+z=0 in L, squaring gives B(x,y)=1 in characteristic three. Then y−x belongs to x-perp and has norm zero. The unit line kx splits off nondegenerately; its complement is nondegenerate of dimension zero or one, hence has no nonzero isotropic vector over any field of this characteristic. Therefore y=x and z=−2x=x. This remains true even if the full binary form is split.

The rank-one blocker gives x_1=0. In rank two, x_2+x_3+x_4=0 forces x_3=x_4; x_1+x_3−x_4=0 contradicts the unit norm of x_1. With six columns the two unit triples (4,5,6) and (2,3,6) imply x_5=x_3, inconsistent with x_1−x_3+x_5=0. With seven columns the triples (2,3,4) and (5,6,7) force x_3=x_4 and x_6=x_7, leaving x_1=0 in the third row. Thus all possible projective obstructions contradict specialization, yielding an actual character on M itself.

## 4. Additive strengthening and boundary examples

Let L_add=Σ Z|x|² for x∈M. It is generated by the basis norms and the integer polarizations 2〈b_i,b_j〉; these belong to the additive norm group by expanding |b_i+b_j|². For nonempty unit marks 1∈L_add. Absence of 1/3 means the residue of 1 in L_add/3L_add is nonzero, so choose λ to F3 with λ(1)=1. Because |x+3y|²−|x|²=3(2〈x,y〉+3|y|²) belongs to 3L_add, Q(x mod 3M)=λ(|x|²) is well-defined on V. The additive λ preserves the integer parallelogram identity and Q of each actual axis is one. Rank one would force Q(0)=1. Rank two would require Q(v_3−v_4)+Q(v_3+v_4)=1+1 and simultaneously 2Q(v_3)+2Q(v_4)=4, impossible modulo three. No radical quotient or dimension-two geometry is used here. This strengthening reaches all coranks ≤2 and no arbitrary higher corank. L_add lies in the physical Gram ring; excluding 1/3 from L_add is consequently no stronger than excluding it from the whole ring.

For a=(1,0), b=(17/18,√35/18), |b|²=(289+35)/324=1 and |a−b|²=1/9. The third direction v=3(a−b) is indeed unit and zero mod 3M, hence obstructs a ternary character. Their ring contains 1/18=1−〈a,b〉 and thus 1/3. Removing v leaves a,b independent, so a ternary character exists despite the same ring membership. These examples separate sufficient and necessary conditions, not P from non-P on entire geometric configurations.

In the quartet corollary, the character is constructed on the true central side A only. Assuming the previously established Prüfer-dilation result for the four external heights nonzero modulo three in the eligible partition, this supplies full P. It is not an assertion that every character on M extends ternarily to all of G. The proofs do not exclude arbitrary relation rank, assert that every Gram ring admits a characteristic-three specialization, or resolve the plane. I found no blocking error.

## Appendix: independent exact projective classification (plain JavaScript)

```js
function enumGram(s, reps){
const q=3**s;
const un=v=>Array.from({length:s},(_,i)=>Math.floor(v/3**(s-i-1))%3);
const pk=v=>v.reduce((t,z)=>3*t+z,0);
const vec=Array.from({length:q},(_,i)=>un(i)),pl=vec.filter(v=>v.find(t=>t!==0)===1);
const norm=v=>{let a=v.find(t=>t!==0);return pk(v.map(x=>x*a%3))};
const idx=new Map(pl.map((v,i)=>[pk(v),i]));
const shift=pl.map(v=>vec.map(w=>[1,2].map(k=>pk(w.map((x,i)=>(x+k*v[i])%3)))));
const z=new Uint8Array(2**pl.length);
function walk(p,mask,sum){if(p===pl.length){if(sum===0)z[mask]=1;return}walk(p+1,mask,sum);walk(p+1,mask|(1<<p),shift[p][sum][0]);walk(p+1,mask|(1<<p),shift[p][sum][1]);}walk(0,0,0);
function dim(vs){let rows=vs.map(v=>v.slice()),rank=0;for(let j=0;j<s;j++){let piv=rows.findIndex((v,i)=>i>=rank&&v[j]!==0);if(piv<0)continue;[rows[rank],rows[piv]]=[rows[piv],rows[rank]];let p=rows[rank];for(let r=rank+1;r<rows.length;r++){let v=rows[r],c=v[j]*p[j]%3;for(let k=j;k<s;k++)v[k]=(v[k]+6-c*p[k])%3}rank++;}return rank;}
const bad=new Set();
for(let m=1;m<z.length;m++){if(z[m])continue;let J=pl.map((v,i)=>(m>>i)&1?[v,i]:null).filter(Boolean);if(dim(J.map(([v])=>v))===s&&J.every(([,i])=>z[m^(1<<i)]))bad.add(m);}
const orb=reps.map(()=>new Set());let mats=0;
function matrices(bs){if(bs.length===s){mats++;const perm=pl.map(v=>idx.get(norm(v.map((x,j)=>bs.reduce((a,b,i)=>a+b[j]*v[i],0)%3))));for(let i=0;i<reps.length;i++){let n=0;for(let j=0;j<pl.length;j++)if(reps[i]>>j&1)n|=1<<perm[j];orb[i].add(n)}return}for(const v of vec.slice(1))if(dim([...bs,v])>bs.length)matrices([...bs,v]);}matrices([]);
let u=new Set(orb.flatMap(o=>[...o]));if(u.size!==bad.size||[...bad].some(m=>!u.has(m))||orb.reduce((a,o)=>a+o.size,0)!==u.size)throw Error('orbit mismatch');
return {masks:z.length,mats,bad:bad.size,types:orb.map((o,i)=>({rep:reps[i],length:pl.filter((v,j)=>reps[i]>>j&1).length,orbit:o.size}))};}
for(let s=1;s<=3;s++) console.log(enumGram(s,[[],[1],[15],[187,127]][s]));
```

