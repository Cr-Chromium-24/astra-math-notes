# Complete small cyclic quartet affine classification, including the unique three-class exception

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

Author manuscript, 31 December 2026. Local scope: an old factorization F=A⊔B with M=〈A〉 admitting a circle character central on A and B having intrinsic binary parity on its actual marked group N. Four physical outsiders generate with M a quotient K=(M+〈E〉)/M of rank one with cyclic torsion C_n. Treat heights (1,1,1,1) and (1,1,2,2), normalized for this K. We classify **unrestricted affine offsets** for the mechanism “at least three outsiders central.” This mechanism suffices for P (one remaining outsider rationally independent of the old flat may be joined to B), but its failure is neither non-P nor an example of an actual minimum non-W. This note uses the existing large-cyclic reduction for complementary n and the true pairwise B-absorption criterion; its small-range classification, continuous exceptional-case formula and extremal consequence are new.

## 1. The complete table

In a splitting K=Z⊕C_n write class i=(h_i,t_i). A type is the lexicographically least sorted digit word under multiplication of all residues by one unit, translation t_i↦t_i+h_i v, and permutations preserving h. Digits are numeric residues in their displayed speed order (all small n are ≤7). Since h_1=1, normalize t_1=0 when enumerating; the actual four classes generate K exactly when gcd(n,t_2,t_3,t_4)=1 in that splitting. The canonical representative also has its first digit zero. Group automorphisms and permutations above preserve the arbitrary-offset property; no symmetry of the actual old phases is assumed.

The entries below are the ONLY types admitting some offsets for which **every** choice of a K character fails to put three marks in closed C=[1/3,2/3]. All unlisted types solve this centralization for EVERY offset vector. The integer after n is the number of inequivalent generating types checked.

* 1111: n=1 (1): 0000; n=2 (2): 0001 and 0011; n=3 (3): 0011; n=4 (5): 0011 and 0013; n=5 (5): 0011; n=6 (10): 0011; n=7 (7): 0011.
* 1122: n=1 (1): 0000; n=2 (5): 0001, 0011 and 0111 (the other two types, 0100 and 0101, always work); n=3 (7): 0011; n=4 (15): 0011; n=5 (13): 0011.

In conjunction with the reviewed large-order theorem, for every n≥3 the only potentially failing types are the already described two repeated true classes, plus precisely the 1111 order-four pattern (0,0,1,−1). The order four type admits arbitrary-offset failure, but no implication that there exists a genuine geometric old phase with these offsets in a minimum non-W menu is asserted. Sections 3–5 give further precise restrictions there.

## 2. Why a finite test decides a continuous problem (including boundary)

For fixed old offsets θ_i and torsion character indexed by k mod n, continuous t places i in C iff t belongs to one of h_i translates of a **closed** interval of length 1/(3h_i), with period 1/h_i. A baseline left endpoint is u_i=(1/3−θ_i)/h_i mod 1/h_i; the torsion translates the endpoints by −kt_i/(nh_i), equivalently use plus and replace k by −k everywhere. All arbitrary u_i occur. Shift the common circle time by u_1, setting u_1=0. Use the three remaining u_i as coordinates on their product of circles modulo 1/h_i.

Put B0=max(h_i) lcm(3,n), g=4B0. For h∈{1111,1122}, every period 1/h_i, length 1/(3h_i) and torsion endpoint shift t_i/(nh_i) is an integer multiple of 1/B0. In a generic open cell, the integer floors of B0 u_2,B0 u_3,B0 u_4 are fixed and their three fractional parts are strictly ordered, nonzero. This fixes the cyclic order of **all** left/right endpoints for **all** k: their scaled positions are fixed integers plus those same fractional parts, reduced modulo B0. Within any one axis list the exact differences between endpoints are fixed. Thus every triple-intersection decision is constant on that cell. Taking the fractional parts (1/4,2/4,3/4) in the appropriate order gives the representatives x/g in the program. Floor ranges are precisely 0,…,B0/h_i−1. A triple of closed intervals on a circle intersects iff some left endpoint among the arcs belongs to at least three of the four periodic sets: take a start of a component of the common intersection; none of the three sets covers the whole circle, and the singleton-endpoint case is included. One may equivalently test each left endpoint against all four exact modular inequalities.

