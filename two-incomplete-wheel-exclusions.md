# Two incomplete six-pair profiles are impossible by genuine wheel compatibility

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed.

Universal same-allowed-profile dense-open normalization discharges the former extra preparation condition for these two previously catalogued wheel flags. No saturation or profile completion is used.

**Theorem.** The intact allowed palette families of canonical masks $122873$ and $243708$ each admit no proper ordinary or weak measurable six-coloring of the plane. Both have fourteen faces, six doubled complementary pairs, and two entirely missing complementary splits. They are not subsets up to relabeling of previously excluded allowed families in the audited catalogue.

The allowed lists are
$$
\begin{array}{r|l}
122873&123,126,134,135,136,145,146,156,234,235,236,246,256,345\\
243708&125,126,134,135,136,145,146,156,234,236,245,256,345,346.
\end{array}
$$
First use the [universal palette-preserving ordinary-to-weak transfer](universal-six-palette-transfer.md) if needed. Next apply the [universal same-allowed-profile dense-open normalization](universal-profile-preserving-dense-open.md), leaving this exact allowed list, including every missing face, unchanged. The genuine pure union is dense, not necessarily conull.

## 1. True edits suffice; governing wheel graphs

For root $g$, the rim's legal words are indexed closed six-walks in $L_g$. In a protected one-slot variation with genuine center and all other sites fixed in literal hue, if the adjacent rim hues are $x,y$, the local list is $S=N_{L_g}(x)\cap N_{L_g}(y)$ throughout a position ball (reanchor at the moving slot while preserving the genuine triangle margins over a full angle interval). Two hues of $S$ are called compatible if **both** pruned links removing the other hue are nonbipartite. By the [protected local-list theorem](five-pair-243583-full-exclusion.md#1-general-compatibility-rule-for-a-protected-local-list), an exact one-slot edit between different components of compatibility **on this particular $S$** is impossible. Build the abstract reconfiguration graph by permitting all legal one-slot edits within a component of this finite list graph; an abstract edge need not actually occur.

Use hue $g=2$ for $122873$, with $L_2=\{13,16,34,35,36,46,56\}$. Use hue $g=3$ for $243708$, with $L_3=\{14,15,16,24,26,45,46\}$. A pure open ball of this hue exists in each hypothetical normalized coloring: translate a fixed finite unit graph of chromatic number at least six generically into the dense genuine union. Its genuine labels are exactly proper, requiring every one of the six hues. In this ball, true wheels are dense open in position-angle space since all six spatial site maps are open. If more than one word component occurs, regularize the open set of one component by taking the interior of its closure. At a boundary with at most one non-genuine slot, the two genuine branches would give a protected one-site edit between class components, impossible. Thus any boundary has at least two non-genuine slots. The established [two-ambiguity lemma](five-pair-245691-full-exclusion.md#4-two-ambiguous-slots-cannot-separate-invariant-classes) rules this out, freezing the component throughout the connected guard pose chart. As the wheel's exact $60^\circ$ reindexing is also wholly genuine whenever it was wholly genuine, some word in its component must have its cyclic shift in the same component.

## 2. Exact finite obstructions and scope

The only disconnected compatibility lists for these specified roots, written by the unordered pair of genuine neighbors, are:
$$
\begin{array}{c|c|l}
\text{mask}&\text{neighbors}&\text{components of the local list}\\\hline
122873&33&1\mid456\\
      &36&1\mid4\mid5\\
      &66&13\mid4\mid5\\\hline
243708&44&1\mid2\mid56\\
      &46&1\mid2
\end{array}
$$
The [small standalone exact replayer](verify_122873_243708_genuine_wheel.py) reconstructs these lists, canonical masks, and complete word graphs from first principles. It checks every abstract connected component separately under cyclic shift. The concrete results are
$$
\begin{array}{r|r|r|l}
\text{mask}&\text{indexed words}&\text{components}&\text{component sizes with multiplicities}\\\hline
122873&794&80&1^{66},\,32^6,\,50^6,\,118^2\\
243708&668&62&1^6,\,2^{12},\,4^{24},\,6^6,\,9^{12},\,199^2.
\end{array}
$$
In **no** component of either graph is any indexed word accompanied by its one-slot shift. This contradicts the spatial conclusion above and proves the two exclusions. The integer replay is only a graph calculation, not numerical evidence about plane colorings.

Exclusion descends to relabeled subfamilies only. Among the 59 profiles still live under the previous reviewed catalogue, each downclosure newly removes only its own orbit (labeled sizes 180 and 360 respectively). Immediate canonical cofaces of 122873 are $122875,131065$; those of 243708 are $243709,245693,245725$. None of these is excluded by that downward implication. The normalized catalogue would now have 57 actual-family and 24 split-complete remaining orbits, with the same fifteen-and-higher counts as just after 241647.
