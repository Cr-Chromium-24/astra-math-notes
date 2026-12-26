# A uniform height and free-exponent bound for mixed rank-one unit square configurations

> Working manuscript developed with GPT-6.2 Astra Ultra; two independent internal mathematical reviews passed in the stated scope. Not externally peer reviewed. The Hadwiger–Nelson six-colorability question remains open.

Frozen 27 December 2026 (Beijing local date). This is an arithmetic reduction, not a final elimination. It objectively bounds all integer free exponents whenever there is an actual adjacent torsion pair and the prior cyclotomic-degree theorem applies. The torsion orders and the configurations within these finite exponent panels are not thereby bounded.

## 1. Setting

Assume the rank-one full-square five-root angular group, with all self half-units x_i and crosses z_ij in the product of a finite torsion group and <t>, where t is a non-torsion algebraic UNIT. The three cores and two outsiders have all nine crosses of K5 minus the outsider edge. Use established equal finite-place depths: for a_i=x_i−x_i^-1, the algebraic integers a_i all generate the same nonzero ideal. Thus their ratios are algebraic units. The chord equation is
    z+z^-1 = a_i/a_j+a_j/a_i+a_i a_j.
Write h for the absolute logarithmic Weil height. For an algebraic integer F in a common number field E, h(F) equals the average over all complex embeddings of log^+|F|, counting conjugate embeddings separately. For a unit F write M_F=max(|F|,|F|^-1); the average log M_F equals 2h(F), by the norm/product formula. Standard height identities h(F^-1)=h(F), h(FG)<=h(F)+h(G), h(F+G)<=h(F)+h(G)+log2 are used.

We first prove a purely rank-one height inequality for an arbitrary actual adjacent pair. Put Y=x_j infinite, b=x_i−x_i^-1 !=0, a=Y−Y^-1, s=a/b a unit, D=1+b², C=z+z^-1. Assume D!=0. In the residual this is automatic: b²=−1 means x_i²+x_i^-2=1 and the full-self x_i² is a primitive sixth root of unity. Such torsion order divisible3 was excluded by the orientation-free character argument in a mixed square with at least two infinite selfs. Infinite b cannot have b²=−1 either. Explicitly retaining D!=0 suffices for the height lemma.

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

In the important case where x_i is torsion, every embedding has |b|<=2 and |D|<=5; hence B<=log2 and h(D^-1)=h(D)<=log5. A sharper bound for |s|<=1 is log M_s <= log^+|C|+log6. Combining with the |s|>=1 bound gives
    2h(s) <= h(C)+log6+h(D^-1) <= 2H_z+log60.
Also h(s)>=2H−log4. Thus
    H_z >= 2H−c0,   c0=log4+(log60)/2 <4.                 (2)

## 3. Rank-one archimedean upper ratio on the large-modulus embeddings

Write Y=lambda t^m, z=nu t^n with lambda,nu roots of unity, m!=0, n possibly zero. At EVERY embedding, log M_z = q log M_Y for the constant q=|n|/|m|. Similarly H_z=q H. No large-house assumption is required and t may have conjugates arbitrarily close to the unit circle.

Consider the set of embeddings where M=M_Y>=2. There 3M/4 <= |a| <=5M/4 and
    |C| <= (|b|+|b|^-1)|a|+|b|/|a|.
Since M_z <= |C|+1 and M>=2, this implies
    M_z <=4 M max(|b|,|b|^-1).
Indeed write U=max(|b|,|b|^-1)>=1, obtaining (|C|+1)/(MU) <= 5/2+4/(3M²)+1/M <= 5/2+1/3+1/2<4.

If x_i is torsion, |b|<=2 also improves to the useful form
    M_z <=7 M max(1,|b|^-1),
as (|C|+1)/M <= 5/2+(5/4)|b|^-1+8/(3M²)+1/M <7 max(1,|b|^-1).

If q>=1, sum the logarithmic inequalities on this embedding subset. The discarded embeddings have log M_Y<log2, so the average over the whole field of log M_Y on the retained subset (zero outside it) is >=2H−log2. For general b, the average log max(|b|,|b|^-1) is <= h(b)+h(b^-1)=2B; this is true even when b not unit, as the arch positive parts are bounded by their total heights. Thus
    (q−1)(2H−log2) <= log4+2B.                           (3)
For torsion x_i instead,
    (q−1)(2H−log2) <= log7+h(b^-1) <= log14.              (4)

## 4. Consequences: absolute bound near torsion, and bounded neighbor growth

Suppose H>=6B+6. Then by (1) q−1 >= 1−(3B+3log2)/H >1/2 because log2<1. Equation (3) forces H−(log2)/2 < log4+2B, impossible at H>=6B+6. Therefore
    H < 6B+6
