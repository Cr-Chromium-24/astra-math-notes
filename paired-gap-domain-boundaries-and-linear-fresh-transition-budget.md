# Paired boundaries across pure circular bands and a linear lower bound for fresh interfaces

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

In the thin-sheet, edge-free, exact-four switch chart, a gap between genuinely consecutive leaves has a single pure open phase component whose boundary connects the two different leaves in each spatial half. On at least one half the boundary must cross a strict forbidden crescent on actual fresh transition edges, to transverse depth comparable to the entire gap width. These compact crossings can be taken pairwise disjoint across *all* gaps. The null length of the switch levels therefore gives a positive linear lower bound on real fresh interface length, not only recurrence at a perfect family of points. This is a local structural theorem, not an obstruction to every such chart or a solution of the full plane problem.

## 1. Inputs, normalization and names

Fix the same realized selector throughout. Write H_v for its ordinary regular closed hue supports, S_v for its closed essential supports, and Λ_vw for the actual closed transition edges. At a point z, the graph on its essential labels whose edges occur there is connected; edges lie in both of their essential supports. The essential supports cover the plane. Two connected subsets of one H_v have a single weak sign for their mutual unit-distance comparison (singletons allowed); in particular every ordinary connected parent has diameter at most 1. These are the connected-graph and ordinary sign laws used in *Two-sided cycle flux at the ends of each genuine circular transition leaf* §§1–2 and *All side-support crossings are fresh; at most four opposite-protected contacts on a mixed continuum* §§1–2.

Use the corrected *Reciprocal circular cut sets and exact monochromatic bands* §§2–4, *Full ordinary inverse lenses and a supported protected bypass at every visible double cut* §1, *Exact square switch charge and a second protected spine* §3, and *Opposite pure flanks, signed square degree and null switch length* §4. We record exactly the prior chart facts required:

* The two portal hues are c,d; a,j are the common source hues; k,l are the two remaining hues. Its straight central transversal ℓ is y(s)=y_ref+s n with unit vector n. Each genuine level t has one source center x_t in H_a∩H_j∩H_c∩H_d and a genuine point y(t) in Λ_cd, at distance 1 from x_t. At y(t) its whole ordinary joint component in H_c∩H_d is a nondegenerate closed arc on the unit circle S(x_t). Distinct centers give disjoint joint components and hence disjoint whole Λ_cd components. The clean chart contains no fresh supports.
* The genuine level set E is relatively closed, has length zero in this chart, and t↦x_t is bi-Lipschitz on an inner trim. With e perpendicular to n, put A_x=(x−y_ref)·e; the chosen transversal root has (y(t)−x_t)·n=√(1−A_x²) uniformly near 1. We can trim so the other root on ℓ is more than distance 1 from the chosen root, and every pair of centers under test has distance sufficiently small compared with the uniform constants below.
* Between consecutive genuine levels the whole intervening open portal band is exclusively one ordinary hue i∈{c,d}. Its source gap has the opposite hue b, where {i,b}={c,d}. For a full internal gap with the exterior opposite-color strict brackets, there are compact connected bridges from its first source endpoint to its second in H_a∩H_b and in H_j∩H_b. We only use such gaps. For simultaneous conclusions take [α,β] with genuine endpoints and inside genuine outer bounds having strict levels of both colors beyond them on both sides. This is the standard internal trim of *All side-support crossings* §1. An artificial collar is not a genuine gap.
* Under those margin conditions the relevant endpoints are internally supplied in the sense of that paper: each is a limit of endpoints of doubly bridged gaps of either source hue. Consequently, for z∈B:=H_c∪H_d with 0<|z−x|<2, both points of S(z)∩S(x) lie in F, the closure of the open complement of H_a∪H_j∪H_c∪H_d. In particular F⊂S_k∪S_l. Only §5 below needs this additional supply at a chosen endpoint.

No geometrically chosen point is presumed to have any old or auxiliary charge. The boundary connections below are obtained directly from essential and ordinary geometry.

## 2. One open component; two boundary connections

Fix such a gap (t₀,t₁), put x_m=x_(t_m), y_m=y(t_m), g=t₁−t₀>0 and ρ=|x₁−x₀|. On its transversal interval the distances to x₀ exceed 1 and to x₁ are below 1 (increasing positive-root branch). Set
    V={z: |z−x₀|>1 and |z−x₁|<1}.
The two ordinary bridges and the point-versus-connected sign law exclude H_a,H_j,H_b from all of V, not just its part in the portal.

