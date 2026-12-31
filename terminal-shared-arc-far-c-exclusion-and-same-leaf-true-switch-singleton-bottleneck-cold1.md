# Cold1 独立审计：terminal 共享圆弧、远 c 排斥与同叶真切换单点瓶颈

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

审计日期 2026-12-31，冻结对象 `terminal-shared-arc-far-c-exclusion-and-same-leaf-true-switch-singleton-bottleneck.md`，26313 B / 90 行。审计独立从定稿与实际依赖开展，未阅读另一份审计；不涉及外部发布。

**结论：数学主定理 A、B（含真边加强）、终端近类的紧 clopen 分类、整近类从 clipped far 载体排除及实际奇边界、OPEN 下门镜像和有条件的远 d 排斥，全部 PASS。§6 “uncovered unit-contact pair” 需加条件或补真 cycle 依据（详下面）；无主定理失效。标题及总结须始终明确单点结论只针对同一第三父兼接两指定同叶父、另一端有真边及严格远见证的路径。** 

## 1. 原始几何/选择/荷载接口与旧墙修订

实际核对以下数学依赖：Cross（global_q_parent_clopen_cross_edge_augmentation...）§§1–3 真旧父的圆内外分类；Gate（exact_two_gate_far_flux...）§2 真边的双接触平移估计及近/远旧权一块；Central（common_terminal_true_reciprocal_separator_arms...）§1 真实 global T、真实 C_c(q)、F_d(T) 父与 Q 分枝；Lune（common_terminal_reciprocal_three_gate_lune...）真实 W_t 连续双额外叶及其门墙；Side/B（clipped_ACD_side_parent_exclusions...）§§2–5 确切裁剪解析不等式与同色父对不跨严格距；Switch（actual_far_run_switch_charge...）§§2–3 真实 CUT 支持、辅助 η 与父奇边界；Weight1（old_only_weight_one_selected_outer_carrier...）§§1–5 原权一 B_w^±；Open（protected_central_source_gate_orbit...）§6、Selected（old_only_selected_edge_carrier_exact_gate_flux...）§6 (6.1) 已有 global 普通叶支持墙；前一 Chamber 定稿（open_ACD_global_leaf_gate_walls...）及本新稿对它的修复；Realize（realize-minimal-separator-and-full-charge-coverage-regular-cutpoint.md）Theorem A(3)、§2 对真转移和 covered cycle 的精确界限。没有用摘要替代关键证明或把 ordinary co-support 当作 true Λ。

Cross 给出 q 的四个真实旧色纯开射线及围绕射线的角余量。实际旧色圆上零 dot 不可能、正/负 dot 对应原近/远标记；旧 far 父的全父弱 q-外，不仅它们在 D 的部分。父触 D 时由全父直径 ≤1，完整 contained B̄(p,2)，故在 H_i∩B̄(p,3) 的紧连通分支商确认为真整父。源 y、全球 T 与两同支持父是同一个原始配置：T 是非退化单位圆弧，确由 C_c(q) 和 D_T=F_d(T) 共享；全球上端 r 虽可能在 D 外，仍在实际 D_T 中。没有重新裁剪成另一个父或虚构 far 上端荷载。

Side/B §4 的不跨距确切是两同色任意实际紧连通子集、各直径 ≤1 的 `全 cross≤1 或全 cross≥1`。旧证明通过点-连通弱符号把同时严格两边迫至互相全等距点，再用两小圆参数号消除；等号可能但不允许严格跨。这里使用的是这个全父结论，而不是未经证实的所有同色不同父一律分离。

