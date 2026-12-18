# Coherent exceptional marks force a same-side angular pair

This is a fixed-sample lemma. Use a proper dense-open six-hue sample with closed supports \(F_i\), exact lists \(S(x)\), and unit circles \(\Gamma_x\). Normalize the equilateral triangle to \(Y=0,\ P=e_0,\ R=e_S\) with \(S=\pi/3\) and \(e_\theta=(\cos\theta,\sin\theta)\). Assume \(P=cde,\ R=cfg\) exactly, and assume the two local confinements
\[
 F_d\cap F_e\text{ near }P\ \subset\Gamma_Y,\qquad
 F_f\cap F_g\text{ near }R\ \subset\Gamma_Y .
\]
Assume the **localized-component marking rule near \(P\)**: an entire compact closed \(c\)-component contained in a sufficiently small fixed palette neighborhood of \(P\) has a point in \(F_d\cap F_e\). This is an explicit local input in the theorem; it is required to hold in the same fixed sample. No reselection or transport of a named configuration is used.

The coherent-marker data consist of three genuine \(c\) sequences \(u_n,v_n\to P\), \(w_n\to q\), with \(q\ne R\), and
\[
                     |u_n-w_n|>1>|v_n-w_n|.
\]
Write \(C_n\) for the entire closed \(c\)-component through \(w_n\). We have actual points \(r_n\in C_n\cap F_f\cap F_g\) tending to \(R\). In particular the comparisons and the \(R\)-mark refer to the **same** \(C_n\), not two independent proximity sequences. These are the coherent data offered by the marked exceptional rim construction when its selected marker is exactly \(cfg\). The lemma itself needs neither a rank assumption at \(q\) nor pre-existing robustness beyond the stated component marking.

Delete finitely many indices and take a subsequence so that \(r_n=e_{S+\beta_n}\) with \(\beta_n\ne0\) of one fixed sign. Then there are actual \(p_n=e_{\alpha_n}\in F_c\cap F_d\cap F_e\) tending to \(P\), with
\[
 \begin{array}{lll}
 \beta_n>0&\Longrightarrow& \alpha_n\ge\beta_n>0,\qquad |p_n-r_n|\le1,\\
 \beta_n<0&\Longrightarrow& \alpha_n\le\beta_n<0,\qquad |p_n-r_n|\ge1 .
 \end{array}
\]
In the oriented axes at \(P\) and the reflected axes at \(R\), at least one family is therefore on the favorable positive shift side. More importantly, two opposite physical angular sides for **all** these cofinal exact \(cde,cfg\) marks are impossible.

## 1. The companion components must shrink

We use [closed-hue nonstraddling](equal-four-1-contacts.md): a connected subset of a closed hue cannot contain both strict distance signs relative to a fixed closed point of that hue. Also no genuine point of a hue has a unit-distance point in its closed support, so distance sign relative to a genuine point is strict and constant on each connected same-hue component.

The incidences \(|u_n-w_n|>1>|v_n-w_n|\) give those same strict distance signs from the two genuine anchors to **every point of \(C_n\)**. In particular they give opposite signs to \(r_n\). A fixed \(C_n\) cannot repeat along an infinite subsequence: since both anchors tend to \(P\), those inequalities would confine the whole repeated component to \(\Gamma_P\); yet that component contains a genuine \(c\)-point and hence an open ball. Thus along any infinite tail we can choose distinct components and avoid \(r_n=R\), which would otherwise put all such \(C_n\) in the same component. For sufficiently large \(n\) the prescribed confinement puts \(r_n\) on \(\Gamma_Y\) near \(R\). Select a fixed-sign subsequence of the resulting nonzero \(\beta_n\), and write \(\sigma=\operatorname{sign}\beta_n\).

Choose the genuine anchor \(a_n=v_n\) if \(\sigma=+1\), and \(a_n=u_n\) if \(\sigma=-1\). Let \(E_n\) be the entire closed \(c\)-component through \(a_n\). With the genuine center \(w_n\) the appropriate strict sign holds on all \(E_n\):
\[
              \sigma(|x-w_n|-1)<0\qquad(x\in E_n).
\]
With the closed center \(r_n\) the same sign is strict at \(a_n\), by the first paragraph, so nonstraddling gives the weak comparison
\[
              \sigma(|x-r_n|-1)\le0\qquad(x\in E_n).
\]
These are both comparisons in the original sample; no point of a marker has been assumed genuine.

Suppose the \(E_n\) fail to shrink. A closed same-hue component has diameter at most one: a point of it is a closed witness center and would be straddled by itself and a point farther than one. Thus along a subsequence the components have a nondegenerate compact connected Hausdorff limit \(K\subset F_c\) through \(P\). The two comparisons above give \(\sigma(|x-q|-1)\le0\) and \(\sigma(|x-R|-1)\le0\) on \(K\). In fact
\[
                                   K\subset\Gamma_R .
\]
Otherwise choose \(b\in K\) with \(\sigma(|b-R|-1)<0\). Relative to the **closed center \(r_n\)**, this strict sign persists at \(b\) for large \(n\). At \(P\), the sign is strictly opposite: \(\sigma(|P-r_n|-1)>0\) by the angular location of \(r_n\) on the unit circle about \(Y\). The connected set being tested here is \(K\) through \(P,b\); those two signs contradict nonstraddling centered at \(r_n\).

