# Cold1 独立审核：偶数 reserve 的 support rank 2、3 全闭合与 rank 4 universal partner 的三阶矩排除

AI-assisted independent mathematical review (GPT-6.2 Astra Ultra), 30 December 2026 (Beijing). Not peer reviewed.

审稿日期：2026-12-30（北京时间）。对象：`even-reserve-support-two-three-winding-moment-closure.md`（作者冻结 v1，168 行）。本次先独立重建实际群和矩论证，再给结论；未读取该新稿的其他 Cold 报告。以下为独立审查。

## 0. 总结判定及严格范围

**PASS。** 新稿的 §§1–8 主证明均成立，未发现需要改动数学命题的漏洞。其确切成果是：在最小非 W、总 hereditary-density 前沿 δ_D=4、另有真实单点删除 index 1、存在 inclusion-maximal 混合缺陷 core F 且 δ_F=0 的指定 residual 中，任一合法 rank-four even reserve 的真实 relative relation-support rank q₀ 不可能为 2 或 3（可任意多 relative free quotient coloops）；结合前置 q₀=1 及 q₀≥5 排除，只剩 q₀=4。后一 rank 下若存在任意 universal eligible exchange partner，则也得到矛盾。剩余必须恰有两名 potential partners，双方都不是 universal，每个 p 至少一名 eligible；两种单独 eligible 情况均须出现。新稿没有闭合双 partner 模式，故不证明全部 δ4 菜单、普通平面 6 染色或 7 必需。

秉持三点：① minimum **non-W** 不偷换成 minimum non-P、non-ROOT 或 nonordinary-6；② ambient G 的真实单点 删除 index 1 是额外假设，reserve 内部删除 index 2 是前置必要结论，不互相混淆；③ q₀ 是真实 support 的 quotient rank，不是整个 q、r 或菜单方向数。此项不是提升一个有限方向数界，而是排除若干可有不受限 core/quotient 大小的结构族。

最关键新计算独立核对：
- 八变量、每对独立、至多 d=9 个特殊相关三元组：E[X(X−1)(X−2)]≤(112+d)/9；E X³≤(304+d)/9；整数多项式 f=(X−2)(X−5)(X−6) 非负于整数 X≥2，而 E f≤(d−28)/9≤−19/9。
- 九变量、每三独立：E X=3，E X²=11，E X³=137/3，E f=−4/3。
- 因此各自存在正 Haar 测度的合法实际相位使 X≤1。随后通过实际 binary 翻半根与真实自由直和把整个 exchanged reserve 中央化，再由真实 rational 独立 supplement 得 P。这不是为全部八或九方向任意指定独立随机数的虚假论证。

## 1. 实际依赖逐项核对（不以旧 Cold verdict 代替原文）

本次直接读取了以下前置作者稿：
1. `one-relation-binary-winding-repair-rank-two-quotient.md`，尤其 §§1–3 的固定 independent-bad core、单投影关系、binary winding repair 与 §5.1–5.2 的 actual primitive-even deletion / visible torsion / forced-double localization。原文与新稿的应用准确一致。该稿前置双审已完成。
2. `rank-four-even-reserve-sparse-paving-flat-closure.md` §§1–5：rank-three coloopless ≥5 的全目标覆盖，任意 q 的 parallel-four absorption，rank-four proper-flat split 及所有可能 failure support 的 sparse-paving 性质、q₀≥5 排除。其 §6 的 width5 剩余范围新稿未扩大。
3. `maximal-mixed-even-reserve-density-two-core.md` §§1–3（包含此前 Cold1 weak-cut scope 修订），真实 strict-cut matroid 选取、弱 cut 须另外证明 nonloops、rank-two arbitrary target。
4. `even-rank-three-reserve-uniform-quotient-reduction.md` §1 真 projected rank 与任意真实 subgroup targets。
5. `hereditary-density-three-optimal-two-adic-factorization.md` §§1,5 与 `surplus-one-quotient-exchange-nonspanning-density-three.md`，另 `zero-winding-lifted-parity-and-one-direction-index.md` §§1–4，尤其 W 同样适用 actual two-rational-bases / surplus-one extension 的明确证明。真正三带相位输入是 genuine direction relation-rank≤2 定理，不是仅有 ordinary 3-colorability。

外部平度定理只经已经双审的 rank-three、rank-four covering 祖先结果进入本稿。其明确主要来源为 Jun Wang & Fei Xue, “The flatness and subspace flatness conjectures,” arXiv:2612.28987v1，https://arxiv.org/html/2612.28987v1，Theorem 1.1 与 §6.2（式 (6.6) 后），中心对称凸体 μ(Z,Λ) w(Z,Λ)≤n，μ 为闭覆盖半径。前次独立 rank-four/五列 Cold1 审查已经打开并核过该主文具体陈述。rank-three 祖先使用的 Hurkens 平面 flatness 由 Averkov–Langfeld arXiv:1412.7676v2 Theorem 4.3 读到。新稿此处不另证明这两外部一般定理，不需引入新外部结论。各“PASS”是在明确引用的这些前置数学定理下给出；未声称自行重审 Wang–Xue 整篇长预印本。尤其新矩步本身完全初等。

### 1.1 W 与 P 的逻辑接口

在实际 G=<D>_Z 上给 ψ:G→T=R/Z，C=[1/3,2/3] 是闭中央弧。bad 方向 r_d 是唯一 (-1/3,1/3) lift。P 要求真实 bad subgroup 的全部整数关系 coefficient sum even；W 只要求真实 bad relations 中 winding Σ n_d r_d=0 的那些 coefficient sum even。P⇒W⇒ordinary 6。W 的半开三带证明真实同 first-band 边差恰为 r_d，不是取模后任意 lift。

凡 ψ_H 固定且 outside 中一个子集全 central，剩余 outside rationally independent mod span_Q H，则旧 core 的 lifted subgroup 与剩余 bad generators 的 lifted subgroup 仍真直和（投影到真实 rational quotient 即见交零）；bit1 可自由赋，W 保持。若旧为 P 则不必 lift，直接作实际 bad subgroup 的 b0 与自由 outside subgroup 直和，得到 P。

