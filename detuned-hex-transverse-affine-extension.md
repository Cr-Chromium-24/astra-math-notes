# Affine probe extension: transverse central hex-stock exclusion for $9/20\le\epsilon<1$

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

This extends the separately audited [central non-co-row theorem](detuned-hex-transverse-central-large-exclusion.md), without altering its phase geometry, parity reduction, or six contradiction rows. Fine center phases are $A=(0,0), B=(1+\epsilon,0), C=((1+\epsilon)/2,1)$. The primaries use arbitrary distinct four-hue parity words; the C tile hues and point selector are unrestricted within the shared six names. Set $\alpha=(1+\epsilon)/2$. The full no-selector conclusion and open four-dimensional phase stability now hold for every **$9/20\le\epsilon<1$**, ordinary and weak.

On each of the consecutive intervals with the following endpoints, interpolate the probe $p=(x,y)$ affinely:
$
\begin{array}{c|ccc}
\epsilon&9/20&1/2&1\\\hline
p&(-17/200,34/125)&(-1/64,15/64)&(5/16,1/16)
\end{array}
$
As before put $q=p+(0,2)$ and $r=p+(2,0)$. Throughout both intervals $0<y<1$, $-1<x<1-y$, $\epsilon-2<x<\epsilon-y$, and $\alpha-1<x<\alpha-y$. They are all affine inequalities and hold at the three table entries. Thus $p$ strictly sees $A_{00},B_{-1,0}$ and no C, with the exact same translated lists at $q,r$ as in the earlier theorem. The parity reduction there already works for $\epsilon>\sqrt5-2$ and so applies throughout the enlarged interval.

The six donor tests are unchanged. There are only three distinct near/far displacement formulas, organized by the original donor numbers:
$
\begin{array}{c|c|c}
&\text{near displacement}&\text{far displacement}\\\hline
D_1,D_3&(1-x,1-y)&(1+\epsilon-x,1-y)\\
D_2,D_4,D_6&(\epsilon-2-x,3-\epsilon-y)&(-2-x,3-y)\\
D_5&(\epsilon-2-x,-y)&(\alpha-3-x,\alpha-y)
\end{array}
$
Let $t\in[0,1]$ parameterize each consecutive parameter interval affinely. Each signed square distance is quadratic in $t$ and multiplied here by $8000^2$ on the first interval and $64^2$ on the second. For the near tests, list its values at $t=0,1$; for the far tests, list coefficients in descending powers of $t$:
$
\begin{array}{c|r|r|r|r}
&\text{near, first}&\text{far, first}&\text{near, second}&\text{far, second}\\\hline
D_1,D_3&(-96186304,-102703125)&(67971,2492808,236096)
 &(-6573,-8208)&(363,4818,179)\\
D_2,D_4,D_6&(-112704,-1703125)&(231571,13419608,120645696)
 &(-109,-4368)&(331,4114,8595)\\
D_5&(-88403904,-89203125)&(199171,6006408,591296)
 &(-5709,-8976)&(619,-814,435)
\end{array}
$
The near quadratics are convex, as they are a positive squared norm of an affine function minus a constant. The negative endpoint values therefore give strictly negative values throughout both intervals. On $t\in[0,1]$ all-positive far coefficients give strict positivity; for the sole exception $619t^2-814t+435$, $4\cdot619\cdot435-814^2=414464>0$. The cap contacts in the underlying proof remain strict for every $\epsilon<1$; the endpoint $\epsilon=1$ is not part of the theorem, because a singleton parallelogram degenerates there. Applying the unchanged contradiction table proves the extension.

[Exact Python replay](verify_detuned_hex_transverse_affine.py): run `python3 verify_detuned_hex_transverse_affine.py`.