Now choose a possibly different point \(b\in K\) arbitrarily close to \(P\) with \(\sigma(|b-q|-1)<0\). This is possible because the nondegenerate connected subset \(K\) of a circle contains a nontrivial initial arc at \(P\) (or is the whole circle), and \(\Gamma_q\cap\Gamma_R\) has at most two points since \(q\ne R\). The weak sign already holds everywhere on \(K\); deleting these isolated possible equalities gives a strict one, even if the two circles are tangent or disjoint. Take \(b\) close enough to \(P\) that
\[
 \left.\frac{d}{d\beta}|b-e_{S+\beta}|^2\right|_{\beta=0}
       =-2(b-R)\cdot J R>0 ,
\]
where \(J\) is positive quarter-turn. This inequality holds at \(b=P\) with value \(\sqrt3\), and persists near \(P\). Since \(|b-R|=1\), for large \(n\) it gives \(\sigma(|b-r_n|-1)>0\). On the other hand \(\sigma(|b-w_n|-1)<0\) persists from the strict sign at \(q\). **Now it is \(C_n\) through \(w_n,r_n\) that straddles, and the closed witness center is \(b\)**. This is impossible. Therefore the \(E_n\) shrink.

## 2. The marked points and their angular comparison

The shrinking \(E_n\), with \(a_n\to P\), are eventually contained in the required palette neighborhood of \(P\). The localized-component marking rule supplies \(p_n\in E_n\cap F_d\cap F_e\). Each is also \(c\), is exact \(cde\) locally, and belongs to \(\Gamma_Y\) by the first confinement. The existing weak comparison on the **same component** \(E_n\) centered at \(r_n\) applies to \(p_n\): \(\sigma(|p_n-r_n|-1)\le0\). In particular \(p_n\) could not be \(P\), since \(P\) had the opposite strict comparison. These points tend to \(P\) and can be taken on a distinct subsequence. Their circle distance is \(2\sin((S+\beta_n-\alpha_n)/2)\), strictly increasing in \(S+\beta_n-\alpha_n\) in this neighborhood. The two claimed inequalities in the angles follow.

## 3. Application: the other pole cannot be an exact triple in the coherent h-free dual chart

In the same sample let \(Y=defg\) be the \(h\)-free four-pole, and let \(Z=P+R\) be the other equilateral pole. Assume ordinary exact-triple exterior coverage and the ordinary local active-pair/dual rules. The transverse \(c\) witness \(R\) at \(P\) yields cofinal exact \(de\) intervals on \(\Gamma_Y\) by the singleton test against \(Y\); the reverse yields \(fg\). These make \(Y\) dual. Use its local strict opposing directions (only the local part of [dual entry](two-shared-dual-entry.md)); name \(d,f\) the inward labels and \(e,g\) the outward labels relative to \(P,R\), respectively. On \(\Gamma_P\) at \(Y\), the short tangents \(90^\circ,270^\circ\) give true \(f,g\) half-arms: the exact \(P\) cover requires \(f\) or \(g\), and the strict dual signs against an exact \(fg\) radius close to \(R\) identify which. Their strict comparisons to \(R\) put full \(f\) near \(R\) inside the closed \(Y\)-disk, full \(g\) outside its open disk. Similarly the tangents \(330^\circ,150^\circ\) on \(\Gamma_R\) give \(d,e\) and the opposite caps near \(P\). This proves the two confinements in the lemma without any global high-edge restriction.

Suppose \(Z\) is exact three. If \(h\) is absent there, at least one of \(f,g\) must occur by exterior coverage from \(P\), and if only one occurs it passes through at \(Z\) on \(\Gamma_P\), contradictory to the transverse witness \(R\). The symmetric test requires both \(d,e\), too many hues. If \(Z=hde\) or \(hfg\), its own exact-triple exterior cover forces \(c\) through \(P\) or \(R\) respectively on \(\Gamma_Z\), transverse to the other endpoint's \(c\) witness. If \(Z\) contains \(h,c\) and one of \(d,e,f,g\), its exterior cover forces the missing partner at \(P\) or \(R\) through on \(\Gamma_Z\), transverse to the closed witness \(Y\), which holds that partner.

The remaining lists consist of \(h\), one \(d/e\) and one \(f/g\). At \(P\) the \(\Gamma_Z\) half-arm going inside the \(Y\)-disk heads toward \(R\) (tangent \(150^\circ\)); the other heads away. If \(Z\) retains inward \(d\), its exterior cover near \(P\) has only \(c,e\) available, so the inward half is entirely \(c\) by the \(e\)-cap. If \(Z\) retains outward \(e\), the outward half is \(c\) instead. At \(R\) the inward tangent is \(270^\circ\) and similarly retaining \(f\) or \(g\) forces a true \(c\)-arm toward \(P\) or away. Mixed orientations \(hdg,hef\) are impossible by nonstraddling: an actual inward arm at one endpoint forces nearby opposite \(c\) inside its disk, contradicting the other's outward arm.

In case \(hdf\) both arms are inward. Their strict comparisons force all near-\(P\) \(c\) inside the closed disk of \(R\), and all near-\(R\) \(c\) inside the closed disk of \(P\). Thus the cofinal nonzero \(\beta_n\) are negative and any near-\(P\) exact \(cde\) rim mark has nonnegative \(\alpha_n\). This contradicts the coherent-marker lemma. In case \(heg\) both arms are outward, giving the reversed caps and hence \(\beta_n>0\) and \(\alpha_n\le0\), also contradictory.

Thus the opposite pole \(Z\) in this coherent marked h-free chart cannot have order exactly three. The argument does not exclude a low binary or singleton \(Z\), or a high \(Z\). It uses ordinary dual/contact/cover rules plus the stated same-sample enclosure marking input, and does **not** require the shifted-rim phase lemma, any max-dot sector model, or any hypothesis that \(h\) passes through at \(Z\).

AI-assisted research note, independently checked and not peer reviewed. Part of the [planar unit-distance six-color problem](https://www.erdosproblems.com/508).
