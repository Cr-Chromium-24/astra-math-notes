# Cold1 独立审计：torsionful arbitrary-affine mixed surplus 3 的 rank≤4 与 density-five low-m3=2 core

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

2026-12-31。冻结作者稿 `torsionful-affine-three-surplus-rank-four-and-density-five-mthree-two-core-reduction.md`，22155 B / 79 行。第一次独立全审，无另一审计先验，无外发。

**结论：全文主数学 PASS。** Actual arbitrary affine minimal mixed h=3 的 rational rank 与 intrinsic mod-three rank 均≤4；即使 actual group 有 torsion 或 projected vectors nonunit/parallel。低 m3 branch 的真实最大 nonspanning m3=2 full flat F、Γ literal relative group、q≥2 outer line β independence、whole E genuine h3 且 q,b≤4/|E|≤11、q1 的两种余类及 d,b,no3torsion 关系全部成立。一个轻微范围精化：§4 q=1 的 intrinsic h'=2 四-mark obstruction **必为 proper Y⊊E**（不只是 “may be proper”），因 whole E 的 actual M(E)=3，且此四位的 ambient β(Y) 实也=1（proper M≤2 与 intrinsic b'=1）。不影响主结论，可在定稿明确。全过程无假 unit norm、自由 Γ 或 actual saturation；没有全 density-five W/全平面定理。

## 1. 上游实际 arbitrary affine 及 finite-field theorem 的精确核查

实际读取数学前置来源：
- `strict-exchange-dual-tight-cores-torsion-affine-and-density-five-nonpositive-reduction.md` §§4–5，true torsionful arbitrary offsets、prime W gap、hereditary mixed≤1 与最小≤2 residual 的实际群版。
- `affine-one-spare-torsion-jump-and-modthree-centralization-codimension-one-rigidity.md` §§1–2，strong one-spare gap 与 genuine rank1/b3=1 four-mark（排除旧 five torsion branch）；§4 genuine-unit physical zero-extra 末步；§5 pure F3 essential nullity3 permanent theorem。
- `affine-nearzero-modthree-mixed-union-all-sparse-two-extras-and-density-five-positive-core-closure.md` §§1–3，actual mixed absorption、one-extra and two-event cover classification。
- `hereditary-density-five-relative-doubleband-rank-three-and-packing-residual.md` §§2–3，**明确任意非零 rational vectors** 的 arbitrary prescribed target / relation-rank≤2 theorem，允许 parallel/repeated/nonunit，不假 real planar unit geometry。
- `genuine-affine-density-three-rank-four-reduction-and-scalar-crt-residual.md` §§1–4，旧 genuine-unit all-nonzero affine3 的 finite field exchanges；分开查哪些使用 r=b 或物理旧排除。
- `density-five-fullspan-residual-modthree-quartet-or-two-deletion-scalar-structure.md` §§1–5、已审 universal hereditary≤3 scalar/actual W gap 及低 mixed branch。

真正 arbitrary affine setting：Γ finitely generated abelian，由 finite indexed list S 生成，每个 v_e∈Γ⊗Q 非零（不能允许 rational loops，实际 torsion 元自身 would be loop）；允许实际 indexed 不同 marks 的 rational projections parallel 或重复。r=rational rank、b=dimΓ/3Γ，true ranks r≤b 由结构分解，与 un-torsion-free 群不同。任 subgroup Γ_X→Γ 的 intrinsic mod3 image rank 可以大于 ambient b(X)，故重取 inclusion-minimal infeasible actual sublist 时自身 hereditary M upper bounds 仍成立（r preserved, b intrinsic≥ambient）；没有将这些 ranks 等同或把 Γ quotient 饱和。

