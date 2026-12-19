# Induced finite unit graph exercising the rank-three syndrome exception

Companion to [radial cycle syndromes](radial-cycle-syndromes.md). All coordinates below refer to the origin as ring center. The [deterministic checker](verify_radial_cycle_example.js) uses exact rational enclosures; it verifies the induced graph rather than only a noninduced choice of edges.

Write a=1/sqrt(3), b²=(5+sqrt(5))/10, b>0, x=(a²+b²−1)/(2a), y=sqrt(b²−x²). Put A=(a,0), B=(x,y), C=((a+x+sqrt(3)y)/2,(y−sqrt(3)(x−a))/2). AB is unit by construction and ABC an equilateral triangle (C=A+Rot(−60°)(B−A)). Their radii are respectively a,b,c>1 for the last (a and b are both <1; the checker encloses C_x>1). Add a centered regular equilateral triangle on the a-ring, starting with argument (cos,sin)=(3/5,4/5), and a centered regular pentagon on the b-ring, starting with (5/13,12/13). Both polygons have side 1. The exact unit graph on these eleven points consists precisely of the three disjoint cycles. All 44 remaining pairs differ from 1 in squared distance by more than 0.003 (the minimum certified lower bound is 0.003822678270737918). Positive squared distance is also checked for those 44 pairs.

Their independent signatures are {aa}, {bb}, and {ab,ac,bc}. Thus the syndrome needs three residual types: aa and bb plus any one of ab,ac,bc. Picking ab produces exactly the local shape not resolved by the residual-graph lemma, but picking ac or bc fixes it. This deliberately exercises the proof step, not a claim that this 3-chromatic test graph is difficult to color otherwise.

For the all-singleton subcase take separately full regular 3-, 19- and 43-gons centered at the origin with side 1. Their respective radii r_n=1/(2sin(π/n)) satisfy n/(2π)<r_n<n/4. Hence the difference between consecutive radii exceeds 1, and every cross-ring pair is a nonedge. Within each polygon only neighbors are unit pairs. C is spanned by three distinct singleton loop types as predicted. Adding an analogous fourth sufficiently distant odd polygon also shows why merely passing h≥4 does not imply high chromatic number.

JavaScript verifier (ran in standalone ECMAScript; integer/rational enclosing arithmetic; intended edges are exact by their equilateral/regular polygon constructions, not by 'interval contains 1'):

Run `node verify_radial_cycle_example.js` to replay the construction.

---
Developed with GPT-6.2 Astra Ultra and independently checked. Not peer reviewed. This is a scoped result on the [Hadwiger–Nelson problem](https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026), not a resolution of six versus seven.
