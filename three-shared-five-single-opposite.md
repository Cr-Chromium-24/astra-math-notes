# A second high four-site opposite the private end

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the five-site graph restriction](three-shared-five-single-graph.md), including the same ordinary terminal sample and (T3),(R4). For clarity in degrees,
\[
 Y=0,\ C=e_0,\ X=e_{60},\ E=e_{300},\ F=e_{120},\ G=e_{240},\ B=-C,
 \qquad T_k=e_{60k+s},\quad A_k=C+T_k,\quad Z_k=X+T_k .
\]
In list notation \(Y=icdhg,\ C=ijcd,\ X=ijhg,\ F=ijc\), and \(E=jhg\) or \(ijhg\). The only activations at \(C,X\) are respectively \(cd,ij\), and at \(Y\) the graph consists of \(ic,hg\) plus at most one edge joining these pairs.

## 1. A two-state rule

After naming \(h,g\), **\(B=jcdh\) or \(B=jchg\)**. For all sufficiently small nonzero generic offsets \(s\), exactly one of the following rows holds. A plus denotes presence of at least the indicated letter, and '=' means exact.
\[
\begin{array}{c|ccccc}
 &T_2&T_3&Z_3&A_3&T_5\\ \hline
 L&+j&=ch\text{ or }=cdh&=ij&+g&\\
 R&=ic&+j&+c&&+j\text{ or }=ih\text{ or }=ig
\end{array}
\]
The choices \(L,R\) both occur arbitrarily near zero. For the \(R\) row with \(E\) low, \(T_5\) must have \(j\). Generic means locally constant lists on all indicated rows and their translated copies subsequently used. This holds on a dense open set, and lists are disjoint within a column and between consecutive slots of a row by transversality.

Indeed there are exact \(ij\) intervals at \(Z_3\) approaching \(F\) by the [single-tip reduction](three-shared-five-single-tips.md). At generic parameters there \(T_3\) lacks \(i,j\) and at least one of \(h,g\) by their cover at \(A_3\). Thus \(T_3\) must have \(c\) and the remaining letter of \(h,g\): no singleton faces \(Y\), and none of \(cd,dh,dg\) activates there.

Hence \(B\) retains, say, \(ch\) by closedness. If it has \(d\), it has no further letter of \(Y\) by (T3); in particular no \(i,g\). If it does not have \(d\), the preceding intervals force \(ch\) active at \(Y\), excluding \(cg,ih,ig\) there by the graph restriction.

Now at every close generic parameter with \(j\) absent at \(T_3\), the list \(T_3\) must contain \(c\). Indeed if \(d\) occurs at \(B\), without \(c\) only \(dh\) remains, impossible. If \(d\) is absent at \(B\), without \(c\) we would have at most \(i\) and one of \(h,g\), also impossible. So \(Z_3\) lacks \(c\) and has exact \(ij\) against \(X\), since \(Z_3\) lies near \(F\). The possibilities at \(T_3\) are thus just \(ch,cdh\); in both cases \(A_3\) carries \(g\). Moreover \(T_2\) near \(F\) has \(j\), since \(c\) is excluded by \(T_3\).

Conversely if \(T_3\) has \(j\), the slot \(T_2\) is \(ic\), while \(Z_3\) has \(c\), since \(i\) alone is impossible against \(X\). At \(T_5\), simultaneous \(hg\) is excluded by the [opposite-slot test](three-shared-five-single-boundary.md). Without \(j\) this gives the displayed possibilities by the singleton test. Both rows occur cofinally by the exact \(ij\) and exact \(ic\) intervals approaching \(F\) from \(X,Y\) respectively.

In particular \(B\) retains \(jch\). A low \(B\) would have to have exact \(jch\), so on \(\Gamma_F\) near \(B\) the letter \(h\) would pass by [triple coverage](prepared-triple-rule.md), contrary to the transverse witness \(Y\). The same test excludes adding \(i\). This proves the two indicated lists, by (T3) at \(B,Y\).

## 2. The forced activation

The four-site \(B\) activates \(jc\) with exact intervals approaching \(F\). Indeed on \(\Gamma_B\) near \(F\), \(i\) cannot pass against the transverse witness \(Y\), and in its gaps both \(j,c\) are compulsory against \(B\).

At any sufficiently close nonzero offset in the common closure of the two states of §1 the lists at \(T_2,Z_3\) are both exactly \(ijc\), and \(T_3\) has the entire list of \(B\). To see the last assertion, \(T_3\) retains \(jch\), and once more \(h\) alone cannot be through against \(Y\), this time on \(\Gamma_{T_2}\). The same argument as for \(B\) proves \(jc\) active there in the displaced frame, using \(Y\) as transverse witness at \(T_2\).

If \(E\) is high then \(G=ijc\) by the graph restriction, and the two-state rule also applies after reflection interchanging \(X,E\). The states are determined by \(j\) at \(T_3\), so they are simultaneous: in \(R\) one has \(T_2=T_4=ic\), and in \(L\) both \(T_2,T_4\) have \(j\) while \(Z_3,E+T_3\) both have exact \(ij\). In this case \(B\) activates \(jc\) approaching \(G\) too. The argument does not assume that a change is isolated or that there are changes other than at zero.
