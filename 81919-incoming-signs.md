# Two incoming signs at an active seam center

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use all directed incidences to the two endpoints of each full outgoing seam of a [node](81919-recursive-successor.md), including inactive endpoints. Count each full seam once. At each active target there are at most two incoming incidences, with distinct origins. The incidences may be signed so at most one of each sign enters any active target, and each seam sends one of each sign.

## 1. One incoming incidence per sign

Use the uniform distance sign for a seam from [the component-pair argument, §1](81919-reciprocal-degree.md). Specifically, for an incidence from $q$ to $p$ write $\sigma=\pm1$ for the sign satisfying $\sigma(|z-y|-1)\ge0$ on $C_p\times C_q$, where $C_v$ is the component of $F_1$ through $v$. This sign is constant for the two endpoints, since their $F_1$ component is the same. Let $b=\pm1$ denote the angular orientation about $q$ in which the seam leaves $p$ into its interior. Assign the incidence sign $\sigma b$. These signs clearly reverse between the two endpoints.

Translate an active target $p$ to zero and write incoming centers as $q_i=e_i$, $|e_i|=1$. For positive small $s$ the incoming arc at 0 has the form
$$
                  e_i-R_{b_i s}e_i,
$$
where $R_t$ is rotation by $t$. Its limiting secant is $d_i=-b_i Je_i$ with $J$ the positive quarter-turn. At an active center no two of these secants can be opposite: the [center cones](double-arc-center-isolation.md) for any outgoing exact piece place them all in a strict open half-plane. In particular a repeated incoming center must have the same angular orientation, so the two incoming arcs overlap on an open piece. Their companions must coincide by density of exact pieces, hence their full common components coincide. This is a single incidence.

For two nonparallel distinct parents, comparing the first arc to the second parent gives
$$
              \sigma_l b_i\det(e_i,e_l)>0 .
$$
Indeed the weak comparison has this expression, multiplied by 2, as its derivative at zero; the determinant is nonzero. Exchanging $i,l$ forces $\sigma_i b_i=-\sigma_l b_l$. If $e_l=-e_i$, points on the first arc have squared distance $5-4\cos s>1$ to the second parent. Hence both signs $\sigma_i,\sigma_l$ are positive. The nonopposite secant rule gives $b_i=-b_l$, again the desired result.
