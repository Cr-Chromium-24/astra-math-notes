# Three four-sites on five labels: a forced orientation

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md). Six disjoint open hues have dense union in the plane, each avoiding distance one. The list \(S(x)\) consists of the closed supports at \(x\); \(\Gamma_x\) is the unit circle centered there. A four-site has list size four. A pair from the list at \(x\) is **active** there if some open subarc of \(\Gamma_x\) has exactly that pair throughout. A dual four-site has two active pairs. Degrees, increasing counterclockwise, are used below; \(e_t\) is the unit vector at angle \(t\), \(J\) the positive quarter-turn.

**Theorem.** Suppose \(A,B,C\), in counterclockwise order on a unit equilateral triangle, are four-sites with lists
\[
              abpq,\quad abpr,\quad abqr
\]
respectively, with the six distinct labels \(a,b,p,q,r,z\). After possibly exchanging \(a,b\), the active pairs are
\[
       A:ap,bq;\qquad B:ar,bp;\qquad C:aq,br.
\]
On the circle of each vertex, the first pair displayed holds exactly on the *decreasing* side of the radius to the next vertex and the second on the *increasing* side of the radius to the preceding vertex, on sufficiently short punctured intervals. On the other sides the one possible exterior label is compulsory (not asserted to be the only label). In particular, at either end of each edge the pair arm from the opposite circle points away from the third vertex.

There is **no** assumption on the overlaps at other high edges here. The statement specifies the orientation, not existence or exclusion of that triangle.

## 1. Shared pairs and the two types

We use the local tools of [active entry, §1](two-shared-active-entry.md) and [dual entry, §1](two-shared-dual-entry.md), before their global overlap assumptions are used. In brief:

* A through arc in a closed hue excludes any transverse unit witness at an interior point: distances to a connected set in the same hue cannot strictly straddle one, by genuine approximation. A singleton list is not unit from the same closed hue.
* At a four-site the active pairs form a matching. On every open interval of its unit circle admitting only central labels, exact active pairs occur on a dense open set. An active pair cannot have common nondegenerate continua arbitrarily near its own center.
* At a dual four-site, for any interior radius of an exact active-pair interval, all limiting directions of the two respective closed supports at the center project with opposite strict signs on that radius. In particular no punctured-near point carries both members of an active pair.

Near \(B\) on \(\Gamma_A\) the only possible exterior label \(r\) cannot pass through, since \(C\) witnesses it transversely. Thus there are open intervals missing \(r\) arbitrarily close to \(B\), and exact pairs of \(A\) in \(abp\) arbitrarily close. Likewise near \(C\) we get pairs in \(abq\). The matching rule gives just two types at \(A\): either \(ab\) is active (type zero, possibly also \(pq\)), or the two pairs are \(ap,bq\) or \(bp,aq\) (nonzero). In each case there is a unique qualifying pair per neighbor, called the shared pair of the emitter toward that neighbor. Apply this cyclically.

The two ends of an edge cannot emit the same shared pair toward each other, since the cofinal exact intervals make that pair robust at the receiver. Thus at most one vertex is zero. At nonzero vertices the common letter paired with the forward edge label is the same, since opposite choices at adjacent nonzero vertices would give equal emissions on that edge. Name this letter \(a\). This gives the displayed matchings, except possibly for one zero which we take as \(A\) by cyclic relabeling.

## 2. One-sided arms

At a dual receiver the only possible exterior letter of the emitter is activated at the receiver, so cannot occur on both tangent sides of the emitter circle arbitrarily near the receiver, by strict signs using an interior activation radius not normal to the tangent. Thus on at least one entire punctured side the shared pair is compulsory by density and closedness. On the other side both its letters are absent by the same sign test at the receiver; hence the exterior letter is compulsory. On the pair side the pair is exact, since at a dual receiver a punctured-near list has size at most two.

Here are details if \(A\) is zero and not dual. On \(\Gamma_B\) near \(A\) the exterior letter \(q\) has a true arm at \(C\) on that very circle, by the preceding paragraph at the dual receiver \(C\). Its tangent projects strictly on \(A-C\), so near \(A\) the closed support of \(q\) is confined to one radial side of \(\Gamma_C\), by nonstraddling against the arm including \(C\). This removes it on one punctured side of \(\Gamma_B\) at \(A\), forcing \(bp\) there. Likewise \(\Gamma_C\) near \(A\) has \(aq\) on a whole punctured side, using the arm of \(p\) at \(B\).

