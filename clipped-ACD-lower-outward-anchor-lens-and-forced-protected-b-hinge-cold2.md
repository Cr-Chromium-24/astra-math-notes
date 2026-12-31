# Cold2 独立审计：clipped ACD 的源近下向外锚透镜与必需保护 b hinge

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

2026-12-31。审计冻结稿 `clipped-ACD-lower-outward-anchor-lens-and-forced-protected-b-hinge.md`，29020 B / 145 行。独立数学核验实际前置稿、未读 Cold1 报告、未对外发布。

**结论：Lemma A、Theorem B、Lemma C、Theorem D、整叶父端点两侧不共用及例示角域全部 PASS。** 在真 clipped ACD 中，无条件的是 near/far 原 η 见证对 U、V 的严格符号、叶父两侧端组分离、三闭盘透镜内所有点距 y<1、相应 b near witness 的全父关系；任意 Q-only near 支撑排除及 source/q b 父相同导致整个 scoped 配置矛盾，另需 (C)。弱等式 (C) 只在实际 OPEN 带来的额外支撑 rim 排除下可用。正文 §4 在 Theorem D 之前的 informal “unless it uses ... common a-parent” 建议改为明确“直接两叶及同一 a 父两步跨接均不可；任意复杂真实网络由 D 的支撑切割排除”。其余没有需改数学内容。新结果不是所有 ACD/ABD、一般 density roots、无条件 B_y=C_b(q) 或完整六色证明。

## 1. 真父/真荷载接口、几何与作用域

实际读取 Lune（common_terminal_reciprocal_three_gate_lune_and_same_actual_star_odd_angular_continuation...）§2 普通 extra 支撑 reciprocal 墙、Cross（global_q_parent_clopen_cross_edge_augmentation...）§§1–3 实际父 q 侧与旧权一边、Gate（exact_two_gate_far_flux...）§2 近 G 与 §6 clipped 裁剪的真实荷载、Switch（actual_far_run_switch_charge...）§§2–3 实际内部旧远远切换与真支撑推前、Opposed（opposed_gate_lens...）§§2–4 全门锚透镜、Side（clipped_ACD_side_parent_exclusions...）§4 同色实际全父不跨距、Terminal（terminal_shared_arc_far_c_exclusion...）§§1–3 全局 T 共享与 clopen d 近远类、Central（common_terminal_true_reciprocal_separator_arms...）§4 genuine density-one nondegenerate parent veto、Open（protected_central_source_gate_orbit...）§6 真开盾与普通中央锚。以上接口均为同一真实 selector、原始 EB、实际普通 H_i 及真全父，不拿全部 H_i∩H_j 当真实 Λ_ij。

归一 q=0，M=0，κ=π/3，γ=κ+λ∈(κ,π/2)，p=d=2cosγ∈(0,1)。clip q 圆为 s∈[−γ,γ]，真 g_±=x_{±γ}=p+x_{±(π−γ)}。真源 θ∈(α,β)⊂(−λ,λ)，真实终端 T=[L,R] 的严格弧角条件给 θ<L<θ+κ<R<θ+2κ，R≥2κ−λ>γ，R<2κ+λ<π，L>R−κ≥κ−λ>λ，L<γ。原 r 在 D 外、g_+ 在 T 的严格内部、真实 T_D 移除而非删全球父。l 含真实奇 CD 旧端，clipped far 没有上端奇 r。Z_- =g_-+x_λ、Z_+=g_++x_{−λ}、Z_-−p=x_{−(κ−λ)}，均真实 Den₁ A_a ⊂Den₁ H_a；该 ordinary open U_a 结论仅在真正 OPEN。普通闭支撑的 density-one 非退化父单位接触 veto 恰排除非退化实际父，singleton 可能。源 y 对两向外锚严格内，弱符号+非退化 veto（或 singleton 的严格点）证明整实际 A_y 严格内。

