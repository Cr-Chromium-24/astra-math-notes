# Hereditary density three suffices for six-colorability of finite planar unit-direction menus

Working theorem, 29 December 2026. Developed with GPT-6.2 Astra Ultra, two independent mathematical reviews of the complete proof chain; not externally peer reviewed.

For a finite set D of distinct unoriented actual planar unit directions, choose one unit vector on each axis. If for every subset F of D,

\[
  |F| \le 2\dim_{\mathbb Q}(\operatorname{span}_{\mathbb Q}F)+3,
\]

then D admits the GOOD torus certificate defined in the earlier paper and consequently an ordinary proper six-coloring of its Cayley graph and of every corresponding additive coset of the plane. In particular it colors any finite planar unit-distance graph with such an edge-direction menu. There is no bound on the cardinality of D. This does not settle unrestricted plane six-colorability: actual menus may violate the hereditary inequality.

The equivalent obstruction statement at the level of inclusion-minimal non-GOOD finite menus is that their total |D|−2 rank_Q(D) is at least four. For a general non-six-colorable finite graph one obtains a violating SUBMENU, not necessarily the inequality for its full direction list. GOOD suffices for ordinary colorability; the converse is not used. The new class need not all admit circle six-band characters.

## Proof chain
1. [Previous hereditary density-two theorem and minimal GOOD framework](six-colors-relation-rank-thirteen.md), including its explicit inherited prior Wang–Xue flatness input.
2. [Mixed binary–rational structural density at a minimal density-three obstruction](density-three-minimal-bad-mixed-series-structure.md): [review 1](density-three-minimal-bad-mixed-series-structure-cold1.md), [review 2](density-three-minimal-bad-mixed-series-structure-cold2.md).
3. [Full safe doubling, two loops and the m=2 palette](full-doubling-two-loop-sixband-palette.md): [review 1](full-doubling-two-loop-sixband-palette-cold1.md), [review 2](full-doubling-two-loop-sixband-palette-cold2.md). The [auxiliary quotient method](relation-four-arbitrary-band-and-two-bad-pair-counterexample.md) provides rational collapse; do not invoke the unmarked five-runner six-band result as a weighted three-band theorem.
4. [Odd fundamental support and paired/proper-span singleton exclusions](density-three-odd-support-and-full-block-reduction.md): [review 1](density-three-odd-support-and-full-block-reduction-cold1.md), [review 2](density-three-odd-support-and-full-block-reduction-cold2.md). Leaves precisely full-span all-singleton odd blocks.
5. [Half-menu, m=3 skew palette, modulo-six and three-root dispatch](density-three-halfmenu-modsix-and-three-root-dispatch.md): [review 1](density-three-halfmenu-modsix-and-three-root-dispatch-cold1.md), [review 2](density-three-halfmenu-modsix-and-three-root-dispatch-cold2.md).
6. [Final marked-three baseline and complete actual ternary list dispatch](density-three-complete-ternary-list-dispatch.md): [review 1](density-three-complete-ternary-list-dispatch-cold1.md), [review 2](density-three-complete-ternary-list-dispatch-cold2.md). This closes the full-span odd-block residual and thus proves the theorem, not merely an experimental check.

The earlier universal 27-direction and relation-rank-fifteen results are [here](twentyseven-directions-and-rank-fifteen.md); this new hereditary bound alone does not improve unconditional relation rank to sixteen. If a universal 28-direction GOOD theorem is established separately, then minimal non-GOOD size N≥29 together with N≤2s−4 would imply s≥17. No 28-direction theorem is claimed here.
