# The full short equal-width interval is closed for triangular-overlap masks

*AI-assisted research note; not peer reviewed.*

Take three equal open columns of width \(a\) per horizontal period \(3a\) in orthogonal Euclidean coordinates, and use indices in \(\mathbb Z/3\). Column type \(i\) offers the triple
\[
T_i=\{d_i,s_{i+1},s_{i+2}\},
\]
where the six names \(d_i,s_i\) are distinct. Thus each private \(d_i\) belongs to just type \(i\), and shared \(s_i\) is absent from exactly type \(i\). There is an arbitrary measurable row triple mask \(B_y\). At a site of type \(i\) and height \(y\) the selector may use only \(T_i\cap B_y\). No actual selector periodicity is assumed.

**Theorem.** In this triangular-overlap pattern, no proper ordinary selector or weak measurable selector exists anywhere in the surviving short interval \(1/5\le a\le\sqrt3/8\), even allowing null row exceptions and unprescribed column seams. Together with [the short equal-width reduction](short-equal-column-exact-viable-window.md), this closes the entire short \(0<a<1/4\) regime for this one overlap pattern. It does **not** cover the other overlap patterns in the surviving interval, or unrestricted plane colorings.

## 1. Transfer to exact good-height lists

For an ordinary selector, discard any null exceptional heights. For a weak measurable selector, first note that same-color overlaps at every **fixed** unit direction vanish a.e. in the base point: on any bounded window the local overlap is continuous in direction by \(L^1_{\rm loc}\)-translation continuity, and zero for a.e. direction. At each density-one height of any of the finitely many row-mask types prescribe its indicated lists in the open columns. In a finite unit-distance test with any such prescriptions, a small common translation puts all prescribed vertex heights in their specified row types on a positive measure set of translations, since each height condition has density one at zero. It also retains their strict column positions. Avoid the null adherence exceptions and the finitely many null fixed-edge failures. Compactness gives an ordinary proper coloring respecting all these prescribed good-height lists. Thus the proof may be applied to exact unit edges with these lists holding at a conull set of heights. The full sets of density-one heights of each row type can be used in this transferred model.

## 2. Horizontal propagation on local cores

Put \(\varepsilon=5a-1\). In the whole interval under consideration, \(0\le\varepsilon<a/2\); indeed \(a\le\sqrt3/8<2/9\). Take local horizontal coordinate \(x\in(0,a)\) in each column, increasing to the right. Denote the following open cores by
\[
F=(0,a),\quad L_1=(0,a-\varepsilon),\quad R_1=(\varepsilon,a),\quad
K=(\varepsilon,a-\varepsilon),\quad
L_2=(0,a-2\varepsilon),\quad R_2=(2\varepsilon,a).
\]
Apply any forcing uniform in local coordinate on **all copies** of the prescribed type.

A horizontal unit step by \(-1\) has residue \(a+\varepsilon\) modulo \(3a\); it advances the type by 1 on source fractional coordinates \((0,a-\varepsilon)\), arriving with shift \(+\varepsilon\). Similarly the \(+1\) step goes backward by 1 on source coordinates \((\varepsilon,a)\), arriving with shift \(-\varepsilon\). Therefore if a hue is forced on a full source type in a good row, it is forbidden on the next type's \(R_1\) and on the previous type's \(L_1\) in that row. In a chain of two advances or two reverses, starting at a full source, a second forced hue after first-hop exclusion can in turn exclude a hue on the last type's \(R_2\) or \(L_2\), respectively. Each claim uses actual exact horizontal edges and strict interior positions.

Call the all-shared palette \(N=\{s_0,s_1,s_2\}\) and the all-private palette \(Q=\{d_0,d_1,d_2\}\). Other admissible palettes are mixed. A palette missing a column's triple is inadmissible. Here is the **complete mode table**, with all displayed forced cores nonempty. Indices \(i,j,k\) are distinct. A one-hop step arriving in some column uses \(R_1\) if it is a cyclic advance, \(L_1\) if backward. The two hops in row \(V\) have one common cyclic orientation.