Let O_i be the complement of the union of the other five *essential* closed supports. It is open and contained in S_i⊂H_i. The connected pure portal band is contained in a single component D of O_i. Its closure lies in one ordinary H_i parent P, which is compact of diameter at most 1 and contains y₀,y₁. The one-sided comparison of P with x₀ and x₁ in H_i, tested at a strict band point, gives
    P⊂{z: |z−x₀|≥1 and |z−x₁|≤1}.                              (1)
The two line comparisons force P∩ℓ=[y₀,y₁]: any lower branch at or below the far root for x₀ is more than distance 1 from y₀, while the upper root for x₁ bounds the height above. The full interval is in P by closure. The endpoints have both essential portal hues, so D∩ℓ=(y₀,y₁), and ∂D∩ℓ={y₀,y₁}.

At every z∈∂D there is an essential label other than i, since O_i is open and locally connected, and a point of O_i on the closure of D would belong to D. Also z∈S_i by closure. Connectedness of the actual graph gives a *true incident edge* at z. Thus
    ∂D⊂⋃_(h≠i) Λ_ih,       ∂D∩V⊂Λ_ik∪Λ_il.                     (2)
The latter is generally not an exclusive single fresh label.

In each closed spatial half-plane bounded by ℓ, there is a compact connected K contained in ∂D and containing both y₀ and y₁. For the proof take a half-disk with diameter on ℓ large enough that its circular boundary misses the closure of D and both endpoints are interior to its straight boundary. Let T be the intersection of ∂D with the closed half-disk. If the endpoints were in different components of T, separate them into two complementary nonempty clopen pieces T₀,T₁, using component=quasicomponent for compact metric spaces. On the disk use
    f=dist(·,R²∖D)−dist(·,cl D),       h=dist(·,T₀)−dist(·,T₁).
The common zeros are empty. Along the boundary f>0 on the straight segment between the endpoints, f<0 on the complementary open boundary arc, and f=0 only at the endpoints, with h having opposite signs. Hence the normalized boundary map (f,h)/|(f,h)| has degree ±1: its two arcs stay respectively in the open right and left semicircles, between −i and +i. This contradicts its extension over the half-disk. Taking the component of T through both endpoints proves the assertion; it does not require a locally connected boundary or a Jordan curve. The two half-continua meet exactly at the two endpoints. Each connects the distinct actual Λ_cd leaves at their genuine transversal points, inside the boundary of the very same open phase component D. The continuum itself need not be an arc nor everywhere in Λ_cd.

## 3. A separated crossing in the strict crescent

Write u=y₀−x₀ and w=(x₁−x₀)/ρ. On the positive-root branch,
    2ρ u·w−ρ² = 1−|y₀−x₁|²
              = g [(y₁−x₁)·n+(y₀−x₁)·n].
The bracket is bounded below by a positive uniform constant on an inner trim. Since g is comparable to ρ, u·w≥κ>0 uniformly (decrease κ if necessary). Choose the side of ℓ corresponding, on S(x₀) at y₀, to the short angular direction from u toward w; in case w=u either side works. Every point p∈S(x₀)∩P is within chord distance 1 from y₀ and hence has its angular displacement θ from u in [−π/3,π/3]. On this short arc the halves of ℓ correspond to the two signs of θ, since the other line intersection has distance >1 from y₀. On the chosen side the sign is toward w; the separation of its argument from arg(w) is at most the larger of π/3 and arccos κ. Consequently
    (p−x₀)·w ≥ min(1/2,κ)=:c₀.
After trimming to ρ≤c₀, the reverse triangle inequality from S(x₁) and (1) give
    dist(p,S(x₁))=1−|p−x₁|
          =[2ρ(p−x₀)·w−ρ²]/[1+|p−x₁|] ≥ c₀ρ/2=:d.              (3)

Take K from §2 in this chosen half. Let G_m=K∩S(x_m). They are nonempty compact sets of separation at least d. All of K away from G₀∪G₁ is in V by (1), and so in the closed set T'=K∩(Λ_ik∪Λ_il) by (2). There is a component C of T' meeting *both* G₀ and G₁. Otherwise the compact subsets G₀∩T' and G₁∩T' have disjoint images in the compact zero-dimensional quotient of T' by components; separate them by a complementary clopen partition. Pasting the two clopen pieces to their respective G_m gives a disjoint closed cover disconnecting K. This proof also handles an empty intersection or empty T'. In any other half in which G₀,G₁ happen to be disjoint the same argument gives a crossing, with its own possibly small positive separation; no such separation on the other half is needed.

