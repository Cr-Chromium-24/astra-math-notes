# Independent Cold2 audit: zero ternary loops, binary rank two, exact phase-profile certificate and genuine Z⊕Z/2 quotient

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

31 December 2026 UTC. Author frozen mixed-relative-qone-zero-ternary-loops-binary-ranktwo-exact-phase-certificate.md, 26,127 bytes / 239 lines. Read exact source, no other review. Independently reconstructed actual W and relative group equations, exact category partition, all linear pruning and event-combination scope, and final actual torsion/mismatch conclusions. **PASS, no necessary mathematical correction.** I extracted BOTH author embedded JS blocks verbatim from exact source and actually executed each unchanged (in a JavaScript runtime, console captured only). Every declared output/count reproduced. I additionally wrote and executed a DIFFERENT independent exact BigInt rational-matrix verifier, directly eliminating 4 z variables from 8-variable equations (not the author's spanning forest), and separately solving the scalar augmented 5-column systems (not author's integer graph propagation), independently enumerating each event's 12^3 profiles. It reproduced all counts, final row-spaces and scalar 54-survivor half mismatches. Complete code/output evidence below. This is an actual mathematical finite category elimination, not a finite frequency/axis/rank search.

## 1. Actual group, signed normalization and true necessary equations

Use prior reviewed genuine density-five minimum non-W reduction: D inclusion-minimum without W, actual G=<D> free, maximal nonspanning density3 F of codimension1 containing actual zero-old-winding W core, H=<F>, E four with all rational projections nonzero. True Gamma=G/H finitely generated rank1, no 3-primary torsion from actual injection H/3H→G/3G; relative mod3 dimension1 and all E residues nonzero in current subcase. Relative binary dimension<=2 actual earlier bound, here rank2 except supplementary rank1 test. Zero relative mod3 iff coefficient k divisible3 because finite torsion prime-to3, so orient each original outside axis separately to get actual free coefficient k_i≡1 mod3. This may be negative (e.g. reverse coefficient originally 2 mod3); signs and W parity preserved under inversion with actual relation coeff signs flipped and signed lift negated; C sign-invariant. No requirement all k positive until final. Identification of rank-one quotient with Z fixed; all k nonzero and gcd(|k_i|)=1 because true E classes generate Gamma. Define u_i=1/k_i rational nonzero; integral at3 and reduction u_i=1 modulo3 even if negative. No bound on magnitude or denominator other than prime-to3.

Fix actual zero-winding W phase psi_H on H. Old noncentral genuine B0 small signed real lifts r_b define Q-linear ell on V_bad because zero winding on all actual old integer relations implies same for rationals by clearing denominators. On H_bad genuine integral subgroup psi_H=ell mod1. Extend ell arbitrarily to V_D solely coordinates; real mismatch on actual V_bad intrinsic. Old W ⇒ old zero-winding relation even. If any genuine extension has ≥3 outside central, at most one outside bad with nonzero projected coefficient, so every actual bad relation old, hence W. Thus hypothetical failure never allows such extension.

When exactly two outside new bad i,j, noW gives true actual integer odd-coefficient-sum zero-real-winding relation using both nonzero outside coefficients (all old impossible by W and single bad cannot project zero). Projection n_i k_i+n_j k_j=0, so e_i/k_i−e_j/k_j∈V_bad. Subtracting actual real ell on relation cancels old lifts, gives (r_i−ell_i)u_i=(r_j−ell_j)u_j, even if actual coefficients large nonprimitive due torsion/index. This is necessary only; no assertion equations enough to create actual odd relation. Negative k allowed in derivation.

Fix any extension. Genuine Gamma/2Gamma binary functions and Gamma/3Gamma ternary function shifts added as characters on Gamma, hence preserving H. Rank2 coordinates v_i∈F2² numeric mask0,1,2,3, b elements all4 give popcount(b&v_i) mod2. All actual ternary columns normalized1, all 3 third shifts common g/3. Apply combined b/2+g/3 to actual extensions; valid simultaneously even quotient torsion (sum of genuine characters), no CRT saturation. Extra rank1 test duplicate binary bit enumerates all true function evals twice, adds only repeated necessary equations. Free t character annihilates actual torsion preserving H; each individual phi_i=c_i+k_i t sweeps circle for nonzero signed integer k_i.

