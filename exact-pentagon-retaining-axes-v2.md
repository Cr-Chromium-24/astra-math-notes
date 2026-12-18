# A chordless active-path site has at most two retaining axes

Use the ordinary-terminal [full true fan](exact-pentagon-path-full-fan-v1.md): S(Y)=a,b,c,h,d, robust cycle d-h-c-a-b-d, active pairs ah,bc,bh, and positive pure directions c:0°, a:θ. A unit neighbor is retaining if it contains all five labels of Y. This includes a full neighbor and an equal-list five-neighbor. We prove that retaining neighbors lie on at most two diameters of Γ_Y, hence there are at most four.

Choose the genuine c ray at 0° and genuine a ray at θ, 0°<θ<180°, from the full fan. Use its true common directions β∈(0°,θ) for ac, γ∈(θ,180°) for ab, and δ∈(θ+180°,360°) for ch, regarded cyclically. The other two true contacts have directions r for bd and s for dh, in the short full arcs I_b and I_h respectively. In particular the full arcs satisfy θ<B_min≤r≤B_max<θ+180°, 180°<H_min≤s≤H_max<360°, B_max<H_min, and the entire inner gap (B_max,H_min) is genuinely d on all its compact subintervals.

We may choose the pure d direction α **after** selecting the five contact directions; choose it in
    
                 (B_max,H_min) ∩ (s−180°, r+180°).

The intersection is nonempty since B_max<θ+180°<r+180°, H_min>180°>s−180°, B_max<H_min and s−180°<r+180°. Thus both (r,α) and (α,s) have length strictly less than 180°.

Let W retain the whole list of Y. Neither tangent of Γ_W through Y may sit between two true directions of a retained color along an interval of length <180°: the witness W would be straddled. In detail the open interval (β,γ) is blocked by a, the open interval between γ,r inside I_b is blocked by b, the open interval between s,δ inside I_h is blocked by h, and the cyclic open interval (δ,360°+β) is blocked by c. Their union removes all directions outside the closed interval from max(γ,r) to min(δ,s), apart from the five contact directions themselves. This is a comparison of true directions at the center with a retained witness; it asserts nothing about detached support near the center. Now d is retained too, so (r,α) and (α,s) are forbidden. The remaining candidate α itself is a genuine d sector, so an actual short arm at that tangent would be singleton d against W, impossible. Consequently both antipodal tangent directions must belong to {β,γ,δ,r,s}. There are at most two antipodal pairs in five directions, giving the bound.

In addition there cannot be two retaining neighbors on the diameter whose tangents are ±β. At the β tangent the short arms of both circles would have exactly a,c (the contact direction is interior to the binary sector between the pure c and pure a rays). The actual a direction θ points strictly toward one of the two antipodal centers. The arm on the other circle is strictly exterior to the disk of the first off Y by external tangency, contradicting nonstraddling in a. This refinement does not forbid two antipodal retaining neighbors on an arbitrary other allowed axis. No bound is asserted for neighbors that omit one of the five labels.

*AI-assisted research (GPT-6.2 Astra), independently checked; not peer reviewed. This is a scoped result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508).*
