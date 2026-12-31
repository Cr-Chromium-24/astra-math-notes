# Every loop-free mixed-surplus-three old flat with at most four repeated projective residues has a central-or-zero circle repair

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

Editorial clarification agreed in both reviews: the functional in §3(3) is existential, as the original verifier already uses.

Author-frozen 1 January 2027 (Beijing). Source interfaces: *Loop-free four-repeat caps and two heavy projective points: true pencil cleanup by live-column rigidity* (**Cleanup**, §§1–5); *Three actual repeated ternary points on a line: an exact two-level pencil criterion* (**Two-Level**); *A one-zero circle repair of the nested odd pencil* (**Repair**, especially the mixed-tight shell §3); *A collinear triple of physically dependent classes, with arbitrary repeated outsiders and arbitrary fourth class* (**Line**, Theorems A and B). The new step is a tight core supported on three separate physical classes and one six-point ternary fork, NOT a blanket extension of an ambient ternary character. A separate companion gives a new unconditional shift lemma for the (1,1,2,2) quartet when old bad lifts are identically zero.

## 1. Scope

Let F be actual distinct unoriented Euclidean unit axes, signed arbitrarily; H their integer span of rank r; V=H/3H; v the genuine mod-three reduction. Let a and b be actual rational and ternary ranks. Assume no ternary loops, |F|=2r+m, 0≤m≤3, and |X|−a(X)−b(X)≤m for every X⊆F. Let at most FOUR projective points in V be repeated (multiplicities unbounded).
Then there is a character ψ:H→R/Z for which every marked move is either central in the closed third C=[1/3,2/3] or takes value exactly zero, and all actually zero physical moves are rationally independent. In particular every old bad signed lift is zero. This is a uniform phase repair, not necessarily an order-three character of H and not necessarily P on a larger group with outsiders.

Line A handles at most two physically dependent entire projective classes; Line B handles any three dependent classes on a line. If four classes are dependent with no such triple, the repeats form a cap and Cleanup already gives independent ternary zeros. Thus it remains to consider THREE physically dependent classes, mutually noncollinear, and at most one other repeated point, whose whole physical class is independent. This includes the mixed incidence left by the earlier theorems. We prove this case.

## 2. Reusing the eligible-pencil setup with true class independence

Argue by contradiction to existence of a circle repair. In particular there is no ambient ternary functional with independent zero marks: such a functional divided by three would already be a repair. All necessary implication/exchange arguments in Cleanup therefore apply when they rely just on failure of independent zeros. In any partition F=B⊔A there used, B is an actual rational basis and A spans V with ternary nullity m. Write D_y for the TRUE physical B-coordinate support of y∈A. An independent-class mark y must have a B slot off its own projective point in D_y: otherwise it gives an actual dependence within its class. This is the needed replacement for all the single-row nonheavy tests, even for an independent class with very many actual slots.

The short-blocker exchange theorem cited in Cleanup §§1–2 gives an eligible A containing a complete four-point projective pencil S, of vector plane P, because there are ≤4 repeated points. Each line in this proof has at most TWO physically dependent points, since the three dependent points are mutually noncollinear. We record exactly which pencil deductions are being reused:
* In the m=2 or k≥4, k=3 with nonzero target, k=1 with nonzero target, or k=2 with zero target situations of Cleanup §2, at least three pencil labels, or all four, have a single-zero near family with joint annihilator their own point. Some is physically independent, contradicting the off-own slot just proved. Thus only k=2 with nonzero target, or homogeneous k=3, needs treatment. The earlier m<2 and loop exclusions are unchanged. Here k counts slots in the sole projected relation outside S for m=3.
* In the k=2 case write p for the true target on P and q,u for the two outside A slots, Q for their line meeting P in p, and L for its fourth point. Failure forces p to be physically dependent (zero row support all at p). Any eligible exchange previously producing another target on P has to produce a physically dependent target as well. For a z≠p on P, the same joint kernel places D_z on span(z,L). The exclusion of outside-three-space D_y slots for y=q,u in Cleanup §2 needs just one physically independent z≠p and its off-own live slot, which exists. No true rational coordinates are inferred from ternary residues.
* If p is the only physically dependent target available on P (in particular if p is its sole physically dependent point), the single-target support/proportionality argument applies as in Cleanup §3 when the other three P points are independent: all such rows and the independent members of {q,u} have off-own slots. There is at least one independent outsider row because three dependent points cannot lie on Q. Their nonzero restrictions to actual B columns at L are proportional. Among the five distinct labels (S minus p)∪{q,u} at least two are simple because p already consumes one of ≤4 repeats. Their full rows would be proportional. When P contains two physically dependent points, simply use the two-target relaxation in the next section, whether both can arise as exchanges or not.
* Once k=2 cases have all been eliminated under the assumption of no global circle repair (including via §4 below), every eligible exchange retaining S must, in a homogeneous failure, retain a homogeneous k=3 triangle. Thus the homogeneous exchange rigidity of Cleanup §5 holds. Its sets of independent-class rows in S and in the disjoint triangle are both nonempty: no line has three dependent points. On every such row there is an off-own slot. For each pair the two-zero test forces the same proportional nonzero projections on the common L block as in Cleanup §5. At least two of the seven labels are simple; those full physical rows cannot be proportional. There is no circularity: the k=2 repair below requires only the restrictions from §2 of Cleanup plus comparisons among k=2 targets, not homogeneous rigidity.

