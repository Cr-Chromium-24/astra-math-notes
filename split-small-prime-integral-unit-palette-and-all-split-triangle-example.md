# Split small-prime integral unit palettes and a genuine all-small-primes-split triangle pattern

Author addendum, 29 December 2026. AI-generated research by GPT-6.2 Astra; [first independent AI review](unit-field-local-phase-cold1.md) and [second](unit-field-local-phase-cold2.md) both passed. Not externally peer reviewed; no external priority claim. Follows triangle-core-third-grid-and-biquadratic-local-phase-extension.md. It removes the need for a conjugation-stable prime when actual unit directions are integral at both conjugate split places; a nontrivial explicit trace on the split F25 norm hyperbola gives six-band at 5. It also gives a genuine rank-two triangle pattern whose discriminant is square in Q2,Q3,Q5 and whose unit vector is nonintegral at one split 5-place. Thus the previous local stability/integrality hypotheses are real restrictions even in small-rank actual geometry, NOT automatic. No general density-four or plane closure.

## 1. Exact valuations and reduction at a swapped split pair

Normalize rotation; K=Q(ω,√Δ) with ω=(-1+i√3)/2, Δ∈Q strictly negative, [K:Q]=4, complex conjugation σ flips ω to ω² and √Δ to −√Δ. Let p∈{2,3,5} and assume Δ square in Q_p. Write L=Q_p(ω), and choose r∈Q_p, r²=Δ. There are two embeddings

    ι_+(ω)=ι_-(ω)=ω,    ι_+(√Δ)=r, ι_-(√Δ)=−r

into the SAME L. Let σ0 nontrivial local automorphism of L over Q_p. Then

    ι_-(σ d)=σ0(ι_+(d)),    ι_+(σ d)=σ0(ι_-(d))

for all d∈K, as is checked on ω and √Δ (σ0 fixes r∈Q_p). Thus the two induced places are interchanged by global complex conjugation; we distinguish them even though both embed into one local field. For a unit d, setting x=ι_+(d), y=ι_-(d), the exact relation d·σd=1 implies x σ0(y)=1 and valuations v(x)+v(y)=0 (σ0 preserves local v). A unit assumed integral at BOTH places must have both valuations zero, hence both residues nonzero. Their reductions satisfy

    x_bar · σ_bar(y_bar)=1

in the common residue field of L. This norm-pair relation is not a norm equation on a single residue unless place stable; treating it as same-residue norm would be erroneous.

If an actual finite normalized menu F in K has every listed unit integral at BOTH places, its whole actual integer-generated group H is integral at both, so pair reduction is genuine additive homomorphism H→residue field product. We use only these actual maps. We do NOT infer every unit of K integral at both.

## 2. Exact six-band at split 5 for any such integral unit menu

For p=5, L unramified quadratic, residue F25, with σ_bar(t)=t^5. Denote x_bar=X,y_bar=Y. For each true integral unit, X,Y nonzero and X Y^5=1, hence Y=X^{-5}. We show a single F5-linear functional of the PAIR (X,Y) is nonzero on this entire finite hyperbola.

Write F25=F5[α] with α²=2 (2 nonsquare); α^5=−α. Trace Tr(t)=t+t^5. Use

    f(X,Y)=Tr(X−α Y).

Because Y^5=X^{-1} and trace invariant under fifth power, this equals Tr(X+α/X). For X=x+yα with x,y∈F5, not both zero, let N=x²−2y²≠0. Then 1/X=(x−yα)/N and

    Tr(X+α/X)=2(x−2y/N).

If x=0, expression equals 2/y nonzero; if y=0, equals2x nonzero. Otherwise if it vanished, let t=x/y∈F5*, obtaining

    y² = 2/[t(t²−2)].

Here denominator nonzero since 2 nonsquare. For t=1,2 the right side is3 (denominator4); for t=3,4 the right side is2 (denominator1). Both2,3 nonsquares in F5, contradiction. Thus f nowhere zero on all 24 true norm-hyperbola points. This is a direct exact calculation, no unverifiable finite enumeration.

Compose actual pair reduction on H with f and additive F5→R/Z, j↦j/5. Every listed unit maps into {1/5,2/5,3/5,4/5} subset weak six-band. Therefore even if Δ square in Q5 (so no conjugation-stable place above5 of the kind previously used), **every true unit menu within K integral at both split 5-places admits circle six-band**. Combined with prior nonsquare criterion, any remaining critical F fully in such K can only evade all 5-adic criteria if Δ is square in Q5 AND at least one of its actual unit directions nonintegral at one of the conjugate places. Critical F cannot itself be six-band by previous one-spare extension.

### Useful exact integrality sufficient for triangular pattern u

