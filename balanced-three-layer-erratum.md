# Erratum and a triangle check for the balanced three-layer cover

AI-assisted note, not peer reviewed. This corrects one lattice basis in [§3 of the three-layer note](balanced-three-layer-aperiodic-selectors.md#3-phase-orbit-and-explicit-balanced-irrational-candidate). The distinct-scale example still covers the whole plane and its aperiodicity theorem is unchanged.

## Correct hole lattice

With $W=1.8434$ and $H=.5$, the hole centers are $(iW,3Hi/2+jH)$. Thus the geometric lattice is
$$
 \Lambda=\langle(W,H/2),(0,H)\rangle=\langle(W,.75),(0,.5)\rangle.
$$
Section 3 incorrectly wrote a rectangular geometric lattice. The labelled lattice $L=\langle(W,.75),(0,1.5)\rangle$ used for hue availability and the period proof is correct. The original fixed-angle [resonance note](cyclic-sparse-coverage-resonance.md) already uses the correct $\Lambda$.

The general criterion remains $s\in\Lambda+3D$ for simultaneous open holes, now using the corrected lattice and the open diamond with half-axes $.0057,.0138$. This follows by adding the three hole phases in one direction and, for the other, choosing the common offset $(s-\ell)/3\in D$ modulo $\Lambda$ and using phase density. The lattice is still rational, so the density proof is unaffected. For example, $s=(W,0)$ has no simultaneous holes: the only possible horizontal column index is 1, whose nearest vertical residue is $.25>3(.0138)$. The phase $s=(W,.25)$ does have simultaneous holes. The advertised $s=(.39,.25)$ still cannot have simultaneous holes, since its horizontal distance to every column exceeds $3(.0057)$. The period proof uses only $L$, and the check of geometric vectors of length at most one is unchanged: a nonzero horizontal coordinate already has length at least $W>1$.

## Every unit triangle has a common layer

For the explicit unequal-scale example, every equilateral triangle of side one is entirely in the domain of at least one of the three partial colorings. This includes the specified seam assignments. Consequently no individual unit edge or equilateral triangle obstructs proper choice from the offered hues. The statement does not ensure mutually consistent choices across triangles.

If each layer $j$ misses at least one vertex, choose such a vertex $v_j$, with repetitions allowed. For any reference point $v$ the sum of the three local phase offsets is
$$
 U=\sum_j\overline{a_j}(v_j-v)\in (\Lambda-s)+3D.
$$
If all three vertices coincide, $U=0$. If just two coincide, choose the repeated vertex as $v$; then $|U|$ equals one coefficient magnitude and differs from 1 by less than $.000004$. If all three are distinct, use $v=v_0$ and replace the two nonzero coefficients by conjugates of their regular cube roots of unity. Each individual complex coefficient error is less than $.000004$. The two resulting terms have unit length and relative angle of $60^\circ$ or $180^\circ$ up to sign, so their sum has norm $\sqrt3$ or zero. Therefore the norm of $U$ must lie in one of the closed bands $[0,.001]$, $[.999,1.001]$, or $[1.732,1.733]$.

For an exact distance check, negate the set $(\Lambda-s)+3D$ and scale it by 10,000. Its diamonds have centers $(3900-18434i,2500-2500i-5000j)$, with half-axes $171,414$. Only $-1\le i\le1$, $-6\le j\le6$ can meet the largest band, by coordinate bounds. For center $(x,y)$, put $A=x^2+y^2$, $M=\max(171|x|,414|y|)$. All points of the closed diamond have norm at most $A^{1/2}+414$, and norm at least $(A-M)/\sqrt A$ by projection onto the center. The [integer replay](verify_balanced_three_layer_erratum.py) checks that every diamond is strictly below or strictly above each band, by squared comparisons. This contradicts the proposed missing vertices.