Cross 的 actual q-far 点集在各 H_i∩D 紧、真正父组互不交；父触 D 全体距 p≤2，因此在 H_i∩B̄(p,3) 连通商为其实际全父。F_i 是实际远类的紧像，F=不交 hue-tagged compact zero-dimensional 商。原 q-far 父全体弱 q-外；与 C_i(q) 的 all cross≥1 来自严格 q 外点或 q 圆被标远的点及小真 q 纯射线严格远见证（同色不跨距）。Terminal 的 F_d^N/F_d^F 为真全父 cross distances 对整个 D_T 的弱≤1/≥1 分类；不交因 T 三非共线圆点等距只能 q（far 排除），紧 clopen 由 D 内真实 sites 对 T 距离测试紧像完成。N 中每父均距每个 T 实际点≤1；F 中≥1；所有 far c 父因 T⊂C_c(q) 同样距 T 每点≥1。Opposed 上门镜像确给 B̄(g_+)∩B̄(Z_-)⊂B̄(q)，相交 S(q) 仅 x_λ。于是严格 q-外的 N d 位点必严格外 Z_-。若 OPEN 上门室 R 的 d 位点严格 inside g_+，还可由 g_+∈D_T 与不跨距推出其父属于 N；该说明与稿中的 R d sites 附带句相容，但不是后续 D 的额外前提。

实际 W_t=y+x_t（L≤t≤R）整个同在 H_h,H_k 且连通；U=y+l 真 H_c,V=y+r 真 H_d。Lune §2 已确切给 S(U)∩D 中 extra 只有 y,l，S(V)∩D 中 extra 只能 y,r,r+2y（反点仅候选），S(w)∩D 中只 y。没有预先假定全部反点不在 D 或把密度稀薄当普通缺席。

Switch 的每个真实 CUT occurrence 至少两个权一切边；最多删一个 T_D，余至少一个真实原 cut copy 在 B_w^±。η 是相应旧远远内边真 CUT 荷载推前和，有 cancellation；suppη 的每一实际 pair 都有原始支持 occurrence 的物理实现。限制有限个紧 occurrence copies 到真实父 pair∈suppη 的闭逆像，再记录 (x,P_i,P_j)，得到有限并真正紧 W^±；每个 supported pair 有 witness，而且这些保留见证自身均在原 B_w^±。可先按有限 C,ij 分 disjoint copies，不把取消的 pair 作为必需。Near 所有原切换见证严格 q 外且为 extra-bearing；OPEN 才能由 p∈U_h∩U_k 与 U-to-H 排斥保证其 strict intD。Far 可纯 OLD CUT 于 S(q)。原同 raw 精确 ∂η^- =δ_DT+δ_Ay、∂η^+=δ_Ay+δ_C_- 为所有真 clopen 的测试，不包含虚拟上端 r，不假设任一点赋1、不把支撑图的抽象路径当物理连通。各奇实际端点确有 suppη incident pair（endpoint pushforward support inclusion/zero-dimensional clopen 区分）。

## 2. Reciprocal V 反点严格出 D；近远见证均有严格符号

直接展开
|r+2y−p|²−1 =4+d²−4d cosθ+4cos(R−θ)−2d cos R。
由于 θ+κ<R<θ+2κ，cos(R−θ)>−1/2；真实 R≥2κ−λ=π−γ，R<π，故 cos R≤−cosγ=−d/2。于是式子严格 >2+2d²−4d cosθ≥2(1−d)²>0。严格在**全部 clipped angular 篮子**成立，不需 (C)、OPEN 或颜色断言。r 早已在 D 外，故真实 V extra 墙在 D 只 y。Lune 仅保留过候选 r+2y；本反点出 D 是新实质缩窄。

Near witness：真实 extra-bearing、|x|>1、|x−w|≤1，w 墙唯一 y 已由 q 严外排除，所以 strict near w。实际同一 h 或 k 点 x 对真实连通 W_t 的弱符号给 U、V 弱内；U 的仅余 equality y,l 都在 S(q)，V 仅 y，故两距均<1。不是不经 extra-bearing 就套这个实际弱符号（近恰有该性质）。

Far extra-bearing witness：在 w 弱外，墙只 y，而 y 真旧 ab 边不存在、c,d 普通支撑缺席，故没有任何真实 OLD-OLD switch；于是 strict w-far。同一 W_t 弱 exterior U、V；U 例外 y 或 l（l strict near w），V 仅 y，均不能再见证。故两距>1。
Far pure OLD CUT：原真实 CUT 至少两权一 cut，用其中未移除的 G 旧权一 comp，整个 comp 在 S(q)。真实 far-old G 位点角 s 在 [−γ,γ] 且 w-far 意味 s≤θ 或 s≥θ+κ；等 θ 即 y 不是真旧边，后区 [θ+κ,γ] 完全在全球 T strict interior、所有真实旧边只有 cd 且 T_D 已移除，也没有真正循环 occurrence，故只 s<θ。U=y+l、V=y+r 两单位盘对 S(q) 的交各自为短闭弧 [θ,L]、[θ,R]，因 endpoint gap 均 <π、真实 unit vector sum；s<θ 且 R−s<3κ+2λ<4κ<2π，排除绕角。于是两距亦>1。这里没有把所有远见证假设 extra-bearing，也没把任意 unselected 旧远远边当当前 W。

