# Cold1 independent proof audit — signed variable-height waves, universal 25 directions, and rank 14

Date: 29 December 2026. Independent native-Dot symbolic review (no Work/Codex and no external computation environment). **PASS for both manuscripts, including the exact closed-domain five-height lemma and the universal relation-rank-fourteen inference.** No substantive correction required. The constructive geometry and continuous-box certificate are separate from the previous minimal-obstruction theorem. No general-plane colorability conclusion.

## 0. Inputs, independence, and actual checks

I read in full the frozen author sources:
- signed-variable-height-wave-palette.md (13,549 characters);
- twentyfive-directions-and-rank-fourteen.md (12,501 characters);
- verify-signed-wave-five-heights-25.js (2,530 characters).

I independently reconstructed the actual palette, all four within/adjacent-column inequalities for each sign, endpoints and both safe loop windings, the scalar reduction, nested conflict characterization, and exact rotational averaging. I replayed the author source as read, and separately implemented and completely replayed an alternative BigInt exhaustive proof using binary splits of individual sorted coordinates (not the author's multiplicity-group subdivision), binary-search square-root brackets (not Newton iteration), and explicit candidate uncovered endpoints (not the author's sorted interval sweep).

Independent frozen script: verify-signed-wave-25-cold1.js, 4,161 UTF-8 bytes; exact readback and exact replay passed. All computation used the light hosted V8 interpreter. No sampled configurations were used to prove anything.

I also read the actual published antecedents in the user's mathematical notes repository, not merely the claims in the new author manuscript:
- [Sparse rational density and rank thirteen](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/six-colors-relation-rank-thirteen.md), complete raw file, 88 lines. In particular §§2–3 give the product palette and precisely define GOOD for the generic two-independent-loop property, the exact projected relation lattice closure, and the minimal non-GOOD inequality.
- [Two independent loops and rank twelve](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/six-colors-relation-rank-twelve.md), complete raw file, 105 lines. In particular §§1–3 give the arbitrary-target Brouwer argument and exact actual relation absorption, not merely physical target extension.
- [Current public README](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/README.md), 29 December items 16, 29, 31; it verifies the prior 23-directions and rank-thirteen status and explicit dependence chain.

These public inputs are dual-reviewed working manuscripts, not journal certification. I was also the independent Cold1 auditor of the underlying rank-thirteen manuscript and independently re-derived its minimality argument here. The new universal 25-direction theorem does not depend on the rank-thirteen theorem or on Wang–Xue's external symmetric-flatness theorem; the rank-fourteen corollary uses the previously established hereditary six-band theorem, which inherits that explicitly cited external preprint input.

## 1. Signed wave geometry: parameter algebra and profile construction

Fix a rotation. Orient each unit direction to have nonnegative horizontal coordinate c=G(s), with t signed vertical component, s=|t|, G(s)=sqrt(1-s²), and arbitrary orientation when c=0. For 1/2≤b≤Bmax≤2/3, a=b/2 and tau=3b/2=a+b, the specified low/high defaults imply
    0 < B ≤ A < 1, A ≤ sqrt(15)/4, B ≥ sqrt(5)/3.
The largest actual low (or 1/4) is at most a, the smallest actual high (or Bmax) at least b, and G decreases. This establishes all inequalities, including B≤A even when one or both classes are empty. The scalar bound 2B≤W≤2A implies W>1.

Write M=max(B,W−A), P=min(A,W−B), so M+P=W. The bounds on W imply B≤M≤P≤A. In particular, M>0, P<W. For every middle s∈(a,b), the item 2 bounds W≥B+G(s) and W≤A+G(s), together with monotonicity B≤G(s)≤A, imply
    M ≤ G(s) ≤ P,
    M ≤ W−G(s) ≤ P.
Indeed G(s)≥max(B,W−A) and ≤min(A,W−B), and reflection x↦W−x interchanges endpoints. This is exactly the author's M', A'; I use M,P here for clarity.

For each sign of the vertical component independently, construct a decreasing completed graph on [a,b] with endpoint nodes (a,P),(b,M). It has each original datum (s,g_s)=(s,G(s)) for that sign and its complementary reflected datum (tau−s,W−g_s). All middle nodes and their reflections lie strictly between a,b. Compare nodes at distinct abscissae:

* Original versus original: G decreases strictly in s.
* Reflected versus reflected: if tau−s<tau−u then s>u, hence W−G(s)>W−G(u).
* Original s before reflected tau−u means s+u<tau; the required g_s≥W−g_u is precisely W≤g_s+g_u.
* Original s after reflected tau−u means s+u>tau; the required g_s≤W−g_u is precisely W≥g_s+g_u.
* Equal abscissae, including s+u=tau or duplicate heights, demand NO ordering inside the same vertical interval. All node ordinates lie between M,P; endpoints have the required outer order.

