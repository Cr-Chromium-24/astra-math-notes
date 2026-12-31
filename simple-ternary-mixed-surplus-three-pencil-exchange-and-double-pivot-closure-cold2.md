# Cold2: independent audit of the simple-ternary mixed-surplus-three pencil exchange

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Verdict: PASS.** The stated independent-zero theorem and the stated exclusion in the specified high-m₃ density-five quartet class follow. The proof does not require a second ternary basis or a uniform lower bound on the ternary rank of the rational-basis side. No gap found. The last inference to non-W is correct, including where a W rather than P extension is used. Neither arbitrary nonsimple reductions nor the plane coloring problem is resolved here.

Review date: January 1, 2027, Beijing. I read the frozen source and the following antecedent manuscripts, not another review:

1. `simple-ternary-mixed-surplus-three-pencil-exchange-and-double-pivot-closure.md` (under review).
2. `hereditary-mixed-surplus-three-forces-two-disjoint-short-ternary-circuits-in-one-three-flat.md` (HC), especially §§1–3,6.
3. `two-disjoint-ternary-bases-complete-loop-free-surplus-three-and-all-surplus-two.md`, especially the blocker classification/proof and the one-relation sign calculation in §§1–3,6.
4. `density-five-fullspan-residual-modthree-quartet-or-two-deletion-scalar-structure.md`, §§1–3.
5. `rank-one-quartet-complete-affine-obstruction-types-and-torsion-collapse.md`, statement, application and inherited interfaces.
6. `rank-one-quartet-cyclic-lift-and-two-cut-zero-winding-extension.md`, §§1–3.

I independently reproduced the small finite classifications and exchanges below. For the external quartet results I verified the prior theorems' hypotheses, directions of implication, and parameter coverage, not their entire inherited literature stack. No numerical physical-unit example is needed.

## 1. Setup and actual mixed exchange

Let H be the integer span of the signed representatives of a finite family F of distinct unit axes, r its rational rank, V=H/3H and v the true residue map. H is a finitely generated torsion-free group, hence free, and dim V=r. Suppose |F|=2r+m, 0≤m≤3, |X|−r_Q(X)−dim span v(X)≤m for every subset X, and all v(x) are nonzero with distinct projective classes.

The matroid partition theorem applied to the rational matroid, this actual ternary matroid and the uniform rank-m matroid gives independent parts: the requisite inequality is exactly the hypothesis for |X|≥m and automatic otherwise. Their three possible sizes sum to |F|, so both basis parts are full. Write B for the rational basis and A for its complement. A contains a ternary basis and has ternary nullity m. Only this partition property is used from now on. If F is empty the conclusion is immediate. No one has assumed B is ternary independent or is an integral basis of H.

For y∈A let P_y be the B-coordinate support of the actual rational vector y. Its size is ≥2: a unit multiple of another unit on the same real line differs only by sign. If χ is nonzero on A−y and live at one B position b of P_y, then y is outside the rational span of the zero marks of B (their b coordinate is zero). Thus the full zero set is independent. This includes the simpler all-live A case. If b∈P_y, replacing b by y in B has a nonzero rational pivot; if A−y still spans V, swapping y for b in A preserves its spanning and nullity. The new y-coordinate of an old vector z is z_b/y_b. This last formula is rational and remains valid even if the old or new B matrix has zero determinant mod 3. A hypothetical failure is of a partition-independent character property, so the no-pivot condition holds in every legitimate new partition as well. This quantifier is essential.

## 2. Saturated minimal blockers and replacements

