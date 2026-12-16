# 4. A high shoulder would repeat the four-site list

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement and frame

Use the exact fixed-sample hypotheses of [A four–six edge must have a full common neighbor](four-six-full-primary.md), including the [AA order clarification](one-active-aa-17a-orders.md), the [double-outsider marker correction](one-active-bb-6-markers.md) and the [two-sector rule for deletion of an active pair](active-pair-deletion.md) at full vertices. Use the frame and local conventions of [Part 1 §1](four-six-single-1-pole.md), **before** its contradiction assumption. Thus in a proper dense-open six-hue sample, with lists of closed supports and the chosen high component, let

       Y=0,    X=e₀,    U=e₆₀,    V=e₃₀₀,
       A=X+U,    B=X+V,    C=2X,
       S(Y)=P∪Q,    S(U)=K=kP,    L=mQ,

where e_s is the unit vector at s degrees, P,Q are disjoint pairs, and k,m the two remaining labels. Here YX is a four–full edge with the low single primary U, and V is full. Write Γ_Z for the unit circle of Z and H_Z for its active graph, whose edges are pairs of labels at Z appearing as exact lists on open arcs of Γ_Z. In particular P is the sole active pair at Y. As in Part 1 use xⱼ=X+e_{60j+t}, analogously yⱼ,vⱼ,aⱼ,bⱼ,cⱼ, also for the lists, at sufficiently small generic offsets t. Opposite slots on a full center's rim have union of size at most four, and their letters are absent in small opposite punctured tangent sectors at the center. Neighboring slots and corresponding slots in rows with unit-separated centers have disjoint lists. Cofinal means at generic offsets arbitrarily close to zero unless stated otherwise.

**Claim of Parts 4–6.** Assume k passes through U on Γ_X. Then **A is low**, i.e. has fewer than four labels.

The [passage theorem](four-six-single-passage.md) supplies this through-arc, but the proof below only needs the explicit passage hypothesis. It does not exclude the case of a low A.

Passage bars k at A by a transverse chord. Suppose for contradiction A is high. Then it has order four, and C is full by the full common neighbor theorem at AX (U is low).

## 2. U is also single for AX

Otherwise by the [primary tests, §2](dual-four-six-1-rules.md), U is a double for AX and S(A)=iL with i∈P. Use the first two paragraphs of [AA17 §4](one-active-aa-17-high-antipode.md), as follows. Write D=2U and let R be the sole active pair at A, cofinal on Γ_A near D by the double test.

If i∉R, write L=Rℓ. When x₂ contains i, the slot c₂ near A uses only L and must include ℓ since R is locally nonrobust at A. When x₂ lacks i it uses both outsiders to A; thus a₂=R by the column x₂,a₂, so c₂=iℓ. This would give passage of ℓ through A on Γ_C against X.

So i∈R. The pair R cannot pass through D on Γ_A against U. A four-site D would have A's list and force this passage. A low D would need an outsider to A besides R, else again R passes; it would then have just one L letter. But Γ_U is covered by L since U is a robust triple. The one L letter would pass through D on Γ_U against A. Thus D must be full, forbidden against k passing through U on Γ_X. This use of AA17 does not require the second low primary or its later all-pairs consequence.

Therefore U is single at AX. Since A lacks k, the pair P is present and is the sole active pair there; the other two A labels form a pair from L.

## 3. The other two labels

Suppose A differs from Y, say Q=qg and S(A)=Pmq. At every cofinal sample y₁=P near U, x₁ avoids P, lies near A and needs at least two labels. Hence x₁=mq. The X,V,Y column gives v₁=kg near X. Likewise, a₃=P cofinally yields x₃=qg and c₃=km near X by X,C,A. The two P-occurrences use the primary tests at Y and A.

Thus H_X contains both mq,qg, besides the two links from k to P cofinal in x₂. It contains a link from P to each of q,g at x₃: omitting the other against transverse full V leaves only a mixed pair by P locally nonrobust at Y. Likewise x₁ gives links to q,m using C. By degree three q has a unique P partner p. Write P=ph and choose partners α,β in P for g,m respectively.

At X the only possible robust neighbors of q are k,h, an active pair. Hence deleting that pair isolates q; by active-pair deletion the isolated component occupies one full tangent sector at every interior activation radius of kh. In particular q has a true ray of bearing 30 or 210 at X from cofinal kh toward U (angle 120); use the union of the attached rays if taking limits.

For ray 30, at the qg activations toward Y (180) and qm activations toward A (60), respectively, all g directions at X have weakly positive projection toward Y and all m directions have weakly negative projection toward A, by the [sign rule, §3](full-six-edges-1-rules.md) with q true. Thus v₁=kg near X can occur cofinally only for positive offsets: its g direction would otherwise be 330, of strictly negative projection toward Y. Likewise c₃=km is cofinal only for positive offsets: a negative one gives m direction 90 with strictly positive projection toward A. This gives k directions 150 and 270 at X. For q ray 210 both signs reverse, giving k directions 330 and 90. In either case k has directions of both strict signs toward U. Therefore **no member of P has any true ray at X**, by the strict activation sign rule at both cofinal links to k toward U. Indeed a true ray would at any sufficiently close activation force a common projection sign on all those k directions, impossible.

But α=β=p would oversaturate p. For α=β=h the only robust neighbors of h are p,q, an active pair. For α=p, β=h the only robust neighbors of p are h,m, again active, and symmetrically for α=h, β=p. Thus deleting one active pair isolates a member of P, giving a true ray by the same two-sector rule. Contradiction.

Consequently high A always has **S(A)=S(Y)=PQ with sole active pair P**. Continue with [Part 5](four-six-single-5-low-pole.md).