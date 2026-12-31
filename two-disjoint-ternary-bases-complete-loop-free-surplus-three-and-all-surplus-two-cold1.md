# Cold1 independent review: two disjoint true ternary bases at surplus at most three

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Decision: PASS for the theorem exactly as stated.** I read the full frozen 106-line manuscript, including its certificate. I also read both comparison manuscripts, on true basis pivots for saturated ternary blockers and on characteristic-three Gram specialization/rank-three blockers. The latter two confirm the established meaning of an intrinsic binary side and the provenance of the saturated classification. Their additional Gram-ring, minimality, quotient, or extremality hypotheses are not needed in the new theorem and were not used to certify it here.

## 1. Certified scope and reduction

Let H be the integer span of a finite physical list F of distinct unoriented planar unit axes, r its rational rank and V=H/3H. Assume F contains two disjoint V bases and has 2r+m marks. For m=0,1,2, or m=3 with no zero mark in V, there is a genuine character of V whose full set of indexed zero marks is rationally independent. The qualifier for m=3 concerns the true residue of each actual mark, not arbitrary formal coordinates. For m≤2 loops are permitted. There is no implicit preassigned old partition to preserve.

H is free of finite rank. A V basis B of actual marks has determinant nonzero mod 3 in any integral H basis, so is a rational basis as well. Its complement A contains the other V basis, hence spans V. Thus the entire A dependency kernel has dimension m, and the true kernel on S⊂A embeds by extending rows by zero. B is not asserted to be an integer basis of H. A true rational B-coordinate row of any y∈A has at least two nonzero entries: a unit parallel to a B vector as a real vector equals that B unit up to sign and would repeat its unoriented axis. In particular this statement does not read the support of y off its residues.

For any near-character, the zero B marks project to zero on any slots where the character is nonzero. If the exceptional rationally independent A rows have a nonsingular minor on such slots, projection to that minor kills all the zero B marks but is injective on the span of the exceptional A marks. This proves independence of the union by first killing their coefficients and then using B independence. The single-row pivot is its one-column instance. If A alone has no obstruction no pivot is necessary.

## 2. Minimal obstructions, finite data and saturation

The attainable evaluations on S are the annihilator of its entire true dependency space and hence exactly the restrictions of characters on V. Minimality with respect to the requirements of being nonzero implies that relaxing any one requirement gives a feasible tuple, necessarily zero in that slot. A zero dependency-matrix column could freely be signed; proportional columns could be replaced by two nonzero signs with their prescribed net contribution, since nonzero+nonzero ranges over all of F3 even after nonzero coefficient rescaling. Both are impossible in a minimal obstruction. Thus the obstruction search is correctly over projective *dependency* columns, not over the marked residues themselves. A rank-zero kernel cannot obstruct.

My independent exhaustive counts and code are below. All four displayed orbit representatives are correct. The singleton is a loop. For the 4-point matrix the two free evaluations, say a,b on its last two marks, give the forms a,b,−a−b,−a+b up to signs, precisely the four different lines in a plane. On the 6- and 7-point examples the evaluation-space dimensions are 3 and 4, and the feasible near-evaluation spans at every omitted position have dimensions 1 and 2 respectively. Thus the common annihilator dimensions are two in both cases.

If the dependency dimension on the chosen S already equals m, all A\S residues are independent modulo span(S) and supply a complementary space with independent sign choices. Differences varying a single such sign span its coordinate dual. Hence the global common annihilator at y is exactly the local one inside span(S). Distinct y give distinct annihilators, since v(z) is annihilated by every near-character for z and by none for y≠z. Failed pivots would put every indexed true B support slot of y in its annihilator. A line cannot contain two of an independent B family; in the plane-annihilator cases failure would make six distinct coordinate planes among ≤3 B columns, or seven among ≤4 B columns. These maxima are three and six planes. No independence of the support reduction of y is inferred. These cleanly recover the earlier saturated result under the new two-base hypothesis. The loop-free unsaturated case can only be s=2,m=3: s=1 would be a loop.

## 3. The unsaturated rank-two pencil

There is exactly one relation in the quotient V/P on T=A\S, since these columns span that quotient and |T|−dim(V/P)=1. Lifting its support K gives an identity with value p∈P in V. Specifying a character on P and T is equivalent to satisfying this single affine relation on T values. Off-K values are free; no corresponding rational identity is required. Rescale each K evaluation by its coefficient ±1.

