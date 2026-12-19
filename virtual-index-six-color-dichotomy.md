# A virtual rotation index characterizing full planar colorability

Fix a finite nonempty set D of algebraic unit directions in C and a positive integer k. For a number field K⊂C let U(K)={z∈K:|z|=1}. Define ν_k(K,D) as the least positive index [U(K):H] over subgroups H≤U(K) for which **one** k-coloring of the plane is proper for every shift dz, d∈D,z∈H. If there is no such subgroup let ν=∞. Fields need not be normal or contain D. Inclusion of fields makes ν nondecreasing: intersect an admissible H in the larger group with the smaller. No measurability enters; all graph colorings are ordinary. For robust D as in the congruence transfer, every individual ν is finite. In particular this holds for k=6,D={1}, using a six-arc circle template with phase 1/2 on the unit generator, and for the fixed de Grey menu with k=5 or 6.

**Dichotomy.** The following are equivalent:
1. The Euclidean unit-distance graph has a proper k-coloring.
2. ν_k(K,D)=1 for every number field K.
3. There is one finite bound M on ν_k(K,D) for all number fields K.
It even suffices in (3) to range over any cofinal family of number fields (for every number field some member contains it). Consequently, for a fixed robust D the virtual indices are either identically 1 or finite but unbounded. They cannot have finite supremum 2, 3, or any larger integer. A single rigorous example with ν>1 already implies non-k-colorability; the difficult part is to establish such a strict lower bound for ordinary colorings, not just for one finite reduction model.

**Proof.** A global coloring immediately gives (2), which gives (3). Suppose ν≤M uniformly, set m=lcm(1,…,M), and fix d∈D. Take any finite list r_j of algebraic unit directions. Choose complex m-th roots w_j of r_j/d. They are algebraic of modulus one, so a single number field K contains them all. Choose H≤U(K) and its coloring at index q≤M. The quotient U(K)/H is a finite abelian group of order q dividing m, hence every w_j^m=r_j/d belongs to H, and the coloring is proper on every r_j. This works for any finite list, with no requirement that one fixed K or H cover all lists.

For completeness, every finite abstract unit-distance graph G realized in the real plane has a realization by algebraic coordinates. Express its vertices (x_j,y_j) as variables, every edge by (x_i−x_j)²+(y_i−y_j)²=1, and distinctness by (x_i−x_j)²+(y_i−y_j)²>0 for distinct vertices. The existential theory of real closed fields is unchanged between the reals and the field of real algebraic numbers (Tarski's real closed field theorem); the finite system thus has a real algebraic solution. Extra unit edges need not be forbidden, since a coloring of a supergraph is sufficient. Its finitely many signed directions comprise a finite algebraic list, so G is k-colorable. Finally compactness of {1,…,k}^C with the closed proper-edge conditions, or the de Bruijn–Erdős graph compactness theorem, gives a single k-coloring of the full Euclidean unit graph. This proves (1).

**Quantitative strengthening.** If the plane is not k-colorable, there is a finite algebraic-coordinate witness G with J≥1 edges. There exist A≥1 and an increasing tower of number fields K_M (M=1,2,…) such that
    ν_k(K_M,D)>M,       [K_M:Q]≤A·16^{(J+1)M},       [K_M:Q]→∞.
In particular the obstruction forces indices at least logarithmic in the degree along some tower:
    ν_k(K_M,D) > (log [K_M:Q]−log A)/((J+1)log 16).
Thus a uniform o(log [K:Q]) upper bound, taken over all number fields as their degrees grow, would already imply full planar k-colorability. This is a conditional reduction, not such a bound.

To verify it, take a base number field K_* containing D and all J directed edge differences r_j of one orientation per edge of the witness. Let A=[K_*:Q]. Choose real arguments θ_j once so e^{iθ_j}=r_j/d. Write m_M=lcm(1,…,M). Adjoin e^{iθ_j/m_M} for all j and a primitive m_M-th root of unity e^{2πi/m_M} to K_* to obtain K_M. The fields are nested since m_M divides m_{M+1}. All added elements have degrees over the preceding field at most m_M (for the last one also φ(m_M)≤m_M). Thus [K_M:Q]≤A m_M^{J+1}; also [K_M:Q]→∞ because they contain roots of unity of arbitrarily large orders (or simply contain primitive powers of 2 of unbounded order). Any H of index ≤M would contain every r_j/d by the powers argument; the asserted coloring would color G, impossible.

Here is one elementary exponential bound for m_M. For n≥1, m_{2n} divides m_n binom(2n,n): if a prime exponent increases between n and 2n it increases only by one, and for the newly included prime power p^a∈(n,2n], the a-th contribution floor(2n/p^a)−2floor(n/p^a) to the binomial valuation is 1, all other contributions nonnegative. Dyadic iteration with binom(2n,n)≤2^{2n} shows m_{2^s}≤2^{2^{s+1}−2}. Taking the first 2^s≥M gives m_M≤16^M. This bound is intentionally coarse; no analytic number theory is needed.

**Scope.** For D={1}, ν_6(K,{1}) is an intrinsic virtual six-color index of a field's circle group; no fixed de Grey graph is needed for this full-plane equivalence. The congruence transfer proves finiteness one field at a time, but does not supply the uniform or sublogarithmic bound. Conversely, failure of a particular residue-field coloring at bounded index is not a lower bound on ν, whose definition minimizes over unrestricted colorings of the specified shifts.

Here the index is infinity if there is no admissible finite-index subgroup, even if there are admissible infinite-index subgroups.

Related inputs and checks: [fieldwise finite-index theorem](virtual-rotation-groups.md).

---

AI-assisted research, independently rechecked by a separate AI agent; not peer reviewed. See the [project index](README.md).
