# Even 2-power torsion outsider in the mixed nonunit square: cyclic interval coloring

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. Conditional additional restriction for the exact full-square rank-one nonunit residual when the three core roots are infinite and an outsider's self order is a pure power of 2 at a place of residue characteristic 2 with nonunit angular generator. Uses previously checked core triangle selector/nine paths and rank-one interval model. Not an exclusion of all mixed torsion cases. Companion verify-square-mixed-even-torsion-circulants.js checks the bounded exceptional congruence subpanels; standalone PASS.

## 1. A finite cyclic endpoint criterion for a mixed path

Let the core self half-step units have positive free exponent magnitudes n_i. Fix the nonunit finite place v of residue characteristic 2. The chosen torsion outsider has self rotation order 2^r,r≥1, half-step unit x, a=x−x⁻¹, v(a)>0. Put ℓ=v(a)/|v(t)|. For a non-torsion core half-step unit y oriented v(y)=−n_i|v(t)| and b=y−y⁻¹, the chord trace

    z+z⁻¹ = a/b + b/a + a b

has unique least valuation from b/a, equal −n_i|v(t)|−v(a). Thus the actual cross free exponent magnitude is n_i+ℓ, forcing ℓ a positive integer. For two infinite core radii, prior nonunit result gives magnitude n_i+n_j. Their self shifts have magnitude 2n_i.

Take an original selected rooted path whose middle is infinite core i, other core leaf j, even torsion outsider leaf. Omit the torsion leaf self edges initially. If the integer cycle group Z/(n_i+ℓ) with distance steps n_i,n_j has a proper 3-coloring g (nonzero steps required), color each infinite-ring vertex on radius k by its interval's left endpoint exponent s−n_k, divided by two on each parity coset, using g periodically of period n_i+ℓ in the divided coordinate. Every self and infinite-cross selected edge joins externally touching intervals, so endpoint shift ±2n_i or ±2n_j, gives distinct colors.

For torsion leaf angular exponent s, its possible two middle neighbors have free exponents s±(n_i+ℓ), with left endpoints s+ℓ and s−2n_i−ℓ. These differ by 2(n_i+ℓ), same parity and same residue after division; hence those neighbors have one common color. Every leaf vertex has the other two hues available. Its self cycles have even order 2^r (order2 matching), so two-list extension always works. Finite actual marked subsets are harmless. Thus C_(n_i+ℓ)(n_j,n_i) three-colorability suffices for that mixed selected path and hence original six-colorability.

We use Clemens Heuberger, *On planarity and colorability of circulant graphs*, Discrete Mathematics 268 (2003), 153–169, DOI 10.1016/S0012-365X(02)00685-4, Theorem 3.2, actual author PDF https://www.opt.math.tugraz.at/~cheub/publications/circulant.pdf . Divide the modulus and steps by common gcd, ignore duplicate signed steps. One nonzero step is ≤3. For two distinct signed nonzero steps in connected modulus M, the only >3 cases are M=5; M=13 with ratio ±5 in one direction; or 3 not dividing M and one signed step twice the other modulo M. A zero step means our sufficiency test is unavailable. These are exact conditions (with bipartite case prior, harmless as no listed bad case is bipartite).

## 2. Exceptional all-infinite core length triples

If the three core positive exponents are not an exceptional three-distance set, the core triangle selector immediately colors by the prior nonunit interval argument. This selector exists in all four menus: classes (2,4,7) for menu A, (2,5,6) for B, (3,4,6) for C/D, their XOR is1 and actual chosen types form the core triangle, with both torsion outsiders isolated self rings. By Zhu, only need treat sorted core exponents a<b<c of additive form c=a+b, or doubling a=g,b=2g,c=3kg (k≥1); we conservatively allow all additive triples, ignoring extra residue restriction. Duplicates are good via at most two distances.

For a fixed torsion outsider its three original selectable paths have core middle→other core leaf orientation a directed cycle. The two outsiders have opposite orientations. Call forward a→b→c→a, reverse a→c→b→a. Each cycle-edge u→v is good if circulant C_(u+ℓ)(v,u) has ≤3 colors. All arithmetic below homogeneous, so divide a,b,c,ℓ by their joint gcd. We prove:

- Forward cycle ALWAYS has at least one good edge for either exceptional form.
- Reverse all-bad possible only the following primitive tuples (a,b,c;ℓ), which indeed fail the cyclic sufficient tests:
  additive: (2,4,6;1), (1,5,6;2), (4,6,10;1), (3,6,9;4);
  doubling: (2,4,6;1), (3,6,9;4).

### Additive forward

If the third edge c→a is bad, its modulus M=c+ℓ>c=a+b>2a, two nonzero steps a,c. Connected since gcd(a,b,ℓ)=1. Apart from M=5 or13, a doubling congruence required. Solving c≡±2a or a≡±2c modulo M using positive sizes gives precisely ℓ=2a, b, a/2, or c+a. Indeed c+2a<M·2 gives ℓ=2a; 2c−a>M only once gives b; 2c+a can be M or 2M giving c+a or a/2. c−2a is strictly between0 and M.