具体 actual target：固定 offsets t_i∈circle，求 true ψ:Γ→R/Z with t_i+ψ(e_i)∈L=[−1/3,1/3]。相对混合 absorption：I rational independent modulo core true rational span, H_core⊕Z^I 实为直和，令 I offset-after-phase=0，extend circle by divisibility；J independent in actual Γ/(H_core+3Γ)，给各 J 的第三步安全值（unsafe 为开放1/3弧，3 equally spaced 至多1 unsafe），实际 shift annihilates H_core、I 在0, ±1/3 都安全。真实 inclusion-minimal infeasible 的每个 proper sublist 有某 actual feasible phase（不是固定旧 phase），take maximizing proper mixed excess core ⇒ strict m(U)<h by matroid union；更强 one-spare gap 来源 §1：若 proper U has m=h−1 而 mod3 不满，外 relative two basis 加一 extra，非零 extra 用两个 ≥2 safe lists intersection，零 extra 通过真实 rational swap 或扩大到 zero-support core（J nonempty 确保仍 proper，zero relative residue 使 quotient 不变）。若 b(U) 满但 r(U) 不满，则全 rational flat 余 q+1 nonloops，真 relation lattice rank1（clearing denom to literal subgroup），其 row generator ℓ1≥2，任意 actual target 的 closed L box image length≥4/3，故可 solve，矛盾。两分枝不倚赖 equal-unit 或 r=b。因而 m=h−1 proper 必同时 rational and residue spanning。

**Abstract relrank≤2 feasibility scope 确切。** 读 `hereditary_density_five_relative_doubleband_rank_three...` §2 明言任意有限 indexed nonzero rational vectors，repeats、parallel、不限 norm 或 dimension，target 是 true saturated free rational relation lattice R 上任一 circle character；§3 s≤2 theorem 由 rank1 区间、rank2 box 的 symmetric flatness（Wang–Xue v1 dimension2 width input）及短 row length2 的 full rational line contraction/Haar proof。无物理等单位假设。对 torsionful marks actual relation kernel K⊂R 同秩 possibly nonsaturated（FGA torsion finite），原实际 target 为 τ(n)=Σ n_i t_i for n∈K。circle divisible 将 τ 扩到 R；解 L 值 y_i 后对 K 仍恰满足原 τ，故 y_i−t_i 在 actual Γ_Z 上合法下降成 genuine character。这个 sufficient construction 是加约束而不是把 K 原方程删除或把 actual torsion 强行改成自由 quotient。rank-one 情形甚至直接用 actual K 的真非零 Z-row ℓ1≥2、L image length≥4/3 即可。故新零额外 proof 可合法使用 arbitrary affine relrank2，不是误套“genuine unit three-band relation-rank2”那个不同定理。

旧 torsionful hereditary M≤1 feasibility 及 M≤2 refined exact four-mark residual 实读确认成立于上述 actual setting：h=1 的 nonzero extra 两安全列表相交；zero extra 真 rational exchange 或 zero I-span rank1 interval。h=2 先选 maximizing zeros，排 zero extra，F3 two-cover cases, support exchange，原 rank1/b=2 five-mark 由 finite free character orbit 的 forbidden label jumps 排（actual torsion fixed）；剩 exact minimal rank1 four-mark intrinsic b=1。当前 h3 proof 仅调用该结论，不把 prior genuine physical unit-based zero-extra contradiction 运输进 abstract Gamma。

## 2. 新 theorem 的 t=2/t=1 true zero-extra reduction

在真 inclusion-minimal h=m(S)=3 affine-infeasible 且 genuine list generates Γ 下，strict mixed gap 给 max_X m(X)=h，matroid union 取得 disjoint full rational rank r basis I、mod3 rank b basis J、另3 extra；选 I 的 complement B spans b、|B|=b+3 且 I 中 actual zero β marks 数最大。r>0 因 nonempty failure and nonzero rational directions，b≥r。

若 p∈B 的 β=0，且某 x∈I true rational support coefficient 非零、β(x)≠0，则 rational exchange p↔x 后 B 仍 mod3 spanning（删个零加任何），I 的 zero count 提高，矛盾。因此每 zero extra 的 rational support 仅 original zero I subset。全 zero list Z 的 actual r=|I_zero|（zero I 自身 independent、其他 zero 都在其 span），β ambient0，故 m(Z)=|Z|−r(Z)=zero extras t。Z proper because B spans nonzero b，strict m(Z)<3 ⇒ t∈{0,1,2}。

