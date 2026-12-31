# Cold2 独立最终审计：hereditary density≤3 的全尺度 scalar 与 exact density-five 最小非 W 无 fullspan 分枝

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

2026-12-31。冻结作者稿 `hereditary-density-three-scalar-complete-by-three-axis-physical-half-shift-and-minimum-circuit.md`，14474 B / 68 行。未读 Cold1 审计；无外部发布。

**结论：§§1–2 PASS（完整、真正任意有限 rank/size 的 hereditary δ≤3 scalar theorem）；§3 亦 PASS（确切 total δ=5 的 inclusion-minimal non-W 无 fullspan 分枝完整排除）。无实质必要修订。** 第二结论不闭合另一个 fullspan 分枝、一般 hereditary density-five W 或全平面 Hadwiger–Nelson。全部前置证明/证书及特别 Wang–Xue arXiv:2612.28987v1 Thm1.1 依赖保留。

## 1. 直接三零轴 physical dot + true binary half-shift 的严格证明

取任有限 genuine distinct unoriented unit directions S（每取一个 ± 代表），H=<S>_Z literal actual additive subgroup of physical plane；假设实际 χ:H→F₂ 同态，零 marks 至多3。此处 χ 是一整个 H 的同态，自动 factor 过 H/2H；没有针对个别子集或饱和格的任意符号。没有零位时 χ/2 在所有 S 为1/2，立即 scalar。

有 k=1,2,3 零轴时，每个无向轴由 projective angle circle R/(πZ) 上一点表示。按循环顺序，各 gap 之和 π，故最大 gap≥π/k≥π/3。取其开弧的闭补弧，所有零轴均落在长度 ≤π−π/3=2π/3 的闭弧中。k=1 准确解释 full gap、补单点；k=2 最大 gap≥π/2，极端正交亦无异常。任选其弧中点的实际单位向量 u。各零轴存在相对 u 的有向代表角差∈[−π/3,π/3]；原 e 任取正负也都有 |⟨u,e⟩|≥1/2。等号允许，绝无额外 generic 或非平行/不到端点假设。三轴均分 projective circumference（间距π/3）也满足闭界。

定义
    θ(g)=⟨u,g⟩/3 + χ(g)/2 (mod 1)。
第一项为真实 Euclidean 实线性形式在 H 上的加法同态 modulo1。第二项为实际 χ 后接 F₂→R/Z 的真 group embedding 0↦0,1↦1/2（1+1↦0，同 1/2+1/2 mod1）。二者和严格为整个 actual H 上的同态，不要求 H 的理性秩≤2、离散、饱和或另一个相位的 root lift。

逐真单位 mark e：
- χ(e)=1：physical unit norm gives ⟨u,e⟩∈[−1,1]，所以实 phase 1/2+⟨u,e⟩/3∈[1/6,5/6]。
- χ(e)=0：|dot|∈[1/2,1]，所以实 phase∈[−1/3,−1/6]∪[1/6,1/3]；模1为 [2/3,5/6]∪[1/6,1/3]，包含于 closed U=[1/6,5/6]。
无 strict 安全余量的遗漏，因为 U 恰闭弧；与既有真正 scalar certificate 定义匹配。命题并非中央三带、不需 mod3 整除、也不是对抽象不等长 rational columns 的一般命题。该 lemma 本身是完全独立的直接 physical construction，证明正确。

## 2. Actual hereditary δ≤3：真正任意有限规模统一定理

若某有限 S 满足每个 indexed X⊆S 的 δ(X)=|X|−2r_Q(X)≤3 而无 scalar，有限性给 inclusion-minimal 失败 S₀；hereditary 假设对 S₀ 及其每一子集继续成立。实际 S₀ 的 group 为 H₀=<S₀>_Z，不把 β 在较大 S 或 enlarged G 计算。须证明每个可能 S₀ 矛盾，这足以推出所有任意有限 rank/size 的 S 有 scalar；不是枚举 size≤11 的普遍菜单，更不是只把一个 finite obstruction lower bound 加一。