- ℓ=2a: first modulus a+ℓ=3a divisible3, connected and good unless b is a multiple of 3a (zero step). In that case third modulus c+ℓ=b+3a divisible3, good.
- ℓ=b: second modulus2b has one half-modulus step and other c∈(b,2b). Only possible doubling failure when b=2a, then primitive a=1,b=2,ℓ=2 and first modulus3 good. Exceptional 5/13 impossible for connected even second modulus.
- ℓ=a/2: first connected modulus3ℓ divisible3, good unless b is a multiple of it. Then third modulus b+3ℓ divisible3, good.
- ℓ=c+a: second modulus2c has half-modulus step c and b<c; doubling only if c=2b (impossible a<b), other doubling relation impossible, and exceptional 5/13 excluded by even modulus. Good.

For Mthird=5 or13, enumerate all positive a<b with a+b<M and ℓ=M−a−b. No forward all-bad case (exact checker).

### Additive reverse

Third edge c→b bad in connected modulus M=c+ℓ, steps b,c<2b. Apart from M=5/13, doubling congruence solves to ℓ=2b,(b−a)/2,a,a+2b,b/2. (c+2b equals M or2M; 2c−b equals M; 2c+b equals M or2M; c−2b cannot vanish modulo M.)

- ℓ=2b: second modulus3b has nonzero steps a,b and divisible3, good.
- ℓ=a: second modulus b+a=c has steps a,b opposite, single signed distance, good.
- ℓ=a+2b: first modulus2c has half-step c and a<c, no doubling unless a=b impossible, good.
- ℓ=b/2: second connected modulus3ℓ divisible3 with nonzero a,b, good.
- ℓ=(b−a)/2: first step c collapses modulo c/2, so inspect second modulus (3b−a)/2, steps a,b, connected. Bad doubling relations there require b=2a, b=5a, or 3a=2b: b+2a equals M or2M giving latter two; 2b+a equals2M gives b=2a; differences give no additional case. Joint-gcd normalization and integrality of ℓ yield respectively (2,4,6;1),(1,5,6;2),(4,6,10;1). If second modulus5 or13, solve 3b−a=2M and check the finite list; only (2,4,6;1) added (already known). Third modulus5/13 finite check gives (3,6,9;4) only.

All four exact reverse exceptions verified by the checker, with no claim that mixed path itself is uncolorable (only this sufficient circulant criterion fails).

### Doubling forward

Normalize gcd(G,L)=1, lengths (G,2G,3kG), ℓ=L. Third edge c→a has connected modulus M=3kG+L, steps G,3kG. For doubling violation divide by invertible G: M divides 3k±2 or 6k±1. Size bounds give only G=1,L=2; G=2,L=1; or G=1,L=3k−1,3k+1. First three yield first modulus G+L divisible3 with steps G,2G nonzero good. Last yields second modulus2G+L=3k+3 with steps2,3k; divide gcd (at most2) and still divisible3, both steps nonzero good. If M=5 or13, finite G,k with 3kG<M checked; none all-bad.

### Doubling reverse

Third c→b modulus M=3kG+L, steps2G,3kG, gcd with modulus at most2 since gcd(G,L)=1. Congruence failure unaffected by dividing this gcd. Divide by invertible G modulo M: bad doubling requires M divides 3k±4 or 6k±2. Size bounds give G=2,L=1,k=1; or G=1,L=4,1,3k+2,3k−2 (G=2,L=2 disallowed gcd). In G=1 cases L=4 gives second modulus6; L=1 gives second modulus3; L=3k+2 gives first modulus3k+3; L=3k−2 gives second modulus3k. Each indicated circulant has nonzero steps and is connected with modulus divisible3, good. Thus only (2,4,6;1) survives doubling. If normalized third modulus5 or13, original M in {5,10,13,26}. Exact finite G,k,L positive list with gcd(G,L)=1 tested; only (3,6,9;4) additional.

## 3. Application

If both torsion outsiders have 2-power self order and the nonunit generator has nonzero valuation over2, each effective ℓ>0 and both even-cycle leaf extensions apply. Their opposite orientations ensure one is forward; Section 2 guarantees a good selected mixed path for every exceptional integer triple. Nonexceptional triples already color via core triangle. Therefore this mixed square subcase is excluded. If just one outsider has such 2-power order, a hypothetical failure forces its cycle to be reverse and the corresponding four normalized tuples above. Such tuples are a necessary residual arithmetic restriction, not physically proven realizable.

No claim for torsion outsiders prime-to2 with ℓ=0, odd-order torsion leaves, torsion cores, or algebraic-unit generators. Finite checker is only bounded exceptional subpanels of proved symbolic congruence classification, not extrapolation from empirical search.
