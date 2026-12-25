# Independent angular verification of the isolated simple/alternating six-five rim exclusion

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

Companion/corroboration to the [direct forced-strip proof](isolated-full-rim-elimination.md) of the isolated full rim exception. This is NOT a second independent global discovery: both arguments use the same newly derived forced narrow wedges and retained-arc closures. The angular proof explains exactly why the previously fixed-inner-plus-rim obstruction actually needs only those forced closures, not the entire prescribed inner disk.

## 0. Assumptions and finite local classification used

Let the plane (or a domain containing the open disk of radius 17/10 about p) have disjoint open six-hue regions dense in the domain and proper for all actual unit pairs, in the locally finite Jordan semialgebraic map setting of the full-site and witnessed/balanced rim manuscripts. F_h denotes closure of U_h, L(x) its closure hue list. Assume the exceptional isolated full rim configuration and the local finite wheel compiler's audited surviving normalized types:
* p=0 is full, q_j=e^{i jπ/3} are six exact-five unit neighbors, and each open 60-degree arc A_j of S(p,1) between q_j,q_(j+1) supports both labels {j,j+3}.
* The local sign cells of p relative to the six q_j circles have the surviving simple or alternating assignment after global hue relabeling, rotation/reflection. We use the common normalization in which inside rim label a_j=j, outside b_j=j+3. The narrow (two-near) cell N_j has some actual hue j near p. In the simple mask the three-near cell M_j has local hue j+1 (the same as N_(j+1)), and q_k omits k+1. In the alternating normalized representative M_j has local hue j for even j and j+1 for odd j, and the six q omissions in order are (4,2,0,4,2,0). The other alternating mask is obtained by rotation through60° and adding1 to the hues (omission list becomes (1,5,3,1,5,3)); the other simple orientation is obtained by the compiler's reflection/relabeling. Apply the following proof after one of these symmetries. The finite enumeration reducing the exceptional local configurations to these representatives is imported from the companion's exact compiler, not rederived here.

Only the arc closure pairs {j,j+3}, the local narrow-cell hue seeds, and the indicated supported centers of the retained boundaries are used below. In particular no assumption of a prescribed whole inner disk is made.

## 1. Forced allowable hue families throughout the interior unit disk

For actual y in U_h with 0<r=|y|<1, its inward unit cap on S(p,1) is the open arc of directions n with n·y>r²/2, length 2 acos(r/2) strictly between120° and180°. The two opposite closed rim arcs A_h and A_(h+3) lie in F_h, by the prescribed rim pairs. No point of either arc can be unit from y, by closure-to-open exclusion. Their connectedness forces each of the two arcs to lie entirely in one strict sign (inside or outside the cap). Both cannot be inside because opposite points would lie in a cap of length<180°. Both cannot be outside because the outside cap has length strictly less than240°, while a connected circular arc containing the two opposite closed 60° arcs must have length at least240° (their two complementary gaps each have length120°, so its omitted gap can be at most120°). Thus exactly one of the two arcs is inside. In particular y is strictly near the TWO consecutive full-rim centers at its endpoints.

Write A(r)=asin(r/2) in degrees. The exact inside-cap crossings with the six q_j for r∈(0,1) divide the punctured disk off the six unit circles into the following twelve open cells:
    N_j: angles (60j+30°−A(r), 60j+30°+A(r)),
         near exactly q_j,q_(j+1);
    M_j: angles (60j+30°+A(r),60j+90°−A(r)),
         near exactly q_j,q_(j+1),q_(j+2).
This follows directly by comparing the angular cap centered at y of half-width90°−A(r) with the six equally spaced directions (and 0<A(r)<30° ensures all twelve intervals are nonempty). Each N_j is connected (radial interval with continuous positive angular half-width). The preceding near-arc rule gives N_j only the two possible hues {j,j+3}, and M_j only the four possibilities {j,j+3,j+1,j+4}.

## 2. Exact even-walk propagation on opposite narrow wedges

Every point y strictly near q_j,q_(j+1) and with 0<|y|<1 has an actual geometric unit neighbor in the OPEN opposite wedge N_(j+3). Indeed its direction is within60° (strictly) of the midpoint direction 60j+30°: intersect the two near-direction caps. Along the opposite midpoint radial ray the distance to y starts at |y|<1 as the radius tends to zero, and tends to >1 as the radius tends to one (the angle is at least120°, so limiting distance squared ≥1+|y|²+|y|>1). Every positive radius<1 on that ray is strictly inside N_(j+3). The intermediate value theorem gives a unit neighbor at positive radius<1, hence an arc of such unit neighbors in the open wedge. In particular this applies to each y∈N_j and, symmetrically, each point in N_(j+3).