## 2. EXACT categories, signed lift equations, homogeneous necessary rows

Take initial phases in [0,1). Twelve categories: even p=0,2,4,6,8,10 exact p/12; odd p=1,3,5,7,9,11 strict interval ((p−1)/12,(p+1)/12). This disjoint partition exhaustive, last odd interval ends at1 excluded, 0 exact case. Write actual phase p_i/12+d_i, d_i=0 if even, |d_i|<1/12 if odd. All applied shifts sum integer multiples of1/6; map exact grid endpoints to exact grid, open sixth-interval to another open sixth-interval with same d_i under representative wrapping by integer. Center C=[4/12,8/12] endpoints even included. For state b,g numerator n_i=(p_i+6 parity(b&v_i)+4g) mod12, center iff 4≤n_i≤8, bad otherwise. For odd n, whole interval never straddles either endpoint or signed lift wrap (n=1 gives true positive in (0,1/6), n=11 negative lift in (−1/6,0), etc); at even n actual phase exactly grid. Thus exact real signed bad lift = rrep_i/12+d_i with rrep=n if n<4, n−12 if n>8. This handles all boundaries and possibly irrational initial constants; representative midpoint not an approximation.

For every state with <2 bad contradiction W; with exactly2 bad actual necessary equality implies, defining z_i=12(d_i−ell_i)u_i,
 z_j−z_i = rrep_i u_i−rrep_j u_j.
Use ALL such equations, including parallel repeated edges from shifts. States >2 bad yield no equation because pair necessity requires exactly2 (safe weaker test). Unknowns z_i real, u_i unrestricted rational as above. Each directed edge i→j has formal row d_ij=rrep_i e_i^*−rrep_j e_j^*, reverse negative. Author spanning forest P roots0 and P_j=P_i+d_ij; if actual z,u solution then for each comp z_j−z_root=P_j·u and every additional edge gives (P_i+d_ij−P_j)·u=0. This generates all necessary eliminated equations in u (indeed consistency iff cycle rows zero for fixed u), including multiple edges of same pair, no assumption actual vector lattice relation equals a formal row. Real z allowed, ell specific; these rows are weaker necessary conditions, safe elimination. 

Canonical integer RREF routine: normalize each integer row by gcd and leading sign. For each pivot column find nonzero unprocessed row, swap, eliminate from all other rows using p=A_i[c]/g,q=A_k[c]/g where g gcd of signed pivot entries, replace A_k by p A_k−q A_i, then primitive normalize. This preserves rational row span, exact BigInt, earlier pivot columns stay zero in new pivot and row operations on old pivot rows preserve their earlier pivots (possibly rescale). At end pivot rows ordered by pivot columns, each pivot sole nonzero in its column, leading positive primitive integer row = unique rational RREF row scaled to primitive. Zero trailing rows removed. BigInt gcd handles negative remainders (base returns abs); all nonzero operations exact. Dedup key canonical as claimed. Necessary prunes: any integer row supported on one coordinate forces u_i=0 forbidden; sum coefficients not divisible3 forces row dot u reduction nonzero in F3 since each u integral-at3 and ≡1. Dividing row by gcd or normalizing is legitimate exact rational equation, primitive integer row still required; reducing exact rational equality with denominators prime-to3 valid. Not claiming converses or full feasibility of row space, so weaker pruning sound.

For each event i phase exactly0 attainable by genuine nonzero free coefficient, independent of other actual phase offsets; representative p_i=0 exactly, not arbitrary nearest midpoint. For fixed actual u_i=1/k_i, each event yields some actual 12-category profile surviving all necessary tests; if for any event no profiles, impossible. Thus u lies in at least one candidate kernel for EACH of four event sets EV_i. Combining all candidates via union row span (intersection of kernels), canonicalizing and pruning same necessary conditions retains every possible actual u. No simultaneous arbitrary event phase assignments assumed; each event separately genuinely reachable from same psi_H preserving actual torsion, u unchanged. Enumeration may allow event profiles that could not coexist physically; that only weakens necessity, never false exclusion. This is why unbounded coefficients still covered.

