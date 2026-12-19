# An explicit six-color torus transfer for four-group displacement reductions

Let T=R/Z and let A={(0,0),(1/2,0),(0,1/2),(1/2,1/2)}⊂T². We give a completely explicit six-label partition of T² simultaneously avoiding rectangular neighborhoods of all three nonzero elements of A. It yields exactly proper (not merely low-defect or fractional) six-letter rounded stripe words for every finite algebraic unit direction list admitting a nonvanishing additive map to A.

The *qualitative* fact that the free translation action of A on T² has open color number exactly six is prior art: J.M. Aarts, G.A. Brouwer, R.J. Fokkink, J. Vermeer, “Intersection properties for coverings of G-spaces”, Theorem 4 and Lemma 37, https://doi.org/10.1016/S0166-8641(01)00276-0 . Our explicit coordinate margin, paired-word transfer and illustrative number-field calculation are the purpose here; no priority is claimed.

## 1. Explicit six-way model

Coordinates on T² are ordinary square coordinates, not physical Euclidean unit directions. Split x into 12 half-open equal columns and y into 72 half-open equal rows. Here is a compact description of the 864-cell array (a direct verifier is supplied). Each of the following 24-digit strings encodes two horizontal rows, the first 12 digits at sheet r=0 and the last 12 at r=1. The last string closes a phase and exchanges labels 0 and 3 relative to the first.
```
000011112222333344445555
000011122222333444445555
000001122222331444445555
000331122222531144445555
000331122222331144444555
000331122222351144444555
003331122222351144444555
003331122222351044444555
003311122222551044444555
333311122222551044444555
333311122222501044444555
333311122222500044445555
333311112222000044445555
```
Number these strings W_0,...,W_12. Write their entries as W_j(r,x) for x∈Z/12. For p=0,1,2 rotate label a within its own triple by p, writing ρ_p(a)=3 floor(a/3)+((a mod 3)+p mod 3). Write τ_p for the permutation exchanging b with b+3 for b=0,...,p−1. For j=0,...,11, store the state
  Z_{12p+j}(r,x)=τ_p(ρ_p(W_j(r,x−4p))).
At every torus cell (x,y), 0≤x<12 and 0≤y<72, its label is Z_{y mod 36}(floor(y/36),x).

The attached JavaScript verifier reconstructs these integers and checks: for all cells (x,y), offsets (u,v)∈{(6,0),(0,36),(6,36)} and e,f∈{−1,0,1}, the two cells (x,y) and (x+u+e,y+v+f) have different labels modulo (12,72). It does not rely on how the table was found. Output: color cardinalities [144,131,139,144,157,149]; all 23,328 directed comparisons proper. The closed lists of comparisons also cover wrapping and horizontal/vertical seams.

Consequently, with c the half-open cell coloring, c(z)≠c(z+s) whenever s is within 1/12 horizontally and 1/72 vertically of the *same* nonzero member of A (strict inequalities suffice). This follows by flooring: perturbing a shift by less than one cell in either coordinate changes its corresponding cell offset by at most one. It is a simultaneous six-way partition, not six independently chosen large sets. The known sharp lower bound six for robust coloring applies to this full T² translation model: if a partition avoided neighborhoods of the three half-shifts, its classes could be thickened slightly to an open independent cover. The lower bound does not apply to each individual cyclic sample or Euclidean direction graph.

## 2. Exactly proper rounded stripe words

Fix L(x,y)=πx+π²y. Let D be a finite list of planar unit vectors with real algebraic coordinates. Suppose an additive homomorphism ψ:span_Z D→A satisfies ψ(d)≠0 for every d∈D. Then for every sufficiently large integer N (hence every sufficiently large dyadic N) the graph on Z/N with both jumps a_d=floor(N{L(d)}) and a_d+1 for every d has a genuine proper six-coloring.

