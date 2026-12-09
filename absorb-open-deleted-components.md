# Absorbing open deleted components and arbitrary one-label deletion

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. Let a finite weak
proper measurable partition of the plane be given. After deleting
one or two specified original phases, call a split of the retained
union \(E\sqcup F\) a **measurable unit cut** if both sets have positive
planar measure and their cross-unit pairs have zero measure under
\(dx\,d\sigma(v)\) on \((x,x+v)\). This is a measurable property, not a
claim about arbitrary nonmeasurable or null graph components.

**Results.**
1. One-label deletion never admits a measurable unit cut, with no
   regularity hypothesis on any original phase.
2. Deleting two labels likewise admits no measurable unit cut if even
   one of their phases is equal a.e. to an open set. No perimeter or
   fractional regularity of that open set, or of the other phases, is
   required.
3. More generally, in an attempted two-label cut all essential open
   parts of both deleted phases can be absorbed into \(E,F\) preserving
   zero cross-unit measure and leaving only the parts with empty
   essential interiors as deleted phases. An enlarged finite proper
   refinement is allowed in this statement; the number of original
   proper sublabels is not a constraint of the argument.

The inputs to the two-label assertion are the
[opposite-deleted trace obstruction](opposite-deleted-transition-roots.md)
and the [open-host theorem](essential-open-deleted-shell-host.md).
Each uses only the abstract weak unit properties above, properness of
individual original phase pieces, and not a count of six colors.

## 1. Arbitrary measurable one-label deletion