新稿 §1 旧墙修正正确。对门 g 真叶弧 R_tg，g∈H_i，内点父由点 g 对连通全父的弱符号已不能严格跨门。若它另含 2g，弧的足够小非零 t 仍让固定内点 x 到 R_tg 距离 <1，而 |2g−R_tg|²=5−4cos t>1；矛盾。q 不在 far 父。外侧时两单位盘 D∩B̄(2g,1) 中心距 2sinγ，透镜直径 ≤2cosγ<1 且含 g，于是含 2g 和 D 外门点违反父直径。全局墙只余 q、2g 两候选，因此任一触 D 的 far leaf 父整父在两门各一严格侧。Selected §6 已明确全局墙，新增的是正确整父严格侧；混合 a 父自身的门墙点不当作严格 M0。两项与此前 Cold2 的实质修补一致，且在本稿已明确为 OPEN，不被用到 §§2–3 的密度型结论。 

## 2. 全局 far-c 排斥（Theorem A）

任取真实 q-far 旧 i 父 P 触 D。若有实际 x∈P∩D 严格 |x−q|>1，q 本身∈C_i(q) 提供一严格远跨距；若实际 x 在单位圆而被标为 far，则 x·u_i<0，微小的真实纯射线点 q+s u_i 同属 C_i(q)，且 |x−(q+s u_i)|²=1+s²−2s(x−q)·u_i>1。两情形均由同色父对不跨距推出全部 |z−v|≥1（z∈P,v∈C_i(q)）。圆上等号不允许偷换成无远见证；这里确有实际严格远见证。没有宣称严格远不等式对每一跨对都成立。

取终端 T 上三个不同圆点 l_1,l_2,l_3，非共线（直线至多交非退化圆于两点）；它们实际属于 C_c(q) 及 D_T。若 x∈D_T∩R_c、R_c 任一真 far c 父，则直径给 x 到各 l_k≤1，真实全局 far 关系给 ≥1。三个相等的平方距离约束互减，两独立线性方程唯一确定共同圆心 q；q 不在整 far D_T，矛盾。证明对全球全父交点成立，即使交点会在 D 外；不需要 T 全在 D。若任意实际 H_c 位点 x∈D_T∩D 且 |x−q|>1，那么该位点的 c 父触 D 且实际被标为 far，亦矛盾。这是普通 H_c 缺席，不只是边 cd 缺席，重要区别。

因此真实 near switch 见证（Switch 原证明所有 near 见证严格 q-外）若端为 D_T，c 根本不是其可能旧标签；不同旧端只能 a、b。若在原 η 支撑中没有 b 端，原 odd D_T 顶点必有实际 ad 支撑对。这不表示整个标签图、所有 canceled 原 occurrence 或 ordinary b 支持缺席。对 ABD 或 ACD 的一般物理排斥均有效；Q-only 的“无 b 支撑”特例正确限定到 clipped ACD，不偷换其保护色。

## 3. 终端近/远云的 clopen 与精选 far 载体排斥

同色不跨距覆盖 F_d^N、F_d^F；两类若交，全部跨距等于一，任取 P 中物理点都因 T 的三个非共线圆点而必须等于 q，违反远标记；故不交。P=D_T 必属 N（真实全父直径 ≤1），不必假设不同父的一般关系连续。

具体拓扑证明有效：记 `K_d^far` 为 Cross 已证 compact 的 D 内真实 far d 点集。其物理子集 `K_N = K_d^far ∩ ⋂_{t∈T} B̄(t,1)` 和 `K_F = K_d^far ∩ ⋂_{t∈T} {x:|x−t|≥1}` 都闭而紧；交只有可能 q，实际排除。任何 P 属 N 的 D 点全部落 K_N；任何 P 属 F 的 D 点全部落 K_F；反向若某 D 点落 K_N，其父不能在 F，因为该点不同时落 K_F，反之亦然。每真 F_d 父都触 D，故这两个紧物理集在实际连续父商的紧像恰为 N/F，互不交、覆盖 F_d，都是相对 clopen。这不要求超空间 Hausdorff 度量意义下父直径/跨距函数连续，也没有把近类合成一个连通父。

