# Mixed neighbors of a five-site: one dual end already forces entry

Working mathematical manuscript. Hand proof, not peer reviewed.

**Theorem.** In an [ordinary terminal sample, §2](nonfull-edge-preparation.md), assume every high edge has at most three labels in common. Suppose a unit triangle has a five-site and two four-sites sharing two labels with one another. Each four-site activates a pair consisting of one of those shared labels and a private one, and **at least one** of the four-sites is dual. Then on some high edge sharing three labels there is entry **from a four-site**, i.e. exact open intervals of pairs of its own labels on its circle arbitrarily near the other end. The edge found need not be on this triangle.

Assume the contrary, (T3),(R4). The [dual–dual theorem](three-shared-five-dual-mixed.md) leaves just one dual end. Apply [one-dual sign](three-shared-five-one-sign.md), [projected switch](three-shared-five-one-switch.md) and [dual flank](three-shared-five-dual-flank.md). Now **reflect and interchange the names**, via \(t\mapsto60-t,\ C\leftrightarrow X,\ c,d\leftrightarrow h,g\), so \(C\) denotes the single end. In these new coordinates, in degrees,
\[
 Y=0,\ C=e_0,\ X=e_{60},\ D=C+X,\ E=C-X,\ F=X-C,\quad
 Z=2C,\ P=C+E,\ G=-X,\ B=-C .
\]
Our exact inputs are
\[
 S(Y)=jcdhg,\quad S(C)=ijcd,\quad S(X)=ijhg,\quad
 S(D)=S(F)=ich,\quad S(B)\subseteq ijd .
\]
Only \(ic\) is active at \(C\), and \(ih,jg\) at \(X\). The actual arms used below are:
\[
\begin{array}{c|l}
Y& c:150,\ d:330\text{ on }\Gamma_X;\quad h:270,\ g:90\text{ on }\Gamma_C\\
C& c:30,\ d:210\text{ on }\Gamma_X;\quad j:330\text{ on }\Gamma_D;\quad cd:90\text{ on }\Gamma_Y\\
X& i:150,\ hg:330\text{ on }\Gamma_Y.
\end{array}
\]
Both pair arms on \(\Gamma_Y\) are exact. In particular we do **not** assume \(i:270\) at \(C\). Instead there are \(i\) points tending to \(C\) strictly toward \(E\), since the \(ig\) approach from the old \(X\) in dual flank §1 has become an \(id\) approach to \(C\) in directions \([210,270]\), strictly toward the bearing 240. There is a robust \(id\) contact at \(C\).

## 1. The remaining flank

The two \(d\) arms at \(C\) strictly straddle against \(E\), so \(d\) is absent there. At least one exterior \(h,g\) must occur there, since otherwise the only active pair \(ic\) of \(C\) would have to pass on \(\Gamma_C\) against \(Y\). If only one, it is a low single by the triangle test of one-dual sign §1, and the sole exterior cannot pass against \(Y\); hence \(ic\) approaches by the central-only test. This gives \(E=ich\) or \(icg\) in list notation. The second is impossible: an \(i\) gap on \(\Gamma_Y\) at \(E\) exists by the transverse witness \(C\), and \(cg\) cannot activate near \(E\) since their arms at \(Y\) both point away.

Suppose \(E\) has both \(h,g\). Besides bare \(hg\), the low options are \(ihg,jhg,chg\); the high options by (T3) with \(Y\) are \(ijhg,ichg\). The list \(ijhg\) is impossible: by (R4) the circle \(\Gamma_E\) near \(Y\) requires \(c,d\) coverage. Toward 210 this exits the disk of \(C\), forcing \(c\) since \(d\) is inside by its 210 arm at \(C\). This \(c\) arm on \(\Gamma_E\) is strictly exterior to the disk of \(F\) by antipodality, contrary to the 150 arm at \(Y\) pointing into that disk and \(F=ich\).

There cannot be intervals carrying \(hg\), even with extras, approaching \(E\) on the **increasing** side of \(\Gamma_Y\). Translate by \(C\) to the corresponding intervals near \(P\) on \(\Gamma_C\): \(h,g\) disappear by transversality, and \(c\) disappears by the opposite signs of its 30 and 90 arms at \(C\) on the radius \(e_{300+s}\), \(s>0\) small. Thus no activation of \(C\) is possible there, contrary to the central-only test. In particular \(E\) is not \(hg,jhg,chg\): near \(E\) both \(j,c\) are exterior to \(\Gamma_C\) (the 330 arm of \(j\) on \(\Gamma_D\) is strictly exterior to the disk of \(E\) by antipodality), so these lists would give \(hg\) on the arm toward 30.