我再次对照前置 `genuine-affine-density-three-rank-four-reduction-and-scalar-crt-residual.md` §§5–6 的真实结论：在此 exact scalar minimality 下，总 δ 必3（低 δ 分枝已有 hereditary scalar 输入/actual affine strict gap），真正 arbitrary-affine nearzero reduction 给 r≤4；r≤3 时 actual relation rank r+3≤6 由 prior genuine scalar s≤6 theorem 排除（s≤7 的其余是普通6而非 scalar，未偷用）。因此 r_Q=4、N=11、relrank7。所有单删除仍生成 literal H₀，来自 actual cyclic quotient extension 对安全闭弧 U 的根选择；actual H₀/2H₀≅F₂⁴ 的 original β rank4、无 coloop。mixed proper gap |X|−b₂(X)−b₃(X)≤2 与实际 rank2 cap4、rank3 cap7 在这一级确已成立。这些是作者以前明确限定且分别审过的实际最小 scalar failure 结构，并非普通 graph/ROOT/W 的最小性。

前四次 Cold2（本人此前独立全文审过）对应 exact z=|S₀∩2H₀|：
- 由 mixed gap 对 proper loop list L，z≤b₃(L)+2≤6。第一稿 `actual-scalar-minimum-binary-loops-at-most-two-by-seven-mark-primitive-deletion-and-dual-correction.md` 实际7-mark rephase、真 primitive deletion、真正 rational rank repair 排除 z=3,4,5,6。
- 第二稿 `actual-scalar-minimum-binary-loop-two-elimination-by-short-circuit-repacking.md` 排除 z=2，含 two-basis maximal deficient 与九型短 circuit repacking。
- 第三稿 `single-binary-loop-scalar-residual-doubled-five-circuit-and-common-six-divisibility.md`，原简单 β 物理 quadratic plane、原较弱 two-coloop filter 与全 38,760 normalized lists / 7 orbits / 16 真 rank3 certs，余 doubled five-circuit；独立更强 one-coloop supplement 给同类型的短替代证明，两者均审过。原真 γ(l)=1 affine 分枝进一步证明唯一 l∈6H₀，虽本最后证明不需要此附加结论，仍应按原 conditional scope 保存，不能理解为已有反例。
- 刚冻结的 `zero-binary-loop-scalar-residual-complete-by-coloop-filter-and-ternary-splitter-blocks.md` 已独立 Cold2 核完 actual no-two-bases repair、116,280 exact normalized list/3 orbits、真实 homogeneous CRT majority 和 splitter blocks，从而**全部 z=0**排除。旧主/optional 分类分别按其已审条件使用，未要求它们的 abstract residue patterns 真可实现。

故在唯一剩余的 hypothetical actual S₀，z=1，唯一实际 loop l∈2H₀，其余十 actual original unit marks 是五个非零、相异、actual binary type v₁,...,v₅，各重复两次，rank4、唯一关系 Σ v_i=0（length-five circuit；任四独立）。在五型上指定 (0,1,1,1,1)，满足唯一实际关系（4 ones sum=0 over F₂），所以是整个实际 H₀/2H₀ 的合法功能。也可选任四真实类型基、延拓并检查第五。复合 quotient map 给真实 χ:H₀→F₂；exactly two actual marks of v₁ type 与 actual l loop 映0，所有八其余标记映1；原 mark 都 distinct unoriented unit directions，故三零轴恰有三种（β 重复不是同一实体轴）。直接用 §1 lemma，在 **literal H₀** 上得到 scalar θ，矛盾。l∈3H₀ 或6H₀ 不是这一步的假设或必需使用的 tool。全部 z case 已穷尽。

这就证明真正所声称的任意有限 hereditary δ≤3 scalar theorem，确是最后一项 decisive contradiction。在没有 hereditary 假设时仅 whole δ≤3 不足以直接采用这条证明；无结论对无限全部 unit directions。不存在真实 failure 的论证从假设对所有 S₀ 穷尽展开，不依赖早前 residue residual 的实际 realizability。故本结果不是“潜在最小反例现必须更大”而是该 hereditary 类完全统一闭合。

**旧依赖：** 所有之前真实 relationrank≤2/≤6 scalar、actual affine reduction、flat/one-spare/mixed gaps、physical length-two/primitive deletion、true at-most-six three-band 及 exact CRT/finite replay 的传递 proof chain 保留。包括 Wang–Xue *The flatness and subspace flatness conjectures*, arXiv:2612.28987v1 Theorem 1.1 的 stated 三维 symmetric flatness 输入（未独立重证该外部文献）、经典二维 symmetric flatness/Hurkens、triangle case 的椭圆曲线及 2-isogeny descent、finite integer/zonotope exact replays、此前真实格群证书及已列逻辑前提。最新三零轴 lemma 无新外部依赖，但整个定理不能省略其历史证书链。

