# Four forbidden triangles on a tetrahedron exclude 520157

**Theorem.** No proper six-label unit-distance coloring of the real or real-algebraic plane avoids the four unit-equilateral palettes
$$
                          124,\qquad135,\qquad236,\qquad456.
$$
No assumption on how many other palettes are actually used is needed.

Use the same-allowed-list real dense-open representative and the [turn fields, §§1–3](520157-turn-fields.md). As there, the six labels are the edges $AB,AC,AD,BC,BD,CD$ of a tetrahedron in that order. The mate pairs of opposite edges will be called types
$$
                         X=16,\qquad Y=25,\qquad Z=34.
$$
In this note $Z$ denotes a type, not the full turn locus. Write $P$ for the locally finite nonempty set of points of nonzero charge $\tau$, and $W$ for the chamber field, the sum of charges in the open unit disk about the argument. A chamber is a connected open component off the unit circles centered at $P$. For each supported hue $i$ in a chamber,
$$
                       W_i=0,\qquad W_{\bar i}\ne0
$$
there, where $\bar i$ is its mate. The condition follows first on genuine opens, then for closed supports by approximation in the same chamber.

## 1. The mate-witness test and the second screen

If both $i,\bar i$ are supported at $p$, there is a unit witness of $F_i$ at $p$. Otherwise the unit circle about $p$ misses all centers $q$ with $\tau_i(q)\ne0$, since such $q$ belong to $F_i$. Local finiteness gives a neighborhood of $p$ on whose chambers $W_i$ is constant. Genuine approximations in the two supported hues, chosen off all charge circles, require its value both zero and nonzero. This is also a proof with the two labels interchanged.

Apply the [second standalone replay](verify-520157-full-exclusion.js). This is exactly the first screen of the turn-fields proof, again fixing a turn at 3 by symmetry, with the following change: discard a word if a tangent set $T_j'$ is a singleton whose mate is in the center support. Indeed that singleton is itself in the center support, but the bilateral sectors forbid any unit witness of its hue. No cross-word filtering is needed now.

There are 162 surviving connected graphs with 1,914 graph-word occurrences up to cyclic shifts. In 81 graphs the full set of turn labels is $1346$, with both $2,5$ alternating in every word; in the other 81 it is $2345$, with both $1,6$ alternating in every word. The replay recomputes all turns by deleting each hue and checking for the path between its two sides. Symmetry thus gives at every charged point:

* Its turn set is the complement of one mate pair, called the type of the point. On this four-cycle the nonzero circulation is necessarily nonzero on all four edges.
* Both labels of the type alternate on the six angular slots. They cannot belong to the same generic slot, so exactly one occurs there.

All conclusions refer to the fixed representative. In particular the second test relies on the **first** screen for the existence of the locally finite turn fields; there is no circular use of the strengthened conclusion.

## 2. The three scalar fields

Use the face heights of a tetrahedral circulation from the turn-fields proof. Modulo a common constant any real height vector, ordered by the opposite vertices $A,B,C,D$, has the unique form
$$
                            (x+y+z,\ x,\ y,\ z).
$$
In these coordinates the pairs of coefficients for $X,Y,Z$, up to fixed signs on the individual entries, are
$$
               (y-z,y+z),\qquad(x-z,x+z),\qquad(x-y,x+y).
$$
A charge of type $X$ therefore changes only $x$, by a nonzero weight $\lambda_p$, and similarly for the other types. In particular the scalar field $x$ is exactly the sum of the weights from type $X$ centers at distance strictly less than one.

In each chamber there is a repeated **nonzero** modulus $r$ among $|x|,|y|,|z|$, since a supported edge has zero coefficient and its mate has nonzero coefficient. This repeated value is the same in **all** chambers. Indeed take a regular arc of a type $X$ circle, disjoint from other charge circles. At a generic point of that arc some label of $X$ is supported by §1. It is approached genuinely from at least one side, so $|y|=|z|\ne0$ on that side. Neither $y$ nor $z$ changes across the arc, and the repeated value is the same on the other side. The argument is symmetric. Any two chambers can be joined by a path crossing finitely many circles transversely away from their intersections, by local finiteness.

