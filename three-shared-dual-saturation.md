# Saturated contacts and a one-way four–five edge

Working mathematical manuscript. Hand proof, not peer reviewed.

Use a six-hue sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). A list is by closed supports. High means at least four labels. A robust pair admits a common nondegenerate compact continuum in every neighborhood; an active pair at a site is a pair from its list which occurs as the exact list on an open interval of its unit circle.

## 1. Exact continua at a saturated letter

Let \(p\) have order \(m\ge4\) and \(i\in S(p)\) have \(m-3\) incident active pairs. Then for **each** of the two remaining labels \(u,v\) different from \(i\) and not paired actively with it, there are arbitrarily near nondegenerate compact continua with exact list \(iu\), respectively \(iv\), throughout.

Indeed, \(i\) has nonparallel witnesses by its activation. In a sufficiently small neighborhood allow only the center labels, with none of those incident active pairs robust there, by [contact tools, §1](equal-four-1-contacts.md). There are nonsingleton lists containing \(i\) but missing \(v\) arbitrarily near \(p\), else the one-piece supported interface with target \(v\) is prohibited by [ordinary preparation, §3](nonfull-edge-preparation.md). At each such list robust connectedness requires the edge \(iu\). Take a common continuum nearby avoiding \(v\). It can be shrunk to avoid all the active neighbors of \(i\): if one covered any current nondegenerate subcontinuum, that edge would be robust at each of its points, impossible by local absence. At a point avoiding that neighbor take a small closed ball still avoiding it and omitting part of the continuum. The component in the intersection through that point reaches the ball boundary, as in the contact tools. This gives the next nondegenerate subcontinuum. It remains to exchange \(u,v\). This is the saturated-letter version of [mixed activation pinning, §1](mixed-activation-pinning.md).

## 2. What one-way entry costs

Take the [dual-edge coordinates](three-shared-dual-sides.md):
\[
     O=0,\quad X=e_0,\qquad S(O)=ijkde,\quad S(X)=ijkq.
\]
The four-site \(X\) activates \(ij,kq\); on \(\Gamma_O\) at \(X\) the increasing side has exact \(ik\), the decreasing side carries \(q\). Suppose there is **no reverse entry**, i.e. no intervals of exact \(ij\) on \(\Gamma_X\) arbitrarily near \(O\).

Near \(O\) the letters \(d,e\) cover on \(\Gamma_X\), and \(i\) versus \(j,k\) are confined in the plane to opposite closed sides of this circle. In particular there is no exact \(ij\) point sufficiently near \(O\): it would have to lie on the circle and hence have \(d\) or \(e\). Thus **neither \(id\) nor \(ie\) is active at \(O\)**. Either would saturate \(i\) together with \(ik\), forcing an exact \(ij\) continuum by §1. More generally neither \(i\) nor \(j\) is saturated unless \(ij\) is active at \(O\). We have not inferred that activation at \(X\) prohibits activation of the same pair elsewhere on \(\Gamma_O\).

## 3. Common unit neighbors

Impose additionally that the edges from \(X,O\) to each high common unit neighbor have at most three shared labels; no bound at other edges is used. Write \(U=e_{60},V=e_{300}\) in degrees.

Near either point on \(\Gamma_O\), the decreasing side lacks \(q\), and the increasing side lacks \(i,k\). If the point retains \(i\), the decreasing side also lacks \(j\). Indeed the upward \(ik\) arm at \(X\) points strictly toward \(U\), away from \(V\), giving the respective closed radial restrictions at the two poles relative to \(X\). If a tested letter is absent at the pole it is absent nearby anyway. The \(q\) arm gives the reverse, and when both \(i,j\) are present, \(j\) has the reverse comparisons from \(i\) by the opposite \(i,j\) sectors at \(X\) (choose a \(kq\) radius not parallel to the tested direction; the \(i\) sector must agree with its upward arm whenever the tested point retains \(i\)). For \(U\) the decreasing side is inside the disk of \(X\), for \(V\) outside.

Every common neighbor \(Y\in\{U,V\}\) retains \(d\) or \(e\). Otherwise the [central-only test](three-shared-active-entry.md) on \(\Gamma_X\) near \(Y\) requires one active pair through: both could not approach \(Y\), by the four-label overlap bound. This is impossible against \(O\), which witnesses at least one member transversely.

If exactly one, say \(d\), occurs at \(Y\), then
\[
                        S(Y)\in\{dkq,\ dikq,\ djkq\}.
\]
Indeed the sole exterior \(d\) of \(X\) available there cannot pass against \(O\), so one of \(ij,kq\) occurs on cofinal exact intervals on \(\Gamma_X\). If \(ij\) occurs, \(Y\) retains \(i\), hence the \(j\) comparison just given is applicable. Also \(k\) cannot be present, since this would give \(ijkd\) shared with \(O\). On the decreasing side of \(\Gamma_O\) at \(Y\) only \(i,d\) are possible, both compulsory against \(O\), contrary to §2. Hence \(kq\) occurs. At most one more label besides \(dkq\) is possible by the overlap hypothesis.

In particular every **low** single-exterior neighbor \(dkq\) forces \(kd\) active at \(O\) by the decreasing side. Two low singles have the same exterior, since otherwise together with \(ik\) they force three activations incident to \(k\), impossible by activated degree. This is a restriction of the one-way case, not an exclusion of it.