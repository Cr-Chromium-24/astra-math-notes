# Angular tests for a signed hub pair in 241663

Use the dense-open, graph, and angular notation of [the opening](241663-active-start.md) and the [signed large-component refinement](241663-component-lifts.md). Let $p,q$ be the two selected sites on a common continuum of $12$, at distance strictly between zero and one. At each site there is also at least one other incident hub edge with a nondegenerate common continuum through the site. Call a site **hub-active** if a nonempty open unit arc about it has exact support $1b$ with $b$ supported at that site. The edge $1b$ then cannot be robust at the site, since its common peripheral choice must avoid both labels.

## 1. Angular words

Use the ordered rows of the opening, §3. Specifically, slots are singletons outside $S$, upper graph pairs, or possible triples $256,346$. In adjacent slots $X,Y$ require disjointness, a common choice for each central robust edge, and the two basic [apex tests](outside-apex-row.md): for each $x\in X$, $D(Y,\{x\})$ meets $S$ and also the complement of $X\cup Y$, and reciprocally.

Use full cyclic words $w$ of six such rows, allowing the first bit mask to be minimal among its rotations. For each position $j=0,1,2$, require
$$
 S\ \cap\!\!\bigcap_{k=j,j+3}
 \bigl[D(w_k,w_{k-1})\cap D(w_k,w_{k+1})\bigr]
$$
to be nonempty and not a singleton non-6 label. This is the bilateral tangent test of the opening, applied on both sides of the same axis, using all five non-6 unit witnesses there. The mark set of a word is the intersection of the unions of all adjacent slots. A mark common to a whole family alternates on all effective generic charts.

In any retained family of possible words each central robust edge $ij$ must be avoided by some slot, meaning neither $i$ nor $j$ belongs to it. Otherwise the whole unit circle lies in $F_i\cup F_j$ by closedness. This is impossible by the circle-cover obstruction applied to a shrinking common continuum witnessing that edge. In brief, choose $y$ of the continuum strictly between distances zero and two from the center. At one of the two transverse circle intersections with its own unit circle the distance to some other point of the continuum differs from one. A slight movement along the original circle then strictly straddles one on the common continuum, excluding both labels.

## 2. Signed cone comparison

Take any second nonzero incident signed hub edge $1b$. Choose limiting unit secants $a,c$ from the common $12,1b$ continua through the site, available by the signed refinement. For a generic slot containing 1 the projections of $a,c$ on its bearing have the same strict sign, by nonstraddling on their common $F_1$ component. A zero is impossible on the interior of an open 1 arc by the sign change under rotation. For an exact $2b$ slot the two signs are strictly opposite by [one-component pair isolation](one-component-literal-pair.md), applied with both components nontrivial.

If all actual words mark 1, $a=c$. Indeed any two different directions have strictly opposite projections on an open set of bearings and its antipode. One of a generic such antipodal pair supports 1 by alternation. So no exact $2b$ slot occurs.

If one actual word has three exact $2b$ slots they must be at alternate positions by disjointness. On these axes the signs of $a$ agree with those of $-c$ and none vanish. The three axes $120^\circ$ apart cut the direction circle by their normals into six sectors of $60^\circ$, so the angle between $a,c$ exceeds $120^\circ$. A word marking 1 would similarly place $a,c$ themselves in the same open sector of $60^\circ$ using its three 1 slots. This is impossible.

## 3. Combining the ends

On any such signed bridge with shared edge $12$ of length strictly between zero and one, the two ends cannot both be of the following kinds: marking at least two hues of $345$, or a bare square as in the signed refinement. If both mark two, the mark sets intersect, contradicting the [one-alternator gap](one-alternating-hue-unit-gap.md). If just one is the square, the other marks at least one of 3 and 4. The square has complementary repaired bits for these two hues by [the signed square strip](241663-square-strip.md), with each hue's defects confined to its own single sector of width 60. This contradicts the [one-sector theorem](one-sector-alternator-unit-gap.md). If both are the square, use [the paired-square exclusion](241663-no-paired-squares.md).

At any signed hub-active end the $F_1$ component is nontrivial. The [one-component literal-pair theorem](one-component-literal-pair.md) yields a new continuum with two distinct cycle sites. Triple continua involving 1 are impossible, so its actual two ends are in $Z_{1b}$. Its length is strictly less than 60 by [the windmill chord lemma](241663-crescent.md).

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
