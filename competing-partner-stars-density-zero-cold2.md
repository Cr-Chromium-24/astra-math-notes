# Cold2 独立复核：competing-partner incidence stars 与 maximal mixed δ_F=0 的完整排除

AI-assisted independent mathematical review (GPT-6.2 Astra Ultra), 30 December 2026 (Beijing). Not peer reviewed.

北京时间 2026-12-30。对象：`even-reserve-competing-partner-stars-complete-mixed-density-zero.md`（作者冻结 v1）。本人从此前独立 dual-PASS 的实际群论/相位接口重建本次证明，先形成独立 verdict ，再对照 Cold1。

## 0. Verdict, exact mathematical advance

**PASS，全稿无实质数学补丁。** 在指定 genuine finite unit-direction menu、minimum non-W、总 δ_D=4、单点真删除 index1 为另行假设的 maximal mixed deficient core 分支中，δ_F=0 的所有合法 rank-four even reserve 已排除（包括任意大小 F 与任意多 relative free quotient directions）。旧结果已排除 q₀=1,2,3,≥5 或 rank4 universal partner，本文通过 genuine double-deletion partner swap、两标签 incidence graph 的星形结构与四个严格负三阶矩证书，完整排除最后的 q₀=4 两 competing nonuniversal partners。结合先前 δ_F=2,1 闭合，在该 no-fullspan-binary-basis、actual index1 minimum non-W residual 中每个 inclusion-maximal mixed-deficient F 必 δ_F≤−1，即 even projected surplus l=4−δ_F≥5，真实 binary torsion deficit t=l+1。

独立核算最终四种矩：
(5,5) EP=−14/27；
(4,6) E[P+C(y,3)/10]=−10/27；
(3,7) E[P+C(y,3)/7]=−1/27；
(2,8) EF≤−8/9（只有 pure small pair 可依赖，其联合概率用边际上界 1/3，不假独立）。所有所用 ≤3 个方向的实际 rational independence 都由嵌入某一合法 exchanged reserve support 证明，small triple 或 small pair 不能嵌入的情形不误算。

实际成功相位给 P，但 partner necessity 和 nonuniversality 使用 **W** 的失败，故定理不是关于 general minimum non-P 的同一结论。未解决 fullspan actual-index-one 分支、δ_F<0、所有 δ4 W、任意 finite menu 或平面 H–N 全问题。旧 rank-four width 证明依赖已审明确命名的 Wang–Xue 外部 flatness theorem，本稿保留该依赖而不增加新 theorem；不作 arbitrary-target rank-four cover 假断言。不靠任何总方向数阈值；是整个结构族排除。

## 1. 直接查验的前置源、严格 standing hypotheses

直接重读 author notes（不是仅接受其 verdict）：
- `even-reserve-support-two-three-winding-moment-closure.md`，特别 §§1,2,4,6,7：每一合法 reserve 适用的 signed balance / partner size bound、universal exchange 的实际同时半根、q₀=2/3 complete 排除、任何 universal closure、two nonuniversal partners 的 precise remaining frontier。本人成为该前置 Cold1 时完整重核过实际 Haar roots、矩及交换；已有独立双审。
- `one-relation-binary-winding-repair-rank-two-quotient.md`，§§1–3,5.2：independently bad core、rank-one true relation repair、forced double localization；§5.1 的 actual reserve deletion order2 与 visible torsion 限制不是 ambient D index1，同样不在本文中混淆。
- `rank-four-even-reserve-sparse-paving-flat-closure.md`，§§2–5：rank3 all-target central extension，parallel-four cutoff，proper-flat split and sparse-paving necessary conditions，q₀≥5 closure 的 precise scope。
- `maximal-mixed-even-reserve-density-two-core.md`（包含此前 strict/weak cuts scope patch），actual generic reserve selection rank l, weak cuts separately no-loop；亦对照前置 `even-rank-three-reserve-uniform-quotient-reduction.md`、完整五列 rank3 theorem；W/P absorption 及 hereditary δ≤3 已双审。
- 前置 external input Jun Wang & Fei Xue, *The flatness and subspace flatness conjectures*, arXiv:2612.28987v1, Theorem 1.1 and §6.2（式 (6.6) 后）, https://arxiv.org/html/2612.28987v1 。此前独立 rank3/rank4 Cold1 已打开主文明确核过 centersymmetric closed covering radius·width≤dimension。其祖先 rank3 also uses Hurkens Flt(2), verified via Averkov–Langfeld arXiv:1412.7676v2 Thm4.3。本文 crucial incidence/moments 完全初等，不重新证明该预印本，也无需新引外部深定理。上述旧 input 的 scope 原样保留。

### 1.1 Minimum non-W / actual mixed cuts

D genuine finite distinct indexed unoriented unit directions with sign reps. G=<D>_Z 实际 finite generated torsionfree group，r_D 是 rational rank（非物理维2）。对每 actual character ψ:G→T，C=[1/3,2/3] 闭中央弧，bad directions 的 r_d∈(-1/3,1/3) unique nearzero real lift。P 要原 actual bad subgroup 的每个 integer relation coefficient sum even；W 要同时 zero real winding 的 bad relations even，经半开 first-three-color bands 的 exact lift ⇒ ordinary6。P⇒W，不反过来。由 actual two-rational-bases absorption 的 W 版本，minimum non-W D 的 proper subsets hereditary δ≤3（已有 P）。Surplus-one extension excludes nonspanning proper δ=3；故 nonspanning δ≤2。不能把这两个用于一般 nonordinary6/noROOT 的假设，作者未偷换。

