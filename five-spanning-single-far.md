# A mixed single-private edge: excluding the far return

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Setting

Use [the terminal and component setting](five-spanning-deficient-frame.md), including [witnessed-triple](witnessed-triple-preparation.md), [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) terminality. In one component of the unit graph on high sites (order at least four) without a four–five edge, retain edges between different five-lists with neither private passage. Let 𝒟 be a component of this retained graph. Assume every matched vertex of 𝒟 has a spanning active path. Here active pairs occur as exact lists on open arcs of the center's circle; matched means having two disjoint active pairs.

Take an edge YX of 𝒟 and place Y=0. Use degrees and write

         X,U,L,Z,M,V=e_(60j), j=0,…,5;    R=2X, N=X+U,
         S(Y)=abcdh,     S(X)=abcdk,     S(U)=kab,     V high.

The two common unit neighbors of an edge are called primaries. Thus this edge has one high and one low primary; the low one contains the private letter of X only, among the two private letters. Both Y,X have spanning active paths by [the single-private test, §3](five-spanning-triple-arm.md) and [the deficiency argument, §4](neither-five-2-deficiency.md).

**Claim.** On Γ_Y, the exact pair cd cannot occur on open arcs arbitrarily close to X.

Use [the primary table](neither-five-1-primaries.md), [path projections](five-path-1-projection.md), [path nonsenders](five-path-2-triples.md) and [contact tools](equal-four-1-contacts.md). The full direction arcs Iᵢ at a spanning site are the shortest closed arcs containing all limiting directions of that letter. They are shorter than 180°, meet at robust neighbors, and have opposite strict signs on interior activating radii for an active pair. Every nonmiddle letter has a genuine sector. True directions use the closed component through the site.

Take sufficiently small simultaneous generic offsets t, uⱼ=e_(60j+t), and lists yⱼ,xⱼ,gⱼ at Y,X,U translated by uⱼ respectively. Generic samples are dense open with locally constant low lists, disjoint at adjacent slots of each row and at corresponding unit translates. Unavoidable memberships on generic intervals extend by closure. We write a sign in parentheses for the whole corresponding sufficiently short generic side unless specifying cofinality, i.e. occurrence arbitrarily close to the limit. A slot of Y or X either sends (contains the missing k or h, respectively, possibly with extras) or is an exact active pair. The robust triple U requires a member of cdh at each gⱼ.

The slot x₂ is always ka or kb: both are active at X cofinally at U, and ab cannot also be active at this spanning site. Hence k passes through U on Γ_X, barring k at L,N by transversality. All directions of I_k at X have one strict sign toward U: take limits of the activation signs and use bracketing points on the through-arc to exclude tangency. Both Iₐ and I_b have the opposite weak sign by the approaching activations.

## 2. The return on the other side

Suppose y₀=cd cofinally. This makes cd active at Y and inactive at X by punctured independence. Relabel c,d so the active graph at X is exactly the path

                            c-a-k-b-d.

Indeed ka,kb are active and cd is not. Thus each of a,b,c,d is nonmiddle. The robust pairs include ad,bc,ab by the degree requirement.

The cd samples are all on the same side sufficiently near zero, by shortness. Write this side as −s, where s=±1, and let v=−s e₉₀. At X, both I_c,I_d contain v. Thus Iₐ,I_b miss v. We claim I_k misses −v. Otherwise Iₐ,I_b lie together in one open semicircle between v and −v, since both miss the two ends and meet each other. On this semicircle the parts of I_c and I_d are nested initial intervals from v by shortness. This contradicts Iₐ meeting I_d while missing I_c and I_b meeting I_c while missing I_d. Thus at y₀(s) only a,b are possible, both compulsory against Y. At y₀(−s) only cd or sending is possible.

At X both a and b now have true direction s e₉₀, and the weak sign of both their arcs toward U is s. Exactly one of a,b, say J, has a strict true direction toward Y; the other B has a strict true direction away. In fact both have strict comparisons by their genuine sectors. Their signs must be opposite: on the actual ab arm at X on Γ_Y, the [one-arm transfer, §1](five-spanning-triple-arm.md) gives these same strict signs for the respective full directions at Y on all sufficiently near radii to the arm. This part of that comparison uses one letter at a time and does not require an entire central triple. Use now the activation of ab at Y.

Write Jp,Bq for the respective active pairs from a,b to c,d at X. On Γ_U near X the two tangent arms have true directions 30°,210°, one in c and one in d. Indeed the cover cdh reduces to c,d there and shortness precludes either label on both tangents, so the choices are compulsory. Thus one of c,d has a true direction toward Y and the other away.

