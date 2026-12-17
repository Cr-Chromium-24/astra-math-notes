# Elimination of the two-switch rows

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the hypotheses and notation of [the two-switch rows](three-shared-five-single-rows.md). We use one ordinary terminal sample, (T3) and (R4): no high edge shares four or more labels, and no four-site sends exact central-pair intervals to a three-shared high neighbor. No restriction is made on such emission from a five-site or across a two-shared edge. See [local rules](three-shared-active-entry.md) and the opening of [the sign lemma](three-shared-five-sign.md) for the exclusion of a high triangle containing a three-shared four–four edge.

## 1. A local single-private rule

If two adjacent four-sites \(X,F\) have lists \(ijhg,jgcd\) respectively and \(X\) activates **only** \(ih\), then \(F\) cannot activate a mixed pair (one of \(j,g\) and one of \(c,d\)). This rule needs no special switch hypotheses.

Suppose \(F\) mixed. At either common unit neighbor \(V\) of \(X,F\), both \(i,h\) must occur. For high \(V\) this follows from the three-shared four–four triangle exclusion and (T3): a four-site must have \(ihcd\), a five-site must omit one of \(j,g\), and a six-site is impossible. For low \(V\), first \(c,d\) cannot both occur. A bare \(cd\) would activate at \(F\). A third letter in \(j,g\) forces the other through at \(F\) on \(\Gamma_V\) against \(X\) by [triple coverage](prepared-triple-rule.md). A third letter in \(i,h\) must pass through \(V\) on \(\Gamma_F\) against \(X\), since \(cd\) cannot activate at \(F\). All are impossible. Now on \(\Gamma_X\) near \(V\) at most one exterior letter is possible. It cannot pass through against \(F\), so exact \(ih\) intervals approach, proving the assertion.

On \(\Gamma_V\) near \(X\), the letters \(j,g\) cover: a gap would force a common \(ih\) arc against \(V\) despite local nonrobustness at \(X\). Take exact \(jg\) continua approaching the mixed \(F\) by [mixed pinning, §1](mixed-activation-pinning.md). Project each sufficiently close continuum to the crossings of its points' circles near \(X\) on **both** circles \(\Gamma_V\). Each projection is constant by transverse strict straddling. The constants agree since a nondegenerate continuum cannot lie on two distinct unit circles. Thus the constant is \(X\), the unique nearby intersection. These continua give exact \(jg\) arcs of \(\Gamma_X\), contrary to the sole activation \(ih\). This proves the rule.

## 2. At a genuine switch

Fix a sufficiently small nonzero genuine switch parameter \(s_0\) of the two-switch rows, so
\[
 y=B_4(s_0),\quad S(y)=icdh,\qquad w=A_3(s_0).
\]
Both generic \(b=c,d\) occur arbitrarily near \(s_0\). Recall that all points on \(\Gamma_Y\) have at most three letters of \(Y\), and at generic nearby parameters
\[
 S(T_3)\subseteq \{j,i,b,\bar a\},\qquad S(T_4)\subseteq\{j,i,\bar b,a\}.
\]
A list in these bounds without \(j\) is the whole indicated central triple or an active pair at \(Y\), where only \(cd,hg\) and at most one of \(cg,dg\) can activate.

For \(a=h\), \(T_4\) must have \(j\) at all sufficiently close generic parameters. Otherwise along a sequence with fixed \(b\) we get \(i\bar b h\), since there is no active pair in this triple. At \(s_0\) it is retained with at most \(j\) extra. If low, triple coverage forces \(b\) through at \(y\) on \(\Gamma_{T_4(s_0)}\). If high, (R4) gives the same through-letter there since the sites share three. This is impossible against the transverse witnesses of \(b\) from \(cd\) active at \(y\).

If \(w\) has both \(h,g\), it has exactly \(ihgc\) by [the switch rule](three-shared-five-single-switch.md). Thus \(cg\) cannot activate at \(Y\), since it would persist at \(w\) alongside \(hg\). For \(b=c\) we then require \(j\) at \(T_3\) by the same reasoning: otherwise \(ic\bar a\) is retained at \(T_3(s_0)\), forcing \(a\) through at \(w\) against its activation witnesses. In particular \(a=h,b=c\) is impossible in this case, by adjacent disjointness of \(T_3,T_4\) at generic parameters.

## 3. Reduction to a fixed third slot