Thus grouping all nodes at each common abscissa into a closed vertical segment, joining each segment's lower endpoint to the next segment's upper endpoint by a straight line, gives a genuine continuous polygonal path from (a,P) to (b,M) (decreasing graph with completed jumps). There is no contradiction when P=M: then all nodes have that value. Reflection (s,x)↦(tau−s,W−x) permutes all node data including endpoints and preserves the connection rule. Thus if r_sigma^−/r_sigma^+ denote lower and upper endpoints at any height, respectively,
    r_sigma^−(tau−s)=W−r_sigma^+(s),
    r_sigma^+(tau−s)=W−r_sigma^−(s).
At distinct s<s', every ordinate at s is at least every ordinate at s'; at a jump both one-sided ordinates are allowed in this completed displacement graph. A sign class with no middle data just produces the straight segment with the same identities.

Define the actual periodic tile profile r(z), z∈(0,b), by the positive-sign graph value r_+(z) on a<z<b and the separate negative-sign value r_−(b−z) on 0<z<a. At ordinary arguments take their singleton ordinates, delete every entire horizontal line at a profile jump. The two sides meet at z=a with P, z=0,b with M. These row-height boundaries are also deleted. Each ordinary profile value is in [M,P]. Thus a varying and asymmetric profile is legitimate even if the two sign menus have unrelated jump sets. No assumption of vertical reflection invariance of the palette is made.

## 2. Actual palette and same-color pair geometry

A point in column j has x=jW+q, 0<q<W, and local vertical coordinate Y=y−j tau. Write Y=kb+z, 0<z<b. On the open part q<r(z), color A_(k mod 3); on q>r(z), color B_(floor((Y−a)/b) mod 3). These are separate triples. Delete all column seams, both kinds of row seams, jump lines, and the profile boundary. In one period parallelogram this is finitely many polygonal curves/segments, hence Haar-null, and the palette is measurable. Translations (W,tau) and (0,3b) preserve colors and all seams. In a B row, the local row starts at an unshifted phase a and extends a+b, using r periodically. The A and B tile local q coordinates lie respectively in (0,P) and (M,W); both have width at most P, with strict interior differences.

For any two same-colored off-seam points with horizontal displacement c≥0 in a range c≤1 or c≤P, their column indices differ by j'=j or j+1 only. A column offset ≤−1 yields negative c. For offset ≥2, the difference exceeds 2W−P>W>1 or P, from the same-type local q ranges. If j'=j+1 the actual horizontal difference is W+q2−q1>W−P=M, for either tile type. If j'=j it is <P. In the vertical coordinate both same-type row labels impose a row-index difference divisible by 3, giving a remaining vertical difference in (−b,b) after subtracting 3b n. In particular:
- same column, actual vertical shift t∈[−1,1]: n≠0 impossible because |t−3bn|≥3b−1≥b. Thus both points lie in the same A or same B row.
- adjacent columns, local coordinate difference t−tau: only n=0 or n=−1 could leave magnitude <b. For n≥1, t−tau−3bn has magnitude at least tau+3b−1>b; for n≤−2, t−tau−3bn at least 6b−tau−1>b. These inequalities follow at b≥1/2 (and strengthen as b increases). If t>0 the n=−1 option gives t+tau>b, so actual local row difference t−tau. If t<0 n=0 gives t−tau<−b, so difference t+tau. If t=0 neither option fits. In particular, necessary local magnitude for a nonzero signed t is |s−tau|.

For an actual low direction s≤a, any adjacent-column pair is impossible vertically because tau−s≥b; in the same column the strict horizontal difference <P≤A≤G(s) rules out that displacement. This includes s=a and the horizontal direction t=0. For an actual high direction s≥b, the same-column pair is impossible vertically; any adjacent pair has horizontal c>M≥B≥G(s), ruling it out. This includes s=b and vertical directions s=1,c=0. At b=1/2, equality 3b−1=b is harmless because row interiors require strict local difference <b.

Middle direction: I checked the FULL completed graph, not merely the listed G(s)'s. Take a<s<b and c any value in [r_+^−(s),r_+^+(s)] for positive t=s. It satisfies 0<c≤P<W, so only the two column possibilities. In the following cases row phases are measured in the same relevant A or B row, using unshifted z modulo b when evaluating the profile.

