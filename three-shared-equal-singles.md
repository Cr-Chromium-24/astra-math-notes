# A nonpassing four–five edge cannot have equal single primaries

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md), with lists \(S\) of closed supports and unit circles \(\Gamma\). Assume every high edge (both endpoints of order at least four) shares at most three labels, and **no entry**: no high site has exact active-pair intervals on its unit circle arbitrarily near a high neighbor. A pair is active if it is drawn from the center list and occurs as an exact list throughout some open interval on that circle.

Let \(O=0\) have order five and \(X=e_0\) order four, where \(e_t\) is the unit vector of bearing \(t\) in degrees. Write
\[
       S(O)=ijd\ell e,\qquad S(X)=qij\ell
\]
with six distinct letters. Assume \(q\) does not occur throughout any relative neighborhood of \(X\) on \(\Gamma_O\). Name the letters so \(qi\) is active at \(X\), as in [the four–five common-neighbor rule](three-shared-five-poles.md). The two common neighbors of \(O,X\) are called primaries. A single primary retains exactly one of \(d,e\), a double both.

**Theorem.** If both primaries are single, their lists differ. In particular they are \(qid\) and \(qie\) in some order.

The difference from [the five-site path proof](three-shared-five-path.md) is that the repeated single configuration is excluded without a partition or any restriction on the active graph at \(O\). The argument uses the [list deletion rule](active-pair-list-deletion.md), not a stronger preparation.

## 1. Phases and the second neighbors

Assume both primaries have \(qid\), exchanging \(d,e\) if necessary. Use the slots
\[
       X=e_0,\quad Y=e_{60},\quad A=e_{120},\quad
       C=e_{180},\quad B=e_{240},\quad Z=e_{300}
\]
on \(\Gamma_O\). A subscript \(s\) shifts a bearing by \(s\). Use the local tools and generic comparisons of [the path proof, §1](three-shared-five-path.md), before its partition argument: on a dense open set of parameters the shifted lists are locally constant, adjacent ones disjoint, opposite ones together using at most three central labels (labels of \(O\)). Adjacent low sites cannot both have \(q\) and a common central letter.

Near zero, the two generic phases are as follows.

* First: \(X_s=ij\ell\), \(Y_s,Z_s\) carry \(q\), and \(A_s,B_s\) are central only.
* Second: \(X_s\) carries \(q\), \(Y_s=Z_s=id\), and \(A_s,B_s\) carry \(q\).

Indeed at \(X_s\) use no entry and no central singleton. In the first phase adjacency leaves at most one central letter at \(Y_s,Z_s\), so they carry \(q\). In the second, a central-only \(A_s\) would need two letters disjoint from \(id\) yet be opposite \(Z_s=id\), impossible. The same applies at \(B_s\). Both phases accumulate: \(q\) does not pass, while the first phase alone would give an \(i\) through-arc at \(X\) against \(Y\).

By the endpoint choice in [the path proof, §2](three-shared-five-path.md) we can work with the first phase throughout a short interval immediately below zero at generic shifts, and the second on cofinal open intervals above zero. Explicitly take an interior endpoint of a gap in the closure of the second phase, near the original shift. The first phase holds generically throughout that gap. Renormalize the endpoint and reflect if needed. The lists at the three relevant slots \(X,Y,Z\) remain exactly \(qij\ell,qid,qid\) by limits from both phases and local absence of other labels. We do not need a full upper interval.

Put \(R=\{j,\ell,e\}\). Each \(W=A,B\) contains \(q\) and has a pair from \(R\), with the following possibilities:
\[
                q+(R\setminus\{f_W\}),\qquad
                qd+(R\setminus\{f_W\}),\qquad f_W\in R.
\]
For a low slot its two central letters avoid \(i,d\) by the low comparison with \(Y\) or \(Z\); this pair is active at \(O\) on lower intervals. For a high slot its three central letters occur together on the lower arm by no entry and closedness. The adjoining \(qid\) is a single primary relative to this high slot and \(O\) by the four–five rule, since it contains \(q\) and here \(q\) does not pass. Thus the three letters contain exactly one of \(i,d\). The exact \(qi\) intervals on \(\Gamma_X\) cofinal at \(Y\) translate by \(-X\) to intervals near \(A\) barring \(q,i\) by transversality. At a high \(A\) all three central letters must occur there generically by no entry, so \(i\) is absent. The same argument uses \(Z\) for \(B\).

## 2. Three different letters