## 3. The neighbor N is low

At R the letter B is absent. Its ab arm through to X on Γ_Y is strictly exterior to the disk of R off X, yet it has a true direction at X toward R since its strict comparison to Y is negative.

We have the following slots:

* x₀(s) sends h: it avoids ab and X has no active pair within kcd.
* Whenever y₀(−s)=cd, x₀ is kJ. Indeed g₀ requires h, so x₀ is a nonsender avoiding cd; B is absent near R.
* Whenever y₀(−s) sends k, x₀ is Jp. In fact y₁=ab by adjacency, so x₁ sends h since k is absent near N and cd is inactive at X. Thus x₀ is a nonsender missing k and B.

In particular N carries h by the cofinal ab at y₁. Also x₁(s) is a nonsender by x₀(s), hence either Jp or Bq since k is absent near N. For each of these x₁(s) samples one of a,b, namely the member **not** used there, has a genuine sector at X about one of

                         150°+t, 330°+t.

This is [active-pair deletion](active-pair-deletion.md): the unused member is isolated in the robust graph with the x₁ pair removed. The weak sign s toward U picks the first direction when s is positive and the second when s is negative.

Suppose N high. It must miss just k, since it is unit from X. If s is positive the first direction above projects strictly negatively toward N (bearing 60°), whereas the same label's true 90° projects strictly positively. This is impossible against N.

For s negative we use V, opposite N on Γ_X. On the cofinal kJ activations x₀(−s), the direction s e₉₀ for J projects strictly negatively on the activating radius. Thus I_k at X lies in the weak right half-circle by the opposite sign and passage to the limit. It also projects strictly positively toward U at bearing 120°. This confines it to (30°,90°], missing both tangents 150°,330° on Γ_N and Γ_V at X.

At each tangent the only possible labels, by their arcs at X, are therefore from abcd, at most two by the disjointness for Jp and Bq. The two allowed sets are disjoint by shortness. Since N retains them all, each set has size two, and both its members are compulsory on a short arm of Γ_N at X by the singleton prohibition. At least one pair is also retained by the high V, so the same pair is compulsory on the corresponding arm of Γ_V. Either member has a genuine sector, hence a true direction strictly toward one of N,V. Its arm on the other circle is strictly outside the disk of that one off X, impossible. This proves that N is low in both cases.

## 4. The opposite site R and the last comparisons

If R is high, it retains all but B by the no-four condition. Sending at y₀(−s) must occur cofinally, since otherwise the cd arm at X on Γ_Y would bar the one of c,d with a true direction toward R, just as for B.

The edge XR is then retained in this same 𝒟: h cannot pass at R because of kJ at x₀, and B at X has active arcs, thus transverse witnesses barring passage. N is a low primary of XR. By [the two-end conclusion, §4](five-spanning-deficient-returns.md) R has a spanning active path. Now kJ and Jp are both cofinal at x₀ on the same side −s. There are points arbitrarily near R off it carrying k,J,p on Γ_X by closedness and the connectedness of the intervals between samples. Therefore kp is **not** active at R, by punctured independence there (choose a spanning path containing it if the active graph is cyclic).

On the Jp activations at x₀(−s), J has negative sign via s e₉₀. Thus I_p at X projects weakly positively toward R. Of the true 30°,210° directions from Γ_U, p must have 30° and q has 210°. On Γ_R at X the arm with tangent −s e₉₀ can use only k,p,q since a,b have the opposite direction. All are retained at R, ruling out singletons. Since kp is not active at R, q is compulsory throughout this short arm by closure. This arm lies strictly outside the disk of Y off X, impossible since q has a true 210° toward Y. So R is low.

Thus S(R)=hkJ by the two cofinal statuses. The Jp choice is now impossible, so y₀(−s) is cd throughout. R and N are adjacent low switches of Γ_X (N has h and a nonsending status cofinally). By [the adjacent switch test, §1](unequal-five-1-axial.md) their nonsending pairs are disjoint, hence x₁(s) is Bq. This gives J the perpendicular true direction determined in §3.

If s is negative, 330°+t points strictly toward R, contrary to the true direction of J toward Y and retention of J at R. If s is positive, 150°+t points strictly toward V at bearing 240° from X, while 90° points strictly away. Thus V misses J. It also misses a member of cd: both have the true 270° by y₀(−s), pointing toward V, and one has the true 30° pointing away by the Γ_U cover. This loses two labels at V, the final contradiction. The far return is excluded.