# A matched five-endpoint is necessary

Working mathematical manuscript. Hand proof; not peer reviewed.

**Theorem.** In the [fixed prepared sample of Part 1](neither-five-1-primaries.md), suppose a component of the high unit graph contains a different five–five edge but no four–five edge. Then some endpoint of a different five–five edge in this component has two disjoint activated pairs.

## 1. The remaining ring

Assume not. Take the phase of a different five–five edge at Y=0. By [isolation](neither-five-10-isolation.md), [the mixed triangle exclusion](neither-five-11-mixed-triangle.md) and [the opposition count](neither-five-12-opposite.md), there are precisely two opposed five-sites, antipodal, and all four flanks are full. Rotate and choose the first of the two opposed sites so that in our coordinates

     Wⱼ=e_(60j),   X=W₀,   Z=W₃   opposed,
     Y sends on even slots for positive offsets.

Indeed interchanging X,Z turns the axes by 180° and exchanges even and odd. Write k,a,b for the omissions at Y,X,Z respectively, allowing initially a=b. For small generic nonzero offsets t write uⱼ=e_(60j+t), yⱼ=S(uⱼ).

In any column with yⱼ nonsending, the three lists

                    yⱼ,   S(W₁+uⱼ),   S(W₂+uⱼ)

partition the six letters into pairs, by transverse incidence and size at least two. The first omits a and b by opposition. The second omits a against the X column, and the third omits b against the Z column, since W₁ is adjacent to X and W₂ to Z. Thus a=b is impossible. Put T=S(Y)∖{a,b}; every yⱼ nonsender is a pair in these three letters.

## 2. The return and the vertical sign

All limiting directions of F_a and of F_b at Y lie in the closed arc [210°,330°]. Here are the true rays giving the two constraints on each hue:
                   
| supplying center | translated slot and side | hue | limiting site | ray | projection toward Y |
|---|---|---|---|---|---|
| X | u₂ negative | a | W₁ | 30° | negative |
| X | u₄ negative | a | W₅ | 150° | positive |
| Z | u₁ positive | b | W₂ | 150° | negative |
| Z | u₅ positive | b | W₄ | 30° | positive |

Indeed the X,Z rows send on even slots for negative offsets and odd slots for positive offsets. By nonstraddling, the two disk constraints on F_a near Y are exterior for W₁, interior for W₅ (boundaries allowed); for F_b they are exterior for W₂, interior for W₄. Each pair of constraints gives the stated arc.

On negative offsets X+u₃ is a nonsending return to Y with tangent bearing 90°. It uses only T sufficiently close to Y by the direction constraints and the local absence of k. As in [Part 12 §2](neither-five-12-opposite.md), this gives a fixed pair Q on a short whole generic side. Explicitly the punctured return contains no high site sufficiently close to Y by isolation of the X switch: any such site has exactly Y's list. Every nearby low list avoids simultaneous occurrence of the two letters of any one activated pair P⊂T at Y. The generic returns thus use one of the other two pairs in T, which cannot change across the interval since their union would contain P. This uses [the prepared triple rule](prepared-triple-rule.md).

Therefore both members of Q have true rays of bearing 90° at Y, and Q is robust at Y. Every yⱼ nonsending pair contains p=T∖Q and a member of Q. By [the active-arc sign rule, §1](five-six-edges-1-rules.md), each limiting unit direction v of F_p at Y projects strictly positively on e_t for generic small t<0 and on e_(180+t) for generic small t>0: y₀ in the first case and y₃ in the second are nonsenders, and the relevant Q ray projects negatively. The limiting inequalities give vₓ=0, and then either strict inequality gives v of bearing 270°.

## 3. The full flanks

Consider the arc of Γ_(W₁) near Y in direction 150°, and that of Γ_(W₂) near Y in direction 30°. Each of these directions excludes a,b,p by §2 and k is locally absent. Both letters of Q must occur throughout each sufficiently short arc, since their centers are full and no singleton can face its own label. Hence each member of Q has true rays at Y in directions 30° and 150°. They strictly straddle a unit witness of that member on Γ_Y at any radius close to 0°. But y₀ on small generic negative offsets contains a member of Q. This proves the theorem.

The conclusion is existential in the specified component, not an assertion that every differing edge is matched, that the matched edge itself has neither private passage, or that a matched configuration has been eliminated.