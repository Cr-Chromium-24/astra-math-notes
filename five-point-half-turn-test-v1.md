# A five-point positive control for the single-site motion obstruction

This example illustrates the [generic-contact theorem](generic-unit-contacts-and-recoloring-v1.md), not a new plane chromatic lower bound or a six-hue obstruction. The graph used as a moving template is itself 3-colorable.

Let O=(0,0), p=(1/2,0), a=(1/4,√15/4). In cyclic order O,a,p,−p,−a consider the five marked edges of C5. The first two have squared length (1+15)/16=1, the middle edge p to −p has length one, and the last two are the half-turn images of the first two. The direct rotation about O by pi permutes these five vertices and reverses the cyclic order.

For any proper three-coloring, label hues by integers modulo 3. Along each oriented cycle edge let its signed increment be the unique +1 or −1 representing the hue difference. Their sum is odd, has magnitude ≤5, and is divisible by three, hence is +3 or −3. A legal single-vertex change requires its two neighbors to have the same hue (otherwise there is no choice). The incoming and outgoing increments at that vertex are opposites before and after the change; the sum stays fixed. Reversing the cycle negates the sum. Thus the half-turn preserves no single-site reconfiguration component of the proper three-colorings of this exact unit template. The generic-contact theorem would require an invariant component if there were a dense-open proper three-hue sample in the plane. This proves the familiar lower obstruction in that setting without requiring the template itself to be non-three-colorable.

With six hues the same five-cycle has connected single-site reconfiguration: degree two allows a spare hue at each stage of the standard degeneracy induction. The example validates the mechanism at three hues only.

*Developed with GPT-6.2 Astra Ultra; independently checked. Not peer reviewed.*