For an inclusion-minimal infeasible S⊆A, write U for an s-row basis of its full ternary dependency space, s≤m. The possible evaluation vectors on S are exactly ker U. Thus infeasibility is equivalent to the absence of a zero signed sum of its syndrome columns. Each single deletion of a syndrome column *does* admit a zero signed sum by minimality: relax that one evaluation; it must be zero. A zero syndrome column would be freely assignable. Proportional syndrome columns are impossible, since every target on their line is a sum of two nonzero terms on that line, so an assignment with one of the pair relaxed could be repaired. These are statements about the dual syndrome columns, not assertions of simplicity of the primal column model. Normalize each syndrome column projectively. Their ranks are at most three, with 1, 4 or 13 projective points. Exhausting the spanning masks and testing every single-column deletion yields 1, 1, and 312 minimal masks respectively. Comparing them against **full invertible-matrix orbits of the duals recomputed from the primal models** gives disjoint orbit sizes 1, 1, 234, 78: respectively the loop, the four-point pencil, and the six- and seven-point models printed in the author source. Single changes of mark sign, permutation and change of coordinates preserve all subsequent projective criteria. This check does not use independence of B at three.

A loop is impossible here. In either larger model, s=3=m, so all other A columns split off as a basis modulo span v(S). Their signs vary individually; there is no nonlocal component in the common annihilator of the near characters. Every deletion S−y spans span v(S): for instance minimal infeasibility prohibits a coloop since its evaluation could be set freely. Each local near-character extends nonzero to all independent outside columns. Failure of a pivot therefore places every v(b), b∈P_y, in the local common annihilator U_y. At the first point of each model the exact results are as follows (canonical projective coordinates, so 220 normalizes to 110 and 0220 to 0110):

- Six points: U_y = {001,120,121,122}. After deleting 001, insertion of 120 completes 010/100/110/120; insertion of 121 completes 011/102/110/121. The only other class distinct from y is 122.
- Seven points: U_y = {0001,0120,0121,0122}. After deleting 0001, insertion of 0120 completes 0010/0100/0110/0120; insertion of 0122 completes 0122/1000/1122/1211. The only other class distinct from y is 0121.

A support has at least two distinct B slots and their projective classes are distinct and different from y. They cannot both use the single unproductive class. A pencil-producing physical pivot therefore exists. The code reports all deletions and replacements, not just this first one: the numbers of successful projective replacements per deletion are (2,2,2,2,2,2) and (2,1,1,1,1,1,1). The proof rightly chooses the first point of its seven-point model; arbitrarily choosing another one would not give the same pigeonhole argument. No outside free slot or sign changes these counts. Starting with a four-point blocker requires no initial exchange.

## 3. A fixed pencil in any legitimate partition

Let the selected four marks in A represent all four lines of P, a two-dimensional ternary subspace; T is the rest. At m=2 the images of T give a basis modulo P. Freely varying their signs shows the annihilator of all near-characters live on A−z is precisely the line of z for each pencil mark z. Simplicity makes the inclusion of any B-support mark there impossible. At m<2 no pencil can be present.

At m=3 the image of T in V/P spans with exactly one relation. Write the lift as Σ c_i v_i=p∈P with support size k. Evaluation values on P and T are free apart from this one equation, including independently variable signs off its support. Fix a nonzero ν on P with a prescribed pencil line as kernel. After rescaling entries, the signs in the relation must sum to ν(p). For an interior Hamming weight j realizing the target, swapping its unlike signs in all positions produces every e_i−e_l up to sign. The solution differences then span the full homogeneous sum-zero hyperplane. For k≥4 the interior weights 1,2,3 hit all targets; for k=3 use a nonzero target if p≠0; for k=2 choose a pencil kernel containing p; for k=1 (necessarily p≠0 by looplessness) use a nonzero target. The unique sign in the latter case has the correct zero-dimensional affine span. In each of these cases extension differences span all of Ann(P), the pencil-side kernel leaves exactly the line of z as common annihilator, and one pivot works by simplicity.

The only possible surviving relation has k=3,p=0. Its three marks I span a two-dimensional Q both before quotient and modulo P: the full three-term relation bounds the first rank, the unique quotient relation of full support gives the second rank. Hence Q∩P=0, its three marks represent distinct projective lines, and off-I positions freely complete P⊕Q. Denote the fourth line of Q by L. A nonzero functional on Q live on all three I points is exactly one of the two functionals with kernel L. Independent signs on P and Q separate their annihilators (2 is invertible in F₃); additionally, signs vary at every free position. Thus near-characters for z have common annihilator ⟨v(z)⟩⊕L. In a failure all v(P_z) must lie there. This conclusion applies just as well to any newly exchanged partition retaining the same four pencil marks.