For arbitrary offsets, the success set is CLOSED: for each triple and k the constraints form a closed subset of the compact product with the t-circle, and project to a compact set; take the finite union. Hence failure is open. Every nonempty failure set contains one of the generic cells' representatives, even if some starting offsets lie on a wall. This proves both directions of the finite decision; numerical sampling or open-endpoint tests would not suffice. The code below reports witnesses in integer units x/g, one for every bad orbit. It exhausts every generic cell for each good orbit. No empirical approximation, random choice, real LP, or external package is involved.

## 3. Exact continuous formula in the order-four exception

Name the two repeated-class marks a,b and the singletons c,d in classes e+u,e−u, with u of order four. Write ||x|| for circle distance to zero. The actual invariants a−b, I_a=2a−c−d, I_b=2b−c−d and J=2(c−d) are all in M. Fix any actual α central on A. For the three-mark subset a,c,d a simultaneous central placement is equivalent to
    2 ||α(I_a)|| + ||α(J)|| ≤ 4/3.                              (1)
The identical b formula holds with I_b. For any triple containing both a,b and one singleton, placement is possible iff ||α(a−b)||≤1/3: set the repeated pair inside C by free translation, then the singleton can shift by unrestricted quarter roots without disturbing it.

Proof of (1). Fix one extension of α. Relative to a common free rotation, the k=0,1,2,3 torsion choices preserve the a-phase x and send the two singletons' phases y,z to y+k/4,z−k/4. Therefore the choices for their signed difference D=y−z mod1 are the two roots of 2D=α(J), distinguished by k mod2. The smallest absolute representative of the two roots has length ||α(J)||/2≤1/4. For a **fixed** root D and its chosen signed lift with |D|≤1/3, choose compatible real lifts of the singleton positions satisfying exactly y−z=D. Their midpoint m=(y+z)/2 is thus well-defined modulo 1; changing compatible lifts shifts it only by an integer. The two remaining choices k,k+2 translate both singletons by 1/2 modulo 1 while keeping x fixed. Hence x−m has BOTH possible half-roots of α(I_a), independently for this fixed D, and its minimum circular distance is ||α(I_a)||/2. Free rotation now shifts all three at the same speed. A closed arc of length 1/3 contains the three iff (for some allowed roots and lifts)
    |D|≤1/3 and dist(x,m)≤1/3−|D|/2.
Indeed, as |D|<1/2 their only possible common lift in such an arc is the short segment between the singletons. The allowed real x relative to its midpoint fills exactly the displayed symmetric interval. Both minima just obtained can be realized sequentially; both terms only worsen if enlarged. Substitute them to obtain (1). This proof checks joint realizability through the actual four torsion characters, not by pretending two independent finite coordinates exist.

In particular the unrestricted witness for 0013 is x=(0,23,5,18), g=48 in §2 start coordinates. The repeated pair has separation 23/48>1/3, each I has norm 23/48 and J has norm 22/48, so the left side is 68/48>4/3; none of the four triples can be placed. This uses freely chosen offsets, not a manufactured physical counterexample.

## 4. Actual support and extremality consequences

If no rephasing of A ever succeeds for this type, then for every α central on A:
    ||α(a−b)||>1/3,  ||α(J)||>1/3,  ||α(I_a)||,||α(I_b)||>5/12.
The last two facts follow from strict failure of (1) using each norm≤1/2. Therefore all four actual elements are universally in OPEN C, the two I's even in (5/12,7/12). Let C_A be the genuine relation-support marks of A (its rational noncoloops), M_0=〈C_A〉. The reviewed elementary coloop variation argument gives a direct proof all four elements belong to M_0: M decomposes as M_0 plus the free actual coloop slots, and varying one nonzero coloop coefficient m in C yields a projected interval of length |m|/3 (or the whole circle), which cannot fit inside OPEN C. In particular 2I_a−J=4(a−c), 2I_a+J=4(a−d), and similarly with b. Also 2J=4(c−d), and a−b itself belongs to M_0. Thus **all four times differences** belong to this actual group, not just to its rational span.