On \(\Gamma_A\) at \(Y\) and \(\Gamma_B\) at \(Z\) there are actual \(d\) arms toward 270 by the argument of [the path proof, §3](three-shared-five-path.md): the lower \(i\) arm at \(X\) forces \(i\) outside the disk of \(X\) near \(Y\) and inside near \(Z\), excluding it on these tests. For a low \(W\), complementary coverage leaves only \(d\) after this exclusion, since its list has \(q\) and a pair disjoint from \(id\). For a high \(W\) only \(q,d\) remain, and both are central there so both compulsory. Thus near \(O\), \(d\) is confined inside the disk of \(Y\) and outside that of \(Z\), allowing the boundaries. The exterior cover \(d,e\) on \(\Gamma_X\) gives \(e\) toward 270 at \(O\).

We claim actual arms at \(O\)
\[
                         f_A:30,\qquad f_B:150.
\]
For a high slot use the corresponding part of [the path proof, §6](three-shared-five-path.md), independently at either slot. The lower \(d\) arm at a high \(A\) points toward \(Y\), so on \(\Gamma_X\) at \(Y\) toward 30, outside the disk of \(A\), only \(q,i\) remain and both are compulsory. This \(i\) arm points away from \(O\), barring \(i\) on \(\Gamma_A\) at \(O\) toward 30. Thus the \(i,f_A\) cover gives \(f_A\). A high \(B\) gives the same conclusion toward 150: the lower \(d\) arm points away from \(Z\), forcing \(q,i\) on \(\Gamma_X\) at \(Z\) toward 150, into the disk of \(B\); this \(i\) arm points toward \(O\), barring \(i\) on \(\Gamma_B\) at \(O\) toward 150.

For a **low** slot \(W\), use instead the opposite-pair exchange. Its pair \(R\setminus\{f_W\}\) holds throughout the lower arm, by closedness. For \(u\) on that open arm, \(u-W\) lies near \(O\) on \(\Gamma_{-W}\) and lacks both pair letters by transversality at \(u\). But \(-W\) is \(Z\) or \(Y\) with \(id\) robust from its cofinal intervals. Hence \(i,d\) alone cannot cover the list at \(u-W\): singletons in these letters fail against \(-W\), and the exact pair there would give a two-label ball contradicting robustness at \(-W\). This forces \(f_W\) and proves the claim in both cases.

The three letters \(f_A,f_B,e\) differ. If all agree they strictly straddle against every possible witness, yet every high label is witnessed. Two equal ones alone straddle against the third slot containing their common label: \(X\) for the first two arms, \(B\) for the first and last, \(A\) for the second and last.

## 3. The last neighbor and the pin

Consequently \(f_A,f_B\) are \(j,\ell\) in some order. If at least one of \(A,B\) is high, the two lower central arms there together use **all four** of \(d,j,\ell,e\). Hence \(C\) carries \(q\) (a central singleton is impossible). At either high slot the \(qid\) primary shows \(qd\) active. Thus \(C\) too must be a single primary there, either \(qid\) or \(qd f_W\). The latter is impossible: if the other slot is high, the two options there use a different \(f\); if low, it retains \(q,f_W\) and the low-low comparison applies. So \(C=qid\), and \(C_s=id\) on generic second-phase shifts by adjacency to \(q\).

Now [the path proof, §§4–6](three-shared-five-path.md) finishes; we specify the uses. The \(j,\ell\) covers of \(\Gamma_Y,\Gamma_Z\) near \(X\) pin every nearby robust \(j\ell\) site at \(O\) to \(\Gamma_X\), where \(d\) or \(e\) must also occur. For a low slot \(W=A,B\), write its list \(qre\) with \(r=j\) or \(\ell\). Since \(re\) is active at \(O\), a nearby list missing \(i,d\) cannot contain both \(r,e\), nor can it be exactly \(j\ell\) by the pin. Thus list deletion for \(id\) forces a genuine \(r\) sector on one perpendicular at each interior activation radius. As in §3 of that proof, \(e:270\) at \(O\) forces \(r:270\) at \(W\) on the circle of its neighbor \(Y\) or \(Z\), using complementary coverage of \(qid\). For \(A\) low this restricts the full \(r\) directions at \(O\) to \([30,210]\), choosing \(150+s,30+s\) at \(Y_s,Z_s\) for small positive interior second-phase shifts, a straddle against \(X\). If only \(B\) is low the restriction is \([330,510]\) modulo 360, choosing \(330+s,90+s\) at \(Y_s,C_s\), also a straddle.

If both are high, all three of \(Y,C,Z\) have \(qid\). The three high slots \(X,A,B\) pin all three different pairs in \(R\) to their respective circles by §4 of the path proof. Every pin requires an extra letter by exterior coverage near \(O\), and two pins cannot meet near \(O\) except at \(O\) itself. Thus every nearby list missing \(i,d\) is a singleton: a pair is impossible by the extra letter, a triple by robust connectedness and two pins. List deletion for \(id\) cannot represent three singleton classes. This is the final contradiction.
