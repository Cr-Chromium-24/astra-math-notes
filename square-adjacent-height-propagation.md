# Adjacent self-height propagation in the rank-one unit square

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Verified supporting lemma for the all-infinite uniform height theorem; the estimate holds on an actual adjacent pair under the stated equal-ideal and nonzero coefficient conditions. This note presents only the adjacent-height estimate, not the separate mixed absolute-height and relative exponent claims.

## 1. Setting

Assume the rank-one full-square five-root angular group, with all self half-units x_i and crosses z_ij in the product of a finite torsion group and <t>, where t is a non-torsion algebraic UNIT. The three cores and two outsiders have all nine crosses of K5 minus the outsider edge. Use established equal finite-place depths: for a_i=x_i−x_i^-1, the algebraic integers a_i all generate the same nonzero ideal. Thus their ratios are algebraic units. The chord equation is
    z+z^-1 = a_i/a_j+a_j/a_i+a_i a_j.
Write h for the absolute logarithmic Weil height. For an algebraic integer F in a common number field E, h(F) equals the average over all complex embeddings of log^+|F|, counting conjugate embeddings separately. For a unit F write M_F=max(|F|,|F|^-1); the average log M_F equals 2h(F), by the norm/product formula. Standard height identities h(F^-1)=h(F), h(FG)<=h(F)+h(G), h(F+G)<=h(F)+h(G)+log2 are used.

We prove a purely rank-one height inequality for an arbitrary actual adjacent pair. Put Y=x_j infinite, b=x_i−x_i^-1 !=0, a=Y−Y^-1, s=a/b a unit, D=1+b², C=z+z^-1. Assume D!=0. In the residual this is automatic: b²=−1 means x_i²+x_i^-2=1 and the full-self x_i² is a primitive sixth root of unity. Here the propagation application uses two non-torsion self units, so b²=−1 is impossible. Explicitly retaining D!=0 suffices for the height lemma.

Exact chord:
    C=D s+s^-1.
All of D,s,C,Y,z are algebraic integers; Y,z,s are units. Put H=h(Y)>0, B=h(b), H_z=h(z).

## 2. Lower height estimate (critical rise from a denominator)

At any embedding with |s|>=1,
    |D| |s| <= |C|+1 <=2 max(1,|C|),
so log M_s <= log^+|C|+log2+log^+|D^-1|. For |s|<=1,
    |s|^-1 <= |C|+|D| <=2 max(1,|C|)max(1,|D|),
so log M_s <= log^+|C|+log2+log^+|D|. Combining by addition of both nonnegative last terms and averaging,
    2h(s) <= h(C)+log2+2h(D).
Also h(C)<=2h(z)+log2. Consequently
    H_z >= h(s)−log2−h(D).

Since M_Y <= |a|+1 (use |a|>=M_Y−M_Y^-1 and M_Y^-1<=1), averaging gives 2H<=h(a)+log2. And h(a)<=h(s)+B, h(D)<=2B+log2. Therefore
    H_z >= 2H−3B−3log2.                                 (1)

## 3. Rank-one archimedean upper ratio on the large-modulus embeddings

Write Y=lambda t^m, z=nu t^n with lambda,nu roots of unity, m!=0, n possibly zero. At EVERY embedding, log M_z = q log M_Y for the constant q=|n|/|m|. Similarly H_z=q H. No large-house assumption is required and t may have conjugates arbitrarily close to the unit circle.

Consider the set of embeddings where M=M_Y>=2. There 3M/4 <= |a| <=5M/4 and
    |C| <= (|b|+|b|^-1)|a|+|b|/|a|.
Since M_z <= |C|+1 and M>=2, this implies
    M_z <=4 M max(|b|,|b|^-1).
Indeed write U=max(|b|,|b|^-1)>=1, obtaining (|C|+1)/(MU) <= 5/2+4/(3M²)+1/M <= 5/2+1/3+1/2<4.

If q>=1, sum the logarithmic inequalities on this embedding subset. The discarded embeddings have log M_Y<log2, so the average over the whole field of log M_Y on the retained subset (zero outside it) is >=2H−log2. For general b, the average log max(|b|,|b|^-1) is <= h(b)+h(b^-1)=2B; this is true even when b not unit, as the arch positive parts are bounded by their total heights. Thus
    (q−1)(2H−log2) <= log4+2B.                           (3)
## 4. Consequences: absolute bound near torsion, and bounded neighbor growth

Suppose H>=6B+6. Then by (1) q−1 >= 1−(3B+3log2)/H >1/2 because log2<1. Equation (3) forces H−(log2)/2 < log4+2B, impossible at H>=6B+6. Therefore
    H < 6B+6
whenever the mixed/infinite self pair has D!=0 and Y infinite, under the local-unit equal-ideal and rank-one conditions. Since B=h(x_i−x_i^-1)<=2h(x_i)+log2, this also gives the simpler propagation
    h(x_j) < 12h(x_i)+11.