| Row mode | Forcing of privates | Forcing of shared hues |
|---|---|---|
| \(Q\) | Each \(d_i\) on \(F\) in type \(i\). | None. |
| \(U_{i,j}=\{s_i,d_i,d_j\}\) | \(d_i\) on \(F\); \(d_j\) on the one-hop core \(k\to j\). | \(s_i\) initially singleton on \(F\) in type \(k\). |
| \(C_i=\{d_i,s_j,s_k\}\) | \(d_i\) on \(K\) in type \(i\) (one incoming hop from each side). | Both initially singleton: \(s_j\) in type \(k\), \(s_k\) in type \(j\). |
| \(V_{i,j}=\{d_i,s_i,s_j\}\) | \(d_i\) on the two-hop core \(L_2\) or \(R_2\) along \(j\to k\to i\). | \(s_i\) initially singleton in type \(j\); \(s_j\) forced on the one-hop core \(j\to k\) in type \(k\). |
| \(N\) | None. | Each type initially has the two shared options other than its own absent \(s_i\). |

To verify exhaustiveness: with one shared \(s_i\), type \(i\) must receive \(d_i\), giving \(U_{i,j}\). With two shares, the private is either in the column carrying both (case \(C_i\)) or its index agrees with one share (case \(V_{i,j}\)). In \(U\) the initially fixed shared hue knocks out the only alternative to \(d_j\) on its one-hop core. In \(C\) each singleton shared hue knocks itself out of the private column from a different direction, leaving \(d_i\) on \(K\). In \(V\), the initial \(s_i\) in \(j\) knocks out \(s_i\) in \(k\), forcing \(s_j\) there; that forces \(d_i\) on the two-hop core in \(i\). In every non-\(N\) row the displayed carriers of its three names are distinct. Thus a shared label is either initial or, only in a \(V\) mode, propagated.

## 3. A shared singleton excludes its hue at a near-vertical target height

Take two good heights \(z,y\) with vertical separation \(\sqrt{1-r^2}\) for \(0<r<a/2\). If a shared hue is initially singleton at \(z\), it cannot belong to the row palette at \(y\). By relabeling and reflection it suffices to treat \(s_1\) initially forced in type 0 at \(z\). At \(y\) this hue is forbidden in **all** of type 0: any local coordinate can find a unit partner with displacement \(+r\) or \(-r\) in the same open column at \(z\), since \(r<a/2\). It is also forbidden on the right cap \((a-r,a)\) of type 2, from a unit contact to the adjacent type 0 column to its right.

The following exhausts the possible palettes at \(y\) that include \(s_1\).

| Number of shared names | Consequence at the target |
|---|---|
| One | \(s_1\) is singleton in type 0 or type 2; the full exclusion or right cap contradicts this. |
| Two, other share \(s_0\) | If the private is not \(d_0\), \(s_1\) is singleton in type 0. If the private is \(d_0\), \(s_0\) is singleton in type 1 and an advance forces \(s_1\) in type 2 on \(R_1\), overlapping its right cap. |
| Two, other share \(s_2\) | If the private is not \(d_2\), \(s_1\) is singleton in type 2. If the private is \(d_2\), \(s_2\) is singleton in type 1 and a reverse hop forces \(s_1\) in type 0 on \(L_1\), forbidden throughout. |
| Three (mode \(N\)) | The full exclusion makes type 0 all \(s_2\); two advances first force \(s_0\) on type 1's \(R_1\), then \(s_1\) on type 2's \(R_2\). This again overlaps the right cap. |

In particular the all-shared palette is forbidden at such a height relative to **any** mixed good source height, since every mixed mode has an initial shared singleton. This conclusion does not need a shared-bit periodicity assumption or even an axial resonance.

## 4. Full collision matrix at one common interval of projections

Choose the **same open interval**
\[
J=(\max(0,3\varepsilon-a),\,a/2)
\tag{1}
\]
for all the following comparisons. It is nonempty: \(a/2>3\varepsilon-a\) reduces to \(a<2/9\). For two good heights at separation \(R(r)=\sqrt{1-r^2}\) with \(r\in J\), consider their mode palettes, at least one of them mixed.