For k coordinates with j negative signs, the sum is k−2j. At an interior weight achieving the specified residue, any two fixed positions can be made opposite then swapped, producing a nonzero multiple of the corresponding coordinate difference. These differences span the whole homogeneous sum-zero hyperplane, including when 3 divides k. For k≥4 the three interior weights 1,2,3 give all target residues. For k=3 the two interior weights give both nonzero targets; for zero the two constant tuples span just one line. For k=2 the interior weight gives zero; other targets are singletons. For k=1 a nonzero target gives its unique assignment and the difference space has the required dimension zero.

For each desired y the pencil near-restriction is a nonzero functional ν with kernel the y line. If the positive sign fiber at target ν(p) has the full affine hyperplane, differences among its extensions at fixed ν span all of P-perp: this follows by identifying the homogeneous full T evaluations with the unique-relation hyperplane on T, using the independent off-K coordinates. The common annihilator is then contained in P and equals ker ν there. Thus a true B slot of the size-at-least-two support escapes it. For k≥4 this is true for every y; for k=3,p≠0 use a line other than the line of p; for k=2 take the line of p, or any line for p=0; for k=1, p cannot vanish in a loop-free list, and take a line other than the line of p. All selections are possible among the four actual pencil lines.

For k=3,p=0, the three K residues satisfy one intrinsic relation and have rank two modulo P. Their actual residue span Q therefore has dimension exactly two, with Q∩P=0. Off-K slots supply the remaining direct complement. The two all-nonzero choices on Q are opposite along one nonzero dual line, sharing an annihilator line L0. Their signs can be chosen independently of either sign on the pencil. Subtraction of opposite choices isolates twice each summand even in characteristic three, and independent off-K sign changes see the full complement. Hence U_y=ker ν⊕L0, exactly. The four distinct planes belong to the same 3-space P⊕L0. An independent B family in that space has at most three members, generating at most three coordinate planes, contradicting failure of all four pivots. This is the needed control of hidden planes; merely bounding the dimension of four unrelated planes would not suffice.

## 4. Actual loops and the two-loop norm step

Loops cannot occur in B; each loop in A gives an independent coordinate kernel row, so their number is ≤m. With exactly one loop and m=1, A minus the loop is a V basis. Its all-sign evaluations span the dual. With exactly one loop and m=2, removing it leaves a spanning family with one homogeneous relation, of support at least two. By the sign lemma and free off-support values the common annihilator is zero except for support three, where it is a single line in the rank-two relation block. In either event some B slot of the actual loop's true rational support escapes the common annihilator. This proves the single pivot without treating the loop as a zero rational vector.

With two loops y,z and m=2 the complement is exactly the two genuinely disjoint entire bases B,D. The physical y,z are rationally independent: rational dependence of two units implies equality up to sign. For a B form of support k in D coordinates the fraction of all D sign assignments giving zero obeys p1=0, p(k+1)=(1−p(k))/2. Thus only support two attains 1/2. Two form zero sets can cover the cube only at equality for both and with disjoint sets. On two different supports of size two, their zero conditions are prescribed sign ratios on two distinct edges; a length-two path or two disjoint edges always admits both. On the same support the complementary ratios yield, up to sign, u+v and u−v. Each indexed B form has at most one partner since B contains no proportional residues. The resulting bad-pair graph really is a matching, not just a sparse graph.

If both joint pivots failed, start with the B-coordinate matrix of y,z over Q. Any nonsingular pair of its columns must be in the matching. Given a nonsingular pair, any other nonzero column makes a second nonsingular pair with at least one of the first two slots, violating that matching property. Thus precisely these two slots carry the rows, and their rational plane W is span_Q(y,z). The symmetric argument in D gives two actual D slots spanning the same rational W. It remains important to recover *which slots*: an integral H-basis matrix for B has determinant not divisible by three. Its inverse has entries in the local ring Z_(3), so B coordinates of every h∈H are 3-integral and reduce to its actual V coordinates. The residues of W∩H are therefore in the B pair's residue plane. For a bad pair that plane is the span of the two D diagonal-support slots u,v, because their coefficient matrix has determinant ±2, a unit mod 3. D independence makes these the only possible D slots in that plane. Hence u,v, not just two formal lifts of equal residue, actually lie in W.

Write u=s b+t c there. Both coefficients in Z_(3) are units by the inverse complementary-diagonal matrix mod 3 (each inverse entry is nonzero). The three actual unit norms give <b,c>=(1−s²−t²)/(2st)∈Z_(3). This controls the actual Gram entry even though the ambient rational rank can exceed two. As y∈3H and y∈W, its two B coordinates are in 3 Z_(3). Its true squared norm, computed in the resulting 3-integral Gram form, belongs to 9 Z_(3), whereas it equals 1. This is the required contradiction. A claim that residues alone identify the rational W would not establish it; the proof does not make such a claim. It does not assume a globally good reduction of the Gram ring.