## 4. Shared-support rigidity, checked two ways

Fix q∈I, z in the pencil, b∈P_q∩P_z. Because q occurs in the unique relation modulo P, T−q is a basis modulo P; A−q spans V. Swapping b with q is therefore legitimate, preserving the pencil. In the author's argument the exchanged partition must still have a homogeneous triangle, else §3 yields a pivot. It must involve b and two members u,w of T−q, because that whole old set is independent modulo P. In the new rational basis, the q-coordinate of z is z_b/q_b≠0. Thus v(q)∈⟨v(z)⟩⊕L′, for the new missing line L′ in Q′=span(v(u),v(w)). The class of q in V/P is nonzero and has precisely the two nonzero basis coordinates I−q. Since its projection belongs to the projection of span(v(u),v(w)), uniqueness of coordinates in the genuine quotient basis forces {u,w}=I−q. Their actual span in V is Q, so Q′=Q, not just modulo P. Q∩P=0 then gives v(q)∈L′. Comparing the old and new triples on the four-point Q line shows v(b) is the old missing class L.

A shorter independent check gives the same result. Normalize v(b)=p_b+ℓ with p_b∈⟨v(z)⟩ and 0≠ℓ∈L; zero ℓ would repeat z. In the quotient basis T−q, ℓ uses both slots I−q and no others: it is the fourth point of their Q, so on neither of their lines. Consequently the exchanged T has a *unique* three-slot quotient relation, with lift p_b (up to a nonzero scalar). If p_b≠0, this is exactly the repaired k=3, p≠0 case of §3. Therefore in any failure p_b=0 and v(b)∈L. This proof needs no formal reduction of a rational coefficient. By global projective simplicity there is at most one shared actual B slot; it remains possible that there are none.

The finite replay loops over all four omitted L in Q, three choices of q, four z, and all three admissible projective shared-slot labels in ⟨z⟩⊕L distinct from z. Of those 144 cases, 48 have homogeneous replacement with missing line ⟨q⟩, and 96 new inhomogeneous triangles have at least one repairable near-kernel. These counts are exhaustive up to linear coordinate choice and orientations. Extra free coordinates cannot appear in b, by the old near-annihilator; projected relations involving any extra coordinate would violate uniqueness in the quotient basis.

## 5. Two actual zeros; independence in characteristic zero

For one fixed q, prescribe on Q either functional with kernel ⟨v(q)⟩, on P any nonzero functional, and on each free slot either sign. There are exactly two zero A marks for each such χ: q and the unique pencil z in its kernel. Their common annihilator *over the family of characters* is ⟨v(q)⟩. To see this, vary each free sign, vary the Q sign at fixed P to force the Q component into ⟨v(q)⟩, and then use all nonzero P functionals to kill any surviving P component. Thus for any particular b_q∈P_q there is at least one family member live on b_q, since v(b_q) cannot be proportional to v(q). Choose it, then take its z. Every b∈P_z is live under this very same character: it has nonzero L component by simplicity, its other component is killed on z, and the Q kernel at q does not contain L. As |P_z|≥2 and at most one of these slots is in P_q, pick b_z∈P_z outside P_q. The two live positions are distinct. In their order b_z,b_q, the true rational rows z,q have determinant z_(b_z) q_(b_q)≠0, with lower-left entry zero. Every zero B mark projects to zero in these two coordinates. A rational relation among all zero marks thus makes both the z and q coefficients zero by that minor, and then vanishes by independence in B. This is the necessary simultaneous pivot, not a count of live labels or a determinant modulo 3.

## 6. Quartet dispatch and scope