Rank2 binary patterns: GL2(F2) permutes all 3 nonzero projective vectors (S3). At least two distinct nonzero columns to span. Count zeros: 2 zeros leaves two distinct ⇒(0,0,1,2); 1 zero leaves nonzero types multiplicity2+1 or 1+1+1 ⇒(0,1,1,2),(0,1,2,3); no zeros multiplicity3+1,2+2,2+1+1 ⇒(1,1,1,2),(1,1,2,2),(1,1,2,3). Three+ zeros impossible rank2. Canonical labels via GL or permuting four indices, genuine phase independence in finite classification. Supplementary rank1 exactly three zeros pattern (0,0,0,1), second bit duplicates actual states. No assumption binary column independence as rational directions.

## 3. Actual replay of BOTH exact source JS and independent matrix re-enumeration

I retrieved the exact frozen author text from its given path and extracted its fenced blocks via /```javascript\n([\s\S]*?)\n```/g. Exactly two scripts extracted; first 2,744 chars / 94 lines and second 1,354 chars / 41 lines (fence omitted). Executed each original source string unchanged in a JavaScript runtime with new Function("console", extractedString)({log:(...a)=>logs.push(a.join(" "))}), then parsed the authors' JSON log. No edits, no substitution, no external interpreter/network. Exact output of script1 (normalized whitespace of JSON only):
[
  {
    "cols": [
      0,
      0,
      1,
      2
    ],
    "profileCounts": [
      0,
      0,
      0,
      0
    ],
    "eventSpaces": [
      0,
      0,
      0,
      0
    ],
    "successive": [
      0,
      0,
      0,
      0
    ],
    "remaining": []
  },
  {
    "cols": [
      0,
      1,
      1,
      2
    ],
    "profileCounts": [
      0,
      0,
      0,
      0
    ],
    "eventSpaces": [
      0,
      0,
      0,
      0
    ],
    "successive": [
      0,
      0,
      0,
      0
    ],
    "remaining": []
  },
  {
    "cols": [
      0,
      1,
      2,
      3
    ],
    "profileCounts": [
      0,
      6,
      6,
      6
    ],
    "eventSpaces": [
      0,
      1,
      1,
      1
    ],
    "successive": [
      0,
      0,
      0,
      0
    ],
    "remaining": []
  },
  {
    "cols": [
      1,
      1,
      1,
      2
    ],
    "profileCounts": [
      0,
      0,
      0,
      0
    ],
    "eventSpaces": [
      0,
      0,
      0,
      0
    ],
    "successive": [
      0,
      0,
      0,
      0
    ],
    "remaining": []
  },
  {
    "cols": [
      1,
      1,
      2,
      2
    ],
    "profileCounts": [
      84,
      84,
      84,
      84
    ],
    "eventSpaces": [
      6,
      6,
      6,
      6
    ],
    "successive": [
      6,
      6,
      2,
      1
    ],
    "remaining": [
      "1,0,0,-1;0,1,0,-1;0,0,1,-1"
    ]
  },
  {
    "cols": [
      1,
      1,
      2,
      3
    ],
    "profileCounts": [
      8,
      8,
      0,
      0
    ],
    "eventSpaces": [
      2,
      2,
      0,
      0
    ],
    "successive": [
      2,
      0,
      0,
      0
    ],
    "remaining": []
  },
  {
    "cols": [
      0,
      0,
      0,
      1
    ],
    "profileCounts": [
      0,
      0,
      0,
      162
    ],
    "eventSpaces": [
      0,
      0,
      0,
      1
    ],
    "successive": [
      0,
      0,
      0,
      0
    ],
    "remaining": []
  }
]
Exact output of script2:
{
  "count": 54,
  "edgeMasks": [
    "0,2;0,3;1,2;1,3"
  ],
  "mismatches": [
    "6,6"
  ],
  "violations": []
}

Every profileCounts/eventSpaces/successive count matches manuscript; unique rank2 surviving final row-space for [1,1,2,2] is exactly (1,0,0,-1),(0,1,0,-1),(0,0,1,-1). Extra rank1 last event row-space (1,1,1,0) independently rechecked below. Second exact output count54 full cross K2,2, mismatches6,6, violations empty.