If the modes have a shared label in common which is initially singleton in either mode, §3 excludes the pair. The only remaining shared repetition is \(s_j\) propagated in both \(V\) modes. If the modes coincide, their other share is initial, already excluded. Otherwise the modes are \(V_{i,j}\), \(V_{k,j}\) for the two indices other than \(j\). One propagation from type \(j\) is forward, the other backward; if \(j,k,i\) is the cyclic order, their propagated carriers are \(k\) and \(i\) with right and left cores respectively. The other cyclic order is symmetric. Thus the shared name is forced on the two sides of a common seam, with \(R_1\) on its left and \(L_1\) on its right. Take a point on each side at horizontal distance \(r/2\) from that seam (which is less than \(a-\varepsilon\)); they are a monochromatic exact unit pair. This covers all shared collisions.

Here is the matrix for a repeated private \(d_i\), which has the same carrier type \(i\) at both heights. A “G” entry means the displayed cores admit two local abscissae at distance \(r\) for **every** \(r\in J\). An “S” entry means the two modes necessarily share an initial singleton hue in at least one of them and are already excluded by §3. Thus every matrix entry forbids repetition.

| Forced cores for \(d_i\) | \(F\) | \(L_1\) | \(R_1\) | \(K\) | \(L_2\) | \(R_2\) |
|---|---|---|---|---|---|---|
| \(F\) | G | G | G | G | G | G |
| \(L_1\) | G | G | G | S | G | G |
| \(R_1\) | G | G | G | S | G | G |
| \(K\) | G | S | S | S | S | S |
| \(L_2\) | G | G | G | S | S | S |
| \(R_2\) | G | G | G | S | S | S |

Details of G: with a full core, any point of the other core can take a step of length \(r<a/2\) in at least one direction inside the full column. On the same side, one-hop and two-hop cores start at the same endpoint and \(a-\varepsilon>a/2\). Opposite one-hop cores overlap (possibly coincide when \(\varepsilon=0\)) and extend to opposite endpoints. Opposite one-hop/two-hop cores have possible positive gaps at most \(3\varepsilon-a\), and can realize distances up to \(a\), so \(r\in J\) is strictly realized. For S, the central mode \(C_i\) shares at least one of its two initial singleton names with any other non-full case for the same \(d_i\): a one-hop mode has as its share one of those two, and a two-hop mode includes one of them along with \(s_i\). Two two-hop modes with the same \(d_i\) both contain \(s_i\) as an initial singleton. This accounts for every S entry without an unproved geometric overlap.

Consequently, given a mixed good source row at \(z\), every good target row at \(y=z\pm R(r)\), \(r\in J\), must have a disjoint palette. It is not \(N\) by §3. In fact its three names must be the exact complement of the source triple within the six hues. That complement is again mixed, or if it misses a column there is already a contradiction.

## 5. Complement propagation on heights

Write \(D=R(J)\), a nonempty open interval of positive vertical differences. If a mixed palette \(B\) occurs on positive measure, take a density-one height \(z\) for \(B\). The corresponding \(z+D\) and \(z-D\) are a.e. of type \(B^c\) by the pair test above. For ordinary selectors with null exceptions one may approximate a density height by actual good heights: \(D\) is open, so for each target difference in \(D\) the pair test persists. In the weak transfer every density height already has exact prescribed lists. Each point of the open \(z\pm D\) intervals is hence density-one for \(B^c\).

Applying the reverse implication to \(B^c\) shows that the density-one set of \(B\) is stable by every translation increment in \(D-D\). This is an open neighborhood of 0. If that density-one set is nonempty, iteration makes it all of \(\mathbb R\), contradicting the forced complementary interval. Thus all mixed modes are null.

The remaining row mask uses only the two disjoint triples \(N,Q\) on a conull height set. The earlier [height-only disjoint \(3+3\) theorem](height-only-palette-split-and-alternating-strips.md) excludes this measurable height partition even for ordinary selectors with arbitrary actual hues. To apply the theorem including seams, test any finite unit graph with the prescribed density-one N/Q heights by a small common translation into the corresponding actual height families, avoiding all x-seams. Strict chart memberships (where applicable) persist, and exact unit directions in a weak selector are safe for almost every translation as in §1. Compactness then supplies the required ordinary height-only lists at every x, including x-seams. This completes the triangular-overlap exclusion; no claims about other short overlap profiles are implicit.