For an inclusion-minimal non-W D with |D|=2R+5 and an inclusion-maximal nonspanning F with ambient m₃=3, the structural result (source 4, §§2–3) gives r=R−1, |F|=2r+3, and no inherited ambient mixed excess above three on subsets of F. Also b₃(F)=r, so H/3H→G/3G is injective, and all intrinsic ranks of v(X) equal the ambient ranks on F. The quotient Γ=G/H has rational rank one, every outsider has nonzero free height, dim Γ/3Γ=1, and any three of the four outsider images generate the true Γ. F separately has a scalar phase by the previous hereditary-density-three result; it need not equal the new order-three phase.

If this eligible F is simple mod 3, the current theorem gives a ternary χ with rationally independent zero marks. Composing with F₃→ℝ/ℤ gives central values 1/3,2/3 off the zeros. On the generated subgroup of the zeros independence gives an intrinsic sign character; all zero-mark lifts are literally zero. In particular this supplies the zero-old-winding W phase required by source 6. Independently, extending the old scalar phase to G and trying actual quotient corrections would give a scalar, hence W, if the associated offsets were feasible. Under the hypothetical non-W this forces the quartet into the source-5 obstruction families; it need not realize arbitrary infeasible offsets. Orient free heights positively. In Γ=ℤ the possibilities are (1,1,1,n), n≥1, or (1,1,2,n), n≥2 and n≢3 (mod 6); the one other group is ℤ⊕ℤ/2 with speeds all 1 and the indicated two type-pairs.

For (1,1,1,n≥2) and (1,1,2,n≥4) source 6 §§2–3 applies to the **zero-old-winding W** phase just obtained, giving W, sufficient to contradict a non-W minimum. For the residual free cases (all ones or 1,1,2,2) and the allowed torsion group all four heights are nonzero at three. Extend the linear functional from H/3H to G/3G using the injection, and try its three shifts by the true height mod 3. There are four zero incidences in total among the three shifts, each mark contributing once, so some shift has ≤1 new zero. A single new zero mark is rationally independent of all the old zeros by its nonzero height. This gives full P there. More generally this direct P test works whenever all four heights are nonzero modulo 3; it is not promised when some height is divisible by 3. No inference from a P or W certificate to scalar, or converse from an ordinary coloring, occurs. The inherited structural dependencies of the quartet results remain in force.

Thus one simple eligible flat contradicts this particular minimum; every still-possible eligible F must have at least one ternary loop or a repeated projective point. HC's double short-circuit condition continues as a separate necessity. No converse, no exclusion of all nonsimple F, no general high-m₃ or density-five W, and no whole-plane assertion follow.

## 7. Independent exact replay

One standalone JavaScript program, no dependencies or filesystem, no stored lookup tables for blockers or exchanges. The first part prints each admissible replacement in the local annihilator for every deletion in both larger models (an empty completion list is printed after the colon for failure). The next part recomputes the relation kernels and enumerates the classified syndrome masks; the last part tests every shared replacement, distinct live-column signature for the pencil support, and all its possible intersections with the q support. The rational determinant and arbitrary-rank free coordinate reasoning are the analytic arguments above, not results of sampled matrices.

~~~js
// Run with Node.js 18+ or any modern JavaScript engine.
const vec=(d)=>Array.from({length:3**d},(_,n)=>
  Array.from({length:d},(_,i)=>Math.floor(n/3**(d-1-i))%3));
