# 2. Excluding a separate active pair

Part of [Equal five-label edges](equal-five-edges.md). Use [Part 1](equal-five-edges-1-rules.md) throughout. Suppose H_X has an isolated edge P (a component of size two), the other edges being on T=S∖P. This covers the matching, two-edge path plus an edge, and triangle plus an edge.

## 1. Three marks and winding

At generic slots mark K for a sender, A for a nonsender containing all of P, B otherwise. A B-list contains at least two labels of T: for a pair this follows from H_X, for a triple from omission of a P label. Marks at spacing 60° differ, by disjointness. Opposite marks cannot be A,B by the opposite union bound. An A/B change (cofinality of both at a position) must be high. A K/A change is a K-switch with P, a K/B change one with a pair of T. Thus two adjacent slots cannot exchange the same two marks between cofinal charts: for K changes use switch disjointness, and for A/B use the forbidden high triangle.

Here and in Part 3 the **six-slot winding** is the sum of neighboring increments ±1 in a cyclic coding of the three marks modulo three, divided by three. With no exchanges of two marks on adjacent slots it is constant. To see this, interpolate between two cofinal words at each position by the shortest step on the mark circle, allowing a stay. The difference for neighboring positions cannot pass through zero: that would require a direct exchange. Hence the winding is unchanged. Equivalently lift the steps from the old word to the new one; every old neighboring increment ±1, adjusted by the difference of the two steps, still lies in the same interval between successive multiples of three as before. The sums telescope. There are finitely many words and their closed cofinality sets cover the connected parameter line. This proves constancy.

The six increments are either all of one sign (a cyclic chart of period three), or three of each (mixed). No single-sender chart occurs by Part 1. The possibilities are therefore a diameter, two positions of one parity, or three of one parity. A diameter necessarily means a cyclic chart: the two consecutive nonsenders in each block have different marks and repeat on the opposite block. Conversely a cyclic chart has a diameter of senders.

We need one finer lift in §2. On a sufficiently fine cyclic grid of 6N generic positions let D be an integer lift of the marks obtained by increments 0,±1 taken along the grid. Write D(j+6N)=D(j)+3m. The differences D(j+N)−D(j) are in a common chamber {3L+1,3L+2}: they never vanish modulo three and cannot cross a multiple of three in one grid step. Indeed a step that crosses it would swap marks at two positions separated by 60°, impossible on all sufficiently fine grids by taking cofinal limits. Generic grids exist by a common shift. Reversing the mark coding if needed makes every difference positive, so summing six such differences gives m≥2.

## 2. A triangle and a separate edge

Suppose first that H_X has the triangle on T besides P. Then G_X is the complete bipartite graph between P and T, since the three vertices of T each require two robust neighbors.

At any interior radius of an activation of P, off the high witness axis, the two opposite tangent sectors at X admit only T. Because all the T pairs are nonrobust, each is pure, and they are different by a transverse high witness. Denote these true labels by 3,4, the third by 5. As 34 is active, the full supports in 3 and 4 near X have strictly opposite limiting signs on a suitable activation radius. Thus X is isolated among high sites of the common list, by compactness of the two sets of limiting directions.

On Γ_W through X for any high neighbor W, the punctured sides each carry a fixed cross pair, generically exact. Indeed high sites there must have the common list and X is isolated among them. Sufficiently close to X no within-class robust edges occur. Thus on the low punctured arcs generic lists must be exact cross pairs against W. Any change between them forces either a high site or a low robust triple by the short shift argument, both impossible. By closedness the constant pairs persist. No hue is through since all five are activated at X and have witnesses transverse to XW. Therefore the two pairs are disjoint. In particular there are true opposite tangential arms in the two respective P hues, and both labels have opposite full signs on every chosen activation radius of P.

There is also an open pure sector in a P hue. Take an interior 45 activation; the full support of 3 is barred from one of its tangent directions by the 34 sign comparison, choosing the two radii nonparallel. Hence only P is allowed in a sector in that direction, so it is pure.