To check independently rather than trust author forest/RREF, I wrote a separate exact rational Gaussian elimination with BigInt numerator/denominator pairs. For a TWO-BAD state, create direct 8-variable homogeneous equation z_j−z_i−r_i u_i+r_j u_j=0. Eliminate all 8 columns with ordinary fraction RREF; pure-u rows (first4 columns zero) give exact row space after eliminating z, since pivot-z rows can solve those pivot variables for any u satisfying remaining equations; equivalently necessary cycle relations. Primitive normalize by LCM denominators and gcd. Enumerate each event independently 12³ profiles, not combined 12⁴ with shared counts, then combine event rowspaces/prune same proven necessary conditions. For fixed u=1 separately solve direct 5-column augmented scalar equations z_j−z_i=r_i−r_j with z0=0, rejecting inconsistent row (rather than BFS graph potentials). Independently record actual bad pair edges, mismatch values and paired phase categories. Actual executed independent JS:
```javascript
const abs=a=>a<0n?-a:a;
function G(a,b){a=abs(a);b=abs(b);while(b){const t=a%b;a=b;b=t}return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}if(!a)return[0n,1n];const g=G(a,b);return[a/g,b/g]}
const zero=x=>x[0]===0n, sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]), mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
function RREF(integerRows,width){
  const A=integerRows.map(r=>r.map(x=>Q(x)));
  let pivot=0;
  for(let c=0;c<width&&pivot<A.length;c++){
    let j=pivot;while(j<A.length&&zero(A[j][c]))j++;
    if(j===A.length)continue;
    const a=A[pivot];A[pivot]=A[j];A[j]=a;
    const q=A[pivot][c];A[pivot]=A[pivot].map(x=>div(x,q));
    for(let h=0;h<A.length;h++)if(h!==pivot&&!zero(A[h][c])){
      const q=A[h][c];A[h]=A[h].map((x,j)=>sub(x,mul(q,A[pivot][j])));
    }
    pivot++;
  }
  return A.slice(0,pivot);
}
function primitive(row){let l=1n;for(const [a,b] of row)l=l/G(l,b)*b;
 let a=row.map(([n,d])=>n*(l/d));let g=a.reduce((x,y)=>G(x,y),0n);if(!g)return a;
 a=a.map(x=>x/g);if(a.find(x=>x)<0n)a=a.map(x=>-x);return a}
const dot=(x,y)=>((x%2)*(y%2)+(x>>1)*(y>>1))%2;
function states(v,p){
  let E=[];
  for(let b=0;b<4;b++)for(let g=0;g<3;g++){
    const bad=[];
    for(let i=0;i<4;i++){const x=(p[i]+6*dot(b,v[i])+4*g)%12;if(x<4||x>8)bad.push([i,x<4?x:x-12])}
    if(bad.length<=1)return null;
    if(bad.length===2)E.push(bad);
  }return E;
}
function eliminateZ(E){
  // Direct equations z_j-z_i-r_i*u_i+r_j*u_j=0 in 8 variables, no spanning-forest potentials.
  let M=E.map(([[i,r],[j,s]])=>{let a=Array(8).fill(0);a[i]=-1;a[j]=1;a[4+i]=-r;a[4+j]=s;return a});
  return RREF(M,8).filter(r=>r.slice(0,4).every(zero)).map(r=>primitive(r.slice(4)));
}
const canon=A=>RREF(A,4).map(primitive);
const key=A=>A.map(r=>r.join(",")).join(";");
const ok=A=>A.every(r=>r.filter(x=>x!==0n).length!==1 && r.reduce((a,b)=>a+b,0n)%3n===0n);
const result=[];
for(const v of [[0,0,1,2],[0,1,1,2],[0,1,2,3],[1,1,1,2],[1,1,2,2],[1,1,2,3],[0,0,0,1]]){
 const sets=Array.from({length:4},()=>new Map), counts=[0,0,0,0];
 // Enumerate each event independently rather than loop all profiles with any zero.
 for(let j=0;j<4;j++)for(let n=0;n<1728;n++){
   let p=[],m=n;for(let i=0;i<4;i++){if(i===j)p.push(0);else {p.push(m%12);m=Math.floor(m/12)}}
   const e=states(v,p);if(!e)continue;
   const A=eliminateZ(e);if(!ok(A))continue;
   counts[j]++;sets[j].set(key(A),A);
 }
 let U=new Map([["",[]]]), sizes=[];
 for(const T of sets){let V=new Map;for(const A of U.values())for(const B of T.values()){
   let C=canon([...A,...B]);if(ok(C))V.set(key(C),C);
 }U=V;sizes.push(U.size)}
 result.push({v,counts,spaces:sets.map(s=>s.size),sizes,remaining:[...U.keys()],lastEvent:[...sets[3].keys()]})
}
let c=0,edgeMasks=new Set,mismatches=new Set,paired=new Set,viol=[];
for(let n=0;n<1728;n++){
 const p=[0,n%12,Math.floor(n/12)%12,Math.floor(n/144)], E=states([1,1,2,2],p);
 if(!E)continue;
 // Actual scalar-potential equations solved directly with augmented rational RREF.
 let M=E.map(([[i,r],[j,s]])=>{let a=Array(5).fill(0);a[i]=-1;a[j]=1;a[4]=r-s;return a});
 const A=RREF([...M,[1,0,0,0,0]],5);
 if(A.some(r=>r.slice(0,4).every(zero)&&!zero(r[4])))continue;
 c++;
 const edge=[...new Set(E.map(([a,b])=>a[0]+","+b[0]))].sort().join(";");
 edgeMasks.add(edge);
 if(A.length!==4||A.some((r,i)=>r.slice(0,4).some((x,j)=>x[0]!==BigInt(i===j?1:0)||x[1]!==1n))||A.some(r=>r[4][1]!==1n)){viol.push({p,edge,reason:"nonunique"});continue}
 const z=A.map(r=>Number(r[4][0]));
 const mod=x=>(x%12+12)%12;
 const m1=mod(p[1]-p[0]+z[1]-z[0]),m2=mod(p[3]-p[2]+z[3]-z[2]);
 mismatches.add(m1+","+m2);paired.add(p[1]);if(edge!=="0,2;0,3;1,2;1,3"||m1!==6||m2!==6)viol.push({p,z,edge,m1,m2});
}
return {result,scalar:{c,edgeMasks:[...edgeMasks],mismatches:[...mismatches],paired:[...paired].sort(),viol}};
```
Actual independently produced result (full JSON):
{
  "result": [
    {
      "v": [
        0,
        0,
        1,
        2
      ],
      "counts": [
        0,
        0,
        0,
        0
      ],
      "spaces": [
        0,
        0,
        0,
        0
      ],
      "sizes": [
        0,
        0,
        0,
        0
      ],
      "remaining": [],
      "lastEvent": []
    },
    {
      "v": [
        0,
        1,
        1,
        2
      ],
      "counts": [
        0,
        0,
        0,
        0
      ],
      "spaces": [
        0,
        0,
        0,
        0
      ],
      "sizes": [
        0,
        0,
        0,
        0
      ],
      "remaining": [],
      "lastEvent": []
    },
    {
      "v": [
        0,
        1,
        2,
        3
      ],
      "counts": [
        0,
        6,
        6,
        6
      ],
      "spaces": [
        0,
        1,
        1,
        1
      ],
      "sizes": [
        0,
        0,
        0,
        0
      ],
      "remaining": [],
      "lastEvent": [
        "1,0,0,-1;0,1,0,2;0,0,1,2"
      ]
    },
    {
      "v": [
        1,
        1,
        1,
        2
      ],
      "counts": [
        0,
        0,
        0,
        0
      ],
      "spaces": [
        0,
        0,
        0,
        0
      ],
      "sizes": [
        0,
        0,
        0,
        0
      ],
      "remaining": [],
      "lastEvent": []
    },
    {
      "v": [
        1,
        1,
        2,
        2
      ],
      "counts": [
        84,
        84,
        84,
        84
      ],
      "spaces": [
        6,
        6,
        6,
        6
      ],
      "sizes": [
        6,
        6,
        2,
        1
      ],
      "remaining": [
        "1,0,0,-1;0,1,0,-1;0,0,1,-1"
      ],
      "lastEvent": [
        "1,0,0,-1;0,1,0,-1;0,0,1,-1",
        "1,0,-1,0;0,1,-1,0",
        "1,0,0,-1;0,1,0,2;0,0,1,-1",
        "1,0,0,2;0,1,0,-1;0,0,1,-1",
        "1,0,2,0;0,1,2,0",
        "1,0,0,2;0,1,0,2;0,0,1,-1"
      ]
    },
    {
      "v": [
        1,
        1,
        2,
        3
      ],
      "counts": [
        8,
        8,
        0,
        0
      ],
      "spaces": [
        2,
        2,
        0,
        0
      ],
      "sizes": [
        2,
        0,
        0,
        0
      ],
      "remaining": [],
      "lastEvent": []
    },
    {
      "v": [
        0,
        0,
        0,
        1
      ],
      "counts": [
        0,
        0,
        0,
        162
      ],
      "spaces": [
        0,
        0,
        0,
        1
      ],
      "sizes": [
        0,
        0,
        0,
        0
      ],
      "remaining": [],
      "lastEvent": [
        "1,1,1,0"
      ]
    }
  ],
  "scalar": {
    "c": 54,
    "edgeMasks": [
      "0,2;0,3;1,2;1,3"
    ],
    "mismatches": [
      "6,6"
    ],
    "paired": [
      5,
      6,
      7
    ],
    "viol": []
  }
}
The independent algorithm reproduced ALL counts from method1 and method2, final rowspace, and for the supplementary rank1 pattern lastEvent=["1,1,1,0"]. Second independent scalar solver had 54 survivors, exact unique graph cross K2,2, both half numerators6, p1 categories [5,6,7] and no violations. Thus classification reproducible by direct matrix elimination instead of forest labeling. The only numeric integer operations outside BigInt in independent code are small bounded profile/state indices, modular numerators and exact small scalar potentials; all elimination in BigInt fractions. No external data, computation resources or physical frequency search.