**§§1–2 独立 PASS。**

## 3. 最小 non-W exact total δ5：重新证明 deficit gap(a),(b) 与 q1 actual torsion

实际阅读作者引用的 `hereditary-density-four-W-fullspan-or-scalar-critical-flat.md` §§1–3，并分别重推，而非直接信任另一类 minimum 结论。

固定 finite D actual distinct unit axes，G=<D>_Z, R=r_Q(D)，W 证书为真实 ψ:G→R/Z，在非 central 的原 marks 取唯一 signed t_e∈(−1/3,1/3)，在 literal lifted group generated by (e,t_e) 上有 binary character 给这些 lifts value1，等价所有 lifted relations 系数和偶。对 S 不同 orientations，可同时把 e,t_e 换为 −e,−t_e（central C 对称、bad signed lift 唯一、mod2 value 不变），所以偶证书与原 unit axis orient choice 无关。只用 W 是既有 sufficient ordinary six construction，不使用 inverse。

**Scalar⇒W 的 exact check。** 若 θ 的每原 mark real rep u_e∈[1/6,5/6]，令 ψ=2θ。若 ψ(e) 出 closed C，则必 u_e∈(1/3,2/3)（u 不在此严格区间时两边 2u modulo1 在 C；端点为中央）。故真正 signed lift t_e=2u_e−1。任 actual lifted relation Σ n_e(e,t_e)=0，其 projected group relation Σ n_e e=0 令 Σ n_e u_e∈Z；另 Σ n_e t_e=0 给 Σ n_e =2Σ n_e u_e，必偶。于是从自由标记整数和的 mod2 到真实 lifted group 合法下降，W 成立。这不需要额外定义某个 parity 在 G/2G（可以只在 lifts），也没有普通6⇒scalar/W。

**最小非 W 的 gap(a)（任 total h，不限5）。** 令 D inclusion-minimal without W、h=δ(D)。任 proper F⊊D 有 W on H_F actual group。令 E=D\F，真实有理商 matroid rank ρ(Y)=r_Q(F+Y)−r_Q(F) in V_D/V_F。若所有 Y⊂E 满 |Y|≤2ρ(Y)，true rational double-matroid union 将完整 E 分成商 independent I,J。从已有 W ψ_F on H_F，给 I 相位1/2可行，因为 H_F+<I>_Z 是 literal H_F⊕Z^I（若任何 relation 投影到 V_D/V_F，I 独立使全部新系数0）；使用 circle divisibility 延拓到 entire G，所有 I central。原 F 的非中央 lifts 不变。新增 bad marks 是 J 的某子集，project first coordinates of any lifted relation to V_D/V_F，J 独立使其所有系数0；因此旧 lifted group 与新 bad lifts 的 free group 真直和。保留旧 parity 给新 lifts value1，得 W on D，矛盾。
于是必有非空 Y 满 |Y|>2ρ(Y)，即 δ(F+Y)>δ(F)。若还 proper，从该新 core 依 inclusion-minimality 再做。D 有限且每次严格增加 cardinality 和 δ，必最后到 D，故 δ(F)<h。F=∅ 也可（空 W certificate trivial）；未假设任何 hereditary density beforehand。

**gap(b)。** 任 F nonspanning，假设 δ(F)=h−1（由 a 已知不可能≥h；仅这一 residual 需排）。q=R−r(F)>0，则 |E|=2q+1。对任 proper Y⊊E，F+Y proper，a 给 δ(F+Y)≤h−1=δ(F)，故 |Y|≤2ρ(Y)。特别所有 original E 的 quotient vectors nonzero（singletons proper；q≥1 故 E 长≥3）。任 e∈E，E\{e} 长2q，ordinary two-copy vector matroid union 可分 quotient independent sets 各恰 q，即两个不交 quotient rational bases。现在要真实相位延拓给 q+1 个 marks 中央、余 q independent 使 W；不能只从 rational quotient relations 假 saturated integral lattice。