The graph of unit edges between two such open connected opposite wedges has one even-walk class on each wedge. Proof: for u in the first wedge choose two nonparallel unit directions a,b to neighbors in the open second wedge (possible because there is an actual open arc of choices). For small angles t,s define δ_a(t)=a−R_t a and δ_b(s)=b−R_s b, where R is rotation. The four-step path
 u → u+a → u+δ_a(t) → u+δ_a(t)+b → u+δ_a(t)+δ_b(s)
has all edges length one, and its intermediate points lie in the appropriate open wedges for sufficiently small t,s. The endpoint map at (0,0) has two independent derivative directions −Ja,−Jb, so its image contains a neighborhood of u by the inverse function theorem. Therefore every even-walk component of the first wedge is relatively open. As they partition its connected domain, there is just one. The same applies to the opposite wedge.

This geometric propagation also works in a proper dense-open two-list coloring with missing boundary points. Say a point of one of these two open wedges is PURE h when some full open neighborhood contained in that wedge has only actual hue h interior points. Such a neighborhood lies in F_h by density. An actual hue-h point is a pure seed by openness. If u is pure h and |u−v|=1 with v in the opposite wedge, every nearby y to v can be paired with u'=u+(y−v) in the pure neighborhood, preserving unit distance and u'∈F_h. Hence no actual y there can have hue h. Since the local list has just {j,j+3}, v has a whole neighborhood pure in the other hue. This proves propagation along a finite even walk even when its intermediate points are uncolored boundaries. The local p seed of hue j in N_j therefore forces the whole N_j pure hue j. In particular its entire closure lies in F_j. The opposite wedge is pure hue j+3.

Now any actual hue j+3 point in M_j is impossible by its unit neighbor in N_(j+3)⊂F_(j+3), and similarly any hue j+4 point there is impossible by its neighbor in N_(j+4). Thus the necessary M_j list reduces to exactly the two POSSIBILITIES {j,j+1}. (It is not asserted that these both occur.) This is the crucial wedge/overlap rigidity, independent of a canonical fixed inner coloring.

## 3. Retained crossing arcs forced into the other hue's closure

The circle boundary between N_j and M_j, entering the q_(j+2) cap, is the connected unit-circle arc
             Γ_j^in: θ=60j+30°+A(r), 0<r<1,
centered at q_(j+2), with closure endpoints p and q_(j+1). If q_(j+2) supports hue j, then the ENTIRE closure of this arc must belong to F_(j+1). Here is the precise local component proof.

Fix an interior arc point x. N_j's purity implies x∈F_j; there are actual hue-j points approaching x from N_j outside B(q_(j+2),1). The local finite incidence hypothesis yields a fixed connected open hue-j map region C with x∈cl C and some outside points: only finitely many regions meet a small neighborhood, so one occurs along a subsequence. Since the center q_(j+2) supports hue j, no actual hue-j point has distance exactly one from that center, and connected C is wholly on its outside side. Suppose contrary that actual hue-j points on the M_j side approach x arbitrarily closely. By the same local finite argument a fixed connected open hue-j region C' has x in its closure and lies wholly inside the center's unit disk. But this is impossible by the connected-incident same-hue sign theorem. Briefly: choose fixed strict outside/inside witnesses from C,C'. For any actual hue-j z sufficiently near the supported center q_(j+2), both strict distance signs to those witnesses persist. Properness and connectedness of each region keep its sign uniformly throughout. Pass to x in their closures and obtain |z−x|=1 for ALL z in a nonempty open set of hue-j points near q_(j+2), impossible. Thus a small M_j-side neighborhood of x has no hue j actual points. By its reduced two-hue list and density, hue j+1 fills its actual open points densely. Hence x∈F_(j+1). All x on the open arc have this property; closedness adds p and q_(j+1). The arc itself with endpoints is connected inside F_(j+1). This proof explicitly excludes disconnected islands approaching the boundary from a forbidden side; it uses local finiteness at each interior x, not a global uniform separation.

The other crossing, from M_j leaving the q_j cap into N_(j+1), is
             Γ_j^out: θ=60j+90°−A(r), 0<r<1,
