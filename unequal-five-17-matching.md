# Matching and a two-graph reduction at the other endpoint

Working mathematical manuscript. Hand proof; not peer reviewed. Continue under the extra **component assumptions** of [Part 15 §2](unequal-five-15-orientation.md). We use only local comparisons from [Five–six edges](five-six-edges.md), not the hypothesis in that argument that different five-lists are absent.

## 1. Localizing the matching and triangle arguments

At any five-site B in this component call its five labels central there. A sender on its unit circle carries the sixth, a nonsender does not. A switch is a common limit of both generic statuses. The active graph at B has maximum degree two by the terminal preparation.

The generic lists on every circle have size at most three by [total disconnection of H₄](high-link-cuts.md). Adjacent lists are disjoint. Opposite generic slots on Γ_B have central union of size at most three: otherwise both tangent sectors at B could carry only one central hue, whose two opposite rays contradict a unit witness of that hue. All labels there have witnesses; a single witness common to all five is not needed. We use the elementary row argument in [the fan, §§1–2](equal-five-triangle-1-fan.md) up to and including the five-cycle if just one sender occurs. It uses the preceding generic bounds and active degree only. In particular every row has a sender, and outside a five-cycle there are at least two. Their locations are then two or three of one parity, or two antipodal sites. Call each parity a class and each diameter a separate class.

**Every switch is low or full.** Indeed a different nonfull high neighbor can only be another five-site. If the directed edge of Part 15 points toward B, the neighbor has its private label passing through on Γ_B. If it points away from B, that label is absent on all near generic samples of Γ_B by [Part 13 §1](unequal-five-13-paired-projections.md), with B the passing endpoint. Neither gives a switch. A neighbor of the same list as B stays nonsending.

We therefore have the following conclusions at B:

* every low switch has an active pair with an active disjoint mate;
* there is a matching of two active edges.

Here are the details from [the matching argument, §§1–2](five-six-edges-2-matching.md) to identify the scope. Low switches have exact list consisting of the sixth label and a pair P, fixed on nearby nonsending samples. They are robust triples by the short shift proof [in the five-row rules, §3](equal-five-edges-1-rules.md); that proof needs only this exact switch list and B carrying P. No arc on Γ_B can carry the complementary triple of a low switch, since translating it to the switch's circle forbids all three there by transversality, contradicting complementary coverage. Adjacent low switches have disjoint pairs by [the switch comparison](unequal-five-1-axial.md).

If P had no disjoint active mate, both neighbors of the switch would send whenever it nonsent (complementary triple barred), and neither would send when it sent. Thus both neighbors are switches; neither can be low, so both are full. Take a nearby boundary with P on a whole generic side in the same low neighborhood; the two neighbors there are again full. Set B=0 locally and rotate the low switch to e₆₀, with neighbors e₀ and e₁₂₀. Rotating the radii by the simultaneous small offset t, the translates

                      e₀+e_(120+t),      e₁₂₀+e_t

both have exact P on the whole side: no sixth label by translation from the sending neighbors, and at least two required against the full centers. Their true rays at the switch straddle B in either member of P. This proves the low-switch assertion.

If there were no matching, all switches would be full. A class change is necessary by shifting the phase through 60°, and trades a sender with an adjacent one, giving adjacent full positions. The two translates by these full centers in any generic column each require at least two labels and are disjoint from each other and the B slot, so every nonsender is an exact pair. No two can be adjacent. Hence the sender pattern alternates; a change with a whole side gives six full positions. This is impossible by the [all-full parity comparison, §4](five-six-edges-1-rules.md), which uses just these six full positions and B with its five labels.

We shall also need the following limited triangle exclusion: **if B has a unit neighbor D of the identical five-list, it has no active triangle**. Use [the triangle exclusion, §3](five-six-edges-2-matching.md), taking D for the common witness. To check the local hypotheses, a triangle would leave a separate edge by the matching and degree bound. The two opposite tangent sectors of that edge give pure true rays in different triangle members by nonrobustness and the witness D; opposite signs at their activation isolate B among points supporting both. On Γ_D near B, only the five labels are present, no four-site is possible by the component assumption at D, and a five-site would carry the isolated pair. This supplies exactly the punctured low sides in that proof. The constant cross-pair comparison and final opposite-sign contradiction there require no other high-neighbor condition.

## 2. At X

Return to S(X)=C+k, C=adrg, with sixth label h. Write

                          xⱼ(t)=S(X+e_(60j+t)).

By [Part 1 §3](unequal-five-1-axial.md), ka,kd are active at X, from the low positions U,V. By Part 13 the pairs ar,rg are robust there from arcs on Γ_Y. Thus among C only ad,ag,dg,dr could activate. By [Part 14 §3](unequal-five-14-quadratic.md) no two active pairs within C are disjoint. The matching must therefore use one of ka,kd (these exhaust the k degree), and one of ag,dg,dr. By degrees and the disjointness restriction the only possible graphs are

* a three-edge path: ka,kd and just one edge E∈{ag,dg,dr};
* a four-cycle: ka,kd,ag,dg.

In both types ad is inactive at X. In particular k passes through U and V on Γ_X: the only possible nonsingleton lists near either lie in kad and omitting k on an interval would activate ad.

We record one further angular test:

                  no generic opposite union on Γ_X contains k,r,g.

Otherwise the tangent sectors at X are covered by a,d. At U there are nondegenerate common ad arcs on Γ_Y arbitrarily near U. Take two different lines through X within the opposite sectors, transverse there to Γ_U. For every point of a sufficiently close such common arc its unit circle meets each short line near X with unique crossing and common crossing sense. The crossing on each line must be constant over the arc, since a strictly intermediate point other than X would lose both a,d by nonstraddling. Hence the arc lies on unit circles with centers on both lines. These centers coincide by uniqueness, hence equal X, impossible for an arc of Γ_Y.

**In particular any generic yⱼ=ad forces xⱼ to send h.** By column disjointness otherwise xⱼ would use only k,r,g. The triple is barred, and no pair there can activate at X.

## 3. Scope on the interior strip

On the physical phase strip 0<t<60 every slot on Γ_X has nonhorizontal radius. A high neighbor there with nonsenders cofinal has either the identical list S(X) or is full. Indeed in the remaining five–five case an incoming edge gives h passage, contrary to cofinality. An outgoing one is impossible: its private hue at X would have to pass on the other circle. If k this contradicts [Part 13 §2](unequal-five-13-paired-projections.md), and otherwise it has the transverse witness Y. Likewise either high flank of a full slot (a slot one step of 60° away) must have S(X) or be full, since h passage there would contradict the full witness.

A low flank of a full slot is necessarily a low switch. Without h each letter there faces both X and the full slot transversely, so on Γ_X all three pairs would have to occur cofinally, impossible by the two graph types. With h, that label cannot pass through against the full witness and neither can a central letter, so the conclusion follows by the two-label minimum on nonsenders. At the full slot both pairs linking h to the low switched pair are active, by the two-label minimum on the full circle and transverse witnesses at X of both central letters. Thus when both flanks are low their pairs intersect by the active degree bound three at the full slot. These are the local primary rules of [Five–six edges, Part 1 §3](five-six-edges-1-rules.md).

The interior qualification matters: the original Y lies on Γ_X but has a different five-list. No global equal-list condition has been imposed.