对任何 P∈N 及 R_c∈F_c，共点 x 与所有 T 距≤1 与≥1，重复 §2 即 q，不可；全局同样成立。即 `P∩R_c=∅`，不是仅否定同一门室的候选。这是真实 cd far-far 切换的几何全排斥。

裁剪附加事实也有效。每个 N 父都与真实 r∈D_T 有全距≤1。对 D 内任何 x∈P，|x|≥1，继承 Side/B §3 (3.1) 即 |x−V|<1，其中 V=y+r。该旧解析式已读：其投影界 x·Jx_φ≤sin(2λ)、φ=κ−λ，严格小于 r 对同方向的投影；令 u=x−r，r 在 D 外故 u≠0，推出 arg u∈[−λ,φ)，再由 θ−M∈(−λ,λ) 得 (arg u−θ)∈(−κ,κ)，于是 |u−y|²<|u|²+1−|u|≤1。所有这些只依赖裁剪角和真实 r 单锚几何，不依赖 x 的具体属于哪个 d 父，可合法从 D_T 推广至每个 N 父。W_t 在实际 h/k 下为连通同色双支撑，far extra 依原 w-侧分割（严格 w-far 或唯一真正 y 墙点）与 V 的距离弱≥1；因此不可能落 N。旧 far 权一边全在 S(q)，真实兼容弧只能 s≤θ 或 s≥θ+κ。对前者，若 |x_s−r|≤1，则由无绕角的短裁剪区间得 s−M≥R−M−κ≥κ−λ>θ−M，矛盾；对后者，L<θ+κ 且 R>s_+，从 θ+κ 至剪上门全在真实 T 严格内部（非全球端），只有旧 cd 真边，且整个 T_D 已移除。无第三类旧权一物理点。这实现整 N 父云从 far B_w^+ 的物理排除，不误说所有非精选 far d 点缺席。没有重新定义 B_w 或增加同色父的空间桥。

真 η 奇式：U=F_d^N 作为一旧色块内 clopen 也是带 hue 标签 F 中 clopen。近 ∂η(U)=δ_DT(U)+δ_Ay(U)=1。无 dd 自边，因为旧循环标签不同；所有到 far c 的真实支持均由物理不交排除，故该 clopen 上对应 cd 荷载为0（clopen 若错开支撑，紧性与局部零性给有限分割零）。仅 η_ad、η_bd 两项 mod2 和为1；无 b 端时 η_ad 为1。独立的 exact D_T odd 顶点确有一实际 ad 支撑对，但并非把含 DT 的整个近类荷载错误集中于 DT。证明只使用原 CUT 的内部旧远远边的推前，不是引入新空间边或假定有限父链存在。

## 4. 两同叶父与第三父交接的真单点定理（Theorem B）

任意 P_i,R_j^1,R_j^2 真全父（i≠j），R_1 与 R_2 全跨距≥1。任意 x∈S1=P_i∩R_1、y∈S2=P_i∩R_2 由 R 远关系给 ≥1，P 直径给 ≤1，故正好1。若 S1 有 p_1≠p_2，其距 a∈(0,1]，S2 候选是两单位圆交点，互距 2√(1−a²/4)≥√3>1。P 直径≤1 故 S2 至多一点。交集不必连通，该论证不倚赖任意路径、横截或曲线正则性，且不允许把单点判成空。

真边加强正是新的必要约束。假设 y∈S2∩Λ_ij，有 v∈R_1 且 |y−v|>1，另设 p_1,p_2∈S1 不同而各距 y=1。n_k=p_k−y 单位且不同，p_1,p_2 距≤1 排除反向，故 2×2 法向矩阵可逆。固定一足够小开邻域 B 使附近每个 H_i 点 z 至 y 严格 <1、附近每个 H_j 点 z′ 至 v 严格 >1。点 z 对实际连通 P_i、点 z′ 对实际连通 R_1 的弱符号分别给 `|z−p_k|≤1`、`|z′−p_k|≥1`（全部附近 H_i/H_j，而非仅特定父内点；这一步很关键）。无假设邻域仅两个色，其他标签不妨碍上界。

