# A cut-block test for double slots, and the 1345(6) rare charged state

Work in the 98047 purified sample with genuine core-neighbor saturation on both leaves and the guard. Write $G_p$ for the connected robust graph on the supporting labels of $p$. The graph is upper semicontinuous under inclusion, by closedness of individual robust edges and supports. Use $F_B=\bigcup_{b\in B}F_b$ for a union in this note.

**Cut-block lemma.** Suppose $h$ is supported at $p$, and $B$ is any union of connected components of $G_p-h$ containing some supported $b$ whose genuine points approaching $p$ have genuine $h$-neighbors at distance one. Here "approaching" only requires one such sequence. Then $F_B$ contains a bilateral open unit-circle arc through $p$ (i.e. $p$ is interior to the arc, not its center). In particular, for any nonempty open interval $I$ of unit directions, there cannot be a neighborhood $W$ of $p$ and label $a$ such that
$$
           (F_B\cap W)+I\subset F_a,\qquad
           (p+I)\cap O_a=\varnothing .
$$

Indeed, choose $y_n\to p$ genuine $b$ and $z_n\to z$ genuine $h$ with $|y_n-z_n|=1$, taking a subsequence. In a fixed small disk about $p$, every $G_x$ is a subgraph of $G_p$. The unit circle of $z_n$ misses $F_h$ by genuine-to-closed noncontact. Along it in this disk, the support is therefore confined at every point to **one** component of $G_p-h$, by connectivity of $G_x$. The unions of the closed supports of the different components are disjoint there. A fixed small angular segment of the circle centered at $z_n$, about $y_n$, must thus stay in $F_B$. Pass to the limit to obtain the bilateral arc. Adding that arc to $I$ has rank two at $(p,u)$ for every $u\in I$ except at most two parallel normals. This puts some $p+u$ in $\operatorname{int}F_a=O_a$, a contradiction.

**Application.** Suppose $p$ has support $1345$ or $13456$. No simultaneous angular chart can have an exact $15$ slot adjacent to a singleton $2$ slot, and also a $45$ or $46$ slot adjacent to a singleton $2$ slot. In particular the word
$$
                       (15,2,15,2,45\text{ or }46,2)
$$
is impossible. No incoming charge, component-size or other-chart hypothesis is needed here.

The common-peripheral test for robust center edges excludes $15$ by its own slot. It excludes both $45$ and $46$ by the $45$ or $46$ slot paired with $2$: either a label would repeat or $256$ would be required, which is illegal. The only possible robust neighbors of 6 are 4 and 5. Hence $B=S(p)\cap\{5,6\}$ has no exit except through 3. Genuine 5 points seeing genuine 3 are dense in $O_5$ by the leaf-core saturation. Apply the cut-block lemma with $h=3$.

For a smaller direction interval $I$ inside the $15$ slot, all $y$ sufficiently close to $p$ have $y+I$ supported only on 1 and 5, and the corresponding neighbor slot is genuinely 2. For genuine 5, noncontact forces $y+I$ into $F_1$. For genuine 6, a 5-support there would give the forbidden $256$ by simultaneous translation using the open 6 and 2. Thus the same inclusion holds by closedness on all of $F_B$ close to $p$. This contradicts the exact $15$ slot by the lemma.

Interchanging $1,2$ and $4,5$ gives the reflected obstruction on $2345(6)$, using a $24:1$ pair and a $45:1$ or $56:1$ pair. The test does not exclude every chart at those supports, and does not by itself exclude 98047.

**Further application.** At any point supported on $13456$ with graph consisting only of edges among $134$ and edges among $456$, any $15:2$ row is impossible. Indeed $B=\{5,6\}$ exits only through $4$; simply start the proof at approaching genuine $6$ points seeing true $4$, which exist by guard saturation. The translates of the $15$ slot work exactly as before. This also covers the graphs with all six edges of these two triangles. The reflected version swaps $1,2$ and $4,5$.

For the original $1345(6)$ application the precise saturation reference is [joint leaf minimization, §2](98047-doubly-minimal-no-common-leaf-shadow.md), preserved by [final single-leaf minimization, §4](pendant-masks-joint-pins.md). A closed 3-witness for a genuine 5 point yields an arbitrarily close genuine pair by simultaneous translation while keeping the 5 margin.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
