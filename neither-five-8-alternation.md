# Alternating rims at every unequal endpoint without a matching

Working mathematical manuscript. Hand proof; not peer reviewed. Use [the fixed sample and three-axis comparison](neither-five-6-three-axes.md). As there, assume the component has a different five–five edge but no four–five edge, and no endpoint of any different five–five edge has a matching. Take any such endpoint Y, with its missing label k. A sender carries k on Γ_Y. A switch is a common limit of generic senders and nonsenders.

**Claim.** Generic sender status alternates at every step of 60°. Every switch gives a whole hexagon of switches; all six positions are full or five-sites with lists different from that of Y. Every five-neighbor with a different list is itself a switch.

## 1. No low switch

A low switch would be deficient in the sense of [Part 2](neither-five-2-deficiency.md). Its two flanks at distance 60° would be high. Each switch in a small arc around it has the same low list. Take a nearby switch with a whole generic nonsending side as in Part 2 §2. Its flanks must miss distinct letters of its pair, by the first paragraph there, which requires no five-flank assumption. They are thus five-sites with different lists from Y, having a low primary. This contradicts Part 6. A high switch cannot have the same list as Y since k is present; a four-site is forbidden by assumption. This gives the asserted alternatives for switch lists.

## 2. No defect near a switch

Call two adjacent nonsending slots a defect. They have lists P,T in some order, a pair and its complementary central triple, by [Part 6 §1](neither-five-6-three-axes.md). Then **the slot opposite T is T as well**. In fact, on the other side of P from T the slot must send, since another nonsender must be T, contrary to the three-axis comparison of Part 6 §2. Thus the position opposite T is nonsending; it is T by that same section's opposite-slot bound.

Suppose a defect occurs cofinally with a switch at one of the two slots. Choose fixed P,T by a subsequence. Neither limiting slot can be a five-site of different list from Y, by [the two-flank comparison](neither-five-7-flanks.md) at that edge. The switching position is therefore full. We use generic samples for the defect together with the finitely many translations at its limiting centers; refining an open pattern by dense generic choices does not lose cofinality.

Write F for this full position. It cannot be the T position: translate the opposite T slot by F−Y. This gives a position approaching Y, excluding T by transversality and k by local absence. Against F both members of P are required, impossible at a punctured generic position near Y where P is active. Thus F is the P position. Let D be the T position.

If D is low, its list is T. Along Γ_Y near D each letter of T is omitted on arbitrarily close open arcs against the transverse full witness. The other two must then form a pair, giving a disjoint mate of P at Y. So D is high, with the same five-list as Y or full. Translate the T slot by F−Y and D−Y. Both translates use only P+k and they are disjoint because F,D are adjacent. The first needs at least two against F. Hence the second must be a singleton k (or is impossible for a full D). The first is therefore P, activating P at F against the robust P there supplied by the original generic P positions approaching F. This contradiction excludes the defect cofinality.

## 3. Global alternation

For two fixed adjacent indices let the defect angles be the generic parameters at which both slots nonsend. If both defect and nondefect angles exist, the closures of the two sets meet by connectedness and generic density. At this common limit one of the two slots switches, impossible by §2. A defect cannot occur at all generic parameters either: shifting by 60° would give six nonsenders, whereas any adjacent nonsenders require a sender on the far side of their pair by §2. So defects never occur. Two adjacent senders are also impossible by the transverse chord. This proves alternation.

Both alternating patterns occur by the 60° shift. At a switch all six slots therefore switch, with high lists as in §1. Finally [Part 7 §3](neither-five-7-flanks.md) gives a switch at every five-neighbor with a different list. Neither finiteness of changes nor prescribed behavior at full neighbors off the switching set is asserted.