设 δ_D=4，另外假设 ambient D 的 actual single-deletion index1（至少 true rational noncoloops，足够这里的交换；不由 min non-W 或 ordinary index2 parity theorem 推出）。F 是 inclusion-maximal proper μ_F=|F|−r_F−b_F>4 的 core，b_F actual 在 G/2G 的 residue rank；δ_F=0 本次主情形。H=<F>_Z, Q=G/H（有 torsion 允许），E=D\F, q=r_D−r_F, V=Q/2Q。真实 relative rank matroids ρ(X)=r_{F∪X}−r_F 与 β(X)=b_{F∪X}−b_F。注意 V=G/(H+2G) 是实际 binary group，不是 saturated H 替代。若 t=r_F−b_F，l=4−δ_F，|E|=2q+l，dim_F2 V=q+t，μ_F=δ_F+t。

从 inclusion-maximality，对 nonempty X⊂E，ρ(X)+β(X)−|X|=μ_F−μ_{F∪X}≥μ_F−4=t−l>0。singleton 左≤1 故正 slack 必等1：μ_F=5,t=l+1。每 singleton ρ=β=1，真实 outside rational + binary nonloop。δ_F=0 ⇒ l=4,t=5, |E|=2q+4, dim V=q+5。

F nonspanning 依 actual index1 的 fullspan exclusion：若 F full rational span，取 e∉F，则 e genuine D noncoloop（F still spans），D\{e} 仍生成 G，所以 E\{e} residues must supplement b_F to r_D，即 r_D−b_F≤|E|−1。代回 μ_F=|F|−r_D−b_F=δ_D−|E|+(r_D−b_F)≤3，矛盾。故 F nonspanning（可用 nonspanning δ≤2）。实际 outside 删除生成 Q 使 q+5≤2q+3，故 q≥2。即使更弱表述仅 rational noncoloop 删除 index1，只需存在一个 outside true noncoloop：|E|>q ⇒ 有 nonzero relation support modulo H，该 outside index是 D 的 rational noncoloop；其 deletion 发同样 inequality。后续对新 supplement 的全部 potential 相关删点，F 与 reserve 已 rational spanning，非coloop 条件亦明确满足。

若 E 有四个相对 rank1 的 actual directions R，strict cut gives β(R) independent rank4。Enlarge F'=F∪R，r+1,b+4，δ_F'=2，μ_F'=4，t'=l'=2。q≥2 使 F' nonspanning，任何遗漏在其 rational span 的 direction 加入会令 proper nonspanning δ=3 impossible，所以 F' 是 actual relative flat。其严格 supersets 的 μ≤4 给 weak cuts，v2 generic reserve rank2 true even rows；这里 separately flat 已证 no-loop，才能使用 rank2 all-target cover（不把 weak cuts 单独推出 no-loop）。Proper F' hereditary δ≤3 P，central reserve + independent supplement → P，矛盾。因此前置 "无四 outside parallel" 在当前全部 E 成立，不局限初始 S0。

### 1.2 Actual initial reserve 与 genuine support

旧 mixed selection 通过 generic projection of true torsion-residue kernel 等，得到 E=S0⊔J0，|S0|=q+4，ρ(S0)=q，β-independence rank q+4，|J0|=ρ(J0)=q。证明存在的 auxiliary λ 与其 generic field 只做 rank selection；**valid reserve** 的实际定义只需要这些 rank, cardinality, partition，后续交换无需保持 λ independence。True projected relation lattice R_S0={n∈Z^{S0}:Σ n_s s∈H} rank4，all coefficients even（reduce actual relation in Q/2Q, β independence），绝非 sat lattice；S0 的 rational quotient support C0 = rational noncoloops（真 relation 中 detectable：清 rational H denominators 可以得真行），K0=S0\C0 old relative free coloops。设 U=span_Q(C0 mod H), q0=dim U，|C0|=q0+4，|K0|=q−q0，rational direct sum modulo H。其 actual group structure H+<S0>_Z=(H+<C0>_Z)⊕⊕_{k∈K0}Zk，因任何 nontrivial free coefficients 会在 quotient 给矛盾。

旧 rank4 flat theorem：任 proper dependent relative rational flat A⊂C0，nullity s∈{1,2,3}；其余部分 true projected lattice into actual enlarged H_A=H+<A> 是 R_C0 字面删除 A 坐标的像，rank 4−s, all even, no relative loops by flat; quotient cols rational noncoloops by projecting original span expressions. s=2 双 rank2 可 all-target centralize；s=3 首段 rank3 若相对 support rank≥2 则 coloopless ≥5 column cover，否则四平行已排除，余 rank1；s=1 先 rank1 再 rank3 若剩余 quotient rank≥2 则全覆盖，惟剩余 rank1 才留 proper dependent flat rank q0−1 size q0（circuit hyperplane）。故任何 failure support 每 ≤q0−1 directions independent, proper flat at most q0 marked directions。旧 width criterion 结合 cited symmetric flatness 与低宽四零 closure 给 q0≥5 全闭合，q0=1 已无四parallel 排除。前一 dual-reviewed moment paper 完整排 q0=2/3（含任意 relative free dirs），故当前 min non-W failure 的任何合法 even rank4 reserve 都有 q0=4, |C0|=8, q≥4, K0 size q−4。任何新 exchanged reserve 同受该结构限制：every ≤3 selected support directions independent、proper flat ≤4 marked support elements。此处不是把旧 fullspan matrix 的特殊低宽 pattern 当成“任意有效 reserve”条件，也不是只对 generic original S0 才有的 sparse paving property。本文只使用前述两条真正的必要条件。

### 1.3 Exact preceding partner theorem 的非循环继承