前置 W §4 已准确转移 two projected-rational-column-disjoint-bases absorption 到 W 类，因此 minimum non-W 的每个 proper subset δ<δ_D；任何 proper subset 的所有子集也是 proper，故 δ≤3 是 hereditary 的，已知 P 因而 W。另 surplus-one 对实际 W extension 同样成立，非 spanning proper core 不可 δ=3。此处新稿不能使用 minimum nonROOT 的不相干结论，但其没有这样做。由总 δ4 得所有非 spanning subsets δ≤2，所有 proper subsets hereditary δ≤3。两个接口正是新稿 §1 的假设链。

## 2. 严格 mixed cut、actual index 和合法 rank4 reserve（新稿 §1）

令 r_F=dim_Q span(F)，b_F 为 F 在 G/2G 的实际二进制 rank。μ_F=|F|−r_F−b_F；取 inclusion-maximal μ_F>4 的 F，而不是 numeric maximum。H=<F>_Z；Q=G/H 是实际 quotient，可有有限 torsion。q=r−r_F，t=r_F−b_F，l=4−δ_F。识别

Q/2Q = G/(H+2G)， dim_F₂ Q/2Q=r−b_F=q+t，
|E|=2q+l， μ_F=δ_F+t。

F 的 strict supersets μ≤4 由所选 inclusion-maximality 得到，包括全 D=4。对非空 X⊂E，实际两个 matroid 的 rank 差：

ρ(X)=r_{F∪X}−r_F， β(X)=b_{F∪X}−b_F，
ρ(X)+β(X)−|X|=μ_F−μ_{F∪X}≥μ_F−4=t−l>0。

每 singleton 左边最大 1，故正整数 t−l=1，且每 outside singleton ρ=β=1。这明确证明真正 relative nonloops，不错误借 weak cuts 推 no-loop。在 δ_F=0 中 l=4,t=5, μ_F=5，|E|=2q+4，dim Q/2Q=q+5。

作为实际 D single-deletion index 1 的补充使用：若 full-span proper F，由已审 actual-index bound 得 μ_F≤3，故 maximal violation F 必非 spanning。也可直接在 full-span proper F 中取 e∉F，真实 D\{e} 仍生成 G，所以 F 的补集中其余 m−1 residue columns 补足 r−b_F，得 μ_F=|F|−r−b_F=δ_D−m+(r−b_F)≤3。若这里 e 是 rational noncoloop，因为 F 已 spanning，确实如此；所以允许“仅 noncoloops 真实 index 1”的等效范围。对任一 e∈E 同理，F 与其他 outside 仍 spanning：strict cut 可从后面 two-rank partition 看出，亦由 r,q 及缺省假设完整 actual index1。由于 β(E\{e}) 仍 span Q/2Q，要求 q+5≤2q+3，故 q≥2。此推断用的是实际 index1，不能仅由 W 失败近似替代。

### 2.1 所选 reserve 的存在及其可换性

旧 generic binary projection theorem：α(X) 是 free quotient modulo 2 的真实 rank，torsion residue kernel K 维 t=5。降 K 的 generic 一维 kernel（辅助函数域，非物理方向的模拟）得到线性 matroid λ，rank min(β(X),α(X)+4)，至多损一 rank。于是对每 X，ρ+λ≥|X|，matroid union 可覆盖 E。两 maximal ranks q 与 q+4 合计 |E|，所以 E=S₀⊔J₀，|S₀|=q+4，β(S₀)=q+4，ρ(S₀)=q，|J₀|=ρ(J₀)=q。前一 ρ equality 由 λ independent full size ⇒ α(S₀)=q（足以 rational full rank）得出。

重要核对：新稿后续任何 exchanged S₀' 只需上述三条 *实际* rank/cardinality 和 β independence，**不必另外证明** S₀' 在辅助 generic matroid λ 中仍 independent。旧 even-row/flat-splitting/parallel-four theorem 本来直接接受这样的 actual partition，§2–6 新论证也如此。故不会因换位离开最初构造 λ 的可行域而引起漏洞。

R_{S₀}={a∈Z^{S₀}:Σ a_s s∈H}，真 projected relation rank=4。由 β independence，任一关系 reduce mod H+2G 即所有 a_s even。C₀ 真 rational noncoloops（等价存在某 actual relation 非零系数；rational relation 清分母再清 H 表示的分母即可），U=其相对 rational span，q₀=dim U，|C₀|=q₀+4。K₀=S₀\C₀ 为真 relative free quotient coloops：在 quotient rational space，K₀ 模 U 独立且补足整个 rank q。实际 subgroup 因而分解 H+<S₀>=(H+<C₀>) ⊕ ⨁_{k∈K₀} Zk。这不是 H 的饱和化。任何 q、q₀ 都遵守 q−q₀=|K₀|。

### 2.2 parallel-four 排除并不局限原 reserve

若任意 T⊂E 四个实际 marked directions 相对 H rank1，strict cut 给 β(T)≥|T|+1−ρ(T)=4，即 β-independent。故 F'=F∪T，rank increase1、b increase4、δ_F'=2、t'=2、l'=2、μ_F'=5+4−1−4=4。q≥2 ⇒ F' 非 spanning。若有其他 e 在其 rational span 中，F'∪{e} 仍 nonspanning 且 δ=3，矛盾。F' 因而是 D 内的实际 rational flat。对新的 quotient，所有 strict supersets 的 μ≤4 ⇒ weak cuts ρ'+β'≥|X|；v2 的 weak-cut even rank2 reserve 成立，而且**此处已单独证明无 relative rational loops**。rank2 完全覆盖 + proper F' P + free J' 给 P。故在 non-W residual 可假定 E 内没有四条 rank1 directions，不论它们是否在 S₀ 内。新稿这一步引用无偷换。

### 2.3 前置 rank4 possible support 的范围

重核旧 §4：任意 proper dependent relative flat A⊂C₀，nullity a=|A|−ρ(A)∈{1,2,3}（a=4 意味余者都是旧 rational coloops）。H_A=H+<A>_Z；余真实 projected row lattice 就是旧 R_C₀ 删除 A 坐标的字面像，因为关系进 H_A 可减真实整数 A 组合，反之亦然。秩 4−a，even，flat 给 no-loops；每剩下 nonzero direction 亦 noncoloop（由旧 noncoloop 的 span-expression 投影得知）。a=2 双 rank2 任意目标；a=3 首段 rank3 支持 q≥2 已全覆盖，否则四平行已排除，余 rank1 覆盖；a=1 首段 rank1，余 rank3 若相对 rank≥2 则覆盖，唯一留余 rank1 ⇒ A rank q₀−1 且 size q₀。故残留 proper dependent flats 只能 circuit-hyperplanes，任意 ≤q₀−1 方向独立，proper flat ≤q₀ directions。此为真方向 matroid 的约束，不应与 divided row column matroid 搞混。