centered at q_j, with closure endpoints p and q_(j+1). If q_j supports N_(j+1)'s hue j+1, the identical argument (M_j on the inside, N_(j+1) outside) forces the entire closed arc into F_j.

We need these forced CLOSED arcs, not the stronger conclusion that one connected actual open hue region fills the whole M_j along them. In either case the actual N hue on its own side already puts the arc in its closure as well.

For the simple normalized representative q_k omits k+1. Every Γ_j^in is retained in its local p pattern, and its center q_(j+2) omits j+3, hence supports hue j, so it is forced into F_(j+1) as above. For the alternating representative, M_j is hue j (same as N_j) for even j and hue j+1 for odd j. Thus Γ_j^out is retained when j is even and Γ_j^in when j is odd. For even j, center q_j's stated omission is distinct from N_(j+1) hue j+1 (check j=0,2,4 gives omissions4,0,2 versus hues1,3,5). For odd j, the center q_(j+2) omits respectively 4,0,2 (j=1,3,5), distinct from hue j. Thus every retained crossing required below is forced into the corresponding other hue's closure. This check is preserved by the rotation/relabeling of the other alternating representative. We do not need to show the entire M_j cell has its canonical local p hue.

## 4. Why the angular obstruction needs only the forced connected arcs

Let r∈(1,√3) be a target radius, δ=acos(r/2), and G(s,r) the unit-angle threshold for source s∈[r−1,1]. For each hue h we will exhibit a connected forced subset K_h⊂F_h inside the CLOSED unit disk, containing p, such that the exact angular forbidden interval computed in the previous fixed-inner/rim proof still holds. Indeed if a target y of radius r has distance ≤1 to some point in K_h, its distance to p is r>1, so connectedness yields a point of K_h at distance exactly one; then y cannot be actual U_h. Thus angular exclusion may be certified by the forced subset alone. No actual hue assignment of the remaining inner region is assumed.

### Simple representative

In the previous normalized simple complete-disk example, hue h's inner spiral interval at radius s is
             L_h(s)=60h−30°+A(s)  to  U_h(s)=60h+30°+A(s).
The connected pure N_h closure supplies the upper boundary U_h(s) (and p and the whole corresponding rim arc). The lower boundary L_h(s) is exactly Γ_(h−1)^in, so its entire closed arc belongs to F_h by Section 3. Their union, or just the two endpoint curves together, is a connected subset K_h containing p.

The two boundary points at any source radius s give forbidden target angular intervals
            [L_h(s)−G(s,r),L_h(s)+G(s,r)] and
            [U_h(s)−G(s,r),U_h(s)+G(s,r)].
Each of these unions over s∈[r−1,1] is connected: it is the continuous image of the connected product of that radial interval and [-1,1], by (s,t)↦L_h(s)+tG(s,r) or U_h(s)+tG(s,r). The two unions overlap at s=1, since L_h(1)=60h, U_h(1)=60h+60°, and 2G(1,r)=2δ>60°. Therefore the combined forbidden set includes the ENTIRE interval between its extreme endpoints. These extremes are just those computed in the earlier simple forced-annulus proof because L_h≤U_h:
    min L_h−G = 60h−30°−B(r),    max U_h+G = 60h+60°+δ,
where B(r) is the exact optimizer from the alternating annulus manuscript. The angular interval contains no wrap ambiguities in its lifted relative frame. This reproduces the full earlier inner forbidden interval using only forced arcs connected at p.

### Alternating representative

Use the normalized alternating representative above. Subtract one from all hue names to match the earlier alternating complete disk's notation, if desired. In the normalized notation here the broad hues are even and cusp hues odd (the original manuscript used the reverse parity before adding one). Each hue h has inner central direction C_h=60h+30°. For a cusp hue (h odd here), the pure N_h is EXACTLY the canonical cusp wedge of halfwidth A(s), so its connected closure supplies the entire inner forbidden interval computed earlier for the cusp.

For a broad hue (h even here), the canonical broad boundary angles are C_h±K(s), with K(s)=60°−A(s). These are Γ_(h−1)^in (left) and Γ_h^out (right). Both retained arcs have just been forced into F_h. The pure N_h closure supplies the central narrow sector with halfwidth A(s); it is connected and both boundary arcs meet it at p. Their union is a connected forced subset K_h containing p. The expanded forbidden angular intervals from the two endpoint curves at each s have centers C_h±K(s) and halfwidth G(s,r). For each sign separately their union over s∈[r−1,1] is connected by the same continuous-product argument. At s=1 their centers are C_h±30°, halfwidth δ>30°, so these two interval unions overlap. Hence together they supply a whole forbidden interval with exact extreme half-width max_{s}(K(s)+G(s,r))=60°+B(r), precisely the broad-hue inner forbidden interval of the previous alternating forced-annulus proof. (The pure N_h additionally supplies the center, but is not needed for this overlapping interval argument.)

