# A one-sided propagation law from two complementary contacts

This is a local statement about six disjoint open sets of dense union in the plane, each avoiding distance one. Use their closures as supports, labelled \(i,j,h,g,c,d\). Write \(S(p)\) for the supported labels at \(p\), abbreviating sets by strings. A label is **through** on an arc if supported at every point, possibly with other labels. Set \(e_a=(\cos a,\sin a)\) in degrees and \(\Gamma_p=p+S^1\).

A **contact edge** at \(p\) is a pair whose common support contains a nondegenerate compact connected subset in every neighborhood of \(p\). A pair in \(S(p)\) is **active** there if it is the entire list throughout some nonempty open arc of \(\Gamma_p\). A true direction \(i:a\) at \(p\) is a limiting direction \(e_a\) from \(p\) to points of the component of the i support containing \(p\).

## Statement

Let \(C=0,\ x=e_0,\ f=e_{300}\). Assume at every site with at most four labels that each label in an active pair has at least two contact neighbors. Require
\[
                 0<\sigma<s\le l<u<60,\qquad a,b,r,t\in[0,l].
\]
The following table gives the exact lists and required true directions; the parameters in the last column need not coincide.
\[
\begin{array}{c|c|l}
 &S&\text{directions}\\ \hline
 C&ijcd&i:30,330;\quad j:150,210;\quad c:90,30+r;\quad d:270,210+r\\
 x&ijhg&i:90;\quad j:30,90,330+a;\quad g:150+b,210\\
 f&cdg&c:210,330;\quad d:150,30+t;\quad g:30+t
\end{array}
\]
Assume jg is active at x. The three contacts on \(\Gamma_C\) are
\[
 \begin{array}{ll}
 w=e_u:& S(w)=cdh,\quad c,d\text{ through immediately above }u;\\
 R_\sigma=e_{180+\sigma},\quad R_s=e_{180+s}:&
 S(R_\sigma)=S(R_s)=ijg,\quad ij\text{ a contact edge at each.}
 \end{array}
\]

Let \(\mathcal I\) be the open set of \(n\in(l,u)\) such that i and j are through on a neighborhood of \(e_{120+n}\) in \(\Gamma_C\). Then \(\mathcal I\) is empty or an **initial interval** \((l,z)\), with \(l<z\le u\). In particular, if ij is through just below \(120+u\), it is through on the entire interval \(120+(l,u)\).

The two complementary contacts are used to exclude h on a translated arc, not just at a finite collection of points. No finiteness of the number of switches is assumed.

## 1. Elementary facts

A point of an open hue cannot be unit from a closed point of that hue, by approximation and translation. This also holds for a singleton list in place of the open point: in a ball around it only the one hue is available and its open set is dense there. Distances from a closed hue point to a connected subset of the same support cannot straddle one strictly. Otherwise approximate the point genuinely while preserving both strict comparisons and use connectedness. Thus a true direction at p pointing strictly toward (away from) a unit neighbor confines that support near the neighbor on or inside (outside) \(\Gamma_p\). A through arc excludes its label at every unit neighbor of an interior point whose unit circle is transverse to the arc.

An active pair cannot be a contact edge there. Take a ball at an interior point of the pair arc allowing only those labels. Two distinct points of a sufficiently near common continuum have distinct unit circles crossing that ball. Choose a point in the ball on one circle but off the other, then perturb to a strict straddle, excluding both labels. Hence with our degree hypothesis no active pair exists at order at most three; at order four any distinct active pairs are disjoint.

On an open arc, constant lists occur on a dense open subset by the relative boundaries of finitely many closed sets. All labels of a center cannot be through together on an open arc of its circle: points on a sufficiently short punctured ray from the center perpendicular to an interior radius strictly straddle against the arc, so would have no label. Consequently a triple has its circle covered by the three other labels. At a four-site a through triple of central labels is likewise impossible if the fourth label has a unit witness. Indeed at a point p interior to the arc, \(\Gamma_p\) near the site, except at that site, lacks the three labels by transversality. Thus the fourth is through there by closedness. Choose p so this arc is transverse to the fixed witness, impossible.

We use one more sign rule. Given an active pair \(A,B\) at v, a true direction of A there has nonzero projection onto every interior activation radius e, and all limiting B directions there have the opposite strict sign. Perpendicular limits for either hue are impossible by strict straddling against the arc. If the true A projection is positive, choose a fixed point of the A component strictly within one of \(v+e\). For genuine B points y near v, the point \(y+e\) must carry A, since only A,B are locally possible near \(v+e\). Thus \(|y+e-v|\le1\) by nonstraddling, giving the required negative sign in the limit. The negative A case reverses both inequalities. All closed approaches are approximable by genuine ones with error of smaller order than their distance from v.

## 2. The translated arc

For either \(R=R_\sigma,R_s\), the circles of w and R intersect transversely at C and \(P_R=w+R\). Each intersection carries at least two labels of cdh, since \(\Gamma_R\) is cdh-covered and a lone such label would be through against w.

Here is the local uniqueness observation we need. Let \(p\in\Gamma_w\) be a transverse intersection with a circle covered locally by cdh, and suppose p carries exactly two of these labels, say A,B. Every common A,B continuum sufficiently near w is confined to a unit circle centered near p, with center tending to p as the continuum approaches w. Indeed project each point y of the continuum to the intersection near p of \(\Gamma_y\) with the given circle. The crossing sense on a fixed small interval is uniform by transversality. Any intermediate value between two distinct projections would strictly straddle against the continuum and hence lack both A and B, impossible. Thus the projection is constant. A nondegenerate continuum determines its circle uniquely. In particular if AB is a contact edge at w, there is at most one such p for this pair. The same observation applies with any other triple and its labels in place of w and cdh.

