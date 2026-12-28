# A quantitative tracked-flower hole with radius at least Δ/18: use positive stress directly

Under exactly the connected 26-piece Hausdorff-matching and six-hue assumptions of the [qualitative and linear matched-flower hole theorem](flower-26-linear-gap.md), there exists ε>0 such that for 0<Δ=R−R0<ε, the open disk D_R contains an open ball of radius **at least Δ/18** disjoint from the closures of all 26 tracked pieces. No unspecified extra pieces are constrained. The proximity/enlargement threshold ε is still existential and this is not an enlarged coloring or a global six-color lower bound.

**Dependences.** The starting geometry belongs to Philip Gibbs and Jaan Parts. Use the [verified original Gibbs–Parts 26-closure tiling](plane6_flower_ten_caps_v1.md), its robust palette-forcing lemma, the closed-cover parity contact recovery, and the rank-39 unilateral jamming lemma. Let S_i be true matched compact closures, S their union, and h=max over closed D_R of distance to S. As before h≤ε+Δ; use S_i^h for the true closed h-neighborhoods. Take ε sufficiently small for the subsequent fixed geometric neighborhoods. Same-color unit conflict is forbidden between any two points of the actual tracked union, including across matched pieces.

### 1. An improved bound for the two h-thickened C–V contact locations

At P=P_0 use unit directions w_±=(√91/10,±3/10). Their angles satisfy 0<θ<18° since sin18°>3/10. The two points P+w_± are relative-interior points of the original unit-circle arc centered at P from S_- to S_+. This is the common edge of V_0 and O_0; opposite interiors fill its two sides. It is disjoint from every other original compact cell (a regular closed third cell could not accumulate at such an interior edge point without overlapping one of those interiors). Choose small **separate** open windows B_+, B_- about these two sites, compactly contained in D_R0 and a positive distance from all original cells other than V_0,O_0. They may be disconnected; this is important. For small Hausdorff mismatch only pieces of hues 1 or 0 can occur in them, by the palette lemma; this follows directly from shape separation and does not invoke a global coloring of the windows.

Choose a small convex neighborhood N of P. For all p,q∈N let d=|q−p|≤1/100; make N small enough that the test points p+w_± and their displacements up to size 2d remain in the appropriate B_±. For p,q∈S_C^h∩S_V0^h∩N choose w=w_+ or w_- with |w·(q−p)|≥3d/10, possible because the mean of the two squared projections is at least 9d²/100. If d>0, put g=|p+w−q|−1. Then
  |g|≥d(2·3/10−d)/(2+d)≥(59/201)d>(2/7)d,
  |g|≤d.
At z=p+(1−g/2)w, one of the distances to p,q is ≤1−|g|/2 and the other ≥1+|g|/2. For example for g>0 the p-distance is exactly 1−g/2 and the q-distance at least 1+g−g/2. For g<0 the signs reverse.

If h<|g|/4, choose a point y of the actual tracked union arbitrarily near a nearest S point to z, with |y−z|<h+η. Choose η>0 with 2h+η<|g|/2. Then y lies in the chosen remote window. Each of S_C and S_V0 separately has true witnesses within h of both p,q. After the move z→y and these witness moves one distance is still strictly below one and the other above. Within each connected actual piece, approximating the closure witnesses preserves that straddling and gives an actual unit neighbor of y. Thus y can have neither of the two possible hues in that window, a contradiction. Here z∈D_R, so its distance to S is ≤h; no density assumption was made. Therefore d≤14h, including the zero case. Rotate the construction at the other four P_i.

### 2. Only five of thirty bars pay the 14h penalty

Perform the audited parity contact construction on the closed h-thickenings. At every P_i where the direct triple C,E_i,E_(i−1) is obtained, choose that point; otherwise for P'_i **choose the point of the C^h,E_i^h,V_i^h triple**, not its midpoint with the opposite triple. The C^h,E_(i−1)^h,V_i^h companion lies within 14h. Uniformly, P'_i is within h of S_C and S_Ei and within 15h of S_E(i−1). The prior T' and U',L' contact recoveries cost only h for each required closure. Because every genuine closure has diameter at most one, on all five PP_(i+2) bars, all five P_iT_i bars, all ten UT/LT bars and all five UL bars (25 bars) the upper length is 1+2h. On the other five, P_(i+1)T_i, the bound is 1+16h. Each outer mark has exact norm R0+Δ. This asymmetric choice preserves *both* central PP endpoints at tolerance h; charging 15h to every PP bar would lose much of the gain.

Rotate the recovered tuple to the usual P_0,y=0 gauge. For sufficiently small fixed test neighborhoods all configurations are within the infinitesimal-jamming error neighborhood, rotation included. The earlier qualitative unilateral lemma gives δ=||dX||≤B h for some finite **uniform** B. For instance with maximum bar constant 16 one has 2mδ≤max(32h+256h²,δ²); choose δ<m, h≤1 and take B=(32+256)/(2m). The constant B is used only in a second-order term and need not be numerically known.

### 3. Direct stress summation and linear coefficient

Normalize the positive stress so the per-vertex radius weight is one. With t=√5 the per-row edge weights in order PP, any PT, any UT/LT, UL are respectively
  (15−3t)/10, 3t/5, (15+3t)/10, (5+3t)/10.
They are the earlier independent explicit weights, divided by the positive radius weight. Consequently for any dX at the reference framework,
  sum_edges λ_e(a−b)·(d_a−d_b) − sum_outer a·d_a = 0.
All ten exterior squared differences are 2R0 Δ+Δ². Expanding the exact new bar squared lengths and canceling the linear terms gives the identity
  10(2R0 Δ+Δ²)
    = sum_edges λ_e (|a+d_a−b−d_b|²−1)
      −sum_edges λ_e |d_a−d_b|² + sum_outer |d_a|² .
The middle term is nonpositive and the last is ≤δ² (not a new first-order loss).

Let W be the sum of the 30 bar weights and J the sum of λ_e C_e, with C_e=2 on 25 bars and 16 on the five special PT bars. By multiplicities 5,10,10,5 one has W<46 and λ_PT<27/20; hence
  J=2W+70 λ_PT=50+60√5<373/2.  Also sum_edges λ_e C_e²<256·46=11776.
Since R0>21/10, for sufficiently small ε with (11776+B²)h≤5, the identity implies
  20R0 Δ ≤ 2J h+(11776+B²) h² < 378 h < 180R0 h.
For Δ>0 also h>0 by the qualitative local obstruction. Therefore Δ<9h. All smallness choices are consistent: first the fixed arcs, windows, jamming coefficient m, gauge test neighborhoods and B; finally decrease ε uniformly using h≤ε+Δ<2ε. No threshold depending on an individual realization is chosen.

If z0 maximizes distance to S in the closed disk, z1=(1−h/(2R))z0 has norm ≤R−h/2 and distance to S at least h/2. The open ball of radius h/2>Δ/18 at z1 is inside D_R and misses all tracked closures. This proves the advertised strictly conservative coefficient, not an optimal ratio. Mere finite displacement of marked vertices does not imply it: all matched-piece hypotheses, including same-hue cross-piece propriety, remain essential.

Supplementary [standalone exact check of the normalized stress constants and the coarse strict inequalities](verify-flower-26-stress-gap18.js): run `node verify-flower-26-stress-gap18.js`. Two independent internal mathematical reviews passed; this is not external peer review. The decisive argument for the improvement is the stress identity and its per-edge tolerances, not a numerical matrix inversion.
