# Aligned critical p7: any proportional distinct pair with independent third in a selected path colors

> Working manuscript developed with GPT-6.2 Astra Ultra. Independently checked by two internal reviews as part of the stated proof chain; not externally peer reviewed. The full planar six-colorability problem remains open.

Frozen 27 December 2026 Beijing local date. Abstract finite path coloring plus exact arithmetic pure-residue chord lemma. New scoped exclusion for aligned critical local-unit p7, independent of the order of the nonproportional cross residue. It handles the remaining two-/three-projective-line patterns with an actual repeated line and different leading inverse classes as detailed below. This does not on its own assert completion of all aligned/unaligned p7 critical regimes; combine with separate audited selector and proper-path results.

## 1. Pure residue step for same projective line and distinct inverse classes

Assume the aligned critical setup of square-rank-one-p7-critical-proper-path.md, i.e. α=c_k=e/(6·7^k) equals a free positive depth level. Torsion-optimal generator s, free level S=s^{7^r}, primitive torsion ρ depthα, their leading vectors independent over F7 as in the p5 aligned proof. The leading subgroup H in the finite quotient of angular units by principal units of depth>α is F7², with full-self vector twice the half-self leading vector in common normalization. All selfs lie in H.

Let two actual half-self units x_i,x_j (sign-normalized principal) have full-self leading vectors scalar proportional, v_i=c v_j, but distinct inverse classes. Thus c∈F7* outside±1, choose any integer representative 1..6. Their coordinates from S,ρ separately proportional because of leading independence. Hence their free exponent difference in x_i/x_j^c is divisible by 7^{r+1}, and their primitive torsion exponents differ by a multiple of7. Each ratio component has depth≥7α (possibly infinite); this uses the valuation power rule at the critical α=h0 or smaller, and the next deeper torsion depth. Consequently
    v(x_i/x_j^c−1) ≥ 7α.
Write δ=x_j−1 of valuation α. Integer binomial expansions including inverse yield
    x_j^c−x_j^{-c}=2cδ−cδ²+O_v(>2α),
    x_j−x_j^-1=2δ−δ²+O_v(>2α).
Also x_i−x_j^c and x_i^-1−x_j^-c have depth≥7α, since all units. Therefore
    (a_i/a_j) / c ≡ 1 modulo depth>α,
where a_i=x_i−x_i^-1, a_j=x_j−x_j^-1 and dividing by a_j of depthα turns the >2α error into >α. The rational unit c differs from its Teichmuller root τ of residue c by relative depth≥e>α. Adjoin τ if necessary (order dividing6), preserving the optimal normalization.

Orient actual cross z so its reduction equals c (rather than c^-1). The exact chord difference with q=a_i/a_j,
    (z−q)(1−1/(zq))=a_i a_j,
has second local-unit factor because c≠±1. Thus v(z−q)=2α>α, so z/τ depth>α. This proves the cross image in the finite quotient at cutoff >α is PURE prime-to-7 residue τ; its doubled step is pure residue of order3. No assumption on actual cross free exponent or on other p-primary directions. Killing the entire prime-to-7 part of the quotient makes this doubled step zero.

## 2. Abstract path lemma after killing pure residue

Suppose a genuine selected path has middle leading self B, first leaf V=dB with d∈F7* outside±1 (up to sign d=2 or3), and third leaf C independent of B. The first doubled cross D is pure residue by §1. The other doubled cross E arbitrary in the angular quotient. This finite abelian quotient splits into prime-to-7 residue part and 7-primary P; project annihilating residue part, preserving the independent self vectors B,C in H=F7²⊂P. Now D=0 and E has arbitrary p-primary coordinate. It suffices to color the gauged path in this projected group (then cosets/pullbacks as usual). The two physical cross neighbors of first leaf see the same projected middle site because D vanishes.

Case E∉H. Fix χ on H mapping B,C to3/7. Extend to the finite subgroup <H,E>; uniform extensions evaluate E in translates of circle grid of order ord(E mod H)≥7, so at least one has circular distance≤1/3 from zero. Middle and C have self phases proper; assign middle phase thirds, and choose C-leaf phase offset putting the two gauged cross phases within proper closed band [1/3,2/3]. The V-leaf's self cycles are order7, since V=dB in H. For each such cycle the list of allowed colors is the two hues other than its one sensed middle color. That middle hue is nonconstant along the cycle: V generates the same cyclic subgroup as B and middle coloring proper on B-steps. Therefore lists not all equal and the elementary odd-cycle two-list extension applies. (Choose adjacent differing lists, start with a color absent from the terminal list, traverse the other direction greedily.) This completes path even though V's phase itself need not lie in middle-third band.

Case E∈H. Write E=xB+yC, x,y∈F7. Project H to Z/7 by φ(B)=1, φ(C)=λ∈F7*. Then middle self1, C-leaf self a=min(λ,7−λ)∈{1,2,3}, doubled E shift s=x+yλ mod7. The positive finite companion verify-p7-critical-proportional-line-path.js freezes 15 proper middle and C-leaf cycle arrays witnessing:
    a=1: s∈{0,±2,±3};
    a=2: s∈{0,±1,±2};
    a=3: s∈{0,±1,±3}.
Each middle self edge, leaf self edge and two cross neighbors explicitly checked, 420 exact comparisons. Exhaust all 49 pairs (x,y), trying λ=1..6: every pair has an admissible projection with one of these positive arrays. Middle and C then properly colored. V still maps to nonzero d and D=0, so as above its p-cycle receives nonconstant two-element lists and colors. This proves the abstract path lemma. No negative template assertion or unrestricted 3-ring theorem.

## 3. Selector application to leading projective lines

If leading inverse labels are all distinct and the five self vectors lie on two or three projective lines, at least one repeated actual line pair exists. With five roots and ≤3 lines the sole missing pair (outsiders) cannot be the only repeated pair. Apply standard repeated-pair path selection treating projective lines as classes: a repeated core pair with different-line outsider gives its prescribed path; a core and outsider same line with other outsider different gives a both-outsider path; if both outsiders same repeated line with a core and some different-line core, opposite core cycles select the same-line core as middle with one outsider and the different core. These exhaust (including the repeated core pair case with both outsiders same its line). Thus a genuine selected path has same-line middle/leaf and independent third. Because all inverse labels distinct, the proportional pair distinct up to sign, §1 applicable. Other configurations with any repeated actual inverse label should use the companion manuscript's higher-edge all-twist/proper-path theorem; if the sole repeated inverse label is the missing outsider pair, line selection can use a repeated core pair on another line or an actual core/outsider pair of distinct inverse labels whenever 2/3-line configuration permits, checked separately by the full class census if necessary.

## Scope
Exact necessary arithmetic and positive 15-panel proof, no restriction on residue order or principal relative order of nonproportional cross E, nor on extra p-primary components. This removes every aligned critical p7 configuration admitting a path with proportional distinct middle/leaf and independent other leaf. In combination with the companion manuscript's independently frozen proper-path/repeated-class alternatives, should cover the remaining two-/three-line no-proper-path census after that census is explicitly cross-checked. Critical unaligned case and zero depth distinct; no whole-p7/square/plane conclusion in this note.