If \(a=h\) at all sufficiently close generic parameters, \(T_4\) has \(j\), so \(T_3\) lacks \(j\). Each choice of \(b\) gives \(ibg\) or \(bg\) at \(T_3\); at least one requires \(i\) since at most one of \(cg,dg\) activates. Thus \(T_3(s_0)\) has four central letters, impossible.

If both values of \(a\) occur cofinally, \(w\) has both. The patterns \((a,b)=(g,c),(h,d)\) both occur cofinally by §2. In the first, \(T_3\) has \(j\) and \(T_4\) has \(idg\) or \(dg\); in the second, \(T_4\) has \(j\) and \(T_3\) has \(idg\) or \(dg\). Thus at \(s_0\) both retain \(jdg\). They cannot both be high, since they would be four-sites sharing at least three on a high triangle with \(Y\). A low one is the triple \(jdg\); its complementary coverage at the other requires one of \(i,c,h\), at most one of which is present there. This forces a through-letter against \(Y\), impossible.

Thus \(a=g\) for all sufficiently close generic parameters. Choose sequences for the two values of \(b\) with fixed lists on each. Without \(j\), \(T_3\) must be \(ibh\), and \(T_4\) must be \(i\bar b g\) or \(\bar b g\). Neither slot can lack \(j\) for both choices, by the same four-central-letter test (at \(T_4\) use again the bound on \(cg,dg\)). By adjacent disjointness there is \(x\in\{c,d\}\) such that for \(b=x\) the third slot is \(ixh\) and the fourth has \(j\), whereas for \(b=\bar x\) the third has \(j\) and the fourth retains \(xg\). Consequently
\[
 K=T_3(s_0),\qquad S(K)=jixh,\qquad S(T_4(s_0))\supseteq jxg.
\]
The fourth slot here cannot retain \(i\) since this would give a three-shared four–four edge in the high triangle with \(Y,K\). Hence on the second sequence the fourth slot is exactly \(xg\), active at \(Y\).

## 4. The second slot

Take switches arbitrarily close to zero with the same \(x\), by finiteness. Thus \(B=T_3(0)=-C\) has \(jixh\) as well by closedness and (T3). Retain one such switch \(s_0\ne0\), sufficiently small. On both \(\Gamma_B,\Gamma_K\) near \(Y\) we have \(\bar x,g\) coverage by (R4). Both circles cross \(\Gamma_F\) transversely at \(Y\), where \(F=X-C=T_2(0)\).

**\(F\) lacks \(g\).** Indeed \(F\) already has \(cd\) by the two-switch rows. If it has \(g\) and is high, then \(F=jcdg\) by (T3) against \(Y\). It cannot be mixed relative to \(X\) by §1, and it has an activation by [four-site activation](three-shared-active-entry.md). Thus either \(cd\) or \(jg\) activates, so exact \(\bar xg\) continua approach \(F\) by mixed pinning §1. If low, \(F=cdg\) and the pair \(\bar xg\) is robust by the [prepared triple rule](prepared-triple-rule.md) since \(g\) has transverse witnesses \(Y,X\).

In either case project common \(\bar xg\) continua approaching \(F\) to the two covered circles at \(Y\), exactly as in §1. Their constant projections must equal \(Y\), so they give common arcs on \(\Gamma_Y\) approaching \(F\). In the high case these arcs are exact. In the low case no open interval near \(F\) can have \(cdg\) throughout: at generic small nonzero offsets \(T_2=cdg\) would exclude all three from \(B_2\), leaving the sole active pair \(ih\) by the central-only test at \(X\). This contradicts \(h,g\) coverage at \(A_2\), since \(T_2,B_2\) together exclude both. Thus the arcs admit exact \(\bar xg\) subintervals also in the low case. This is impossible since \(hg,xg\) already activate at \(Y\) and active degree is at most two.

Now choose the switch sufficiently close to zero that \(g\) is absent at \(T_2\) throughout a neighborhood of \(s_0\). At close generic offsets \(a=g\), hence \(A_2\) has \(h\). Consequently \(B_2\) must have \(c\) or \(d\), since otherwise the sole central pair \(ih\) would be required against \(X\). By the adjacent \(B_3\) it has \(b\). So \(T_2\) lacks \(b,h,g\), leaving at most \(i,\bar b,j\). Since \(i\bar b\) is not active at \(Y\), the letter \(j\) is compulsory. By closedness \(j\) holds throughout the neighborhood of \(T_2(s_0)\) on \(\Gamma_Y\), impossible against the transverse witness \(K=T_3(s_0)\). This completes the contradiction.