Thus if $|x|\ne r$ only a label of $X$ is possible in that chamber; which of $1,6$ it is depends solely on the sign of $yz$, as the formula above shows. On any regular type $X$ arc the alternating label of that type is likewise determined by the sign of $yz$, even if $|x|=r$ on one or both sides. If an open region has $|x|\ne r$ on all its chambers, only labels of $X$ are supported throughout it, by density. On a connected such region the label is constant by local robust connectedness, since the two mates cannot be a robust pair.

## 3. Distances within one type

**Lemma.** Two different charged points of the same type have distance one or at least two. A point has at most two same-type unit neighbors, and two are antipodal.

The [alternating-hue gap](one-alternating-hue-unit-gap.md) excludes distances less than one. For $1<d<2$, normalize the centers to $0,d$ in complex coordinates. Denote the two bits naming the members of their common mate pair by $b_0,b_d$, with the same coding at both centers. They are locally constant on dense open angular sets and flip under $\kappa=\pi/3$, hence under $\pi$.

For generic angles with $e_t+e_s+e_u=d$, where $e_t=\exp(it)$, one has
$$
                         b_0(t)=b_d(s).
$$
Otherwise $e_t$ and $d-e_s$ belong to arcs in the **same** hue, as the second bearing adds $\pi$, and are unit apart. At least one incidence is transverse: collinearity of all three unit vectors would give $d=1$ or $3$. Both mate labels have their own unit noncontact law. Applying the same argument in the other orders gives
$$
                         b_0(t)=b_d(s)=b_0(u)=b_d(t).
$$
These comparisons hold densely for $-\kappa<t<\kappa$. Indeed $0<|d-e_t|<2$, and the two other arguments can be taken as
$\arg(d-e_t)\pm\arccos(|d-e_t|/2)$. Neither is constant on any interval, since an arc cannot be at constant distance one from a fixed point other than its center, and $d>1$. Thus all necessary chart conditions hold simultaneously on a dense open subset, by continuity and nonconstancy on subintervals. Local constancy extends the equality to common generic bearings there, and shifts by $\kappa$ cover the circle. The [same-phase diameter gap](same-phase-alternator-diameter.md) now excludes $d<2$.

Finally any two same-type unit neighbors of the same point have identical phases on common generic absolute bearings, each opposite to the middle point's phase by transversality and the antipodal flip. The same-phase gap forces their distance to be two. This proves the lemma.

## 4. Unit neighbors are impossible

Fix a type $X$ point $p$. If it has a same-type unit neighbor $q$, **both** labels of $X$ are supported at $p$. Indeed if one were absent, the other would occupy the entire short arc through $p$ centered at $q$, by the mate-pair alternation at $q$ and closedness. This is impossible because that other hue also alternates at $p$, providing a transverse witness against the through-arc.

We first show $|\lambda_p|=r$. If $p$ has no unit neighbor of its type, the scalar $x$ is just $\lambda_p$ near $p$ by §3, and the assertion follows from the at least four supported labels at $p$. Otherwise choose a short open arc of its unit circle **exposed** to all other type $X$ disks, missing their closed disks. Such an arc exists: each unit neighbor covers $120^\circ$ and there are at most two; centers at distance two touch at isolated points only. Avoid intersections with other charge circles as well. Then $x=\lambda_p$ on the inner side and $x=0$ on the outer. If $|\lambda_p|\ne r$, a whole small open disk about an arc point has only the same single label of $X$, by §2. This contradicts unit noncontact because $p$ supports both labels of $X$. This proves the assertion for every center, by symmetry.