1. Same A row, same column. z2−z1=s, so z2>s>a, and c=q2−q1<r_+(z2)≤r_+^−(s)≤c, impossible.
2. Same B row, same column. In the B row interval (a,a+b), the left point phase z1 lies in (a,a+b−s)=(a,tau−s)⊂(a,b), where the positive half is active. q2−q1<W−r_+(z1)≤W−r_+^+(tau−s)=r_+^−(s)≤c, impossible.
3. Adjacent A columns, same row label after the only possible row reindexing. The residual local difference z2−z1=s−tau<0, hence z1>tau−s>a. Then c=W+q2−q1>W−r_+(z1)≥W−r_+^−(tau−s)=r_+^+(s)≥c, impossible.
4. Adjacent B columns. Residual local difference is again s−tau<0 in the B row interval (a,tau). Thus right phase z2<a+b+s−tau=s, with a<z2<s<b. Then c=W+q2−q1>r_+(z2)≥r_+^+(s)≥c, impossible.

The '<' and '>' at the horizontal difference are exact interior inequalities (q1>0 or q2<W or q1<W or q2>0 as appropriate), even when the profile's ordinate bounds are equal. With z away from deleted seams, comparing to a different argument of the completed graph means using the correct lower/upper one-sided bounds. Therefore c equal to either endpoint or any intermediate jump ordinate is genuinely safe.

For negative t=−s, direct reflection of within-row coordinates, not of the palette itself, gives all four cases. In an A row (0,b) replace each z by b−z. In a B row (a,a+b) replace each within-row phase z by 2b−z (the interval is mapped onto itself since 2a+b=2b); modulo b this is −z. The reflected row coordinates reverse the residual local vertical difference. At each argument where the positive-case proof demanded phase >a and <b, the reflected phase is >a and <b and the original unshifted phase is b−z' in (0,a); there the profile is precisely r_−(z'). Concretely, same-column A right reflected ordinate z'_2>s, same-column B left z'_1∈(a,tau−s), adjacent A left z'_1>tau−s, adjacent B right z'_2∈(a,s). This follows directly from the residual displacements −s and tau−s for the original pair. It yields exactly the above four contradictions with r_− and with c any in [r_−^−(s),r_−^+(s)]. Row labels are already accounted for by the actual residual local difference, so this is not an unjustified assertion about reflecting columns globally. The horizontal inequalities remain unchanged.

At graph endpoint height a and c=P, same column strict horizontal difference <P and adjacent residual magnitude b exclude both possibilities. At graph endpoint b and c=M, same column vertical difference b and adjacent strict horizontal >M exclude both. Both endpoints for both signs are safe even if they are not actual unit vectors. For each listed middle actual direction, its G(s) lies in the completed corresponding signed graph, so this proves safety of all specified directions. The proof does not require any relation constraints or numerical approximation.

## 3. Closed safe rectangle, safe loops, GOOD

The closed lifted rectangle Q=[−M,M] × [b,2b] consists entirely of safe displacements. If two same-color off-seam points had that displacement, the horizontal bound M<W forces zero or one adjacent column (reverse the ordered pair if c<0). In the same column their vertical shift is at distance at least b from every multiple of 3b, even at b,2b or after order reversal. In adjacent columns absolute horizontal displacement exceeds M, contradiction. This proof is independent of the two profile graphs and includes every rectangle boundary.

Normalize by p=x/W and z=y/(3b). The actual period lattice is Lambda=Z(1,1/2)+Z(0,1). Put m=M/W∈(0,1/2]. Then Q becomes [−m,m]×[1/3,2/3]. The closed completed positive safe graph has normalized endpoints (1−m,1/6) at height a and (m,1/3) at b. Connect (−m,2/3) to (m,1/3) inside Q, and traverse the completed polygonal graph backward to (1−m,1/6). The lifted endpoint difference is (1,−1/2), a period vector. This is a continuous safe loop, including the horizontal pieces at jumps. (The graph is plotted with x ordinate and y height, so its completed vertical segment in the parameter graph becomes a horizontal displacement segment.) The same construction below zero uses Q−(0,1), connecting (−m,−2/3) to (m,−1/3), then the reversed INDEPENDENT negative graph to (1−m,−1/6). Winding is (1,1/2). Those two vectors are independent with difference (0,1), indeed an integer basis of Lambda. This avoids ever assuming the palette has vertical reflection symmetry. Degenerate P=M gives straight/constant graph segments, still continuous paths and same windings.

The normalized physical linear homomorphism from the actual generated group G into R²/Lambda maps every listed direction to a safe shift. The finite-generated group is countable even when dense in the plane; its torus image is countable. The union over image points of translations of the null seam set remains Haar-null. Choose a common torus phase shift outside it, after which ALL points of G are off seam. Displacement safety is preserved by this common phase shift and gives a proper coloring on the group. Distinct G-cosets can use the same construction after picking origins; listed edge differences remain inside a coset. Equivalently for every finite graph only finitely many vertex origins are needed. This is not a claim that the off-seam palette itself colors every point of the plane with all unit edges.

