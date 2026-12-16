# Terminal samples of order at most three: the triple trace

Working mathematical manuscript. Hand proof; not peer reviewed. We use a direct trace version of the chamber and displacement methods, without a choice of switches in a thickened annulus.

## 1. Hypotheses and the no-swap test

Work in a sample of six disjoint open sets with dense union in the plane, each avoiding unit distance. Let Fᵢ be their closures, S(x) the list of closed labels at x, Γₓ the unit circle about x, and eₜ the positive unit direction at angle t, in degrees. We suppose throughout that all lists have size at most three. Use [the elementary contact tools, §§1–2](equal-four-1-contacts.md): open-to-closed exclusion at unit distance; no strict distance bracket across one between a point and a connected set of a common closed hue; closed edge loci and connectedness for the robust graph on S(x), whose edges are the pairs with nondegenerate common compact continua arbitrarily near x; and the fact that an edge ij rules out a ball using only i,j and meeting Γₓ.

Write Z for the robust triples: lists of three with all three robust edges. The type is the unordered list. We use just this further rule:

* An order-three point at which one listed label has witnesses (points of that closed label at distance one) in two nonparallel directions is in Z.

In particular this holds in a terminal sample by [the prepared triple rule](prepared-triple-rule.md). All subsequent arguments here are internal to a single sample. Z and each type locus are closed since all sites have order at most three.

At p∈Z of type A, put B equal to the complementary triple. Γₚ is covered by B by the contact tools. No Z sites of complementary types can have distance in (0,2): either common circle intersection would carry two labels of each type, by excluding a sole covering label with a through-arc against a transverse witness. Equal types cannot be at distance one by the cover.

On Γₚ no point x can carry all of B. Otherwise its two neighbors on the circle at angular offsets ±60 each carry at least two of B, since a sole B label there would have a through-arc transverse to the unit chord to x. A common label of the two neighbors has two nonparallel witnesses at x. This makes x a complementary robust triple, impossible.

Here is a useful direct test. Suppose r,s are unit apart, both carry i,j, and any third label at either endpoint has a unit witness in a direction not parallel to rs. This is impossible. Indeed on Γₛ near r a singleton i or j is impossible. If ij is robust at s, even a list of just i,j would violate the ball test. If ij is not robust at r, such a list is again impossible by robust connectedness and local absence of that edge. In either situation Γₛ near r must carry the third label throughout, contrary to its transverse witness. Thus ij is robust at r and not s, impossible by reversal. In particular this applies to a repeated pair of B labels on unit contacts between two A-centered rims (including one rim with itself) when the chord is transverse to both rims, i.e. parallel to neither radius: a third label must be in A and has the corresponding center as witness.

## 2. One rim and its winding

Index B cyclically by residues modulo three. On the real angular line lift the B lists on Γₚ to sets H(t) of integers, singletons or two consecutive integers, respecting residues and satisfying H(t′)⊆H(t) for t′ near t. Indeed, near each angle at most two fixed labels are in play; use consecutive representatives. On any connected overlap translations by multiples of three making two lifts agree are unique and locally constant, hence constant. Successive intervals therefore give a lift, unique up to one such translation. Write H(t+360)=H(t)+3d, where d is an integer.

Generic angles will have locally constant traces at the finitely many positions being compared. They form a dense open set for shifts and, more generally, along a continuous branch where the angle maps are local homeomorphisms: remove the inverse images of the relative boundaries of the finitely many closed memberships. At generic positions 60 apart B lists are disjoint by transversality against a through-arc.

All differences H(t+60)−H(t) at generic t belong to **one chamber**

                          {3L+1, 3L+2}.

Indeed, no difference is divisible by three. Locally the two lifted lists are contained in two fixed fibers of lengths at most one. Two different chambers approaching a common point would require two differences at least two apart, hence exactly two apart with an intervening multiple of three. Both fixed fibers would then be double, identical in residues. That is the forbidden repeated pair of §1. This gives a locally unique chamber, hence one on the connected line. The same argument works for the cross differences of lifts on any continuous transverse unit-contact branch between rims of the same type, with both angle maps local homeomorphisms.

Summing six steps around a generic hexagon gives

                         d∈{6L+2, 6L+3, 6L+4}.

We show that only the middle value is possible. At an extreme, every step on every such hexagon must equal the same integer. This holds for arbitrary choices, so all generic B positions are single and shifting by 60 acts by a fixed three-cycle. There is a meeting of the closures of two distinct generic choices on the circle by connectedness. Rotate about p, now the origin, so it is at r₀=e₀, and write rᵢ=e_(60i), i modulo six. Naming the two choices in cyclic order under that three-cycle, we have

                  S(rᵢ)={bᵢ,bᵢ₊₁} with an optional cᵢ∈A,

where bᵢ has period three and takes the three values of B. Adjacent c's, if present, differ: otherwise the adjacent lists share c and bᵢ₊₁ and their remaining bᵢ,bᵢ₊₂ have transverse witnesses at rᵢ₋₁,rᵢ₊₂ respectively, contradicting §1.

For all sufficiently short simultaneous generic offsets, either bᵢ occurs everywhere at its respective spoke (phase 0), or bᵢ₊₁ does (phase 1). Both open phases occur arbitrarily near zero by the meeting. Some order of the two phases occurs arbitrarily near zero; no interval ending at zero is presumed.