Now suppose $q$ is a unit neighbor of $p$ of the same type. On a small open sector at $p$ pointing towards $q$, with apex removed, the only type $X$ disks present are those of $p,q$, by §3. There
$$
                         x=\lambda_p+\lambda_q\in\{0,2r,-2r\}.
$$
Hence only labels of $X$ are supported in the sector. This is impossible: choose a generic angular chart at $p$ with its slot-zero tangent pointing into this sector. Slots zero and three contain the two distinct members of $X$, so their bilateral tangent test excludes both labels in a short sector about that tangent. This contradiction proves that all same-type distances are at least two.

## 5. Tangencies and the final parity obstruction

For each of the three types the closed unit disks about its charged sites now form a packing, with disjoint interiors. In each chamber at least two of the packings cover the point, because at least two of the fields have modulus $r>0$.

Fix a disk of type $X$ centered at $p$ and consider its circle. Between successive tangencies to other type $X$ disks the outer collar has $x=0$, so the alternating label of $X$ is constant along the intervening arc. More precisely, around any compact subarc strictly between tangencies there is a connected thin exterior collar missing all type $X$ disks. Only one label occurs on the collar by §2, and that label is supported on the subarc by closedness. This fixes every generic bit there. The same argument applies if there are no tangencies. Therefore no intervening arc is longer than $60^\circ$. On the other hand two tangency bearings are at least $60^\circ$ apart since the corresponding centers at radius two are at least two apart. There are exactly six tangencies at the vertices of a regular hexagon. The bit switches at **each**, since shifting by $60^\circ$ takes one open arc to the next and interchanges the two bits. All types obey this conclusion.

We record three facts about the intersections.

1. At any meeting of circles of different types, both types have a tangency there, meaning **two** disks of each type are present. Indeed two distinct circles of different types meeting cannot be tangent: their centers cannot coincide, and external tangency would leave an open patch outside both disks. At such an external tangency another disk of either type cannot be present there, since the only possible second center of its own type would be the other type's center. For transverse meetings, if both types have single disks at the meeting, their outside half-neighborhoods intersect in an open patch. If just one type has a tangency, move from the point along its common tangent line in the direction strictly exterior to the single disk of the other type. This exits both tangent disks too and gives an open exterior patch. All other disks of the two types are locally absent by local finiteness. Every such patch contradicts the requirement that at least two types cover each chamber.

2. At every tangency of type $X$ there is at least one circle of another type: otherwise $y,z$ are unchanged near the point, so the sign of $yz$ does not switch. This contradicts the bit switch. By fact 1 the other type has a tangency there.

3. There is no point of tangency for all three types. Otherwise each type has two opposite centers at unit distance from the meeting point, and the three axes are distinct. For each type let $\epsilon_X,\epsilon_Y,\epsilon_Z$ be the ratio of its two disk weights, each $\pm1$. Along one of the type $X$ circles, the two arcs adjacent to the meeting point are inside different disks of type $Y$, by transversality, and likewise for $Z$. The sign switch of $yz$ therefore requires $\epsilon_Y\epsilon_Z=-1$. The cyclic variants are incompatible by multiplying them.

It remains to examine the three diameters of the regular hexagon of tangencies at $p$. At a vertex $p+u$, let the unique other type be $Y$, say, with its two centers $p+u+v,p+u-v$ for a unit vector $v$ not parallel to $u$. The circle centered at $p+u+v$ also passes through $p+v$, where it meets the original circle. By fact 1 this is another tangency of both $X,Y$, and the other $Y$ center there is $p+v-u$. Its circle meets the original at $p-u$ too. The same construction using $-v$ gives the fourth vertex $p-v$ and the center $p-v-u$.

Thus the diameter $\{\pm u\}$ is paired with the different diameter $\{\pm v\}$. The choice is independent of which end is used and is reciprocal, since the two $Y$ centers at $p\pm v$ are precisely $p\pm v\pm u$ with the first sign fixed. Fact 3 ensures no other type can give a different pairing. This defines a fixed-point-free involution on three diameters, impossible. The theorem follows.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
