# 9. The low opposite primary: degree and deletion

Working mathematical manuscript. Hand proof; not peer reviewed.

Use the exact [fixed-sample setup of Part 4 §1](four-six-single-4-shoulder.md) and the [conventions of Part 1 §1](four-six-single-1-pole.md). We have the edge YX, Y four of list PQ with P its sole active pair, X and V full, U low of list K=kP with k passing through U on Γ_X and L=mQ the complementary triple. The six slots x₀ through x₅ tend to C,A,U,Y,V,B, respectively. Both A and C are low by [Parts 7–8](four-six-single-7-low-shoulders.md). The site B is not full by Part 7 §1.

**Claim of Parts 9–10.** The site B has order four.

Suppose B low. Write T=S(B), a robust triple with all three pairs cofinal in each of x₅ and v₀, hence active at X,V, since these full neighbors are transverse. No complementary robust triple at distance strictly between zero and two from B is possible by [the no-partner argument, §5](full-six-edges-1-rules.md): this just uses the two full incidences at B, here X,V.

As in Part 7 §1, at the cofinal choices y₁=P we have x₁=R for one fixed pair R⊂L. Write r=L−R, so v₁=kr at these samples. In particular kr is robust at X, so T cannot contain kr. If x₁ varies at all cofinally from R then A has robust list iR for some i∈P. Indeed k is absent by passage, and variation within L alone would give a robust L partner of U, impossible by [AA1 §2 for U alone](one-active-aa-1-partners.md).

In the active graph at X, k links to both P letters by x₂ and each Q letter has a partner in P by x₃. For the latter omit the other Q letter against the transverse full V; P is locally nonrobust at Y. In particular k with two L letters cannot be a clique.

## 1. No P in place of an outsider

First T≠L. Otherwise take v₀=mq cofinally, for q∈Q. Then y₀ either uses k or is P, since v₀ bars m. If P, then x₀ must be kg (Q=qg), impossible since g has active partners m,q and some P member. Thus y₀ uses k, forcing y₁=P and v₁=kr. But the two q choices exhaust L in v₀, contradicting avoidance of r.

Suppose now y₀=P cofinally. Then v₀ and x₀ are complementary pairs of kmQ. The slot x₁ cannot contain R, since x₀=kr would result, against robustness of kr at X. Thus A varies and has robust list iR as above, and x₁=iλ where R=λμ. Hence x₂=kj with P=ij. Then for some d,e with de=kr,

                 x₀=dμ,    v₀=eλ.

Take any cofinal y₁=P sample instead. Then x₀ avoids R. The site C already contains μ and shares at most one label with the adjacent A=iR if it has a triple list, so cannot contain i. Thus x₀ uses two of j,k,r. It cannot be kr, and therefore is jd by |S(C)|≤3 and its earlier dμ pair. So S(C)=jdμ and C is robust by variation.

The triple T containing eλ cannot contain d by kr robustness at X, nor μ since T cannot be L or kR. It cannot contain i, since then C and B would be complementary robust triples at distance one. Thus T=jeλ.

At any cofinal v₀=je the slot x₀ avoids j, so is dμ. The neighboring x₁ is then iλ so y₁ carries k. Now v₁ avoids k,i,λ,j and must be rμ. If r=e this meets v₀, while if r=d this conflicts with x₀=dμ active at X. Contradiction.

Thus y₀ carries k or m generically, each cofinally against transverse V. Whenever it carries k we have y₁=P, x₁=R, v₁=kr.

## 2. The possibilities for T

The pair Q is nonrobust at X: the P activation at Y produces two opposite punctured tangent sectors covered by Q. Thus [binary projection, §4](full-six-edges-1-rules.md) would force common Q arcs on Γ_Y near X from robustness. Every generic y slot has size at most two since the disjoint columns x,v each use at least two. This would activate Q at Y, impossible. Consequently either letter of Q has at most two active neighbors besides its mate at X, by the required two robust neighbors.

The triple T cannot be kQ by degree, or mP or Pλ with λ∈Q since both P letters would be saturated without a partner for some Q letter. If T includes m then each v₀ containing m forces y₀ to carry k, and v₁=kr. Thus T avoids k,r. It follows that T=imλ with P=ij,Q=λν,R=mλ in this case, since T≠L. If T lacks m, the remaining forms are K, kiλ and iQ.

* **T=K.** At X the P-to-Q links must be a matching, and both P letters are saturated. At cofinal v₀=ki we have m in y₀ and x₀⊂jQ. At least one Q must occur in x₁, since any possible pair of a P letter with m is inactive by saturation. Thus x₀ joins j to its Q partner. Both choices of i now give at least four letters at the low C, impossible.
* **T=kiλ.** Here λ∈R since kr is robust at X. If R=mλ the active neighbors i,k,m of λ already contradict the Q nonrobust restriction. Thus R=Q and λ is saturated with k,i,ν at X. At cofinal v₀=ki we have m in y₀ and x₀⊂jQ. Since x₁ uses at least one Q, and jλ is inactive, this gives x₀=jν. At y₀ with k we have x₁=Q, v₁=km, v₀=iλ and x₀=jm. This gives a robust triple jmν at C complementary to B, impossible.
* **T=imλ.** Recall R=mλ. At cofinal v₀=im we have k in y₀ and x₁=mλ, so x₀=jν. Thus jν is active at X. Since i is saturated with k,m,λ its two robust neighbors are j,ν. [Deleting jν](active-pair-deletion.md) isolates i and gives true i rays from the cofinal activations toward C. All k directions have one common strict projection sign σ toward U by the ki activations there, the [strict sign rule, §3](full-six-edges-1-rules.md) and k passage, as in [Part 4 §3](four-six-single-4-shoulder.md). Here σ=±1 multiplies unit vectors. Hence y₀ can have k only at offsets of sign σ; the other side gives m throughout and thus a true m ray σe₂₇₀. At the cofinal jν activations near C the i true sectors must give the limiting ray σe₂₇₀, not its opposite since the latter has the same sign as k toward U. Yet im activates cofinally toward B, bearing 300°, so these strict like projections to B are impossible.

Thus only T=iQ remains. Continue with [Part 10](four-six-single-10-complementary.md).