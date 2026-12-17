# Only two source patterns for an entire component of the finite wall

Working manuscript. Hand proof, not peer reviewed.

Use [the finite wall](two-shared-single-wall.md) with its assumptions (T),(R),(S), its center \(O=0\), \(S(O)=ijcd\), sole activation ij, and wall labels c,d. Call the remaining pair of a wall double its extra pair. Two consecutive vertices of the unit graph of D have complementary extra pairs among ijhg; call a center activating cd shared and one activating its extra pair private, as before.

A source representation \(v=x+y\) means exactly the angular substep representation of §2 there, not an arbitrary pair of unit summands. Recall that one source supplies the P state. It is either an ordinary limit of exact ij intervals (an actual P source), or the limit of a detour, necessarily an outgoing high neighbor of O with list ijhg and sole activation hg. Every detour limit is of this latter type. Call an origin regular if near every common ij unit witness the two supports have opposite closed radial sides relative to O. We can choose such an origin by [private arms](two-shared-wall-arms.md), first making a wall at any high-edge endpoint and then starting a new wall at a private vertex.

**Claim.** In each connected component of the unit graph of D exactly one of the following patterns occurs, up to exchanges within the pairs ij and hg.

* The private sites w have extra ij and the shared sites z have extra hg. Each w has a detour source X which is an outgoing neighbor of both O and w. If O is regular then \(\sqrt3<|w|<2\).
* The private sites have extra ih and the shared sites z have extra jg. Each z has a representation \(z=x+y\) by two distinct low sites, with \(S(x)=ijh\) and y carrying hg. Here x is an actual P source, and y carries both exterior states.

This distinguishes the actual P closure from the artificial P inserted in the lift.

## 1. The extra pair ij

Suppose \(v\in D\) carries ij in addition to cd. For every neighbor \(b\in D\) the circle \(\Gamma_b\) near v is covered by i,j, by (R). If v had an actual P source x, choose a neighbor b not collinear with v,x. There is one: v has at least two distinct neighbors in D, and x cannot be one of them since it is a low primary point. Take interior points \(x'\to x\) of exact ij intervals on \(\Gamma_O\). The circles \(\Gamma_{x'}\) and \(\Gamma_b\) meet near v, where one of i,j is compulsory. This contradicts the transverse exclusion at \(x'\): x and y cannot coincide here because coincident sources are outgoing high sites. Equivalently one may choose the nearby intersections off the line \(Ox'\).

Consequently a detour is required. Let X be its high limit with list ijhg. It and v share ij, and X activates hg. By [the single-edge rule](two-shared-single-reduction.md), v must activate ij. In particular no shared site has extra ij and no private site has extra hg. Also X is outgoing from v as claimed.

For the radius assertion, assume O regular and write \(w=v\). At X the pair ij is nonrobust: near X any point carrying both must lie on both \(\Gamma_O\) and \(\Gamma_w\), by regularity and private arms at w. This works even for tangent circles. O and w are two distinct incoming neighbors of X. The first paragraph of private arms §1 and its projective bound apply at X to these two neighbors: they use only the activation rules for the incoming edges and nonrobustness of the complementary pair at X, not membership in D. The angle between \(O-X\) and \(w-X\) thus is neither 180 nor in \([60,120]\). It equals \(180-u\) with u the smaller source angle in \([0,120]\). Hence \(0<u<60\), giving the stated radius.

## 2. Mixed extras

Write \(S(z)=cdjg\) for a shared site. No common unit neighbor q of O,z is high. It would have to retain hg and ih by (T), so it would be ijhg, chgi or dhgi. In the first case q activates hg as an outgoing neighbor of O. This is mixed on q,z while z activates cd privately there, impossible. In the second case q has a mixed activation at its edge with O, using i together with h or g. At q,z it would have to use c since z activates cd and the two mixed activations on an edge use the same shared letter. This is impossible, and the third case exchanges c,d.

Thus the two sources are distinct low sites and one, say x, is an actual P source. If only the P state were present at x, the ij-cover by primary intervals and closedness would give j through on \(\Gamma_O\), impossible against z. More explicitly, missing the two exterior traces makes a neighborhood a subset of P. The extra label at x cannot be g: with \(S(x)=ijg\), the circle \(\Gamma_z\) near x would need i through against O, since neither of z's sole active letters c,d is available and h is absent. Consequently \(S(x)=ijh\). The other source y must supply G. It cannot have P by the identical ijg exclusion and cannot have G as its only state, since g would be through against z. Thus it carries both h and g.

These alternatives exhaust the extras because the bipartition and complementation propagate along every edge.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
