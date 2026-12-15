# 4. Detours and alignment at a parity boundary

Part of [Equal five-label edges](equal-five-edges.md). Continue [Part 3](equal-five-edges-3-parity.md), retaining its full-side parity boundary and opposite omissions. Use the comparisons of [Part 1](equal-five-edges-1-rules.md) throughout. Take X=0, let qⱼ be the limiting slot positions, and measure angles from q₀. The words read

                          old                     new
                  A  P₁ K  L  K  P₅        M  K  P₂ B  P₄ K

where A,B disjoint active pairs and P_j are activated pairs at four K-switches. The two walks A,P₁,P₂,B and A,P₅,P₄,B in the disjointness graph D have length three. The letters L,M are nonsenders, meeting A and B respectively by opposition. Use the given generic samples with pairs fixed. Normalize old negative and new positive by reflection with the obvious relabeling of slots. A full side is required for the slit when taking a particular pair of opposite changed positions; any changed nonsending position in the full parity is fixed all along that side near the parameter.

## 1. A high test at an unchanged position

If q₀ is high, P₁=P₅. Indeed put Y=q₀. At old generic angles, Y₂ and Y₄ cannot send by their columns, so are P₁,P₅ from the primary lists at q₁,q₅. Both are active at Y with K-switches by the transverse primary rule. Y₃ near X is therefore an exact pair avoiding both. If P₁≠P₅ they use all three labels outside A, forcing Y₃=A, impossible as A is active at X. Similarly q₃ high gives P₂=P₄ after exchanging words and rotating indices.

If P₁=P₅ and P₂=P₄ then the slits at the opposite changed positions give a common leftover ℓ on true rays 210,330. It cannot occur at q₀ or q₃ by strict straddling, so is the fifth label outside A∪B. Since P₁ avoids A, P₂ avoids B and both avoid ℓ, the first switched pair at 1 is exactly B, and that at 2 exactly A. In particular q₀,q₃ are both low.

## 2. The only unequal-leg case

If one of the two equalities fails, its corresponding unchanged position is low. At a low q₀ the new list M must be an exact active pair meeting both A and B: it meets B by opposition, its union with A has size ≤3, and a triple containing B is impossible with A. Likewise a low q₃ forces a cross pair L. Now some switched pair differs from the mere alternation B,A, so it uses the fifth label z. Indeed any neighbor of A other than B in the disjointness walk is a two-subset of B+z other than B, and conversely.

We therefore have two disjoint edges A,B, a cross edge and an edge to z: four distinct edges. Only the path of length four can have these. Its entire order, up to renaming and exchanging A,B with a rotation by three and an exchange of the words if necessary, is

                      z — u — v — w — t ,        A=uv, B=wt.

Thus P₁=P₅=wt and P₂,P₄ are zu and uv in some order. Here q₃ is low and L=vw. Also q₀ is low: otherwise Y₃ in §1 must avoid wt and L by its two adjacencies and its column. That forces zu, active at X. Thus M=vw as well.

In particular q₃ is a robust triple vwt by the change between two exact pairs. Its circle near X admits only z,u in the sense that these two cover the trace there, by complement coverage and the absence of k. When P₂=zu and P₄=uv, the slit gives true rays v:210 and z:330. At the old A activation approaching slot 0 from below, v has negative projection and hence every u direction has positive projection. This excludes 90. At the new zu activation approaching 120 from above, z projects negatively so every u direction projects positively, excluding 270. Consequently z passes through X on Γ_{q₃}, impossible against its transverse activations.

Consider the other order P₂=uv,P₄=zu. The rays are z:210,v:330. We claim there is a true u arm through X on Γ_{q₃} in direction 90. Here is the short partner argument, included since one pole need not be partial for both. The robust triples at p=q₄ (kzu) and r=q₃ (vwt) are complementary, with poles X and W=p+r. X retains z,u from the first. W retains at least two of the second and not all three: if full, approaching W genuinely in w and intersecting those circles with Γ_X near r would force exact vt arcs against X, impossible. Thus r has a partial pole at W. Also W carries k, since otherwise both poles retain just z,u from p, against partial-pair uniqueness.

