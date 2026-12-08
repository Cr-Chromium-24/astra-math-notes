# Horizontal three-cycles exclude arbitrary two-layer row labels

## Theorem

Consider the exact rational Parts-type double cover in [the staggered-coordinate note](parts-arbitrary-disjoint-rows-note.md): the two layers consist of the same hexagon $H$ centered at $iA+jB+\ell(5A-B)/2$, $\ell\in\{0,1\}$. Give each physical tile one of six output colors, with the only equivariance requirement that translation by $A$ acts on the outputs by a common permutation consisting of two three-cycles. In particular each layer and each row may choose either cycle, and labels in different rows have no assumed relation. **No such tile assignment allows a proper unit-distance selector.** The selector is allowed to choose either of the strict parent colors independently at every point; no periodicity or measurability of this choice is assumed.

The geometry, the single horizontal step $A$, and this permutation type are essential to the statement. It does not exclude all $A$-equivariant color permutations, arbitrary tile assignments, or six colors for the plane.

## From row colors to finite words

Write $d=(B-A)/2$ and express each tile center as $kA+nd$ with $k=i+j+2\ell$, $n=2j-\ell$. Normalize the common color permutation to $\sigma=(012)(345)$. For an arbitrary word of horizontal base colors $a_n\in\{0,\ldots,5\}$, tile $H+kA+nd$ then has color $\sigma^k(a_n)$. Its physical layer is $n\bmod2$, not the color orbit of $a_n$. Translation by $d$ preserves the underlying set of tiles, swapping physical layers, so each finite window is constrained by the same local tests.

Two words related by independent rotations of the two color cycles or exchange of the cycles have identical selector status. These operations commute with the horizontal permutation. Let $N(w)$ be the lexicographically first of the eighteen images of $w$. An actual infinite row sequence gives canonical words for all its finite windows.

Any four consecutive entries must use both color orbits. Otherwise the selector above the whole corresponding four-row strip would have only three colors, contrary to the [explicit four-chromatic strip gadget](parts-arbitrary-disjoint-rows-note.md#replay-and-a-general-recurrence-for-other-palettes).

## An exact finite-word pruning certificate

The file [parts-arbitrary-mixed-rows.cert](parts-arbitrary-mixed-rows.cert) contains 489 forbidden canonical words and strict local implication paths. A chart is either the rational Cartesian $D=25$ chart or the $D=7$ oblique chart, with the allowed translation recorded. A conflict implication is validated by an exact unit equation and an equality of the two conflicting offered colors. Each record supplies paths in both directions between a layer-choice literal and its negation.

The pruning uses only necessary conditions:

1. Start with the empty word. To grow from length $n-1$ to $n$, append each color to each current representative and canonicalize. Retain only words whose canonical suffix remains in the current set and whose four-row substrings use both orbits. The canonical prefix is already in the current set, since it is in the same class as the prefix before canonicalizing.
2. Delete the words for which the file contains a contradiction.
3. Write each surviving word $w$ as a directed edge $N(w[:-1])\to N(w[1:])$. Recursively delete edges with no possible incoming edge at their first vertex or outgoing edge at their second. An actual bi-infinite sequence maps to a bi-infinite walk in this finite graph and never uses a deleted edge. No converse is needed; a walk in this quotient need not by itself lift to a coloring.

| Window length | Candidates | Recorded forbidden | After forbidden | Bidirectional core | Mixed core |
|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 0 | 1 | 1 | 0 |
| 2 | 4 | 0 | 4 | 4 | 3 |
| 3 | 18 | 0 | 18 | 18 | 15 |
| 4 | 63 | 0 | 63 | 63 | 54 |
| 5 | 351 | 115 | 236 | 137 | 132 |
| 6 | 457 | 372 | 85 | 8 | 2 |
| 7 | 9 | 1 | 8 | 6 | 2 |
| 8 | 6 | 1 | 5 | 4 | 0 |

A mixed word has two consecutive entries in the same orbit. The final core is exactly

$$
03140314,\qquad03150315,\qquad03240324,\qquad03250325.
$$

Each of the four words also repeats its first four symbols, so the same certificate directly forces $a_{n+4}=a_n$ and hence $2B=4d+2A$ to act by $\sigma^2$. Every adjacent pair in every length-eight window therefore belongs to different orbits. Thus the entire bi-infinite row sequence alternates orbits, so its two physical layers have disjoint three-element palettes. The [separate arbitrary-disjoint-rows theorem](parts-arbitrary-disjoint-rows-note.md) excludes exactly that possibility by reducing it to the audited exact $A,2B$ obstruction. This finishes the proof.

## Replay

Keep [verify_parts_arbitrary_mixed_rows.py](verify_parts_arbitrary_mixed_rows.py), the mixed-row certificate, and [the disjoint-row checker](verify_parts_arbitrary_disjoint_rows.py) and [its certificate](parts-arbitrary-disjoint-rows.cert) together. Run:

~~~sh
python3 -B verify_parts_arbitrary_mixed_rows.py
~~~

The checker uses only the Python standard library. It checks the local proof paths by exact coordinate arithmetic, reconstructs the quotient word graph with no discovery search, and independently replays the disjoint-row recurrence. The final $A,2B$ application is independently replayable using [the earlier checker and certificate](parts-odd-even-equivariant.md). None of these checks treats acceptance on a finite probe as a continuum selector.

---

AI-assisted research note, 8 December 2026. The proof has been independently cross-checked but not peer reviewed.