t=2：在 literal H_Z 解决 arbitrary offsets (relation-rank2) 由 §1 exact rational kernel/saturated-extension theorem，而非几何单位定理。其他 I directions 真 independent modulo span Z（原 I 为基，Z span 等于 I_zero span），故可在 H_Z 与其 actual free direct factor preset offset-after-phase0，extend to Γ。第三步 shift fixes Z（其实际 ambient β均0），其他 I 总安全。B 的 nonzero list spans b、长度 b+1，选 actual mod3 basis J 与唯一非零 extra。J coordinate lists 每个≥2 值可接受，extra 的 nonzero functional 要求至少两个 values；任选一支持 variable，固定其余 safe choices，该 variable 的 pullback list≥2 与其自身≥2 相交 over F3，得所有 scalar-like affine coordinates in L，矛盾。通用 arbitrary lengths/actual torsion，无 r=b needed。

t=1：单 zero extra p；先在 Z 的 actual rank1 problem 求 safe，剩余 I neutral，同上 extend；B\p actual nonzero list rank b、length b+2、nullity2。失败意味相应 nonzero forbidden ordinary affine hyperplanes 在真正 F3 dual 上覆盖，择 essential subcover C；由 finite cover theorem nullity恰2，rank c∈{1,2}，C either 三平行非零类型，or 四 distinct projective types in true plane. 其 noncoloops 全 C，因 C relation dimension=整个 B\p dimension2，外 residues independent modulo span C。

任 d∈C、x∈I true rational support，若 β(x)=0 自然在 span C；若 β(x) nonzero 则换 d↔x（两个非零），I zero count 不变，p 仍唯一零 extra，B' spanning 因删 C noncoloop；新的 Z 的真实 Z marks 不变，I_zero span 同，仍能照前 rank-one Z solve 与 neutral others。新 essential nullity2 cover C' consumes all B'\p residue relations；C\d 的旧两 parallel 或三 distinct plane 依赖中的每 mark remains noncoloop，因此 C' 必包含它们。若 β(x) outside span C，则 C\d 在 rank1 情形只可补成同线 parallel triple，在 plane 情形只可补同plane 的四 distinct types；old other B\p\C residues independent modulo C，所以没有可补第四/三线内新位，矛盾。故所有 true I rational supports of C β∈span C；p support zero already。

取 X 为所有 C 与 p 的实际原 I rational supports union，X Independent、C+p∈V_X。U=X∪C∪{p} 真 r(U)=|X|，ambient beta rank=c（含 C spanning，p zero，X residue inside C），m(U)=|C|+1−c=3，strict proper gap ⇒ U=S。于是 b=c≤2，Γ structure r≤b≤2。这就是本抽象 theorem 需要的 rank bound；旧 genuine unit §4 中用 |m d|≥3、physical units/planar norm 去继续排掉 t1 rank2 residual 的步骤，**完全没有调用**。t1 可能在 abstract 加权/parallel quotient 存留；本稿未声称它不存在。这是移植的关键准确点。t2 已排，t1 bound satisfactory，余 t=0。

## 3. All-nonzero family、essential cover facts 的纯 F3 核查

t=0 时 maximizing-zero family 中只 swap 两个 actual nonzero β marks 保持 count, B 无零。给 every I offset-after-phase0 合法：I rational basis implies 自身实际自由 independent（在含 torsion Γ 里也无整数关系），prescribe circle char on actual generated subgroup and extend by divisibility。随后全部 actual third-shift on Γ/3Γ 保 I safe。B 的各 nonzero residue mark 有至多一个 forbidden F3 value（unsafe arc open length1/3），若恰 endpoints none，直接不产生 hyperplane。失败 ⇒ B 所生成的 actual forbidden affine hyperplanes cover whole dual。选 essential C（删除任何一张不 cover），normal nullity≥2（rank-basis avoid in two-choice sets、一个 extra 非零还可调 support variable），≤3 因 B total residue nullity3。

旧 nullity2 cover exact classification 经核：normal basis 上避免 each basis forbidden 得 product of two choices；两个 extra forbidden events 若 cover，则各 probability ≤1/2、必须各恰1/2并互补；若任何 extra form support≥3，三独立 binary choice sums mod3 max probability≤3/8（两变量 distribution 2/4,1/4,1/4，再与 third 两值均匀平均），不能半概率。若 support1则互补两事件必同变量（dependency essential sets coincide）；若 support2则同两个变量、但 linear forms 非比例（比例的唯一 probability-half target 会给同 event）；得非零 triple 一项目或四 distinct projective types in rank2. Essentiality 不允许另外 unused basis normal（这些小 normals 及自身两 extra 已 cover），故 C precisely type。该 proof 对独立 finite-field normal spans 做抽象计算，无 physical data。