旧 row-dual 宽度论证是：任三 relation columns independent，因为删三余 q₀+1 directions 必 spanning；任何 relation row support ≥q₀，故 lattice width≥q₀（uniform ≥q₀+1），目标 torus 是 Z⁴ 的真实方程目标，而非 columns 所生成的可能子 lattice。w≥6 由上述对称 flatness 引用给闭覆盖。q₀≥6 已闭合；q₀=5 width5 恰四零、五正1，四 horizontal zero columns 组成 rank3 circuit，取两个 weight1 变量相反产生非零 horizontal difference，第五与另外两正权和够覆盖 vertical；由 rank3 coloopless ≥5 cover horizontal，得闭覆盖。因此 q₀≥5 均闭合；q₀=1 有五平行含四平行，亦闭合。q₀=4 old width4 / width5 四零已闭合，width5 三零五1 若有重复 horizontal coordinate 亦由旧补丁闭合。新稿没有声称回避该旧外部 theorem，也没有把其 q₀≥5 的结构结论改为 N finite bound。

## 3. 固定独立 bad core 与 transfer 机制（新稿 §§1–2）

每 X⊂F 都非 spanning，故 δ_X≤2。两份实际 rational direction matroid union 的最大覆盖是 min_X(|F\X|+2r_X)≥|F|−2。取 disjoint independent A₀,B 覆盖除此至多2个剩余方向，把 leftovers 放 A=A₀∪leftovers。实际 relation rank |A|−r_A≤2，因为 r_A≥|A₀|。已有 genuine 3-band theorem 给 H_A 上真实 ψ 的中央相位，circle divisibility 延至 H。于是 F 的真正 bad directions 均在独立 B，其 subgroup L_bad 自由、指定 bit1；lift projection <(d,r_d)>→L_bad 是同构，无旧 winding kernel。整个新证明可以固定此 ψ_H 不变，old bias 相位不随 p 重新挑以偷换 signed sums。只有 rank3 reserve extension 和之后二进制变化需要对此固定 ψ_H 扩张，而任意目标覆盖确保存在。

任取 p∈C₀，令 S=S₀\{p}，J=J₀∪{p}。因为 p 是 *真实* rational noncoloop，ρ(S)=q，β(S)=q+3（S₀ 的子集），故 rank3 true projected rows all even。其 true support rank≥1 且不可能1：rank3 支持会有 1+3=4 相对 rank1 directions，已排除。故 ≥2，rank-three even cover 对每 actual ψ_H 都成立，包括任意 free coloops。S 中所有相位 central 的完整 ψ:G→T 存在。J cardinality q+1 且真 ρ(J)=q；其真实 projected lattice R_J rank1。设 a 是真 Z-generator（允许相对于 primitive rational row 的非平凡整数倍），h=Σ a_j j∈H。J 支持 K={a_j≠0}；因为 J₀ 是 quotient basis，a_p ≠0。去掉支持任一方向便 rational independent modulo H，故若任何支持方向可以 centralize，剩余真 bad J 子集实际自由且与 core bad subgroup 直和 ⇒ P。

这个 transfer 不将 S₀ 曾经有 4 个自由方向解释成 4 个 relations。变 S 为 q+3 正确。旧 K₀ 中每个还是新 S 的 rational coloop：它们原本与整个 U 及其他 K₀ 独立，删 C₀ 内一点不可能制造新 relation 涉及 K₀。故 C_S⊂C₀，且即使删 p 后 C₀ 内某些额外 coloops，也只缩小 C_S，不影响后续。

### 3.1 独立复算真 signed sum：不用 abstract rational primitive 代替整数

设所有 J 支持仍 bad，否则 P 结束。所有 full-menu 真 bad relation 的 J 坐标必是 k a，因为其 group sum 在 H；core bad subgroup 的各生成独立，所以每个给定 k 最多一个 opposing core coefficient row。如果 h 在 H/L_bad 中无限阶，则没有非零关系，P。若阶 n≥1（h=0 时 n=1），唯一真 bad relation generator 的 J 部分是 n a，core 部分是 −n h 的唯一实际整数表达；其余皆此行整数倍。这也包括 J 中 free bad directions，但其真关系系数为零，无需加入 winding sum。

令 parity σ=nΣ a_j−b₀(nh) mod2，winding Δ=nΣ a_j r_j−s_{nh}∈Z（s_{nh} 是独立 core 唯一 real lift）。若 σ even，P；若 Δ≠0，rank-one relation lattice 的 zero-winding 核为零，W。故 non-W 要求两者分别 odd 与 0。没有对原始 a 的 parity 或 primitive saturation 作无根据假设。

V=Q/2Q，dim=q+5，V'=V/span β(S)，dim=2。任一 ℓ∈(V')* 通过实际 quotient lift 成 G 上 binary char γ 杀 H,S。ψ^ℓ=ψ+γ/2 保留 ψ_H,S central。如果任何支撑 j central 就 P；否则对被翻者 r_j≠0 且 |r_j|>1/6（r=±1/6 的 half translate 为中央闭端点，也得 P），有 exact signed representative difference
r_j^ℓ−r_j=−sgn(r_j)/2。
Δ^ℓ−Δ=−(n/2) Σ_{j∈K:ℓ(v_j)=1} a_j sgn(r_j)。
非零 Δ^ℓ 即 W，故 non-W 每个 ℓ 的该 sum=0（整数等式，绝非等式 mod2）。F₂² 的三非零 types v1,v2,v3，每个非零 dual functional 取其中两个，于是三方程 S₁+S₂=S₁+S₃=S₂+S₃=0 ⇒ 2S_i=0 ⇒ S_i=0 在整数。对空 type 的 sum=0 自然，对有索引的每个非零 type 确实 sign 可定义（有某 flip 使之翻）。这再次独立重建旧 §3，完全支持新稿 N2。

