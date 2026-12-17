# A mixed private vertex fails without finiteness of the wall

Working mathematical manuscript. Hand proof, not peer reviewed.

In a single ordinary terminal sample satisfying (T3),(R) of [radial reflection](three-shared-radial-reflection.md), choose any eligible \(O=0\) and take the wall \(B\) from [the four-site wall](three-shared-four-wall.md). Here \(S(O)=ijcd\) with sole activation \(ij\), exterior letters \(h,g\), and \(D=B\cap F_c\cap F_d\). Call the non-\(cd\) labels of a double its extras. Each private vertex \(w\in D\) has four letters and activates just its pair of extras. Such sites exist by the [eligible-site lemma](three-shared-eligible-sites.md).

**Claim.** No private vertex has one extra from \(ij\) and one from \(hg\).

## 1. Only low sources for its neighbors

Suppose \(S(w)=cdih\), after renaming. By radial reflection §2, each unit neighbor \(z\) of \(w\) in \(D\) has \(S(z)=cdjg\) and sole activation \(cd\).

Every common unit neighbor \(b\) of \(O,z\) is low. Indeed if high, \(b\) has order four and shares precisely two labels with \(O\) by eligibility. It cannot share three with \(z\): the unique label missing at \(b\) from \(z\) cannot be active there by radial reflection §1, so is \(j\) or \(g\). Both these extras at \(z\) have unit witnesses on \(\Gamma_O\) by sourcing. Thus \(|b|^2=2|z|^2+1>1\), impossible.

Hence \(b\) would share exactly two with both and must contain \(h,g\) and \(i,h\). The only possibilities are \(ijhg,cihg,dihg\). We use the [local edge test](three-shared-local-pure.md) on both edges; all high endpoints have unique activations, low common tips and no approaching pairs by the four-wall hypotheses and results. On a mixed edge the two activations must use the **same** shared letter: each low common neighbor lacks the full exterior pair on either side, so contains both activated pairs by the cofinal-arc argument of local test §1. Distinct shared letters would require four labels there.

For \(ijhg\), the edge with \(O\) requires \(hg\) active at \(b\). This is mixed on the edge with \(z\), while \(z\) activates privately there. For \(cihg\), on the edge with \(O\) the active pair at \(b\) must be \(i\) with \(h\) or \(g\), whereas on the edge with \(z\) it must use \(c\). The last list exchanges \(c,d\). This proves the low assertion.

## 2. The two source coordinates

Every such \(z\) has a source representation \(z=x+y\) from the four-site wall §2. Both sources are low by §1, so no detour contributes and the sources are distinct (coincidence would require a detour). They are not antipodal by \(|z|\ge1\). Thus the actual states at the two sources jointly include \(P,H,G\). Take \(x\) supplying \(P\), hence carrying \(ij\). It cannot have only this state, since \(j\) would be through on \(\Gamma_O\) against \(z\). Its list cannot be \(ijg\): on \(\Gamma_z\) near \(x\) an exterior of \(z\) would be compulsory, since \(cd\), the only possible exact central pair, is absent. Only \(i\) is available as exterior, so would be through against \(O\), impossible. Both transverse comparisons use nonparallel sources. Therefore \(S(x)=ijh\).

Now \(y\) supplies \(G\). It cannot have \(P\) by the identical \(ijg\) exclusion, and cannot have \(G\) alone since \(g\) would be through against \(z\). Thus \(y\) carries both \(h,g\).

In the local rectangle coordinates
\[
                    p(s,t)=R_s x+R_t y
\]
given by rotating the two summands, **every** sufficiently near point of \(B\) satisfies
\[
                    R_s x\in F_j,\qquad R_t y\in F_g .
\]
Indeed the unordered unit summands are unique and vary continuously here. Both remain low, so no detours contribute. The second cannot supply \(P\) since \(y\) lacks at least one of \(i,j\), and the first cannot supply \(G\) since \(x\) lacks \(g\). This proves the product property.

## 3. Crossing

The arc of \(\Gamma_w\) near \(z\) is covered by \(j,g\) by (R) and the four-site central-only test. Both are at \(z\); and \(w\ne x,y\) by order. Thus [the rectangle argument, §1 only](two-shared-wall-closure.md) applies, independently of any global overlaps. For clarity, each coordinate projection of a sufficiently small connected subset of \(B\) through \(z\) can use only a side where the indicated hue at its source persists along a whole one-sided interval. There is at most one such side per coordinate, since through occurrence contradicts \(z\). Along each available open half-axis \(|p(s,t)-w|^2-1\) has one fixed strict sign locally by distinctness of the circles. In the open quadrant, if both sides are available, the sign cannot vanish since both \(j,g\) are barred by transverse incidences. The strict signs therefore agree. This confines every such connected subset, off \(z\), to one fixed strict side of \(\Gamma_w\) (fixed at \(z\), not necessarily the same for different \(z\)).

Take one of the compact connected crossings \(K\subset B\) supplied at \(w\) by the four-site wall, with points strictly closer than one and strictly farther than one. Every double of \(K\) unit from \(w\) is a \(z\) treated above. The strict-side conclusion holds in a relative neighborhood in \(K\) at every such double. This contradicts [zero-component crossing, §2](zero-component-crossing.md). No finite number of switches, doubles, or components is needed.