It follows that there are at most two high directions at X **and they are not antipodal**. To see the first assertion modulo antipodes, all true tangents in one specified P hue on the various Γ_W lie in the same open semicircle by its activation sign. A third distinct projective direction strictly between two others would make the other two genuine component directions have strictly opposite projections on the corresponding high witness, impossible. For antipodal W,−W both P hues have actual arms on both circles through X; on the first circle each point other than X is strictly farther than one from −W, and conversely. But a ray of the pure sector in one P hue points strictly toward one of W,−W. This is a contradiction in the connected component through X.

Apply the fine-grid lift of §1, of positive degree m≥2. Such a lifted grid has to cross between A and B in at least two separated places in the following precise sense. A/B cofinalities occur only at high sites. If there are finitely many such sites, take disjoint short neighborhoods of them avoiding K. On the remaining compact set no sufficiently fine grid step can change directly from A to B or vice versa. At each neighborhood the total signed number of those A/B steps has magnitude at most one, by telescoping the two marks. The sum of these signed counts is the degree m (in a closed walk on the three marks the net oriented traversals of each of its three edges agree). Consequently exactly two high directions are needed and the degree is exactly two. All 60° differences on such grids must be exactly one. Thus at every generic chart the marks repeat after 180°, by taking a grid fine enough to enter its open pattern. The A/B cofinalities are therefore antipodal, which has just been excluded.

This rules out the triangle plus edge without any assumption on the discreteness of the low switches.

## 3. Mixed case

If the chart winding is mixed, the sender set lies on a single parity with two or three positions. Both parities occur by the 60° shift. Compare cofinal charts at a parity boundary. At each changed position there is a K-switch, with adjacent changed positions requiring opposite nonsending marks. A two-sender chart at slots 2,4 has the form

                          C D K C K D

where C,D denote A,B in some order: the three consecutive nonsenders at 5,0,1 force D,C,D and the opposite of 0 must equal it. In particular a three-to-two reversal is impossible: its five consecutive affected positions would require the three nonsender marks opposite the old three K slots to coincide, contrary to that form. With two on each side, normalize one to the displayed word. If omissions are adjacent (say 0 among evens and 1 among odds), the second is E F E K F K where E,F are different. The switches 2,3,4,5 force E,F both opposite C, impossible. If omissions are opposite, the second word is E K F E F K and the adjacent switches force E=D,F=C. At both 0,3 there is an A/B change, hence both are high. The other possibility is a three-to-three reversal with all six slots switching and alternating nonsending marks.

At either type of parity change only the two stated words can occur on sufficiently close generic phases. In the two-to-two case the high positions at 0,3 cannot send, and the other four active K-switch positions each have a unique nonsending mark. The only independent sets of size at least two avoiding 0,3 are {2,4},{1,5} and diameters (the latter cyclic). Both remaining marks are then forced. In the six-position case each nonsending mark at a switched position is fixed, and opposite positions have opposite nonsending marks. At least one of each opposite pair must therefore send; hence three must send and the only choices are the two alternating words. All these neighborhood assertions use finiteness and closedness.

We can thus take either of these two words on a **whole generic side** of a boundary, with the other cofinal on the opposite side: inside such a two-word neighborhood start in an open interval of the desired word and move toward an occurrence of the other until the first boundary of that full state (the interior of its relative closure). The cofinal marks are still the same there. Reflection handles the required ordering.

For a six-position change index the positions with mark A at 0,2,4 and take this word on the full positive side. At the odd positions a cofinal B opposite is an exact T pair: the limiting K-switch has just k plus its primary pair. Thus the [slit test, Part 1 §4](equal-five-edges-1-rules.md) gives true T rays at 90,210,330 measured from slot 0, one at each even position j plus 90, in the label omitted by the respective opposite B pair. If two of the three labels agree, the third must be the same: otherwise its B pair at the corresponding opposite slot contains their common hue and the two rays give strictly opposite comparisons against that witness at X. All three equal would straddle any high witness. Thus they are distinct and all three T pairs are active, already impossible.

For the other change choose the origin and the full side so the words are

                     negative (full): A B K A K B
                     positive:        B K A B A K .

