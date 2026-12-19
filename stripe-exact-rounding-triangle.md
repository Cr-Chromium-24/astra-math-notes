# An equilateral triple separates exact and vanishing-error stripe words

Let u=1 and v=(-1+i√3)/2 in the complex plane. All of u,v,u+v are unit directions and u,v are Q-linearly independent. Put L(x,y)=πx+π²y. Given N write a,b,c for the floors of N times the fractional parts of L(u),L(v),L(u+v), respectively. Join residues in Z/N at any of the six shifts a,a+1,b,b+1,c,c+1 or their negatives. A proper coloring of this cyclic graph means that all six agreement counts vanish identically. Loops immediately preclude this.

**Sharp result.** No such cyclic graph is three-colorable, for *any* N. Every sufficiently large N does give a four-colorable graph. Nevertheless, three-letter words can make all six agreement fractions simultaneously arbitrarily small along dyadic N. The ordinary Euclidean direction graph of the three steps has chromatic number exactly three. Therefore even a single triangle prohibits replacing the vanishing-error condition with exact zeros in the general k-color stripe transfer at k=3. No corresponding impossibility at six is asserted.

### 1. The exact obstruction

In an abelian Cayley graph with shifts P,Q,P+Q, every proper three-coloring has periods P−Q and 2P+Q. Indeed, the two triangles with common edge [x,x+P+Q] have third vertices x+P and x+Q; a proper coloring gives these the same third label. On the common edge [x,x+Q] their possible third vertices x−P and x+P+Q likewise agree. These arguments need no independence of P,Q; if any edge is a loop a proper coloring is already impossible. Summing the periods shows that 3P is a period.

There is a carry ε∈{0,1} with c=a+b+ε mod N. If ε=0 the six allowed shifts contain triangular triples (a,b,a+b) and (a+1,b,a+b+1). If ε=1 they contain (a,b+1,a+b+1) and (a+1,b,a+b+1). Thus a hypothetical proper three-coloring has periods 3a and 3(a+1), so has period 3. If 3 does not divide N it is constant, impossible. If 3 divides N then a,a+1 must both avoid zero modulo 3, or one would be a period and an edge; hence a≡1 mod 3. Likewise b≡c≡1 mod 3, contradicting c≡a+b+ε≡2+ε mod 3.

### 2. Four exact labels and three approximate labels

On the genuine displacement lattice, the additive character sending u,v to 1 mod 3 makes all three steps nonzero, giving three labels (extend across cosets independently); the triangle forces at least three. For the fixed stripe, (L(u),L(v)) is totally irrational mod 1 by the same transcendence argument: no nonzero integer combination of u,v vanishes, and no nonzero algebraic vector (x,y) has πx+π²y integral. Given η>0 choose an integer t>0 with both tL(u),tL(v) within η of 1/3 mod 1. Then tL(u+v) is within 2η of 2/3. The phases t times the two rounded shifts over N for each direction differ by at most t/N from the corresponding unrounded phase.

For η small enough and N sufficiently large all six phases have circle distance from zero >1/4, so the word n↦floor(4{tn/N}) is exactly proper. For three letters use the equal-thirds function F(z)=floor(3{z}). Its Haar agreement after shifts exactly ±1/3 is zero; moving the shift by h can increase agreement by at most 3|h|. Choose η and then sufficiently fine dyadic N as above. On the N-point circle, the word n↦F(tn/N) visits the subgroup of N/gcd(t,N) equally spaced phases uniformly. For fixed t and every tested shift, the agreeing set {z:F(z)=F(z+s)} is a union of at most six intervals (up to endpoints); subgroup sampling differs from its Haar probability by O(gcd(t,N)/N)=O(t/N), uniformly in s. Therefore all monochromatic fractions can be made arbitrarily small with three letters, even though they cannot simultaneously be exactly zero.

More generally if a finite set D of unit vectors with real-algebraic coordinates has an additive character on span_Z D whose images all have circle distance strictly greater than 1/k from zero, the same basis Kronecker step and k equal arcs yield exactly proper k-letter words for all sufficiently large N. The strict margin matters. As an example, the known cyclotomic three-color phenomenon is treated in “Coloring Monomial Cayley Graphs: The One-Parameter Case”, [arXiv:2610.09474](https://arxiv.org/abs/2610.09474). We do not assert priority for the three-colorability of rational-angle graphs.

Background: [the fixed-axis dyadic word criterion](six-color-fixed-stripe-criterion.md).

---

AI-assisted research note, independently rechecked by separate AI agents; not peer reviewed. See the [project index](README.md).
