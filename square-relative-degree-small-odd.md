# Complete small odd-prime twist panels for the square at arbitrary angular order

**Scope.** Common α=0 local-unit five-root square in odd characteristic p and actual finite cyclic angular group G of arbitrary order N prime to p. All five actual half-self squares differ from 1; all nine actual chords on K₅ minus the outsider edge satisfy F(x,y,z)=A²+B²+A²B²−AB(z+z⁻¹)=0, A=x−x⁻¹, B=y−y⁻¹. For l=5,7,11 different from p, any surjective e:G→Z/l giving all the actual-coefficient identities F(xX^e(x),yX^e(y),zX^e(z))=0 modulo X^l−1 supplies a positive selector. There is **no assumption on the 2-part** of N. See the [theorem and scope](square-relative-degree-four.md).

**General reductions.** For a nonzero self exponent normalize e(x)=1. Independently invert the other self (compensate the sign by z→−z) and invert z to use 0≤n=e(y), j=e(z)≤(l−1)/2. Here and below any sign on an auxiliary cross does not alter the odd l exponent; if necessary adjoin −1 with exponent zero. All field identities are signed in odd characteristic. A term alone in its formal exponent class cannot vanish, but two terms with equal signs may now cancel; we do not assume actual odd order.

If all self exponents vanish then a nonzero cross exponent gives distinct nonzero cosets with uncancellable nonzero AB, contradicting surjectivity. A nonzero self cannot be adjacent to a zero self at any l≥5. Indeed with B constant nonzero and C=1+B², the formal expression is A²C+B²−AB(zX^j+z⁻¹X⁻ʲ). For j=0 the outer ±2 terms force C=0, its constant then gives B²=0 (cross ±1); for j=±1 the Laurent exponents −2,0,2 are distinct so the exact one-constant-self impossibility applies (outer equations C=Bη=−Bη⁻¹, constant B²≠0). Otherwise the four distinct, nonzero cross exponents ±(1+j),±(1−j) each have one nonzero coefficient after evaluating B; at most two can equal the only nonconstant exponents ±2 on the rest. Thus all five self exponents are nonzero.

The sixteen signed Laurent terms have signs + on (±2,±2,0), − on (±2,0,0) and (0,±2,0), and −ab on (a,b,c) with a,b,c=±1. After discarding singleton classes, the entire normalized (n,j), n>0, list is
```
l=5:  11,12,20,21,22
l=7:  11,12,20,22,23,30,31,32
l=11: 12,23,54
```
Here two digits encode (n,j). Every other case is impossible. Equal full-self inverse classes mean y=±x or ±x⁻¹ and every actual cross on such an edge is ±x² or ±x⁻². If all vertices share a class, quotient by the sign subgroup: e(x²) nonzero ensures the common full self remains nontrivial. A proper three-coloring of the cycles of that shift gives the same colors on the three rings of any true component. An exact product z=xy or z=(xy)⁻¹ forces equal classes since F(x,y,xy)=(x/y−y/x)². Unlike edges below are the only exceptions needing more than this.

**Five.** Write P=xy, R=x/y, S=R+R⁻¹. Panel 12 gives z=xy or its inverse directly. In 11 the class zero says S²=2, while the two equations −PS−P⁻¹z⁻¹=0, −S/P−Pz=0 force S²=1, impossible. In 21 let h=xz/y and K=x²y⁴. Class 0 gives h+h⁻¹=0; classes 1 and 4, after multiplication by nonzero monomials, give K=1+h⁻¹ and 1=(1+h)K. Thus 1=(1+h)(1+h⁻¹)=2, contradiction. Panel 22 reduces to 21 by exchanging the two selfs (rescale e by 2⁻¹ mod 5), then invert the new second self and compensate the sign of the auxiliary cross.

In 20 put T=z+z⁻¹. The four nonconstant coefficient groups give exactly
```
T = x y⁻³ − x³y = x⁻¹ y³ − x³y
  = x y⁻³ − x⁻³ y⁻¹ = x⁻¹ y³ − x⁻³ y⁻¹ .
```
Comparing gives x²=y⁶ and x⁶y²=1, hence x=s y³, y=t x⁻³ with s,t∈{±1}. Then x¹⁰=st, T=s−t. Both selfs have order dividing 20 and divisible by 5. An unlike cross has order dividing four since T is 0, 2 or −2; sign and inversion preserve this. Any unequal edge propagates self order dividing 20 along Γ (for equal classes y=±x^±1); all equal edges have actual cross order dividing 20 as well. Hence N|20. Project onto the order-five group, killing all the unlike crosses but preserving a nonzero self step on every ring since e is nonzero there. Equal edges have the same nonzero self and actual cross displacement up to inverse. This gives an actual colorable path by the prime-cycle list argument below.

**Seven.** Panel 12 forces the exact product. Panel 11 gives R²+R⁻²=0 and x²+y²=0; these force R⁴=−1 and R²=−1, incompatible in odd characteristic. In each of the following panels one two-term coefficient group determines z to its first power. Substituting that expression in the next group leaves exactly the listed nonzero term:
```
n,j   determining class  z               test class  remainder
2,2          3           x y⁻³                2       −x²
3,1          2           −x⁻³ y⁻¹             1       −y⁻²
2,3          1           x y                  0       −2
3,2          2           −y/x                 0       −2
```
For 20 class 2 gives y²=x⁴ so y=σx², σ=±1. With T=z+z⁻¹ the classes 3 and 4 say −y⁻²−xyT=0 and −y²−x⁻¹y⁻¹T=0, respectively. Hence σT=−x⁻⁷=−x⁷, x¹⁴=1. Since e(x)≠0, its order is 7 or 14, both full selves have order 7, and T=±1. Then z has order dividing 6 (also in characteristic 3), unchanged by sign/inversion. Panel 30 reduces to 20 by swapping selfs, rescaling, reversing the second self, then compensating the auxiliary sign. By connectedness an unequal edge forces all full selves to order 7, and all halves to order dividing 14; all crosses have order dividing 14 or 6. Thus N|42. Project onto the order-seven subgroup, killing the unlike crosses and preserving every self step. Use the prime-cycle selector.

**Eleven.** Panel 12 gives the exact product. In panel 23, class 5 yields z=xy, and class zero becomes −2. In 54, class 2 gives z=−y/x, and class zero again becomes −2. Therefore the asserted equal-class selector always suffices.

**Why the projected paths work.** For q=5,7, the graph of any one actual path on the projected cyclic group of order q has all selfs nonzero generators, and every edge is either zero-cross or has the same self on both endpoints and that self as its cross (up to inverses). Do not demand that the two projected classes remain different on a formerly unequal edge. Properly three-color the middle cycle. On an equal matching edge use the same coloring on the leaf. A zero-cross leaf sees only the middle color at the same site; its two-element allowed lists are not constant along its self cycle, since its shift generates the whole group and the middle coloring is not constant. Cut at an edge with unequal lists; start at the first endpoint with a color not in the final neighbor's list, then extend greedily. The two leaves extend independently. This is proper at every required projected edge, so the coloring pulls back and the original six-color selector applies.

**Symbolic checker.** [Exact signed identities](verify-square-relative-degree-small-odd.js): 5, 8 and 3 nonconstant panel types, respectively, and 30 Laurent identities and substitutions checked over the integers.
