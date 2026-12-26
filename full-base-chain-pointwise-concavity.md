# Simplified pointwise telescoping obstruction and variable-row extension

> Working manuscript developed with GPT-6.2 Astra Ultra. Independently checked by two internal reviews as part of the stated proof chain; not externally peer reviewed. The full planar six-colorability problem remains open.

27 December 2026 Beijing time. This is the preferred simplified proof of the complete-full-base chain restriction. It replaces both the rational/irrational outgoing mean analysis and Fourier/compactness deficit argument by pointwise geometry and strict concavity. It also extends to nonconstant row lengths within a slab provided all row lengths have a common positive lower bound. Same restricted architecture only; no whole-plane lower bound.

## 1. Setup

Take N consecutive vertical slabs of widths W_i>1 and two adjacent boundary slabs supplying full matching-hue bases. In each slab family A and B have fixed disjoint triples of hues, repeating cyclically through consecutive rows (each hue appears once in every three rows, in a fixed cyclic order for that family/slab; order and vertical phase may change between slabs). Each row is a connected owned-interior horizontal interval tile from its full base up to a continuous positive front. The front widths of A and B sum to W_i almost everywhere. Each full base segment is in closure of its own tile's interior; tree/front boundary ownership arbitrary subject to this. All row lengths L are in [h0,1] for a common h0>0, but may vary by row, family and slab. Heights>1 impossible by own diameter as before.

For each family F and slab i, let g_{F,i}(y)=sqrt(1−max(v,L−v)^2) in the vertical row containing y, where v local ordinate and L row length. Own-tile separation forces f_{F,i}(y)≤g_{F,i}(y): otherwise nearby front/base-endpoint interior points have distance>1 and connected tile interior contains a unit pair. Thus
    W_i≤g_{A,i}(y)+g_{B,i}(y) almost everywhere.

## 2. Outgoing bound is pointwise, independent of phases or row lengths

At any y, consider the successor same-palette FULL base row containing y. If its length L and coordinate v, then the other two hues occupy its immediately preceding and succeeding base rows, because the three colors cycle. Regardless of the first tile's hue, nearest matching successor base point has vertical distance r≤max(v,L−v): distance0 when successor row has matching hue, at most v when preceding row matches, or at most L−v when succeeding row matches. Full base closures suffice. Hence sqrt(1−r²)≥g_{successor}(y).

As in the preceding full-base notes, f_first(y)≤W_i−sqrt(1−r²): if not, a point near its front is at distance<1 to a nearest same-hue successor base point, whereas a point near its first base is farther than1 because W_i>1. Strict interior approximation then connectedness contradicts proper coloring. Reflect for B facing left. Consequently
    W_i=f_A+f_B≤2W_i−g_{A,i+1}(y)−g_{B,i−1}(y),
or W_i≥g_{A,i+1}(y)+g_{B,i−1}(y) pointwise almost everywhere. This replaces all cyclic phase, row-height ratio, and integral comparisons of the earlier manuscripts.

Subtract the two bounds to define nonnegative own deficit
    d_i(y)=g_{A,i}(y)+g_{B,i}(y)−W_i≥0.
Summing gives the pointwise telescope
    Σ_{i=1}^N d_i(y)≤g_{A,1}(y)−g_{A,N+1}(y)+g_{B,N}(y)−g_{B,0}(y)≤2.

## 3. Uniform strictly positive average deficit by local concavity

Fix one slab i and interval [0,T] vertically. Partition by all A/B row boundaries and row centers. Each open segment (a,b), length l, avoids all these breakpoints, so both g functions there have form sqrt(1−(y−c)^2) with fixed farther endpoint c of their respective row. Their second derivatives are −(1−(y−c)^2)^(-3/2)≤−1. This is valid on open segments even when row length=1 and derivative singular at some endpoint. Therefore d_i''≤−2 on (a,b). Nonnegative one-sided endpoint values follow from own bound and continuity within that segment. The function d_i(y)−(y−a)(b−y) is concave and nonnegative at its one-sided endpoints, hence d_i(y)≥(y−a)(b−y). Integrating gives ∫_a^b d_i≥l³/6.

Within each family, consecutive row boundaries/centers are spaced at least h0/2 because each row length≥h0. In [0,T] their number is at most 2T/h0+1; for both families the number n of resulting segments is at most 4T/h0+3 (using +5 is equally safe). By Jensen or Hölder, Σ l³≥T³/n². Thus
    (1/T)∫_0^T d_i≥ T²/[6(4T/h0+5)^2],
and liminf as T→∞ ≥h0²/96. No need either g to be periodic or have an existing mean. Integrate pointwise telescope and take liminf for the finite N slabs: N h0²/96≤2, so
    N≤192/h0².
This explicitly handles variable row lengths and arbitrary phases in this full-base interval architecture if a positive lower row-length bound is available.

## 4. Consequence with arbitrary fixed height in each family/slab

If every family/slab has some constant positive row height H (arbitrarily varying across families and slabs), the repeated-base argument below gives h0=1/10000 automatically: for H<1/3 choose k≥1 with 1−3H≤3kH<1; same hue full bases k palette periods apart force every width≤sqrt(1−(3kH)^2)≤sqrt(6H). If H_A<1/10000, f_A<1/40, complement W>1 forces f_B>39/40. Own-row endpoint then H_B<9/40<1/3, and repeated-base constraint gives f_B≤sqrt(1−(13/40)^2)<39/40, contradiction. Reverse roles similarly. Thus N≤192×10^8=1.92×10^10 slabs, by the much simpler pointwise proof. (The earlier Fourier number 3.2×10^10 is superseded.)

If row lengths vary without any common positive lower bound, §2 still gives the pointwise telescope but §3's uniform deficit need not follow. The arbitrary-row extension is proved instead in the [companion theorem](full-base-chain-arbitrary-rows.md), without inferring a common lower bound. The new statement only covers such rows with a common positive bound, or constant row height per family/slab via §4. Staggered partial-clean chains have positive cuts and lack full bases on most corners, so none of these restrictions contradict the earlier constructive results. No claim about arbitrary six-coloring or unrestricted topology. Credits Pritikin source layout and the clean-seam and staggered-chain modules.