固定独立 bad core ψ_H：F 中每 subset nonspanning δ≤2，two-copy rational matroid union covers all but≤2 via disjoint independent sets A0,B。将至多两 leftovers 放 A=A0∪R，relation rank≤2 ⇒ true genuine low-relation central phase on H_A，divisible T extend to H. 所有真正 bad core directions 落独立 B, subgroup freely generated, parity1; lifted projection to underlying bad subgroup injective，zero old winding kernel。同一 ψ_H 固定用于所有新 reserve 与 moment fiber，不能随想修复哪条 relation 换其 old bad structure。

任取 p∈C0，transfer S=S0\p, J=J0∪p；S q+3 β-independent true even relation rank3、full rational rank q，support rank≠1 因无四parallel；old rank3 theorem 给任何 ψ_H central S。J size q+1 rank q, true projected integer rank-one generator a，a_p≠0；a_j=−a_p λ_j(p)（真实 relation projection into Q⊗Q），允许 a 相对 rational primitive row 非primitive。若 J-supported direction central，剩 bad J independent over H ⇒ P。否则 bad lattice 最多 rank1（因为 fixed independent core）；旧 precise relation row J coefficients n a, n least positive multiple of relation sum h∈H 落 old actual bad subgroup，core coefficients unique。若 no such n ⇒ P，若 parity even ⇒ P，若 actual winding Δ≠0 ⇒ W；failure 要 odd 且 Δ=0。

V'=V/spanβ(S) dimension2，p type nonzero。Actual binary flip killing H,S 对 active noncentral direction r_j 的 signed real lift 变动 −sgn(r_j)/2 if flipped （若 r_j=0 或 |r_j|≤1/6, flip central incl endpoints ⇒ P）。因此 failure 下各非零 dual linear forms 选中的 coefficient sign sums 必零，否则 Δ 变非零 ⇒ W。F₂² 三个 nonzero types 各 form 选两个，三 sums pairwise sum零 ⇒ 各 signed **integer** sum zero。p term非零，必有 another active direction j same nonzero type。令 B=spanβ(S0) hyperplane，same p-type iff β(j)∈B and c_{p,j}=1 in original actual β-basis of S0. Active iff λ_j(p)≠0。

此外对任何 such nonzero-type j，所有 S-central ψ 若 ψ(2j) 不 strictly central，则 binary half flip makes j central ⇒ P；故 failure 要 ∀such ψ,ψ(2j)∈open C。若 2j∉H+<S>, full rational span ensures actual cyclic extension index m≥2，实际 m evenly spaced roots not all in open length1/3 arc，circle divisibility gives valid contrary phase. Hence true 2j∈H+<S>. Decompose S actual relation support C_S and true free cols. Variation any free coefficient n≠0 over closed C interval yields double phase variation length ≥1/3, not all within OPEN central arc. Thus true 2j∈H+<C_S>_Z, C_S⊂C0, so rational j∈U. 这只说明 actual group forced-double 与 rational class，**不保证** β(j) 的 coefficients at old K0 vanish。前置稿 §2 特意区分，本文 full row exchange 保留它们。

所以 potential partner set B0={j∈J0 : rational class ∈U and β(j)∈B}，eligible(p,j) iff c_{p,j}=1 and λ_j(p)≠0；每 p 至少一个。若 exactly one eligible j，p-type signed sum 两项非零，|a_j|=|a_p| ⇒ |λ_j(p)|=1，同一真 row scale 抵消。若 two eligible 仅有 signed addition必要约束（本文除了 optional determinant consequence 不需这些数值）。

旧 bound |B0|≤q0−2：若 q>q0，F∪C0 nonspanning δ=4−q0；任何 E\C0 中 rational class∈U 方向可加而不增 rank，仍 nonspanning δ≤2，所以至多 q0−2 枝；若 q=q0，B hyperplane，V generated by E, J0 中至少2 residues outside B（若唯一 j，D\j 仍 actual generate G violates all remaining in B），故相同 bound。旧 q0=2 使 bound zero impossibility；q0=3 unique universal partner yields common height1 & 8-doubles moment contradiction；旧 §7 对 q0=4 **任何** universal partner（不限定唯一）亦独立排除：9 marks all one-deletions valid reserve, no new coloop via 已闭合低 rank, any triple independent; actual Haar EX=3,E X²=11,E X³=137/3, f=(X−2)(X−5)(X−6) integer X≥2 nonnegative, E f=−4/3; choose phase delete ≤1 bad, true simultaneous half-roots/free K0 → P。双审之前 theorem 到此停止，并没有证明双删除。故可用于当前任何 genuine exchange reserve；不是循环地调用本稿 δ0 closure。由 q0=4 bound≤2 与 each p needs one、no universal，得 precisely two potential j,k in J0，neither universal。这是本文新起点。

## 2. 两标记同时交换的全真实矩阵检验（新稿 §2）

定义 L=C0∪{j,k} 10 个 **distinct marked physical directions**（C0⊂S0 与 J0 disjoint），T0=J0\{j,k} q−2。皆 rational class of L in U，β(L)⊂B。B hyperplane dim q+4, V dim q+5。

### 2.1 Rational two-coordinate / binary two-row data

α_d=(λ_j(d),λ_k(d))∈Q²，λ 是 original **true rational quotient basis** J0 上的坐标。等价将 Q⊗Q quotient by span_Q(T0)（其 independent rank q−2），得投影到 2-dimensional space with j,k basis；不是 claiming T0 actual group primitive 或 integral quotient direct sum。α_j=(1,0),α_k=(0,1)，取 p∈C0 的 α_p。另在 original actual independent residue basis β(S0) 中 unique coefficients c_{s,j},c_{s,k}∈F2:
β(j)+Σ_{s∈S0}c_{s,j}β(s)=0，
β(k)+Σ_{s∈S0}c_{s,k}β(s)=0。
定义 η_s=(c_{s,j},c_{s,k}) for s∈S0（包括 K0 未删，但图 labels 只 L），η_j=e1,η_k=e2。完整 marked S0∪{j,k} cardinal q+6，β span B rank q+4，true binary linear relation space dimension2。两 displayed rows 在 j,k columns identity，所以 independent，span **whole actual kernel**。此处每 row 全部 K0 coefficients 都保留；删 K0 或只写 reduced eight kernel 可能错，这是作者正确的关键点。即使 original K0 free rational，也不意味着这些 η_s 是零，actual torsion/residue 可有所贡献。