No singleton coloop/no pair cocircuit: 若删某 normal 降 rank，可在避开所有余 hyperplane 的 point（essential ensure）上固定其 span，沿 annihilator changer，单被删 equation 仅占该 fiber 1/3；一张不能补盖。若删除两个降 rank 且 singly 都非 coloop，则两遗漏 normals 各不在余 span；各在此 fiber 占1/3，两者 union≤2/3，cover 不可能。故删除任一 d rank 保持、其他 normals 仍 noncoloops（若后出现 coloop，则删二会降 rank）。这是对实际 forbidden affine cover 的结果，也可在 B 的 full dual 做 fiber，torsion 不相关。

Rank-two nullity-three C 五条线：同一 projective type 至多二（若三，重复方程冗余或三个不同 levels 覆盖全空间）。若 multiplicity (2,1,1,1)，规范 doubled family x=1,2，另 y=b,x+y=c,x−y=d。x=0 的三个剩 y 必彼此 distinct，所以 b+c−d=0，导致三 singleton 同点 (c−b,b), x≠0；在不含同点的另一条 doubled line 三交点 distinct 覆盖整个 line，使该 doubled line redundant。故仅 (2,2,1,0) 可 essential；删除任一后不含三平行或四 distinct types，正是 §3.1 所需。Rank1 nullity3 四条同 normal line 亦 impossible essential（总三个 levels）。独立公差检查枚举 F3² 全12 affine lines 的每5-line family，得到108个 essential five-line covers，全部 pattern (2,2,1,0)；无其他，和解析证明一致（该 finite replay 仅附加核对）。

旧 nullity3 normal rank≤4 permanent theorem 也确 pure F3，不依赖 unit. Normalize c independent normals coordinate forbidden levels0, 剩三 extra forms 的乘积在 Boolean cube ±1 vanish；x_i²=1 的 multilinear reduction 中每组三不同列之 3×3 permanent 必0。各 column support≥2（否则某 coordinate hyperplane or sole extra redundant）。重复 support2 type 与 missing row 非零列给非零 permanent；重复 full type 经 row scale normalize all ones，其他 type sum0 只可至多一 opposite-pair two-support（两个不同 opposite types 同 all ones permanent 不零，重复前者也不行）；仅同 full types 的三 extras parallel cover already，或 extra split form L±z,L with exceptional col 给三 extras+z=0 hyperplane 已 cover，原 family nonessential。故所有 columns distinct。随后数不同 projective support2/3 types（四 full types 至多二；有两 full 时其他 two-support omit 固定坐标最多二；一 full 或零 full 按 missing coordinates 的 triple permanent 条件限制），总≤4。独立附加 exact replay：十种 projective columns of support≥2，枚举全部 subsets，检查所有三 distinct columns permanent mod3=0，最大 size4；可行 subsets 按大小 0..4 分别1,10,45,52,9。解析 theorem 已足，有限回放确认 distinct-case counting；重复列/essentiality 部分仍靠上述数学证明。没有使 Γ 的 actual rational rank 等于 normal rank；剩下 §3.1/3.2 precisely 真 rational support links required。

## 4. Case A：some essential cover nullity3（新稿 §3.1）

在所有 maximizing-zero packings 与相应 actual neutral-I phase extensions 中取 nullity3 essential C 且最大 c=rankβ(C)；rank1 impossible、permanent theorem c≤4。C consumes all B relation nullity3且 C coloopless，故 C exactly B 的 full noncoloop-support（subspace of relations supported on C 与全 relations same dim），其余 residues independent modulo Span C。

对 d∈C 和 x∈I 的 true rational support，若 β(x) outside span C（必非零）做真正 rational basis swap x↔d；删 d noncoloop 保 full beta-span，B' still all nonzero, zero count 保持，故可重新选择 any neutral-I' phase（不要求先前的 affine solution preserve，反设所有失败）。新 cover C' nullity2或3。

nullity3: C\d 按 no-pair-cocircuit theorem spans old C 且 everyone noncoloop in B'；inserted x likewise noncoloop 因旧 B\d spans full residue space，representation yields relation。全 nullity3 cover contains full actual noncoloop support ⇒ 包 C\d 与 x，c'≥c+1，和 chosen maximum c 矛盾。

