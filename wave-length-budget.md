# A uniform repair budget for near-unit drawings and equality pins

*AI-assisted working manuscript, independently checked, not peer reviewed.*

**Theorem.** Let m designated edges be drawn as arbitrary segments in the Euclidean plane, of lengths dₑ, and let any list of designated equality pairs have lengths tⱼ. Coincident sites are permitted provided the supplied constraints are interpreted on their specified endpoints. If there is no labeling with six colors that separates every designated edge and agrees on every equality pair, then

    1 ≤ m·p_E + L (Σₑ |dₑ−1| + Σⱼ tⱼ),       L=(4+2/x)/π < 1.963,

where p_E=2038573446989/500000000000000000 < 4.07715·10⁻⁶ and x=923677693607/10¹². In particular, in **any drawing** of a graph of chromatic number at least seven with at most 100,000 edges, the sum of the deviations of its edge lengths from one is greater than **0.3017**. This is a total length error, not maximum error per edge. With exact edges and empty equality list, the raw estimate is only the existing pre-repair union bound; it does not reproduce the additional 241 exact edges saved by the published discrete repair. No new seven-witness or overall plane-coloring claim is made.

**Source geometry.** O’Neill–Kirkby–Astra–Fable, [*Six colours suffice for every unit-distance graph with at most 10,689 vertices or 245,510 edges*](https://charlesponeill.com/maths-releases/hadwiger-nelson/hadwiger-nelson.pdf), Definition 4, Lemma 5, §4 and Theorem 3, provide the complete periodic measurable E-wave, with unit-pair agreement probability ≤p_E under uniform rotation and uniform translation modulo the period lattice. Each of the six color classes is, up to null seams, translates by that lattice of a tile T or its horizontal mirror. The lattice cell has area 6xH, H=1/2. The tile has horizontal sections (0,b(y)), 0<y<H. The continuous piecewise-linear boundary b satisfies |b'|≤1, b(H−y)=b(y), b(y+H/2)=2x−b(y) on the first half, and is nondecreasing on [0,H/2]. These properties are checked in the cited §4 on all 2,049 rational knots; no new knot computation is required. In particular area(T)=xH.

**Exit estimate.** Put a=b(0)≤x. The two horizontal tile sides have combined length 2a, and its left edge has length H. The total variation of b on [0,H] is 4(x−a). For 0≤s≤1, convexity gives √(1+s²)≤1+(√2−1)s. Hence the right-edge polyline length is at most H+4(√2−1)(x−a). Thus

    perimeter(T) ≤ 2x+2H+(4√2−6)(x−a) ≤ 2x+1.

For a displacement u, starting points in T whose segment exits T through an edge of length ℓ with outward unit normal n have area at most ℓ(u·n)₊. Indeed they lie in the swept parallelogram of that edge translated backwards along the segment; tangencies and vertex hits are null. This union bound allows nonconvex tiles and multiple boundary crossings. With uniform direction of u, the expected positive projection (u·n)₊ is |u|/π. Sum over tile sides and over its six possibly reflected representatives, unfold translations, and divide by the period area 6xH. Different endpoint colors entail departure from the starting tile (a departure need not change color). Consequently

    Pr[c(y)≠c(z)] ≤ |y−z| perimeter(T)/(π xH) ≤ L |y−z|.

This is the elementary polygon translation/perimeter estimate, not a new integral-geometry theorem. It uses full E-wave tile area, so the bound has *no constant loss at zero*. The rational inequality L<1.963 follows using π>333/106 and the above x. It is harmless when the right side exceeds one.

For a segment AB of length d, choose a site B′ one unit from A along its ray through B (any ray if d=0). Then |B′B|=|d−1|. The event c(A)=c(B) lies in the union of c(A)=c(B′) and c(B)≠c(B′). Thus P(d)≤p_E+L|d−1|. Equality-pair violations cost at most L tⱼ. If the union probability of all violations is less than one, a valid placement exists. No independence is assumed. For several parts that must contract to one label, a spanning tree of equality pairs per part suffices; choose the shortest such tree if desired. Conversely a random coloring satisfies all designated constraints with probability at least one minus the displayed budget. The 100,000-edge example follows because (1−100000·0.00000407715)/1.963>0.3017.

**Any number of low components.** Suppose G is a finite 7-critical marked Euclidean unit-distance graph, H its induced graph on degree-at-least-seven vertices, e=|E(H)|, h=|H|, and L₁,…,L_c its nonempty degree-six components. Pick in each component a pair of distinct high sites having a common marked low neighbor there. Let their distances be t₁,…,t_c. If every selected pair agrees under a proper high coloring, each low component has a slack root and can greedily be colored toward it on a spanning tree, since every low list is at least its internal degree. This is impossible, so

    e p_E + L Σᵢ tᵢ ≥ 1.

A useful variant leaves one component, say L₁, entirely unrestricted. By the Gallai low-cactus bound it has a low site with at least four high neighbors. The geometric four-pin theorem for the same E-wave supplies a pair on this unit circumference whose agreement probability exceeds 19/125. (Among any four such pins one chord is ≤1/2 or ≥11/8, and the published-wave rectangle certificate gives that marginal throughout the two bands.) Agreement of this chosen pair must be spoiled by an H-edge failure or some other selected pair's disagreement. Hence

    e p_E + L Σᵢ₌₂ᶜ tᵢ ≥ 19/125.

More generally merge repeated identical equality requirements rather than charging them twice, and replace the agreeing forest on high sites by any forest implying all selected equalities. If one pin pair itself serves both low components, retain its agreement marginal alone: the earlier ≥37,281 high edges / ≥1,633 high sites applies whenever its length is in the four-pin bands.

**Finite geometry examples, exactly two components.** With selected t₁,t₂≤1/5, the first bound gives e≥52,684 and h≥2,116. With t₂≤1/40 and the other component unrestricted, the second gives e≥25,245 and h≥1,219. Using t₂+⋯+t_c≤1/20 in the second gives e≥13,208, h≥750, for any c≥2. In each example use L<1963/1000 and p_E<407715/10¹¹, divide and round up. For the high-site conversion use [Ágoston–Pálvölgyi's incidence bound](https://arxiv.org/abs/2006.06285) e≤1.94h^(4/3), equivalently check (50e)³>97³(h−1)⁴ at the stated integer. The short-distance examples supersede the corresponding rectangle-only Fréchet estimates. All implications are conditional on specified low geometry; a highly separated candidate with several components is not ruled out.

AI-assisted working manuscript; not peer reviewed.
[Exact numerical replay](verify_two_low_wave_limits.js).
