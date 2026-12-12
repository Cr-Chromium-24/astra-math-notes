# Charged neighbors of a high-support point

Use the hypotheses and notation of [component-lifted circulation](component-lifted-circulation.md) for a proper dense-open sample with six hues. In particular the cycle locus $Z$ is locally finite. Write $S(h)=\{i:h\in F_i\}$, and call $q$ **charged** if its small-loop circulation $a(q)$ is nonzero. The conclusions concern closed supports and do not postulate a choice of a true color at a boundary point.

For **any** $h$, mark on its unit circle the charged sites $q$ for which $a_{ij}(q)\ne0$ on at least one edge touching $S(h)$. There are finitely many such sites. The following bounds concern **distinct positions**, not angular visits counted with multiplicity.

* If $|S(h)|=4$, there are at least **four** marks and every circular gap is **strictly less than $120^\circ$**.
* If $|S(h)|\ge5$, there are at least **six** marks and every gap is **at most $60^\circ$**. In case of exactly six they are a regular hexagon, and **each** of those six sites has at least four supported hues.

Thus every point with at least four supported hues belongs to a locally finite set: in any bounded window it is the intersection of two distinct unit circles centered at charged sites in the unit enlargement. The hypothesis is local finiteness of $Z$, not of all multiple-support points.

## 1. Collapse of a two-hue contact family

Fix two hues $i,j$. Consider any connected graph of labeled components of these two hues, joining different hues by chosen nondegenerate compact connected contacts in their common support. Suppose there is at least one edge. Then:

1. The union of all chosen contacts has diameter at most one.
2. All component vertices of any one hue have union of diameter at most one.

To see the first claim, fix a contact $K$ and proceed along a path of contacts starting there. Suppose $K,L$ together have diameter at most one and the next contact $L'$ shares a component with $L$, of hue $i$ say. Some point of $K$ is **strictly** within one of some point of $L$, since two nondegenerate continua cannot be mutually at distance exactly one. By [the component sign lemma](short-lifted-cycle-barrier.md), the whole $i$-component containing $K$ is at cross distances at most one from the component containing $L,L'$. This proves the induction; $K$ was arbitrary. The second claim now follows by the same strict-comparison argument on contacts incident with any two same-hue vertices.

This proves in particular that a nonzero-winding lifted cycle of the disk theorem cannot use just two hues, **at any length**. Below we apply the same argument to subpaths, which need not themselves be cycles.

## 2. Moving the contacts of a winding cycle

Choose $s>1$ so close to 1 that no new cycle site occurs at distances in $(1,s]$ from $h$. Use a nonzero-winding simple component cycle for the unchanged sum $A(h,1)=A(h,s)$. For each of its edges take a contact continuum as in the disk theorem, meeting $S(h,s)$ and joining oppositely signed sites, one at distance at most one and one strictly beyond $s$. Choose a representative point of that contact on $S(h,s)$. The short-arc angular walk through these points has nonzero winding, by [the contact version of the angular argument](short-lifted-cycle-barrier.md).

Call an edge loaded if it touches a label of $S(h)$. On such an edge, the whole contact continuum is at distances **at least one** from $h$ by nonstraddling against that label and the far site. Hence its inner site lies exactly on $S(h,1)$ and is a mark in the theorem. Move this edge's representative to that site. No assumption of distinct representatives is made.

The angular winding is unchanged by these replacements, one at a time. Any points of radius at least one at mutual distance at most one differ by at most $60^\circ$ in bearing, strictly less if either radius exceeds one. Indeed for radii $r,t\ge1$,
$$
             |x-y|^2=(r-t)^2+2rt(1-\cos\theta).
$$
An old representative, its replacement, and either adjacent representative are pairwise at distance at most one, since all lie in the component on that side of the edge. Their directions therefore lie in a common arc of length at most $60^\circ$. The two short-arc interpolations are homotopic there, on either side of the changed representative.

There is at least one loaded edge: otherwise the entire cycle uses at most two outside labels and §1 places all its chosen points in a set of diameter at most one, whose directions have no winding.

## 3. Compressing runs and bounding gaps

When $|S(h)|\ge5$, there are no unloaded edges. All neighboring representative directions are now at most $60^\circ$ apart.

For $|S(h)|=4$, a nonempty run of unloaded edges between loaded edges belongs to the graph of the two outside labels. Replace all its representatives by just one of the run's representative points $y$ on $S(h,s)$. These representatives have joint diameter at most one by §1. Each flanking loaded representative belongs to the outside-label component shared with the first or last edge of the run. Consequently it is at distance at most one from **every** representative in the run, by the second assertion of §1, since each contact belongs to both outside labels. This proves that the replacements preserve winding by the same small-arc argument.

The walk from one flanking mark to the next by way of $y$ has angular length strictly less than $120^\circ$ since both steps involve radius $s>1$. Replace it by the short arc between the marks, with the same angular increment. Direct steps with no intervening run have length at most $60^\circ$.

We have obtained a closed angular walk of nonzero winding through a finite set of marks, with repetitions allowed. Such a walk covers the whole circle: otherwise a missing direction would give a single-valued argument and winding zero. Any open gap between consecutive **distinct** marks in circular order can be met in its interior by a step only if that step traverses the entire gap, since both step endpoints are marks. A single mark alone also cannot carry nonzero winding. This proves the respective maximum-gap bounds, and summing the actual circular gaps gives the distinct-position bounds.

## 4. Equality at six marks

Suppose $|S(h)|\ge5$ and there are exactly six marks. They form a regular hexagon by §3. The walk visits neighboring hexagon vertices or stays still. At every vertex $q$ some block of consecutive visits there enters from one hexagon neighbor $q_-$ and exits to the other $q_+$: otherwise every visit would return along its entering edge, giving zero net oriented flow on both incident sides, incompatible with nonzero winding. Reversing a naming convention if necessary, write these neighbors in the order of that traversal.

Let $C_-,C_+$ be the component vertices between the entering representatives $q_-,q$ and the exiting representatives $q,q_+$, respectively. They are distinct since $|q_--q_+|=\sqrt3>1$, and have different hues since both contain $q$. At least one of their hues belongs to $S(h)$. That component lies at distances at least one from $h$: it contains the far site of an incident loaded edge and nonstraddling applies.

It follows that $C_-\cap C_+=\{q\}$. Indeed any point $x$ of the intersection lies in both unit disks about $q_-,q_+$ and outside the open unit disk about $h$. Taking $h=0$ and adding the squared distance inequalities yields
$$
            1\le |x|^2\le x\cdot(q_-+q_+)=x\cdot q\le |x|,
$$
so $x=q$.

Finally a nonzero small-loop coefficient at any isolated site supplies a nondegenerate common continuum of its two components **through that site**. This is the carrying-triangle group proof of [the disk theorem, §§2–3](component-lifted-circulation.md) on a sufficiently small disk containing only that site: the signed boundary equality and paired-group proof there use no lower radius bound, which enters only in the angular argument. If $q$ had just three supported hues, its nonzero circulation would have nonzero coefficients on all three edges, including the pair of $C_-,C_+$. This contradicts their singleton intersection. Fewer than three supported hues carry no nonzero circulation. Thus every such $q$ has at least four supported hues, as claimed.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