An \(hg\) interval approach on the **decreasing** side would yield approaching \(ic\) on \(\Gamma_C\) at \(P\) by translation and the single activation. Near \(P\) both \(c,d\) are confined to the closed exterior of \(\Gamma_C\), by their actual arms at \(C\) on \(\Gamma_X\), opposite \(P\). If \(E=ihg\), its complementary \(jcd\) cover at \(P\) on \(\Gamma_E\) forces \(j\) on the side entering the disk of \(C\). Thus \(P=icj\) by (R4), forcing \(d\) through at \(C\) against \(Y\) on \(\Gamma_P\). If \(E=ichg\), at least one of \(h,g\) occurs at \(P\) by the increasing-side \(c\) exclusion and the single activation. A high \(P\) would be \(ichg\) by (R4), forbidden on the edge to \(E\); a low \(P\) would force the remaining one of \(h,g\) through at \(E\) on \(\Gamma_P\) against \(Y\). Thus no such decreasing approach is possible. In particular \(E\ne ihg\), since \(i\) cannot pass at \(E\) on \(\Gamma_Y\) against \(C\).

The remaining possibilities are \(E=ich\) and \(E=ichg\). In the latter case \(hg\) is nonrobust at \(E\), as \(h,g\) are confined near \(E\) to opposite closed sides of \(\Gamma_Y\) by the 270,90 arms at \(Y\), and there are no common intervals on this circle. Hence no activation at \(E\) can mix \(ic\) and \(hg\), by activated degree.

## 2. The outside row

On \(\Gamma_Y\) at \(E\) toward 210, the strict \(i\) approaches to \(C\) in the introduction give cofinal \(i\)-free open intervals by [the cofinal comparison, §1](three-shared-five-dual-flank.md), since this tangent exits the disk of \(C\). On these intervals \(ch\) holds throughout: losing \(c\) would give \(hg\), and losing \(h\) would give \(cg\), both forbidden.

At \(Z\) the letter \(c\) is absent by its 30 arm at \(C\) and its arm on \(\Gamma_Y\), opposite \(Z\). If \(E=ich\), then \(c\) is absent at \(P\) as well. Indeed on \(\Gamma_P\) at \(E\) toward 270, \(h\) is barred by the 270 arm at \(Y\) pointing toward \(E\), and \(i\) has cofinal gaps by the same strict \(i\) approaches (this arm also exits the disk of \(C\)). The singleton \(c\) excludes \(c\) at \(P\).

On \(\Gamma_C\) at \(Z\) toward 90 there is an actual \(g\) arm. The corresponding exact \(cd\) arm at \(C\) on \(\Gamma_Y\) excludes \(c,d\) by translation. On \(\Gamma_C\) at \(D\) toward 150, \(i\) is absent by the 150 arm at \(X\) pointing away from \(D\); \(h\) is compulsory against \(C\). This excludes \(h\) at the neighboring positions near \(Z\), so \(g\) is compulsory since \(ij\) cannot activate. At \(P\) on \(\Gamma_C\) toward 210 there are **cofinal** \(g\) intervals: translate the cofinal \(ch\) intervals at \(E\) by \(C\) to bar \(c,h\), use the two \(d\) arms at \(C\) in directions 90,210 straddling against \(e_{300+s}\), \(s<0\) small, and again exclude activation of \(ij\).

These \(g\) tests point away from one another's bases. We deduce \(jhg\) at **both** \(P,Z\) as follows:

* On \(\Gamma_E\) at \(P\) toward 90, \(c,d\) are barred by the disk of \(C\) and \(g\) by the disk of \(Z\). Thus \(j\) holds by complementary coverage if \(E=ich\), by the impossibility of \(ih\) activation at \(E\) if \(E=ichg\). On \(\Gamma_C\) there toward 30, \(c\) is absent by the increasing-side test, \(g\) by the same \(Z\) test, so \(h\) is compulsory by the single activation.
* On \(\Gamma_D\) at \(Z\) toward 210, \(d\) is barred by the disk of \(C\) (the 90 arm at \(C\) is exterior to the disk of \(Z\) off \(C\)). This arm enters the disk of \(P\), so on cofinal \(g\)-free intervals it forces \(j\) by complementary coverage. On \(\Gamma_C\) at \(Z\) toward 270, the separate cofinal \(g\)-free intervals force \(h\) since \(c\) is absent and only \(ic\) can activate at \(C\).