There is in fact a compact connected T_g⊂C strictly inside V with diameter ≥d/2. Apply ψ=dist(·,G₀), a 1-Lipschitz function on C which takes 0 and a value ≥d. Some component of the compact middle slab d/4≤ψ≤3d/4 meets both end levels: if not, clopen-separate those two compact level traces in the slab's component quotient and adjoin the two exterior sublevels/superlevels including the respective endpoints to disconnect C. Its range has width d/2. It meets neither G_m and (1) gives the strict inclusion in V. In particular
    T_g ⊂ ∂D∩V∩(Λ_ik∪Λ_il),       H¹(T_g) ≥ diam T_g ≥ c₀ρ/4.    (4)
Here H¹ is normalized as ordinary length, and ψ(T_g) already contains an interval of the displayed width. Realm of (4): true fresh **incident-i** edges of the same selector, outside the clean portal, confined to the boundary of its actual phase; not a putative continuous path of a single fresh label.

## 4. Disjointness across gaps and total length

If two different gaps have the same target hue i, their ordinary H_i parents are distinct. Choose a genuine level separating the two gap interiors (one of their endpoints suffices), with center x∈H_i. One transversal interior point from each lies on strict opposite sides of the unit circle of x, by positive-root order. Their lying in the same parent would violate the ordinary point law. Hence their sets (4) are disjoint. If the target hues are opposite, the strict crescent for one excludes H_b whereas the other compact crossing lies in H_b. These sets too are disjoint. All lie in a fixed bounded neighborhood of the trimmed portal, by containment in parents of diameter at most 1.

For *every* such gap family, countable additivity on disjoint compact Borel sets and the bi-Lipschitz bound give a uniform c>0 such that
    H¹(⋃_g T_g) ≥ c Σ_g (t₁−t₀).
In particular for all gaps interior to genuine [α,β] with the stated exterior margin, this is at least c(β−α), since the omitted genuine levels form a null set. At least one of the four fixed pairs ck,cl,dk,dl accounts for at least one quarter of this lower bound on that union, by subadditivity. We assert neither finite total length nor a macroscopic diameter for a particular fixed pair component.

## 5. A second linear budget on actual circle footprints

At an internally supplied endpoint x=x₀ (likewise x₁) every z∈T_g lies in B and satisfies 0<|z−x|<2. This follows from (1), its strict form in V, and ρ<1: if one of the two distances is below 1 and the other above, both lie strictly between 1−ρ and 1+ρ. The two simultaneous circle intersections
    q_±(z)=(x+z)/2 ± √(1−|z−x|²/4) R((z−x)/|z−x|)
with a fixed positive right-angle rotation R are continuous, have their images in F by the chart input, and satisfy q_++q_−=x+z. Their footprints are compact connected subsets of S(x). At least one has diameter ≥diam T_g/2, hence is a genuine circular arc (or the entire circle) in F, of length ≥c₀ρ/8. Choose one such footprint on the lower endpoint circle of each gap. Distinct gaps have distinct lower endpoints and hence distinct centers; distinct unit circles intersect in at most two points. The countable intersections do not cost any H¹. The union of these supported footprints in F⊂S_k∪S_l has length ≥c'(β−α) under the same internal margins. Unlike (4), these footprints are essential protected supports approached by open protected-only regions, **not** necessarily true transitions.

There is also a two-way label rule even along the *mixed* crossing. For a point z∈T_g and q=q_±(z) interior to its branch footprint relative to S(x), z∈H_k implies q∈S_l, and z∈H_l implies q∈S_k. For if z∈H_k and q∉S_l, closedness of S_l and the interior footprint give a whole circular subarc about q in S_k⊂H_k. The point-versus-connected sign law at z forces the unit distance to have an extremum at q on this subarc. Differentiation on the smooth circle implies z−q is radial; as it has length 1, z is x or 2q−x, contradicting 0<|z−x|<2. Interchange k,l for the other direction. In particular when z has *both* fresh ordinary hues, any such interior branch image has both fresh essential hues. This argument does not apply to the endpoint of a footprint or a constant branch.

## 6. What remains

The null switch set itself need not carry positive length. The lower bounds above live on real interfaces *away from the portal* and on physical protected footprints on unit circles, sourced by the complementary bands whose widths sum to the whole interval. No distinction is lost between an old supported edge balance, an auxiliary two-sided cycle flux, and this new boundary continuum. The new incident edges have endpoint hue c or d, not necessarily the old common hue a on the old marked carrier. In particular there is no contradiction with that carrier's thin protected sheets. No upper bound incompatible with these length budgets has been shown. A zero-length perfect family of genuine switches and the unrestricted six-color question remain open.