## 3. Exhausting the enlarged two-target support table

Let p,r' be the two dependent points of P and use the exact three-space coordinates and the live-column inequalities of Cleanup §4. The nine tags in order 0 through 8 are
  110,120,001,101,102,121,111,011,012.
Here 0,1 are the independent-class pencil slots z₀,z₁; 2,3 are q,u; 4 is L. The fixed targets are p=100,r'=010. The respective allowed tag sets for D of rows 0,1,2,3 are
  {0,4,5,7}, {1,4,6,8}, {2,4,5,6}, {3,4,7,8}.
These constraints come from actual one- and two-zero tests and eligible swaps as in Cleanup §4; an exchange target can be either p or r', but never a physically independent point of P. The same live-tag tests are necessary: removing the own z leaves a nonempty set Z; removing from the paired outsider its own and the crossed-index M yields Y; if Y is nonempty it equals Z by proportionality of true live rows. If both nonempty are the full supports then both whole physical rows are live, impossible for distinct axes.

Let m_R be the actual repeat mask on the nine tags, at most two bits; let h_R⊆m_R mark the physically dependent additional point if it occurs here (at most one bit, not 0 or 1). Actual A-indexed own-point capacities clipped to 2 for the degree test alone are 0 if simple, 2 if physically dependent, and 1 if independent repeated. In the last case multiple own B slots ARE allowed; clipping to 1 loses no genuine candidate for the degree test since it has an off-own slot by class independence. No OTHER row in the table can access that indexed tag. At unindexed tags use capacity 1 if simple, 2 if repeated, enough for the clipped test. Actual unit axes require at least two physical coordinate slots. These clipped capacities are not asserted to count genuine physical multiplicities.

The exact verifier below tests all 109 local mask pairs (a superset, as points outside these tags may consume repeats) and obtains 24 quadruples surviving the two-zero tests. Twelve have the existing physical Gram obstruction from Cleanup §4: the two z rows and one outer row wholly supported on three globally simple fork columns have six specified rank-three blocking residues, forcing physical rank at least four despite only three actual support columns. The verifier calls that test only if all three columns are simple and all occur. In the other TWELVE quadruples it verifies these uniform features:
1. The third dependent point t is one of slots 2 or 3, and its row is wholly supported on its own projective point. Write o for the other outsider.
2. The gadget K consists of the three physical rows z₀,z₁,o and all actual B slots in their coordinate supports. Its residue tags have size six and are disjoint from p,r',t.
3. There exists a linear functional of the true ternary three-space that kills at most one tag of K, and NO killed K tag is repeated globally. Thus it kills at most ONE actual K axis. The verifier checks by evaluating all the nonzero F₃³ covectors, not by assigning independent choices to the six labels.

## 4. Turning the exceptional tags into a legitimate circle character

In each remaining quadruple take Y⊆F to be the union of K with ALL marked physical axes at the three dependent classes p,r',t. These three classes are mutually separate from K as sets of actual marks. Every Y residue belongs to the specified three-space. There are three nonzero rational relations, one fully supported INSIDE each of those disjoint classes (not necessarily on every mark of that class), plus the three genuine fundamental coordinate relations on the gadget: one for each of z₀,z₁,o, all support on K. The latter are independent given their distinct A-slot pivots. All six relations are independent because the classes and gadget have disjoint slots. Hence s(Y)=|Y|−a(Y)≥6 while b(Y)≤3. Heredity and m≤3 force s(Y)=6, b(Y)=3, and equality s(Y)−b(Y)=m=3. Moreover the complete indexed rational relation space on Y is generated by just these six relations. It follows that the rational spans of the three separate classes and of the WHOLE gadget are a direct sum, and each dependent class has nullity precisely one. This uses the relation-space dimension, not the false assertion that distinct ternary tags give independent rational subspaces.