### 3.2 独立复算真 forced-double localization 与前置 visible torsion

对任一 active J-support j，v_j≠0，有 actual binary flip 杀 H,S 且翻 j。若某 legitimate full ψ extension central S 而 ψ(2j) 落在闭 2C（即 T\(1/3,2/3)），两个实际 half-roots 中至少一个 central（含边界），该 flip 选择之，删除唯一 relation support j 得 P。故在 non-W failure **每个**这样的 full ψ 均使 ψ(2j) 落在 strict open (1/3,2/3) 内。这一点不局限某一次固定 ψ，因此可用下述全 fiber 变化，且不需要同时控制全 J 的双相位。

记 H_S=H+<S>_Z，rational full span。若 2j∉H_S，则其 actual cyclic extension index m≥2 有限（rational span 已 full）。给定 H_S 上 central ψ_HS，2j 在其 m 等间距 roots 任一选择均是 actual H_S+Z(2j) 上 character；再由 T 可除性延至 G（包括 j 的相位）。任意 m≥2 根不能全落长1/3 的 open arc，选择其一反例 forced strict。故 2j∈H_S（不是“∈span_Q H_S”这个弱断言）。真直和分解：
H_S=(H+<C_S>_Z)⊕⊕_{u∈S\C_S} Zu。
2j 的 actual free-coloop coefficients 为整数。若某一非零，固定 core+support 真实中央相位，单独改变该 free phase 在闭 C 上，仍 genuine extension；2j 相位的 real variation 是长度 ≥1/3 的闭 interval 的 circle image，不可能全位于长1/3 的严格 open arc。若长度≥1 更显然。故每 free coefficient=0，得到精确
2j∈H+<C_S>_Z。
其中 C_S⊂C₀，于是 j+H 的 rational class∈U。**由此并不能推出 β(j) 在 K₀ 方向的 coordinates 全零**；新稿特地保留这一正确区分。

再核 predecessor §5.1 作为相关一致性：p 的 actual cyclic deletion order m_p 于 H+<S₀> / (H+<S>)，β independence 强制 m_p even，m_p≥2。如果 m_p≥3，中央闭弧长1/3 的 m_p roots 总有一个中央，选真实 root 即 central all S₀ ⇒ P；故失败中 m_p=2，真 R_{S₀} column gcd=2，除二后的 column primitive。实际 2p=h+Σ b_s s，β independence 强制 b_s even，p−Σ(b_s/2)s∈G 给 Q[2] 中 nonzero visible residue，p coordinate1。对 §5.2 的 2j 同样，C_S 子集 β-independent ⇒ 2j=h_j+Σ2n_s s，j−Σ n_s s=h_j/2 ∈G，Q 中 order dividing2，且 v_j≠0 ⇒ 真 order2 visible。不能由这些类的非零性推所有 p/j 的类独立。新稿不额外依赖这种虚假独立性，signed sum 与 forced-double 是必要条件充分用到了真 subgroup。m_p=2 也与全 D 的 true index1 不冲突，它们是不同 subgroup 削点。

## 4. Potential 与 eligible partners 的实际基础（新稿 §2）

设 B=span β(S₀) 在 V 中维 q+4=dim V−1，真 hyperplane。对 j∈J₀ 且 β(j)∈B 有唯一展开 β(j)=Σ_{s∈S₀} c_{s,j}β(s)，在 F₂ 中 c∈{0,1}。在 transfer S=S₀\{p}，V'=V/spanβ(S)，p type非零；v_j=v_p 当且仅当 β(j)∈B 且 c_{p,j}=1。因为 v_j+v_p∈span β(S) 正是解这个等式。S' 与 J' 双基交换的成功条件分别是 c_{p,j}=1 与 λ_j(p)≠0，不能只用某一个。

令 {λ_j} 真 rational coordinate basis 对 J₀（已固定实际 quotient 中 rational basis）。将 a_p p+Σ_{j∈J₀}a_j j 的真 relation 投影到 Q⊗Q，得 a_j=−a_p λ_j(p)。故 a_j≠0 iff λ_j(p)≠0，a_p 是真实但可非 primitive 的 scale。orientation sign 会改变 λ 或 a sign，但这等式对实际选定方向成立；后面绝对值不受 orientation 影响。

p-type sum 中 p 本身系数非零、sgn r_p≠0，必须有其他非零项。每个这样的 j 必是 active，same nonzero type，于是 §3.2 的实际 forced-double ⇒ rational class in U，且 same type ⇒ β(j)∈B,c_{p,j}=1。定义 B₀={j∈J₀:β(j)∈B 且 j rationally∈U}，eligible iff c_{p,j}=1 且 λ_j(p)≠0，恰覆盖每个 p 的所有非零同 type 项。反过来满足这些条件的 j 确为 active same type，不能由于某个未列的 free K₀ coefficient 再产生一个额外 partner。这样得：
1. 每 p 至少一个 eligible。
2. 若只有一个 j，整数 signed sum a_p sgn(r_p)+a_j sgn(r_j)=0 ⇒ |a_j|=|a_p| ⇒ |λ_j(p)|=1；不是 a_p 或 a_j 各为 ±1 的更强断言。
3. 若恰二名 j1,j2 eligible，除以非零 a_p，得 ε_p=λ_{j1}(p) ε_1+λ_{j2}(p) ε_2，ε∈{±1}；等价某个 absolute sum/difference 等于1。符号比值取自真实 r 的 signs，不能把它们当彼此独立任意自由调就断言可解。新稿明言仅必要。

### 4.1 B₀ 大小的两个分支，不能把 q 与 q₀ 混为一谈

若 q>q₀，F∪C₀ rank r_F+q₀<r，δ=(δ_F)+|C₀|−2q₀=4−q₀。对任何 extra outside directions 其 rational class in U，加入 F∪C₀ 不增 rational rank，仍 nonspanning。若它们共 n 条，则 δ=4−q₀+n≤2，故 n≤q₀−2。此为全 E\C₀ 的约束，而 B₀ 仅其中 J₀ 子集。旧 free K₀ rational independent mod U，确实不在其中。q₀=2 特别推出 F∪C₀ 即 D 内 exact rational flat（没有任何 extra direction 位于其 rational span）。无从把真实 group 饱和进去，恰相反 forced-double 是已足以推出此 rational 位置信息的更强事实。