As a direct mathematical check of consequence: rank2 all patterns except [1,1,2,2] have no possible final intersection; unique final rows force u_0=u_1=u_2=u_3. Since true u_i=1/k_i nonzero, k_i all equal integer; gcd abs1 and k≡1 mod3 force k_i=+1, not −1. No positive orientation silently imposed earlier. The actual binary types are two pairs of different nonzero types; not yet coset membership. Rank1 [0,0,0,1] already excluded by no surviving p_i=0 for first three events; no conclusion other rank1 patterns. These are exact necessary constraints, not claim surviving profiles yield actual physical menu or W failure.

## 4. Actual scalar-potential event at all k_i=1, cross graph and true group

For ANY actual extension preserving psi_H, choose free t to make mark0 phase0 (now k0=1). Remaining actual p_i categories exactly as before, including arbitrary reals. With all u=1, equations reduce z_j−z_i=rrep_i−rrep_j actual real unknowns. Author second verifier rejects no-failure states (<2 bad), requires cycle consistency of these integer differences (equivalently existence of real z; roots arbitrary constants). Verified full surviving graph is precisely four cross edges between pairs {0,1} and {2,3}, and both internal pair phase+potential differences mod12 equal6. Independent direct augmented solver confirms all 54 with graph connected, so P differences are unique independent of root choices. Bad pair edge set does NOT assert no >2 bad states; only exactly2 recorded. Every actual phase0 event in hypothetical failure must be amongst compatible profiles because these are necessary equations. p1 for same-type partner of 0 is 5,6,7 (actual open/endpoint categories), strict phase in C interior; symmetric switching within pair and exchanging pair types via GL2 and permutation yields same optional separation for any event mark. Not needed for mismatch proof.

