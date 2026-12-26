# Uniform strict middle-third phase cover for five positive real speeds

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026 (UTC). A general elementary/quantitative auxiliary lemma for the archimedean rank-one square path strategy. The proof gives explicit, extremely large uniform constants and uses no angle arithmetic or plane claim. The Modular lane independently developed a strict triple classification/compactness route; the following pointwise proof uses pair correlations and doubling chains, and the explicit uniformization adapts the Density lane's finite Fourier rank recursion.

**Theorem.** There exist absolute explicit rational/integer constants ε>0,T<∞ such that for any five positive real speeds a_1,...,a_5 (sites need not have distinct speeds), some 0≤t≤T/min a_i has at least three distinct site phases {t a_i} in [1/3+ε,2/3−ε]. Section 1 proves strict existence. Sections 2–3 give a fixed five-step symbolic recurrence for ε,T. This certifies one triple, not necessarily two or one containing a specified outsider. For approximate additive real cross-exponent law on a full triple, the core triangle is also usable via parity of integer phase lifts (Section 4). No approximation size of actual chord equations is claimed here.

## 1. Pointwise strict existence

Write f_a(t)=1_{(1/3,2/3)}({a t}) and F_count=Σ_i f_{a_i}. Each long-time average E f_a=1/3. For distinct or equal positive speeds a,b their intersection average is
    E(f_a f_b)=1/9+(2/9) C(a,b),
where C=0 if a/b irrational; for rational ratio b/a=v/u in coprime positive integers,
    C(a,b)=χ_3(u v)/(u v),
where χ_3=0 on multiples3, +1 on residue1, −1 on residue2.

Proof: irrational pair gives uniform Haar by Fourier averaging the linear flow (interval boundaries null); rational pair reduce to integer u,v on period1. Fourier coefficients of centered-third indicator are c_0=1/3, c_n=(−1)^n sin(π n/3)/(π n)=−√3 χ_3(n)/(2π n) for n≠0 (χ_3(−n)=−χ_3(n)). Parseval selects common multiples and gives correction 2·3/(4π²uv)χ_3(uv) Σ_{k≥1,3∤k}k^−2=2χ_3(uv)/(9uv). This is valid by L² Fourier approximation; selected series absolutely convergent.

If F_count≤2 at all times, E binom(F_count,2)≤(1/2)E F_count=5/6. As ten pair averages sum to 10/9+(2/9)Σ_{i<j}C, contradiction follows whenever Σ C>−5/4. Negative C-pairs form a bipartite graph: within each rational commensurability component scale to integer speeds and partition by v_3 and the nonzero residue of the normalized integer after dividing by its 3-power. Only equal 3-adic valuations and opposite residues give negative C, so disjoint bipartite components. At most6 negative pairs on five sites, and at most2 on three sites. A pair with ratio2 has C=−1/2; any negative pair not ratio2 has uv≥5 hence C≥−1/5.

### Repeated speeds
If three sites share a speed, trivial middle-third phase. If two share a, any other speed b not ratio2 or1/2 gives positive strict pair intersection (formula above, including irrational), hence three sites. Otherwise all other three are among 2a,a/2. Either three are equal, or two share b and the other speed c has ratio4 with b, giving positive intersection and three sites. Thus assume distinct.

### Zero or one doubling edge
Join sites with speed ratio2. With none, ΣC≥−6/5>−5/4.

A useful estimate: for a doubling pair a,2a and any other distinct b not joined by doubling to either, let b/a=v/u coprime. Put q=C(a,b). If irrational or a factor3 makes q=0, both corrections0. Otherwise C(2a,b)=−q gcd(v,2)^2/2, by reducing ratio and χ_3. Their sum is q/2 if v odd and −q if v even. In the former case a negative sum has uv≥5; in latter a negative sum requires χ_3(uv)=+1 and uv≥10: the only smaller products with v even and positive sign have v/u=4 (an excluded extra doubling to 2a), while uv=2,8 give opposite sign and6 gives zero. Thus combined interaction≥−1/10.

With exactly one doubling edge: internal−1/2, interactions with other three≥−3/10, remaining three pair corrections≥−2/5 by bipartiteness and no doubling. Total≥−6/5.

### Exactly two disjoint doubling edges
For pair a,2a, the two strict middle-third events are disjoint, and their union is the broad interval phase (1/6,5/6) up to finitely many boundary phases. The remaining singleton c intersects each pair union in average ≥2/9−(2/9)(1/10)=1/5, by the estimate above. On c's active set of measure1/3, the two unions therefore intersect with c in measure at least2/5−1/3=1/15>0. Gives one from each pair plus c.

