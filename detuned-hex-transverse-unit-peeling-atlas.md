# Thirteen-denominator unit propagation closes the central transverse family above $\sqrt5-2$

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

In the [central transverse stock geometry](detuned-hex-transverse-central-large-exclusion.md), let
$
 A:(2i,2j),\qquad B:(1+\epsilon+2i,2j),\qquad
 C:((1+\epsilon)/2+2i,1+2j)
$
in fine coordinates $Q(a,b)=a^2+ab+b^2$, so unit distance means $Q=4$. The primaries have any four-hue parity assignments, the actual C tile hues and the point selector initially arbitrary, with at most six total hues.

**Theorem.** For every $\sqrt5-2<\epsilon<1$, there is no proper ordinary or weak six-hue selector. The earlier cap-geometry reduction forces one of six normalized parity patterns in precisely this parameter range, even with no periodicity condition on C; the earlier [affine star extension](detuned-hex-transverse-affine-extension.md) disposes of $\epsilon\ge9/20$. The new finite certificate excludes all six fixed parity patterns throughout the full closed interval $[23/100,9/20]$, and in particular closes the remaining range above $\sqrt5-2$. It does **not** prove the unrestricted theorem at $\epsilon=\sqrt5-2$, where the cap reduction has an equality and need not force those patterns.

## 1. An exact finite orbit propagation, not a periodicity assumption

Normalize A's parity word to $0123$ in order $2(i\bmod2)+(j\bmod2)$. The six fixed B,C patterns are
$
 (0425,4153),\ (2405,4153),\ (4501,5423),\ (4510,5423),\
 (0453,4125),\ (3450,4125).
$
For each of these, define the exact grid in fine coordinates by
$
                   x_{ij}=\left(\frac{10i+1}{130},\frac{10j+3}{130}\right).
$
We use both directions of every unit displacement $(u/13,v/13)$ with $u,v\in\mathbb Z$ and
$
                         u^2+uv+v^2=676.
$
Completing the square gives $|u|,|v|<31$; there are 18 oriented solutions, checked by the companion verifier.

Because all **offered** tile labels in each fixed pattern have periods $(4,0)$, $(0,4)$, list types can be indexed by $i,j\bmod52$, totaling 2704 residues. At a strict residue evaluate the actual tile offers. The certificate discards residues on any considered boundary or coordinate tie; in particular it never assigns a boundary ownership. Let $L(x)$ be the remaining possible hue set of an orbit. Initialize it to the raw list, and whenever $L(x)=\{h\}$, delete $h$ from each unit neighbor's possible list. A residue with empty list certifies failure.

This propagation does not require the selected colors to have any period. Its inductive invariant is that **every physical point** of a given residue orbit must choose a name in the currently stored list. For an edge with directional offset $\delta$, each point of the target orbit is at exact unit distance from its actual predecessor at $x-\delta$ in the source orbit; reduction modulo a period merely locates that predecessor's orbit. Thus a deletion justified by a forced hue is valid on the entire target orbit. Every derivation is finite and can also be unfolded backward into a finite physical witness for an empty-list point. In the weak case a small common rigid motion of this physical witness keeps all strict upper lists; a.e. such motion simultaneously meets the weak list and edge tests. No selected-hue periodicity or fixed-orientation weak law is needed.

## 2. All parameter values, including the geometric breakpoints

A native tile's constraints are $|a-a_0|$, $|b-b_0|$, $|a+b-a_0-b_0|<1$, on the fine coordinates of its center. A and the vertical inequalities do not change with $\epsilon$. For B, a change can only occur at
$
                  \epsilon\equiv a \quad\text{or}\quad a+b\pmod2,
$
and for C it can only occur at
$
                  \epsilon\equiv 2a+1 \quad\text{or}\quad 2(a+b)-1\pmod4.
$
For example, $a=(1+\epsilon)/2+2i\pm1$ yields the first C congruence; the center's odd vertical coordinate gives the second. These include all possible boundary and coordinate tie values, even when the corresponding geometric constraint is inactive.

Substitute the grid coordinates in these four progressions. Checking one period of $i,j$ (or $i+j$ for the two sum congruences) gives exactly the following cut values after adding the two interval endpoints:
$
 23/100,\ 31/130,\ 16/65,\ 17/65,\ 19/65,\ 41/130,\ 22/65,\
 51/130,\ 2/5,\ 27/65,\ 29/65,\ 9/20 .
$
Check each cut as its own exact rational parameter, discarding nonstrict sites, and each of the 11 open intervals once at its exact rational midpoint. The lists and the set of retained residues are constant within each open interval by the boundary enumeration. The companion exact verifier reports an empty list in all six rows on all 12 breakpoint/endpoints and all 11 intervals: 138 contradictions, without any SAT or continuous numerical test. Coupled with §2 of the central cap theorem, this refutes all $\sqrt5-2<\epsilon\le9/20$; the affine star proof covers the rest.

The figure 2704 is the number of orbit classes used for this verifier, not a bound on the number of spatial sites after unfolding a finite proof. The new result is still an exclusion of the fixed hex-stock architecture; it does not decide the chromatic number of the plane.

[Exact Python replay](verify_detuned_hex_transverse_unit_peeling.py): run `python3 verify_detuned_hex_transverse_unit_peeling.py`.