This verifies the entire previously calculated maximal angular forbidden lists for both representatives using *only* forced connected closure subsets of the actual map. The remaining overlap-cell interiors may be arbitrarily recolored or disconnected and do not affect these necessary exclusions.

## 5. Invoke the forced-annulus contradiction (same earlier exact proof, now without fixed inner fill)

In both types the exterior rim closure arcs are precisely the previous prescribed arcs for each relevant hue: in normalized simple notation the outer arc hue h is centered Θ_h=60h+210°, halfwidth30°; in normalized alternating notation the same formula holds since C_h=60h+30° and its outer arc is opposite. Under the odd/even relabeling in the alternating construction this matches the previous companion exactly. Section 4 duplicates all its inner necessary forbidden intervals. Thus the earlier exact allowable-list derivations apply verbatim. They did not require a particular exterior assignment beyond these closure exclusions.

In the simple case, each gap centered at θ_j=j60 has only its compulsory hue j+4 through radius s₀=√(3/2), and for s₀<r<√3 a strict mandatory sliver remains at its right edge (offset (k(r),g(r))). In the alternating case, each gap has its designated compulsory cusp hue (in the original notation before +1, hue0 in the gap centered at0), and later a strict mandatory sliver on the opposite edge. The quantities g(r)=A(r)−30°, k(r)=30°−B(r) satisfy k<g. Main intervals and optional gap hues were completely classified in the earlier two forced-annulus manuscripts from these very exclusions.

The exact distance contradiction is then identical: take earlier forced gap arc radius s<s₀ sufficiently near s₀, later radius r<17/10 sufficiently near 17/10 and a strict interior point in its same-hue mandatory sliver. Choose earlier angles near the two ends of the opposite-side full gap. The limiting squared distances computed in the earlier proof are
   d_max²=439/100−(17/1600)(6√185+18√37+102√5−102)>1,
   d_min²=(1778−102√185)/800<1.
These strict margins allow all choices to be inside the open forced sectors at radii strictly below 17/10. The earlier connected forced arc belongs to the compulsory hue's closure by density of actual open hues and its unique allowable label. Any point in a sufficiently small later mandatory-sliver neighborhood then has unit distance to some point of that connected earlier closure arc, forbidding the compulsory actual hue by closure-to-open contact. No other hue is available in the mandatory sliver. This creates an open hole contradiction. Reflection of the angle signs handles the two branch orientations exactly as in the fixed-inner proofs.

Thus no such isolated full six-five exceptional rim with the audited surviving local masks can occur in a proper locally finite witnessed/balanced map covering a neighborhood of the radius-17/10 disk; in particular none can occur in the hypothesized whole-plane map. The prior restriction of the angular obstruction to a fixed complete inner disk is now removed for THIS exceptional classified configuration.

## 6. Scope and collaboration

This is an independent angular/list verification of the same elimination the main proof derives from a smaller one-arc connected-strip conflict. It should be treated as a supporting corroboration of that theorem, not two separate discoveries. The finite surviving mask classification is imported, and our explicit sign/wedge/closure checks explain its use continuously. The argument's decisive new point is forced purity of the narrow cells and forced closure of retained boundaries even when disconnected other hue islands occupy some overlap cells. It does not assume those cells are entirely canonical. Finite local incidence is essential in Section 3; the exact normalized rim profiles are essential throughout.

This does not exclude general full sites with other rim structures, remove the witnessed/balanced/saturated hypotheses of the exceptional-rim classification, or settle arbitrary six-colorability. No new numerical finite-class compiler is asserted here.

**Scope clarification.** the open radius-17/10 local-domain implication in this manuscript is CONDITIONAL on already having one of the explicitly stipulated surviving normalized masks. It does not claim that all rejected masks can be discarded within radius 17/10; some compiler apex pins are at radius sqrt(3), beyond that local disk. The whole-plane exceptional elimination imports the full compiler independently. The corrected main proof obtains an all-mask obstruction in the open radius-√3 disk by choosing an inward apex perturbation. Here the smaller radius 1.7 remains conditional on a normalized survivor.