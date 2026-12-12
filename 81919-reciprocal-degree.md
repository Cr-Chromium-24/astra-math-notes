# A uniform distance sign for pairs of seam components

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

In the purified 81919 sample a directed incidence $p\to q$ goes from a [node](81919-recursive-successor.md) to an endpoint of its full closed seam. Keep the seam and its companion as part of the incidence. Let $C_v$ be the $F_1$ component through $v$. Every incidence has a uniform weak distance sign relative to one on $C_p\times C_q$, with some strict comparison.

## 1. Propagating the distance sign

For an incidence $p\to q$ on the seam $L$, let $I$ be a nonempty exact open piece, and use the sign $\sigma$ of [the center cones](double-arc-center-isolation.md), with $a=1$. For every fixed $w=p+u\in I$, $z\in F_1$ sufficiently near but distinct from $p$ satisfies
$$
                   \sigma (|z-w|^2-1)>0.
$$
Indeed $|z-w|^2-1=|z-p|^2-2u\cdot(z-p)$ and the cone bound is linear. The component $C_p$ is nontrivial, so contains such a $z$. Nonstraddling gives the weak sign $\sigma$ for all distances from $w$ to $C_p$. Here nonstraddling says that no point of $F_1$ has distances strictly below and above one to a connected subset of $F_1$, by genuine approximation and connectedness.

Every $z\in C_p\setminus\{p\}$ has strict comparison with some $w\in I$, since only $p$ sees the whole arc at unit distance. Nonstraddling now propagates its sign across $C_q\supset L$; take $z\to p$ to include $p$. Thus
$$
             \sigma (|z-y|-1)\ge 0\qquad(z\in C_p,\ y\in C_q),
$$
with a strict comparison somewhere. The sign is determined by the unordered component pair, hence is the same on reversing a reciprocal incidence. If $C_p=C_q$, it is necessarily negative.