在足够小固定球内考察 H_i∩(H_j−Δ)，先缩球确保任意足够小 Δ 两点仍在各自见证邻域。写 z=y+w。展开两不等式得
`w·n_k ≥ |w|²/2`、`(w+Δ)·n_k ≤ |w+Δ|²/2`。因此两点积皆非负，且上界 C(|w|²+|Δ|)（取 |Δ|≤1、|w| 小，常数有限固定）；法向矩阵可逆即 |w|≤C′(|w|²+|Δ|)。固定球再缩到 C′|w|≤1/2，推出 |w|≤2C′|Δ|。所以实交面积 ≤4π(C′)²|Δ|² 对各方向统一。另一有向 flip 同理由 z′ 对应 A_j、z′+Δ 对应 A_i，互换 Δ 符号并平移基点；缩固定测试球即可，不需要改变标签/selector。

实际纯 selector A_i,a.e⊂H_i，A_j,a.e⊂H_j，故两方向实际跨标签面积亦 O(|Δ|²)。归一化 |Δ| 后局部 O(|Δ|)→0（若用方向平均也均匀成立）。这正是 Gate §2 已用的双真接触的真边排除办法；Realize §2 确认现行纯 selector 的缺边局部接口仍按实际转移计数成立，不是假定 (H_i∩H_j=Λ_{ij})。于是整个小开测试邻域无真实 i-j 转移，y 不能在闭 true Λ_ij，矛盾。所以存在严格远见证及真实边时，S1 至多一点。若没有严格远见证，仅保留 unit-contact 结论；不能在纯等号情况下强行构造上述邻域双侧约束。

一单位跨对确实排除两点分别成为 U_i 或 U_j：两点本身都属于共同 H_i、H_j，由实际 U-to-H 单位排斥。这不自动排除其他 hue 的开集，故不自动等价于完整 uncovered。见下方文字要求。

## 5. 真实终端、OPEN 镜像及单点真组件

对 R_d∈F_d^F、P_a 实际全父兼有与 D_T 的接触及真实 y′∈Λ_ad∩P_a∩R_d，所有 y′ 到 T 距≥1；若全部=1，三个圆点迫 y′=q，但整个 R_d 弱 q-外。故 T 上必有实际 v 距 y′>1。第4节强版给非空 P_a∩D_T 必单点。凡 Global Λ_ad 连通组件或 clipped K_ad 连通组件若经过该点，都在 H_a、H_d 两真父中（连通集触及真实 maximal connected 父必包含于它），故组件确为 singleton。并不是该点在 Λ_ad 中局部孤立；其他互不相交的组件可以积聚，实际 singleton occurrence 仍可存在和携带 support。没有推断点质量非零或不存在原支持。

OPEN clipped 情形的 middle d 或任何实际触上门严格外侧的 d 父有与 g_+∈D_T 的一对严格远距；同色不跨距即全距≥1（属于 F 类）。于是同一个混合上 a 父若同时有真实 terminal ad switch 与真实 middle-d ad switch，terminal ad 组件必须单点。若 terminal ad 组件非退化则这个**同一父、同叶、远类的中继**被排除；并非排除其他叶 c、其他中央 a 父或更长的实际 relay。Q-only exact D_T 的 ad switch 必需来自 §2，而未证明这个 switch 非退化或与其他候选是同一父。

