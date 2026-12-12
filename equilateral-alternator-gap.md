# One alternating hue cannot be shared by an equilateral triple of side strictly between 1 and 2

Let $F=\overline O$ where $O$ is an open unit-avoiding set. At each of three distinct centers $p_0,p_1,p_2$ suppose there is a locally constant bit $h_i(t)$ on dense open angular charts, flipped by a shift through $\kappa=\pi/3$, with
$$
                    h_i(t)=1\ \Longrightarrow\ p_i+e_t\in F,
             \qquad e_t=(\cos t,\sin t).
$$
Use a common dense open set invariant under the shift and use **absolute** bearings. The three bit functions need not have the same phase.

**Claim.** These centers cannot form an equilateral triangle of side $1<d<2$.

Orient coordinates so $p_1-p_0=d e_0$, and order cyclically so $p_{i+1}-p_i=d e_{2i\kappa}$, with indices modulo 3. For any two generic bearings $t,s$ with
$$
                                |d e_0-e_t-e_s|=1
$$
one has $h_i(t)\le h_{i+1}(s)$ for every $i$. Indeed, the bits are unchanged by shifts through $2i\kappa$. A one on the left and zero on the right give two unit-separated interior $F$-arc points, $p_i+e_{t+2i\kappa}$ and $p_{i+1}-e_{s+2i\kappa}$, using the antipodal flip. As in [the same-phase argument, §1](same-phase-alternator-gap.md), the contact is transverse to at least one of the arcs, since collinearity of all three unit vectors would force $d=1$ or $3$. This is impossible by genuine approximation and nonstraddling.

Summing around the cycle gives $\sum_i h_i(t)\le\sum_i h_i(s)$, and interchanging $t,s$ gives equality. Consequently the single majority bit
$$
                           h(t)={\bf1}_{\sum_i h_i(t)\ge2}
$$
is locally constant, flips under $\kappa$, and obeys the transfer equality $h(t)=h(s)$ at every generic solution of the displayed equation.

This is impossible: for $1<d\le\sqrt3$, the [longest pure interval proof](same-phase-alternator-gap.md) from §1 after establishing the transfer equality through §3 uses only this equality, local constancy, the invariant dense open domain and the shift flip. For $\sqrt3<d<2$ the [commutator proof, §§1–3](same-phase-alternator-diameter.md) likewise uses only these properties. In particular the majority bit need not describe membership at any specified one of the three centers. This proves the claim, including the exact side $\sqrt3$ needed at three bearings spaced $120^\circ$ around a common fourth point.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