I checked the additional invariant required for the previous notion of GOOD, which is stronger than having an ordinary proper six-coloring. The published rank-13 manuscript §3 defines GOOD by an additive homomorphism into an actual two-torus, finite six-color palette with Haar-null seams, every direction safe off seams, and two continuous safe closed loops with independent period-vector windings. The signed construction meets ALL parts; no restriction in that definition to the old fixed-height palette. Different core palettes are allowed. Its closure extends phases while retaining the same palette, rather than replacing them by new physical phases. See §7 below for a re-proof of the needed arbitrary-target loop mechanism. The scalar theorem therefore yields the stronger GOOD property, including endpoints.

## 4. Exact interval reduction without signs

Fix a list of actual heights and Bmax≥b, plus defaults 1/4 and Bmax. Heights ≤1/4 cannot exceed a and only the maximal low height matters; the default 1/4 dominates them. Heights ≥Bmax are high, and the default Bmax dominates them in the minimal high height. Actual heights exactly equal to either default do not change constraints. Remaining heights in (1/4,Bmax) include every possible middle s.

Ignore sign distinctions by imposing all middle-middle comparisons, including mixed signs. This only strengthens the sufficient criterion. Sort the augmented list as t0≤...≤t_(n+1) with repeats allowed; abbreviate g_i=G(t_i). The lower W bounds are exactly the sums g_i+g_j with i≤j, t_i>a and t_i+t_j>tau, and upper W bounds the sums with i≤j, t_j<b and t_i+t_j<tau, after retaining redundant consequences.

Here is the classification by BOTH tile classes and thresholds:
- Lower L cannot involve a low ordinate (t_i>a). Two highs are automatically active, and their strongest bound comes from twice the largest high G (=2B). A middle & high pair always has sum>tau and gives strongest B+G(middle). Middle-middle pairs activate iff sum>tau, as required.
- Upper U cannot involve a high ordinate (t_j<b). Two lows are automatically active, and their strongest bound comes from twice the smallest low G (=2A). A low & middle pair always has sum<tau and gives strongest A+G(middle). Middle-middle activate iff sum<tau.
- Low/high pair activates neither; at t_i=a it is low and at t_j=b it is high, not middle. Middle pair sum equal to tau activates neither: this is exactly the allowed completed jump. The default lows and highs ensure U,L nonempty at every b in [1/2,Bmax], even if no actual heights lie in the window.
- Consequently W exists iff max(L)≤min(U). The W inequalities are non-strict; an equality in two active radical sums does not invalidate them. The b events t_i, 2t_i, 2(t_i+t_j)/3 and the two range endpoints capture all changes in activation, with exact evaluation at events versus open intervals distinct. No eventwise floating approximation is part of the proof.