- 若 q≥2，E 长≥5，任三 parallel quotient directions 构成 proper rank1 三位，违反上述不等式；因此固定 e 最多一个 parallel mate（up to rational multiples）。在 E\e 的两个 quotient bases 中选一个无 e mate，另一个叫 J。把 e 加到所选 basis 得 S_q 有 q+1 位、quotient true rank q。定义 literal relation lattice L={n∈Z^{S_q}:Σ n_i i∈H_F}，不把 H_F 换成 V_F∩G。S_q 的所有 quotient Q-relations vector space dim1，其 landing in V_F 的任 rational relation 可清分母、再乘一个正整数使 resulting actual vector 落 H_F（H_F spans V_F over Q）；故 L 是 rank1 非零 free integer lattice，可能只是其 saturation 的有限指数子群。因 S_q 内 basis 无关系、e 不 parallel 其中任一且无 loop，所以每个非零 true relation n 的 support≥3，|n|₁≥3。取**真实** L 的 Z-generator n。选择每个新 x_i∈C=[1/3,2/3] 的实 reps；Σ n_i x_i 的 image 为闭真实区间长度 Σ|n_i|/3≥1，故 mod1 整个 circle。可准确命中 old ψ_F(Σ n_i i) 的 prescribed phase；所有其他 actual lattice rows 是 n 的整数倍，所以兼容完整 true relations。这样在 H_F+<S_q> 上定义 genuine ψ 并延拓到 actual G。余 J quotient independent，将其 bad lifts parity freely add 和 a 的 projected relation 论证完全同样，得 W，矛盾。这里并未假 rational basis 在 quotient G/H_F 为 integral direct summand、也未忽略任何 torsion index。

- 若 q=1：E 恰三 actual nonloop quotient marks。任两位 S 在 quotient 有 rank1，其 literal integer relation lattice 同样 rank1（clear denom，允许 (G/H_F) 有 torsion）。若任何一 pair 的真实 generator n 的 ℓ1 norm≥3，同 interval argument 给 pair 中央，余 singleton quotient independent，W 矛盾。否则所有三 pair 的真实 generator 长2（都需两非零坐标，因为原 quotient marks nonzero），所以两系数绝对值均1。固定 e1，按真实 e_i±e1∈H_F 的关系旋转代表符号，使三位**实际商 G/H_F 中**的类全相等于 [e1]，不是仅 Q-projective proportional。此类的 rational projection 非零，故 actual class 有无限阶，特别不可能等于其负。这样每 pair 的实际关系恰由 (1,−1) 生成：若 n_i[e_i]+n_j[e_j]=0，则同一无限阶类强迫 n_i+n_j=0。依 old W ψ_F，令 offsets a_i=ψ_F(e_i−e1)（在 actual H_F 上合法），三个 circle offsets 中总有一对 circular distance≤1/3：排序后的三 gap 和1，重复时距0。故 actual difference a_i−a_j 落 C−C=[−1/3,1/3] mod1，能取 x_i,x_j∈C 其差恰该 prescribed old phase ψ_F(e_i−e_j)。这满足完整 actual pair row lattice，不需要把 quotient torsion 当0。于 H_F+<e_i,e_j> 定义 genuine ψ 并延至 G，余一方向真 rational quotient nonzero，其 bad lift parity 自由。得 W contradiction。闭区间端点的重要性：gap 恰1/3时相位差 ±1/3 可由 C 两端实现，仍是 central。重新定向的 W 证书对原 orientations 也有效，理由在本节开头。
两类 q 均排，故 every nonspanning X δ(X)≤h−2，按每个 sublist individually 得到。没有将旧 minimum non-P / non-ROOT 或 ordinary color minimum 当作 non-W。

## 4. h=5 无 fullspan：actual mixed maximal cut 与 half shift

设 D 为 inclusion-minimal non-W 且 **whole h=δ(D)=5**。两个 matroids 在同 origin indexed D 上：真 rational rank r(X) 和真实 ambient b(X)=rank images in G/2G；rank(D) 均 R。二元 rank 不用 intrinsic H_X/2H_X，不饱和。例如非 primitive H_F 时其 images 可塌陷，所以必须使用下面真实商。

