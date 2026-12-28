# Unbounded triangular-orientation menus with Eisenstein-module redundancy at most two are six-colorable

Author arbitrary-cardinality extension, December 29 Beijing. Two independent complete symbolic reviews passed. Pure hand proof. This is a rank-relative, arbitrary-cardinality direction theorem, not a general bound for arbitrary menus or the entire plane.

This proof and the [comparison family](triangular-redundancy-two-examples-and-scope.md) passed [first](triangular-redundancy-two-independent-review.md) and [second](triangular-redundancy-two-independent-review-2.md) independent symbolic reviews. The old rank-two Abelian Cayley classifications ([Krebs–Leyva](https://arxiv.org/abs/2511.03028)) cover small relation rank, not this unrestricted original relation rank; the new sufficient condition uses a binary Eisenstein-module filter and ternary color on its residual directions. No literature priority is asserted. The old fixed 22-direction and weighted-flatness tests are compared precisely in the companion.

## Theorem

Let u_1,...,u_p be representatives of finitely many distinct triangular unit-direction orbits in the complex plane, each orbit consisting of ±u_j, ±omega u_j, ±omega^2 u_j, omega=exp(2pi i/3), |u_j|=1. Let E=Z[omega], K=Q(omega), H=sum E u_j, k=rank_E H=dim_K span(u_j). **If p-k<=2, then their entire additive direction Cayley graph is six-colorable.** This holds for unbounded p and number of sites. Also k=1 is three-colorable regardless of p by the equal-norm rank-one Eisenstein argument in Section 1. In particular the earlier all p<=4 theorem follows, and p=5 with k>=3 is now covered.

Use the prior published arbitrary unit-direction relation-rank<=2 three-color theorem (five-unit-directions.md). All remaining linear-algebra steps below do not depend on radial centers.

## 1. Setup and local facts

E is a PID and H finitely generated torsion-free module, hence free of rank k. Its reduction H/2H is F4^k. Set z=# of u_j whose residue is zero (2-divisible), so p-z>=k and z<=2. The nonzero residues will be called primitive here. For every K-line L meeting H, H∩L is rank-one free E-module; equal unit norm implies all coefficients of unit vectors on that line, relative to its E-generator, have equal norms in E. Since 2 is inert with E/(2)=F4, even coefficient norm is equivalent to divisibility by2. Thus no 2-divisible unit generator is K-line-dependent with a primitive unit generator. This is the equal-norm lemma used below.
We may assume k>=2; k=1 has the separate direct ternary character from E/(1-omega)=F3 since equal norms and generation force all rank-one coefficients nonzero modulo the norm-three prime.

A binary functional ell:H/2H->F2, nonzero on a primitive F4-line, retains exactly one of that orientation's three unoriented directions (ell=0, its unique nonzero kernel point). The other two directions are separated by the binary color. A 2-divisible orientation retains its entire three directions. The residual menu therefore consists of p+2z distinct unit directions when ell nonzero on all primitive lines. A ternary coloring of that menu suffices to complete six colors by pairing with ell.

For an F4-linear functional lambda on H/2H nonzero on a primitive generator v, take ell=Tr(lambda). Trace_ F4/F2 has kernel {0,1}, so the exact retained multiplier rho∈{1,omega,omega^2} obeys rho*lambda(v)=1 in F4. This gives control over the choice of retained singleton through lambda. A mod2 independent K-basis of primitive orientation generators is also K-linearly independent before reduction: any K-relation clears denominators over E and after removing common powers of2 would contradict its mod2 independence.

## 2. No divisible generators (z=0)

Choose primitive orientation generators v_1,...,v_k whose residues form F4-basis, hence original vectors K-basis. A functional lambda is determined by independently choosing nonzero values on these k basis residues. There are at most two additional orientation generators since p-k<=2. For any additional primitive residue, represented in this basis by nonzero coefficient vector, at most a fraction 1/3 of these choices have lambda=0: condition on every basis value except one with nonzero coefficient, for which at most one of the three nonzero values solves the vanishing equation. By union bound total forbidden fraction <=2/3<1. Thus choose lambda nonzero on EVERY primitive generator, and ell=Tr(lambda).

The retained p singletons contain a Q-independent set of size k, namely the k multipliers of the K-basis. Their relation rank is therefore <=p-k<=2. The published unit-direction theorem gives three colors of the retained directions. Pair with ell.

## 3. One divisible generator (z=1)

Write w for the 2-divisible orientation, and choose primitive v_1,...,v_k with residues an F4-basis. Besides these k there is at most ONE extra primitive orientation because p-k<=2. Let U=K w. The quotient (K H)/U is (k-1)-dimensional over K. The projections of the K-basis v_1,...,v_k span it, so after reordering choose v_1,...,v_{k-1} whose projections form a K-basis of the quotient. The projection of v_k there is nonzero (by the equal-norm lemma, primitive v_k cannot lie on U).

Choose fixed nonzero lambda values on the first k-1 basis residues, and vary its value on the last. If the extra primitive generator exists, let its residue be a linear combination of these k basis residues. If its coefficient on v_k is nonzero, at most ONE of the three nonzero choices for lambda(v_k) makes this extra residue vanish. If its coefficient on v_k is zero, choose the first k-1 values so this extra residue has nonzero image: its nonzero coefficients permit such a choice by fixing all but one and avoiding at most one forbidden value. If no extra generator, all choices allowed. Thus in every case, for fixed first k-1 choices as above, at least TWO different nonzero lambda(v_k) are permitted, and all primitive residues have nonzero image for each of those choices.

The retained singletons rho_i v_i for i<k are fixed by the first k-1 values, and their projections are K-independent, giving a rational subspace W of dimension k-1 in the quotient spanned by them over Q. No nonzero K-line is wholly contained in W: using those projections as K-basis, a nonzero coordinate of such a line projects onto all of K, whereas the same coordinate of W is a single rational line. Hence W intersects any given K-line in at most one rational dimension (since each K-line is two rational dimensions).

The two allowable lambda(v_k) values give two singleton projections of v_k that differ by a nontrivial omega multiplier. They are nonzero and Q-independent in the SAME K-line. At least one of them lies outside W. Choose its lambda. Then the retained singleton projections span a rational space of dimension at least k. The full w triple spans the two-dimensional rational space U, so the full retained menu has Q-rank at least k+2. Its size is p+2 <=k+4. Hence relation rank <=2 and it admits three colors by the unit-direction theorem. Pair with ell=Tr(lambda).

This proof works for arbitrary k>=2, and does not assume the primitive extras lie in distinct K-lines or different projective residue lines.

## 4. Two divisible generators (z=2)

Now p=k+2, and the primitive v_1,...,v_k residues form an F4-basis with no extras. Write w_1,w_2 for the two divisible generators, H_0=E w_1+E w_2⊂2H. There is a character chi_0:H_0->R/Z sending both full triangular orientation triples to the ternary band I=[1/3,2/3]. If K-independent, map each E coefficient via E/(1-omega)=F3; if K-dependent, use the equal-norm rank-one character (coefficients in their generated rank-one E-module share norm, so none divisible by 1-omega). This is a genuine phase character, not only a proper coloring. Extend it to chi:H->R/Z by divisibility of the circle group / Smith normal form.

For each primitive v_i, its three phases chi(v_i),chi(omega v_i),chi(omega^2 v_i) sum to zero modulo one. At least one is in J=I union (I+1/2) mod1: otherwise all three lie in (1/6,1/3) or (2/3,5/6), and if exactly j of them lie in the latter interval their real sum is in (1/2+j/2,1+j/2), which contains no integer for j=0,1,2,3. Choose one multiplier rho_i putting chi(rho_i v_i) in J.

All chosen residues rho_i v_i remain F4-independent, hence F2-independent. Choose a half-character eta:H/2H->{0,1/2} assigning independent values at these residues to put chi+eta of each into I. This does not alter chi_0 on H_0⊂2H. Independently choose the binary functional ell nonzero on each of the k basis F4-lines with unique retained nonzero residue rho_i v_i; this is possible because the lines form a direct sum over F2. The full retained menu is the two divisible triples plus the chosen singletons, all put in I by chi+eta. Ternary band coloring, paired with ell, gives six. The two characters eta and ell need not coincide.

This exhausts z=0,1,2 and proves the theorem.

## 5. Scope and significance

The condition p-k<=2 is not a cardinality bound: all independent triangular orientation generators satisfy p=k, and up to two Eisenstein-linear dependencies are allowed without restricting p. Any hypothetical seven-chromatic unit-direction graph must, after completing its marked directions to triangular orientation orbits, have p-k>=3 unless its direction space has K-rank one (already three-colorable). Such a criterion may be more informative for sparse angular direction menus than imposing a low radial cycle rank at a special center.

This condition alone does not resolve menus with many orientations in a low-dimensional K-span, e.g. five orientations of K-rank two. Nor does it imply arbitrary direction menus with Q-rank near their cardinality are colorable by the same proof unless their completed triangular orbits obey these hypotheses. It relies on the prior arbitrary unit menu relation-rank-at-most-two three-color theorem, not the arbitrary torsion-free menu theorem which can fail in shortest-three cases.

Reference: https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/five-unit-directions.md . All other ingredients are explained here. No computational search or external priority assertion.