## 5. Quartet, interpretation and exclusions

If H/3H injects naturally into G/3G, extend the actual old character linearly. The integer height h vanishes on H and gives a well-defined homogeneous mod-three character on G. Each of the four exterior marks with nonzero height mod three is zero for exactly one of the three shifts. Since four zeros are distributed over three shifts counted with multiplicity, some one shift has at most one exterior zero. A lone exterior zero is outside span_Q H by its nonzero integer height; the entire old-plus-new zero list stays rationally independent. Assigning one to each such generator defines a character on their actual integer span with values in Z/2 (equivalently, every integer relation there has even coefficient sum). All remaining marks have image 1/3 or 2/3 in the circle. This is full P under the stated definition, not merely W. The binary character need not extend to G or even H. No scalar six-phase certificate is supplied or required.

The old result needs the two actual mod-three bases, not merely two rational bases; m=3 with loops, failure of packing, other quartet height patterns or failed natural injection are not covered by this proof. It establishes neither a generic extremal-packing condition nor ordinary six-colorability of the plane. It proves a new unsaturated closure relative to the earlier saturated paper, with full coverage of the old hypotheses at the stated surpluses.

## 6. Independently reproduced finite data and executable checker

I ran the author's stand-alone checker as a secondary replay: its four outputs were (1,1,1,0), (2,4,1,1111), (3,6,234,111111), (3,7,78,2222222), with no classification failure. My independent check below instead uses finite Fourier counting: for a character indexed by w, each projective column contributes 2 if orthogonal and −1 otherwise to the product of the sums over the two signs. Averaging the product over all w gives the exact number of zero signed sums. This avoids the author's attainable-sum recursion. I enumerated every matrix, filtering directly for invertibility, rather than propagating generator orbits; near ranks use row elimination on directly enumerated ternary evaluation vectors.

Results: of 2, 16, and 8192 masks, 1, 11, and 8035 spanned. The spanning minimally obstructed masks numbered 1, 1, and 312. Their disjoint full linear-group orbits had sizes 1, 1, 234 (six marks), 78 (seven marks); GL sizes were 2, 48, 11232. The number/rank of near vectors per omitted coordinate was always (1,0), (2,1), (2,1), (4,2), respectively. Direct affine dimensions for targets 0,1,2 were (absent,0,0) at k=1, (1,0,0) at k=2, (1,2,2) at k=3, and (k−1,k−1,k−1) for k=4 through 8. Enumerating all pairs of distinct projective forms in dimensions 1,…,5 gave 0,1,3,6,10 disjoint bad pairs with precisely twice as many participating vertices.

The additional pencil cross-check uses one genuinely independent off-support slot, normalized coefficients, and each of the nine p values (except the single forbidden loop at k=1). For k=1,p≠0 the sorted common-annihilator dimensions per y are 1,1,1,3, where the dimension-three entry is the full fixture space from an empty near-character family. At k=2 they are 1,1,1,1 for p=0 and 1,2,2,2 otherwise. At k=3 they are 2,2,2,2 for p=0 and 1,1,1,2 otherwise; for p=0 the four planes are separately verified distinct, with total span of dimension three. At k=4,5 every entry for every p is one. These finite replay checks supplement, not replace, the arguments covering every k and arbitrary rank.

Reproduce with package-free JavaScript (run as one file with Node):