### Exactly two adjacent doubling edges
Chain a,2a,4a, plus b,c singletons, no extra doubling. Internal correction −1/2−1/2+1/4=−3/4. For an outsider b with b/a=v/u, q=C(a,b), combined interaction with chain is
    q[1 − gcd(v,2)^2/2 + gcd(v,4)^2/4].
If q=0 trivial. For v odd bracket3/4, lower≥−3/20, equality only v/u=5 or1/5. For v≡2 mod4 bracket0. For v≡0 mod4 bracket3: a negative q requires uv≥20 (smaller possible products4,8,12,16 have positive/zero sign or v/u=8 extra doubling), so lower≥−3/20, equality only v/u=20 or4/5. The two outsider interactions≥−3/10, their mutual correction≥−1/5. Total≥−5/4, with equality requiring both ratios b/a,c/a in {1/5,4/5,5,20} and their pair product uv=5 opposite sign, equivalently ratio5 or1/5. No two of these four values have ratio5 (ratios4,25,100,25/4). Thus strict >−5/4.

### Three or four doubling edges
Distinct-speed doubling graph is disjoint chains of successive factor2. Four edges ⇒ length-five chain a,2a,4a,8a,16a; at t=2/(5a), speeds a,4a,16a have phases2/5,3/5,2/5.

Three edges gives length-four chain plus singleton, or length-three chain plus length-two chain. The pair a,4a simultaneously lies in strict I at normalized time τ=a t in intervals (1/3,5/12) and (7/12,2/3) modulo1. To find another speed b active on these intervals:
- irrational b/a: integer translates of any interior τ give dense b-phase.
- rational b/a=v/u denominator u≥3: integer translates give u evenly spaced phases; for u≥4 some strictly in I; for u=3 vary τ slightly to avoid endpoint grid.
- integer ratio v>8: b-phase interval over τ-length1/12 has length v/12>2/3, hence intersects strict I. Among v≤8, distinct/no extra doubling leaves v=3,5,6,7. v6/7 meet I directly in first interval. For length-three plus length-two chain with b starter, v3 or5 replace b by 2b=6 or10, which works. For length-four chain plus singleton v3, instead use a,8a on τ∈(5/12,11/24); b=3a active for τ>4/9 there. For v5 use 2a,8a; normalized τ'=2at, b/(2a)=5/2 and choose τ' in (1/3,5/12) plus one integer translate.
- denominator u=2, v odd: the two phase translates separated by1/2 permit target I or I+1/2, complement intervals length1/6. For v≥5 the phase interval length v/24>1/6 intersects target. v3 direct b-phase in (.5,.625). v1 would be an extra doubling extension (or repeated speed in second chain), excluded in the exact three-edge cases.
All cases give three distinct sites with phases strictly inside I. This completes pointwise proof.

## 2. Explicit lower mass on a bounded relation subtorus

Now normalize min a_i=1. Define g(u)=max(0,dist(u,Z)−1/3) on T=R/Z, and F on T^5 the third largest of its five g-coordinate values. Equivalently max over triples of min over their g values. F nonnegative, ≤1/6, 1-Lipschitz in sup torus distance; F>0 exactly when three coordinate phases strictly in I.

Let L⊂Z^5 be saturated of rank s≤4, rationally spanned by s independent integer rows each coordinate ≤K in absolute value, K≥1. Suppose no coordinate e_i∈L. Then H=ann(L) a connected positive-dimensional subtorus, all coordinates nonconstant. A short integer basis of the real nullspace (not necessarily primitive lattice basis) comes from a pivot s×s minor: for each free coordinate use determinant of pivot and solve pivot coordinates by Cramer, each abs≤s! K^s≤V0=24 K^4. For s=0 use coordinate basis. There are d=5−s such vectors b_j. Choose t∈{0,...,20} with every coordinate of v=Σ_{j=1}^d t^(j−1)b_j nonzero: each coordinate polynomial not identically zero, at most d−1 roots, total≤20 bad values. Thus |v_i|≤V=5·20^4·V0, integer.

On the line τ v, τ∈T, pointwise theorem applied to |v_i| gives a connected open interval of strict triple. All phase-activity breakpoints (θ_i=1/3 or2/3) rational with denominators≤3V; include 0,1. Distinct adjacent breakpoints separated≥1/(9V²). Midpoint of a strict feasible interval has each of its three phase margins≥f0=1/(18V²), hence F≥f0. Parameterize H by the integer nullspace vectors b_j from T^d; image compact connected with full tangent dimension, hence surjective and pushes Haar to Haar. A parameter box sup radius ε0=f0/(10 V0) around a preimage maps within 5V0 ε0=f0/2 of that point. F≥f0/2 there; box probability (2ε0)^d≥ε0^5. Thus
    ∫_H F dH ≥ δ(K)=f0^6/[2(10 V0)^5]>0.