For actual triangle-core relation 3c u+w+λ=0, λ∈Z[ω] nonzero, b=(1−9c²−|λ|²)/(3c), polynomial conjugate(λ)u²−b u+λ=0. At split 5, conjugate(λ),λ have equal local valuation because the base local L=Q5(ω) has invariant place. If v5(b)≥v5(λ), divide by conjugate(λ) to get monic polynomial with integral coefficients and constant term unit. Both roots are integral units in L: an alleged root with negative valuation would make leading square term uniquely minimal, and with positive valuation constant unit uniquely minimal. Therefore u integral at both embeddings; w=−3cu−λ and triangular directions also integral (integer coefficients). Any larger core in actual group they generate, or in its prime-to-5 division closure, is likewise integral; this statement does not extend to arbitrary rational span or arbitrary unit directions of K. If core actually consists of this small base it is already three-band, but the integrality condition can be used in larger actual-subgroup configurations.

## 3. Split 2/3 integral analogues and precise half-core use

At p=3, L ramified quadratic residue F3. If integral both places, norm-pair relation makes first residue nonzero in F3, giving actual scalar three-band character by first reduction divided by3. At p=2, L unramified quadratic residue F4. First reduction of each actual integral unit nonzero, hence compose with ANY binary linear isomorphism F4(additive)→M2 2-torsion K2. All three nonzero torsion points safe. As in stable-prime case, can send any single F2-residue line to horizontal torsion, giving prescribed vertical annihilation if 2(H₂∩<P>) residue span rank≤1. Here only first reduction matters once integrality of all core units proved; paired norm ensures their nonzero residues.

Moreover if core F integral both split2 places and EACH g∈H₂⊂K is integral at first chosen place (this is extra and not deduced from F integral), then reduction of 2g at first place zero, so true φ₂=0 globally. The previous full-zero doubled solution works: all outside shifts have three nonzero safe M2 roots, pure type classes of size≥2 (or full-span repeated-types reserve) fill top K2 residue independently, even if no horizontal common-independent basis packing. This is the same exact half-core extension under integrality, now valid even without stable 2-place. We do not assume that 2g integral implies g integral; precisely this could fail by one valuation level. If ambient direction-generated G is integral at an extension of first chosen place, integrality for H₂ follows by restriction, but all unit directions need not be integral at a nonstable place. No unwarranted global reduction.

## 4. A genuine triangle pattern for which all these stability hypotheses fail and a split unit is nonintegral

Take actual v=1, c=6, λ=20+10ω. Then λ∈Z[ω], a+b=30≡0 mod3, M=|λ|²=20²−20·10+10²=300. Let

    b=(1−324−300)/18=−623/18,
    Δ=b²−4M=−671/324,
    u=(b+√Δ)/(2 conjugate(λ)),
    w=−18u−λ.

Choose either actual complex square root of negative Δ; conjugate changes its sign. Exact norm |u|²=(b²−Δ)/(4M)=1. By its quadratic equation (or directly real dot expression) u conjugate(λ)+conjugate(u)λ=b, so |w|²=324+300+18b=1. u not in Q(ω): Δ is rational negative with square class −671=−11·61, not −3 times rational square or rational square, hence sqrtΔ not in Q(ω). w cannot be in Q(ω) either by actual relation. u,w are nonparallel: if w=±u (both unit), |λ| would equal17 or19, giving M289 or361 rather than300. Thus these are genuine distinct unoriented planar unit axes from each other and equilateral axes. The five-axis list has actual rational rank3 and relation rank2, actual relations the equilateral triangle and 18u+w+λ=0. It is precisely the exceptional geometry of the earlier forced-center classification; no fabricated numerical list.

Delta is square in each Q2,Q3,Q5. Denominator324=18² is a rational square. T=−671 has valuation0 at each2,3,5, residue 1 modulo8 (for Q2), 1 modulo3 (Q3), and4 modulo5 (Q5); standard p-adic unit square criteria/Hensel. Thus all three relevant prime pairs are swapped split in K; no conjugation-stable place over these primes by the embedding description. At 5, λ=10(2+ω), v5(λ)=1 because norm of 2+ω=3 unit; v5(b)=0. The two roots of its polynomial in L=Q5(ω) have valuations +1 and −1. Direct proof: if t is a root valuation, term valuations in conjugate(λ)u²−bu+λ are 1+2t,t,1. Minimum must be attained at least twice. For t≥0 this forces t=1, for t<0 forces t=−1. Root product λ/conjugate(λ) has valuation0, so both possibilities actually occur, one per root. These two roots are the two split embeddings of actual u. Thus u NOT integral at both split5 places in this true unit base. This refutes any assertion that physical unit length plus triangular forced-center geometry automatically ensures stable prime over2,3,5, or simultaneous split5 integrality. The base remains genuinely three-band (rank2 theorem), and the field may admit other colorings; not a non-six-color or nonROOT example.

## 5. Scope

The split5 trace construction gives another exact actual six-band criterion even when K has no stable 5-place, but only for core directions integral at both actual conjugate split places. Split2 controlled M2 plus exact H₂ integrality extends the previous phase mechanism. The explicit all-split genuine triangle pattern shows why local stability/integrality conditions cannot simply be dropped or assumed for arbitrary rank-two cores, much less all hereditary density-three cores. New progress is arithmetic sufficient conditions and an exact actual obstruction to automatic local-place existence; no general δ4 solution. Both independent reviews passed.