const pro=d=>vec(d).filter(x=>x.find(Boolean)===1);
const key=x=>x.join('');
const nrm=x=>x.map(t=>(x.find(Boolean)||1)*t%3);
const dot=(x,y)=>x.reduce((a,t,i)=>a+t*y[i],0)%3;
const plus=(x,y,t=1)=>x.map((v,i)=>(v+t*y[i])%3);
const kpr=x=>key(nrm(x));
const same=(x,y)=>kpr(x)===kpr(y);
const ok=(c,msg='failed assertion')=>{if(!c)throw Error(msg);};
const comp=(A,B)=>A.length===B.length&&A.every(a=>B.includes(a));
function line(a,b){ok(!same(a,b));return [a,b,plus(a,b),plus(a,b,2)].map(kpr).sort();}
function lines(s){
 let f=new Set(s.map(kpr)),ls=new Set();
 for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)if(!same(s[i],s[j])){
   const l=line(s[i],s[j]);if(l.every(x=>f.has(x)))ls.add(l.join('/'));
 } return [...ls].sort();
}
function auditSat(ss){
 const A=ss.split(' ').map(s=>[...s].map(Number)), d=A[0].length,P=pro(d),V=vec(d);
 ok(!V.some(x=>A.every(a=>dot(x,a))));
 const map=[];
 for(let j=0;j<A.length;j++){
   const S=A.filter((_,i)=>i!==j), X=V.filter(x=>S.every(a=>dot(x,a)));
   ok(X.length&&X.every(x=>!dot(x,A[j])));
   const U=P.filter(p=>X.every(x=>!dot(x,p)));
   const repl=U.filter(p=>!A.some(a=>same(a,p))).map(p=>[key(p),lines([...S,p])]);
   map.push({j:j+1,U:U.map(key),repl});
 }return map;
}
const sat=[auditSat('001 010 100 011 102 220'),auditSat('0001 0010 0100 0220 1000 1211 1122')];
for (const table of sat) for(const row of table) console.log(row.j,row.U.join(','),row.repl.map(([p,l])=>p+':'+l.join(';')).join('  '));
ok(comp(sat[0][0].repl.filter(t=>t[1].length).map(t=>t[0]),['120','121']));
ok(comp(sat[1][0].repl.filter(t=>t[1].length).map(t=>t[0]),['0120','0122']));
// Classify ALL minimal infeasible syndrome point sets (nullity at most 3),
// compare them to dual kernels calculated directly from the four models.
function basis(vv){
 const rows=vv.map(x=>x.slice());let j=0,pivs=[];
 for(let i=0;i<(rows[0]||[]).length;i++){
   let h=rows.findIndex((a,n)=>n>=j&&a[i]);if(h<0)continue;
   [rows[h],rows[j]]=[rows[j],rows[h]];let p=rows[j][i];
   rows[j]=rows[j].map(x=>x*p%3);
   for(let t=0;t<rows.length;t++)if(t!==j&&rows[t][i])
     rows[t]=plus(rows[t],rows[j],3-rows[t][i]);
   pivs.push(i);j++;if(j===rows.length)break;
 }return rows.slice(0,j);
}
function kernelcols(S){
 const X=vec(S.length).filter(x=>S[0].every((_,j)=>!dot(x,S.map(c=>c[j]))));
 const R=basis(X);
 return S.map((_,j)=>R.map(r=>r[j]));
}
const mods=['0','01 10 11 12','001 010 100 011 102 220',
 '0001 0010 0100 0220 1000 1211 1122'].map(t=>t.split(' ').map(s=>[...s].map(Number)));