Each recorded cross edge really arises from an ACTUAL chosen state with exactly two new bad (category central classification exact even if d offsets nonzero), so actual e_i−e_j∈V_bad via earlier necessary relation (k_i=k_j=1). Graph connected ⇒ all four outside vectors equal class mod rational V_bad, hence ALL pair differences in V_bad. For cross h=e_i−e_j, free coordinate0 and beta3=0 (all normalized1). At shifted state giving this bad pair, r_i−r_j=ell(h), so shifted phase psi'(h)=ell(h) mod1. Shift's ternary part vanishes h, binary part contributes 0 or1/2. Hence UNshifted event psi(h)−ell(h) ∈{0,1/2} mod1. This is correct necessity, not asserting exact0 on unshifted state. Free t used to event has zero on h; therefore same assertion at any original extension before event. Since EVERY actual extension of same psi_H can be moved to actual phase0 event and all four cross bad pairs always recorded, each cross h has this universal actual phase mismatch in two-element set, with intrinsic fixed ell. No assumption common finite torsion restriction.

Now h actual element of G with zero free coord, so coset in Gamma finite torsion. Genuine group characters on Gamma vary h phase through all roots of its actual order. Universally allowed mismatch only {0,1/2}, forcing order≤2. Since beta2(h) difference of two distinct nonzero actual residue types, nonzero in Gamma/2Gamma, h≠0 in literal Gamma, order EXACTLY2. This uses all true extension characters, not replacing H with mod2 agreement. Binary dimension2 with free rank1 implies via actual finitely generated structure finite 2-primary subgroup has precisely one cyclic factor; thus unique nonzero ordertwo element τ. All cross differences therefore same τ (negation same). Could even force that factor order2 directly from beta2(h) nonzero; not needed because next generation. Write outside cosets e0,e1 type1, e2,e3 type2. e0−e2=τ=e1−e2 gives e0=e1 in Gamma; similarly e2=e3. All E generated by [e0] (free coeff1) and τ with order2 nonzero. They generate whole actual Gamma because original H+E=G. Cyclic subgroup generated by [e0] infinite, intersection with <τ> zero by free projection. Hence literal Gamma≅Z⊕Z/2. No larger torsion (including odd primes other than3 or larger2 powers), no saturation. Relative beta rank2 and four all nonloop consistent.

