# Neither-passage five-sites: the primary lists

Working mathematical manuscript. Hand proof; not peer reviewed.

## 1. Scope and tools

Use the [terminal preparation, §§2–4](nonfull-edge-preparation.md) of six disjoint open sets in the plane, dense in union and each avoiding unit distance. All arguments below take place in one fixed sample. We may require nontrivial components in both labels at every exact two-site, by the [joint preparation](binary-component-preparation.md); this extra requirement is used only when citing the [repeated-row theorem](unequal-five-repeated-row.md). Nothing prescribes an initial edge to retain through a change of sample.

Use Fᵢ for closed supports, S(p) for the support list, Γ_p for the unit circle. A high site has order (list size) at least four, a full one order six, a low one order at most three. Work in one component of the unit graph on high sites and suppose that it contains **no edge of orders four and five**. We study a unit edge YX of this component with
                   
                   S(Y)=C+h,    S(X)=C+k,    |C|=4,

where juxtaposition and + mean union of letters. A private passage at Y is a whole open arc through Y on Γ_X supported in h; similarly at X use k on Γ_Y. Assume for now that neither passage occurs. Existence in the relevant alternative is given by [the passage-free edge theorem](unequal-five-passage-free.md). There is no restriction on passages at other edges.

Recall [the contact tools, §§1–2](equal-four-1-contacts.md). An i point cannot have distances strictly straddling one on a connected set in i; in particular a through-arc bars a transverse unit witness of its hue. At B a pair is active if both labels belong to S(B) and the exact pair occurs on an open arc of Γ_B. Its robust edge (nondegenerate compact common continua arbitrarily near B) is absent. At order five every label has a unit witness and active degree is at most two. By [the prepared triple rule and corollary](prepared-triple-rule.md), an exact triple with even one label having two nonparallel witnesses is robust in all three pairs; no nearby low list retains both labels of an active pair. A robust triple's circle is covered by the three complementary supports.

For simultaneous rim traces use generic offsets with locally constant lists, avoiding finitely many specified parallelisms, as in [the axial comparison, §1](unequal-five-1-axial.md). They are dense open and the lists are low by [total disconnection of the high locus](high-link-cuts.md). Adjacent slots 60° apart on one rim have disjoint lists by transverse chords, as do corresponding translates of adjacent centers. Compulsory memberships on a generic interval extend by closure. A cofinal pattern is one occurring at generic samples arbitrarily close to the limit. At a five-site a sender carries its missing hue, a nonsender does not, and a switch is a common limit of both statuses. A nonsender needs at least two labels by the singleton obstruction against the center.

## 2. Classification at a low primary

Call either common unit neighbor of X,Y a primary. Every high primary has order five or six. A low primary D has precisely one of the following lists, with the activations indicated (only compulsory edges listed):
                   
| D | at Y | at X |
|---|---|---|
| k+a+b, ab⊂C | ab | ka, kb |
| h+a+b, ab⊂C | ha, hb | ab |
| h+k+a, a∈C | ha | ka |

Each triple is robust. At every center where D carries the missing label it is a low switch, and the displayed pair at that center occurs cofinally there.

Indeed suppose first S(D)⊆C. Every hue there is witnessed transversely to Γ_Y by X and to Γ_X by Y; none passes through D on either rim. As no singleton is possible on either, there must be three labels T, all three pairs cofinally active at both centers. But nonsenders on Γ_Y occur arbitrarily close to X by nonpassage. They use only C locally, and at most one of T by the active-pair corollary at X. Thus they are exact pairs from C using one of T, impossible by saturation of that letter's active degree at Y.

If k occurs at D it cannot pass through D on Γ_Y against X. Hence nearby nonsenders there force exactly two other labels. Conversely these two cannot occupy every near generic sample since at least one of them is in C and has the transverse witness X. This gives the indicated switch and activation. Apply the same argument for h. When h is absent but k present, Γ_X near D needs at least two labels; omitting either of a,b cofinally against Y forces the other with k. This proves the table by symmetry, and a letter of C has the two witnesses needed for robustness.

These arguments also apply to any different five–five edge in this component: for the first contradiction we only need a nonsending sequence at one of the ends; both passages are impossible by [the axial comparison, §3](unequal-five-1-axial.md).

## 3. Compatibility

Two low primaries carrying only k among the two private labels must have identical lists by the active degree at X. In the case of one k+a+b and one h+k+i we must have i∈{a,b} for the same reason. Both conclusions hold also on exchanging X and Y.

If a primary has both private labels, neither endpoint can have a private passage even on another edge to a different five-list. For instance if Y passes toward another such site W then the passing hue at Y cannot be h by its activation. It is therefore in C, with witness X. Hence W=−X after taking Y=0; the possibility W=X was excluded. But the [repeated row](unequal-five-repeated-row.md) for this passage requires that the two positions 120° from W on Γ_Y both lack k. These are exactly the old primaries. The argument at X is the same.

The table does not eliminate any of the single or double private-label types, or assert that a primary must be low.