每 p∈C0 由 preceding eligibility 至少一个共同 nonzero coordinate α_{p,i}≠0,η_{p,i}=1；故 α_p≠0,η_p≠0。j,k 同样非零。于是 A(d)=Q α_d 是 genuine rational line in Q²，b(d)=η_d∈F2²\{0} 三种 nonzero types，F₂ 直线有唯一非零 vector。相容 pair 定义 A(x)≠A(y) 且 b(x)≠b(y)。

### 2.2 Simultaneous exact exchange（necessary and sufficient）

x,y distinct in L。提出
S_{xy}=K0∪(L\{x,y}), |S|=(q−4)+8=q+4，
J_{xy}=T0∪{x,y}, |J|=q−2+2=q。
二者 disjoint cover E，因 E=K0∪C0∪J0，L∪T0=C0∪J0。

Rational supplement 基础判定：J_{xy} quotient basis iff α_x,α_y full rank projection along T0（α_x,α_y form basis 2D quotient），即 nonzero det ⇔ A lines distinct。证明 T0 fixed independent，adding two generates quotient iff their projected independent; no integrality needed for rational criterion。

Binary reserve 判定：令 R=image kernel of actual linear map F2^{S0∪{j,k}}→B (all marked residues). A dependence of remaining S_{xy} extends by zero coordinates at x,y to element R; conversely any true kernel element with both deleted coordinates zero gives a dependence of S_{xy}. So β(S_{xy}) independent iff restriction map R→F2² at x,y injective. R two-dimensional with displayed basis rows; restriction matrix columns η_x,η_y (transpose convention irrelevant for rank). This restriction injective iff det≠0 iff their nonzero F₂ types differ. This indeed retains every possible coefficient at K0; no coefficient suppressed except exactly x,y=0. Thus necessary and sufficient for β independence. Note if two different physical directions share exactly same α lines and/or η labels, incompatible defined as expected, even though marked distinct.

A **valid** reserve also requires full rational ρ(S)=q, not infer merely β independence (Q torsion can make β larger). Check explicitly: L\{x,y} keeps at least SIX of old eight C0 (at most two deleted). Every proper flat of old rank-four support contains ≤4, therefore any six old cols span U (if not, closure within C0 proper flat containing≥6). Since all remaining L classes in U, their rational span is exactly U. K0 remains independent complement to U modulo H, hence ρ(S_{xy})=4+(q−4)=q and old K0 still relative free cols. All remaining β residues in B, independent q+4 points, span B exactly. Genuine projected relations rank4 even by actual β independence without saturation. Thus compatible iff valid (for this proposed pair form), and U/B/K0 invariants exact.

Check **true** relation support of exchanged S vs candidate eight directions: since K0 rationally free, all true relations supported in L\{x,y}. If any of these eight newly rational coloop, removing all such gives true support of cardinal≤7 with true relation rank4 unaffected (nullity rank4 still all). Its relative rational support rank =cardinality−4≤3; not zero because outside nonloops and relation rank>0. Earlier exhaustive q0<4 theorem for **any** valid reserve excludes this under same non-W standing. Hence all eight true support, q0=4, inherits sparse-paving. No assertion about exchanges in menus that aren't failure, no relying on yet-unproved new closure. This is crucial for independent low-moment embedding.

### 2.3 Eligibility transforms under valid pair, exactly

Potential partners of new S in J_{xy} precisely x,y: they rationally lie U and have residues in B; no T0 direction satisfied both originally (because B0 exactly j,k), and U,B unchanged. Fixed H, true V, same core ψ_H. Thus no new hidden partner from old T0 or K0, and old necessary balancing holds at each p∈L\{x,y}.

Rational new J-coordinates at x,y are coefficients of α_p in basis α_x,α_y: the original T0 span projected to zero, so comparing in quotient gives exact (even if T0 includes some in U, still quotient class formula valid). Binary new coefficients at x,y: choose linear functional ℓ_x on F₂² with ℓ_x(η_x)=1,ℓ_x(η_y)=0. Combine FULL two actual relation rows using its dual coordinate coefficients; yields actual binary relation vector on S0∪{j,k} with coefficients 1 at x,0 at y, and each at remaining s =ℓ_x(η_s). Hence unique true β(x) expansion in β(S_{xy}), c'_{p,x}=ℓ_x(η_p), all K0 row entries present; similarly y. This is exactly coordinates of η_p in basis η_x,η_y; over F₂ relation signs same. Nothing assumes e.g. c_{s,j}=0 for free K0; these equations include those values.