Suppose some active L pair (x,y) and U pair (u,v), x≤y, u≤v, conflict, so G(x)+G(y)>G(u)+G(v). Activation implies x+y>tau>u+v, strictly. Then:
* if x≥u and y≥v, decreasing G makes the strict conflict impossible;
* if x≤u and y≤v, the strict sum inequality fails;
* if x≤u and y≥v, replace y by y'=u+v−x, so y'<y and y'≥v. Now x≤u≤v≤y' and equal total x+y'=u+v. Concavity of G gives G(x)+G(y')≤G(u)+G(v), by expressing the middle pair as a doubly stochastic averaging of the outer pair (or differentiating the equal-sum section). Since G(y)<G(y') the original conflict is impossible. All arguments lie in the same [1/4,Bmax], G strictly concave and decreasing; equality-coordinate cases are included in these three alternatives.
The only remaining case is strict nesting u<x≤y<v. Even with duplicate values, this implies strict OUTER index inequalities. Let U=(k,l), L=(i,j), k<i≤j<l. For seven ordered values there are exactly C(7,3)=35 possibilities with i=j and C(7,4)=35 with i<j. No independent tie sorting or sign assumption is needed.

For such a strict radical conflict G(t_i)+G(t_j)>G(t_k)+G(t_l), L activation demands b<2t_i and b<2(t_i+t_j)/3. U activation demands b>t_l and b>2(t_k+t_l)/3. Their exact joint activation is the OPEN interval
    (max(t_l,2(t_k+t_l)/3), min(2t_i,2(t_i+t_j)/3)).
Intersections with [1/2,Bmax] preserve its strict endpoint semantics. This characterizes the infeasible b-set as a union of OPEN intervals: every true conflict yields one nested pattern and every pattern with the strict radical violation and b inside its open interval is a genuine incompatible L/U pair. Degenerate or empty intervals cause no loss. In particular a touching seam between two bad intervals might be feasible, and the argument must test the CLOSED target range, not just its interior.

## 5. Exact continuous-box lemma, original replay, and independent certificate

Set Bmax=117/200. The target is: for EVERY ordered 5-tuple in the closed interval [1/4,117/200] (including duplicates), with those two defaults appended, some b in the closed [1/2,117/200] avoids all nested bad open intervals. Numerical values on a fine grid would not prove this. Both exact checkers enclose and certify entire closed boxes in the real continuous domain.

### 5.1 Author checker, exact analysis and actual replay

For each grouped ordered coordinate box in the author algorithm, let D=200*2^64. Every real height lies in a specified closed [L_i/D,H_i/D]. The two fixed default endpoints are singleton boxes. For each integer endpoint t, its scaled G(t/D)=sqrt(D²−t²). The exact integer floor sqrt routine verifies r²≤D²−t²<(r+1)² before returning r, and uses upper bound r if exact, else r+1. Since G decreases,
    D G(actual t_i) ≤ upperSqrt(L_i),
    D G(actual t_i) ≥ lowerSqrt(H_i).
Therefore if upper(i)+upper(j) ≤ lower(k)+lower(l), the strict radical conflict is impossible throughout that box. All other patterns are potential conflicts, not asserted true. Bounds rounded outward are conservative even at exact integer squares.

For each potential conflict, scale the bad b-interval by 3D:
    lower = max(3 L_l, 2(L_k+L_l)),
    upper = min(6 H_i, 2(H_i+H_j)).
All actual bad intervals anywhere in the box lie inside this enlarged OPEN interval: each actual left bound is at least the enlarged left, actual right at most enlarged right, actual strict endpoints give strict inclusion. Discarding empty intervals or those with upper≤lower-target or lower≥upper-target is valid for the closed target due to openness; an interval touching a target endpoint but not containing it creates no obstruction there.

The author sweep starts e=3D/2, sorts by increasing lower endpoint, and if next lower≥e reports a gap at e (already processed intervals can't contain e by maximality of their upper endpoint, and unprocessed lower endpoints≥e). As long as e is updated via an interval with lower<e<upper, the union covers all target points before e, until e itself remains uncovered by processed intervals. A skipped interval with upper≤e does not change this. Coverage of the entire closed target is proved only if e>3D Bmax, not equality. If e=upper-target, a later strictly overlapping interval is necessary for coverage; otherwise the endpoint is a gap. At list end e≤upper-target is an uncovered point. This is an exact finite open-interval test, not an approximate union length.

The author subdivision represents c ordered consecutive coordinates in [L,H] as one group. Initial root contains all five sorted values in [50*2^64,117*2^64] in units 1/D. Choosing one group and splitting into h left coordinates [L,M], c−h right [M,H] over every h=0,...,c exhausts all ordered values by their order relative to the midpoint; equality allows overlap, not omission. All other groups unchanged. A node failing the conservative union test undergoes subdivision, never is claimed impossible. No depth/tolerance cutoff accepted. Integer midpoint of even sum is exact, and unresolved/indivisible case throws. Because the finite execution terminates with every leaf certified, induction on the full split tree proves each point of the initial continuous closed sorted domain has a valid b, not just the dyadic mesh.

Original frozen source replay output (read and evaluated without modification except normal console capture):
    n 5
    nodes 25732
    certified leaves(pass) 13164
    maximum depth(dep) 39
    nested patterns 70
    pattern tests 1801240
    retained conservative intervals 239461
    distinct sqrt endpoints 160
    frontier 0
All built-in exact assertions passed; 25,732*70=1,801,240. I confirmed the root denominator and range endpoints, the enumeration, exact G bracket, all strict endpoint filters, grouping, and absence of silent acceptance. The script's frontier variable is initialized to zero, but safety does not rest on that constant: the work-stack loop actually pops and handles every pending node, and unresolved subdivision throws. The stack was exhausted normally with asserted counts. No sampled point acceptance.

### 5.2 Independent checker, genuinely different subdivision and endpoint test

I reconstructed the proof with a direct ordered-coordinate box rather than multiplicity groups. The alternative exact script has D=200*2^48, five independent coordinate intervals constrained by nondecreasing actual values. Common lower endpoint T0=50*2^48 and upper T6=117*2^48, singleton defaults inserted at every node. The scaled target [3D/2,3D Bmax] is [300*2^48,351*2^48]. It separately enumerates the outer indices k<l and all interior i≤j with k<i≤j<l (assert 70). Monotonic integer endpoint bounds are maintained.

Instead of the author's Newton square root, the independent script does binary search on [0,D+1] with invariant a²≤D²−t²<b², then asserts b−a=1 and both inequalities. Upper=floor for exact square otherwise b. It reconstructs the exact conservative strict-radical rejection and bad open intervals as above. It tests each box via a different endpoint characterization: an open-interval union fails to cover a closed target iff some point among its two endpoints and the right endpoints of retained intervals inside it is NOT contained in any bad interval. To see sufficiency of this candidate list, if the left endpoint is covered and the union stops before or at the right endpoint, the component containing the left endpoint has a finite right endpoint of one of the intervals; it is uncovered (if another open interval contained this endpoint it would extend the component). If left is not covered, left itself works. A right endpoint in the target with equality is legitimately outside the open interval. This is enough for the algorithm even without necessity: each leaf returns only after finding and directly verifying a concrete candidate z in the closed target with z≤lo or z≥hi for EVERY retained interval. No omitted candidate could create a false success; at worst it would subdivide more.

When a box lacks such a witness, independently bisect ONE widest coordinate (middle index among ties) at integer midpoint m strictly between its two endpoints. The branch with x_p≤m tightens all upper bounds of earlier coordinates to at most m; the branch x_p≥m tightens all later lower bounds to at least m, exactly because actual coordinates are sorted. Both are closed boxes, overlap at equality, and cover every admissible ordered input in the parent. Each child maintains the ordering invariant on bounds, checked on entry, and cannot become empty by this rule because the bisected coordinate's midpoint is interior and the other bounds are ordered. No depth cap; width<2 integer units throws if not certified. This binary split independently avoids the author's c+1 grouped children. In particular it proves the complete original continuous root domain by full finite termination, not the author's exact partition replay.

Independent script output, including exact constants and certificate-count assertions:
    total                22917
    certified            11459
    split                11458
    maxDepth                45
    patterns                70
    tests              1604190
    retained            213933
    sqrtEndpoints          153
    witnessChecks       100267
    witnessSum 1051538030002482184192
    witnessMin   84442493013196800
    witnessMax   98797716825440256
    frontier                 0

The script confirms the full-tree identities total=certified+split and certified=split+1, an empty stack, every leaf supplied a valid explicit b witness in 3D units, and exact expected counts. The aggregate witness sum is a deterministic replay check, not a substitute for each leaf's individual interval verification. The independent script was written to the persistent note, read back character-exact (4,161 bytes) and re-run from that readback. Both original and independently generated trees completed, with different denominators, partitions, radical algorithms, and interval tests. This is a robust exact universal real-domain exhaustion, not approximate random/list testing.

Thus the universal five-height scalar lemma is established. If fewer than five actual interior heights occur, pad by copies of the default 1/4 (extra identical low constraints never change the sufficient test). If there are repeated interior heights, they are included in the closed ordered domain, and if actual directions are exactly at either default they contribute no new constraints. Subsequent choice of W between max(L) and min(U) is possible at the identified b. No irrational root need be approximated to define W.

## 6. Rotation averaging and exact constants

For any one unoriented unit direction and a uniformly rotated frame modulo pi, the absolute vertical magnitude is an absolute sine. Its probability of lying strictly between 1/4 and 117/200 is (2/pi) delta, with delta=arcsin(117/200)−arcsin(1/4). Endpoints have probability zero; the argument still permits a selected orientation with endpoints because defaults cover them. Distinct directions need not have independently distributed heights: only linearity of expectation is used. Repeated/opposite-sign heights are counted by directions and then included with multiplicity.

Check the strict estimate delta<3pi/25 independent of any numerical trigonometry. Both angles are in (0,pi/2). The following exact inequalities are straightforward squared rational comparisons:
    16*969² > 15*1000²,
    4*81² < 40000−117².
Hence G(1/4)<969/1000, G(117/200)>81/100. Using sin of the arcsine difference,
    sin(delta) = (117/200)G(1/4) − (1/4)G(117/200)
               < (117*969−40500)/200000
               = 72873/200000
               < 73000/200000 = 73/200.
For the other angle, the classical elementary bound pi>157/50 (already follows from Archimedes' lower 223/71) gives 3pi/25>471/1250. Since 471/1250<2/5 and sin(x)≥x−x³/6 for 0≤x≤2/5 (alternating Taylor with decreasing terms),
    sin(3pi/25)>sin(471/1250)
      ≥ 471/1250−(471/1250)^3/6
      > 471/1250−4/375
      = 5492/15000
      > 5475/15000=73/200.
Therefore strict monotonicity of sine on (0,pi/2) proves delta<3pi/25. The independent script has exact integer asserts for the squared bounds and comparisons. No approximated angle enters the exhaustion.

For N≤25 actual directions, expected number of interior heights < (2N/pi)(3pi/25) ≤6 (for N=0 the count is 0 directly). Since the count is integer, some frame has count ≤5: if every frame had ≥6 its average would be ≥6. Indeed a positive-measure set of frames has ≤5. No generic condition on that frame is needed; endpoint/default treatment already rigorous.

Choose that frame, append defaults and pad as needed, apply the five-height lemma. It establishes the sign-INDEPENDENT stronger scalar criterion, which implies the signed criterion for the actual sign classes regardless of their configuration. Sections 1–3 show that ALL listed actual unit directions are then safe in the same six-color palette and that two independent safe loops exist. Thus every finite menu of at most 25 distinct unoriented actual directions is GOOD. This is stronger than ordinary six-colorability and improves the previously published universal 23-direction bound by two. Any finite plane unit-distance graph not six-colorable must therefore have >=26 distinct unoriented directions, because coloring the full finite-direction Cayley graph colors its restriction. No assertion that a 26-direction witness exists.

## 7. Prior minimal-GOOD theorem and rank-fourteen consequence

I independently checked the actual public rank-thirteen paper §§2–3 as noted above. Its definitive GOOD property is not limited to one specific previous palette: it is the existence of a homomorphism of the actual generated group into a two-dimensional torus with finite six-color palette, null seams, all listed shifts safe and two independent continuously lifted loop windings. I repeat the extension argument to confirm the new signed palette uses exactly its needed hypotheses.

Let F be the core subset of a finite actual menu S. Write L_S=ker(Z^S→G_S) for its FULL actual integer relation lattice (ordinary integer additive vector dependencies). Its rank is s=N−r, where r is the rational span dimension. L_F is exactly the subgroup of L_S supported on F. Project L_S to outside E=S\F, obtaining the actual projected integer lattice P with kernel L_F and rank d=s−s_F. Use an integral basis of P (not an arbitrary saturated substitute) for a d×|E| integer matrix R. Lift each row to a genuine L_S relation including its coefficients on F. The given GOOD core homomorphism assigns safe shifts on F and satisfies all L_F relations, so it defines target elements b∈T^d, the negatives of the core contributions of those lifts. Choices of lifts differ by L_F and therefore do not change b. Solving Rv=b for safe outside shifts ensures all L_S relations; the assigned shifts descend from Z^S to G_S. This uses true integer equations rather than replacing them by rational relations or assuming physical targets.

If R's rational column matroid has two disjoint full bases, solve every target b using the generalized earlier Brouwer argument. Let the two independent safe loops have continuous lifted paths gamma_i(t)=t e_i+eta_i(t), entire real parameter t by quasi-periodic extension, with e_i independent real period vectors and eta_i continuous bounded periodic. Fix arbitrary safe shifts for outside variables not in the two bases, subtract their contributions from the target. In the remaining 2d real parameters, use one loop per basis. The lifted map into (R²)^d is Lt+E(t), where E bounded continuous and L is real invertible: in e_1,e_2 coordinates rowwise, it is two full-rank rational basis matrices in block diagonal form. Given any real lift y of the target, the map t→L^{-1}(y−E(t)) sends a sufficiently large closed ball centered at L^{-1}y into itself; Brouwer gives a real solution, hence a torus solution with every variable safe. Rank d=0 is freely assignable. No binary basis or unimodular determinant is needed. Crucially this uses only the two safe independent loops and retains exactly the same core palette and safe-loop properties upon extension. Our new asymmetric signed palette satisfies them, with the two actual computed independent windings; there is no need to assume its vertical reflection symmetry or old fixed-height safe set.

Consequently if F is GOOD and the outside relation matrix has the two disjoint rational bases, S is GOOD. With no outside rank also true. The U=all GOOD class with the new signed palettes is a legitimate class in the previous argument (indeed the published definition is already generic). It includes the previously established hereditary-density six-band character theorem: if EVERY subset A obeys |A|−2r_A=s_A−r_A≤2, the six-band character embeds in the product palette of public §2 with two independent safe loops. Those loops and the floor-color inequalities were checked in my earlier independent rank-thirteen review; actual public source retains them. No requirement that the new signed wave itself realize the six-band character. Ordinary coloring without safe loops would NOT suffice for this argument.

Suppose the finite menu S0 is not GOOD. Choose an inclusion-minimal non-GOOD S⊆S0 with |S|=N, relation rank s and rational rank r. Every proper F⊊S is GOOD, including empty (choose any of these actual palettes and trivial group homomorphism). Start with any proper F. Rank d=s−s_F outside, E=S\F. If d=0 or the two-copy rational matroid packs two disjoint full bases, closure contradicts minimality. Otherwise the standard matroid union rank formula supplies X⊆E with
    |E\X| < 2(d−rank_Q R_X).
(Indeed the rank of the union of two copies is min_X |E\X|+2 rank_Q(X), and two full bases exist iff this is 2d.) Absorb E\X into the actual core before choosing or fixing ANY phase targets. The new actual relation projection is exactly projection of P onto X, with new rank rank_Q R_X. Thus d strictly decreases and the integer quantity |core|+2d strictly decreases by at least one. Repeat finite times until d=0 or packing possible. If final core proper, it is GOOD by inclusion-minimality and extends, contradiction. Therefore final core is all S, d_final=0. At least one strict decrease occurred starting from any proper F. Comparing initial and final:
    N ≤ |F|+2(s−s_F)−1,
so
    s_F−r_F ≤ s−r−1
for every proper F. If s−r≤2, every proper F satisfies ≤1 and the total subset satisfies ≤2; hence all subsets satisfy the hereditary-density theorem, yielding a six-band character and GOOD, contradiction. Therefore a minimal non-GOOD menu must obey
    s−r≥3, equivalently N=s+r≤2s−3.
This derivation does not use the old direction-count bound 23 except as the old application; it remains valid with the new GOOD guarantee 25.

Now let S0 have actual relation rank ≤14. Every subset's relation lattice embeds by adjoining zero outside its indices, so every subset relation rank ≤14. If there were a minimal non-GOOD subset S, the new universal 25-direction GOOD theorem forces |S|≥26, while the prior minimality inequality yields |S|≤2s−3≤28−3=25. Contradiction. Thus all finite actual menus with s≤14 are GOOD, independent of N, hence ordinarily six-colorable. Every finite non-six-colorable unit-distance graph has at least 15 independent ACTUAL integer relations among its distinct unoriented unit-edge direction vectors, and separately at least 26 distinct such directions. Changing chosen orientations multiplies corresponding relation coordinates by a sign and does not change rank. This is rank of true additive direction dependencies, not the older radial angular-cycle rank or the number of graph cycles.

Inherited dependency: the public hereditary-density theorem's induction ultimately uses prior six-direction three-band (including the stated Wang–Xue arXiv:2612.28987v1 Theorem 1.1 symmetric three-dimensional flatness result), half-character and matroid reductions. Those are the existing published dual-reviewed inputs, not newly proved by the signed wave result. Standard ingredients for the new application are actual abelian relation lattice algebra, matroid union, Brouwer, and exact interval geometry. The independent 25-direction proof needs none of that external flatness chain.

## 8. Verdict, scope and editorial points

PASS signed variable-height wave geometry §§1–5, including FULL strict off-seam pair inequalities for either sign, duplicate and equality cases, actual closed Q, safe loops and genuine GOOD property. PASS universal closed five-height lemma with complete original and independent exact exhaustive replay (no unresolved frontier). PASS strict angular average and all N≤25 directions. PASS rank≤14 via the actual prior stable-palette minimality theorem; a finite non-six witness necessarily has ≥26 distinct unoriented unit directions and ≥15 independent actual integer direction relations.

No mathematical repair requested. The signed geometry manuscript's last paragraph is a historical checkpoint before the now-completed exact lemma; when publishing together, point the reader to the proved five-height lemma in the companion rather than leave the impression it is still open. The author's "only same-sign" statement includes each middle height compared with itself, as I checked. Explicitly retain all endpoint inclusions and seam deletions: the strict radical activation thresholds and OPEN bad b-intervals, CLOSED b target and real ordered height domain are essential. Do not replace them by generic-only geometric reasoning. The sign-independent scalar test is sufficient, not necessary for six-colorability. The reader can independently rerun the author checker or the alternative exact proof script, each proving complete continuous domain coverage from its own full root.

No claim of universal 26-direction or relation-rank-15 ordinary coloring, any seven-chromatic graph, six colors for the full plane, or impossibility for arbitrary menus of ≥26 directions. Non-GOOD is a sufficient-construction obstruction and not equivalent to ordinary non-six-colorability. The density bound N≤2s−3 applies only to inclusion-minimal non-GOOD menus, not to every ordinary non-six-colorable graph with unrelated directions. These reviews establish the manuscript proofs at the stated scope, not external peer certification or a Lean formalization.