nullity2: C\d 的 nullity2（原 C rank c不变、少一位），C' nullity2、B' total3。Nullity supermodularity 得 their intersection ≥1 nullity（2+2−3≥1）。在 nullity2 cover 的两类型中，任何 dependent subset spans entire line/plane：parallel pair spans line；四 distinct plane 的任何 dependent subset 至少3 types and spans plane。因此 span C' ⊂ span(C\d)=span C。而 β(x) outside it，旧 outside-C coloops independent modulo C 亦在外。故 C'⊂C\d。两列表 nullity相等2，C\d coloopless ⇒ equality（否则某 noncoloop relation 不能支持在 C'，或 relation dimension argument）；若 c≥3 则 C' rank≥3 矛盾（二类型≤2）；若 c=2，旧 five-line pattern 2210 删除一位不可能留 nullity2 essential format，矛盾。全部假设均为真实 indexed residue matroid properties 或 actual rational support，未用原 unit norms。

故所有 I actual rational supports of C 的 residue 在 span C。取 X union supports，则 U=X∪C 的 actual rational rank=|X|，beta=c，m(U)=3，strict proper gap ⇒ U=S。于是 b=b(S)=c≤4，r≤b≤4。原 free-group 版本报告 r=b=c；本稿改为仅 r≤b，是正确保留 torsion 的变化。没有靠 small β rank 直接推 actual Q rank，而依赖 support-mixed saturation contradiction。

## 5. Case B：所有 essential cover nullity2（新稿 §3.2）

选择 maximizing-zero I,B 中使 B 的 actual noncoloop-support K cardinality 最大的 packing。K full relation-support，nullity3；C essential nullity2⊂K、s(C)=2、c≤2，P=K\C nonempty。
两独立事实：
1. 删 d∈C 后 K\d 全部仍 noncoloop：C\d 由前述 no-pair theorem 同；任 p∈P 选全 B relation 含 p coefficient nonzero，若有 d coefficient，用 C 内含 d 的 relation scalar multiply-subtract 消 d，不改变 p coefficient，得到 B\d 的真 relation。
2. 若某 p∈P 的 β inside span C，则 C+p nullity3、又全 noncoloop，等 relation-space dimension 确 K=C+p 并 span K=span C。所以当 span K larger 时，没有任何 P mark inside span C。这避免错误假所有 P 自始 residue-independent modulo C。

对 d∈C rational support x∈I，若 β(x) outside span K，则换 d↔x 保 zero count spanning，K\d survival，x noncoloop（旧 B\d spans）。任何 x 的 residue representation by B\d 必用某旧 outside-K coloop 的非零系数（否则 x∈span K）；加 x actual relation 使该旧 coloop 变 noncoloop。至少 |K|−1+1+1=|K|+1，违最大，故所有 support β inside span K。

若所有 support 甚至 inside span C：X union，U=X∪C 给 m(U)=2（r=|X|, b=c）。h=3 故 U proper，one-spare lemma 确 U rationally and residue spanning，b=c≤2，r≤b。此处不用 r=b；即便 torsion b>r 结论仍对。

否则找真正 support swap d₀↔x₀ 使 β(x₀)∈span K\span C。由 fact2 所有 P outside span C。新 B' 的 noncoloop-support **exactly K'=(K\d₀)+x₀**：旧 K\d₀ spans K 因 d₀ noncoloop，everyone survives by fact1；x₀ new noncoloop 且 inside same span；旧外-K coloops 相对 K span independent，换后 K' span same，故无额外新 coloop→noncoloop。K' size same，packing 仍最大。按 Case B new essential C' nullity2。若 C'∩(C\d₀) dependent，则该 intersection span C'（small two types property），C' inside span C；可是新 x₀、全部 P、旧 outside-K 都不在此 span，迫 C'⊂C\d₀（其 nullity1），矛盾。故 intersection independent。Nullity supermodularity gives union≥1+2−0=3，全 B' total3 ⇒ union nullity3；其所有 marks 都 noncoloop，因为两子集各 coloopless。故 union exactly K' by equality of relation spaces. 特别 P+x₀⊂C'，而 |C'|≤4 ⇒ |P|≤3 ⇒ |K|=|C|+|P|≤7、b(K)=|K|−3≤4。