This is possible by the two-word argument: if needed shift the origin by three and exchange the words. Both words are reflection-symmetric in 0. The negative B entries at 1,5 are constant pairs Q₁,Q₅ up to the endpoint, by their K-switches. The positive B entries at 0,3 carry on a cofinal sequence pairs Q₀,Q₃⊆T. Here Q₃ is exact and active: it neighbors an A, and a pure T triple arc is impossible since P has a K-switch. Similarly Q₀ could be a pair or that pair with one extra P label; in the latter case Q₃ must coincide with Q₀ by the opposite-union bound. Consequently Q₀ is active in all cases.

Use the slit test on the opposite pairs 2/5, 4/1 and 3/0 respectively. They supply true T rays at 210,330,90 in the labels omitted by Q₅,Q₁,Q₀. The three directions again have spacings 120°. Their omitted labels must be distinct by the same argument: a repeated hue straddles a witness at an endpoint of the third diameter if that label is different, and three equal straddle a high witness. Hence the whole T triangle would be active. This finishes the mixed case.

## 4. Cyclic case

All charts now have period three in their marks, with one orientation. A change between two of the three possible words moves every slot: in particular two antipodal positions are A/B switches, both high. Conversely at any high position the two 60° neighbors are primaries bearing k. Each has k cofinally: otherwise a nonsending pair would pass through it against the other high witness. Thus both A and B marks approach the high position in the given cyclic orientation. Every change has K/A and K/B switches. As a result all generic B slots are exact T pairs: they neighbor an A and no T triple arc exists by the K/A switch.

Choose one change, with slot 0 high. On a neighborhood only two words are possible, since slot 0 cannot send. Thus we can again take one full A side at both slots 0,3 and B cofinal on the other, putting A negative and B positive by reflection. Take a simultaneous pair sequence at the latter positions with pairs Q₀,Q₃. The slit test gives true arms through X in the respective omitted labels ℓ₀,ℓ₃ at 90 and 270.

If these labels differ, let h be the remaining label in T, common to the two B pairs. On the positive angular offsets where both B pairs occur, the true ℓ₃ ray at 270 projects negatively on slot 0, while the true ℓ₀ ray at 90 projects negatively on slot 3. By the activated-pair sign rule all limiting secants in h at X must project strictly positively on the two antipodal radii, impossible.

Thus ℓ₀=ℓ₃. It has opposite true tangential rays through X and consequently no witness off that diameter. In particular this fifth label is invisible on all generic Γ_X positions. The active graph is the matching P,Q, where Q=T∖{ℓ₀}. All generic marks A,B use exactly P,Q respectively: adjacency to the other nonsending mark forbids any other visible central extra. Every other chart change likewise needs a diameter of high sites; the same invisible label has unit witnesses at the two known high sites and cannot have a second axis of such slit rays. Therefore every change occurs on the same axis at its A/B slots, modulo the slot indexing. The generic chart word is constant in each open phase interval of length 60 bounded by those events. In particular the marked arcs have consecutive widths exactly 60. Every high site is an A/B boundary as observed above, so there are precisely two high neighbors of X on this diameter.

Remaining exceptional case: a four-visible matching with two antipodal high sites, alternating (P,Q,K) twice around the row, on the 60° sectors just described.

## 5. The four-visible matching also fails

Normalize the A/B event at Y=e₀ with the P arc before it and Q after it. Write h for the fifth central label. For generic 0<t<60 the X chart is

                       Q   K   P   Q   K   P .

Every K is exact k: both adjacent central pairs are barred, as is h by invisibility. At Y both P and Q are robust from their arcs approaching Y on Γ_X. In the simultaneous Y chart, a nonsender at slot 2 must therefore include h: it avoids P by its column, and a bare Q is impossible by robustness. Similarly a nonsender at slot 3 includes h. These two slots cannot both be nonsending, nor can both send. For t near zero slot 3 is near X and cannot send, whereas for t near 60 slot 2 is near X and cannot send. Thus at an interior parameter the two sender choices are cofinal. Both adjacent K-switch pairs at Y would contain h, contrary to their disjointness.

This excludes all three active graphs with a separate two-label component P and no edge between P and its complementary triple.
