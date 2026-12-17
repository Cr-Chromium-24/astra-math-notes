# A single mixed receiver forces four exact bare sites

Working mathematical manuscript. Hand proof, not peer reviewed.

Assume the [edge-type hypotheses](two-shared-edge-types.md), including (T) alone on high edges. Let
\[
 C=0,\quad X=e_0,\quad E=e_{60},\quad F=e_{300},\quad
 B=X+E,\quad D=X+F
\]
in degrees. Assume
\[
  S(C)=ijcd,\qquad S(X)=ijhg,
\]
with C dual on ij,cd and X mixed. Rename so ih activates at X.

**Claim.** Both E,F have cd and at most one of h,g. If X has only ih active, then
\[
                  S(E)=S(F)=cd,\qquad S(B)=S(D)=ih .
\]
In this latter case on \(\Gamma_E,\Gamma_F\) on both short punctured sides of X the only labels are j,g; this means a subset of that pair, not necessarily both.

## 1. The common tips

By the edge classification no high triangle meets this edge. As in its §1, each common tip carries an active pair of C and lacks at least one of h,g. If it carries ij its third letter is compulsory (otherwise ij goes through on \(\Gamma_C\) against X) and must be h: ijg would force h through at X against nonparallel h witnesses. The list ijh forces g through at X on the tip's circle. This is impossible if X is dual, and impossible at both tips together in any case, since g has a witness.

Suppose \(S(E)=ijh\); reflection covers the other case. Then X has only ih active, and F carries cd. The third letter at F cannot be i or j: complementary coverage at F would force the other through at C on \(\Gamma_F\) against X. Thus cd occurs on exact intervals of \(\Gamma_C\) arbitrarily near F, by the same exterior-free gap argument of [the unmixed test, §3](two-shared-unmixed-edges.md). By [private translation](two-shared-private-pairs.md) ih occurs on \(\Gamma_X\) arbitrarily near D, so D carries ih. But g through on \(\Gamma_E\) near X forces its required witness to be D, since the only possibilities are E and \(2X-E=D\) and E lacks g. Thus D has ihg. It cannot be high by (T) toward X, so has just ihg. Its complementary cover forces j through at X against C, impossible. This proves the first assertion, including the exclusion of i,j as extras at either cd tip.

## 2. No h at either tip in the single case

Assume now X activates just ih. The cofinal exact cd intervals at E and F translate respectively to ih intervals near B and D, so both translates retain ih.

If B lacks both c and d, the circle \(\Gamma_X\) near B has only central labels and therefore has ih through by uniqueness of activation and the central-pair rule. This excludes h at E, by the transverse displacement \(B-E=X\). If B has one of c,d, say c, then either it is an exact ihc triple or it is high with list ihcd: any additional label from X violates (T).

For the triple, \(\Gamma_B\) near E would force d through against C unless E has g, by complementary coverage. Hence again h is absent at E. For a high B, the edge X,B has only the shared activation ih at X. By the edge classification B is pure (a single pure center cannot meet a mixed one). It must activate cd privately: otherwise neither end has a private activation. At the low common tip E of X,B, the only possible private pair retained is cd. For clarity, if E lacks B's exteriors j,g here, the central-pair test gives cd on \(\Gamma_B\) near E; if E has g this g cannot be through against X, again giving cofinal cd arcs. Both cases are impossible. Indeed, at E the two supports c,d lie locally on opposite closed radial sides relative to C by duality, using an interior ij radius nonparallel to CE. Their common points must therefore lie on \(\Gamma_C\), not a nondegenerate subarc of the transverse \(\Gamma_B\).

The same argument interchanging c,d and reflecting the two tips proves h absent at E and F.

## 3. Excluding g

Write \(\sigma=+1\) if j near X lies on or outside \(\Gamma_C\), \(-1\) if it lies on or inside, in the local closed radial sense. This role and the opposite role of i follow from C's duality, using any interior cd activation radius nonparallel to CX.

Suppose E carries g. The exact triple cdg has complementary cover by i,j,h. Take an interior unit radius b of a cd interval at C near F. Its translate \(X+b\) has ih through. The point \(E+b\) lacks c,d by transversality at b, and i,h by transversality at \(X+b\), excluding the finitely many parallel choices. It is on \(\Gamma_E\), so also lacks g. It carries j. The derivative of \(E+e_t\) at \(t=300\) points at 30 degrees, strictly outward from C. Thus near F the cd intervals at C can occur only on the angular side of sign \(\sigma\). We conclude F has g as well: otherwise it has just cd, giving both sides.

At X any interior ih activation radius sufficiently close to \(e_{60}\) has a tangent sector near direction 150 if \(\sigma=+1\), or 330 if \(\sigma=-1\), strictly on the side where j is excluded. This sector also lacks i,h by bracketing against the activation arc, hence is pure g. In the first case its directions point strictly toward E (\(E-X=e_{120}\)), in the second strictly away. Nonstraddling therefore confines g near E to the closed interior of \(\Gamma_X\) in the first case and its closed exterior in the second.

On \(\Gamma_C\) near E the increasing tangent 150 points strictly out of \(\Gamma_X\). Thus on the angular side of sign \(\sigma\) at E, g is absent and exact cd holds (both compulsory against C). But F now also has g. Repeating the preceding translation test at \(F+b\) for b near E requires j there. The derivative at 60 points at 150, strictly **inward** relative to C, so the allowable angular side at E is \(-\sigma\), a contradiction. Reflection rules out g at either tip.

Finally both tips are bare, so B,D carry ih throughout nearby \(\Gamma_X\) intervals. Neither translate can have c,d by §2 now that the corresponding tip lacks g. Neither can have g by the ihg triple test of §1. A third j would force g through at X on the translate's circle, yet the unique possible opposite witness would be the other tip, which lacks g. Thus B,D are bare. The two simultaneous transverse exclusions at \(E+b\) near X in the preceding proof leave just j,g on the punctured arc there; similarly at \(F+b\).

*Independently checked AI-assisted working proof; not peer reviewed.*