U∈H_c、V∈H_d 对任一真实同色连通全父的弱符号严格禁止同一 c 父（resp d 父）同时含上述两侧 witness。两个实际 c endpoint 子集分别为 W^- 和 W^+ 的有限连续端投影，是紧且不交；d 同。F_i 零维紧商容许 clopen 分开。不宣称每一个全部普通 far 父都被某一组使用，也不宣称 near c 父与 far c 父之间的所有交叉距离≥1（两父只是相对固定 U 有相反单点符号，不能读成两父距离关系）。这确比此前 named C_- 的 near 除去、D_T/near d cloud 的 far 除去更一般；全 clipped ACD、density-only 也适用。

## 3. 新 strict 源近下向外锚三闭盘透镜（无条件）

要证 D∩B̄(V,1)∩B̄(Z_-,1)⊂B(y,1)。依实际 θ∈(−λ,λ)，w₀=y−p 的 x-coordinate
cosθ−d>cosλ−2cos(κ+λ)=√3 sinλ>√3|sinθ|，
故 w₀非零、arg w₀∈(−κ/2,κ/2)，由于 y strict intD 有 |w₀|<1。
v=Z_-−y= x_{−(κ+λ)}+x_λ−x_θ。独立展开两点积：
√3 v_x+v_y=2cos(λ+π/6)−2cos(θ−π/6)<0，
√3 v_x−v_y=4cos(λ+π/6)−2cos(θ+π/6)>0。
第一用 |θ−π/6|<λ+π/6<π/3，第二用 cos(λ+π/6)>1/2；于是 v_y<−√3|v_x|，v 非零且 arg v∈(−2κ,−κ)，取真实 lift ν∈(4κ,5κ)。

若 x 在 S(y)∩D∩B̄(V)，写 x=y+x_ψ。V 中心 y+r，故选兼容 lift ψ∈[R−κ,R+κ]，由 clip 真界有 ψ≥κ−λ>κ/2；R<θ+2κ 故 ψ<θ+π。D 条件 |w₀+x_ψ|≤1 给 cos(ψ−arg w₀)≤−|w₀|/2<0。此真实角差 >0 且 <π+λ+κ/2<4κ<3π/2，故必须 >π/2；由 arg w₀>−κ/2 得 ψ>κ。于是 ψ∈(κ,θ+π)。

对这个真实角域的整个闭区间 [κ,θ+π]，ν−ψ>4κ−(3κ+λ)>0 且 ν−ψ<4κ<2π，cos 只有一个可能内部 minimum at π，maximum 必在某端（非在 0 或2π）。距离平方 |x_ψ−v|²=1+|v|²−2|v|cos(ν−ψ) 的 minimum 必在端点。ψ=κ 时角差∈(3κ,4κ)，cos<0 故距>1；ψ=θ+π 时 x_ψ=−y，距=|Z_-|=τ>1。故真实 S(y) 候选点严外 Z_- disk。三闭盘交 convex，实际 y 在其中（|y−V|=1、y near Z_- 且 y∈intD）；若有到 y 距≥1，y 至该点线段碰 S(y) 仍在三盘交，矛盾。**全闭三盘透镜严格 contained 于 B(y)**，不是仅在 q-exterior，也不是基于同父截片连通。用的是固定角域真极值与 convexity，全部端点/严格量已核。

实际 near W^- 点有 |x−V|<1，若 |x−Z_-|≤1，则透镜给 |x−y|<1。若 x 是真 far b 父 P_b 的端点，由同色全父不跨距，x 与 y∈B_y 的严格近点推出 all cross(P_b,B_y)≤1。其真正 q-far group 已给 all cross(P_b,C_b(q))≥1（由 q 纯支撑非退化射线真远 witness）。B_y 自己 q-near：原 b-ray u_b=x_{θbar+κ−π/2} 对 y 的 dot>0，θ、θbar 同源短区，或者直接用 Cross 真实标记，于是小真 q b ray point 与 y 距<1，再不跨距给 all cross(B_y,C_b(q))≤1。若 B_y=C_b(q)，第一严格点与第二弱远关系矛盾。因 P_b 远而另二父近，已是不同标记的实际父；B_y 与 C_b(q) 若有 hinge 也由严格/远矛盾而不同。这样得到三个真父的 distance关系，但不推所有 q-near b 父相同、也不推 P_b 必直接接 A_y 或 D_T 的 selected edge。

