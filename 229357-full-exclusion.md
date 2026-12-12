# A cycle through 1 excludes the fifteen-face profile 229357

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** An ordinary proper six-label coloring of the real or real-algebraic plane must use at least one of
$
                             124,\quad134,\quad256,\quad356,\quad456
$
on unit equilateral triangles. The corresponding measurable weak avoidance is also impossible. The allowed list is mask $229357$ with triples indexed lexicographically from bit zero. It has fifteen faces and seven doubled blocks.

This is a companion to [the profile 131065 proof](131065-full-exclusion.md). Here a **single** cycle through a specified hue suffices: no two-center separation, or even the two-distinct-points theorem, is needed. The [standalone verifier](verify_229357_full_exclusion.js) implements the following specialization.

Apply [ordinary transfer](universal-six-palette-transfer.md) where needed, then [dense opening](universal-profile-preserving-dense-open.md); an explicit [certificate row](verify_universal_profile_preserving_dense_open.py) exists for $229357$. By [the every-hue theorem](every-hue-robust-cycle.md), choose $w$ where a local robust cycle uses hue $1$.

Use the states and two-direction tests of [131065, §2](131065-full-exclusion.md). The common-star and bipartite-link tests now give no triple-support continuum and the upper graph
$
                    H=\{12,13,14,25,26,35,36,45,46,56\}.
$
The binary probes are $124\mid356$ and $134\mid256$. For each, test distinct ternary signs of the two slot lists when the root support is mixed, and require coverage of both pure signs across the center's row set. There are 278 states, of which 75 are cyclic. Just 34 have two neighbors of $1$ connected after deleting $1$, the required cycle test.

For a seed $t$ among these 34 put $M_t=\bigcap_{(x,y)\in R_t}(x\cup y)$, as before. The first-slot marks $x\cap M_t$ are always exactly $14$ and its complement in $M_t$. Here the latter mark **may be empty**. This causes no change in the switch argument: on dense open angular charts the two marks alternate at every angular shift by $\pi/3$ because the slots are disjoint and together contain $M_t$. Both angular classes are nonempty even if one of the marks is the empty set. At a common limit, the six hexad sites all support $M_t$, which contains at least $1,4$.

For each site retain candidate states $u$ with $M_t\subseteq S_u$, with a fitting first slot of $R_t$ for each of the two marks (including the empty mark when applicable), and with a first slot of $R_u$ fitting $t$. The candidate filter tests the two marks separately; no literal is inferred from an empty mark. As in [the directed reciprocal test](245693-full-exclusion.md), on any neighboring pair $q,r$ in states $u,v$, consider ordered rows in the same two absolute directions at $q,w,r$ obtained by a small common rotation of $w-q,r-q$. Keep $(x,y)\in R_u$ fitting $t,v$ respectively and admitting two other rows with pairwise disjoint lists in each column. The retained family must be nonempty and satisfy
$
                     (S_t\cup M_t)\cap\bigcap y=\varnothing .
$
Indeed dense simultaneous offsets give transverse translated unit edges, and a common hue in the indicated intersection would give a through-$r$ arc with a transverse same-hue unit witness at $w$ or at the other hexad neighbor of $r$. Require the same test in reverse.

Across the 34 seeds there are 15,016 ordered candidate pairs. **None passes in both directions**, contrary to the actual adjacent states of the hexad. This excludes the allowed list.

The verifier also checks canonical orbit size 180 and noncontainment in the same named downsets as for $131065$, including a separate comparison with $131065$ itself. It does not give a universal sixteen-face bound.
