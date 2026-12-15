# 2. The active graphs to be excluded

Part of [Five–six edges](five-six-edges.md). Use the [row rules](five-six-edges-1-rules.md). The following initial restrictions apply to **every** five-site Y of the chosen component. It has a high neighbor X containing its five labels S, since the component has an edge.

## 1. Every low switch has a disjoint active mate

Put Y=0. If W₁ is low k+P and W₀,W₂ are full, the slots y₀,y₂ cannot both send on a whole generic side. Indeed W₀+u₂ and W₂+u₀ both tend to W₁, each lacks k by its column and needs two hues by its full center, so both have P. The two true arms through W₁ of either member have bearings 210 and 90 (or both reversed), strictly straddling the witness Y of bearing 240.

Now let W₁ be a low switch with pair P. Suppose H_Y has no active pair disjoint from P. Whenever y₁=P nearby both neighbors must send, since the complementary triple arc is barred by the switch. When y₁ sends neither neighbor sends. Thus both neighbors are switches. A low one would give a disjoint active pair, so both are full. In a sufficiently short phase interval the original switch stays low with the same pair at any new change of its status. Take a boundary there with y₁=P on a whole generic side by the first-end argument. Its neighbors are full for the same reason, contradicting the preceding straddle.

## 2. There is a matching of two edges

Suppose not. By §1 no switch is low. A change between sender classes is necessary: the shift by 60° takes each class to a different one, and the finitely many closed cofinality sets cover the connected parameter line. Here one sender cannot occur, since that would give a five-cycle. At a change a sender trades with a neighbor, giving two adjacent full positions. Hence all nonsenders on the entire generic rim are exact active pairs. They cannot be adjacent since all such pairs intersect, so sender status alternates at each 60° step.

Choose a change between the two alternating words with one on a whole generic side. Every position switches and therefore is full. This contradicts [Part 1, §4](five-six-edges-1-rules.md).

## 3. No triangle

A triangle would require the disjoint edge by §2 and the degree bound. Rename the triangle 345 and the separate edge 12. The robust graph at Y is precisely the complete bipartite graph on 12 versus 345: the degree rule forces all cross edges incident to each of 3,4,5.

Take an interior activation radius n of 12 not parallel to YX. Its two tangent sectors at Y admit only 3,4,5, so each is pure by the local absence of robust edges in that class. The choices differ by the X witness. Name them 3 on Jn and 4 on −Jn. They give true rays, so at a 34 activation the full limiting directions in those two supports have opposite strict signs. Thus Y is isolated among points carrying both 3,4.

Near Y on Γ_X the two punctured sides each have a constant cross pair. Indeed k is absent and any high point there would carry all five by the absence of fours. Each generic list needs at least two labels against X and can have at most a cross pair by local absence of internal robust edges. A change between such pairs at a low point would force a robust triangle by the short shift comparison, while disjoint pairs would already make a high point. No label passes through against its off-axis activation witnesses at Y. Thus the two sides supply opposite true rays in 1,2.

Now all limiting directions of 1 and 2 have strictly opposite signs on n. The robust edges 15 and 25 require directions in 5 of **both** signs on n. But take activation normals u for 35 and v for 45, choosing each sign so that every limiting 5 direction has positive projection. These strict signs follow from the true 3 and 4 rays. Hence u excludes Jn and v excludes −Jn from those positive semicircles. Their intersection is connected if nonempty and omits both tangent directions, so lies strictly on one side of the n-test. This contradiction proves the claim.

## 4. Low primaries and the remaining cases

In particular a low primary on a five–six edge always carries the missing hue of its five-site: otherwise [Part 1, §3](five-six-edges-1-rules.md) gives an active triangle. It is a low switch, with all the conclusions of that section and §1 above.

By decomposing the graph into paths, cycles and isolated vertices, the maximum degree two, absence of triangles and matching leave exactly the following types on S, up to relabeling. Isolated vertices are not written:

* a five-cycle;
* two disjoint edges;
* a two-edge path and a separate edge (the fork case);
* a four-cycle;
* a three-edge path;
* a four-edge path.

For the rest of the proof take Y of list S with a **full neighbor**. The indicated types will each give a contradiction. We use the restrictions of this part also at other five-sites of the component when specified.