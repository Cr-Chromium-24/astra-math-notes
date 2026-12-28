# Order-four principal twist: strong/weak partition and a two-value invariant

Use the five-root square, odd p, common α=0, actual G of order N, k=v₂(N)≥4. Suppose a surjection e:G→Z/4 makes every actual twisted chord polynomial vanish modulo X⁴−1. Call a self x strong if e(x) is odd; all others weak. This file establishes the geometric input for the [uniform two-ring argument](square-relative-degree-eight-fibre.md), which completes the exclusion.

**A survivor has one or two strong roots.** If all self exponents are even, any odd cross exponent has sign mismatch at X=−1, yielding z²=−1 and order 4, impossible because an element with odd e-image has actual 2-part 2^k≥16. Thus at least one self is strong. Also every edge between two strongs has even cross exponent by the same argument. On reducing angular displacements modulo four, every strong ring has full self shift 2 and every cross between strong rings has shift 0 or 2. Three strong roots form a genuine rooted path or the core triangle, both proper three-colorable. For each parity of sites, write positions as j+2b, b∈Z/2. Each self is a matching flipping b, every cross a matching between the two endpoint rings (either preserve or flip b). Along a path choose the parity offset for each new ring to give a proper binary coloring. On a triangle, if there is an odd number of crossed matchings the same binary offsets close around the triangle. If even, gauge all matchings straight; color (ring r,b) as r+b modulo 3 with r=0,1,2. Hence three strongs imply a positive selector, independently of the other two rings.

**Mixed edge relation.** Take one strong e(x)=1 and an adjacent weak y, with n=e(y)=0 or 2. The simultaneous displacement n→n+2, j→j+2 of the formal exponents leaves the polynomial unchanged, so compute at n=0 and B=y−y⁻¹ without assuming an actual new e. If the reduced cross exponent j=0 or 2, the constant equation is B²=−2. Then C=1+B²=−1, and coefficient 2 forces C(x²+x⁻²)=0. It follows x⁴=−1, incompatible with its actual 2-order ≥16. Thus every strong–weak cross is odd mod4, both before and after this normalization. By inversion orient its reduced exponent j=1. When x is inverted, any necessary sign change on z is only auxiliary and leaves j parity intact.

With s=x/z, the constant and degree-two equations are
```
B(s−s⁻¹)=−(B²+2),
C(x²+x⁻²)=B(xz−(xz)⁻¹).
```
Let V=Bs+1 and t=B². The first implies V²+tV−(2t+1)=0. In the second put xz=x²/s and use B/s=Bs+t+2 from the first to obtain V x⁴=V+t. Since t≠0, V≠0 and V+t≠0; also 2t+1=V(V+t)≠0. Substituting yields the sign- and inverse-independent necessary relation
```
             H=(x²−x⁻²)² = t²/(2t+1),      t=(y−y⁻¹)² .
```
For fixed strong label x the weak label t solves the quadratic t²−2Ht−H=0, giving at most two values; each t determines the weak actual full-self inverse class through y²+y⁻²=t+2. Conversely a weak label determines H and hence x⁴+x⁻⁴=H+2. Thus if two strongs have a common weak neighbor, their fourth powers agree up to inversion, and their full selves agree up to inversion after killing signs.

In a five-vertex graph with one missing edge, two strong vertices have at least two common weak neighbors, and each of the three weak vertices adjoins at least one strong. Consequently with two strongs there is just one strong fourth-power inverse class and at most two actual weak full-self inverse classes. With a single strong core, all four weak roots lie in at most two full-self inverse classes. With a single strong outsider, the three weak cores obey the same two-value bound, while the opposite weak outsider is not controlled by a mixed chord. Strong–strong and weak–weak crosses are even mod4, mixed crosses necessarily odd. The remaining cases are settled by the [two-ring coloring and path identification](square-relative-degree-eight-fibre.md).
