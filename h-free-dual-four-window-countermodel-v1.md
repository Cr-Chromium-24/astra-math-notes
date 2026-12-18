# A proper four-window model of the h-free dual pole

This is a countermodel to a **local implication**, not to a statement about terminal full-plane samples. It realizes the exact overlap-one centers \(P=cde\), \(R=cfg\), the \(h\)-free four-pole \(Y=defg\), and the other pole \(Z=h\), with actual dual contacts, actual closed diagonal arcs confined to \(\Gamma_Y\), and genuine \(c\)-polarity failure on an arc marked at \(R\). There is no additional high point in any of the four windows. In particular these local data, even with exact-triple exterior coverage at every exact triple in the windows, do not force another high vertex. A global extension or the exclusion of such an extension is not supplied.

A relative proper sample on an open set \(V\) means disjoint relatively open genuine hues, dense in union in \(V\), with no same-genuine-hue unit pair anywhere in \(V\). Supports are relative closures. All witnesses, arcs and continua below are actual points or sets in \(V\). In particular properness includes comparisons **between** windows, not only separate charts.

## 1. Windows and palettes

Write \(e_\theta=(\cos\theta,\sin\theta)\), using radians, and fix
\[
 Y=0,\qquad P=e_0,\qquad R=e_{\pi/3},\qquad Z=P+R.
\]
Take disjoint sufficiently small windows about these points, of diameters less than one. The windows at \(Y,P,Z\) are disks; the following coordinates supply the window at \(R\). All window radii may be bounded above by one common arbitrarily small \(\rho>0\).

In the \(Y\)-window, away from \(Y\), compare \(|y\cdot P|\) with \(|y\cdot R|\). If the first is strictly larger, use \(d\) or \(e\) according as \(y\cdot P>0\) or \(<0\). If the second is strictly larger, use \(f\) or \(g\) according as \(y\cdot R>0\) or \(<0\). Equality lines are boundaries, not genuine colors. These are four open sectors; their common cross contacts on the equality rays are actual, and all four closures contain \(Y\). No other point of the window has more than two hues. Use genuine \(h\) throughout the \(Z\)-window.

In the \(P\)-window, choose \(\alpha_n=a\,4^{-n}>0\) for \(n\ge1\), with \(a\) sufficiently small, and put \(p_n=e_{\alpha_n}\) on \(\Gamma_Y\). Take pairwise disjoint tiny open disks \(D_n\) about \(p_n\) with disjoint closures in this window, tending only to \(P\). The genuine \(c\)-set is \(\bigcup_n D_n\). Its relative closure is that union of closed disks and \(P\). Off that closure, use \(d\) on \(\{|x|<1\}\) and \(e\) on \(\{|x|>1\}\).