At C the pair is cd. It cannot be cd at either \(P_R\) by uniqueness and the given cd arm. Neither \(P_R\) can carry all three. Indeed, if one did, approaching C by open c or d points and intersecting their unit circles with that of this full pole near w would give arcs of exact dh and ch arbitrarily near w there: the omitted label is absent on a neighborhood and a singleton is impossible. Thus the other pole could not have just dh or ch by the projection observation. But if both poles were full, approaching one genuinely in h would likewise give cd arcs on the circle of the other, contrary to the cd projection at C. Here the three radii from w are pairwise nonparallel.

Thus each \(P_R\) has just ch or dh among the three. As before, approach C genuinely in the omitted label; the corresponding pair has exact arcs arbitrarily near w on \(\Gamma_{P_R}\). Hence the pairs differ by uniqueness.

There is in fact a one-sided common arm at w for each pair. Otherwise consider a sequence of distinct cdh triples \(w_m\to w\) on \(\Gamma_{P_R}\). Their circles are ijg-covered, and intersect \(\Gamma_R\) transversely near C. Since g is absent there, these intersections must have i,j, hence equal C by the projection observation at R with its ij contact edge. This would put \(w_m\) on both \(\Gamma_C\) and \(\Gamma_{P_R}\), impossible. With no such triples on a short punctured arc, the locus of the corresponding exact pair is relatively closed and open on each punctured side: where the third hue is absent a singleton is impossible. This proves the arm claim using the accumulating arcs.

At w, c lies inside/on \(\Gamma_C\) and d outside/on by the directions at C. Hence the ch and dh arms yield respective true h directions \(270+\rho_c,90+\rho_d\), where \(\{\rho_c,\rho_d\}=\{\sigma,s\}\). They point oppositely toward \(M=w+e_{120+n}\) for **every** \(s<n<u\): the projections are \(\cos(150+\rho_c-n)<0\) and \(\cos(30+n-\rho_d)>0\). Thus h is absent at M.

## 3. An interior left endpoint

Suppose a component of \(\mathcal I\) starts at \(n>l\). Write
\[
 v=e_{120+n},\quad q=e_{60+n},\quad B=x+q,\quad D=x+v,
 \qquad L=f+v,\quad Y=f+q,\quad M=w+v .
\]
The table gives c,d absent at v; i,j absent at q; j,g absent at B; j absent at D; and c,d absent at L with g confined there outside/on \(\Gamma_f\). Each absence uses two strictly opposed directions: for example the g projections at x toward B are \(\cos(90+b-n)>0\), \(\cos(150-n)<0\).

At v, ij is a contact edge, with true \(i,j:210+n\) from the upper arm. On \(\Gamma_v\) at L toward 30, interiority to f removes g. At M toward \(90+u\), exteriority to w removes c,d by the true upper \(c,d:90+u\) at w pointing toward M. By §2 h is absent at M. Thus the two arms allow only ijh, ijg respectively. If v were bare ij, it would continue by the singleton rule. Either triple at v would fail complementary coverage on one of the arms. Hence v is ijhg.

On the L arm h is compulsory, since ij cannot activate, and on the M arm g is compulsory. Each arm therefore witnesses the fourth label omitted from the other. By §1 and disjointness, the pairs through on these arms are \(\alpha h,\bar\alpha g\) respectively, with \(\{\alpha,\bar\alpha\}=\{i,j\}\), activating on radii arbitrarily near 300 and u.

On L activation radii the upper \(210+n\) has positive projection, so h has negative sign. Perpendicular rays to M activation radii tending to \(270+u\) exclude \(\bar\alpha,g\), and project positively on L activation radii, excluding h. Thus \(\alpha\) is true in direction \(270+u\). It cannot be i since these rays enter C whereas \(i:330\) at C points away from v. Thus \(\alpha=j\). The perpendicular rays to L activation radii tending to 30 likewise enter C and exclude i; they exclude j,h by perpendicularity. Thus \(g:30\) is true at v. This gives a negative i sign on M activation radii by §1.

## 4. The two incompatible pairs

The \(j,h:30\) at L point toward Y of bearing n. The lower Y arm on \(\Gamma_f\) toward \(330+n\) points away from L. Thus i is through there by complementary coverage at f. Also \(g:30\) at v points toward q, excluding g on the lower q arm on \(\Gamma_C\).

On \(\Gamma_v\) near q, the arms toward \(270+n,90+n\) enter and exit C respectively, removing d,c respectively. Since hg cannot activate at v, c is compulsory on the former arm, d on the latter. The resulting \(c:270+n\) at q points toward B, barring c on the lower B arm on \(\Gamma_x\) pointing away. There i is barred by lower Y:i by transversality (the displacement from Y to B has bearing 60). Thus only h,d remain and d is through against x. This excludes d on the lower q arm, so h is through there against C. Also \(h:30\) at L points toward D of bearing 60, excluding h on its lower arm toward \(30+n\). The lower B:d bars d there and j is absent at D. Thus c is through on the lower D arm: otherwise ig would activate at x, conflicting with jg.

On \(\Gamma_q\) near B toward 90 the exteriors of x,D remove i,c by \(i:90\) at x and lower \(c:30+n\) at D, both toward B. Thus hd activates at q since both are retained, forcing \(S(q)=cdhg\). But on \(\Gamma_q\) near v toward \(90+n\), exteriority to C removes j, and i is excluded by the negative i sign at v on M activation radii near u, since \(\cos(90+n-u)>0\). Thus hg activates at q as well. This contradicts disjointness and proves the propagation law.

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent and independently checked; not peer reviewed.