```js
const print = console.log;
const tr = (q,n) => Array.from({length:n},(_,i)=>Math.floor(q/3**i)%3);
const key = v => v.join('');
const dp = (v,w) => v.reduce((a,x,i)=>a+x*w[i],0)%3;
const vs = n => Array.from({length:3**n},(_,q)=>tr(q,n));
const P = n=>vs(n).filter(v=>v.find(x=>x)!==undefined&&v.find(x=>x)===1);
const norm = v=>v.map(x=>x*v.find(Boolean)%3);
const rank = X=>{
  let A=X.map(x=>x.slice()), r=0;
  if(!A.length)return 0;
  for(let j=0;j<A[0].length;j++){
    let k=A.findIndex((v,i)=>i>=r&&v[j]);
    if(k<0)continue;
    [A[k],A[r]]=[A[r],A[k]];let t=A[r][j];A[r]=A[r].map(x=>x*t%3);
    for(k=r+1;k<A.length;k++){t=A[k][j];A[k]=A[k].map((x,i)=>(x+(3-t)*A[r][i])%3)}
    ++r;
  }
  return r;
};
const examples = [ ['1'], ['0111','1012'], ['000111','011001','102010'], ['0000111','0111000','1012012'] ];
for(let s=1;s<=3;s++){
  const proj=P(s),v=vs(s),J=new Map(proj.map((a,i)=>[key(a),i]));
  const count=[]; const obs=new Set();const lim=1<<proj.length;let ns=0;
  for(let m=0;m<lim;m++){
    const X=proj.filter((_,i)=>m>>i&1);
    count[m]=v.reduce((a,w)=>{
      let h=X.filter(p=>dp(p,w)).length;
      return a+(h%2?-1:1)*2**(X.length-h);
    },0)/3**s;
    if(!Number.isInteger(count[m])||count[m]<0)throw Error('count');
    if(rank(X)!==s)continue;ns++;
    if(count[m]===0&&proj.every((_,i)=>!(m>>i&1)||count[m^(1<<i)]>0))obs.add(m);
  }
  print('rank',s,'subsets',lim,'spanning',ns,'minimal',obs.size);
  for(const R of examples.filter(R=>R.length===s)){
    const n=R[0].length,X=Array.from({length:n},(_,i)=>R.map(row=>+row[i]));
    const O=new Set();let gl=0;
    for(let a=0;a<3**(s*s);a++){
      let w=tr(a,s*s),M=Array.from({length:s},(_,i)=>w.slice(s*i,s*i+s));
      if(rank(M)!==s)continue;gl++;
      const m=X.reduce((m,x)=>m|1<<J.get(key(norm(M.map(row=>dp(row,x))))),0);
      O.add(m);
    }
    for(const m of O)if(!obs.delete(m))throw Error('wrong orbit');
    const near=[];for(let j=0;j<n;j++){
      const Z=vs(n).filter(z=>!z[j]&&z.every((a,i)=>a||i===j)&&R.every(row=>!dp(z,[...row].map(Number))));
      near.push([Z.length,rank(Z)]);
    }
    print('orbit',s,n,gl,O.size,near);
  }
  if(obs.size)throw Error('missing orbit');
}
for(let k=1;k<=8;k++){
  const signed=vs(k).filter(a=>a.every(Boolean));
  const row=[0,1,2].map(l=>{
    const X=signed.filter(v=>v.reduce((a,b)=>a+b,0)%3===l);
    return X.length?rank(X.map(x=>x.map((t,i)=>(3+t-X[0][i])%3))):-1;
  });
  print('affine',k,row);
}
for(let d=1;d<=5;d++){
  const proj=P(d),X=vs(d).filter(a=>a.every(Boolean)),bad=[];
  for(let i=0;i<proj.length;i++)for(let j=0;j<i;j++){
    const a=proj[i],b=proj[j],I=a.flatMap((v,k)=>v?[k]:[]),J=b.flatMap((v,k)=>v?[k]:[]);
    const nojoint=!X.some(x=>dp(a,x)&&dp(b,x));
    if(nojoint!==(I.length===2&&key(I)===key(J)))throw Error('bad pairs');
    if(nojoint)bad.push([i,j]);
  }
  print('badpairs',d,bad.length,new Set(bad.flat()).size);
}
for(let k=1;k<=5;k++){
  const d=k+2,V=vs(d),unit=i=>Array.from({length:d},(_,j)=>+(j===i));
  const lines=P(2).map(a=>a.concat(Array(d-2).fill(0)));
  let sizes={};
  for(const p of vs(2)){
    if(k===1&&p.every(x=>x===0))continue;
    const last=p.concat(Array(k-1).fill(2),[0]);
    const T=Array.from({length:k-1},(_,i)=>unit(i+2)).concat([last,unit(d-1)]);
    const hv=[];
    const dims=lines.map((y,j)=>{
      const N=V.filter(w=>!dp(w,y)&&lines.every((v,i)=>i===j||dp(w,v))&&T.every(v=>dp(w,v)));
      const U=V.filter(x=>N.every(w=>!dp(w,x)));
      hv.push(U);return rank(U);
    });
    const label=p.some(Boolean)?'nonzero':'zero',stat=label+':'+dims.slice().sort().join(',');
    sizes[stat]=(sizes[stat]||0)+1;
    if(k===3&&label==='zero'){
      if(new Set(hv.map(U=>U.map(key).join('/'))).size!==4||rank(hv.flat())!==3)throw Error('hidden spaces');
    }else if(!dims.includes(1))throw Error('no line');
  }
  print('pencil K',k,sizes);
}
```
