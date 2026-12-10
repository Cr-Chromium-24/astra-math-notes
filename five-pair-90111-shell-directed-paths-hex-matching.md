# At most four active pins on a true 90111 guard shell

This note strengthens the 90111 same-profile dense-open shell argument. Let \(O_i,F_i\) be the genuine pure opens and their closures in the dense-open sample, \(C\) the \(F_1\) component containing a true guard \(x\in O_1\), and \(B_C=C\cap F_2\cap F_3\cap(F_4\cup F_5\cup F_6)\). An **active pin at \(x\)** is a point \(y\in S(x,1)\) obtained from shrinking opposite genuine \(O_2,O_3\) neighbor gaps with limiting center \(x\). The shrinking-gap definition and finite cusp pairs are those of the [short-arc and finite pinning theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/five-pair-90111-short-arc-alternation-veto.md). Every direct support switch 2↔3 within a shell arc covered by \(F_2\cup F_3\) is active, by the two tangent approximants and exact common unit-center construction in the [outsider-window note](five-pair-90111-every-true-guard-has-outsider-window.md). This does not identify all mere common support points as active.

**Conclusions.** For every true guard \(x\), the active sites give disjoint directed paths on \(B_C\) and there are at most four active sites on its unit shell. Every open shell arc of width \(>180^\circ\) meets the open outsider region \(W=\mathbb R^2\setminus(F_1\cup F_2\cup F_3)\). On a relatively conull open dense subset of \(O_1\), every shell arc of width \(>60^\circ\) meets \(W\). These are scope-limited 90111 structural statements, not exclusion of that profile; they do not imply a single outsider window of uniform width.

## 1. Port directions and acyclicity

For each active y, its unique pin pair \(p,q\in B_C\) are the two branches from the local short-arc theorem. By §1 of the [signed-pins note](five-pair-90111-unique-pins-signed-components.md), the true guard \(x\) lies in the interior of their shorter arc on \(S(y,1)\), of width at most \(60^\circ\). Put \(\theta=\arg(y-x)\), \(\phi_p=\arg(p-x)\), and \(\alpha_p=\arccos(|p-x|/2)\), with analogous notation for q. Label minus and plus branches so
\[
 \phi_p=\theta-\alpha_p,\qquad \phi_q=\theta+\alpha_q\pmod{360^\circ}.
\]
Draw the directed edge \(p\to q\) for this active site. Every cusp has at most one outgoing port \(\phi_p+\alpha_p\) and at most one incoming port \(\phi_p-\alpha_p\); different y give different outgoing ports at a chosen p, and likewise for incoming. The two cusps are distinct, neither is the genuinely open guard, and \(\alpha_p,\alpha_q<90^\circ\). The two central arc lengths at y from x to the cusps sum to \(360^\circ-2(\alpha_p+\alpha_q)\) and are bounded in sum by \(60^\circ\). Hence each directed edge advances the cusp arguments about x by
\[
 \phi_q-\phi_p\equiv\alpha_p+\alpha_q\pmod{360^\circ},\qquad
 150^\circ\le\alpha_p+\alpha_q<180^\circ.
\]
The [global cone bound](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/guard-global-cone-six-contacts.md) gives \(|B_C|\le6\). A directed cycle of length \(k\le6\) would require a multiple of \(360^\circ\) in \([150k,180k)\): for \(k=1,2,3,4,5,6\) these are \([150,180),[300,360),[450,540),[600,720),[750,900),[900,1080)\), all impossible. Thus the directed graph consists of paths and isolated cusp vertices, and has at most five edges. Five edges would require all six cusps in one spanning path.

## 2. No three disjoint active pairs

Three disjoint active pairs would use six distinct points of \(B_C\). They exhaust the global outsider-contact budget, so the **equality clause** of the global cone theorem gives a regular hexagon as \(\operatorname{conv}(C)\), whose vertices are those six cusps. No polygonality of the actual frontier is inferred. With hexagon center \(o\) and circumradius \(R\), \(0<R\le1/2\) by the diameter bound. Also \(x\) belongs to the interior of this convex hull: a small genuine hue-1 ball centered at \(x\) is a connected subset of \(F_1\) and hence in \(C\). In particular \(|x-o|<R\).