Entire constants explicit, depending only K.

## 3. Five-step uniform Fourier recurrence

Start K_0=B_0=1. For s=0,1,2,3,4 compute V0,V,f0,δ=δ(K_s) from Section 2, h=δ/16, m=ceil(40/(δ h²)), C=(2m+1)^5. Set
    γ=min(1,δ/[64 C·600 m K_s^4 B_s]),
    K_(s+1)=max(K_s,m),
    B_(s+1)=max(B_s,ceil(8C/(δ γ))).
Finally set T=1+1200 K_5^4 B_5 and ε=(1/4)min_{0≤s≤4}δ(K_s).

Assume no t∈[0,T] has F(t a)≥ε. Build independent integer relation rows ℓ_j with entries≤K_s and |ℓ_j·a|≤B_s/T at each rank s, initially empty. Let L saturation of their rational span. Any ℓ∈L entries≤m expresses as rational combo of rows with sum abs coefficients≤600 m K_s^4 by pivot Cramer (s·s! m K_s^(s−1)≤that for s≤5). In particular e_i∈L would imply a_i≤600 K_s^4 B_s/T<1, contradicting normalized minimum. Therefore H=ann(L) satisfies Section 2 and ∫_H F≥δ.

Convolve F with product of five normalized Fejér kernels K_m. Since K_m(u)≤1/(4mh²) for geodesic |u|≥h, tail union bound and F≤1 give uniform approximation error≤h+5/(2mh²)≤δ/8. Call resulting polynomial P, support cube [-m,m]^5, each Fourier coefficient abs≤1.

Use trajectory measure μ for t uniform [0,γ T]. For ℓ∈L in this cube, |hat μ(ℓ)−1|≤2πγ T |ℓ·a|≤8γ·600mK_s^4 B_s≤δ/(8C); Haar H coefficient1. For ℓ outside L, suppose every such frequency in cube has |ℓ·a|>B_(s+1)/T. Then |hat μ(ℓ)|≤1/(πγ T |ℓ·a|)<δ/(8C), Haar H coefficient0. Summing at most C coefficients gives integral P difference≤δ/8. Thus ∫μ F≥δ−3δ/8=5δ/8, contradicting assumed F<ε≤δ/4 throughout. Hence some outside-L frequency in cube has |ℓ·a|≤B_(s+1)/T; add independent row. After exactly five rounds rank5, every e_i in span, contradicting a_i≥1 via same Cramer bound and chosen T. Therefore some t has F≥ε. Restoring speed scale gives T/min a_i.

This is fixed arithmetic recursion (no unknown compactness constant), though utterly impractical numerical size. It generalizes unchanged to any fixed family of allowed triples for which a pointwise strict theorem is proved: replace F by max over allowed triples of min g, still 1-Lipschitz, and use that theorem along bounded integer v.

## 4. Archimedean relevance; triangle parity

In rank-one angular exponent notation orient all selected self half-exponents m_i>0 and cross absolute exponent p_ij≥0. Suppose for a selected triple real phase scale λ yields λ(2m_i)=N_i+h_i with integer N_i and h_i∈[1/3+ε,2/3−ε], and for each selected pair |λ(p_ij−m_i−m_j)|<ε. Then λ p_ij differs by <ε from (N_i+N_j)/2+(h_i+h_j)/2. If N_i+N_j even, actual cross phase (both signs) lies in proper band I=[1/3,2/3], if odd, in J=[−1/6,1/6] mod1. Assign ring offset 0 or1/2 according to parity of N_i; all cross differences now proper, all selfs proper, including genuine core triangle (odd edges automatically even in number). Thus pointwise existence of one strict triple is sufficient when approximate law is on actual real exponents for every selected cross; no need two distinct triples or avoid core triangle under this precise hypothesis. An approximate law only modulo doubled phase without controlled sign lift may require additional work.

This does not prove that actual archimedean chord exponent errors meet ε/T, especially for small logarithmic self magnitudes or small house; ε,T here are enormous and qualitative applicability only. It is an independent auxiliary phase-cover theorem and reusable explicit uniformization, not a square or plane solution.

**Sharpness of site count.** Four speeds do not suffice for this strict 3-phase statement: for 1,2,4,8, two successive doubled phases cannot both lie strictly in (1/3,2/3), so any strictly active index set has no adjacent indices in a four-vertex path, hence size at most2. This does not address non-strict boundary phases or actual unit-distance geometry.