On Γ_W about p there cannot be distinct pₙ→p with the full triple kzu. Indeed Γ_{pₙ} near X must be covered by vwt, since k is absent and zu is active at X, hence locally nonrobust, and singletons z,u fail against pₙ. The transverse points rₙ=pₙ+X−p on Γ_r therefore carry at least two vwt labels (a sole one on the local coverage arc would pass through against r). At most three retain only two by the partial-pair comparison for r in [the contact tools, §2](equal-four-1-contacts.md), which works on locally covered arcs. The others give two nonparallel witnesses at r carrying all vwt, impossible in the presence of the partial pole W: each such full witness yields all vwt pairs on exact arcs near r by genuine approaches to the other witness. A full witness and any partial pole sharing a prescribed pair would then violate the projection argument: the exact pair arcs have a different fixed circle center from the partial pole. Thus two nonparallel full witnesses preclude any partial pole.

Thus the two short punctured sides on Γ_W near p have no triple positions. If W carries all kzu these sides are constant pairs and approaching X genuinely in z and u forces them to be kz and ku. If W retains just k and one of z,u, say kz, exact kz arcs are forced by genuine approaches to X in u. Their locus on each punctured side is clopen there (a singleton k or z fails against W), and they cannot fill both sides against X. On the other side u is compulsory. Either way z and u have opposite one-sided arcs there. Translate by X−p to Γ_r through X; the corresponding translates exclude the original hue by transverse chords and thus carry the opposite one by the z,u coverage. Hence u has a true vertical ray at X, necessarily 90 because v:330 at the old A activation demands negative u projection, excluding 270.

Now this u ray and activation zu just above 240 exclude the upward direction 90 from the entire z support at X. The other robust triple q₀=uvw gives z,t coverage on Γ_{q₀} near X, hence a true t ray at 90. The full limiting u directions must lie in [90,150]: use negative projection just below 0 by v:330, positive just above 120 by the same ray, and negative just above 240 by z:210. But all w directions lie in [210,270]: use the vw arcs just above 0 and just below 180 with v:330, and positive projection on the wt arcs just below 300 by t:90. This contradicts the compulsory robust uw edge at X (u already lacks z and v). This excludes unequal legs.

## 3. The resulting alignment

At any full-side parity boundary P₁=P₅=B, P₂=P₄=A, and the extra letter z outside A∪B has true rays at 210 and 330. Every high neighbor of X therefore has angular bearing strictly in (60,120) or (240,300) from q₀: the two rays straddle witnesses in the complement of the closed sectors, and the four endpoints are low K-switches. Both q₀ and q₃ are low, forcing L,M exact cross pairs.

Two endpoints X,Y of such path/four-cycle types are now incompatible. At each generic phase the K indices in the two rows are on opposite parities, since each row uses at least two positions of its parity while no column carries K twice. Take a boundary with one parity on a whole generic side at X; the same is true at Y and the opposite parity is cofinal at both simultaneously. The two unchanged diameters must be the same: modulo 180 the three possible open 60° sectors of §3 for the common high line are disjoint.

Use the same X notation. The other row reads

                          old                     new
                  N  K  C  D  C  K          C  D  K  R  K  D

where C,D are disjoint. At slots 1,5 the simultaneous K-switches force B disjoint from D; at 2,4 they force A disjoint from C. All these chords are transverse because of the strict angular sectors. In old slot 3, D also avoids L which meets A, so D must use z. In new slot 0, C also avoids M which meets B, so C must also use z. Impossible.

Hence an equal-five edge needs at least one endpoint whose active graph is a **five-cycle**. No enumeration or numerical test enters here.