下门 OPEN 镜像亦成立。真实 c/d 圆弧经 g_-，两个真父 C_- 及 D_- 包含其全部（D_- 为实际 near d 父；原 q-ray dot 证明该标记，非 D_- 必等于 C_d(q)）。有严格下门外 D 点的 R_c 经修复的 OPEN 全局墙结论整个 R_c 严格在下门外，因此 y′∈R_c 给 |y′−g_-|>1 的严格 v∈C_- 见证。并且即便只取一初始严格外点，非跨距已给 R_c 与 C_- 全距≥1。若 P_a 又与 C_- 接触、又有真 ac 边到这样的 R_c，则第4节同样迫 P_a∩C_- 单点，所有经过该点的真 ac 组件都为 singleton。另可用 C_- 所含非退化短弧三圆点认定严格远见证（若全部距离等于一则 y′=q，排除）。完全不需密度-only 根自带普通开弧。对 middle 的真位点、门侧及整父标记不能放宽为仅一标签意义。

真实 D_- 与 C_- 共享三非共线短弧点；如果 far d 父 R 与 D_- 全距≥1，则共点 x∈C_-∩R 给唯一 q，而 C_- 和 R 最终皆为实际 far q 父、排除 q。于是任何真实 far c 从 C_- 到 far d 的切换必到对 D_- 为全距≤1 且至少有一严格近跨对的真实 d 父（全距≥1 被排除，再用不跨距）；同一位点进一步使它与 C_- 同属 L 室，由 OPEN 修复后的严格全父符号保证。此结果不意味着这个 R 就是 D_-；后者是 q-near，实际上不同标记。若另能证明 D_-=C_d(q)，Cross 与第2节的 q-far 全距≥1 立即把所有该类远 d 切换排除，Q-only 下门 exact C_- odd 端遂必到 a。新稿保留这一条件，不能视作已证。未读到任何可直接建立该父相等的现有接口。

## 6. 必要的范围编辑、真新增性

- **“uncovered unit-contact pair” 的限定。** 一般 Theorem B 的两交点只能保证均不在 U_i∪U_j，不能以此直接推出不在第三 hue 开集。Realize Theorem A(3) 对当前最小 separator selector 确实允许一般 covered-edge exceptional set E_bad（H¹-null，不是空），而本结论恰是 singleton，不能靠 H¹-null 排除。稿件 §4 已作条件限定，§6 的总结则有不加限定的 “uncovered unit-contact pair”。建议改为“unit-contact pair outside U_a and the common leaf U_j”，或者专门在“实际两端 selected CUT occurrence”场景补一句：Realize A(3) 给任何 covered true cyclic point 的循环标签均为实际 U；两个真原 occurrence 均有各自 i,j 边及真实循环，由上述单位接触排除 U_i,U_j，所以在这个指定的 actual switch-pair 场景两点确实 uncovered。此额外依据不适用于 Theorem B 的任意真实边/普通接点。
- 标题或摘要的 singleton 需保留**同一第三父同时接两个全距≥1 的同叶父，另一端真边及严格远见证**；不适用于任意 mixed a bridge。现正文 §5.1/5.2 与最后 residual 都已有充分保留，建议摘要/标题也不要被引读成“所有剩余路均被迫单点”。
- 新增性按实际依赖核对：旧 Cross 的 q-side 和 Side/B 的同 hue 不跨距、Gate 的 O(|Δ|²) 技术、Selected 的 global 叶墙、Side/B 对 exact D_T 的 carrier 排斥本身都非新。新数学在把**同一真实 T 的三非共线点**用于全局父云排斥，借 T 在实际父商上建立真相对 clopen 近类、使整云及其 cd 支撑排斥并得到具体 ad/bd 奇式，以及借两真实同叶父与第三父交接构造双固定非平行普通支持约束，把一个原本可非退化的真实 edge component 收缩为单点；OPEN lower 的同型应用及条件 D_- 结论也有效。此增量在已读依赖中未作为已有结论直接提出。
- 仍无一般密度根下门 OPEN 结论、无 Q-only 完全否定、无任意 ACD/ABD 或全平面六染色结论。未把原真父商中奇偶关系等同于实际有限物理链，也未删掉 singleton 原标签或假定真实边与普通共同支持相等。

最终建议：以上范围文字修订后主证明完全通过，可作为原始实际 old-only 链的新 scoped 结构结果。