Suppose the only deleted phase is \(A_a\). Write \(D_{EF}(B,h)\) for
the area of direct \(E\leftrightarrow F\) transitions from \(q\in B\)
to \(q+h\) and \(L_{EF}\) for the closed locus where their limsup
divided by \(|h|\) is positive in every centered ball. The
[direct transition avoidance argument](fractional-delete-two-irreducibility.md#1-direct-changes-have-only-locally-finite-possible-first-order-loci)
does not use the \(H^{1/4}\) hypothesis of that result. At a supposed
\(x\in L_{EF}\) it gives a typical-circle trace avoiding both \(E,F\):
if old \(q\) belongs to \(E\) its shell avoids \(F\) by the cross
assumption, and the shell at shifted \(q+h\in F\) avoids \(E\).
So the first shell's \(E\)-mass is bounded by the circular
averaging difference of \(1_E\). The reverse transition uses
\(1_F\). Circle smoothing gives local \(o(\sqrt{|h|})\) for these
\(L^2\) differences, so Cauchy--Schwarz on sets of area at least
\(c_B|h|\) gives a limiting trace supported on the deleted
palette alone. Typical samplings can be taken for the proper
refinement obtained by splitting each retained phase across
\(E,F\). In the present case the trace is supported on the lone
original deleted label \(a\), impossible by Sixty-degree Exclusion.
Thus \(L_{EF}=\varnothing\). By finite covering,
\[
                      D_{EF}(K,h)=o(|h|)                               \tag{1}
\]
on every compact spatial window \(K\).

Take a rigid unit equilateral triangle with sites
\(p+R_t v_1,p+R_t v_2,p+R_t v_3\), for translated/rotated parameters
\((p,t)\). For a.e. pose at most one site carries \(a\), so at
least two sites belong to \(E\cup F\); their group is the same
by no cross-unit pairs. Call the corresponding indicator
\(G(p,t)\in\{0,1\}\). Product-a.e. nonconflict gives these facts
for a.e. pose by using planar coordinate \(p+R_t v_i\) and
angular coordinate \(R_t(v_j-v_i)\) for each of its finitely
many unit edges, and for the translated pose for each fixed \(h\).

If \(G\) changes under \(p\mapsto p+h\), there are at least
two old \(E\) sites and two new \(F\) sites (or the reverse)
among the three indexed vertices. The two index sets intersect,
so at least one direct \(E/F\) transition has occurred at a
sampled site. In coordinates \((p+R_t v_i,t)\), the Jacobian is
one; on any compact pose window the spatial projection lies in
a fixed compact \(K\). By (1),
\[
        \int_{\text{pose window}}|G(p+h,t)-G(p,t)|\,dp\,dt=o(|h|).
\]
The two planar distributional derivatives vanish by coordinate
difference quotients. Testing on product charts from a countable
base and using Fubini shows that for a.e. \(t\), they vanish in
the planar slice, hence \(G(\cdot,t)\) is a.e. constant by
connectedness of the plane. But for a.e. such \(t\), poses with
vertex 1 in \(E\) and poses with vertex 1 in \(F\) each have
positive measure, demanding both values. Contradiction.

The same argument covers an empty deleted palette (or use
invariance under fixed unit translations directly). No fractional
regularity is assumed on the partition or on either cut set.

## 2. Absorbing essential open deleted components

Consider a two-label cut, with deleted phases \(A_a,A_b\).
Let \(O_a,O_b\) be their essential interiors: the unions of
open balls filled a.e. by the respective phase. These sets
are disjoint open sets and contained in the respective phases
modulo null sets. Write \(U_E,U_F\) for the unions of their
open connected components with corresponding \(E\) or \(F\)
shell host. These components and their union are measurable
(each component is open and there are at most countably many).
The [open-host theorem](essential-open-deleted-shell-host.md#2-unit-shadow-of-an-essentially-open-component)
guarantees that for an \(E\) host its entire open unit shadow
misses \(H_F\), and misses the support of its own deleted phase.
It similarly applies to every \(F\) host. The assignment is
unique: a shadow omitting both retained groups and its own
deleted label would admit a typical circle supported on only
one remaining deleted label, violating Sixty-degree Exclusion.

**There is no exact unit pair between \(U_E,U_F\).** Let
\(x\in U_E,y\in U_F\) hypothetically be unit apart.
If they are both in the essential interior of the same
original deleted phase they are both density-one points of it,
already forbidden. Otherwise the \(E\) host \(x\)'s shell omits
\(F\) and its own deleted label \(a_0\), and the \(F\) host \(y\)'s
shell omits \(E\) and its different own deleted label \(b_0\).
These are exclusions on open spatial neighborhoods about
every shell point by the open-host theorem. Hence typical
circle traces at \(x,y\) are supported on \(\{E,A_{b_0}\}\)
and \(\{F,A_{a_0}\}\), respectively. The
[opposite-deleted proof from §2 onward](opposite-deleted-transition-roots.md#2-the-two-traces-become-complementary-alternating-shell-masks)
uses **only** these two trace supports and the exact unit
separation; the derivation from transition roots was needed
only as one way to obtain the supports. It gives the
contradiction, with no assertion that host centers are
transition roots.

Reassign the open pieces to their host:
\[
    E'=E\cup U_E,\qquad F'=F\cup U_F,\qquad
    A'_a=A_a\setminus O_a,\qquad A'_b=A_b\setminus O_b
\]
up to null sets. These are still a partition. To check the
**product** cross-unit condition, expand the four terms
\(E\) vs \(F\), \(U_E\) vs \(F\), \(E\) vs \(U_F\), and
\(U_E\) vs \(U_F\). The first is the original product-a.e.
condition. The second is pointwise impossible for
\(F\) replaced by \(F\cap H_F\), because the entire unit shadow
of each \(E\) host avoids \(H_F\); this replacement is a.e.
and so does not affect product measure (Fubini and translation).
The third is the symmetric argument with \(H_E\). The fourth
has no pointwise unit pair by the preceding paragraph.
Orientation is immaterial since
\((x,v)\mapsto(x+v,-v)\) preserves \(dx\,d\sigma(v)\).
Thus \(E',F'\) retain zero cross-unit measure and positive
measure each.

To keep original weak properness as required for the trace
inputs, do not treat a whole aggregate as a proper label.
Instead split each old deleted label into its portions
transferred to \(E'\) and \(F'\) and its remaining deleted
portion. Use separate proper sublabel names for transferred
portions, each a subset of a formerly proper phase. Other
original labels can remain intact or be refined across the
cut; the number is finite. The residual deleted phases have
empty essential interior: a ball filled with \(A'_a\) a.e.
would already be in \(O_a\) and would have been removed, and
analogously for \(b\).

If \(A_a\) or \(A_b\) was essentially open a.e., that phase is
now null, so the one-label theorem contradicts the surviving
unit cut. This proves the two-label conclusion.

## Scope

The hypothesis of essential openness modulo null sets is not
claimed for general weak measurable phases. The absorption
does not say that a coloring after reassignment uses at most
the old number of original labels, nor is that needed for this
unit-cut obstruction. It shows that an unrestricted measurable
counterexample to deletion-two irreducibility would have an
instance with **both deleted phases of empty essential
interior** in a finite proper refinement. No six-color
contradiction follows.
