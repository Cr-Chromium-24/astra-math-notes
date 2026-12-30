# Cold1 独立数学复核：任意 mixed zero-old-winding phase 的 q=2,3 完全闭合，endpoint-incidence 与真实三元 flat / 圆连通性；q=1 二元限制

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

**PASS。** 冻结作者稿 \`mixed-q-two-three-complete-endpoint-syndrome-incidence-and-three-flat-circle.md\`（25,843 B/109 行）。两项主要证明成立：在 genuine density-five minimum non-W 中给定 nonspanning δ3 core 的真 zero-old-winding W phase，maximal core 若 q≥2 则全部相对情形排除，因此仅 q=1、四个实际 outside marks；其 ambient b₂ deficiency \(r(F)-b_2(F)\le1\)（实际 relative F₂ dimension≤2）。新 incidence lemma 对 q=2,3 loop-free 任意 real phase offsets 正确，不需要 pure order3，也不 presuppose residue-simple；q3 真 dependent projected triple 分支以真实 rank-one relation lattice 固定整 triple 后的单个自由圆参数 marginal Haar 和 forbidden-overlap topology 取得 W，不需有限搜索或 pretend phase independence；binary 弱混合 packing 的实际 even-row halving 与 torsion-affine nearzero gluing 也成立。无数学实质缺口。建议如需优化，可把 §5 最后 half-root gluing 写成直接 row identity 以明确 actual lattice，不需要再借任意“自由选择半平移”的措辞（原 proof 已满足）。仍不排 general mixed q1、无该 W 芯的非uniform minima / fullspan，非全平面结论。

仅独立读本稿与必要原始依赖（特别 prior \`pure-order-three-core-density-five-complete-and-relative-loops-low-codimension.md\` 与 maximal-core q≥4 theorem，W density-gap 定义，prime/mod2 mixed-cut 与 actual divided-row torsion-affine theorem \`strict-exchange-dual-tight-cores-torsion-affine-and-density-five-nonpositive-reduction.md\` §§4–5.1）。未读本稿其他审稿；native authorized 6.2 Ultra，纯抽象数学，不开其他代理/Work/Codex、不自行发布。下面详核各步。

## 1. 真 W 定义、严格 maximal-core ranks 与哪些旧情形已关

给实际 distinct unoriented unit axes 任选 sign。G=<D>_Z literal integer-generated group, finite free abelian rank R=dim_Q span D，非饱和整数格替代。H_X=<X>、r(X)=rational rank, δ(X)=|X|−2r(X); b_p(X) 是 marks 在实际 ambient G/pG 的 image rank, m_p(X)=|X|−r(X)−b_p(X)，通常 b_p(X)≠r(X)。Full G by D generated ⇒ b_p(D)=R。实际 circle T=R/Z；中央 C=[1/3,2/3] mod1 closed symmetric under sign。W phase ψ on H_X: each bad mark e with ψ(e)∉C has exact signed real lift r_e∈(−1/3,1/3)，conditional parity requires every genuine integer relation \(\sum a_e e=0\) with simultaneous \(\sum a_e r_e=0\) has even coefficient sum. Equivalent intrinsic binary map value1 on all lifted (e,r_e) because kernel precisely these relations. “zero-old-winding” is extra property \(\sum a_e r_e=0\) for EVERY unlifted original bad integer relation (not just if zero); together with W implies all true old bad relations even. Neither arbitrary W nor arbitrary P implies this stronger condition. Pure order3 gives all bad lifts 0 but still W parity required. No reverse ordinary6 or scalar inference.

D inclusion-minimal without W, |D|=2R+5, F0 nonspanning δ3 with fixed genuine zero-old-winding W phase. Old actual W density gap: any nonspanning proper sublist δ≤3 (and inherited to every sublist of those), proper prime m3≤4. For nonspanning F≥F0, all extras Y satisfy \(|Y|-2\rho_0(Y)=\delta(F_0\cup Y)-3≤0\). Genuine two-identical rational matroid union splits outside-F0 into Q-independent sides, preset one central extending ψ0 on actual direct sum H0+free marks, circle divisibility extension; all new possible bad in other relative independent side ⇒ any genuine integer relation among bad projects zero coefficient at all new bad; remains old exactly, zero winding + even. Thus every such F admits W with zero old winding. Old max nonspanning m3=4 theorem enlarged actual flat and proved codim1 exclusion given this exact zero-winding W; hence no nonspanning F≥F0 has m3=4. Parent has already verified these dependencies; earlier independent audit of pure3 note gives exact generalization to old dependent bad list.

Choose F inclusion-maximal nonspanning δ3 containing F0, fixed actual extended ψ_H on H=<F>. Since m3(F)≥δ(F)=3, prior no4 and proper gap ⇒ m3=3, b3(F)=r(F). Natural H/3H→G/3G injective because intrinsic free rank r(F) and ambient image rank equal; equivalently H∩3G=3H; literal Γ=G/H has no3-torsion (3g∈H⇒3g=3h,g=h since G free), thus finite torsion coprime3 remains. F full actual rational flat: an omitted original mark in V_F would add one to nonspanning density3 creating δ4 forbidden. Hence E=D\\F all rationally nonloops in Γ⊗Q, rank q=R−r(F)>0, |E|=2q+2. Relative actual β(Y) rank in Γ/3Γ dimension q, ρ(Y) true rational relative rank. β≤ρ for every sublist because subgroup in no3-torsion Γ has intrinsic F3 rank its rational rank, natural mod3 map may collapse but can't increase. Keep all finite torsion and actual branch offsets.

Exact additive ranks: \(M(Y)=|Y|-\rho(Y)-\beta(Y)=m_3(F\cup Y)-m_3(F)\) (both rational rank difference and actual ambient residue rank difference via G/(H+3G)). Thus (1):
- nonspanning Y ⇒ M≤0 since F∪Y nonspanning ≥F0, m3≤3.
- proper spanning Y ⇒ M≤1 by old actual prime gap; any proper Y≤1.
- E full both ranks q, M(E)=2.
- if Y nonempty nonspanning, old δ gap gives |Y|≤2ρ(Y); equality would yield larger nonspanning genuine δ3 F∪Y containing F0, contradict chosen maximality. Hence strict \(|Y|≤2ρ(Y)-1\). Actual q≥2 rational-simple relative list: any two projected parallel rank1 (<q) violate cap1; q≥3 every rank2 flat in E at most3 marks (true rational not residue simplicity). 
- E−{e} size2q+1: cannot ρ<q by M≤0 and β≤ρ, and if ρ=q & β<q then M≥2, contrary proper bound. Thus each single deletion spans rho,β, no relative ternary coloop. 
All hold regardless actual old phase order, no finite direction cap.

Prior actual q≥4 maximal-core centralization closes as verified earlier: extension preserves ψ_H, all B complement of rational basis I central; no new bad relations mix old and outside so W uses only old parity for old zero-lift relations. Prior q2/q3 relative ternary loop-positive cases for arbitrary old zero-winding W phase closed (presets/actual row/real offsets), and prior q=1 for pure3, so here when loop-free needed it is about β in Γ/3Γ, not actual global G/3G. This new proof treats arbitrary mixed ψ_H; no conversion to pure3. Exact hereditary/core conditions retained.

Two group tools used here:
- if Y Q-independent mod V_F, H+<Y> genuinely literal direct sum of H and free generated Y; arbitrary prescribed phases on Y legitimate, extend by circle divisibility.
- if relative rational nullity one, actual row lattice \(L_Y=\{a∈\mathbb Z^Y:\sum a_e e∈H\}\) rank1 (each rational projected relation clears denominators into actual H; finite torsion in quotient merely changes row index). Pick actual Z-generator, not saturated primitive. In rational-simple situation support≥3, hence l1≥3. Real central box C^Y along row n yields closed interval width ||n||1/3≥1, reduction mod1 onto circle. Choose exact sum target ψ_H(Σ n_e e). This solves ALL actual subgroup constraints from L_Y=Z n, defines χ on H+<Y> preserving ψ_H; extend. Does not require each original mark independent or target zero, no false extra relations/saturation. 
- Any genuine extension making newly bad outside Q-independent mod H ⇒ all true integer bad relations (hence in particular zero-winding) have outside coefficients all zero and old W suffices. This is stronger than simply controlling central count; final q3 nonuniform case needs explicit independence.

## 2. q=2,3 loop-free endpoint-incidence lemma: conditional fiber count and forbidden weighted types

Assume within this true relative framework q∈{2,3}, |E|=2q+2, every β(e)≠0, rankβ=q and after deletion full relative rank (Q full used later). We need show existence of actual extension of fixed H-phase with ≥q+2 central outside. Suppose contrary ALL real actual extensions central ≤K=q+1 (integer count bound); in particular any we genuinely preset and relative third-shift. Crucial quantifier “all extensions” permits selecting ψ anew depending on type multiplicity. Not a statement for arbitrary fixed offsets absent preset freedom.

Fix any actual Q-basis of q distinct outside directions, preset all at 1/3 by true direct sum above (not arbitrarily for dependent marks), extend to G. More generally choose such basis selectively later. For a resulting actual ψ, relative F3 functional γ on V=Γ/3Γ yields actual circle character increment γ/3 pulled back, vanishes H, allowed shift labels F3. For mark e let \(A_e=\{k∈F_3:\psi(e)+k/3∈C\}\). Because C CLOSED arc width exactly1/3, any evenly spaced triple of shifted points has ≥1 central. Exactly TWO if any shift hits endpoint ⇒ initial ψ(e) in {0,1/3,2/3}, else exactly ONE (cannot three distinct shifts in length1/3, and two possible only opposite endpoints distance1/3). Check phase0 considered grid even though bad initially, both shifts1,2 give C boundaries. Thus define grid marks c with |A_e|=2 exactly third-grid, no confusion central vs grid. Each of q preset endpoints grid, c≥q. 

Partition all **nonzero actual indexed residue** β(e) by projective type t (including sign multiples in F3). Choose rep v_t, actual nonzero coefficient a_e with β(e)=a_e v_t. n_t=#marks type, e_t=#grid marks therein, c=Σe_t. For s∈F3 set w_t(s)=#{e in t: a_e s∈A_e}; actual scalar normalization accounts for signs ± in same projective class, never equating their phases or shift labels. Because a_e multiplication permutes F3, \(\sum_s w_t(s)=\sum_{e∈t}|A_e|=n_t+e_t=:W_t\). Actual number central after true γ shift is \(N(\gamma)=\sum_t w_t(\gamma(v_t))\), integer. Let total W sum \(T=\sum_t W_t = (2q+2)+c\). Each representative v_t nonzero ⇒ evaluation uniform in F3 over all 3^q linear functionals (count 3^{q−1} per label). Hence mean N=T/3≤K by global contrary bound, so c≤3K−(2q+2)=q+1. With preset c≥q, integer c=q or q+1. If some extension after preset has c larger, directly contradiction to maximum bound; no need choose extension minimizing c or presume unknown additional grid marks remain non-grid. Good.

Conditional-deficiency fiber exact:
Let \(D(\gamma)=K-N(\gamma)\ge0\) integer. For fixed type t and s, fiber γ(v_t)=s nonempty size 3^{q−1}. For each DIFFERENT projective type u, \(v_t,v_u\) F3-independent (valid q=2,3 even with other dependencies), so on that fiber γ(v_u)=r has exactly3^{q−2} γ for each r∈F3. No joint uniform assumption for 3 or more types. Thus
\[
\sum_{\gamma:\,\gamma(v_t)=s} D(\gamma)
=3^{q-1}K-3^{q-1} w_t(s)-3^{q-2}\sum_{u\ne t}W_u
=3^{q-2}\,[3K-T+W_t-3w_t(s)].
\]
Each bracket nonnegative INTEGER (even if factor>1, individual inside literally integer), as (2). For c=q,T=3q+2=3K−1, brackets \(1+W_t-3w_t(s)\); each congruent \(1+W_t\pmod3\), sum over 3 s equal 3(1+W_t)−3 W_t=3. If W_t≡1 then residues all2, hence each≥2, sum≥6 contradiction. Thus no W_t≡1. If c=q+1,T=3K, bracket \(W_t-3w_t(s)\) and sum0, nonnegative -> all exactly0 or equivalently mean total defect0 implies each γ N=K. Thus W_t divisible3 in every type. This exact congruence restriction stronger than mean, valid for q2 factor 3^0=1 and q3 factor3. No hidden assertion w_t equal for different residues, repeated type values permitted arbitrary initial phase. 

### Excluding singleton type

If any n_t=1, take actual Q-basis from E−its mark possible by single deletion full rho property. Preset q of those at1/3; if resulting c=q, singleton not among those q marks and hence e_t=0, W_t=1, impossible mod3 condition. If c=q+1, maybe singleton extra grid or not, W_t=1 or2, neither divisible3. If c>q+1 contradiction mean. Exact cases all; no false assertion that initial singleton cannot independently land grid (c=q+1 considered). Therefore under contrary optimal bound no singleton projective type.

### q=2 multiplicity partitions

Indexed nonzero residues span rank2 ⇒ at least2 projective types. All n_t≥2, total6 ⇒ only unordered partitions (4,2),(3,3),(2,2,2). This remains true with no more than4 possible F3 rank2 projective lines, but exact end counts suffice. In (4,2),(2,2,2), choose both marks in type with exactly2 and preset both at1/3; genuine relative Q-simple list ⇒ two rational independent basis q=2, actual direct-sum arbitrary phases even if β parallel. Both grid hence e_t=2,W_t=4 independent of any other grid marks. Contradiction either c=q (4≡1 prohibited) or c=q+1 (4 not divisible3). For (3,3), pick one mark from each type, true rationally independent; preset both at1/3. If c=2 exactly presets, both types W_t=3+1=4 ⇒ contradiction. If c=3 only one extra grid overall, at least one type has exactly one grid => W_t=4 ⇒ violate divisibility. c>3 mean. Done.

### q=3 multiplicities

At least3 types to span genuine rank3, each≥2,total8 ⇒ partitions (4,2,2),(3,3,2),(2,2,2,2) (more types impossible). Each has a type with exactly2 marks rationally independent despite parallel residue. Complete this pair to actual 3-element Q basis from E (span rank3; can choose outside true Q span of pair). Preset actual all3 to1/3 by true direct sum. Both type members grid hence W_t=4, contradiction in both c choices. No type singleton by previous; partitions exhaustive. 
Therefore contrary K impossible; existence of actual extension centralizing ≥q+2 outside. This is actual endpoints + finite projective incidence, not just fixed offset average or use of arbitrary residue phase assignments as actual Q presets. No order constraint on old ψ_H or torsion, no numerical enumeration beyond partitions of indexed sizes.

§2 entire PASS.

## 3. q2 closure and q3 no-dependent-triple branch

If relative β-loop present in q2, independently audited prior theorem closes (positive loops case); no need revisit. If loop-free, preceding lemma gives ≥4 of6 outside central, remaining ≤2 Q independent by strict nonspanning simple. All full actual bad relations have zero outside coefficients, old W hence D W contradiction. q2 all phases including arbitrary mixed zero-old-winding core. 
For q3, if NO rational dependent triple among actual E, simplicity plus rank3 implies any ≤3 outside marks independent. If β-loop present, prior theorem covers. Otherwise incidence gives ≥5 of8 central, remaining ≤3 independent ⇒ W. This would not suffice if there is dependent triple. Author explicitly separates that case rather than conclude from count alone. 

## 4. q3 dependent projected triple: true full rank2 flat and five closed marginal sets on one actual circle

Suppose q=3 and actual rational dependent trio T0⊂E. Simple ⇒ any pair independent, rank(T0)=2. Any fourth outside mark in V_span(T0) (relative to V_F) would give nonspanning relative rank2 four-mark list, violate strict cap3. Thus T0 true FULL relative rank-two flat of indexed list. Actual integer relation lattice L_{T0} rank1 (rational nullity1); support all3, actual generator l1≥3. Via old literal one-row central box solve exact fixed ψ_H row target, define character on H+<T0> and extend actual ψ1 to G, all3 T0 central. No assumption T0 shares ternary residues/full intrinsic group/equilateral/torsion-free sublattice. 

Fix ψ1 on \(H'=H+\langle T_0\rangle_\mathbb Z\) (true subgroup, not saturated). G/H' f.g. group rational rank \(R-(r(F)+2)=1\), may finite torsion including primes unconstrained after adding T0 (do not use old no3torsion of Γ now). Quotient by its finite torsion is infinite cyclic, pick primitive coordinate. Vary actual free rank-one character t∈T pulled back to G, vanishing whole H′ and killing finite quotient torsion. This keeps ψ_H and all T0 phases as actual fixed central. For each of remaining five indexed marks R0=E\\T0, genuine rational image in G/H' nonzero due T0 full rank2 flat; hence free coordinate k_e nonzero integer (sign arbitrary). Actual phase function ψ_t(e)=ψ1(e)+k_e t mod1. Multiplication by nonzero integer on circle preserves normalized Haar distribution: each individual phase uniform. No need joint independence, integer coefficients distinct, or any quantitative angle assumptions. Set \(A_e=\{t:\psi_t(e)\in C\}\) genuinely closed (C closed, continuous circle homomorphism plus offset) nonempty, \(\mu(A_e)=1/3\) exactly (closed endpoints Haar zero). This gives sum of 5 measures 5/3, no counting at individual boundary yet.

Assume every extension still fails W. Fix any parameter t. If it belongs ≥3 of these A_e, then ≥6 outside central (incl 3 fixed T0), leaving ≤2 true independent → W. So **pointwise** at most2 among A_e, including endpoints because central closed. If t∈A_i∩A_j, with distinct i,j from five, then central includes exactly two additional (at least pair, at most2). Remaining bad outside are precisely the other THREE R0 marks (all T0 already central). If that complementary genuine triple is rationally independent mod V_F, then W immediately. Thus under non-W any nonempty pair intersection requires complementary THREE actual dependent projected marks in **original** relative rational matroid E modulo V_F; not rank1 quotient after freezing T0 (in which all are parallel). Even a single t intersection with measure0 must be allowed only by such complementary true dependent triple. No inference on residue ranks from this step.

### True combinatorial cap of allowable pairs

Any two distinct actual dependent triples in R0 share AT MOST one index: if common≥2, common independent pair by rational simplicity spans each one's rank2 space; union at least4 distinct marks all in same nonspanning rank2 relative flat, violating |Y|≤3. R0 has only five marks, two size3 subsets must intersect≥1, so exactly1. Their respective size2 complementary index pairs in R0 are DISJOINT since triple union =R0. Thus there can be at most2 such triples, because their complements are pairwise disjoint 2-element subsets of five. Hence among all actual pairs {i,j}, at most TWO allowed pairs have possible A_i∩A_j nonempty; if two, they are disjoint in indices. Not asserting such triples necessarily exist or intersections positive; forced count later. Different potential pair even if β-parallel irrelevant; this is genuine rational dependency exactly under strict cap3. 
Triple intersections of A sets empty pointwise from ≥6 central contradiction.

### Haar finite inclusion-exclusion and real connected circle contradiction

Each A_e closed with measure1/3. Because all triple intersections empty, true finite inclusion-exclusion:
\[
\mu\left(\bigcup_{e∈R_0}A_e\right)=5/3-\sum_{i<j}\mu(A_i\cap A_j).
\]
At most2 allowed nonempty pair intersections; each ≤min individual measures=1/3. Hence union measure≥5/3−2/3=1. Circle has measure1, so equality and both allowed pairs indeed must exist with intersections each measure1/3; if fewer pairs or smaller measure contradiction already. Their disjoint pair indexing uses four of five, leaving one singleton e*. For that e*, every intersection with any other A_j forbidden, hence A_e* disjoint pointwise from all other four (not just almost everywhere). Nonempty closed since measure1/3. Union B of other four closed finite, nonempty, disjoint. Overall union all five is closed subset of circle and full Haar measure; complement open, if nonempty contains open arc positive measure → impossible ⇒ union entire actual circle. Then connected circle decomposed into two disjoint nonempty closed sets A_e* and B, contradiction (each is also open as complement in circle). This rules out even arrangements touching only endpoints because forbidden pair intersections include any single parameter, and central closed ensures boundary counted. If C open or almost-everywhere only sets, would fail last step; present definitions precisely closed. No countable/infinite-additive misuse; finite inclusion-exclusion and normalized Haar for explicitly continuous actual free orbit. 

Therefore under genuine rank2 dependent triple case, some actual t yields either ≥3 of remaining central (leaving bad≤2 independent) or pair with true Q-independent complementary triple (leaving rank3 independent). Either actual W. This case entirely independent of relative mod3 assumptions or ψ_H order, as long as setup strict cap etc holds, so also includes loops if not previously covered. The q3 uniform-on-triples case before already closed, hence q3 all. This is true “control remaining independent bad marks,” not merely count bound or changing their winding by informal detachment. 

§4 PASS. Nice genuinely connected-circle proof, irreducible use of one full relative rank2 flat and closed central-band endpoints.

## 5. Final q1 actual ambient binary deficiency ≤1: strict-cut exclusion and weak-cut halved-row gluing

With q≥4 earlier, q2 and q3 now excluded, maximum nonspanning δ3 zero-old-winding W F in hypothetical D must q=1. |E|=2q+2=4; this is size of *outside over maximal F*, F rank/size unrestricted. Pure3 q1 already closed prior. Mixed q1 left; prove necessary ambient F2 deficiency \(t_2=r(F)-b_2(F)\le1\). 

Definitions b2(X) in ACTUAL global G/2G, m2=|X|−r−b2; m2(D)=|D|−2R=5. b2(F)≤r(F) from actual H/2H map, so t2≥0 integer. \(m_2(F)=\delta(F)+r(F)-b_2(F)=3+t_2\). Relative actual binary quotient dimension \(\dim G/(H+2G)=R-b_2(F)=1+t_2\). Do not assert no2torsion (cannot, t2 may1); no3torsion irrelevant to mod2 dimensions except prior m3=3 setup. 

### 5.1 Strict mixed cut P excludes m2(F)>5

If any X of D has m2>5, choose inclusion-maximal P with m2(P)>5 containing X (finite). Whole D not such, P proper, outside nonempty. For any nonempty Y outside P, m2(P∪Y)≤5 by maximality, including whole D. With true relative Q and binary ranks \(\rho_P(Y)=r(P\cup Y)-r(P), \beta_{2,P}(Y)=b_2(P\cup Y)-b_2(P)\), exact 
\[
\rho_P(Y)+\beta_{2,P}(Y)\ge |Y|+m_2(P)-5\ge |Y|+1 .
\]
For singleton e, each rank ≤1, left≤2, right≥2, implies m2(P)=6, both ranks1 for EVERY outside e. Thus P true nonspanning (outside marks Q-nonloop), full relative rational flat (no original indexed outside mark in V_P). This does NOT require any fullspan hypothesis; a spanning P would all rho=0 impossible. Also weak matroid union inequality for all Y (stronger strict bound above), so actual two-matroid packing I rational quotient basis (nonempty by nonspanning) and J actual relative β2-independent, partition E_P. Can ensure I full by moving needed Q-independent additions from J. Prior exact mod2 critical theorem §5.1 says ANY such P with ambient m3(P)≥3 contradiction, using actual divided-row double-band gluing and hereditary mod3 excess≤1 (as reconstructed below also for weak cut). It uses P proper W by minimum, no old independent-bad/P requirement or old scalar. It keeps literal torsion and actual phase target.

Suppose F m2>5. Maximal P containing F as above must nonspanning; but q(F)=1 and F full rational flat, ANY strictly larger subset adds a Q vector outside V_F, hence spans full V_D. Therefore P cannot strictly contain F; P=F. Then m3(F)=3 exactly, prior theorem excludes. So m2(F)≤5. No hidden use of m3 gap as m2 gap, explicitly maximum m2>5 and old mod2 cut.

### 5.2 Equality m2(F)=5 yields actual weak binary/Q packing

Suppose m2(F)=5. Any strictly larger F∪Y spans full D rationally because q=1 & full flat. If m2(F∪Y)>5, enlarge to maximal P nonspanning as just proved, impossible since contains spanning set. Hence for all Y⊂E (including empty and whole) m2(F∪Y)≤5. Subtract actual rank identity from equality m2(F)=5:
\[
|Y|-\rho(Y)-\beta_2(Y)=m_2(F\cup Y)-m_2(F)\le0.
\]
So ordinary actual mixed matroid union gives partition E=I⊔J, I Q-independent, J independent actual relative G/(H+2G). Since q1 and no outside Q loops, ensure I a full basis (one mark): if empty move any e from J to I, preserving J independence, or same general augmentation while I not spans. Thus I nonempty, J actual other outside. Strict cut not needed for this weak packing; cannot silently claim m2(F)=6 here. 
Now reconstruct previous actual divided-row affine glue at this weak cut from original definitions.

### 5.3 Actual even-row lattice A_J and its halving; exact relative affine target, rank inequality

Let \(A_J=\{a\in\mathbb Z^J:\sum a_j j\in H\}\), actual relation lattice over H of genuinely generated subgroup in G. For any a in A_J, reduce relation modulo (H+2G), get \(\sum(a_j\bmod2)\bar j=0\) in actual relative β2 list J; β2 independent ⇒ each coordinate even. Thus A_J⊂2Z^J, define \(K=A_J/2=\{k∈\mathbb Z^J:2k∈A_J\}\), actual integer subgroup, A_J=2K by exact definition (not arbitrary saturation to all integer points in rational span). Define Γ_J=Z^J/K with standard coordinate marks \(\bar e_j\). They have same rational ranks as original relative J: rational span of A_J is the full relation space over H because rational dependencies can clear denominators into true H, and K⊗Q=A_J⊗Q. Hence rank of any coordinate subset X exactly ρ(X) (free image dimension in quotient), each standard mark genuine nonzero rational image since original e_j outside full rational flat. Γ_J possibly torsion (halving actual relation rows not require saturated lattice) retained in affine theorem.

Define true homomorphism \(\lambda:K→T\), \(\lambda(k)=\psi_H(\sum 2k_j j)\), well-defined actual target in H. Extend λ to actual Z^J by T divisibility (subgroup not saturated allowed), choose actual offsets t_j=λ_ext(e_j). Then existence of character φ on Γ_J with each \(x_j=t_j+\phi(\bar e_j)\in L=[-1/3,1/3]\bmod1\) is exactly solving every literal doubled row \(\sum k_j x_j=\lambda(k)\) for k∈K, i.e. x phase functional on Z^J restricting λ; any such x differs λ_ext by a genuine char vanishing K. No arbitrary inconsistent independent row targets; actual ψ_H linear. This is torsionful arbitrary affine system, not scalar of old H nor prescribe new unproven W target.

Modulo3 space of Γ_J is \(\mathbb F_3^J/(K\bmod3)\) (K reduced image span). Since A_J=2K and 2 invertible in F3, literally K mod3 = A_J mod3. Thus this vector space canonically same as mod3 quotient of actual subgroup \(L'=\langle j+H:j\in J\rangle\subset G/H\), whose actual integer generators relation kernel exactly A_J. Natural map \(L'/3L'→(G/H)/3(G/H)=G/(H+3G)\), may lower rank, sends standard marks correctly. Thus for every X⊂J,
\[
b^{\Gamma_J}_3(X)\ge\beta_3(X)
\]
with left ambient residue rank of Γ_J (NOT intrinsic subgroup generated by X; if restrict to subgroup ranks only larger), right actual relative original beta. Equality of vector spaces modulo3 used **only** row reduction equality (no rational saturation, no altering torsion by doubling; indeed \(\mathbb Z^J/A_J\) and Γ_J may differ torsion2 etc but mod3 same). 
I nonempty ⇒ F∪X proper for every X⊂J (q1 I one missing index), so old m3 gap ≤4 and m3(F)=3 imply
\[
M_3^{\Gamma_J}(X)=|X|-\rho(X)-b^{\Gamma_J}_3(X)
 \le |X|-\rho(X)-\beta_3(X)
 =m_3(F\cup X)-m_3(F)\le1 .
\]
Holds for every subset (hereditary mixed surplus≤1), not just total. True affine nearzero theorem for f.g. torsionful Gamma with marks nonzero rational and arbitrary original offsets applies exactly (old §5 theorem with condition every X, proof mixed union/one-extra extends torsion by actual direct sum and divisibility). Does not require full rank mod3=r, can handle actual torsion; in this instance enough. Thus actual solution x_j∈L with every k row target. 

### 5.4 Actual central half-root gluing and contradiction

Make this step completely explicit, no need unspecified “half shifts”: since \(2C = L\) in T (real double interval [2/3,4/3] wraps precisely [-1/3,1/3]), for each j choose a root y_j∈C of the actual \(2y_j=x_j\bmod1\). For each true relation row a∈A_J, write a=2k, k∈K exactly, then
\[
\sum a_j y_j=\sum k_j(2y_j)=\sum k_j x_j
=\lambda(k)=\psi_H(\sum 2k_j j)=\psi_H(\sum a_jj).
\]
Therefore maps on H and these chosen central J phases agree with ALL ACTUAL integer relations. Define actual character on H+<J>, well-defined; extend to G via circle divisibility. This equality also shows either half-root choices leave all row sums unchanged (because A even), so genuine independent relative half shifts if one wants that language. No need solve extra saturated row or separately prescribe old phases (held by exact target). All outside possible bad in I one genuine rational nonloop, independent relative; any actual bad relation projections force outside coefficient zero, old W gives D W. Contradiction. Same algebra is old divided-row weak mixed-cut lemma; neither maximality of mod2 strict P nor strict M0<0 needed once actual weak binary packing J established, genuine target and rank bound do all work. 
Thus m2(F)=5 impossible, >5 also impossible; \(m_2(F)\le4\), t2≤1, relative dimF2=1+t2 ≤2. Necessary restriction in q1 only, no proof that no rank1 residue configuration feasible. Distinguishes ambient binary deficiency (r−b2 image) from intrinsic H/2H dimension; not claiming H has binary rank≤2. Old m3=3 fixed. No use of false “every proper m2≤4” (actual prime gap valid p≥3 only, using maximal m2>5 and weak packing argument here). All §5 PASS.

## 6. Overall conclusion and scope

The new endpoint-syndrome finite-field proof rules out q=2 and q=3 loop-free **even arbitrary real mixed phase offsets**, with actual preset q rational directions and actual thirds; it uses q≤3 to exhaust projective multiplicity partitions as above, not arbitrary high rank. q3 dependent trio proof is independent of β loops / phase order and uses actual full relative Q-flat + one rank-one actual row to freeze three marks, on literal free circle each of other five physical phases marginal uniform; exact closed forbidden pair separation & connectedness excludes all possible overlap patterns. No averaging trick relying approximate interior or ignoring boundary contacts. Combined with verified q≥4 and loop cases, maximum density3 nonspanning core of a putative minimum non-W density5 with some zero-old-winding W F0 must have q=1, exactly four original outside directions, relative actual binary dimension≤2. Pure order3 q1 already excluded separately, now unresolved mixed case; F0's pure phase would allow prior full contradiction, consistent. 
No claim every minimum non-W density5 contains such a core, nor zero-winding W follows from arbitrary P/ordinary coloring/scalar-minimum nonuniform, nor general fullspan closure or fixed bound on original R. Old transitive dependencies (including Wang–Xue) retained. Nothing here claims plane χ=6/7 decision.

Final detailed checklist:
- §1 PASS exact inherited maximal nonspanning setup, old W and zero-old-winding scope, actual inject3/no3torsion, ranks mixed vs strict density, every single deletion full, pure/loop closures only relative β.
- §2 PASS real endpoint-presets actual lattice, A_e two choices iff complete third grid incl0, w_t indexed normalization, exact fiber formula and mod3 constraints, singleton exclusion and exhaustive q2/q3 partitions.
- §3 PASS q2 ≤2 remaining simple independent.
- §4 PASS q3 uniform triple side; genuine dependent triple full rank2 flat, actual one-row offsets, free orbit Haar marginal; at most2 allowed complementary CENTRAL pairs disjoint by rank2 cap + five indices; pointwise no boundary intersections beyond allowed, finite inclusion-exclusion, closed-full circle and nonempty isolated closed index partition contradiction.
- §5 PASS prior maximal m2>5 P actual singleton ranks1 and nonspanning, q1 full flat forces P=F and m3≥3 old exclusion; m2(F)=5 weak rational/actual binary packing; A even via compact true quotient, K=A/2 exact; mod3 row spans literally same but map to ambient rank not necessarily injective; actual λ offsets and nonloop marks satisfy hereditary affine M≤1; central roots give exact all actual row identities and old W. Relative binary dim≤2 necessary only.
- §6 PASS scope as described. No mandatory mathematical corrections.