所谓 no-fullspan precisely 不存在 actual residue basis T₀ size R of G/2G having rationally spanning complement。等价没有两 disjoint bases（一真 rational basis、一 actual β-basis）；如果 complement rationally spans 可从中取 true R-basis，反向自然成立。Ordinary matroid union rank formula max disjoint independent total = min_X(|D\X|+r(X)+b(X))，若没有两 bases 则总<2R。于是存在 X 使 m(X)=|X|−r(X)−b(X)>|D|−2R=5。取 inclusion-maximal such F，因 m(D)=5 必 proper、E=D\F 非空。For any nonempty Y⊆E，由 maximality m(F+Y)≤5（即使 F+Y=D），则
  ρ(Y)+β(Y) = |Y|+m(F)−m(F+Y) ≥ |Y|+m(F)−5 ≥ |Y|+1。
ρ(Y)=r(F+Y)−r(F) 是真 Q quotient rank；β(Y)=b(F+Y)−b(F) 是 actual G/(H_F+2G) 的 vector quotient rank（H_F image 的 span precisely b(F)）。取 Y singleton，每个 rank ≤1，迫 m(F)=6、两 ranks 都1；尤其每个外 axis 真在 V_F 外，r(F)<R。所有 Y 包括空集满足 |Y|≤ρ+β，普通两-matroid union 精确给 E 可 partition I⊔J：I independent modulo V_F，J independent in actual G/(H_F+2G)。无假定任何共同 basis 或 torsion-free G/H_F，二元商本身当然 exponent2、为 finite F₂-vector space。

F nonspanning ⇒ 任 A⊆F 央 r(A)<R，应用已经本次重新证明的 gap(b)，δ(A)≤h−2=3。故 exact hereditary δ≤3 成立于 F—not 从 F 自身总 δ≤3 推断 hereditary。现在 §§1–2 的新统一 theorem 给 true scalar θ_F on literal H_F。I rationally independent modulo V_F 意味在实际 additive group H_F+<I>_Z 里无涉及 I 的整数 relation，是真 H_F⊕Z^I。给 θ(i)=1/4，保留 θ_F，再由 circle divisibility 延拓到 entire actual G。然后 J 每个 actual phase 要么本身在 U、要么加半周在 U（两个半周相隔点不能同时在长1/3的开 complement）。选各自安全 bit。这些 J images 在 **真实** G/(H_F+2G) independent，所以可独立赋 bit 后延拓到整个 F₂ quotient 的 linear functional，pull back G 后 half-character 真实 vanishes on H_F。加此 half-shift 后：
- all F phases exact unchanged；
- all I phases 1/4 或 3/4，均 U；
- all J 按指定 safe。
没有要求旧 core 的 W/P parity 延拓 mod2，也无非法给独立候选 lifts 无视 actual relations 的操作。故 full D 真 scalar，前述 scalar⇒W 与 D minimal non-W 矛盾。因此该 exact total-δ5 **no-fullspan minimal failure branch** 完全闭合。这一步所供给的是更强的新 scalar certificate，不是声称之前 arbitrary W/P maps 从 H₀ always ambient extend。

**§3 独立 PASS。**

## 5. 最终范围与成果级别

新统一定理是在任何实际有限单位方向菜单、每一子集满足 δ≤3 时都有 true additive scalar six-band，完全不依赖方向数/秩上界。它使 prior total density5 minimal non-W 无 fullspan 的所有 genuine outer-frequency/rank/index 情形用真 core scalar certificate 一举处理。此前 relative small-codimension 等机制在这一个 branch 不需再依靠旧 parity extension；但这不证明它们独立的必要历史假设（ambient mod2 kernel/injection 等）总成立。仍未处理 total density5 minimum nonW 的 fullspan branch；不能给任意 hereditary δ≤5 统一 W、任何一般 high-density 菜单或 whole-plane 结论。更不把 ordinary6 反推 W 或 scalar。此前完整 hereditary≤4 W theorem 与此 genuine scalar strengthening 的区别保留。

本稿无数学必要修订。为保持精度，发布摘要宜直接写“所有有限 hereditary direction density≤3 菜单 admit scalar；total density5 inclusion-minimal non-W no-fullspan branch eliminated”，不要省略 hereditary 或最小性。此是实际数学完成而非有限阈值递增。未对外发布。