On K use the actual ternary functional from §3(3), divided by three. First extend it over V linearly if necessary. Its restriction to the subgroup generated by K lifts to a real additive map (choose a basis of the free abelian subgroup), then to its rational span. All its values modulo 1 are central except at most a single actual zero axis. On each of the three other physical blocks, independently choose a nonzero ternary functional ON ITS SINGLE TRUE PROJECTIVE POINT (equivalently choose some ambient functional nonzero there, independently from block to block). All its marked values are ±1/3 and central. Lift on each actual class subgroup by the same real-basis argument. Because their rational spans and the gadget span are a direct sum, these four real rational-linear functionals glue to one real rational-linear functional on span_Q Y. This yields the required values on genuine Y; no one ternary ambient covector on H was claimed. In fact this simpler gluing does not require tuning one-relation coefficients. It is the rational direct sum, not global 3-saturation, that legitimates the construction.

Use the mixed-tight shell argument of Repair §3: F outside Y splits into an actual rational quotient basis B* modulo span_Q Y and an actual ternary quotient basis A* modulo span_F₃ v(Y) (matroid union on the contracted restrictions). Extend the real functional by zero on B*. Add a genuine ternary shift η/3 annihilating v(Y), specifying its values independently at A* to move each into the CLOSED central third. This leaves B* either central or exactly zero. The whole zero set is a subset of B* plus at most one nonzero actual axis in span_Q Y, hence independent. This contradicts failure of circle repair, uniformly in the size of F. It finishes the two-target shared pencil; §2 then deals with the homogeneous branch and proves §1.

Application limit: the earlier precisely classified large-height quartet W extensions of a zero-old-winding core now hold here; the companion adds (1,1,2,2) for every all-old-bad-values-zero W core. An ambient order-three phase with independent zeros still need not have been obtained in the final configuration. Equal-height double-double intercepts, unlimited repeats, ternary loops, other density strata, and the plane problem are not automatically settled.

## 5. Standalone finite verification

Pure JavaScript, no dependencies; output [109,24,12,12] in the order masks, live-tag quadruples, earlier physical Gram exclusions, new tight-fork repairs.

```js
'use strict';
const ok=b=>{if(!b)throw Error('failed')};
const tags=['110','120','001','101','102','121','111','011','012'];
const D=[[0,4,5,7],[1,4,6,8],[2,4,5,6],[3,4,7,8]];
const all=Array.from({length:512},(_,i)=>i), bit=(m,i)=>Boolean(m&(1<<i));
const pc=m=>m.toString(2).replace(/0/g,'').length, ms=I=>I.reduce((s,i)=>s|(1<<i),0);
const chars=Array.from({length:26},(_,i)=>(i+1).toString(3).padStart(3,'0'));
const dot=(v,t)=>[...v].reduce((s,x,j)=>s+(+x)*(+t[j]),0)%3;
let masks=0,candidates=0,gram=0,repair=0;
for(const m of all.filter(m=>pc(m)<=2))for(const h of all.filter(h=>!(h&~m)&&pc(h)<=1&&!(h&3))){
  ++masks;
  const cap=tags.map((_,i)=>Math.min(2,+(i>=4)+Number(bit(m,i))+Number(bit(h,i))));
  const choices=D.map(I=>all.filter(s=>!(s&~ms(I))&&I.every(i=>!bit(s,i)||cap[i]>0)
     &&I.reduce((n,i)=>n+(bit(s,i)?cap[i]:0),0)>=2));
  for(const a of choices[0])for(const b of choices[1])for(const c of choices[2])for(const d of choices[3]){
    const T=[a,b,c,d];let possible=true;
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
      const Z=T[i]&~(1<<i), Y=T[2+j]&~ms([2+j,5+2*j+1-i]);
      if(!Z||(Y&&Y!==Z)||(Y&&Z===T[i]&&Y===T[2+j]))possible=false;
    }
    if(!possible)continue;
    candidates++;
    if([0,1].some(j=>{const cols=ms([4,5+2*j,6+2*j]);return !(m&cols)&&(T[0]|T[1]|T[2+j])===cols;})){
      gram++;continue;
    }
    ok(h===(1<<2)||h===(1<<3));
    const t=h===(1<<2)?2:3, o=5-t;
    ok(T[t]===h);
    const K=ms([0,1,o])|T[0]|T[1]|T[o];
    ok(!(K&h)&&pc(K)===6);
    ok(chars.some(v=>{
      const zeros=ms(tags.map((tag,i)=>bit(K,i)&&!dot(v,tag)?i:-1).filter(i=>i>=0));
      return !(zeros&m)&&pc(zeros)<=1;
    }));
    repair++;
  }
}
ok(masks===109&&candidates===24&&gram===12&&repair===12);
console.log(JSON.stringify([masks,candidates,gram,repair]));
```