Consequently \(b,a\) both have actual arms at \(A\). At any interior radius of an exact \(ab\) interval not perpendicular to either arm direction, the two projections are opposite: otherwise near the corresponding point of the interval both supports would be confined to the same radial side of \(\Gamma_A\), impossible in an open ball allowing only \(a,b\). This also fixes the signs of any other strictly projecting approaches in the respective hues, even detached ones. Indeed the two sides in that ball have only their respective labels. A wrong-sign displacement near \(A\), translated by the chosen radius, would land on its own singleton side, impossible. Thus \(bp\) cannot recur arbitrarily close on the opposite punctured side of \(\Gamma_B\), so \(q\) is compulsory there. Likewise \(p\) on \(\Gamma_C\). This proves the needed arm claims for type zero as well, with exact shared pairs merely dense on the indicated pair sides if the receiver is not dual.

At each emitter the two shared-pair arms must occupy opposite angular sides of the two radii. Otherwise its two exterior arms, in the same hue, would coincide under the 60-degree shift, contrary to transversality. Write \(\epsilon_i=+1\) for the increasing side toward the next vertex and \(-1\) for the decreasing side; the backward pair then has side \(-\epsilon_i\).

## 3. Sign equations

At vertex \(i\) let \(u_i,v_i\) point to the next and previous vertices respectively, so \(v_i\) is \(u_i\) turned through \(60^\circ\). A pair received from the next vertex has tangent \(\epsilon_{i+1}Ju_i\), one from the previous vertex has tangent \(-\epsilon_{i-1}Jv_i\); exterior arms have the opposite tangents.

If \(A\) is zero, its \(b,a\) arms from \(B,C\) therefore point along \(\epsilon_B Ju_A,-\epsilon_C Jv_A\). On an exact \(ab\) radius near \(u_A\) shifted through \(\epsilon_A\delta\), \(0<\delta\ll1\), their signs are \(\epsilon_A\epsilon_B,\epsilon_C\) and must be opposite. But at \(B\) the same hue \(b\) has arms from \(A,C\) along \(-\epsilon_A Jv_B,\epsilon_C Ju_B\). Against an exact \(bp\) radius near \(v_B\) shifted through \(-\epsilon_B\delta\), these give the very same two signs and must agree. This excludes zero.

Now at \(A\) the hue \(p\) arrives with \(bp\) from \(B\) and as exterior from \(C\), along \(\epsilon_B Ju_A,\epsilon_C Jv_A\). Their projections on the shifted forward \(ap\) radius must agree, giving
\[
                    \epsilon_A\epsilon_B=-\epsilon_C.
\]

## 4. A two-column veto

Suppose a negative sign is followed by a positive one, say \(\epsilon_A=-1,\epsilon_B=+1\). Orient the plane with \(B-A=e_0\), \(C-A=e_{60}\). For small positive generic \(t\), take the two columns of slots
\[
             V+e_{60k+t},\qquad V=A,B,C,\quad k=1,2.
\]
Generic means all six lists are locally constant in \(t\), possible by finite closedness. Lists are disjoint within a column and between successive slots of a row by transversality: the unit displacements within the column have bearings multiples of 60, not radial at these offsets, and adjacent slots on a circle are transverse. Every slot has its row's exterior letter, \(z\), or an entire active pair.

At column 1 the \(A\) slot has \(bq\); at column 2 the \(B\) slot has \(ar\). The \(B\) slot of column 1 cannot use \(q\) or \(bp\) against \(bq\), or \(ar\) against its row neighbor. Thus it has \(z\). The \(A\) slot of column 2 cannot use \(r\) or \(ap\) against \(ar\), or \(bq\) against its row neighbor. It too has \(z\). At each column the \(C\) slot is now forbidden \(z\) and both its pair options \(aq,br\), so must have \(p\) in both columns, impossible. All signs are therefore equal, and the product equation gives all three negative. This proves the theorem.
