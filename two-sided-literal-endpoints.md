# Literal seam ends without a nontrivial center component

Let $O_i=\operatorname{int}F_i$ be disjoint genuine opens of dense union, $F_i=\overline{O_i}$, with proper genuine unit pairs. Use the [connected robust graphs](robust-contact-cycles-closed-cover.md). In the [literal endpoint theorem](98047-double-arc-literal-endpoints.md)) one need **not** assume that either of the two components at the center is nontrivial. Moreover at an endpoint isolated among sites with a simple cycle through the literal edge, the corresponding net signed coefficient is **exactly $+1$ or $-1$**.

The required input is [double-arc isolation, §§1–2](98047-double-arc-center-isolation.md)), not its pure-collar conclusion. More explicitly, put $p=0$, assume $0\in F_i\cap F_j$ and an open arc of $S(0,1)$ has exact support $ij$. Assume that on every compact subarc the strict opposite center-cone inequalities there hold, and that no relatively open interval of the common circular component has a third label throughout. The latter is automatic when no third support has a nondegenerate continuum in the common pair. We need the cone inequalities on the exact pieces, with the common sign fixed as in [the circularity proof, §1](98047-double-arc-literal-endpoints.md)). The theorem therefore applies to every active pair under [the 245758 local reduction](245758-local.md), and in the original pendant settings whenever their isolation hypotheses hold.

## 1. A two-sided joining lemma

Let $K$ be a compact connected set through a point $x$, and let $s:K\to\mathbb R$ be continuous with $s(x)=0$. Suppose that any subcontinuum of $K$ having points of both strict signs contains $x$. Then the following holds:

> Every point of **strictly positive** sign is in the component of $x$ in $K\cap\{s\ge0\}$, and symmetrically for strictly negative sign.

Indeed, otherwise compactness and equality of components and quasicomponents give a disjoint compact partition $A\sqcup B=K\cap\{s\ge0\}$ separating such a point $y\in A$ from $x\in B$. Choose $0<\epsilon<\operatorname{dist}(A,B)$. The component of $y$ in $K\cap\{\operatorname{dist}(\cdot,B)\ge\epsilon\}$ meets the level $\epsilon$ by boundary bumping in the continuum $K$. The level has strictly negative sign, while this whole component misses $x$, a contradiction.

We will also use the elementary strip-crossing fact: if a compact connected set has points with $s<-\epsilon$ and $s>\epsilon$, some component of its closed strip $|s|\le\epsilon$ meets both levels. Otherwise the two compact level sets are separated by a clopen partition of the strip, by the same quasicomponent fact and compactness. Appending the respective outer parts would separate the original continuum.

## 2. Pairing the two halves of a transverse side differently

By the cited circularity argument, the global components $K_i,K_j$ containing the arc lie respectively on the weak positive and weak negative sides of
$$
                           s(z)=\sigma (|z|-1)
$$
for one $\sigma=\pm1$. Their common component $L$ of $F_i\cap F_j$ containing the arc lies on the circle, hence is a closed arc of angular length at most $60^\circ$. Fix either endpoint $q$.

Take the small polar rectangle of the literal endpoint proof around $q$, with one transverse radial side $\gamma$ through an exact interior point $x\in L$, and its three remaining sides $\beta$ disjoint from $L$. Make $\gamma$ so short that only $i,j$ occur in a neighborhood of it. We can take its negative endpoint genuine $j$ and its positive endpoint genuine $i$. Indeed for genuine $j$-points $y$ tending to the center, the nearby intersection of $S(y,1)$ with the ray through $x$ has radius
$$
                 x\cdot y+\sqrt{1-|y|^2+(x\cdot y)^2}.
$$
It lies strictly on the positive side by the uniform cone inequality, and misses $F_j$, hence is genuine $i$. Interchange the two labels for the negative endpoint. No open half-collar is needed.

Orient $\gamma$ from its negative endpoint to its positive endpoint. Triangulate with mesh and chart radii tending to zero, including $x$ as a vertex with chosen label $j$. Other vertices receive supported labels. On each edge take a simple label path from the union of the robust graphs along the edge, reversed on reverse traversal, as in [the lifted circulation proof, §1](component-lifted-circulation.md). This union is connected by connectedness of the edge and local graphs. Each triangle lies in a chart whose center graph contains all graphs in the triangle. Along $\gamma$ only the two labels occur, so the steps $ij$ along this side form an alternating sequence of crossings. Retain all closed triangles carrying a step $ij$ in either orientation and group by connected components of their union, allowing vertex contacts.

On the negative half of $\gamma$ the label sequence starts and ends at $j$. Link crossings 1 and 2, 3 and 4, and so on by their intervening **$i$** runs. On the positive half the sequence starts at $j$ and ends at $i$. Link its first crossing to $x$ by the initial **$j$** run and crossings 2 and 3, 4 and 5, and so on by their intervening **$j$** runs. Runs may be single vertices. Crossing edges already lie in their retained triangles. The groups reachable from $x$ by these links have combined net crossing count **one** along $\gamma$, counting $j\to i$ positively: every crossing except the first positive-side crossing is paired with one of opposite sign.

## 3. No reachable group can escape

For all sufficiently fine meshes no such group meets $\beta$. Otherwise pass to a compact connected Hausdorff limit $K$ of the reachable union, including the links and $x$. It meets $\beta$ and contains $x$. It lies in
$$
 (F_i\cap F_j)\ \cup\
 (\gamma\cap\{s\le0\}\cap F_i)\ \cup\
 (\gamma\cap\{s\ge0\}\cap F_j).
$$
Indeed retained triangles lie uniformly close to their chart centers supporting both labels, and a run lies uniformly close to the closed support of its vertex label.

Any subcontinuum of $K$ crossing both strict signs must contain $x$. Otherwise, for sufficiently small $\epsilon>0$, its strip $|s|\le\epsilon$ avoids $\gamma$, since $\gamma$ meets the zero level only at $x$. By §1 there is then a subcontinuum in $F_i\cap F_j$ meeting both levels $\pm\epsilon$, impossible by nonstraddling against the center in $F_i$.

By §1 every point of positive sign in $K$ is therefore joined to $x$ in $K\cap\{s\ge0\}\subseteq F_j$. This is impossible since $K_j$ lies on the weak negative side. Likewise no point of negative sign occurs. Thus $K\subset F_i\cap F_j$ and, by connectedness, $K\subset L$. This contradicts $K\cap\beta\ne\varnothing$.

## 4. The literal coefficient

If $G_q$ had no simple cycle through $ij$, choose the whole rectangle so close to $q$ that all its vertex and edge loci are within $G_q$. All triangle walks have zero net $ij$ count. Sum over the reachable groups. Interior steps cancel since any triangle incident with a carrying interior step is retained in the same group. Section 3 excludes contributions on $\beta$, leaving the nonzero count on $\gamma$, a contradiction.

If $q$ is isolated among sites with a simple cycle using $ij$, choose the rectangle punctured only at this site. The signed $ij$ count about a small positive loop is defined exactly as in the lifted circulation proof: outside the special site every closed walk in a chart at its center has zero $ij$ coefficient, even if other cycles occur. Use a small fan centered at $q$, charted by $G_q$, triangulating its compact complement by smaller charts centered away from $q$ and coning the subdivided fan boundary. Shrink the fan with the mesh. Every carrying triangle of the fan is in one retained group since they share $q$. Thus the same sum over reachable groups includes either none or all of the fan's carrying triangles. Its boundary count is $+1$ or $-1$ according to the orientation of $\gamma$, so it includes the fan and gives exactly that signed coefficient. This proves both claims.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