for (let d=1;d<=3;d++){
 const V=vec(d),P=pro(d),iP=new Map(P.map((p,j)=>[key(p),j]));
 const N=1<<P.length, add=P.map(p=>V.map(x=>[1,2].map(t=>parseInt(key(plus(x,p,t)),3))));
 const mask=a=>a.reduce((n,p)=>n|(1<<iP.get(kpr(p))),0);
 const orbitCounts=[],target=new Set();
 for(const S of mods){
   const C=kernelcols(S);if(C[0].length!==d)continue;
   const o=new Set();
   for(const flat of vec(d*d)){
     const M=Array.from({length:d},(_,i)=>flat.slice(d*i,d*i+d));
     if(basis(M).length!==d)continue;
     o.add(mask(C.map(p=>M.map(row=>dot(row,p)))));
   }
   for(const n of o){ok(!target.has(n));target.add(n);}orbitCounts.push(o.size);
 }
 const Z=[new Set([0])];let cnt=0;
 for(let n=1;n<N;n++){
   let b=n&-n, j=Math.log2(b);Z[n]=new Set();
   for(const x of Z[n^b]) for(const y of add[j][x])Z[n].add(y);
   const minimal=!Z[n].has(0)&&P.every((_,i)=>!(n&(1<<i))||Z[n^(1<<i)].has(0));
   const spanning=(minimal&&basis(P.filter((p,i)=>n&(1<<i))).length===d);
   ok(!!spanning===target.has(n),'blocker orbit');
   if(spanning)cnt++;
 }
 console.log('blockers',d,cnt,orbitCounts.join(','));
}
// All normalized homogeneous triangle choices inside Q; ranks in F3 only.
const V4=vec(4), D=pro(4), P=pro(2).map(x=>[...x,0,0]), Q=pro(2).map(x=>[0,0,...x]);
const ann=X=>D.filter(b=>X.every(x=>!dot(x,b))).map(key).sort();
const tally={near:0, doubleQ:0, local:0,pure:0,mixed:0,subset:0};
for(const L of Q){
 const I=Q.filter(t=>!same(t,L)), A=[...P,...I], freeB=D.filter(b=>!A.some(a=>same(a,b)));
 for(const z of P){
   const near=V4.filter(x=>A.filter(a=>!same(a,z)).every(a=>dot(x,a)));
   ok(comp(ann(near),line(z,L))); tally.near++;
 }
 for(const q of I){
   const others=I.filter(a=>!same(a,q));
   const dbl=V4.filter(x=>!dot(x,q)&&others.every(a=>dot(x,a))&&
     P.filter(p=>!dot(x,p)).length===1);
   ok(dbl.length===16&&comp(ann(dbl),[key(q)])); tally.doubleQ++;
   for(const z of P){
     const Dsz=dbl.filter(x=>!dot(x,z)), possibles=freeB.filter(b=>line(z,L).includes(key(b)));
     ok(Dsz.length===4&&possibles.length===3);
     for(const b of possibles){
       tally.local++;ok(Dsz.every(x=>dot(x,b)));
       const S=[...P,...others,b]; // A-q+b, ignoring independent free coordinates
       const full=lines(S);
       ok(full.includes(P.map(key).sort().join('/')));
       // Unique relation modulo P must use b and both former companions of q.
       const qpart=b.slice(2), B2=others.map(a=>a.slice(2));
       const coef=vec(2).filter(c=>qpart.every((v,i)=>v===(c[0]*B2[0][i]+c[1]*B2[1][i])%3));
       ok(coef.length===1&&coef[0].every(Boolean));
       const triangle=basis([...others,b]).length===2;
       const nearS=P.map(y=>ann(V4.filter(x=>S.filter(a=>!same(a,y)).every(a=>dot(x,a)))));
       if(triangle){
         ok(same(b,L)&&nearS.every((U,j)=>comp(U,line(P[j],q))));
         tally.pure++;
       } else {
         // Some near family after exchange has just its pencil line as annihilator.
         ok(nearS.some((U,j)=>comp(U,[key(P[j])])));tally.mixed++;
       }
     }
     // All admissible true support signatures for z and its intersection with P_q.
     for(let m=0;m<8;m++){
       const Z=possibles.filter((_,i)=>m&(1<<i));if(Z.length<2)continue;
       for(const J of [[],[L]].filter(J=>J.every(p=>Z.some(a=>same(a,p))))){
         ok(Z.some(a=>!J.some(p=>same(a,p))&&Dsz.every(x=>dot(x,a))));tally.subset++;
       }
     }
   }
 }
}
console.log('homogeneous',JSON.stringify(tally));
~~~

Independent deterministic output summary: blocker counts (dimension; total; orbit sizes) = (1; 1; 1), (2; 1; 1), (3; 312; 234,78). Homogeneous output: near=16, doubleQ=12, local=144, pure=48, mixed=96, subset=336. The last count includes every legal pencil support of size at least two drawn from its three candidate points and every admissible intersection with the q support; it does not assert that every abstract signature is geometrically realizable. The program executed and all assertions passed.
