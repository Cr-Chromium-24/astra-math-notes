# The two-switch rows at two single mixed ends

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the ordinary terminal sample, (T3),(R4) and conclusions of [the switch rule](three-shared-five-single-switch.md) and [the split-cover test](three-shared-five-single-sign.md). Thus the high triangle has \(Y=0,\ C=e_0,\ X=e_{60}\) in degrees, with
\[
 S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=icdhg,\quad
 S(C+X)=ich,\qquad C:ic,\quad X:ih
\]
where the last two are the only activations at the respective centers. At \(Y\) at least \(cd,hg\) are active. A point sufficiently near but different from \(Y\) on \(\Gamma_X\) with both \(c,d\) has exactly \(icdh\); on \(\Gamma_C\) with both \(h,g\) it has exactly \(ihgc\).

## 1. The actual changes of letter

On a short arc of \(\Gamma_X\) through \(Y\) the letters \(c,d\) cover; on \(\Gamma_C\) through \(Y\) the letters \(h,g\) cover. The first cover has no common open interval nearby by local nonrobustness of \(cd\) at \(Y\); the other has none for \(hg\). If each cover has a letter throughout each sufficiently short punctured side, the two sides have opposite letters by nonstraddling against the transverse witness \(C,X\) respectively. This already gives the barred splits. Indeed the strict comparisons give opposite radial sides at \(C\) or \(X\), forcing the opposite arms there on one another's circles. In turn these exclude even isolated occurrences of the wrong letters on the original sides at \(Y\).

Consequently after reflection, if necessary, on one of the punctured sides of \(\Gamma_X\) at \(Y\), both the \(c\)-only and the \(d\)-only choices among the two covering letters occur arbitrarily near \(Y\). There are points arbitrarily near \(Y\), distinct from it, lying in the closures of both of these open choices: the union is dense and their two closures cover any short closed subinterval spanning the choices, so must meet. Call these points **genuine switches**. The term describes a change of the two closed traces, not a genuine open hue at the point.

## 2. The exact remaining activation bound

At \(Y\) the only possible activations are
\[
                    cd,\quad hg,\quad\text{and at most one of }cg,dg .
\]
Indeed every indicated switch \(y\) has \(icdh\), with \(cd\) active by persistence. Thus none of \(ic,id,ch,dh\) can activate at \(Y\), since the pair would persist at \(y\) and violate four-site matching. At most one of \(cg,dg\) is possible by active degree at \(g\).

To exclude \(ih,ig\), suppose one is active. In the robust graph at \(Y\) after deletion of \(cd\), the letter \(r=h\) in the first case, \(r=g\) in the second, is isolated among \(i,h,g\), by the supposed activation and \(hg\). Fix an interior activation radius \(n\) for \(cd\). By [active-pair deletion](active-pair-deletion.md) one of the tangent sectors, say about \(v=\pm Jn\), has genuine \(r\).

For every sufficiently near \(y\) carrying \(cd\), the segment \(y+t v,\ 0<t<\eta\) has singleton list \(r\), with uniform \(\eta>0\). Indeed a fixed short compact interval about \(n\) translates to exact \(cd\) against \(y\), giving uniform bracketing by its two endpoint radii. Thus \(c,d\) are excluded on the segment. The other two labels cannot coexist with \(r\) there by local absence of the two robust edges at \(r\) and connectedness of the robust graph on each list. One fixed interior point has singleton list \(r\) for all near \(y\) by closedness, so the whole connected segment does. Thus \(r\) is present at \(y\), immediately impossible for \(r=g\) at the switches.

For \(r=h\), take a fixed interior \(ih\) radius \(m\) not parallel to \(n\). Both \(Y,y\) have \(ih\) at a switch, so their \(m\)-projections differ by [projection comparison, §2](five-cusp-projections.md). Starting at the one whose \(v\) segment points toward the other projection, reach it in a step \(|m\cdot(y-Y)|/|m\cdot v|\), tending to zero. This gives a singleton \(h\) point with the same projection as an \(i\) point, again impossible. This argument uses ordinary terminality, not a binary-component or a witnessed-triple rank.

## 3. The translated rows

Write \(E=C-X,\ F=X-C,\ B=-C,\ G=-X\). We need \(hg\) at \(E\) and \(cd\) at \(F\). For \(E\), absence of both would give \(ic\) through on \(\Gamma_C\) against \(Y\). With a single \(r\) among them, the point is low by the three-shared four–four triangle test. The sole exterior cannot pass on \(\Gamma_C\) against \(Y\), so \(E=icr\) by the central-only test. But \(i,c\) each have gaps on \(\Gamma_Y\) against \(C\), activating \(cr,ir\) at \(Y\), impossible. Reflect for \(F\). This is the sign-free part of the split-cover test §1.

Thus on \(\Gamma_C\) also near \(E\) the letters \(h,g\) cover: \(ic\) cannot activate on intervals approaching \(E\), since \(ichg\) there with \(j\) absent would violate (T3) on the edge to \(Y\), and five labels are impossible there too. Likewise \(c,d\) cover on \(\Gamma_X\) near \(F\).

For small nonzero \(s\) define, with subscripts modulo six,
\[
            T_k=e_{60k+s},\qquad A_k=C+T_k,\qquad B_k=X+T_k .
\]
At \(s=0\), \(T_2,T_3,T_4,T_5\) are \(F,B,G,E\); \(A_2,A_3,A_4\) are \(X,Y,E\); and \(B_3,B_4,B_5\) are \(F,Y,C\). Restrict temporarily to generic parameters, meaning each of the eighteen lists is locally constant on its row. Such parameters form a dense open set by closedness and finiteness. Lists in each column are pairwise disjoint by transverse comparison of the translated arcs: the nonzero small offset avoids every parallel. Likewise consecutive lists in each row are disjoint by the 60-degree chord.

At such parameters let \(a\) be the choice of \(h,g\) at \(A_3\), \(b\) the choice of \(c,d\) at \(B_4\); bars exchange letters in the respective pairs. By coverage and adjacency the following letters are compulsory and unique **among their respective pairs**:
\[
\begin{array}{c|ccc}
       &A_2&A_3&A_4\\ \hline
       &\bar a&a&\bar a\\[2pt]
       &B_3&B_4&B_5\\ \hline
       &\bar b&b&\bar b
\end{array}
\]
Consequently
\[
            S(T_3)\subseteq \{j,i,b,\bar a\},\qquad
            S(T_4)\subseteq \{j,i,\bar b,a\}.
\]
If either lacks \(j\), its list consists of at least two central letters of \(Y\), since a central singleton is impossible against \(Y\). It must therefore be the entire indicated triple after deletion of \(j\), or an exact pair from §2 among those three letters.