Now impose the genuine minimum non-W/high maximal nonspanning m3 hypotheses with old F of rank r=R−1, the true quotient G/〈F〉 of rank one with no 3-torsion and all outsider heights one there up to common sign (also follows from equal K heights because G/〈F〉 is generated by images of these four). Write b3 for the rank in actual G/3G and m3(X)=|X|−r(X)−b3(X). For every X⊂F containing C_A with r(X)<r, adjoining the four outsiders increases rational rank by exactly one and ambient b3 by exactly one: every cross difference times 4 belongs to 〈X〉, which gives the rational bound and, since 4 is invertible modulo 3, the residue bound; free height guarantees a nonzero independent image modulo the old flat and modulo 3. Hence
    m3(X∪E)=m3(X)+2  and  m3(X)≤1.
For the inequality X∪E is genuinely nonspanning (r(X)+1<R), where the known ambient m3 ceiling is three. If C_A already spans all F the assertion is vacuous, and it does not itself solve the exceptional type.

## 5. A further actual binary sufficient condition

For two arbitrary outer marks i,j of equal unit height, put N=〈B〉 spanning the old rational flat, d_ij=i−j and s_ij the least positive integer with s_ij d_ij∈N. The intrinsic β:N→F2 taking every B mark to one can absorb **both** i,j iff β(s_ij d_ij)=0. This is the exact relation test since every outside coefficient tuple in a relation with N is (t,−t), and t is a multiple of s_ij. If the complementary two marks have distinct classes in K, they can always be central simultaneously by selecting the root for their difference closest to zero (their difference order modulo M at least 2), then using common translation. Consequently non-P in the order-four exception requires failure at **all five** pairs ab, ac, ad, bc, bd, since their complements are distinct-class pairs. If β extends to N enlarged by all height-zero cross differences, as automatically when that finite enlargement has odd index over N, each failed edge ij must satisfy β_ext(d_ij)=1 (and s_ij must be odd). A triangle of such edges is impossible by d_ab+d_bc=d_ac, giving full P in that extension case. Do not infer β_ext exists in general; without it five-edge failure is only necessary.

## 6. Standalone exact verification code

```js
// Node.js, no packages. All numbers used in the core are small exact integers.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function orbitReps(n,h) {
  const seen=new Set();
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
    if(gcd(n,gcd(a,gcd(b,c)))!==1) continue;
    let best=null;
    for(let v=0;v<n;v++)for(let u=1;u<=n;u++)if(gcd(u,n)===1){
      const y=[0,a,b,c].map((x,i)=>(u*x+h[i]*v)%n);
      const ord=z=>z.sort((x,y)=>x-y);
      const w=h[2]===1?ord(y):ord(y.slice(0,2)).concat(ord(y.slice(2)));
      const s=w.join(""); if(best===null||s<best)best=s;
    }
    seen.add(best);
  }
  return [...seen].sort();
}
const frac=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
function firstFailure(n,h,key){
  const a=[...key].map(Number),B=h[2]*(3*n/gcd(3,n)),g=4*B;
  for(let i=0;i<B/h[1];i++)for(let j=0;j<B/h[2];j++)for(let k=0;k<B/h[3];k++)for(const [v,w,z] of frac){
    const x=[0,4*i+v,4*j+w,4*k+z];
    let ok=false;
    for(let t=0;t<n&&!ok;t++){
      const p=x.map((v,o)=>(v+(g/(h[o]*n))*t*a[o])%(g/h[o]));
      for(let m=0;m<4&&!ok;m++)for(let s=0;s<h[m];s++){
        const start=p[m]+s*g/h[m];let ct=0;
        for(let o=0;o<4;o++){
          const per=g/h[o],dist=(start-p[o]+g)%per;
          if(3*dist<=per)ct++;
        }
        if(ct>=3){ok=true;break;}
      }
    }
    if(!ok)return x;
  }
  return null;
}
for(const h of [[1,1,1,1],[1,1,2,2]])for(let n=1;n<=(h[2]===1?7:5);n++){
  const S=orbitReps(n,h),bad=[];
  for(const key of S){const x=firstFailure(n,h,key);if(x!==null)bad.push([key,x]);}
  console.log(h.join(""),n,S.length,JSON.stringify(bad));
}
```

