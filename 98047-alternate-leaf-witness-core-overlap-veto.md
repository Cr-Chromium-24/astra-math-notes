# Alternate leaf saturation removes two more common supports in 98047

Use the doubly minimal closed admissions $P_6^*,P_{45}^*$ and dense genuine representative of [the doubly minimal leaf preparation](98047-doubly-minimal-no-common-leaf-shadow.md). Thus $F_i=H_i=\overline{O_i}$, each true open $O_i=\operatorname{int}F_i$, $U=O_6+S^1$, and $F_4\cap F_5\cap U=\varnothing$. Write $R=e^{i\pi/3}$. The exact palette co-degrees at the guard are
$$
  N(16)=\{2,3,5\},\quad N(26)=\{1,3,4\},\quad
  N(36)=\{1,2\},\quad N(46)=\{2\},\quad N(56)=\{1\}.
$$

**Theorem.** In this same sample,
$$
                  F_1\cap F_5\cap U=\varnothing,\qquad
                  F_2\cap F_4\cap U=\varnothing.
$$
In particular a true-guard shadow point of leaf4 has no hue2,5,6 support, and a leaf5 shadow point has no hue1,4,6 support. The theorem does not exclude the unmarked palette family.

## 1. Alternate leaf witnesses

Every point of $F_4$ has a closed hue-1 unit witness, and every point of $F_5$ a closed hue-2 unit witness, in addition to the earlier hue-3 witnesses. For example if $S(x,1)$ with $x\in F_4$ misses $F_1$, choose a ball $B$ about $x$ of diameter less than one whose entire open unit shadow misses $F_1$. Recolor just the old4 sites of $B$ to 1. There is at most one changed vertex in any tested edge/triangle, it has no old1 unit partner almost everywhere, and a changed triangle with 6 is necessarily $246$, which becomes the allowed $126$; properly rainbow non6 triangles are all allowed. This trims the union admission even if some old5 remains in $B$: to conclude, first choose $B$ to be a subball of a genuine $O_4$ region inside the original small trial ball. Such a subball exists by $x\in F_4$, retains the same missing shadow, and has no old5 modulo null sets. The resulting partition remains in $P_6^*$ and in the strictly smaller closed $P_{45}^*\setminus B$, contradiction. The proof for $5\to2$, $156\to126$, is symmetric. It also shows that the actual alternate-core unit visibility is open dense in the corresponding pure leaf phase, since an open leaf ball missing that actual visibility has open shadow disjoint from the whole closed support.

For later use, if every point $x$ of a prescribed set has a closed hue-$k$ unit witness, no such point can be the vertex of a genuine short double cone of hue $k$. Choose a permitted double-ray direction $v$ not perpendicular to the closed unit witness $w-x$. With genuine $w_m\in O_k\to w$, the equation $|w_m-(x+tv)|^2=1$ has a solution $t_m\to0$ by its nonzero $t$-derivative at $(w,0)$. For $t_m\neq0$ both unit partners are in $O_k$; for $t_m=0$ the cone limit $x\in F_k$ gives an $O_k$-to-$F_k$ unit pair. Both contradict exact open-to-closure noncontact. One double cone with positive angular aperture suffices.

## 2. If a leaf/core overlap had a genuine guard neighbor, its entire reflected arc would carry the same overlap

Let $Y=F_1\cap F_5\cap U$, suppose $x\in Y$, and choose any unit direction $u$ with $x+u\in O_6$. For each sign $\sigma$, put $q=x+R^\sigma u$. The exact singleton roof for hue5 gives $q\in F_1$. Approaching $x$ by genuine hue1 instead and keeping the guard by its fixed margin gives $q\in F_2\cup F_3\cup F_5$. Explicitly, a base with two genuine endpoints forces all genuine labels in a small neighborhood of its roof into the relevant co-degree list (small translations retain the base margins); dense genuine union places the roof in the finite union of these closed supports. Take limits of the bases toward $x$ separately.

Suppose for some $u$ and sign that $q\notin F_5$. Vary $u$ on a small open angle interval, retaining the actual6 margin and $q\notin F_5$. The continuous reflected orbit is then covered by the two relatively closed possibilities $q\in F_1\cap F_2$ or $q\in F_1\cap F_3$, so one holds on a nontrivial open subinterval. For those $q$, regard $q+R^{-\sigma}u=x+u$ as its actual6 companion and vary it to $q+e^{i\delta}R^{-\sigma}u$, retaining actual6 in a uniform range of signed $\delta$ on a smaller angle subinterval. The inner reflected roof equals
$$
                           x+(1-e^{i\delta})R^\sigma u .
$$
Its two-angle planar Jacobian is nonzero for all sufficiently small $\delta\ne0$. Any genuinely labeled point in the open image must have the unique common codegree of the two source supports at $q$ with 6: this is 3 for $F_1\cap F_2$, and 2 for $F_1\cap F_3$. Translate the source separately into each of its two genuine labels, preserving the true6 and the genuine target, to obtain this intersection constraint. Dense genuine union makes the open image truly pure in the indicated hue. The modulus $2|\sin(\delta/2)|$ and direction $\arg(R^\sigma u)+\delta/2-\operatorname{sgn}(\delta)\pi/2$ show that the image contains an entire short open double cone with vertex $x$. But $x\in F_5$ has closed witnesses in BOTH hues 2 and 3 by §1, contradiction.

It follows that for every $x\in Y$ and every true6 companion angle, both reflected roof positions belong to $Y$; the roof is still in $U$ by its actual6 unit neighbor.

## 3. The invariant reflected arc generates interior, impossible for two distinct actual supports

Start again at any such $x$ and its true6 angle, allowing the angle to vary in a small interval. The reflected site $q=x+R u$ stays in $Y$. Vary its actual6 companion independently around $q$ as in §2, and use the *other*, outer reflected roof, which is
$$
                           x+(R+e^{i\delta})u .
$$
It again belongs to $Y$ by the invariant reflection statement at $q$. This time the two-angle Jacobian has absolute value $|\sin(\delta-\pi/3)|$, nonzero even at zero. Consequently $Y$ contains a nonempty open set. But $F_1\cap F_5$ has empty interior: disjoint genuine open phases cannot both be relatively dense in a common open ball. Hence $Y=\varnothing$. Exchanging $1\leftrightarrow2,4\leftrightarrow5$ gives the second assertion in the same minimizing sample (both alternate-witness laws were already simultaneous; no new priority is applied).

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