Consequently x eligible at p iff rational coordinate λ'_x(p)≠0 AND binary c'_{p,x}=1. For nonzero α_p,η_p this iff α_p not line of α_y AND η_p not line/type of η_y (coordinates along x vanish exactly when in other's span). Thus **eligible_x(p) ↔ compatible(p,y)**, and **eligible_y(p) ↔ compatible(x,p)**. Orientation signs on α don't affect nonzero, over F₂ orientation sign irrelevant, all physical marks stay original. Previous theorem applied to new valid reserve says every p has at least one eligible and neither x,y universal. No circular assumption about graph shape. Even if original j,k had many dual eligible marks, this equivalence exact.

## 3. Incidence graph 星形强制：no 3-edge path, multiplicities 和 no singleton（新稿 §3）

Construct underlying simple bipartite incidence graph. Left vertices actual rational lines A(d) in two-dimensional projection, right vertices actual nonzero η types b(d) (≤3). Every occupied pair defines edge. Multiple d can share same pair; collapse repeated edges **only for graph structural reasoning**; keep distinct **marks** d for counts and selection. Each vertex has incident edge by definition. Two marks compatible precisely distinct left and right vertices, not necessarily disjoint physical vectors.

### 3.1 Any length-three simple path impossible

Suppose 3 edges forming 4 distinct vertices e.g. left A1–right b1–left A2–right b2. (Other orientation analogous.) Choose distinct marks on end edges and middle edge. End marks x,y have different A,b so compatible; valid pair exchange confirmed §2. Middle mark p shares rational line with one end and binary type with the other. Relabel ends e.g. A(p)=A(x), b(p)=b(y). Then α_p∈Qα_x ⇒ λ'_y(p)=0; η_p=η_y⇒ c'_{p,x}=0. Thus y not eligible via rational, x not eligible via binary. Contradicts prior at-least-one necessity for new actual reserve. This forbids any path with 3 edges/4 distinct vertices, not just induced path (extra chord wouldn't avoid selection). Mark p distinct because middle edge labels differ from ends; repeated incidences don't prevent picking marks.

A finite connected simple bipartite comp with no such path is star: if edge uv had both endpoints deg≥2, choose another neighbor u' of v and v' of u, bipartite sides guarantee these four vertices distinct, form path u'−v−u−v'. Therefore each edge has endpoint deg1. If any vertex deg≥2 in comp, all its neighbors leaves, no further vertices by connectivity → star centered there (left or right). If none, component single edge. Repeated marks on each occupied edge do not change graph proof. Thus within same comp all marks share star center vertex (either same A or same b), incompatible. Between comps no common vertices, ALL pairs compatible. This gives complete multipartite compatibility on L, with component blocks of actual marked directions.

Number blocks m≥2 from original j,k compatible (α and η independent standard bases), m≤3 because each comp contains at least one nonzero F₂² right type and different comps vertex-disjoint, at most3 types. No proof of rank1 projection all directions etc; graph combinatorics only.

### 3.2 No singleton mark block, not no single occupied edge

Suppose block has exactly one mark x. Choose y in other block (exists). Pair compatible, exchange valid. For every p in remaining true support L\{x,y}, p outside singleton x comp, so (x,p) compatible. By new-eligibility exact equivalence, y eligible at **every** remaining p. y potential partner in this valid rank4 reserve, prior theorem excludes universal. Contradiction. Thus each block has ≥2 actual marks (single occupied-edge comp may still contain multiple physical directions and is allowed; authors correctly speak block size marks rather than edge multiplicities). This step is the precise reason later minimum block size making selections for ≤3 subsets works.

Optional determinant identity in author §3 also true: distinct x,p same block, y outside. Pair (x,y) valid; (p,y) compatible, (x,p) not; p has exactly one eligible x. Prior actual integer balance |λ'_x(p)|=1; Cramer's formula λ'_x(p)=det(α_p,α_y)/det(α_x,α_y), denominator nonzero. Thus |det(α_p,α_y)|=|det(α_x,α_y)|. This holds for 2D coordinate projection, not entire U rank4 or integrality statement; not needed to final exclusion. Do not mistakenly derive both partner abs coefficient1 at doubly eligible p; only singleton case supported.

Counterexample tests: absent binary test, no common rational class may still be binary failure; absent rational test, distinct η still might be collinear α. Full actual proof uses both so any selected cross pair valid. A path using repeated incidence only could be fake (same vertices), but explicit four distinct vertices no issue. Graph with two disjoint star comps or 3 allowed, no implicit all marks satisfy same affine height (unlike earlier q0=3 proof). No assumed “on average eligibility” argument: it's every p in every valid reserve under failure that prohibits path.

## 4. Embedding ≤3 marked indices into valid support, actual Haar independence, sizes and construction（新稿 §4）

### 4.1 Exact independence bridge from compatibility, not projections

For M⊂L with |M|≤3, if complement L\M meets at least two blocks, choose x,y outside M one from each. By complete multipartite property, compatible. True support of S_{xy}=L\{x,y} (ignoring K0 cols free) contains M. Since old sparse paving for failure rank4 support every ≤3 actual quotient directions rationally independent, M independent in **full Q⊗Q**. This is more than independence of binary types, and distinct from α projection to Q² (indeed three projected α cannot be independent there). Actual physical marked directions may have repeated α/η labels, and independence conclusion still valid if embedded as above; no false inference “same type implies dependence in actual group” here. If deleting M exhausts all but one block, no guaranteed admissible pair outside, **cannot** assert independence; must handle moments specifically excluding these cases.

### 4.2 Haar on full actual characters

Keep fixed ψ_H. Extend at least one actual ψ*:G→T by divisibility/injective property of T. All ψ extending same ψ_H are ψ*+η∘π, η∈Hom(Q,T), π:G→Q actual. Hom of finitely generated Q compact torus×finite group (including torsional components); Haar on whole compact group, translated to fiber. For any rationally independent actual quotient d1,…,dk (k=1,2,3 used), doubles 2d_i+H generate free subgroup Z^k in Q (any nonzero integer combination zero or even torsional would vanish after tensor Q, impossible). All arbitrary phases on that free subgroup extend to Q via T divisibility. Thus evaluation Hom(Q,T)→T^k onto, compact-group morphism, Haar pushforward uniform T^k; translate fixed offset ψ*(2d_i) uniform still. This explicitly accounts for finite torsion in Q without selecting only identity component. No need these doubled group classes primitive or generate a direct summand: divisibility supplies extension on actual subgroup. Thus joint bad indicator probabilities for these embedded sets equal (1/3)^k. Define I_d=1_{ψ(2d)∈(1/3,2/3)}, marginal 1/3 for each outside nonloop; endpoints good (closed 2C). Not independent arbitrary higher k, not assuming all triples. For possible dependence, only universal joint marginal bounds as per 2+8 case.

### 4.3 Exhaustive block/superblock sizes

m=2 blocks each≥2, total10. Sorted (a,b)=(2,8),(3,7),(4,6),(5,5). m=3 sorted sizes each≥2 and total10: subtract2 each, distribute remaining4 into sorted nonnegative triples: (0,0,4),(0,1,3),(0,2,2),(1,1,2); hence (2,2,6),(2,3,5),(2,4,4),(3,3,4). Combine whole blocks into two nonempty superblocks of respective sorted sizes (4,6),(5,5),(4,6),(4,6). In (2,4,4) combine one 4 and 2 as6, remaining 4; in (3,3,4) combine the two3 as6. Across superblocks always different original comps ⇒ every cross pair compatible. Within merged superblock may be cross-compatible but not used. For three original blocks, deleting ≤3 marked directions can't completely remove two original blocks (each ≥2 ⇒ require≥4), so any such M leaves ≥2 original blocks represented. Thus **all pairs/triples** independent in this three-block case, no problem for merged groups. Two-block case separate moments below. This enumeration exact, no extra case from graph multiplicity.

Let x count bad doubles in chosen small superblock a, y in big b; nonnegative integers x≤a,y≤b. Desired actual phase with x≤1 and y≤1 (not merely total≤2, which could be same incompatible block). If both one, choose those two bad marks from opposite superblocks compatible. If one bad, choose it and arbitrary mark opposite superblock compatible. Zero bad, arbitrary cross pair. Hence there exists compatible deletion pair (u,v) covering all bad marks, support C'=L\{u,v} eight directions all good doubles.

### 4.4 True simultaneous half-root extension & free cols, P construction

For good double, 2ψ(d) outside open central arc iff lies in 2C=closed nearzero arc [−1/3,1/3] mod1. Since 2:T→T exact two-to-one, one of ψ(d),ψ(d)+1/2 in CLOSED C. Choose per-support flip bit. Its actual residue β(d)∈V (β-independent subset of new S due exchange) can be assigned arbitrary bits simultaneously: extend on their span to linear functional γ:V→F₂. Pullback via G→Q→V kills H, add γ/2 as actual character. This maintains ψ_H exactly and all double phases (2γ/2=0 in T), puts all eight selected C' directions central simultaneously. No attempt to choose arbitrary ten phases independently or solve full coefficient zonotope every target. Divisibility only used on true lattice subgroups, not replacing relations by rational saturation.

Restrict resulting phase to actual subgroup H+<C'>_Z. Since C' spans same relative U, old K0 rationally independent mod span_Q(H+<C'>), hence their integer-generated actual subgroup is direct sum with base and mutually free. Prescribe each k∈K0 any central phase via actual direct-sum extension, then extend to whole G by divisibility. Does not require their initial doubles were good,γ vanish on K0 or those coefficients in binary kernel zero. Preserves ψ_H and C' exactly, obtains entire S_{uv}=C'∪K0 central. New J_{uv}=T0∪{u,v} true rational quotient basis independent over H. Its truly bad subset freely generated, group intersects core bad subgroup trivially by projection to quotient rational space, so assign bit1 to each and direct sum with core fixed actual b0. Thus full P certificate, hence W, contradiction to min non-W.

Therefore failure would require **x≥2 OR y≥2 for every actual phase**. Source additionally writes x+y≥3 OR ...; sum≥3 already implies one≥2 because x,y integers; equivalent, merely redundant. Important failure region also includes x=2,y=0 or x=0,y=2, correctly treated by all polynomials. No possibility of bad double needing deletion within same superblock if using success bounds.

## 5. a≥3 splits: exactly supported moments, common cubic identity and sign certificates（新稿 §5）

For two original blocks with a≥3,b≥5:
- every pair removes ≤2 marks from either, leaves both original blocks represented ⇒ rationally independent using embedding.
- every mixed triple (one small/two big or two small/one big) removes ≤2 from a and ≤2 from b ⇒ both remain ⇒ independent.
- every pure big triple removes3 big, b≥5 ⇒ both remain, independent.
- pure small triple when a=3 may exhaust entire a block; **no claim** independence; not used in formulas. Even if dependence strong, calculations unaffected. For m=3 original blocks all such subsets independent as §4.3, so same moment list safe even merged superblocks.

From actual indicator sums x=Σ_{small}I_i,y=Σ_{big}I_j, C(x,2) sums unordered distinct small pairs etc. x C(y,2) uses one small and two DISTINCT big indices; y C(x,2) vice versa; C(y,3) unordered distinct big triples. No repeated indicator counts artificially treated as independent. Haar probabilities exact, so
E x=a/3, E y=b/3;
E C(x,2)=C(a,2)/9, E C(y,2)=C(b,2)/9, E xy=ab/9;
E x C(y,2)=a C(b,2)/27,
E y C(x,2)=b C(a,2)/27,
E C(y,3)=C(b,3)/27.
No E C(x,3) taken. All required joint moments backed by actual valid support embedding.

Define polynomial P(x,y)=(x+y−6)(x−2)(y−2)/2. Independent expansion:
= (x²y+xy²)/2−5xy−x²−y²+8(x+y)−12
=−12+7(x+y)−2[C(x,2)+C(y,2)]−4xy+x C(y,2)+y C(x,2).
Use x²=2C(x,2)+x, etc. Thus no pure third moment hidden. Let s=ab,a+b=10. Then C(a,2)+C(b,2)=45−s, a C(b,2)+b C(a,2)=ab(a+b−2)/2=4s. EP=
−12+70/3−2(45−s)/9−4s/9+4s/27
=(−324+630−270+6s−12s+4s)/27=(36−2s)/27.
Correct for actual moments.

Check **all integer failure counts** 0≤x≤a,0≤y≤b, x≥2 or y≥2:
- x=2 or y=2 ⇒ P=0 irrespective sum.
- both≥3⇒ x+y≥6 and (x−2)(y−2)>0, P≥0.
- both≤1 success, sign irrelevant.
- exactly one≤1 other≥3 ⇒ product negative, P<0 iff x+y>6; if sum≤6 then P≥0. These cover all nonnegative integer counts (no hidden real-interval negatives).

Case (5,5): if one≤1 other≤5, sum≤6, no negative failures, so P nonnegative entire failure rectangle. EP=(36−50)/27=−14/27. Contradiction. No correction.

Case (4,6): if y≤1 and x≤4 sum≤5 no negative, if x=0 and y≤6 sum≤6; only possible negative failure (x,y)=(1,6), P=(7−6)(−1)(4)/2=−2. Add C(y,3)/10≥0 for integer y≥0, at y=6 value20/10=2; all failures corrected. Expectation EP+C(y,3)/10=(36−48)/27+C(6,3)/(10·27)=−12/27+2/27=−10/27. Correct exact and uses pure big triple only.

Case (3,7): y≤1 with x≤3 no negative. At x=0 sum>6 only y=7, P=(1)(−2)(5)/2=−5. x=1 sum>6 y=6,7, P=−2,−5. All negative failures exactly those three. Add C(y,3)/7 nonnegative, y=7 gives 35/7=5, y=6 gives20/7>2, so all nonnegative. Expectation (36−42)/27+35/(7·27)=−6/27+5/27=−1/27. Narrow negative, no coefficient rounding/truncation. **Pure small triple independence not needed**, the correction exclusively y. This is significant because missing one pure small triple could not safely ignore in many cubic proofs.

Each EP corrected<0 while polynomial nonneg for all failure counts. Since Haar a probability on actual full phase fiber, integer bounded counts, contradictory unless positive measure of successful phases x≤1,y≤1. Only need existence. This conclusion does not require continuous polynomial or minimum of body, exact distribution suffices via expectations. Use §4.4 to get true P. All three a≥3 cases pass.

## 6. Split (2,8): possible pure small pair dependence fully respected（新稿 §6）

Occurs only with exactly two original blocks, since for 3 we chose a≥4. For small2,big8:
- any singleton nonloop, marginal1/3.
- every pair of two big leaves 6 big+2 small, both represented ⇒ independent.
- every mixed pair leaves≥1 small and7 big ⇒ independent.
- every pure big triple leaves 5 big and2 small ⇒ independent.
- every one-small–two-big triple leaves1 small+6 big ⇒ independent.
- both small pair could exhaust small original comp; no guaranteed compatible deletion outside, so cannot assert independent. Every triple containing both small marks likewise no independence claim. Source uses only C(x,2) with positive coefficient and bound. 
Thus actual moments
E x=2/3,E y=8/3,
E C(y,2)=C(8,2)/9=28/9,
E C(y,3)=C(8,3)/27=56/27,
E xy=2·8/9=16/9,
E x C(y,2)=2 C(8,2)/27=56/27,
E C(x,2)=P(both small bad)≤min(1/3,1/3)=1/3.
No E[y C(x,2)] assumption, no both-small triple or other higher moment. This bound covers the full statistical/actual torsional dependence possibility, even perfect correlation. It doesn't assume β small pair independent or actual 2d phases offset special.

F(x,y)=−60+40y−20 C(y,2)+6 C(y,3)+28x−17xy+6x C(y,2)+4 C(x,2).
x ranges0,1,2 exactly. Derive factors:
x=0: −60+40y−10y(y−1)+y(y−1)(y−2)
=y³−13y²+52y−60=(y−2)(y−5)(y−6).
x=1 adds 28−17y+3y(y−1)=3y²−20y+28, since C(1,2)=0 ⇒ y³−10y²+32y−32=(y−2)(y−4)².
x=2 adds56−34y+6y(y−1)+4 (C(2,2)=1) =6y²−40y+60 ⇒ y³−7y²+12y =y(y−3)(y−4).
Exact.

On failure region:
x=0,1 → y≥2. F(0,y) ≥0 for integer y≥2, since (y−2)≥0 and product (y−5)(y−6)≥0 on integers (adjacent roots no integer between). F(1,y) ≥0 from square and y−2≥0.
x=2 → all integer y≥0 failure, F(2,y)≥0 since y≥0, adjacent roots 3,4, product≥0 at every integer. Includes y=0,1 as critical failure counts; no sign assumption for noninteger y needed, counts discrete.
Thus exact nonnegativity for entire forbidden count rectangle (even beyond y≤8).

Expectation, use E C(x,2)≤1/3 with positive coefficient +4, so true **upper** bound:
E F ≤−60+40(8/3)−20(28/9)+6(56/27)+28(2/3)−17(16/9)+6(56/27)+4/3.
Common denominator27 numerator:
−1620+2880−1680+336+504−816+336+36=−24,
E F≤−24/27=−8/9. No term involving both-small triple, no use E C(x,2)=1/9, avoids subtle error in assuming rational independence without embedding. If correlation unequal, expectation could even more negative; inequality enough. Hence existence of true phase with x≤1,y≤1 in (2,8) also. Same true simultaneous central extension produces full P.

I also ran a **tiny bounded exact arithmetic sign sanity check** on four finite integer failure rectangles (no heavy job or solver/matroid search): raw P negatives for (5,5) none; (4,6) [(1,6,−2)] exactly; (3,7) [(0,7,−5),(1,6,−2),(1,7,−5)] exactly. Adding stated binomial corrections, all corrected failure counts nonnegative in each rectangle. F on 2×8 count rectangle nonnegative on all failures. Common denominator27 numerator F upper −24 as hand. This is only verification of explicit low-order polynomial identities—the mathematical proof above is hand exact, no computational certification required and no inference from finite search over arbitrary direction menus.

## 7. Why full δ0 branch closes, and honest remaining scope

We assumed hypothetical min non-W standing δ_F=0. True even rank-four reserve selection always exists. q0=1,≥5 already excluded by old parallel/flatness; preceding support 2/3 theorem excluded q0=2,3 including free quotient extras; any rank4 with universal partner excluded. So rank4 exactly two competing nonuniversals. New proof of star partition relies only exact hypotheses for any valid exchanged reserve, no additional unverified matroid claims. Blocks two or three each≥2 exhaust all possibilities for ten marks. Each of four superblock sizes yields actual phase with ≤1 each bad doubles, actual compatible pair omission, support β-independent and rational full new reserve, true simultaneous halves fixing H, free K0 after restriction to actual subgroup, new J rationally independent direct-sum intrinsic parity. Thus full P, hence W, contradiction. Therefore no δ_F=0 maximal mixed core under this min non-W actual-index-one residual of δ_D=4.

Previous δ_F=2,1 maximal mixed cores already impossible by exact even-row arbitrary-target extensions (same actual b,H; δ≤2 because F nonspanning). So in the relevant residual ALL inclusion-maximal μ_F>4 choices must δ_F≤−1. Set l=4−δ_F≥5; exact strict singleton cut still μ_F=5,t=l+1 genuine binary torsion excess. This is a real strengthening: previously arbitrary unbounded q/r with rank4 central reserve could survive; now all completely eliminated. It is not an arbitrary lower finite threshold (N>30 etc) or claim every finite witness has this mixed-deficient no-fullspan property. If fullspan binary-basis branch with actual index1, this maximal core argument may not apply, and negative δ_F cores/higher even reserve l≥5 remain. No assertion all finite unit menus satisfy hereditary δ≤4, nor ordinary-six iff W. 

Actual index1 distinct from reserve-internal order2: full D deletion can generate G while H+<S0> deletion of p index2; proof doesn't conflate. Potential bound q=q0 crucially uses ambient actual index1. Minimum W-failure crucial for the signed winding changes; P-failure alone could yield W via nonzero Δ and not force same balancing. Although every final successful compatible phase gives P, the entire contradiction relies on failure of W, so no general min non-P upgrade, no M2/ROOT result. 
Arbitrary-target rank4 central-cover theorem not proven or needed: new proof picks some actual phase from full fiber, then swaps out its ≤1 per block bad double marks. Centralizes only one appropriate genuine reserve; does not solve all target equations on one fixed predetermined support. Strong enough for full menu W contradiction. 
Expected remaining research value is structural mixed-core deficit constraint, not proximity guarantee to plane solution.

Optional clarity recommendations (no mathematical PATCH required):
- Denote β relation kernel R with all coordinates on S0∪{j,k}; explicitly state η_s for s∈K0 if reader needs them but not used as deletion labels. Author already expressly says full coefficients retained.
- Clarify candidate support exact only under already excluded lower ranks within failure, not unconditional for any unit menu.
- Simplify “x+y≥3 OR x≥2 OR y≥2” to latter two in public explanation, because nonnegative integer counts. No logical error as written.
- Keep small-block size “number of marks” not number of graph edges/vertices, and Haar full Hom(Q,T) including torsion. 
- State the degree3 independence in embeddings refers to FULL Q⊗Q, not α in Q²; author uses correct language.
- δ_F≤−1 conclusion present the exact non-W/index1/maximal mixed no-fullspan conditions in summary. Avoid saying “δ4 solved” when only nonnegative maximal mixed cores closed.

## 8. Cold1 independent comparison and verdict ledger

I reached an independent PASS conclusion before reading Cold1. Then read `competing-partner-stars-density-zero-cold1.md` fully. Its separate proof and expected values agree, including:
* full binary relation map on marked S0∪partners; retain K0;
* rational 6 old directions retain U; no new low support under failure;
* same potential partner set x,y; compatibility ↔ eligibility;
* simple 3-edge path forbidden, comp stars, single mark eliminated not single occupied edge;
* exact independence subset embeddings with 3+7 pure small triple and 2+8 small pair/both-small triples not misclaimed;
* all four signs/E exact, +4 coefficient correct for upper bound;
* actual simultaneous halves and free cols independent extension; strict same core W/non-P scope.
No conflicting independent findings; both reviews PASS.

| Part | Verdict |
|---|---|
| §1 precise actual hypotheses & inherited non-W partner theorem | PASS |
| §2 two-index rational + binary full-kernel exchange; U/B/K0, true support | PASS |
| §3 incidence stars, no 3-edge path, no singleton marks, determinant consequence | PASS |
| §4 support embeddings, actual Haar with possible torsion, sizes, actual P extension | PASS |
| §5 (5,5),(4,6),(3,7) exact signs and E | PASS |
| §6 (2,8) with potentially perfectly dependent small pair, F and E upper | PASS |
| §7 entire δ_F=0 exclusion, force negative maximal core in stated residual only | PASS |

**Final Cold2 PASS.** No extra agents/local computer/publishing. Parent may now use the independently double-reviewed exact structural theorem after checking author and both reviews. 
