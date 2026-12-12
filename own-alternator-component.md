# At most one center alternating its own hue in a component

Let $O$ be open in the real plane and avoid unit distance, and put $F=\overline O$. A center $p$ **alternates** $F$ if on a dense open angular domain, invariant under the $60^\circ$ shift $\kappa=\pi/3$, there is a locally constant bit $h_p$ satisfying
$$
 h_p(t+\kappa)=1-h_p(t),\qquad h_p(t)=1\ \Longrightarrow\ p+u(t)\in F,
 \qquad u(t)=(\cos t,\sin t).
$$
Absence of the bit need not imply absence of the hue.

**Theorem.** Each connected component $C$ of $F$ contains **at most one** center alternating $F$.

A point of $O$ cannot be unit from $F$, by common translation. Consequently distances from a point of $F$ to a connected subset of $F$ cannot strictly straddle one, by approximating that point inside $O$. In particular $\operatorname{diam}C\le1$.

Suppose distinct $p,q\in C$ both alternate $F$. By the [one-alternator gap](one-alternating-hue-unit-gap.md) they are unit apart. Normalize to $p=0,\ q=u(0)$. Work on simultaneous generic offsets (intersect both chart domains and remove multiples of $\kappa$). The reciprocal bits agree:
$$
                       h_p(t)=h_q(t+\pi).
$$
Indeed the two bits at the same absolute bearing are opposite: two ones give a transverse unit contact between same-hue arcs, contradicting nonstraddling, and two zeros reduce to two ones by a $60^\circ$ shift.

If $h_p(t)=0$ along sequences approaching zero from **both sides**, both $u(t+\kappa)$ and $u(t-\kappa)$ belong to $F$ there. For the first point its distance from $q$ is strictly greater than one for small positive $t$, and strictly smaller for small negative $t$. The same weak comparison must hold for its distance from **every** $z\in C$, by nonstraddling. Passing to the two limits gives $|u(\kappa)-z|=1$. The second point gives $|u(-\kappa)-z|=1$ by the reversed comparisons. These two circles intersect only in $p,q$, contradicting connectedness of $C$.

Otherwise $h_p(t)=1$ on all simultaneous generic offsets in a short interval on one side of zero. The reciprocal equality and closedness give the two full one-sided arcs
$$
                      x(t)=u(t),\qquad y(t)=q-u(t)
$$
in $F$, including $x(0)=q,\ y(0)=p$. Both arcs thus belong to $C$. But for small nonzero $t$ in this interval
$$
                         |x(t)-y(t)|^2=5-4\cos t>1 ,
$$
again impossible. This proves the theorem.

The component here must be for the alternating hue itself. For a different hue's component the earlier two-center bound remains the applicable one.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