## 3. The displacement at a meeting

Suppose first the order 0 then 1 occurs arbitrarily near zero. We show cᵢ is present at every spoke and **all** its limiting directions v at p (limits of normalized closed-hue secants) obey v·rᵢ≤0. Otherwise take displacements y→0 with y·rᵢ≥γ|y| for fixed γ>0: if cᵢ is present and violates that bound on directions, take y in the corresponding open hue by approximation; if absent, use arbitrary such displacements.

In this computation use radians and put κ=π/3. For short offsets t put

                    x=y+e_(iκ+t),  ρ=|x|,  ψ=arg(x)−iκ

with the local lift of the argument. Only bᵢ,bᵢ₊₁ are possible at x, since in the case of a third hue its genuine point y excludes it. On a fixed sufficiently short offset interval ρ−1 is bounded above and below by positive multiples of |y|. The original rim points at unit distance from x lie on the next and preceding spokes with offsets

              t₊=ψ+arccos(ρ/2)−κ,      t₋=ψ−arccos(ρ/2)+κ.

Both functions of t converge with their first derivatives to the identity and are strictly increasing. The difference t₋−t₊ is positive and bounded above and below by positive multiples of |y|.

For y small there exists a t with t₊ in phase 0 and t₋ in phase 1. Choose fixed short intervals of the two phases in that order well inside the offset interval. The increasing map taking t₊ to t₋ has positive minimum step and maximum step shorter than the second phase interval. Iterating from the first reaches the second in finitely many steps. Preserve this entrance on a small open interval of starts, then intersect the finitely many inverse images of the dense open generic set under these iterates so all steps are at generic positions. Take the first step changing phase. The next spoke now excludes bᵢ₊₁ at x and the preceding spoke excludes bᵢ by transverse incidence, impossible.

For the order 1 then 0 instead exclude negative projections and a missing cᵢ with ρ<1 and the increasing step from t₋ to t₊. Thus one common weak sign holds at all spokes. Each A label has a limiting ray at p by its support. Three occurrences of one c would be alternating and leave no unit vector satisfying the three signs at positions spaced 120 apart. Each c must therefore occur twice. Each pair is separated by 120 or 180, confining the directions of that hue to a closed arc of length 60 or to two antipodal points. The three sets cannot cover the direction circle, but every direction at p belongs to some A label by closedness and the finite cover. This proves

                              d≡3 (mod 6).

## 4. Comparing the same type

Choose the same residue order on B for all centers of type A. Changing an angular origin by rotation does not affect d. We claim that for distinct p,q of that type at distance D≤2,

          dₚ=d_q if D<1,            dₚ=−d_q if 1<D≤2.

In coordinates p=0, q=(D,0) parametrize the rims by Pₜ=eₜ and Qₛ=q−eₛ; both parameters increase positively. Let F(t),G(s) be the lower limits of the least lifted values along locally constant trace positions tending to the respective arguments. These are finite, and have period increments 3dₚ,3d_q. The chamber inequalities hold for these scalars at **every** argument, including nongeneric ones. Indeed near any branch point the common generic subset pulls back to a dense open subset of both parameter intervals. Restricting to it does not change either lower limit, since values at locally constant positions persist on intervals. Taking lower limits preserves both bounds for the difference. Thus

                     |F(t+60)−F(t)−dₚ/2|≤1/2

and similarly for G. On any connected transverse unit-contact branch as in §2, G(s)−F(t) varies by at most one.

For D<1 take the continuous branch

                s(t)=arg(q−eₜ)+arccos(|q−eₜ|/2).

It has s(t+360)=s(t)+360, and is everywhere transverse on both sides: a parallel unit chord to either radius forces D≥1. Thus the two angle projections are locally homeomorphic by the implicit function theorem. Bounded cross difference gives dₚ=d_q.

For 1<D≤2 take −30≤v≤30,

       ℓ=2cos v,   m=arccos((D²+ℓ²−1)/(2Dℓ)),   t=m−v,   s=m+v.

The defining triangle is nondegenerate; |q−eₜ−eₛ|=1. We have m≥|v| because D+1≤ℓ². Both eₜ,eₛ have nonnegative vertical component, at least one positive. The vector q−eₜ−eₛ has negative vertical component, so if parallel to either radius it would have to be its negative, forcing D=1. Both angle projections are therefore local homeomorphisms, also in neighborhoods of the endpoints. The two endpoint pairs have the form (a,a+60) and (a+60,a). Thus

                   |G(a+60)−G(a)+F(a+60)−F(a)|≤1,

giving |dₚ+d_q|/2≤2. Their sum is a multiple of six, hence zero. This includes D=2.

It follows that within each type the relation of distance strictly below one is an equivalence relation: two short steps preserve d and span distance less than two; distance one is impossible and the larger range would reverse a nonzero d. Each class is compact of diameter below one (limits cannot be at distance one). Different classes of a type have all cross distances greater than one. A closed unit disk meets at most two such classes of any one type, since three representatives from different classes would have pairwise opposite nonzero windings. The number of classes meeting a disk of radius R is O((1+R)²) by ordinary packing over finitely many types.