Choose a Z-basis b_i for the free additive group span_Z D. The numbers 1,L(b_1),...,L(b_m) are rationally independent: a nonzero integer combination of basis vectors is nonzero and algebraic in both coordinates, and the transcendental π satisfies no nonzero polynomial with algebraic coefficients. By Kronecker's theorem choose separately two positive integers t_1,t_2 such that (t_j L(b_i) mod 1)_i approximates (ψ_j(b_i))_i to arbitrary specified precision, j=1,2. Use the finite coefficients expressing D in the basis to obtain errors <1/24 and <1/144 on D in the respective coordinates. Fix the t_j. For N large enough, t_1/N<1/24 and t_2/N<1/144. The cyclic homomorphism Φ_N(n)=(t_1 n/N,t_2 n/N) then sends *each* of the tested jumps to within the prescribed 1/12 × 1/72 window about ψ(d): floor and ceil add at most t_j/N error modulo one. Thus n↦c(Φ_N(n)) is the claimed single six-letter word. The construction can also use any finite real-algebraic displacement menu admitting two circle characters with images strictly inside these windows about the three half-shifts, without requiring the images themselves to have order two.

## 3. A four-chromatic unit-direction class, including all its rational-coordinate rotations

Let F=Q(√33), K=F(i,ω), ω=(−1+√−3)/2, and let U(K) be all elements z∈K with z·conj(z)=1 in the usual complex embedding. The *ordinary* plane graph using only these displacements has chromatic number exactly four, and each finite sublist admits the exact six-color rounded-word conclusion above. All finite direction lists here have algebraic Cartesian coordinates. The field contains Q(i), so multiplying any menu direction by any rational-coordinate unit rotation remains inside U(K). This is only a direction-restricted graph.

For details of the simultaneous additive reduction, choose an embedding F→Q₂, possible since 33≡1 mod 8 (or take the convergent 2-adic binomial series for (1+32)^{1/2}). Embed F(i) in E=Q₂(i). With uniformizer ϖ=1+i, E has residue F₂. Explicitly its integer ring is Z₂[i]: v_ϖ(a+bi)=v₂(a²+b²) equals 2min(v₂(a),v₂(b)) plus one if the two finite valuations agree, and plus zero otherwise for a+bi≠0. The residue sends i to 1; conjugation preserves it and sends ϖ to a unit multiple of ϖ.

Adjoin ω to E. The polynomial X²+X+1 is irreducible over E by its irreducible reduction over F₂ (a root would be integral by its monic equation and have a residue root). Thus K embeds in M=E(ω). For a+bω, put v=min(v_ϖ(a),v_ϖ(b)). It is a valuation because, after dividing by the indicated powers of ϖ, the leading residues multiply nontrivially in F₂[ω]=F₄. Its integral ring has residue F₄. The involution acting by i↦−i, ω↦−1−ω, fixing F, induces ordinary complex conjugation on K and preserves v: it preserves the integral ring and the principal ideals ϖ^k, as does its inverse. Thus v(z·conj(z))=2v(z), so every norm-one displacement has v(z)=0 and nonzero F₄ residue. Reduction on the additive span of all those directions gives the required map to the additive four-group. Let O={x∈K:v(x)≥0}. Coloring each additive coset of O in the ambient complex plane by the residue of the difference from a chosen coset representative gives an ordinary four-coloring for U(K).

For the lower bound set u=1, v=(1+√−3)/2, t=u+v, and η=(5+√−11)/6∈K (√−11=√33·√−3/3 with compatible signs). The two equilateral triangles on the common edge u,v force 0 and t to agree in any proper three-coloring. Indeed all edges from either apex to u and v and the edge u−v are unit. Rotating the same diamond by η, which is norm one, forces 0 and ηt to agree. Yet |t−ηt|=√3·sqrt(2−2·5/6)=1. All these displacements belong to U(K); this is the classical Moser spindle. Its use only certifies that the ordinary example is not secretly three-colorable. We do not assert that a finite list from K requires six rounded labels, that all four-colorable graphs have such a residue map, or that U(K) contains an unrestricted menu from a five-chromatic plane witness.

No unrestricted plane six-coloring is obtained. In particular the four-group hypothesis cannot hold for every finite unit menu: a finite five-chromatic unit-distance graph already rules it out for its set of directions.

Replay the cell checks with the [exact Node.js companion](verify_klein_four_six_stripe.js).

---

AI-assisted mathematics, independently rechecked by a separate AI agent; not peer reviewed. See the [project index](README.md).
