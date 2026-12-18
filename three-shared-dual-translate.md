# The opposite diagonal at a double tip

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the [ordinary terminal setting, (T3),(R4) and radial split](three-shared-dual-split.md) at
\[
 O=0,\quad X=e_0,\qquad S(O)=ijkde,\quad S(X)=ijkq,
\]
with \(ij,kq\) active at \(X\), i.e. each occurs as the exact list on an open interval of \(\Gamma_X\). Angles are in degrees. Write \(Y=e_{60}\) or \(e_{300}\) for a double tip, meaning \(d,e\in S(Y)\), and \(W=X+Y\).

**Claim.** For exactly one of \(P=ij,kq\), exact \(P\) intervals approach \(W\) on \(\Gamma_X\). There
\[
             P\subseteq S(W)\subseteq P+\{a\},
                    \qquad a\in\{d,e\}.
\]
At \(Y\) neither member of \(P\) occurs, and \(i\) never occurs. If \(Y\) is bare \(de\), then \(W\) is bare \(P\).

## 1. Lists and low order

The point \(Y\) is low and exact \(de\) intervals approach it on \(\Gamma_O\), by the high-triangle theorem and [radial split, §2](three-shared-dual-split.md). Translate by \(X\): on their images \(d,e\) are barred by transversality, so [the four-site central-only test](three-shared-active-entry.md) gives the asserted approach of \(P\). Two choices would give four shared letters with \(X\). Moreover \(P\) is robust at \(W\) by its accumulating arcs.

If \(W\) were high, the high-limit comparison for a four-site emitter gives \(S(W)=P+de\). At \(X\) the edge is pure and dual; thus \(W\) would have to be mixed by [radial split, §1](three-shared-dual-split.md), since a pure \(W\) would have to activate its shared pair \(P\), contrary to robustness. A low common tip cannot have the private pair \(de\) of a mixed site by the [direct common-tip test, §1](two-shared-unmixed-edges.md). Indeed, bare \(de\) would activate there at \(W\); an extra from \(P\) at \(Y\) would force the other through at \(W\) on \(\Gamma_Y\) against \(X\) by complementary coverage; and an extra from the opposite diagonal would be compulsory through \(Y\) on \(\Gamma_W\) against \(X\), since \(de\) cannot activate at \(W\). Thus \(W\) is low.

If it has a third member of \(S(X)\), [complementary coverage](prepared-triple-rule.md) of \(\Gamma_W\) forces the remaining member through \(X\), impossible since all four letters of \(X\) have nonparallel activation witnesses. Thus any extra at \(W\) is \(d\) or \(e\). If bare, the pair passes through on \(\Gamma_X\) and excludes its members at \(Y\). If \(W=P+a\), its complementary coverage at \(Y\) requires the other of \(d,e\), or one of the diagonal opposite to \(P\). The former cannot be compulsory through \(Y\) against \(O\). Thus \(Y\) must have an extra from that opposite diagonal, proving both the \(P\) exclusion and the bare assertion.

Finally \(Y=ide\) would require \(j,k\) coverage on \(\Gamma_Y\) near \(O\). Both are confined to the same closed side of \(\Gamma_X\), by [the dual sides](three-shared-dual-sides.md), impossible by transversality. This proves the claim.

## 2. With one single tip

If the other common tip \(Z=X-Y\) has only one of \(d,e\), its list is \(kq\) and that letter. Exact \(kq\) intervals approach \(Z\) on \(\Gamma_X\), by [one-way saturation, §3](three-shared-dual-saturation.md). Here \(Z,W\) are antipodes on \(\Gamma_X\), so \(P=kq\).

To recall the antipodal argument, at \(X\) every member of either diagonal has a true open sector, and the two members of one diagonal have opposite strict comparisons toward any specified rim point by choosing an interior activation radius of the other diagonal nonparallel to that point's radius. Thus if \(P=ij\), there is a letter from \(ij\) with an actual arm pointing strictly toward \(W\) from \(X\), and a letter from \(kq\) with an arm pointing strictly toward \(Z\). Take a nondegenerate common continuum through \(X\) in these two letters, supplied by [the true cross rule, §1](two-shared-dual-entry.md). For each of its two letters the attached component through \(X\) has points strictly closer than one to the respective witness by the initial sector comparisons. Hence it cannot contain points strictly farther than one from either witness by nonstraddling. The entire continuum lies in the two closed disks centered at \(W,Z\), whose intersection is only \(X\). This proves the impossibility and uses no reciprocal entry assumption.

In particular the only double-tip lists opposite a single are \(de\) and \(dej\).

*AI-assisted research (GPT-6.2/6.3 Astra), independently checked; not peer reviewed. This is a local result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), not a proof of the plane’s chromatic number.*