An active pair \(p,q\) cannot be adjacent hull vertices. Here is the exact prior input and its use. The **broad unlike-wall rectangle conclusion**, §5 of the signed-pins note, gives an additional four-way contact \(r\in B_C\) with \(|r-y|<1\) (two narrow pinned cusps are already on \(S(y,1)\); the broader-inside contact is distinct and cannot also lie on that circle by the no-three-outsiders unit-circle lemma). Put the chord \(pq\) on the horizontal axis, endpoints \((\pm a,0)\) with \(0<a\le1/2\), and \(y=(0,-\sqrt{1-a^2})=(0,-h)\). At any point \((u,w)\) of the disk with \(w>0\), the dot product between secants to p and q is \(u^2+w^2-a^2\le-2hw\), while the absolute cross product is \(2aw\). Their angle is thus at least \(\pi-\arcsin a\ge150^\circ\); at a nonendpoint on the chord inside the disk it is \(\pi\). The global cone of aperture at most \(120^\circ\) at r excludes both possibilities. Hence r is strictly on the side of the line \(pq\) containing y. Since x is in the interior of the short arc on \(S(y,1)\), x is strictly on the opposite side. The line cannot support \(C\), excluding an adjacent hull pair. This is exactly the nonadjacency consequence of that signed-pins lemma.

Label hex vertices cyclically \(0,\ldots,5\). A nonadjacent pair is a diameter or a skip-one chord. Skip-one preserves index parity and a diameter reverses it. As each parity class has size three, any perfect matching of nonadjacent pairs has either one or three diameters.

- **One diameter.** Rotate labels so it is \(0\)--\(3\). The other two pairs must be \(1\)--\(5\) and \(2\)--\(4\), with opposing outward chord normals. Each chord is at offset \(R/2\) from o in its own outward normal direction. The short arc of a unit circle through these endpoints is within normal distance \(1-\sqrt{1-3R^2/4}\) of the chord line, since its chord has length \(\sqrt3 R\). This sagitta is strictly below \(R/2\) for \(0<R<1\): squaring \(\sqrt{1-3R^2/4}>1-R/2\) reduces to \(R-R^2>0\). Thus x would have strictly positive projection from o along each of two opposite normals, impossible.
- **Three diameters.** For diameter endpoints \(o\pm R e\), either unit circle center is \(o\pm\sqrt{1-R^2}\,e^\perp\). Its unit distance to x entails
\[
  |(x-o)\cdot e^\perp|=\frac{R^2-|x-o|^2}{2\sqrt{1-R^2}}>0.
\]
The three absolute projections onto diameter normals would all equal the same positive number. Orient these three normals at \(0^\circ,60^\circ,120^\circ\) relative to the first; the middle one equals the sum of the outer two. A sum of two numbers each of absolute value \(s>0\) is \(-2s,0,2s\), never of absolute value s. Impossible.

Hence no three active pairs can be disjoint. In particular five active sites would give a spanning directed path (§1); its edges numbered 1,3,5 are three disjoint active pairs, contradiction. Thus the uniform bound is four.

## 3. Outsider spread

If a covered open arc were wider than \(180^\circ\), choose a compact subarc also of width \(>180^\circ\) contained in it. The no-bi-orientation radial-secants lemma makes \(F_2\cap F_3\) on the shell finite, so the subarc splits into maximal hue-2 or hue-3 support arcs as in the [outsider-window argument](five-pair-90111-every-true-guard-has-outsider-window.md). Each monochromatic piece has width at most \(60^\circ\), since every connected set in one support has diameter at most one (a nearby actual open same-hue point would otherwise strictly straddle it). Thus at least three internal switches occur. Choose three consecutive ones. Their pairwise shorter separations are at most \(120^\circ\), so no cusp is shared: the two possible sites on \(S(x,1)\cap S(p,1)\) for a single cusp p have shorter separation \(2\arccos(|p-x|/2)>120^\circ\), using \(0<|p-x|<1\) from genuine guard noncontact with its connected component. The switches would therefore give three disjoint active pairs, already excluded above.

Finally each component \(C\) meeting \(O_1\) has a finite pin set \(P_C\), and an active center is on \(\bigcup_{y\in P_C}S(y,1)\). Delete this finite union from \(O_1\cap C\). Such \(O_1\cap C\) pieces are relatively open (any genuine guard contains a ball in its component) and countably many; the remaining centers form a relatively open dense conull subset of \(O_1\). No active switch is possible on these shells, so the same monochromatic diameter argument already forces W on every arc wider than \(60^\circ\).

---

AI-assisted research note developed with GPT-6.2 Astra. The arguments were cross-checked independently but have not been peer reviewed. No conclusion about six-colorability of the entire plane is claimed.