对每原 p∈P，现在在新 maximizing packing 的 C'，用已证最大 count support exchange argument 给其 I' 真实 rational supports β inside span K'=span K。转回 I rational basis：I' only replaces x₀ by d₀；d₀ 本属 C，原 rational expansion 的 all support β 已 inside K。把每个 d₀ coefficient 替换此 actual expansion，cancellations 只删除 supports 不引入 K-outside directions。于是 all true original I supports of all K β inside K。X union of such supports，U=X∪K actual r=|X|、b=b(K)，m(U)=3 ⇒ U=S by strict proper gap。于是 b≤4、r≤b。论证全以真实 rational coefficients、F3 residues 和 true matroid nullity进行，未假原 rank equals beta rank 或无 torsion。

两 case exhaustive。t=0、t=1、t=2 合并证真 minimal h3 r,b≤4。若任意 original hereditary m≤3 list failure，取 actual minimal subset 并用 map intrinsic subgroup mod3 rank≥ambient image rank 保 inherited bound；h>0（empty proper，strict gap）、h≤1 impossible、h2 old actual four-mark、h3 bound。整体表述正确，这是 abstract relative affine failure rank reduction，非任意非单位向量的 global scalar 安全 theorem，也未证 h3 cases feasible。

## 6. 应用于 density-five low m3=2 core 的实际 quotient（新稿 §4）

D genuine distinct actual unit axes inclusion-minimal without W，G free rankR, δ(D)=5。引用先前真 min-W mixed gap p3 proper m3≤4、新 hereditary≤3 scalar theorem 与 actual no-fullspan corollary（本人此前 Cold2 审过全部）以及紧接先前 dichotomy，现 low branch **all nonspanning original X m3(X)≤2**，因此 all nonspanning δ≤2、all sublists ≤N−2 scalar。未把高 m3 quartet branch 擦掉。

假设某非满秩 X m3=2，取 inclusion-maximal such nonspanning F。若漏 e∈V_F 加进去，m3不减（|F|+1,b3最多+1,r固定），仍 nonspanning hence低上界2迫等2，违 maximality，所以 F 真 full rational flat。外 E original marks 在 actual Gamma=G/H_F 的 rational image 均非零（这也是应用 abstract theorem 的核心）。q=R−r(F)>0。Relative ambient b=dim Γ/3Γ=R−b_3(F)（G free but literal Γ may torsion）。真实 quotient rank:
ρ(Y)=r(F∪Y)−r(F)，β(Y)=b3(F∪Y)−b3(F)，因为 Γ/3Γ=G/(H_F+3G)。故 M(Y)=|Y|−ρ−β=m3(F∪Y)−2. 全 E 的 M=5−2=3，proper Y 的 M≤2 (old p=3 proper gap4)。如果 **nonempty** Y 且 ρ(Y)<q，则 F∪Y strictly larger nonspanning, maximality excludes m3=2, low bound≤2 ⇒ integer m3≤1, hence M(Y)≤−1。这一点不能用于 empty Y（文稿正确明确 nonempty）；empty M=0 无影响。

q≥2 时任 rational line class P nonempty, ρ(P)=1<q，M(P)≤−1 ⇒ |P|−1−β(P)≤−1 ⇒ β(P)≥|P|，与 rank≤cardinality 给 equality、actual Γ/3Γ residues line-wise independent（in particular every singleton β nonzero）。不意味着全部 Γ 3torsion absent 或全部 marks pairwise rational nonparallel；也不把 projected rational vectors 当 unit。

F nonspanning 所有原 subsets hereditary δ≤3，new universal true scalar theorem 给 actual θ_F on H_F。Divisibility→actual θ0 on G；offset t_e=θ0(e)−1/2。若存在 Γ char f with offsets+phase in L，则 pullback added 给 F preserved scalar、E 全 U，D scalar⇒W contradiction。故这是固定真实 actual offset problem 的 infeasibility，无论原旧 core parity 或 ordinary color。由 abstract theorem 得某 inclusion-minimal infeasible original indexed Y⊂E，using its OWN actual generated subgroup Γ_Y，h'=2或3、intrinsic rational r'≤4 and b'≤4。Since Γ_Y≤Γ true inclusion, r'=ρ(Y), intrinsic b'≥ambient β(Y)（natural map may collapse），所以 ambient relative M(Y)≥h'≥2。若 not spanning quotient (ρ<q)，(7) 会给≤−1 矛盾，故 Y 真 rational spans entire Γ quotient, q=r'≤4。此 rank bound independent of arbitrary big original R。