若 q=q₀，F∪C₀ full spanning，不能套上 nonspanning δ≤2。改用实际 full group index1：B 真 hyperplane，E residues 生成 V，S₀⊂B，故至少一个 J₀ residue outside B；若仅有这个 j，删除 j 时余 E residues 全在 B，无法生成 Q/2Q，与真实 D\{j} 生成 G 矛盾。这里即使 index1 假设只给 rational noncoloops 也够，因为 F∪S₀ 已 span_G⊗Q，所有 J₀ 元素均为 D 的 rational noncoloops。故 ≥2 个 J₀ outside B，给 |J₀∩β^{-1}(B)|≤q−2=q₀−2。这个推理不是“所有 V 之中很多 vectors” 的 cardinality heuristic；是 marked generators 的真实删除/生成性质。

因此不论 full q 还是 proper q，**|B₀|≤q₀−2**。此步没有要求 J₀ 的各二进制 residue 在 B 外互异，亦没有错误假设 q=q₀ 时 F∪C₀ proper flat。

## 5. q₀=2 整族排除（新稿 §3）

若 q>2，§4.1 直接证明 F∪C₀ 是 δ2 的真实 nonspanning flat。p 换给 J 后，至少一名 active j same type，forced 2j∈H+<C_S>，因此 j 的 rational class 在 U，从而 j∈D 的该 flat，违背 j∉F∪C₀。等价 |B₀|=0 与每点至少一 partner 相矛盾。这个论证对于 K₀ 任意多旧 free cols 都有效；它们在 forced localization 的 closed C variation 中被严格消去，不能偷偷拿其系数支撑隐藏 partner。

若 q=2，使用 full-rank 第二分支，两个 J₀ residues 都 outside B ⇒ B₀=∅，同样矛盾。旧 q2 theorem 的 direct Kβ singleton type 证明可作独立 sanity，但新推断已经覆盖。此处正是相较旧论文的实际增强，先前“whole q=2”并未涵盖 q₀=2 with free quotient coloops。最终矛盾是 relative support rank2 不可存在于 minimum non-W residual；不能断言此结构一定 P，因为可能通过 Δ≠0 才离开 W failure，当然 ordinary6 随 W 成立。

## 6. Universal exchange lemma 及同时 actual half-root extension（新稿 §4）

