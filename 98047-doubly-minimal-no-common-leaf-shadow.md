# A doubly minimal 98047 sample has no common leaf support in the actual guard shadow

Let
$$
M=\{123,124,125,126,134,135,136,145,156,234,235,236,245,246,345\}.
$$
Assume a weak proper six-coloring with this allowed list exists. There is a single same-allowed-profile dense-open representative with $F_i=\overline{O_i}=H_i$ such that
$$
                     F_4\cap F_5\cap (O_6+S^1)=\varnothing .
$$
The original guard minimum and its simultaneous witness property are unchanged. This is a necessary condition for the profile, not an exclusion. It is a simultaneous preparation: the two leaf supports and the genuine guard are taken in the same sample.

## 1. Minimize the union of the leaves after minimizing the guard

Use the earlier minimal closed guard admission $P_6^*$ for hue 6 with a strictly positive integrable weight. No feasible closed subset of $P_6^*$ has smaller weight, with no additional unary constraints imposed on the other hues in this comparison.

Keeping $P_6^*$ fixed, also minimize a closed admission $P_{45}$ for **both** labels 4 and 5. Take nested feasible closed leaf admissions with weights within $1/n$ of the infimum over subsets of the previous one. Descending closed feasibility is the same as for the guard-only problem: take weak-* phase marginals and weak-* pose joint laws with product pair marginals by the weighted-circle compactness. Both $p_4,p_5$ vanish almost everywhere outside the limiting closed leaf admission, and $p_6$ vanishes outside $P_6^*$. Select hue 6 exactly where $p_6=1$, and otherwise any supported non6 hue. Every selected 6 triangle is justified by its deterministic first site and the product pair marginal of the other sites, while non6 triangles need only proper edges since all their rainbow palettes are allowed. Thus the selector preserves both admissions and $M$. The intersection $P_{45}^*$ is feasible and no feasible closed subset has smaller weight when the sole other admission is $P_6^*$.

Use the already audited same-palette closed-list dense-opening theorem with unary lists $P_6^*$ for 6 and $P_{45}^*$ for 4 and 5, followed by fixed-closure purification. Both admissions persist in the resulting one sample: they are closed, the genuine phase closures are already contained in the corresponding lists, and purification uses those fixed closures. The earlier genuine guard saturation and finite-path coupling lemma still apply: their proofs use the minimality of $P_6^*$ **before** adding the leaf minimization, and their comparisons are permitted to change the leaf admission.

## 2. Every leaf closure has a closed unit companion of hue 3

For any $y\in F_4\cup F_5$, suppose $S(y,1)$ misses closed $F_3$. By compactness, there is a ball $B$ about $y$ of diameter strictly less than 1 with $(B+S^1)\cap F_3=\varnothing$. Relabel all old 4 or 5 sites of $B$ to 3. In an affected unit edge there is one changed endpoint (by the diameter bound), and the fixed endpoint cannot be old3 almost everywhere because the open shadow misses its support. Affected triangles without 6 are properly rainbow, hence allowed. With 6, a changed 4 was in palette $246$, and a changed 5 was in $156$. These become $236$ and $136$, both allowed. These claims are pose-almost-everywhere by the old weak laws, and absolute null membership defects at finitely many vertices pull back to null pose sets. The repair does not move any 6 site. It admits the surviving leaves in $P_{45}^*\setminus B$, a closed set of strictly smaller weight since $B$ meets a genuine leaf open subset. This contradiction proves
$$
              (F_4\cup F_5)\ \subset\ F_3+S^1 .
$$

## 3. Two genuine opposite rays preclude a closed unit witness in some direction

Here is the elementary support mechanism. If $F=\overline O$, every exact unit pair from $O$ to $F$ is prohibited, and $y$ has the two rays $y+tv\in O$ for all sufficiently short nonzero signed $t$, then any $w\in F$ at unit distance from $y$ must satisfy $v\cdot(w-y)=0$. Indeed $y\in F$. If the dot product were nonzero, for actual $w_m\in O$ tending to $w$ apply the implicit function theorem to $|w_m-y-tv|^2-1$ at $(w,0)$, whose derivative in $t$ is nonzero. There is an exact root $t_m\to0$. At a nonzero root the two unit endpoints are in $O$; at a zero root they are in $O,F$. Both are prohibited. Two such nonparallel axes at $y$ therefore rule out all unit witnesses in $F$.

Suppose now $y\in F_4\cap F_5\cap(O_6+S^1)$. The cold-audited double-cone roof lemma gives two nonparallel axes of genuine hue-3 rays of both signs based at $y$. Briefly, choose actual $y+u\in O_6$, $|u|=1$, and vary $u$ in a short interval inside the same genuine margin. Both sites $z_\sigma=y+R^\sigma u$, $\sigma=\pm1,\,R=e^{i\pi/3}$, belong to $F_1\cap F_2$ by the actual singleton roofs $N(46)=\{2\}$, $N(56)=\{1\}$. Vary the actual guard about $z_\sigma$ to $z_\sigma+e^{i\delta}R^{-\sigma}u$. The inner reflected roof is $y+(1-e^{i\delta})R^\sigma u$; its two-angle map has nonzero Jacobian away from $\delta=0$ for short signed $\delta$. At each such image point in its open image, any genuine label in that image has to be 3: translate the core ghost separately into actual 1 and 2 while retaining the genuine 6 and genuine apex, and use $N(16)\cap N(26)=\{3\}$. Dense genuine union makes the whole open image actual3. Polar coordinates put its inner cones about $\pm JR^\sigma u$. Thus apply the support mechanism to $F_3$ with those two nonparallel axes. It excludes every unit witness $w\in F_3$, contrary to §2. This proves the asserted empty common leaf support in the actual guard shadow. No conclusion at a ghost guard angle or at $F_6\setminus O_6$ is implicit.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