## 4. 条件 cap 与真正 b hinge

定义 z_*=p+x_λ；因 p=g_-+g_+、Z_-=g_-+x_λ，确 z_*=Z_-+g_+，同时在两单位圆 S(p)、S(Z_-) 上；没有颜色赋值。强 (C): |z_*−l|<1；弱 (C) 要实际 OPEN。

### Lemma C 的严格几何和唯一弱例外

对 x=p+s x_φ∈D，|x|>1，0<s≤1。若 cosφ≤−d/2，由函数 d²+s²+2ds cosφ 的凸性，其在 s=0 值<1、s=1 值≤1，整段≤1，不可能；故兼容 phase φ 满 |φ|<π−γ=2κ−λ。另 |x−Z_-|≥1，Z_-−p=x_{−(κ−λ)}，展开得 cos(φ+κ−λ)≤s/2≤1/2，此真实角落在 (−κ,3κ−2λ)⊂(−κ,π)，所以正方向≥κ（另一负向解无），φ≥λ。因此所有这样的 x 在闭射线楔 φ∈[λ,2κ−λ]、s∈[0,1] 内。

真实 l=x_L，L>κ−λ>λ，L<γ<π/2，向量 l−p 的正虚部不变、实部减小（可能负），故其正 principal angle φ_l>L>λ。因 l∈S(q) 且 strict intD，s_l=|l−p|∈(0,1)，同一凸性论证即使 l 只距 q=1 仍迫 cosφ_l>−d/2（两端中的 s=0 strict），故 φ_l<2κ−λ。
沿闭 rim arc φ∈[λ,2κ−λ]，角宽 2κ−2λ<π，φ_l 真在 interior；|p+x_φ−l|² 的最大必在两角端点，内点严格小于最大，因为 cos 在 abs difference<π 单调。右端 p+x_{2κ−λ}=g_+，距 l<1（γ−L<2λ<κ）；左端 z_* 强 (C) 下距 l<1，弱时≤1。p 本身距 l<1。整闭射线楔由这些 p 到 rim 的线段组成，严格 inside l-disk 除非弱时等号落左端 z_*，线段的任何 s<1 点仍 strict。故强全 x 距 l<1，弱最多唯一 z_* 例外。OPEN 下实际 W^- witness 为真实 extra-bearing，绝不在 protected rim，z_* 排除；density-only 并无此保证，所以正好保留强条件，不能把 ≤1 在所有情形当足够。这证明没有把一般 ordinary H_a absence 从 Den₁ 得来。

于是对条件 (C) 下的所有近 W^-：若端父 d∈N，距 g_+≤1，旧 Opposed lens 和 strict q 外迫距 Z_->1；若 far c 或 d∈F，距真实 l≥1，由新 cap 的逆命题必距 Z_-<1。无任何 c/d endpoint 在 S(Z_-)。同一个 a 父的 strict Z_- opposite signs 也因 Z_-∈H_a 与同色点-全连通父弱符号不可能。文章靠下一步整个支撑切割得到真正 arbitrary-parent结论，而非认为所有真实运输必须有限两步。

### Theorem D 的同 raw compact-clopen 切割

若 W^- 有实际墙 witness，则叶端皆不可能、两不同 OLD labels 剩 a,b，所以是原 true selected far-far ab 内边切换（伴实际 CUT occurrence）。真实 Z_- ∈Den₁(H_a) 的非退化父单位接触 veto 保证墙上实际 a 父是 singleton — **不是无 H_a、无真边、或自动没有原荷载**；OPEN 时真实 Z_-∈U_a，H_a 全局 S(Z_-) ordinary absence，才排除这条 alternative。实际 b endpoint 必在 F_b；真实 x 位于 Z_- wall（≤1），§3 给 strict |x−y|<1 与整父 hinge。

