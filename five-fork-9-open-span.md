# No adjacent highs in the open separate-edge span

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the fixed jointly terminal sample of [the high-primary theorem](five-fork-high-primary.md), and a five-site Y in a high component with no four–five edge. Suppose its active graph consists exactly of the pairs pi,pj,de, with k the missing letter. No passage hypothesis is needed in this note. Put Y=0; write J for positive quarter-turn, e_t for the unit vector of bearing t degrees, and Γ_Z for a unit circle about Z.

At each interior radius n of an exact de arc on Γ_Y take the perpendicular q=±Jn carrying a genuine p sector. It is unique. Take the shortest closed arc of directions containing these q and denote its **open interior** by I. Its length is below 180°. These facts are justified below.

**Claim.** Two high neighbors A,B of Y at unit distance from one another cannot both have perpendiculars in I. Here a perpendicular means either sign of JA or JB as appropriate. This does not yet treat the endpoints of I or a radius outside the span. It is a local restriction, not an exclusion of the fork.

## 1. Interpolation and opposite arms

Use [the sector and projection results](five-fork-1-projection.md). In particular the shortest closed arcs of full directions of p,i,j,d,e at Y have lengths below 180°, the arc of p misses those of i,j, and d,e are attached. The p sector at one perpendicular to each de activation is given by [active-pair deletion](active-pair-deletion.md), since p is isolated among p,i,j after deleting d,e from the robust graph. Both perpendiculars cannot carry p directions. All the chosen q are in the short p arc, as required.

Orient each such radius by using n′=−Jq, possibly the negative of the original radius. The full directions of d,e at Y project with strictly opposite signs onto n′. The assignment of signs is constant on this family. Indeed if reversed for two such choices q₁,q₂, one of d,e would have all its full directions in the short interval between q₁,q₂: the two regions of directions with the prescribed opposite sign patterns are precisely the open short intervals between q₁,q₂ and between −q₁,−q₂, respectively. This contradicts the genuine sectors of each of d,e beyond the ends of the p arc in [Part 1, §3](five-fork-1-projection.md). The signs remain strict for −Jq with q anywhere in I by positive linear combination of two bracketing radii.

Consequently at Y in sufficiently small punctured sectors we have
                   
                  q : just p,      −q : only i,j      (q∈I).

Indeed d,e miss both directions, i,j miss q, and p misses −q. Throughout, a direction of a full support means a limit of normalized secants from that support, so absence gives an actual missing sector.

Let W∈Γ_Y be high with perpendicular q∈I. It misses p by the true directions of both signs in the p sector, using [nonstraddling](equal-four-1-contacts.md). Thus its list is exactly ijdek by the no-four–five hypothesis. On Γ_W at Y in the direction −q there is an exact ij arm: neither letter alone can face W. In particular W activates ij.

There cannot be three such high sites with **distinct** q. Order their q along I. The ij arms at Y supplied by the outer two project with opposite strict signs onto the middle radius W. Their union through Y contradicts nonstraddling against W. In particular the high sites in these two open arcs of Γ_Y are finite, even allowing both choices of W on each axis.

## 2. Two lifts

Suppose A=e₀ and B=e₆₀ are both high as in the claim. Let q_A=ε_A JA and q_B=ε_B JB be the chosen perpendiculars in I. At A the i,j supports near A are confined to the same radial side of Γ_Y, according to the sign of (−q_B)·A, using the actual ij arm at Y on Γ_B. A positive sign means the closed disk, negative the closed exterior. At B the corresponding sign is that of (−q_A)·B. Similarly d,e near either point have the opposite radial assignments given in §1, using their actual components at Y.

Write
                  
                r_A=ε_B,       r_B=−ε_A,       ω=ε_A ε_B.

Then r_A,r_B are exactly the i,j signs just found. Call the member of d,e on the i,j side at A the letter m, and the other one l. Since the radial signs for each of d,e change from A to B by the factor ω (the sign assignment at −Jq is constant), m at B has sign ωr_A=−r_B.

On Γ_B near A on the side opposite i,j, there is therefore an exact kl arm: p is absent, m is on the other side, and k,l are compulsory against B. Likewise on Γ_A near B on the side opposite i,j there is an exact km arm. Hence A activates km as well as ij.

Consider the other arm of Γ_B at A. On a sufficiently short punctured arm p,l are absent, leaving i,j,m,k. No site here can be high: its order is at most four and B is a neighboring five-site. Thus neither ij nor km can occur together here by the [active-pair corollary](prepared-triple-rule.md) at A. Each list needs at least two labels against B. It is therefore a pair with one from each group, constant on this arm by closedness and connectedness. It cannot use k, since a k through-arc at A on Γ_B would have transverse witnesses from the actual km arm on Γ_A at B. Rename i,j so this arm is im.

## 3. The missing leaf is tangent

At A the i arm just obtained points strictly to the radial side r_A, so has projection of sign r_A toward Y. The activation of ij on Γ_A at Y uses radii
                   
                          e_(180°+ε_A t),       t>0 small,

since the arm there points along −q_A. Thus at these interior radii the i arm still has strict projection sign r_A. By [the one-component sign comparison, §1](equal-five-edges-1-rules.md) every full j direction at A has sign −r_A on those radii. This comparison uses only the actual i arm and exact ij activation, not an equal-list component. But every such direction has weak sign r_A toward Y by the radial side restriction. Thus the direction must be perpendicular to A and the strict tests at positive t select just
                   
                                    ω JA.

## 4. The one-sided rim and the wedge

On Γ_Y about A, generic positions (locally constant lists, dense by the relative-boundary test for finitely many closed sets) either send k or are exact de: p is absent, and the only nonsenders are exact active pairs by [Part 2](five-fork-2-triples.md). On each short punctured side the generic status is constant. Indeed by §1 there are no other high sites sufficiently close to A on Γ_Y. A common limit in this punctured arc of the two statuses would retain k,m at a low site near A, impossible because A activates km. The status closures cover, so connectedness gives constancy.

On the side with tangent ω JA the status must be de. To see this put n=B−A and v=e₃₀, perpendicular to n. The k arms at A and B from §2 consist, at equal sufficiently small absolute angular offsets t, of the points
                   
                Z_A=A+(1−cos t)n+r_A sin(t)v,
                Z_B=B−(1−cos t)n+r_B sin(t)v.

Indeed v points outward relative to Γ_Y at both ends. Hence
                   
              |Z_B−Z_A|²=(2 cos t−1)²+(2+2ω) sin² t,

strictly above one for ω positive and below one for ω negative. If the specified Γ_Y arm sent, it would carry k throughout by closure. Fix a short point of this arm off A. Its squared distance to B is strictly below one for ω positive and above one for ω negative, since JA·(B−A)>0. These comparisons persist against Z_B for t sufficiently small. Thus Z_B would strictly straddle one on the union through A of the two k arms there. This proves the required status, so m occurs on the indicated Γ_Y arm.

We now have m on two bounding arms at A: that Γ_Y arm with tangent ω JA and the im arm on Γ_B with tangent −r_A v. The smaller wedge has tangent aperture 60° or 120°. It contains the entire sufficiently near closed j support. Indeed all j secants limit only to the first tangent by §3, and all j points lie on the closed side of Γ_Y into which the second arm strictly enters. In a small angular neighborhood of the first tangent the other bounding arm is absent; the indicated closed side is exactly the side of the smaller wedge there. This also follows by straightening the two transverse circles.

Every target is cuttable at order five by [boundary cuts](high-link-cuts.md). The [wedge test, §4](nonfull-edge-preparation.md) with source j and target m contradicts terminality. This proves the claim in both lift cases.
