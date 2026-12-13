# A narrow signed 15 node is necessary if 12 never carries a charge

Use the relabeled sample of [the projected start](229119-projected-start.md), with forbidden palettes \(156,256,346,456\). Work throughout this note under the following hypothesis:

**No signed \(12\).** No primary hub block of the projected start, or of the clopen endpoint theorem, has nonzero signed \(12\) at any individual site on any subsequence of arbitrarily fine meshes. Include the symmetric choice of hub.

This allows robust \(12\) and even a cycle through \(12\). It forbids any active exact \(12\) on any unit circle, by the [clopen endpoint theorem](clopen-two-sided-charge.md) and the full large-component hypotheses for both hubs. By the [projected start, §3](229119-projected-start.md), one primary 1-block has port 5 at some site. Use its whole-site coefficients; the signed ports are now in \(345\).

## 1. Angular inputs without a center-component assumption

Let \(\mathcal E=\{12,13,14,15,23,24,25,34\}\) and \(Z_*\) be the union of their edge-cycle loci. For each pair \(ij\) in this list the points of \(Z_{ij}\) lying on \(F_i\) components of diameter at least \(\delta>0\) are locally finite, for at least one choice of the designated label \(i\). For hub pairs this is the [projected start, §1](229119-projected-start.md), with the hub designated.

For \(34\), use the same [large-component packing argument](large-component-cycle-packing.md) on \(Z_{34}\) with 3 designated. In a cycle through \(34\), take the second edge at 4. For \(41,42,45,46\) the peripheral pairs avoiding 3 and completing both ends of the chosen edge are contained respectively in
\[
             \{25,26\},\quad \{15,16\},\quad\{12\},\quad\{12\}.
\]
They force a fixed label in every such row, as required. To check the scope, the argument uses one such edge at each candidate center and only the closedness of the tested locus, not a premise that all cycles through 3 use 4. Thus [strict pair cones](large-component-pair-cones.md) hold for all active exact slots from \(\mathcal E\). The confinement, endpoint and strictness conclusions of [strict chords](229119-strict-chords.md) now apply at \(Z_*\) without a nontriviality assumption at the center, using [two-sided literal endpoints](two-sided-literal-endpoints.md) after strict cones and radial confinement, as in the opening paragraph of [the clopen two-sided theorem](clopen-two-sided-charge.md).

## 2. The finite test

Use [this verifier](verify-229119-narrow-nodes.js). Start with the six-word tests for \(Z_*\) of [strict chords, §1](229119-strict-chords.md): disjoint adjacent lists, common peripheral choices for every central edge, individual common-neighbor conditions with central and outer positions, bilateral tangent lists on each diametric pair, and avoidance of every central edge somewhere. All sites have witnesses in \(1234\). In addition:

* A hue \(h\) has a unit witness if some central edge avoiding \(h\) has common link on the other three available labels missing at least one of its three possible edges, by the common-star obstruction. Compute this set \(R\) and bar a bilateral tangent singleton if in \(R\), in the word or in the intersection of the hue sets over remaining words. Repeat family tests to stability.
* If 6 is supported, require some avoided pair in each of the columns \(\{12,15\},\{13,14\},\{23,24\}\). Indeed approach by genuine 6 centers and use the projected winding \(1\mid25\mid34\) as in the projected start. Each class crossing gives a robust edge on the limiting circle by compactness, and \(35,45\) are unavailable on the genuine shadow. Apply the [circle-cover test](229119-signed-activation.md) to each such edge.
* For active pairs of \(\mathcal E\) assign strict opposite signs in the directions of the three axes, checking consistency at each central hue and edge and on both tangent rays, exactly as in [the angular sign test](245727-no-six.md), §1. No signs for other pairs are required. The justification is §1 above; the sign test uses no list-specific sign partition. Do not include any active \(12\).

For any two distinct actual signed ports \(c,d\) of a primary 1-site, require the two cycle edges \(1c,1d\), and the angle and sign restrictions of [signed activation, §1](229119-signed-activation.md) on these two continua. Each choice of ports and branch gives a record. Retain only records with a partner for **each** port, as in §2 there, repeating to stability. On port 3 a common mark is now impossible in all cases by [strict chords](229119-strict-chords.md). On ports 4 and 5 use the other signed-activation tests without alteration. If three ports occur, every actual two-port choice at that site can be retained; at the other site take the shared port and any second actual one. The proof needs neither uniqueness of partners nor a hypothesis about having exactly two ports.

## 3. Outputs and what they force

There are 964 unsigned graphs after the cone tests and 934 after the active-\(12\) deletion, then 681 records on 328 graphs before partner pruning and 605 on 295 graphs afterward. Among the latter, 52 records on 28 graphs have port 5 but no forced mark 2. Of these, 20 records on ten graphs have **no** forced mark at all. Call these last records \(N\), noting that absence of a *forced* mark is not a conclusion about the actual marks of a site.

At such a record the two ports are \(5,c\), with \(\{c,d\}=\{3,4\}\). Its support is \(1345\) or \(13456\), and the graph contains \(1c,15,cd\), its only possible further edges being \(d5,d6,56\). Put
\[
          I=1d,\qquad J=c5,\qquad Y=c6,\qquad B=c56,
\]
and write \(T\) for any list containing 2. The retained words are of these kinds:

1. They alternate \(T\) with arbitrary choices among \(I,J,Y,B\), subject to the word tests. If a \(Y\) has 3 on both sides then \(c=4\) and the word is \((23,46)^3\) up to rotation.
2. They are, up to rotation and reversal,
\[
   I,J,2,I,J,2;\qquad
   J,I,J,2,I,2;\qquad
   I,J,I,2,J',2\quad (J'\in\{J,Y,B\}).
\]
Here \(2\) in the second kind is the exact singleton, not just a 2-bearing list.

Delete all words containing \(I\) at \(N\) records only, run the family checks there again and repeat the partner removal. **No port 5 survives.** Thus some actual signed site of the original block has one of these \(N\) records and an open exact \(I\). This argument is by contradiction: in the absence of such a site the additional word deletion is necessary at every actual occurrence, so all actual sites would survive.

We record also an endpoint test using the original 605 records. In any primary 1-block as above, suppose that a signed site \(q\) has port \(d\), supports 2 and does not mark 2. There are 14 qualifying records for \(d=3\) and 38 for \(d=4\). Each forces both marks \(3,5\), has robust edge \(2d\), and **every slot meets \(c5\)**. Thus its unit circle is covered by \(F_c\cup F_5\). These conclusions apply to endpoint blocks, since the partner tests used no particular rim or nonzero winding once the signed whole-site block was obtained.

## 4. A third common continuum at the narrow site

At such a signed \(N\) site \(p\), the signed \(1c,15\) supply nondegenerate common continua \(K_{1c},K_{15}\) through \(p\). There is also a nondegenerate common continuum \(K_{cd}\) through it. Indeed in a small closed neighborhood the robust graphs are subgraphs of \(G_p\). Any cycle through \(c\) in such a subgraph uses \(15\), by the two degree-two vertices \(c,1\). The possible peripheral pairs for \(15\) avoiding \(c\) are \(24\) when \(c=3\), and \(23,36\) when \(c=4\). Thus the same packing argument as in §1 works locally for the full locus \(Z_c\) on large \(F_c\) components. Use the [local transfer, §3](large-component-charge-transfer.md) from 1 to \(c\) at \(p\), shrinking the disk as needed. The nonzero \(1c\) total agrees on the two sides; balance at \(c\) gives nonzero \(cd\) and the required continuum. No other transfers are needed.

This is a conditional reduction to an active \(N\) site, not an exclusion of the list.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