## 3. A five-site with a returning arm

The list \(ijhg\) at \(Z\) is impossible. On \(\Gamma_Z\) near \(D=ich\) the sole exterior \(c\) cannot pass against \(C\), forcing \(ih\) activation at \(Z\). Hence \(c,d\) cover on \(\Gamma_Z\) near \(C\), as \(ij\) cannot activate. But \(d\) near \(C\) is inside the disk of \(Y\) by its 330 arm at \(Y\), and this circle is strictly exterior off \(C\). This forces \(c\) through against \(D\).

The two sites cannot both be high. With orders four they have at least three shared labels, impossible on the triangle with \(C\). If \(Z\) has order five it is \(ijdhg\), forcing \(P=jghc\); this needs \(E=ichg\) by the \(c\) exclusion in §2 and gives a forbidden three-shared four–four edge on the triangle \(C,P,E\). If \(P\) has order five then \(Z=jdgh\), giving \(P=ijghc\), again needing \(E=ichg\) and sharing four with it.

If \(P=jhg\), on \(\Gamma_P\) near \(Z\) the complementary \(icd\) cover forces \(i\) on the side entering the disk of \(C\): \(c\) is absent and \(d\) exterior. This confines \(i\) near \(C\) to the closed disk of \(Z\). Yet \(d\) there is confined to the closed disk of \(Y\), tangent to it just at \(C\), contradicting the robust \(id\) contact. This argument does not require a true \(i\) arm at \(C\).

Thus \(Z=jhg\), and at \(P\) on \(\Gamma_Z\) at least two of \(i,c,d\) occur, against \(C\). The first is present since \(c,d\) are exterior to \(\Gamma_C\); \(c\) is absent by §2 for low \(E\), or by the edge to \(E\) for high \(E\). Therefore \(P=ijdhg\). In particular the 150 tangent on \(\Gamma_Z\) at \(P\), entering the disk of \(C\), gives an **actual \(i\) arm**. It points toward \(E\), so \(i\) near \(E\) is inside the disk of \(P\). This excludes \(i\) throughout the 210 arm there on \(\Gamma_Y\), upgrading the earlier cofinal \(ch\) to an actual \(ch\) arm by the same exclusions.

## 4. End of the row

At \(E\) on \(\Gamma_P\) toward 90, \(c,g\) are absent by the actual 150,90 arms at \(Y\), since this enters the disk of \(Y\); so both \(i,h\) hold against \(P\). On the other side toward 270, \(h\) is absent. Here \(c\) holds **throughout**. In fact the actual \(ch\) arm just proved upgrades the \(g\) intervals at \(P\) in §2 to an actual \(g\) arm toward 210 on \(\Gamma_C\) by that same translation. Both this arm and the actual \(i\) arm at \(P\) toward 150 point toward \(E\), so an exact \(ig\) activation on \(\Gamma_P\) near \(E\) is impossible. A gap of \(c\) would force it, since neither \(i\) nor \(g\) can occur as a singleton against \(P\). Thus each of \(h,c\) has an actual arm at \(E\) strictly exterior to the disk of \(G\), by antipodality of \(P,G\) about \(E\). Both have the actual 210 arm pointing toward \(G\); each therefore excludes its letter at \(G\) by nonstraddling. The letter \(d\) is absent at \(G\) too: the 330 arm at \(Y\) on \(\Gamma_X\) lies strictly exterior to the disk of \(G\) off \(Y\), whereas a short ray toward \(330-\epsilon\) there is genuine \(d\). Indeed \(c,j\) are exterior to \(\Gamma_C\) and the perpendicular to the interior \(hg\) radius \(e_{60-\epsilon}\) bars \(h,g\). Thus \(S(G)\subseteq ijg\).

For \(E=ichg\), \(ig\) cannot activate at \(E\) by §1. This forces \(j\) through on \(\Gamma_E\) at \(G\) against \(Y\), impossible. For \(E=ich\), complementary coverage at \(G\) by \(j,d,g\) on \(\Gamma_E\) forces \(j,g\) both present against \(Y\), and likewise \(j,d\) at \(B\) on \(\Gamma_F\). The bare lists \(jg,jd\) are impossible since each would then give \(j\) through on \(\Gamma_Y\) against the neighboring site. Hence \(G=ijg,\ B=ijd\), and complementary coverage on \(\Gamma_G\) at \(B\) forces \(d\) through against \(Y\). This is the final contradiction.

The other mixed case with **both** neighbors single is not assumed excluded.