## 5. Genuine old paired half mismatches retain real offsets

For same-type pair i,j, h=e_j−e_i in H by actual equality of cosets just proved, and V_bad via true cross connected class. At actual event, z_i=12(d_i−ell(e_i)) since u=1; every recorded edge equation z_j−z_i=rrep_i−rrep_j. Numerical potentials P produced by exact solver differ from actual z by constant on each connected component; graph connected so ALL differences agree. Thus ell(h)=d_j−d_i−(P_j−P_i)/12 exactly real. Actual event psi_H(h)=((p_j−p_i)/12+d_j−d_i) mod1, subtraction gives mismatch ((p_j−p_i)+(P_j−P_i))/12 mod1, verified exactly residue6/12=1/2 for both same-type pairs. Real unknown d's cancel identically, no midpoint approximation, and true H membership established separately before writing psi_H. Since h∈V_bad, actual quotient class modulo genuine H_bad finite order M by clearing denominators. Multiply actual mismatch by M; on H_bad old ell mod1=psi_H, M/2 integral, hence M even. If H_bad actually 2-saturated in H, impossible: 2h∈H_bad ⇒2h=2b, torsionfree H gives h=b, no nonzero order2 in H/H_bad, thus no even-order class. Not claimed old bad always saturated, no contradiction merely from equal relative binary/free types.

## 6. Scope

PASS exact zero-relative-ternary-loop binary-rank2 rigidity: primitive all k=1 and two actual same-coset pairs of distinct binary types, literal Γ=Z⊕Z/2, both same-type differences in actual H∩V_bad with real-old-lift half mismatch and even class orders. Excluded if old bad group 2-saturated in H. Also precise supplementary rank1 three binary loops impossible. Remaining binary-rank1 other patterns and old mixed even torsion residuals not closed, nonuniform/core absence and fullspan/general density5 and Hadwiger–Nelson whole plane unresolved. Both author finite JS verifiers actually executed, and independent complete exact re-enumeration confirmed. No bounded frequency enumeration, no actual lattice saturation assumption, no ordinary6⇒W or scalar claim. No external computation; prior true nonspanning reduction and transitive external dependencies retained.