whenever the mixed/infinite self pair has D!=0 and Y infinite, under the local-unit equal-ideal and rank-one conditions. Since B=h(x_i−x_i^-1)<=2h(x_i)+log2, this also gives the simpler propagation
    h(x_j) < 12h(x_i)+11.

For a torsion x_i, suppose H>=6. By (2), q−1 >=1−c0/H >1/3; then (4) gives (2H−log2)/3 < log14, whereas its left side exceeds 11/3 and log14<3. Hence
    h(Y)<6
for every infinite self adjacent to a torsion self. A corresponding cross also satisfies h(z)<15: from C=D s+s^-1 and |D|<=5 at every embedding,
    log^+|C|<=log M_s+log6.
Since M_z<=|C|+1, averaging gives 2h(z)<=h(C)+log2<=2h(s)+log12. Finally h(s)<=h(Y−Y^-1)+h(b)<=2H+log4, so h(z)<=2H+log4+(log12)/2<15.

All numerical estimates are crude strict rational logarithm bounds (e.g. log2<1, log4<3/2, log60<5, log14<3, log4+(log12)/2<3); no hidden uniform lower house estimate.

When there are at least two torsion roots in the full square, every infinite root has a torsion neighbor (at most one missing edge), so every half-self height is <6. If exactly one torsion root, the other outsider might not cross it but is at graph distance two, and neighbor propagation gives <83 for that last root, provided no excluded D=0 case. Hence uniform absolute height bound of all self units in ANY mixed square under these assumptions, particularly <6 in mixed>=2-torsion.

## 5. Uniform bound on all free exponents when adjacent torsion pair exists

With at least two torsion roots, every a_i has h(a_i)<=2h(x_i)+log2<13. The chord identity gives
    h(C_ij) <= h(a_i/a_j)+h(a_j/a_i)+h(a_i a_j)+log3
             <=3(h(a_i)+h(a_j))+log3 <80
for all nine crosses. From unit z_ij and M_z<=|C_ij|+1 follows h(z_ij)<41. These bounds include torsion-torsion crosses.

Now invoke the previously frozen cyclotomic angular-degree reduction (square-universal-order-four-rotation-exclusion.md and square-odd-prime-rotation-exclusion.md): if a mixed square has an actual adjacent torsion pair and its cross is infinite (the prior adjacent-torsion-pair obstruction makes this necessary), then
    [Q(mu_infty,t):Q(mu_infty)] <=4.
The relative Dobrowolski theorem of Amoroso--Zannier, A relative Dobrowolski lower bound over abelian extensions, Ann. Scuola Norm. Sup. Pisa Cl. Sci. (4) 29 (2000), 711--727, Thm 1.1, states for finite abelian L/Q and a nonzero non-torsion alpha with degree d=[L(alpha):L],
    h(alpha) >= c(Q)/d * (log log(5d)/log(2d))^13.
Here c(Q)>0 depends only on the rational base field. Primary paper: https://www.numdam.org/item/ASNSP_2000_4_29_3_711_0.pdf ; formula also explicitly reproduced by the same authors in Bull. London Math. Soc. 42 (2010), 489--498, equation in introduction https://iris.unito.it/retrieve/5b05af7c-a919-4761-8619-e3353b682320/AbelianoLMS2.pdf .

Choose a finite cyclotomic L containing the coefficients of the minimal polynomial of t over Q(mu_infty); then d<=4. Thus there is an ABSOLUTE c_* >0 given by the minimum of the theorem's lower bounds for d=1,2,3,4, and h(t)>=c_*. This does not use an unproved Lehmer lower bound or an N bound on the torsion orders.

Since h(lambda t^m)=|m|h(t) for roots of unity lambda, the fourteen integer free exponents satisfy
    |m_i| < 6/c_*,
    |p_ij| <41/c_*.
Only finitely many free-exponent vectors are possible, uniformly across all torsion labels/field degrees. (An explicit c(Q) is known by the later refinements, but neither its numerical value nor a feasible panel enumeration is claimed here.) The bound follows from heights and an established theorem, not a search cutoff.

There is no claim that bounded exponents alone imply finite torsion coefficients or finitely many square configurations: their torsion labels can vary in unbounded cyclotomic extensions. This opens a finite-pattern torsion-parameter algebraic elimination route. The core-all-infinite/both-outsider-torsion case lacks an adjacent torsion pair, so its absolute height bound is valid but relative-degree exponent bound is not asserted by this proof. Similarly one torsion root or all infinite selves lack the needed degree consequence. Entire algebraic-unit rank-one square remains open.
