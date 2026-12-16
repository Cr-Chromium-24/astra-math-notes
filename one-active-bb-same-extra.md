# Two low double primaries must have the same third letter

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof, not peer reviewed.

## Statement and assumptions

Use exactly the fixed proper dense-open six-hue sample, component and hypotheses 1–4 of [Two through double-outsider primaries](one-active-through-doubles.md). The through theorem is used **with** its [required marker correction](one-active-bb-6-markers.md). In summary:

* The six disjoint open subsets of the plane have dense union and each avoids unit distance. Use closed supports, write S for the list at a point and Γ for a unit circle. In the graph on points of order at least four joined at unit distance fix one component. There all nonfull edges between nonfull vertices have equal lists. Assume no five-sites, no unit triangle with one full and two four-sites, and no dual four-site adjacent to a full vertex.
* A robust pair means nondegenerate compact connected sets in its two supports in every neighborhood. An active pair at a site consists of two of its labels occurring as the exact list on an open arc of its circle. A dual four-site has two active pairs. In the component activated labels have robust degree at least two and every label at a full vertex has a unit witness. No exact three-site has an active pair.
* Retain all the fixed no-move assumptions of the through theorem: the supported-interface prohibition at full vertices and at four-sites adjacent to full vertices for sources with two nonparallel unit witnesses, the two-sector rule at full vertices, and the indicated short-wedge and punctured-clearance prohibitions at full vertices with an active pair omitting the target. No changes of sample are made.

Normalize Y=0 with four central labels 1234 and only active pair P=12. Let X=e₀ be full, on this component, with the six labels 1234km; e_t is the unit vector of bearing t in degrees. Write F=km and Q=34. A letter passes through a site on a specified circle if it is present on an entire open arc containing the site.

**Claim.** Suppose the two common unit neighbors U=e₆₀ and V=e₃₀₀ are both low (order below four) and both contain k,m. Then there is a **single** h in Q such that

                    S(U)=S(V)=hkm.

At each primary, at least one of k,m fails to pass through on Γ_X. The missing letter need not be specified, nor need the failures coincide. In particular the conclusion still allows either or both of the two next sites on Γ_Y, W₂ and W₄ below, to be full.

This is a reduction within the given sample, not an exclusion of the equal-extra possibility or a claim about six-colorability.

## 1. Local conventions and preliminary reductions

Set Wᵢ=e_{60i}, yᵢ=Y+e_{60i+t} and xᵢ=X+e_{60i+t}; write uᵢ,vᵢ for the corresponding slots from U,V. Treat slots also as lists. Use the [primary and contact tests, §§1–2](dual-four-six-1-rules.md). Generic parameters mean the dense open set with locally constant lists on the indicated finite sets of slots, omitting any specified finite exceptional set. Cofinal means occurring at generic samples arbitrarily close to the phase. Adjacent slots and corresponding slots for unit-separated centers have disjoint generic lists. A generic slot of Y without outsiders is P. A generic slot of a full center needs at least two labels and its union with the opposite slot has size at most four. No finiteness of all state changes is required. A low central P switch with an outsider gives a robust triple; the cited §2 includes the low switch rule. Distinguish full limiting support directions from true directions given by connected arms through a site.

By the through theorem there is a primary with a missing outsider passage; reflect if necessary to use U. Then U has exactly hkm for some central h. Indeed F occurs cofinally in x₂ by the low double test, and the missing passage gives a second cofinal pair using h. Thus U is a robust triple by [the low full-rim shift, §3](full-six-edges-1-rules.md). Its circle is covered by the complementary three central labels. In addition y₂=P cofinally by the column with x₂.

Neither W₂ nor W₄ can be a nonfull high vertex. For instance W₂ would have Y's list; thus P passes through W₂ on Γ_Y and those letters have only collinear witnesses there. The opposite central pair Q would then pass through Y on Γ_{W₂} by [the equal-list argument, §1](equal-four-2-entry.md): central-only generic slots at W₂ are pairs, using Y as the witness containing its list. This contradicts the transverse full X.

Two useful consequences, also valid at a rotated edge in the same component, are:

1. If h belongs to P then W₂ is full. Otherwise P cannot pass through W₂ against U, and a low W₂ must add an outsider by its cofinal P state and the unique central pair test. Then Γ_U near W₂ would require the one available member of its complementary three throughout, against the transverse Y.
2. If h belongs to Q then P cannot pass through W₄ on Γ_Y. The two tangent gaps at Y from such passage would exclude P on both punctured arms of Γ_U near Y, since U and W₄ are antipodal. The other Q label would pass through Y on Γ_U against X. Thus V must also lose an outsider passage: otherwise transverse chords from V on Γ_X would remove both F letters at W₄ and force P through.

