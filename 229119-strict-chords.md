# Strict chromatic chords for 229119

Work in the relabeling and sample of [the projected start](229119-projected-start.md). Put \(\mathcal E=\{12,13,14,15,23,24,25,34\}\) and \(Z_*=\bigcup_{A\in\mathcal E} Z_A\), where \(Z_A\) means that the robust edge \(A\) lies on a simple cycle.

**Proposition.**
1. For \(A=12,13,23,34\) no \(p\in Z_A\) has a unit neighbor \(q\) in both of the single-hue components of \(p\) of the labels of \(A\).
2. For any \(t\in Z_*\) with an active exact slot \(A\in\mathcal E\), suppose that at least one of the two hue components of \(A\) through \(t\) is nontrivial. The common component containing the active arc is a closed arc of width **strictly below** 60 degrees, and its two ends belong to \(Z_A\).

The [literal-pair theorem](one-component-literal-pair.md) gives all but strictness in assertion 2, since none of these pairs can belong to a triple continuum. The proposition therefore applies to [all the forced activation alternatives](229119-signed-activation.md).

## 1. Two forced hues

Every point of \(Z_*\) has witnesses in \(1234\). For the hub cycles this is [the projected start, §1](229119-projected-start.md). For a cycle through \(34\), the same common-star argument for missing 1 or 2 works on the edge \(34\) itself. For missing 3, use the second edge at 4: with remaining label 1 or 2 it has only one common guard neighbor, with 5 it has none, and if this edge is \(46\) its completing choices avoiding 3 consist only of \(12\). For missing 4 use the second edge at 3; for \(36\) the choices avoiding 4 are \(12\) only. Thus the identical angular word and avoidance tests from [the signed activation proof, §1](229119-signed-activation.md) apply at every point of \(Z_*\), without needing either its ports or its cone tests.

Suppose \(p,q\) are as in assertion 1. Interchanging \(1,2\) if necessary, the residual palettes are
\[
\begin{array}{c|c|c}
 A&\text{palettes outside }A&\text{forced hues}\\ \hline
 12&345,356&35\\
 13&245,246&24\\
 34&125,126&12
\end{array}
\]
Normalize \(p=0,q=e(0)\), \(e(t)=(\cos t,\sin t)\) in degrees. By [two-palette crescents, §§1–2](241663-crescent.md), the two forced hues occupy, in some order \(c,d\), the lower and upper sectors at \(p\):
\[
 X:(210+\alpha,270+\alpha),\qquad
 Z:(90-\alpha,150-\alpha),\qquad
 \alpha=\arcsin(r/2),\quad 0<r<1 .
\]
At \(q\) they occupy the opposite vertical sectors in reflected horizontal coordinates, since two parallel-translated same-hue unit arcs with equal absolute bearings would give transverse unit contact. Both labels are supported at \(p\). Use slots at bearings \(t+60i\), \(0<t<60\). As in [the bridge, §5](98303-bridge.md), only slots 4 and 0 carry \(c\), and only 1 and 5 carry \(d\), on **every** generic chart. For clarity, the slot 4 arc is in the closure of \(X\), and the slot 0 arc is in the closure of the upper sector at \(q\). The adjacent slots miss \(c\) by transversality. Slot 2 misses \(c\) by nonstraddling on the connected sector at \(p\): rays near \(210,270\) have opposite strict projections on any such bearing. Reflect vertically for \(d\). The two remaining slots 2 and 3 carry the other two residual labels, one each, by the two collars in the crescent proof.

[The verifier](verify-229119-strict-chords.js) tries both orders of \(c,d\) and every connected graph at \(p\) having \(A\) on a simple cycle. In all six cases, retaining only words with these properties gives **no** graph passing the family avoidance test. No assumption on a cycle at \(q\) is needed. This proves assertion 1 and strictness there.

## 2. One forced hue

For \(A=14,15\) the single forced hue \(c\) in the remaining palettes is respectively 3 or 2. The cases \(24,25\) follow by symmetry. Suppose the closed seam of assertion 2 has width 60. Again take \(p=0,\ q=e(0)\) as its ends. The single-role crescent argument of [the bridge, §5](98303-bridge.md) gives the same two slots 4 and 0 for \(c\) only, in local bearings at each endpoint after reflection if needed to put the lower \(c\) sector at \(p\); it uses only that this label occurs in every residual palette. The local bearings at \(q\) are rotated by 180 degrees. Taking \(p,q\) in reverse order if needed and rotating, we may keep these conditions and put the seam center at \(t=e(60)\).

Use the same **absolute** angular parameters at \(p,q,t\). In absolute slot 4 the center has the pair \(A\), and neither endpoint slot has either label, on simultaneous generic bearings. Equivalently at \(q\) this exclusion is on its local slot 1. This follows simply by equal-bearing transverse contact; it is included before the family test.

Test all oriented words at \(p,q\) retaining these conditions throughout and imposing family avoidance at each end separately. At \(t\) allow all the \(Z_*\) words with both labels at \(t\) and exact \(A\) in absolute slot 4. For each of the six positions the three lists at that position must be pairwise disjoint, and every choice in two lists must have some allowed completion in the third. Indeed the three positions are an equilateral triangle translated by the common bearing. Approaching the first position genuinely in the chosen hue, solve the unit contact on the second arc using transversality, avoiding the finitely many parallels. A small translation gives the second chosen hue while retaining the first. Finish the triangle and translate once more into a genuine third hue within the prescribed list, possible by openness and density.

Counting distinct oriented words gives
\[
\begin{array}{c|r|r|r|r}
 A&p&q&t&\text{compatible triples}\\ \hline
 14&171&227&640&0\\
 15&189&173&504&32
\end{array}
\]
For all 32 remaining triples, the slots of \(p\) contain 3 exactly at odd indices, those of \(q\) exactly at even indices; moreover slots 1 at \(p\) and 0 at \(q\) are both singletons \(3\). The membership pattern holds on a dense set of simultaneous generic offsets, hence gives an alternating mark at both sites. The singleton slots imply that neither site supports 3. By [reciprocal switches](reciprocal-switch-single-hue.md) neither equilateral apex can have any 3 witness. But \(t\) is such an apex and has a 3 witness by §1. This contradiction completes the proof.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