For \(x\) near \(R\) there is a smooth small parameter \(\tau(x)\) determined by
\[
        |x-e_{\tau(x)}|^2=1,\qquad \tau(R)=0.
\]
Indeed the derivative with respect to \(t\) of \(|x-e_t|^2-1\) is \(-2x\cdot e_t'\), uniformly at most \(-k<0\) for some fixed \(k\) on sufficiently small windows and ranges of \(t\), since its value at \((R,0)\) is \(-\sqrt3\). The level \(\tau=0\) is the short \(\Gamma_P\) arc at \(R\). The functions \((\tau,\xi)\), with \(\xi(x)=|x|^2-1\), give local coordinates: their gradients at \(R\) are nonzero and parallel respectively to \(R-P\) and \(R\), which are not parallel. Use for the \(R\)-window the inverse image of a sufficiently small open coordinate rectangle about \((0,0)\). On its part of \(\Gamma_Y\), the identity \(\tau(e_\beta)=\beta-\pi/3\) holds.

Set \(\delta_n=\alpha_n/10\) and \(J_n=(\alpha_{n+1}+2\delta_{n+1},\,\alpha_n-2\delta_n)\). Take \(a\) small enough that these levels are in the coordinate rectangle. The intervals are nonempty and every closed \(J_n\) misses each \((\alpha_m-\delta_m,\alpha_m+\delta_m)\). In the \(R\)-window the genuine \(c\)-set is the union of the open strips \(\tau\in J_n\), whose relative closure consists of \(\tau\in\overline J_n\) and \(\tau=0\). Off this closure, use \(f\) on \(\xi<0\) and \(g\) on \(\xi>0\). All four prescriptions have dense union in their windows: omitted boundaries are pieces of the stated sector lines, circles, disk boundaries, and smooth coordinate-level curves accumulating only on the stated limit curves or point.

## 2. Certification of properness

The local hue sets share only these hues across windows: \(d,e\) between \(Y,P\); \(f,g\) between \(Y,R\); \(c\) between \(P,R\). The \(Z\)-window's \(h\) shares none. There are no unit pairs within a window by its diameter.

There is \(b>0\) with \(\max(|v\cdot P|,|v\cdot R|)\ge b|v|\) for all \(v\), by compactness and nonparallelism. Thus if a small genuine \(y\) has hue \(d\), every \(x\) in the \(P\)-window has \(y\cdot x\ge (b-\rho)|y|\). For genuine \(d\) there, \(|x|<1\), so \(|x-y|^2=|x|^2-2y\cdot x+|y|^2<1\) by shrinking \(\rho\). For \(e\) the signs reverse, and \(|x-y|>1\). The \(f,g\) checks at \(R\) are identical.

For \(c\), the derivative bound gives
\[
 \bigl||x-p_m|^2-1\bigr|\ge k|\tau(x)-\alpha_m|\qquad(x\text{ near }R)
\]
and the sign is that of \(\tau(x)-\alpha_m\). Disturbing \(p_m\) within its closed disk changes squared distance by at most \(M\,\operatorname{rad}(D_m)\) for one fixed finite \(M\) on the windows. Choose the radii so that \(M\,\operatorname{rad}(D_m)<k\delta_m/2\), and so that any point of \(\overline D_m\) on \(\Gamma_Y\) has angular parameter within \(\delta_m/2\) of \(\alpha_m\). Hence the strict comparison sign to **every** point of \(\overline D_m\) is fixed for any \(x\) in a closed strip (also for \(\tau=0\)), since the strip stays at least \(\delta_m\) away from the relevant anchor level. This proves properness of all genuine \(c\) pairs across windows.

## 3. Actual arcs, anchors and exterior coverage

On \(\Gamma_Y\) near \(P\) there are cofinal open exact \(de\) gaps between the disks, and near \(R\) there are cofinal open exact \(fg\) gaps between the stripes. Thus \(Y\) is genuinely dual-active (exact lists on nondegenerate arcs), and its four hues are witnessed by \(P\) and \(R\). The shared closed \(de\)-support near \(P\) and \(fg\)-support near \(R\) really lie on \(\Gamma_Y\), by the inside/outside definitions. Both are robust at the respective centers. At \(P\) the disks also have true \(cd\) and \(ce\) boundary pieces on the two sides, cofinal at \(P\); analogously \(cf,cg\) at \(R\). Triple points occur where the disk or stripe boundary crosses the circle and have robust contacts for every pair. The limiting points \(P,R\) have the entire advertised triples. Elsewhere in their windows all lists are subsets of their respective triples, so only \(Y\) is high.

The actual \(\tau=0\) arc through \(R\) belongs to \(F_c\). Its short negative-\(\xi\) side is exact \(cf\), its short positive-\(\xi\) side exact \(cg\): limits from \(\tau<0\) supply the appropriate exterior letter. For a fixed \(q\) on either short punctured side, use genuine \(q_n\) in the middle level of \(J_n\) at \(\xi=\xi(q)\). The two genuine anchors \(p_n,p_{n+1}\) give distances on opposite strict sides of one to the **same** \(q_n\), since \(\alpha_{n+1}<\tau(q_n)<\alpha_n\). This certifies local polarity failure at \(P,q\), also at every other nearby point of the limiting \(\tau=0\) arc, including \(R\). Each such strip connects its \(q_n\) to a true \(cfg\) boundary marker at \(\xi=0\) in its closure, converging to \(R\); hence the model includes actual strip-to-marker continua, not a synthetic mark with no related component.

Every exact triple in the four windows obeys its exterior coverage at **all** points of its unit circle that belong to the window union. To verify this, any exact triple near \(P\) or \(R\) lies on \(\Gamma_Y\). In the \(Y\)-window, a point \(y\) unit from any such center \(w\) satisfies \(y\cdot w=|y|^2/2\). If \(w\) is near \(P\) this gives \(|y\cdot P|\le (\rho+|y|/2)|y|<b|y|\), so the \(R\)-score wins and an exterior \(f\) or \(g\) is present; if \(w\) is near \(R\), the \(P\)-score wins instead. The center \(Y\) itself belongs to both relevant exterior supports. The \(Z\)-window is \(h\), an exterior in both cases. The own window cannot meet a unit circle.

For the remaining cross-window tests, an exact triple \(w\) in the \(P\)-window is \(P\) or a point in \(\partial D_m\cap\Gamma_Y\). Its \(\Gamma_w\) in the \(R\)-window has constant level \(\tau=\arg w\). At level zero, \(f\) or \(g\) is present by closure from \(\tau<0\); for the other centers the level lies within \(\delta_m/2\) of \(\alpha_m\) and is away from all closed \(c\) stripes, so again \(f\) or \(g\) is present. An exact triple \(w\) in the \(R\)-window is \(R\) or a stripe boundary point on \(\Gamma_Y\). The strict estimates of §2 show its \(\Gamma_w\) misses every closed \(c\)-disk in the \(P\)-window, and misses \(P\) as well unless \(\tau(w)=0\). Thus \(d\) or \(e\) is present (at \(P\) both are). This completes the exact-triple coverage check. The actual split exterior arms at \(Y\) on \(\Gamma_P,\Gamma_R\) are included in the \(Y\)-window comparison.

## 4. Exact limitation of this obstruction

The model satisfies properness, the genuine local exception and cofinal related triple marks, all relative exact-triple exterior covers, the dual activations and the true diagonal common supports on \(\Gamma_Y\). It therefore blocks any argument deducing a second high site **within these windows from those data alone**. It does not prove a global extension, any higher-rank no-edit property for a global extension, or that a high vertex cannot be forced by a specified additional remote witness or by the global continuation of a component beyond the windows. The other multiple-exterior patterns, particularly high poles retaining \(h\), are not modeled or classified here.

AI-assisted research note, independently checked and not peer reviewed. Part of the [planar unit-distance six-color project](https://www.erdosproblems.com/508).
