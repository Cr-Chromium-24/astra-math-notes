# Three-way branching or four crossed sectors in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use the same hypotheses and active slots as in [branching within one step](81919-branching.md). Let $I=1j$ and let $t,u$ be the two endpoints of the node $(p,j,L)$.

**Theorem.** At least one of the following is necessary.

* One of $p,t,u$ has a chart with three active slots. They are $120^\circ$ apart and give three closed outgoing arcs and hence three possible successors, pairwise at distance at least one.
* Exactly four non-6 labels are supported at $p$, say $I\cup J$ with $J=ab$. Neither $I$ nor $J$ is a robust edge at $p$. Every six-slot chart at $p$ containing the exact list $I$ also contains $J$ in a slot on a **different unoriented axis**. Along the two opposite tangent rays to the $I$-slot at the center there are two small open punctured sectors genuine in $a,b$, one of each. The two opposite tangent rays to the slot containing $J$ similarly give two sectors genuine in $1,j$, one of each. In particular the center has a nontrivial component in **all four** non-6 labels. The four sector axes taken in cyclic order have successive gaps $60^\circ,120^\circ,60^\circ,120^\circ$ up to a shift.

Here and throughout, saying a slot contains $J$ allows the list $456$ when $J=45$. Support of 6 at the center is not excluded.

## Proof

If the first outcome occurs, adjacent active slots are impossible and the closed-arc separation argument of the branching theorem applies pairwise. Indefinite succession supplies a successor for each arc.

Otherwise repeat the [branching screen](81919-branching.md) with a cap of **two** active slots per word at all three sites. This uses the same preliminary states and local rules except for that cap, and the same paired-word pruning, signs, through-arcs and disjoint endpoint-mark test. The [standalone replay](verify-81919-three-way-or-cross.js) gives 159 merged states. The last column counts center states with a disjoint-mark choice of endpoint states for the indicated sign, not the number of such choices.

| $I$ | omitted $h$ | center states | candidate center–endpoint pairs | viable pairs | remaining center states |
|---|---:|---:|---:|---:|---:|
| 12 | 1 | 15 | 1,260 | 74 | 3 |
| 12 | 2 | 15 | 1,260 | 96 | 3 |
| 14 | 1 | 21 | 2,100 | 240 | 9 |
| 14 | 4 | 21 | 2,100 | 265 | 9 |

Every remaining center has four non-6 labels and both stated missing edges, even in the union graph. In every original candidate word at that state which contains $I$, the checker verifies a slot containing $J$. Moreover the bilateral tangent test set $C_m$ of [the branching proof, §1](81919-branching.md) is **exactly $J$** at each $I$-slot, and exactly $I$ at each slot containing $J$. These slots therefore cannot be on the same unoriented axis.

For either pair of tangent sectors, only its two allowed labels are supported by genuine density. Their pair edge is absent on a neighborhood by closedness. Connectedness of the local robust graph then makes each connected sector monochromatic in the closed supports, hence genuine. Opposite sectors cannot have the same label: a through-line between them would strictly straddle from a witness of that label in the other slot. Distinct unoriented tangent axes from a six-slot chart give the stated gaps. This proves the alternatives.