分情形：
- h'=3，则 M(Y)≥3，由 every proper relative subset M≤2，必 Y=E（不是仅“span entire Γ”），故 intrinsic b'=b≤4、|E|=q+b+3≤11。Γ 可能 torsion，r≤b 处理已包含。
- h'=2 ⇒ previous exact refined affine theorem: this actual minimum Y consists of FOUR rational-rank-one marks and intrinsic mod3 rank1 (r'=1,b'=1, h'=4−1−1=2)。因此 q=r'=1。若 q≥2 该分支不可能，得到 h3 entire-E only；且这 E residue nonloops by line argument，故 indeed new all-nozero h3 rank bound relevant current quotient。
- q1：可能是 h2 actual quadruple obstruction，或 whole E h3 with b≤4 ⇒ |E|=1+b+3≤8。第一种 Y **必 proper** 因 M(E)=3 whereas if Y=E intrinsic b'=b etc implies h'=M(E)=3；原 “may be proper Y” 弱表述虽不假称 entire size bound，却可精化成 “is necessarily proper”。同时 ambient β(Y)=1：from intrinsic b′=1 and natural image≤1, proper M(Y)≤2 gives 4−1−β≤2 ⇒ ≥1。这个 extra observation 不使 Γ_Y=Γ，不得把 |E|≤8 推到含四-mark proper failure 的所有 q1 configurations。原文明确保留这一区别，核心通过。最小 Y 的 eigene intrinsic b'=1 亦表示 rank1 subgroup Γ_Y 无3-primary torsion，不得推广至 whole Γ 在该一子情形。

q≥2 whole h3：d=δ(F), m3(F)=d+(r(F)−b3(F))=2，故 r(F)−b3(F)=2−d≥0，d≤2；whole quotient b=R−b3(F)=q+2−d，且 b≥q. b≤4 ⇒ d≥q−2，正合稿件。q4 ⇒ d=2,b=4且 q=b ⇒ finite torsion has no 3-primary by abelian structural decomposition；q3 d≥1；q2 d≥0。这些是 actual rank/cardinality relations，不是把 modulus ranks 等同 saturated/free。若进一步没有 nonspanning m3=2，则 deeper low branch integer bound m3≤1 ⇒ δ≤1，保留未解。此前 high m3=3 quartet remains independent branch（不能把新 h3 relative theorem 混同 high m3=3 outside M=2）。

## 7. 真实依赖与作用范围

完全保留旧 proof chain：arbitrary rational relrank≤2 依赖 genuine symmetric flatness，旧文直接引用 Wang–Xue arXiv:2612.28987v1 Theorem 1.1（在该 rank2 box 的 stated input），及此前经典二维界；真实 torsionful mixed gap/one-spare、two-extras 及 five-mark jump theorem 的全部证书；pure F3 rank≤4 permanent theorem；已审真实 hereditary scalar δ≤3 的 actual small-three-band/primitive deletion/true finite β-CRT 分类/3-zero-axis proof 及其 transitive dependencies。当前 all-nonzero 和 zero-extra transfer 是 abstract finite-group 证明，**没有**用旧 genuine distinct unit-axis h3 零额外的最后 physical length/norm contradiction；只留 rank≤2 residual 便足。数学主 theorem 是 arbitrary actual torsionful rational-nonloop affine **rank reduction**，非 arbitrary scalar guarantee、非 general physical non-W converse。相对 E ≤11 是在 exact low branch and maximal m3=2 core/q≥2 条件下的小 genuine quotient obstruction，不是全原平面方向-menu 阈值升高。原 total δ5 minimum 的 actual group 可以巨大，F arbitrary rank。未证明这些 abstract affine residual 均可实现或均不可实现，未解所有 high/low/deeper nonspanning variants/general fullspan density5，非整个平面六染色结论。

Cold1 PASS，无实质数学修订；仅建议 q1 proper Y 的小范围精化。未发布。