设 universal j∈B₀，∀p∈C₀ eligible，L=C₀∪{j}。对任意遗漏 L 中一人：
- 若遗漏 j，当然原 S₀=C₀∪K₀，J₀。
- 若遗漏 p，S₀'=(S₀\{p})∪{j}，c_{p,j}=1 使新 S₀' 真 β-independent，是 B 内普通线性基交换。删 p 仍 full rational span q；插 j∈U，故 ρ(S₀')=q。J₀'=(J₀\{j})∪{p} 的 ordinary rational basis exchange 条件 λ_j(p)≠0 已有。C'=(C₀\{p})∪{j} 仍 span U，因为 C₀\{p} 本已 span U；K₀ old free directions 模 U 仍独立，故真 projected relation rank4 全位于 C'。

若 C' 中新增 k≥1 相对 rational coloops，真 support 缩去这些方向，rank 从 q₀ 变 q₀−k，关系秩4不变。这从 actual rational direct sum 即得，不需要新 S' 的 α full rank。若低 rank 已对任意这种 partition 排除，则 C' 真 support 等于整个候选 C'。因此后面使用 sparse-paving 约束的前提在 induction 中满足；不是把“support candidate”未经证实视为无 coloop。

现取任意 genuine ψ extending ψ_H，**不**要求首先使 S₀ central。令 X(ψ)=#{d∈L:ψ(2d)∈(1/3,2/3)}。假如 X≤1，遗漏那一坏 double（若无则任选），其余 C' 有 ψ(2d)∈2C=T\(1/3,2/3) 的 CLOSED 弧。对每 d∈C' 有一个或两个 preimage 的中央 half-root，所需相对于 ψ(d) 的改变为 0 或 1/2。目标位 bits 在 C' 的真 β-independent vectors 上任意指定，必由某 linear functional γ:V→F₂ 实现（扩展一组 basis）。于是 ψ'=ψ+γ/2 是 actual character 保持 H，**同时**使所有 C' central，且 doubles 不变。这里没有用独立随机 phase 的伪模型；只需要各 double 已是 actual ψ 的值以及 binary residue 的独立性。若 ψ(2d) 正在1/3或2/3端点仍可 central half-root，闭端点是此步有效的一部分。

ψ' 先限制到真实 H+<C'>_Z。由于 C' span U 且 K₀ coordinates rational independent mod U，真实 group H+<C'>+∑ Zk 是直和，故可重设 K₀ 任意 central phases 并由 T divisibility 再延展到全 G。此动作可能改变旧 ψ' 在 J₀' 的值，允许，因为 J₀' rational independent mod H：真实 bad directions 子集的 bit1 可自由赋，并与固定 core bad subgroup actual direct sum，故 entire D P。完全不要求 K₀ 原有 doubles 都 good，不要求 γ 最初杀 K₀、不要求 β(j) 在 K₀ coordinates zero。此解释也是应对任意多 free cols 的关键。

若 X=0 任选遗漏一人，若 X=1 必遗漏 bad double。所有单遗漏都 admissible 已证，所以该选择无额外 feasibility gap。这个 lemma 本身甚至可作为 independent P sufficient test（在 fixed P core、actual exchange conditions 下），但 universal partner 必要性是早前从 **non-W** 引出的。

## 7. 真实 Haar fiber 的三阶矩 lemma（新稿 §5）

### 7.1 真实 characters、torsion 及联合 uniformity

固定 ψ_H，T divisible ⇒ 至少一个 actual full extension ψ*. 全部这样的 ψ=ψ*+η∘π，η∈Hom(Q,T)。Q finitely generated，Hom(Q,T) compact abelian（即 torus × finite group），用**整个** compact group Haar（含 finite torsion components），再平移。这样绝非在 arbitrary continuous real-coordinate embedding 中假设所有 marked phases 独立。

若 d1,…,dk rationally independent in Q⊗Q，2d_i+H 在 Q 中生成实际自由 rank k subgroup（任何整数 relation 投影 rational 只能零）。T divisible ⇒ 其任意 character 扩至 Q。因此 joint eval map Hom(Q,T)→T^k onto compact group homomorphism，Haar pushforward=Haar；加 fixed ψ* doubles 平移仍联合 uniform。每 nonloop E I_d=1/3；每 rationally independent pair joint=1/9；每 rationally independent triple joint=1/27。Q 有 torsion 不影响这些自由子群的 extendability。这里无关于高阶 joint independence 的断言。

### 7.2 特殊 dependent triple 的条件根数严格核查

三 marked rational classes rank2，每对独立，且可定向使同一 rational functional λ 每个 oriented class=1。三方向的唯一 rational relation line primitive integer row a=(a1,a2,a3)，所有 ai≠0（否则二者依赖），apply λ 得 Σ ai=0。三个 nonzero 整数若绝对值全 1，和是 odd，不能零；故有某 |ai|≥2。方向定向只让 d→−d、ψ(2d)→−ψ(2d)，open central arc (1/3,2/3) 在 T 中 negation invariant，所有 bad-double indicators 不变。因此 orientation 不改变任何 moment。后面 λ_j(p)=±1 的 sign normalization 完全合法，甚至不必修改原 actual marked generators，只为 triple rational relation 证明。

取 doubled classes e_i=2d_i+H（可能其原不同有限 torsion 部分被 2 乘后杀掉）。在 Q 的**实际**关系 lattice R={a:Σ ai e_i=0} rank1。其 generator = m₀ times primitive rational row（m₀ positive integer，因 rational nullspace 是一维且所有真正 relation 是整系数，clearing torsion order 可得非零行）。即使某些 Q torsion 因 doubling 消失，仍只能使该实际 multiplier 变 1 或其他整数，不可能令 chosen coefficient 的绝对值低于其 rational primitive 值。选择上述 |ai|≥2 的 index 为 omitted third coordinate。令 m 为 actual generator 此 coordinate 的绝对值，m≥2。恰好 mZ 是实际 relation lattice 的 omitted coordinate image；因为 other pair 自由，e3 mod <e1,e2> 的 exact cyclic order 就是 m。不是泛称 denominator 或偷取 saturation 后变成 order1。

给定 actual pair phase values x1,x2 (including affine ψ* offsets)，所有 allowed third values 满足真实 m-fold relation
m x3= c + n1 x1 + n2 x2 mod1
（符号按 generator 定向；c 为固定 H 相位），正好 m equally spaced roots。理由：pair character 在真 subgroup <e1,e2> 无约束；该 subgroup 扩加 e3 是 exact cyclic extension order m，所以这 m 种 choice 全部实际 subgroup characters；T divisible 延至 Q，并含原 ψ* 平移。亦可只用 group map：pair eval kernel 上 e3 eval image 正是全部 mth roots；其 Haar uniform，条件 Haar 在任一 pair eval fiber 为 kernel Haar 平移，第三根因此 equiprobable。虽然条件概率可形式化为 a.e. regular conditional distribution，根的实际可用集合对任一 pair value 都有效。无须 Q torsionfree。

m 等间距 circle points，open arc 长1/3 含至多 ceil(m/3) 个点（m/3 整数时开端点确保最多 m/3 而非 +1）。详细：k points 若在长 1/3 open arc，其 within-lift first-last 间距 ≥(k−1)/m 且 <1/3，故 k< m/3+1，等价 k≤ceil(m/3)。ceil(m/3)≤m/2 对所有 m≥2：m=2,3 直接（1≤1 或1.5），m≥4 由 ceil(m/3)≤(m+2)/3≤m/2。故任意给定 pair 之第三 bad 概率≤1/2；pair independent uniform 即 both-bad 概率1/9。三元 all-bad 概率≤1/18。这个 bound 对所有 possible actual offsets、primitive row index 和 m 统一成立，不需要真实 geometry 再提供额外不相关独立性。

### 7.3 八变量 exact moment arithmetic

写 I_i∈{0,1},X=Σ I_i。8 个标记每 pair independent，三元 B count 实际 d_dep≤d。三元总 C(8,3)=56。于是
E X=8/3；
E X(X−1)=2·C(8,2)/9=56/9；
E X(X−1)(X−2)≤6[(56−d_dep)/27+d_dep/18]
=112/9+d_dep/9≤(112+d)/9。
因第三阶上界随 d_dep 正增，用 d 上界合法。E X²=56/9+8/3=80/9；
E X³=E falling3+3 E falling2+E X≤(112+d+3·56+24)/9=(304+d)/9。
f(x)=(x−2)(x−5)(x−6)=x³−13x²+52x−60。
在整数 x=2,5,6 时为0；x=3,4 正；整数 x≥7 正；没有整数 x∈(5,6)。所以若 X≥2 a.s.，E f≥0（多项式对非整数的某些负区间无关，X 是标记计数）。代入：
E f≤[304+d−13·80+52·24−60·9]/9
=(d−28)/9。
d≤9 ⇒ ≤−19/9，严格负。故 P(X≤1)>0。即使 X=8 等极端，f 非负，不妨碍估计。无需数值 sampling；无 finiteness bound on q 或 H。

### 7.4 九变量 exact moment arithmetic

9 标记每组三个 rationally independent（所以 pairs 与 singles 皆独立）：
E X=9/3=3； E falling2=9·8/9=8； E falling3=9·8·7/27=56/3；
E X²=8+3=11； E X³=56/3+3·8+3=137/3。
E f=137/3−13·11+52·3−60=137/3−143+156−60=−4/3。
同样严格存在正测度 X≤1。此版本不要求 height-one functional；every-triple independence 即足。两个 moment proof 中闭端点 good/open bad 是实际中央 half-root 的正确定义，且 arc endpoints 本身在每个 uniform nonloop marginal 确实零 Haar，不过新证明并不靠忽略端点来选最终 ψ。

## 8. q₀=3 的完整、unbounded relative free cols 闭合（新稿 §6）

由 §4.1 two size bounds 得 |B₀|≤1，无论 q=3 或 >3。而每 p 至少一 eligible，所以恰一 j∈B₀，且对每 p universal；并由唯一 balancing term 得 λ_j(p)∈{−1,1}。此处若只是“某 j 在 U”远不够 height-one，等号来自真整数 signed term cancellation，已经独立核对。

L=C₀∪{j} 有 3+4+1=8 distinct indexed directions（j∈J₀，C₀⊂S₀，互不重叠）。每删一个给 genuine candidate C' 的 rank4 reserve，保同 U 和 K₀。假若出现 new coloop，support rank≤2，旧 q₀=1 及新 q₀=2 都已彻底排除，且那些原命题对任意合法 exchanged reserve 成立（见 §2.1）；support rank 不可能0，因为所有 outside nonloops 和 rank4 true relations。于是全部七元候选都是真 support rank3、稀疏铺垫约束适用。由每个 ≤2 directions independent、每 proper flat≤3：
- L 中任意 pair 都可包含在某七元候选，故 independent。
- L 中任意四方向 rank2 若存在，包含它们的七元候选会有 rank2 proper flat 含至少四个，矛盾。因 pairs independent，不可能 rank1。
- 两个 distinct dependent triples 不能共 pair，否则共有 pair independent，其 span rank2 含四 distinct directions，刚排除。因此每一 dependent triple 消耗三个不同 unordered pairs，不同 triples 不重用这些 pairs。8 标记共有28 pairs，所以 d_dep≤floor(28/3)=9。这个 upper bound 不要求所有此九组三元组可实际同时实现，calculation conservative 且足够。

将每个 p 任选 orientation sign 使 λ_j(p)=1；j 在自己的 original J₀ rational basis coordinate λ_j(j)=1，所有八个 oriented classes 同一 rational affine height-one slice。该取向不改 doubles' bad indicator；每 dependent triple 满足 §7.2 前提（rank2,every pair independent,height functional）。所有其余 triple rationally independent。故 §7.3 theorem 适用，于真实 Haar fiber 得某 phase X≤1。这些相位一般并不同时让原 S₀ central；下一步正是 §6 所证交换选要 omitted 方向并实际 binary half-roots，将全 exchanged reserve central。K₀ 真 free quotient coloops 后赋中央。剩 J'_0 quotient independent，与 original fixed independent-bad core parity 组合给 P，故违背 non-W。

所以 q₀=3（任意 q≥3，包括 unbounded free count）已闭合。结合 rank≤2 闭合及前置 rank≥5，所有选出的 even rank4 reserve 在该 residual 至少且恰有 q₀=4。特别全 outside q≤3 不可能。注意不能结论“任何 physical 3D quotient 或相对 rank3 arbitrary-even matrices 都全覆盖”：这里 q₀=3 是整个密度4、实际 index1、最大缺陷 δ0、存在固定 core 等具体前提；相位 construction 利用 alternative exchanges + binary winding failure，而不是 rank4 coefficient body 任意目标覆盖。

## 9. Rank 4 universal partner 排除与精确两伙伴 residual（新稿 §7）

现在 q₀=4，L=C₀∪{j} 有 4+4+1=9。假设**任意一** universal eligible j 存在；并非要 B₀ sole。每个八方向候选 C' 仍实际 rank-four reserve candidate，旧 K₀ 保留。若 candidate 有 new coloop，真 support q₀'<4，已被 §§5,8 和旧 q₀=1 排除。故每个八方向 candidate 是真实 rank4 support，前置 sparse-paving 给所有 ≤3 indexed directions independent。L 中任任 triple 均包含在某个八候选 ⇒ 每 triple independent。此处无需 |λ_j(p)|=1，universal eligibility 的 λ_j(p)≠0 即可。也不需假定其他 partner 的 β coordinates 如何。

§7.4 九变量矩给 actual ψ with X≤1，§6 actual simultaneous half-roots/free cols + new basis gluing 得 P。故无任何 universal eligible partner。由 §4.1 |B₀|≤q₀−2=2。所有 p 有至少一 eligible ⇒ B₀ 非空，若 |B₀|=1 唯一候选必 universal，矛盾。故 **|B₀|=2**。每一 j_k 都不 universal，否则已排除。由于每 p 至少一 eligible：
- 存在 p1，j2 not eligible，则 j1 only eligible；
- 存在 p2，j1 not eligible，则 j2 only eligible。
p1,p2 当然 distinct。于双方单独 eligible 点，真 |λ_jk(p)|=1；于可能的双 eligible 点，真 signed balance ±λ1±λ2=±1。不能从中推出一定存在双 eligible 点、某个 universal partner 或任意两方向 simultaneous exchange。尤其 binary & rational matroid basis exchange 不蕴含两个 simultaneous replacements 均可行。作者 §7 如实停止在这个有限 *pattern* 中，old F 和若干 old free K₀ rank/size 可任意大。

核对 broader remaining low-width claim：rank4 祖先完全排除宽 ≥6；w=4 four zeros/four1 与 w=5 four zeros patterns 1112 等已由 zero-block+equal pair 成功；q₀=4 only uncovered width5 three zeros/five1 且无 duplicate horizontal-coordinate pair 的精确子类（目标 vertical arc |r|≤1/3 已在旧 §6.1 覆盖）。新稿称“previously reviewed low-width sparse paving (in particular the sole hard width5 ... shape without duplicate horizontal coordinates)”是正确必要条件，无新 width proof。其与 two partners 条件是同一 failure 下的 conjunction，并未声称任一个必可实际 unit geometry 实现。

## 10. 主动反例检查与稿件建议

尝试破坏每个关键步而无实际反例：

A. q>q₀ 时允许很大的 K₀，是否可产生隐藏 p-type partner j 带非零 old free coordinate？不能：∀ extensions S central 的严格 double constraint 给真 2j∈H+<C_S>，中央闭弧 variation 使每 actual free coordinate 必零。残留 β(K₀) coordinate 仍可能非零，稿件没有作更强声明。q=q₀ 的 flat 论点不会误用，另有实际 index 支持。

B. 对 actual quotient torsion 选例如阶2/阶4 类，是否破坏 bad triple Haar？不会。给已知 pair actual phases，第三在 subgroup quotient 是 exact order m，root fiber 由其真实群 relation lattice 决定。Doubling 可能杀部分 torsion，却不降低 rational primitive row 的绝对 coefficient bound；若 m=2 则 arc 至多一个 half-root，prob≤1/2；m=3 至多一个 third-root。不能仅固定一 connected torus component 的 Haar，作者选整个 character fiber，故有限 torsion components 全计入。 
C. 若真 row a_p nonprimitive rational multiplier，p balancing equality |λ|=1 是否仍成立？成立，明确由 a_j=−a_pλ_j(p) 的真实整数 row projection 同一 scale 消掉；没有把 true generator primitive 假设偷用于 rational row。rank-one W repair 也使用 n a actual generator，n>0 可除 winding difference 的公共 factor。
D. 若 X≤1 后旧 free K₀ doubles 全坏，是否半根不可能一次满足全 reserve？作者不要求 binary flip 立即 centralize K₀：只满足 exchanged C' 的 β-independent bits；后凭真 rational independence mod H+U 自由再设 K₀，相位仍 actual。这也不破坏 core/H 或 C'，新 J' 独立即可重新 glue。因此“all bad doubles on L only”是充足的，不遗漏 K₀。
E. Exchanged support rank lower 时 sparse-paving property 是否 circular？不是：先闭合 q₀=2 不用 universal lemma；旧 q₀=1 闭合；随后 q₀=3 时仅依低 rank 1、2；最后 q₀=4 rank drop 用已完成 1、2、3。所有旧 theorem 对任一合法 reserve 适用，不只最初 generic selection。
F. Moment 多项式在实区间 (5,6) 为负是否反证选择错误？X 是 integer-valued，(5,6) 没有整数；f 在 X≥2 的整数上非负。该选择特别有效；无需声称 real-variable nonnegative。三元 counts 使用 distinct marked indices（不是把 ± 重复方向当不同 independent generators），真实 D 是 distinct unoriented directions，C₀ 和 J₀ disjoint。将 orientation 改号也不会 duplicate marks。
G. 如果相关 triple 的 primitive row 全为 ±1 可使 m=1、条件概率上界失效；但新稿在八变量 q₀=3 路线明确从 |λ_j(p)|=1 得共同 height1，orientation 后三 signed nonzero coefficients 的和必须零，三个 ±1 不可能，故正是排除此反例。九变量 q₀=4 根本没有 dependent triples。不能将 lemma 推用于任意三相关无 height constraint 的 menu；作者没有这样做。
H. 若 S 核心 bad subgroup 有 own winding, binary Δ change 不必 W；但作者明确固定 independently-bad ψ_H，projection isomorphism、唯一 actual rank1 bad-relator 的前提准确满足。没有对任意 P core 乱推广。
I. 若仅 minimum non-P，W修补 Δ≠0 不足以反证；所以 signed-sum premise S_v=0 无法在那里推。这是实质性 scope，不是文字风格。作者开头、§3、§8 均诚实保留 non-W，虽最终 universal case得到 P，也不能宣称同样排除 general non-P。
J. 若 actual index1 缺失，full q=q₀ 时可能仅一 outside-B generator 并保持 old rational rank。我们的 size bound 恰用 actual group pair (not rational) deletion；稿件注明 separate condition，不把旧 index2 ordinary 层解释成 ambient index1。因此不能删除这条 premise。

无须改 frozen author v1。可选的小文字增强（不改变数学）：
1. 定义 actual-index1 时明确“至少每 genuine rational noncoloop e 的 D 删除仍生成 G”（本题每 outside J₀ element 和任一 transferred p 都是 noncoloop，因另外一 partition part spans full quotient），以避免读者把整个 D 的 index1 与 reserve 本身 m=2 混淆。
2. §5 可加一行 open m-grid root count 证明 k−1<m/3，及注明 doubling 后 actual relation multiplier 相对于 rational primitive row 仍是正整数；已有文字正确，但这能更直观消除 endpoint 和 torsion疑虑。
3. §4 可显式强调交换后的 reserve 无须仍在 auxiliary generic λ independent，实际 β independence+full rational rank 已满足；旧 rank4 theorem 的条件正如此。
4. §8 可在“complete q₀=2,3”旁加“under fixed maximal mixed δ_F=0 and actual-index-one minimum non-W hypotheses”，虽然首尾已有完整限定，独立摘要避免传播时误读。
这些建议均为解释性，不是 PATCH 条件，不要求另跑实验。

## 11. 最终逐节 verdict

| 部分 | 结果 | 说明 |
|---|---|---|
| §1 actual strict cuts、F 非spanning、q≥2、parallel-four、合法 rank4 reserve | PASS | actual full deletion index1；weak-cut no-loop 单证；旧 sparse-paving 范围吻合 |
| §2 fixed independent-bad core、转移、signed sums、actual forced-double、partner bounds | PASS | rank-one actual generator；V' dim2；真正 H_S subgroup；q>q₀ 与 q=q₀ 分开 |
| §3 完整 q₀=2（任意 free cols） | PASS | true nonspanning flat 或 actual binary hyperplane，两支 B₀ empty |
| §4 universal exchanges+half-roots | PASS | 两 matroid 实际交换，column/quotient 各自由度明确，所有 C' bits 可同赋，free K₀ 后设 |
| §5 Haar、dependent triple 根数、8/9 exact moments | PASS | 包含 torsion，真实 conditional root fiber；open/closed endpoints；整数 polynomial 严格负期望 |
| §6 q₀=3 arbitrary q closure | PASS | unique partner λ=±1；交换无新coloops；d≤9；Ef≤−19/9；actual P |
| §7 q₀=4 universal closure / exact two-partner residual | PASS | 9 variables triple independence；Ef=−4/3；至少两位 B₀、两 exclusive cases |
| §8 范围 | PASS | 非 all δ4、非 P universal、非 arbitrary-target rank4 coverage、非平面完整问题 |

审稿结论：**可以将本新作者稿进入独立第二审。** 本人没有对 exact remaining 两伙伴模式完成证明；更高 l≥5、δ_F<0、fullspan index1 分支原样保留。国际已知 Hadwiger–Nelson 5≤χ≤7/当前未知的 plane universal question 不由这些结构性足够条件解决。这里没有证明所有 finite unit-distance witness 满足 δ4 residual 的先决条件，也无 “方向数/秩 从现在提大就会证明” 的错误推论。

报告完成。未发外网，未改前置原稿。
