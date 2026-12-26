# All deep common positive 5-adic unit depths excluded in rank-one full square

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 Beijing local date. The new equal-order lower-spoke result below completes the deep p5 branch when combined with the preceding independently audited local results and the new same-class/unequal-order arguments. The equal-order part is a positive finite-template proof on order 25, with no unbounded search, negative solver status, or arbitrary exponent/order cutoff. Scope α>e/4 at a unit place above 5 only; shallow positive or zero depth remains open.

## 1. Remaining local mixed path

Use exact full-square selector geometry and notation of square-rank-one-p57-deep-nonprime-G.md and square-rank-one-p57-deep-mixed-unequal-orders.md. At p5 with deep common depth α>e/4, preceding results exclude α<e, α=e, noninteger α/e, and integral α/e with nonprime-field normalized logarithm G. The surviving case is α=K e, K≥2, G∈F5*. All five selfs are infinite and share r=v_5(m_i). Each normalized M_i=m_i/5^r is assigned inverse class 1 or2 up to individually permitted inversions/sign compensation.

If all five selfs have one normalized inverse class, the preceding same-class theorem square-rank-one-p57-deep-prime-G-same-class.md excludes it, using lower-step character extension and fixed-good D=0,±2B equality/higher steps. Otherwise the genuine selector lemma of the intermediate theorem gives a three-root selected path with middle and one leaf in one inverse class, other leaf in the other. Indeed a repeated actual same-class pair exists (five sites, only two classes, sole missing outsider pair). A same-class core pair with different-class outsider gives its prescribed path. A same-class core and outsider with other outsider different gives a both-outsider path. If both outsiders share the repeated class and a core does too, any different core can be paired with that same-class core and the outsider whose opposite directed core cycle makes the same-class core the middle. These cases exhaust.

Use the gauged angular quotient Q=Z/5^{r+1} times the residue factor of order 2, with middle full-self B generating H⊂Q of order 5. The same-class leaf self is ±B, different-class leaf ±2B. Doubled same-class cross D has trivial residue; doubled different-class cross E has nontrivial residue and free coordinate E_0. For same-class pair difference k=v_5(M_i−M_j):
* k>K gives D=±2B, covered by prior all-twist path theorem.
* k=K gives D=0 if feasible, since 1+nonzero square in F5 can only be square when it is zero; covered by the cancellation argument in the unequal-order theorem.
* k<K gives D outside H, with order 5^{K−k}≥5 modulo H. The unequal-order theorem excludes any case in which the order of E_0 modulo H differs from that of D.

The only remaining case is equal nontrivial relative order L=5^a, a≥1. The new lemma is that this gauged mixed path is always three-colorable.

## 2. Universal rounded order-25 quotient for the equal-order case

Because Q is cyclic and D,E_0 have the same order 5^a modulo H, they both have order N=5^{a+1} in Q and generate the same cyclic subgroup <D> containing H. Write E_0=tD for a unit t modulo N, B=q 5^a D for q∈{1,2,3,4}. The whole gauged image is the direct product <D>×Z/2 (the residue generator is obtained from E by subtracting its free coordinate). Regard x∈Z/N as its D-coordinate, j∈Z/2 as residue coordinate. D is shift (1,0), E shift (t,1), B shift (q5^a,0).

For a≥2 choose c=1 or2 and map the free coordinate to f(x)=floor(25 {c x/N}) modulo 25. Then f(x+B)=f(x)+5cq mod25 exactly, by integrality of the full-self shift. Let q' be the sign-normalization of cq mod5 into {1,2}; the self steps in the rounded quotient are ±5q' and ±10q'. A D-transition has effective shift either 0 or1, because 25c/N≤2/5<1. An E-transition has effective shift e or e+1, where e=floor(25{c t/N})∈{0,...,24}; these statements are the ordinary floor-sum identity including modular wrap. Both effective shifts are constant on each H-coset because f translates by a fixed integral amount along H.

For a=1, N=25, use the exact coordinate f(x)=x mod25 with c=1. D shift exactly1, E shift exactly e=t mod25, a unit; q' is sign-normalization of q.

The finite templates below cover these rounded/exact possibilities uniformly, without claiming f a group homomorphism. Only the exact self translation and the bounded set of effective cross shifts are used.

## 3. Positive templates and pullback

Use middle coordinates (j,k,h) where k is the free coordinate mod5, and h=(q')^-1 floor(f(x)/5) mod5. Along the middle or same-class self step ±5q', h changes by ±1 and k,j are fixed; along the different-class self ±10q', h changes by ±2. Choose middle p-cycle colors M_{j,k}(h).

For a shift S in the free coordinate, the target coarse coordinate is (k+S) mod5, and the h-coordinate shift is (q')^-1 floor((k+S)/5) mod5. For D the residue coordinate stays j, while for E it increments j→j+1. The same-class leaf on its own self cycle must avoid the two middle colors at offsets 0 and this D effective shift; analogously for the different-class leaf with E and self shift 2. Each leaf can be colored independently on each H-coset, since all its self edges stay in that coset and the effective shift is constant there. Thus whenever the middle arrays admit the appropriate finite self-cycle list colorings for each allowed shift, they pull back to an actual three-coloring. This is valid even though f may send unrelated H-cosets to the same coarse orbit.

The companion exact checker verify-rank-one-p5-deep-equal-orders.js freezes positive middle arrays for:
* q'=1,2 and exact D=1,E=e, all 20 e coprime to 5 modulo25: 40 panels.
* q'=1,2 and robust D∈{0,1}, E∈{e,e+1}, every e∈{0,...,24} except 2,7,17,22: 42 panels.

It verifies the 820 proper middle cycles and 2,480 required positive leaf list-color conditions by exhaustive p=5 cycle traversal with lists induced by the frozen arrays. Replay PASS (16,588 tiny list recursion nodes). The proof uses only existence of the positive templates: no assertion that the four unlisted robust cases are impossible.

At a≥2, first choose c=1. If e is among the positive panels, done. Otherwise e∈{2,7,17,22}; choose c=2. For v=25{t/N}∈[e,e+1), the new value 25{2t/N} equals 2v modulo25. Its new floor lies respectively in {4,5}, {14,15}, {9,10}, {19,20}. All these are positive robust cases. Re-normalize q'=±cq accordingly; both possibilities covered. D effective offsets still 0 or1. Hence the rounded path colors for arbitrary a≥2, and the exact templates cover a=1.

## 4. Consequence and precise scope

The equal-order lower mixed path is now excluded for every p-power order. Combining with unequal orders, higher/cancellation steps, and the exact repeated-class path selector shows every deep integer prime-field mixed p5 configuration impossible. Combined with the preceding same-class and other local exclusions, the rank-one full-square residual at a unit place above 5 can only have common α≤e/4 (including zero), not deep α>e/4. The statement does not extend to shallow positive depth, primes other than 5, nonunit angular generator at that place, or a complete rank-one square/whole plane exclusion. Independent cold audit of the new same-class, unequal-order, and equal-order steps requested before publication.
