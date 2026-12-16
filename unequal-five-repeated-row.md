# Differing five-lists: a private passage forces a repeated row

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent; independently checked in a separate review. Hand proof; not peer reviewed.

## Statement

Use six disjoint open sets of dense union in the plane, each avoiding unit distance. Write Fᵢ for the closed supports, S(x) for the list at x, and Γₓ for the unit circle centered at x. The order is the size of the list. A label passes through a site on a circle if its support contains a whole open arc about the site on that circle.

Work throughout in **one sample**, terminal for [the ordinary moves, §§2–4](nonfull-edge-preparation.md) and with both closed components nontrivial at each exact two-site. The [binary-component preparation](binary-component-preparation.md) supplies these conditions jointly in a new sample. It is used here only to dispose of order two at Z below. There is no claim that preparation retains a specified edge or passage.

Take two unit neighbors Y,X of order five with different lists. Write

                 S(Y)=C+h,       S(X)=C+k,       |C|=4.

Use juxtaposition or + for union of letters. Place Y=0, X=e₀ with e indexed by bearing in degrees, and put

            (X,U,L,Z,M,V)=(e₀,e₆₀,e₁₂₀,e₁₈₀,e₂₄₀,e₃₀₀).

Suppose **h passes through Y on Γ_X**. Assume there is no order-four point on Γ_Y. In the branch where U,L,M,V are all high (order at least four), assume in addition that there is no order-four point on Γ_L or Γ_M. These no-four conditions follow, for example, if the component of XY in the unit graph on high sites has no four–five edge: L and M in that branch have order five.

**Theorem.** After naming C={a,d,r,g}, the only remaining list patterns are

| Positions | Lists |
|---|---|
| U and V | adk at both |
| L and M | arg at both |
| Z | ahk or adghk |

In particular k does not pass through X on Γ_Y. The four repeated triples are robust, meaning each pair of their labels has nondegenerate common compact continua arbitrarily near the site. The label r passes through both L and M on Γ_Y. The exact pairs occurring on open arcs of Γ_Y among its center labels are precisely ad, ar, rg. At Y the robust pair dg has common continua approaching along both 150° and 210°, in the sense of [Part 5 §2](unequal-five-5-cusp.md). The only h witness on Γ_Y is Z, and the component of Fₕ through Z is a singleton. This does not say that Z is isolated in Fₕ.

## Proof map

The common inputs besides preparation are [contact and projection comparisons, §§1–2](equal-four-1-contacts.md), [closed patch cuts](high-link-cuts.md), the [prepared triple rule and corollary](prepared-triple-rule.md), and [partial poles, §§1–3](partner-partial-poles.md) in the low-Z branch. The local [adjacent switch](equal-five-triangle-1-fan.md) and [low shift](equal-five-edges-1-rules.md) comparisons are also given in the parts where used; no equal-list component hypothesis is imported.

1. [Axial matching and low primaries](unequal-five-1-axial.md) and [the detached witness](unequal-five-2-detached.md) apply before any order split. The latter's singleton conclusion at Z rules out order two with the binary preparation. A singleton list h is impossible against Y.
2. For low Z, [the central-witness exclusion](unequal-five-3-central-witness.md) leaves h,k and one common label. [Repetition](unequal-five-4-repetition.md) and [the tangent cusp](unequal-five-5-cusp.md) give the stated row with Z=ahk.
3. For high Z, [synchronization](unequal-five-6-synchronization.md) gives the row with Z=adghk when U,V are low. Otherwise U,V are both high.
4. [Four returns](unequal-five-7-four-returns.md) gives the all-high restrictions. Its two-family comparison is also used in [the mixed row](unequal-five-8-mixed-row.md). In that mixed branch [the phase-side argument](unequal-five-9-phase-side.md) and [the returns to X](unequal-five-10-mixed-close.md) exclude all remaining families.
5. With all four ordinary positions high, [switch propagation](unequal-five-11-all-high-switches.md) and [the one-sided interval](unequal-five-12-all-high-close.md) give a contradiction. This is the only use of the extra no-four conditions.

The reversed private passage is treated by interchanging the endpoints and imposing the corresponding hypotheses. The argument does not decide whether the repeated row occurs, nor does it exclude edges with neither passage or address four–four and four–five edges.