若无墙 witness，W^- 分成两个严格侧紧子集（compact W^- 不碰 wall，strict side 在其上闭），各自全部端顶点的连续紧投影 F_out,F_in。奇端 DT∈F_out、Ay∈F_in（前者 N 严外、后者整父严内，且都真实 incident to support）。假设 F_out∩F_in=∅，由 compact zero-dimensional F 取 clopen X 包前者不交后者。任何 suppη pair 至少一个 W^- witness，在其中一侧，两端同时落相应集合，故 pair cut “exactly one endpoint in X” 的 product-clopen 不接触真正支撑。有限可加荷载上，支撑以局部 clopen 全零定义；不接支撑的 clopen 可紧覆盖有限片并拆分成零片，故 η cut value0。于是 ∂η^-(X)=0，但真原始 (1.6) 为1，矛盾。必有同一个实际真 vertex 在两个紧像内，有真正两个 witness strict signs。c、d 被前面的固定端类别排除，a 被真实同色 connected weak sign 排除，只能 b。既然两端 witness 中含 strict-inside Z_- 位点，又由 §3 给同一个真 b 父到 B_y 全 near、到 C_b(q) 全 far。全过程无需 finite graph chain、实际 parent path、非取消实 point atom 或追加 raw。该公共 b 父可能没有任何 direct switch 到 DT 或 Ay 本身，文章未冒认两者。

两 alternative 均要求真 η^- support 具有一个 b endpoint，因此 **near Q-only 支撑（η^- 中 b 端全缺席）整个排除**，ordinary H_b 仍可有，别处甚至 canceled original occurrences 也可带 b。若又实际 B_y=C_b(q)，必要 P_b 的严格源近 witness 与其 q-far 全距≥1 矛盾，于是 scoped 全体配置排除（不需另禁 b）。若 scope 中配置存留，则 B_y≠C_b(q) 且存在上述 b hinge，而 B_y near C_b(q)；此为必要关系，不是可实现性证明。对 density-only Q-only 持续则必须 |z_*−l|≥1；OPEN Q-only 持续则 >1。两都是必要残余不等式、并非充分着色构造。

## 5. 条件非空、前置范围及新增性

当 λ≥5κ/12、L≤κ 且旧严格几何满足时，γ≥17κ/12=π/2−κ/12，d≤2sin(κ/12)<κ/6。因 L>κ−λ>λ，0<L−λ≤7κ/12，|x_λ−l|=2sin((L−λ)/2)≤2sin(7κ/24)<7κ/12，故 |z_*−l|≤d+|x_λ−l|<3κ/4=π/4<1。这是严格 analytic bound，允许开放扰动。举作者例，按 κ 单位：
λ=5/12，γ=17/12，−λ<−1/20=α<0=θ<1/20=β<λ；width β−α=1/10<1/2；
L=9/10、R=17/10，β<L<α+1=19/20<β+1=21/20<R<α+2=39/20，R−L=4/5∈(0,1)，R≥2−λ=19/12，R>γ；θ+1=1 严格 T 内且在 q-clip [-γ,γ]，α+1、β+1 同样在内，l 在内、r 真外；θ 与 original bracket 也 strict intD（q 圆角绝对值<γ）。全部所列角界兼容。θ∈E 真 bilateral、真实 supports/terminal/old edges 为非纯几何假设，角例仅证明几何不等式系统可满足，不擅自声称有实体 six-coloring。固定 L−λ 离 κ 有正 gap 且 λ→κ/2 时 d→0，(C) 也由连续性成立。无另一种实父假设被用来制造 angular sample。

实际新增程度：Lune 已有 S(U) 与 S(V) 候选、尚未删 V 外反点；本 Lemma A 严格删之，完整 near/far W^± 叶父 endpoint groups 不共用，不止前 Side/Terminal 排除已指定 D_T 或 N cloud；Opposed 旧透镜 B̄(g_+)∩B̄(Z_-) 与本新 D∩B̄(V)∩B̄(Z_-) 源近透镜不同；后者无条件 b source-near 关系与 (C)-cap/真实 η 任意父数 hinge 是新增精确结构。无覆盖点 blanket 缺席，密度-only singleton 的真边可能性严格保留。即使 OPEN 也须 (C) 以排 Q-only 支撑；不能把 OPEN 当自动满足 (C)。无完整 ACD、一般 density 根、其他 palette 或 whole-plane 结论。

独立 PASS，未发布。