Use reflections of the same two assertions for a loss at V.

## 2. A third letter from P would create many full angles

Suppose h belongs to P, so W₂ and X are transverse full witnesses of U. Put D=hkm. All three pairs in D occur cofinally at U on each of their circles, by the minimum of two and no through-letter against the other center. All three pairs are active at both full centers.

Take small open windows about 0 and 120. For s,t in these respective windows let x=e_s and z=e_t. Whenever x is full, the list at x+z on Γ_x has at least two members, all in D by the low neighborhood of U. At generic t it is disjoint from the list at z by the unit column. At least one member of D is required at z, by the P-or-outsider rule. Therefore precisely one member of D occurs at z and the other two form the list at x+z. Interchange x,z for the converse when z is full. When both are full, x+z has the entire triple D and all three pairs are cofinal on both circles by transversality. Thus at every full angle in either window each of the three generic states P,k,m on Γ_Y is cofinal there, using the fixed other full center W₂ or X.

The closed sets of full angles are nowhere dense in the windows by these generic lists. On each complementary interval the state is constant. A change between P and an outsider at a nonfull angle would have to be low, since a four-site would have Y's list and thus no outsider. It gives a robust edge of h to that outsider, prohibited near X or W₂ by their activations. In detail one can take an end of a maximal interval of common P membership; the exterior is cofinal beyond that end, and the low central pair switch rule applies. A k/m change without P would put both outsiders at that sample and at its neighboring slot near U (which always needs an outsider), contrary to the [adjacent low double test, §2](equal-four-2-entry.md). Hence no full angle is isolated internally: an isolated full point would see at most two cofinal states instead of three.

## 3. The two transverse witnesses at gap endpoints

Let S be the full angles near 0. There are infinitely many gaps with both ends in S carrying an outsider state. Indeed exterior states are cofinal at every full point and finitely many gaps including any cut off at the ends of the window could approach only finitely many of these full points.

For s in S use X_s=e_s, U_s=e_{60+s}, V_s=e_{300+s}, Z_s=e_{120+s}, Z′_s=e_{240+s}. Both primaries U_s,V_s of YX_s are again low double primaries: they are near the two old low points each admitting at most one central label, whereas a single-outsider primary would need two.

If Z_s is full, then U_s already has the triple D, with all three pairs cofinal on the two circles. Otherwise y₂ near Z_s on Γ_Y is P throughout. Indeed the state is constant there by §2, and a constant exterior state would be impossible against the cofinal opposite exterior state near X_s because the intermediate slot needs an outsider. Thus near U_s on Γ_{X_s} both F letters pass through, by its column with that P interval excluding h. The through theorem at YX_s now forces a loss at V_s. Its extra cannot be in Q by §1 since P passes through the opposite Z_s. Therefore it is in P and Z′_s is full.

Choose infinitely many lower endpoints s of the exterior gaps with the same full choice T_s=e_{θ+s}, θ=120 or 240, and the same extra d in P at the intermediate primary X_s+T_s. For sufficiently small positive r in such a gap, the positions

                T_s+e_{s+r},          T_s−e_{θ+s+r}

are adjacent slots of Γ_{T_s}. The first requires two of d,k,m and loses the outsider of the gap by its column with Γ_Y. Thus d is through along the punctured interval. The second position near Y lacks d by the transverse chord and has at least two of the complementary three central letters.

No robust triple on those three can occur there, by [the no-complementary-partner lemma, §5](full-six-edges-1-rules.md) at X_s+T_s. Its distance from the second position is near one. That lemma uses the two fixed transverse full witnesses and all three cofinal pairs on both circles, not adjacency of the witnesses to each other: the projection, two-pole and moving-trace proof is unchanged. Consequently a short positive interval in the second slot has one constant pair: a triple interval or a change of pairs would give the forbidden robust triple by the low full-rim shift. Thus at Y we have true rays of two central labels in direction −Je_{θ+s}, where J is positive quarter-turn.

Choose two such endpoints s<s′ with the same pair and a third selected endpoint v strictly between them (first thin to one pair). The two rays give opposite strict comparisons to the full witness T_v. This contradicts nonstraddling.

Thus every lost passage in this setting has its extra in Q, and §1 forces both primary sites to lose a passage. It remains to exclude **distinct** members of Q, proved in [the second part](one-active-bb-distinct-q.md).