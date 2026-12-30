# Cold2 独立复核：真实 source ribbon 无宏观绕行、完整 gap 的 bit 跃迁及成对 selected-star chamber flux

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

**结论 PASS（A/B/C/C1/D/D1/D2 的实质数学成立）**。两条文字精化建议在下文：A 的 gap 参数范围可直接由同一真实 extra parent 两端的弱距离符号推出；D2 最后关于包含整个 ribbon 的结论必须明确是**同一固定 inclusion-minimum EB**（不能从一个非极小 EB 的 β/星分量切换到另一极小 EB 的 ribbon）。另建议明确 B 末尾 VB 的 parent/branch 域实际限制，以及 D 的全部拆分均选 support-preserving（不是旧稿已做的任意辅助 cycle Dirac toggle）。这些是已给前提下可接受的 scope 澄清，未发现需改变主定理的数学缺口。

审查对象：`source-ribbon-no-macro-winding-and-paired-star-chamber-flux.md`，31,929 B、107 行。独立审查，只读冻结作者稿及下列原始数学依赖：common-terminal full reciprocal shadow/synchronized upper mixed endpoints；old-shadow chamber transfer bits/forced source gap double relay；nonzero source bit compact true ribbons/two gate carriers；same-raw selected-star macroscopic recurrence/shadow disk barriers；realize minimal separator/full charge coverage/regular cutpoint 中的 SF_K。未读本稿其他审核/回复。原生 Dot，未启动 Work/Codex、未外部操作。逐一重推如下。

## 1. 固定原始几何、真实支撑及 charge 接口

保留同一实际原始 (U_r=\operatorname{int}H_r)、(H_r=\overline{U_r})、实际有限闭覆盖、同色 (U_r) 至 (H_r) 单位距离禁配与实际连通弱距离符号，真实 K、A、S_r、Λ_e 及同一 D、raw rim、EB。实际 (Λ_{ij}\subseteq S_i\cap S_j\subseteq H_i\cap H_j)。SF_K 的适用精确是任意紧连通 (T\subset S_i) 的每个**有界补域**不交原真实 K；不是用更大的 (H_i) 的任意区域作合法 separator 填充。新稿 B 中真正使用的是每个 gap 的两个 mixed relay 的并属于同一 extra 的 S_i，恰好满足前提。

记 q=0、κ=π/3、x_σ=e^{iσ}，严格旧 source I=(α,β) 宽 <κ/2，旧 T=x([L,R]) 满足 β<L≤α+κ、β+κ≤R≤α+2κ；因此对任何严格 σ∈I，t=σ+κ 真在 (L,R)。源弧内 c,d 原闭支撑与实际 ab 边在空间开图中缺失、HK cover；E={σ:y_σ∈H_h∩H_k} 相对闭 nowhere dense，补区间各独一 extra i（不可误认为源自身是纯 U_i）。依旧 shadow 原证明，W(σ,t) 全在实际 open HK-only 区：旧 a,b,c,d 的闭支撑都不存在；E 上整 t 弧实际 H_h,H_k 双占，gap i 上 W 唯一实际 U_j (j 为另一 extra)。取真实 w_σ=W(σ,σ+κ)=√3 x_{σ+κ/2}。

独立验证最关键圆壁事实。θ∈E，w_θ 在实际 H_h∩H_k；若 z 在 D 内且有任一 extra 支撑、|z−w_θ|=1，则连通真实双 extra 弧 t↦y_θ+x_t 在 t0=θ+κ 左右可取严格参数。距 z 的平方导数若不零则同色连通弧出现严格单位距离 straddle，非法；故 (z−w_θ)·Jx_{θ+κ}=0，即 z−w_θ=±x_{θ+κ}。所得两实际候选 y_θ 与 y_θ+2x_{θ+κ}，后者模长√7>2，由 q∈intD 有 D⊂B(q,2) 排除。y_θ 的确在 E 与 intD，故圆壁 extra support 恰 singleton y_θ。对固定额外颜色 i，真实连通 H_i 子集对真实 w_θ∈H_i 不能跨两个严格侧；每个 extra edge / extra cycle occurrence comp 整体在某一闭侧。注意：点 y_θ 是唯一空间圆壁点，不意味着其 extra comp 是 singleton，只有 retained singleton source 才能断言后者。

已审前置 gap/紧 ribbon 严格接口：给定同一固定 inclusion-minimum EB、近 θ0 的局部 bit=1，E_J=E∩J, J=[u,v]⊂I，两端 E，足够小使每个 complete g=(s,t)∈J\E_J 的双 mixed relay 成立，同时全 E_J 真实 active 且含交替 a-h-b-k-a 的物理 transport。真 relay F_{a,g},F_{b,g} 分别是实际 K_{ai},K_{bi} 的 full comp，均属于同一个整个原 H_i parent F_g，后者含整 closed source arc x([s,t])，与全严格 E 交恰两端。前置 scale 由三不共线真实 t shadow 中心逐差给出 diam F_g≤2 C_T(t−s)，不是只投影尺度。前置 gap ordering 对所有 distinct g 的全真实 F_g：若不相邻，完全不交；若共端点且相邻，仅交于真实共端点且颜色不同。紧 R_a,R_b 由真 F 与 x(E_J) 组成，对于异 gap 序列用 scale 缩小保证极限实际在 E_J；映射 E_J 到真实 compact component quotient、对每个 gap 常值延拓进 J 可证明两 R 真紧连通。每条 R_i 已是其本星真实混边 N union 的子集（不需要把任意两 comp 强行等同）。

旧侧拆分、bit 接口：每个额外标签 C 的 μ_C 是实际 X_C=Comp(A_C) 上的 F₂ clopen charge，边 ν_e 类似；实际 incidence p。真实闭侧像用**全几何侧里的点**投影到相应 comp quotient，不是把各投影像交集认成真实交侧。同色弱 straddle 与上述圆壁结论给额外边/标签两侧像重叠最多是含 y_θ 的一个真实 comp 顶点，可能为单侧延伸的非单点 comp。保留每个 tag 原总 μ_C，有限闭覆盖 support-preserving 分解；extra ν 按实际严格 rim 物理点分侧（无圆壁上的 extra rim）；clopen EB 使 extra 残量两侧在该 comp 顶点同一个 ε_e，没真边则零。旧真实 label/raw rim 局部化使 Σ_{e∋h}ε_e=Σ_{e∋k}ε_e=0：旧 extra tag 在固定标签度 2，真实 raw rim 进入/离开 h/k 各侧子弧因交圆壁处无 extra label 而偶数。故 a,b 度相等且不随拆分变，记 b_tr(θ)。对任一 a、b，求 side residual 总加即
[
b_{tr}(\theta)=\sum_{C\text{ extra}}d_a^{extra}(C)\mu_C^-(X_C^-)
 +\sum_{e\text{ extra},,e\ni a}\nu_e^-(Y_e^-).
]
旧辅助 Dirac exchange 可改 ε 的 cycle chain 而不改原 μ；新稿 C,D 所需则**总可重选原 support 上的拆分**，因为 bit 跟拆分无关。b_tr=1 源实际 Act（含非 retained 的一般 E）；局部常值及 minimum 下的真双 gap relay 是前置严格结论，不得把这些直接用于别的原始 EB。

## 2. A：真实闭 chamber 上 λ 的存在、唯一连续及两 R 的实际 cutpoints

独立计算 `f_z(t)=|z−w_t|²−1`。z=0 则恒 2>0。若 z=r e^{iφ}, r>0，
[
 f_z(t)=r^2+2-2\sqrt3 r\cos(\phi-t-\kappa/2).
]
t 只在 I，宽 <π/6。方程 cos(φ−t−κ/2)= 常数在该区间 ≤2 根；若两异根则常数必在 (−1,1)，二根均导数不零而严格改变符号。若端点 f_z(u)<0<f_z(v)，由 IVT 至少一根，若有二根则两次换号与异端点符号矛盾，故恰一且之前严格负、之后严格正。可能的切根 cos=±1 单独只能切不换号，亦不满足严格两端异号。所以在**全部物理** C_J^o=D∩{f_z(u)<0<f_z(v)} 唯一真实 λ(z)∈(u,v)，不要求 z 有任何支撑或在某条曲线上。根由连续函数在紧参数 J 上的唯一性给连续性：任一 z_n→z 取根子列极限，连续代入得必等 λ(z)，全序列收敛。

对严格闭 C_J=D∩{f_z(u)≤0≤f_z(v)} 的实际 extra support 才作闭壁延拓。圆壁 lemma 知等号点只能各是 y_u/y_v。直接对 y_θ 有 f_{y_θ}(t)=3−2√3 cos(θ−t−κ/2)，在 I 内唯一根 t=θ（另一根 t=θ−κ 差 κ 不在 I）。对 t<θ 且在 I 距 <κ/2 时严格负，对 t>θ 严格正。特别 y_u 在 v 严格外，y_v 在 u 严格内；两者不能是双-wall 交点。于是闭中间 chamber 上的每一个真实 extra-support 点恰一 λ（闭端根可取 u/v），同紧性论证给相对连续。对 θ∈E_J，λ^{-1}(θ) 在这个**整** extra-support 闭子集恰 y_θ：必要由唯一圆壁 extra 点，充分由上述 y_θ 的正确两端符号。这不论 θ 是否 retained。若 λ(z)=σ 严格落于真 gap g of I_i，真实 w_σ∈U_j、距 z=1，由 U_j 至 H_j 单位禁配排除 z∈H_j；所以此纤维上的 extra 必仅 i，允许其他旧色。

核对 R⊂C_J 的气隙，且给更短直接证明：对任一真 gap g=(s,t)⊂J，取其中点 m=(s+t)/2。x_m 属真 whole F_g，且 f_{x_m}(s)<0<f_{x_m}(t)。w_s,w_t 属 H_i，故整个 F_g（非只 relay）满足 f_z(s)≤0≤f_z(t)。又 u≤s<m<t≤v，对 u/v 有同样严格 anchor 两符号与同色弱 straddle，所以 entire F_g∩D ⊂ C_J。这个证明即使 g=(u,v) 整一区间且两端非 retained 也成立，无需借其他 gap。x(E_J) 自身符号正确。因此两 R 都在 C_J，λ 有定义。更进一步 F_g 内实际 extra z 的闭中间 s,t 两符号若严格，则在 [s,t] 存根；若等号，只能 y_s 或 y_t。J 上已证唯一根，故 λ(F_{a,g}),λ(F_{b,g})⊂[s,t]。真 connectedness + 两实际端点提供包含反向，遂恰 [s,t]。这也独立证实作者的“跨出 g 则到另一 E 点或邻接异色 gap”论证：前置严格 gap ordering 已够，直接弱符号法甚至不必区分 adjacent gap 恰共一端的走向。无假设所有 E 点均 singleton 原 parent。

J 上每点 θ∈E_J 有真实 singleton fiber y_θ，每个 gap 的闭 interval 由每条真实 relay 覆盖，故 λ(R_a)=λ(R_b)=λ(R)=J，其中 R=R_a∪R_b 真紧连通（共享 x(E_J)）。若 θ∈E_J∩(u,v)，则删 y_θ 后，以 λ<θ, λ>θ 分成两个非空、相互分离的相对开集，恰覆盖余集。成立于 R_a、R_b、R 三者；不是说两余集各自 connected 或 arc。A 完全通过。

## 3. B：任意有界补域都局限一个真正完整 gap，且仍受 SF_K，不能宏观围 K

1. C_J 为 D∩闭 u-disk∩闭 v-disk 外侧。C_J 的补是 D 外、闭 u-disk 外、开 v-disk 的并。前两个均开连通无界且在远方交，第三因两单位圆心 w_u≠w_v 而含严格在 u-disk 外的点（沿 w_u→w_v 方向稍近单位半径），故整个补开连通无界。R⊂C_J，所有 C_J 外点都在 plane\R 的唯一无界补域。
2. 任意 θ∈E_J，实际 S(w_θ,1)∩R={y_θ}（不是只 λ 圈参数相交，而是前置真实全部 extra barrier）；该圆去 y_θ 是连通开放弧。w_θ 与 p 不同（|w_θ|=√3、|p|<1）；同半径不同心圆必有点严格在 D 外。y_θ∈intD 故该点非 y_θ。整去点圆在 R 的开补域内并真连至 D 外，无需任何 R 上的路径。因此 S(w_θ,1) 的任何非 y_θ 点都属于 R 的无界补域。所有 bounded H 均不交这些圆，含 u,v 端圆。∂D 也不可能含 H 点，因紧 R⊂D，任一 ∂D\R 点的开补域邻域接到 D 外；按作者足够小的 J，规模控制或双壁紧性给 R 紧在 intD，本结论更直接。
3. 令 H 是 plane\R 的任意 bounded connected component（非空开集）。上面证明 H⊂C_J^o，λ 是**所有物理点**连续函数，不需要 H 自身任何 extra 支撑。λ(H) 连通且不含 E_J：否则某 x∈H 实际在 S(w_θ,1)，与第2点冲突。故整个 λ(H) 落在 J 内一个真实 complete g=(s,t)⊂J\E_J。根唯一且严格异端点符号，所以 f_x(s)<0<f_x(t) 对全 x∈H；H⊂严格 gap cell C_g^o。由 A 的各 relay λ range 和 E singleton fibers，R∩C_g^o = (F_{a,g}∪F_{b,g})∩C_g^o。有右到左因为是真子集；有左到右因为 strict C_g^o 点在 C_J 上的 λ 必处于 g，通过根唯一性排除任何别的 gap 或 E 点。没有用有限 gap 数、没有按无穷排列逐一拼假路径。
4. U_g=F_{a,g}∪F_{b,g}，两者真实紧连通且共两个实际端点，因此 U_g 紧连通，且两个真实边共享的额外标签 i 使 U_g⊂S_i。U_g⊂R 但绝不可把整个 R⊂S_i 当作前提。若 x∈H 在 plane\U_g 的无界补域，在这个开连通域可取有限真实路径至 C_g 之外足够远。取其从 x∈C_g^o 起第一次离开严格 gap cell 的时刻。边界首次出口在至少一个严格壁的等号、或 ∂D；不是出到无限参数。路径避 U_g，故不可能出口 y_s/y_t（两者都在 U_g）。其余实际出口点若在两圆上，由第2点已在 R 无界补域，若在 ∂D 且与 R 不交也同理。后一处不交 R 的理由可用 R⊂intD 的足够小 J；即使不需缩小，首次出口 ∂D 若在 R，要进一步检查是否位于 R 的对应 gap 部分或壁。实际上当两符号严格时该点依然在相对 D 的 C_g^o，作者定义 C_g^o=D∩严格两符号，R∩该胞=U_g∩该胞，因此避 U_g 也避 R；若某壁等号已由第2点处理。故无 rim 边界漏项。此前的真实路径只在 strict gap cell 中，避 U_g 即避 R；于是 x 经实际开补域路径到 R 的无界补域，矛盾。这里路径是补域的路径；不假定 U_g 或 R 的局部路径连通，也不把 first exit 用于任意虚拟图。
5. 故任何 H 中的 x 不在 plane\U_g 的无界补域；H 连通且避 U_g，因而全 H 在 plane\U_g 的一个 bounded complementary component。依真实 SF_K(U_g⊂S_i)，该补域不交 K，H∩K=∅。即每个 K\R 的真实点在 R 无界补域。R 即使是 Cantor gap 的无限双 relay，也不能仅靠这种拼接新增围住别的真实 separator 点的 bounded hole。注意这不排除 U_g 的真实 bounded gap hole 本身；对 K 安全而已。
6. 简单闭曲线 L⊂R 的 λ-image 是闭 interval。若其非平凡范围的内部含某 E angle θ，则 λ^{-1}(θ)∩L 只有 y_θ；删这一点后的 Jordan 曲线仍连通，但 λ-smaller 与 larger 非空且分离，矛盾。故若范围非平凡，内部必在一个真实 gap，其端点闭合仍在这个 gap closure。若退化到 E fiber，只是点，无 Jordan 曲线。这里未把紧连通 R 等同 Jordan curve。

**关于绕行。** q,l 在原真实 K 上且不在小旧 source ribbon R（原稿明确局部 chart 避两个 hubs，旧 scale 可保证）；因此它们分别在 plane\R 的无界补域。任一所测真实点 x∈K\R 可沿该开补域取真实简单从 x 通向无穷的 ray，因 R 紧，可先取到远方、然后外部无界区域接到无穷；整 ray 避 R。取避该 ray 的包含 R 的开邻域，在其中每一闭曲线关于 x 的 winding=0（x 的 ray 将 x 连无穷且避曲线），故连续 real argument branch 可通过路径延拓得到。可逐 hub 单独选取，不需 q,l 共 ray。故任何**实际完整闭环/角度支撑全部在 R 内**的真实绕行必零。若把这一结论转入 VB，必须和原稿所说的一样，所有参与该真实 pairing 的 label-parent 支集/branch 检测区域都可置于上述同一 argument domain，并基于真正 charge clopen factor；那么共同 lift 令互相差的整数 winding 贡献消去。仅仅“某些边 support 在 R”或“选出的若干支集在 R”但还有其它父、边或围孔路径在外，并不能推出原始 EB/VB 绕行零。原文 §2 末与 §5 已显式限定，建议保持这样的精确句式，不能用本 B 反证全局 odd winding。B 通过。

## 4. C 及 C1：任意完整 gap 两端的 bit 差的实际外部标签/边见证

本节不需极小性，不需局部 bit=1，也不需 retained singleton 两端。量词适用于同一个原 EB 中任意完整 gap g=(u,v)⊂I，其两端在 E。真实四个闭 cell D∩两个各取≤/≥的交，再把各 cell 内实际 physical occurrence / edge sites 映射到 compact comp quotient。有限个 compact images 覆盖相应全 quotient；非 retained 情形图像重叠可以有延伸 comp，但绝不把一个 touching/crossing component 的所有点误当成位于所投影 cell。对每个 extra C，原 charge 在所支持的 compact 闭 image intersections 分解（LC 全函数空间嵌入有限 direct sum，线性延拓）。这给 side μ 的原总量仍保持、原支持不增，并各分项由其实际 cell 中有 site 的 comp 顶点索引。聚合两 cell 成任一端的 minus/plus，仍是合法单端 original split。额外 ν 用真实严格 rim：两端圆壁无额外 rim 点且每个单色实际 comp 不跨任何一壁的严格两侧，所以一个 live comp 的真实 rim 落于唯一 strict sign cell；这些 compact disjoint images 在 rim support 上相对 clopen，分解合法且聚合成两 cut 原 canonical rim split。无需“所有 touching comp 单点”的错误假设。

对两个端分别求前置 bit scalar (1.1)，固定 d_a^extra(C) 取两端的和，F₂ 同号/同 cell 的 shared selection 使两 minus 端都有的 inside-inside 项抵消、outside-outside 两次都无，剩下恰两 closed symmetric-difference cells 的 totals 之和。这里四-cell 拆分必须是一份共同拆分；各自独立拆分后直接认两组标签侧项相同不可靠，作者确实用了一份共同拆分。由于 bit 本征，选这份完全可行。

若 b_tr(u)≠b_tr(v)，则模2差为1。有限加和至少一个 cell-total 非零，且 d_a^{extra}=1 的某 C、或 e∋a 的某 extra ν 项非零。先对 C：该 cell-charge 非零 ⇒ 其紧 support 非空，取一个**实际 occurrence comp 顶点**在此 cell image 与原 supp μ_C（不是取不存在的 atom）。按 image 定义，存在该 comp 的 actual A_C 物理点 z 真的在整闭 cell；因 C 含 extra 标签，在实际圆壁若等号，必仅 y_u 或 y_v。两源端实际 c,d 缺、actual ab 缺，故任何真实 tag cycle 的边全是 extra（可能含 hk），在 a 若出现有两个 extra incidence，否则度0，都得 d_a^extra(C)=0。与选中系数1矛盾。因此所选 site 严格落于
[
 S_g=D\cap(\{f_z(u)<0<f_z(v)\}\cup\{f_z(v)<0<f_z(u)\}).
]
该实际 tag at z 包含 a，a 的两真实邻边恰一 extra 一 old-old（在 ab,ac,ad）。又对任意真 extra support z∈S_g，连续 f_z 在 u,v 之间必有实根 σ∈g，旧 shadow 真 w_σ∈U_j，单位禁配排除 z∈H_j，所以**只有 gap hue i** 可在 z 为 extra。故原 C 在此 actual occurrence 的 extra 标签 i 确实存在，且单一 extra；旧边实际存在而不只是 H_a∩H_b。也因为原整个实际源弧/开图缺 c,d,ab，这个见证不能只是两源端或其它旧源图站点。lower B 全角 σ_B 满足任一 θ∈I 的 θ<σ_B<θ+κ（β<M≤σ_B≤L≤α+κ），故 f_{x_{σ_B}}(u),f_{x_{σ_B}}(v) 均严格负，真 B 不在 S_g。

另种非零项是 extra ν_e，e∋a。由 canonical four strict rim grouping，对应真实 ν 的 support vertex 有该真 comp 的实际物理 rim 点 z 在 strict S_g（旧 E 圆壁不含额外 rim）；仍只有许可 extra i，故 e=ai。这里不会错误地取任意 rim-near edge，也不因一个实际 comp 多点而声称其原 μ 有单点 atom。完整对 b 重复同一 intrinsic degree 等式同样得 b-odd/rim。a、b 可共享同一真实点（例如一个 old-old edge 连 ab 的合适真实 tag），不强行 distinct pair。C 成立。

C1 有 n 个不同完整 gap，按 C 逐一选真实 a-side witness（有限选择足够）。固定任何物理 z，若在某 gap 的 strict S_g，f_z 在其开角区间有根。上面可直接从 cos 方程给整个 I ≤2 根；z=0 无根。不同 gap 真开区间两两不交，故一个物理点最多计入2次；至少 ceil(n/2) 不同的**物理点**，不一定不同 charge component/parent。对 b 同理，两个 lower bound 不相加。任意紧严格 I 子区间上的 E bits 局部常值 ⇒ 两不同 bit 子集若非空有正 angular separation；其中完整变 bit gap 长度至少该 separation，故只能有限个。如将 gap 改变序列取无限，不可能在 I 内部积聚（若一端越出所选紧段，足够大长度的间隙只能有限个）。变 bit 得外部活动的下界不证明“有无限变 bit gap”，也不保证见证成为可迭代新 hub/C4。若 S_g 无这种真活动或真实 live rim，bit 必相同，不要求 g 小；反向不必成立。C/C1 通过。

## 5. D：保留真实共同 ab boundary residue 的 paired component flux

固定同一真实 retained singleton θ∈E。y 两个原 H_h,H_k whole parents 单点，故额外边/occurrence comp 若在圆壁 y，物理 comp 真 singleton；这一点区分 C 的一般非retained。a-star E_a={ab,ah,ak}，b-star E_b={ab,bh,bk}。N_e=b_e^{-1}(P_e)，P_e=suppν_e∪⋃p_{C,e}(suppμ_C) 是实际 compact support 顶点集合，保留每个真正完整 K_e comp。N_i^* 的 actual connected-component quotient Z_i 紧零维；原星身份：
- 对任一 e∈E_i，N_e⊂N_i^*；其 connected fibers 完整包含在 N_i^* 的某真 comp。限制 b_e:N_e→P_e 是紧闭 quotient，故 N_e→Z_i 经唯一连续 f_{i,e} 因子。
- C 任一标签只要与 E_i 相交，Act_C=a_C^{-1}(suppμ_C) 的完整真实 occurrence comp 在每个相应 N_e 内；因真实 occurrence comp 连通，故连续 f_{i,C}:suppμ_C→Z_i。每一相应边的实际 p_{C,e} 都满足 f_{i,e}∘p_{C,e}=f_{i,C} 于原支持。即使不同 e 关联的实际 comp 不相同，也真共处同一个 N_i^* comp。无假想 incidence 图 path。
- ζ_B 映射的是 B 所在的真物理 P_i^B。B 是全真实 ab component 紧 intD；l compulsory isolated C4 真 Dirac1 使用 ab，故 B⊂N_ab、在两 stars 中均真正存在。原 B 紧、真 whole comp of K_ab，不能用仅 B 上某点的 a/b support 代替。

现在在固定 raw EB 上重新选择**一份共同且 support-preserving**全部 extra 标签 μ_C 的闭侧 decomposition（给旧 bit，未与新 tag 作异 EB 混用）。再对非extra、含 ab 的其余 C 做两个真实闭侧 cell image 的 support-preserving decomposition；这时 occurrence comp 可以真实跨圆壁，闭像重叠可能大，不需要单点分解定理。一般紧零维有限闭 cover 的 LC 线性延拓对这种相交仍成立。所有 side C charges 通过 actual incidence 映射到 e 的同侧闭像：该物理 occurrence comp 有该侧实际点，在对应真实边 comp 同一侧也是实代表；故 (p_{C,e}^\pm) 真实合法，包括 e=ab。选一份 ν_ab 的 support-preserving 双侧 split，任意选择均可，但必须**双方共用**，且不必是物理 rim 的唯一严格侧。对旧 extra ν 仍用 canonical strict rim split。提醒：旧 β 的原数可用任意辅助 Dirac exchange 证明 invariance，但新 §4 所取 decomposition 从原 supp μ 出发，不可直接把添加到原零 support 的 bookkeeping Dirac 用进 f_{i,C}。作者开头 support-preserving 已规定，建议明确“any [support-preserving] choice”足以。其他不触 selected stars 的 extra tags 可随同拆分保证旧 β 定义，即使在式 (4.1) 不出现。

在各 selected e actual side quotient 上设 (R_e^- =\sum_{C\ni e}(p_{C,e}^-)_*\mu_C^-+\nu_e^-)，plus 同。merge 回原 Y_e 之和为零 (ORIGINAL EB)。对于 extra e，已有真实 ε_e Dirac(y 的真 comp)，此段是 retained 所以 comp singleton；a,b 两 extra incidence ε 各和等于同一个 b_tr(θ)。任何可能无真实额外边时 ε=0，不能为缺边捏造 Dirac。

对 e=ab，严格另证真实共同闭侧像交
[
 W_{ab}=Y_{ab}^-\cap Y_{ab}^+=b_{ab}(K_{ab}\cap S(w,1)).
]
一真 connected comp 若有两个弱侧代表，有某代表等号即圆壁真点；否则二代表严格异号，在真实 connected compact comp 上连续距离像连通，必有真圆壁点。反之同一真实圆壁点同时是两个闭侧的代表。W_ab 是 compact image；这里允许真实 comp 跨越、仅相切或整个落壁。对于任一侧 relative clopen test U 避 W_ab，U 与另侧闭像及本侧其余紧集不交，在零维 Y_ab 可用一个 ambient clopen V 扩张 U 同时避另一侧。Original merge-zero 给 R_ab^±(U)=0，故 side residual supp⊂W_ab。其余 support-preserving 性亦给 supp⊂P_ab：每个 μ_C^± 的 ambient push original supp，incidence image⊂P_ab，ν_ab 同理。于是两 residual 作为真实 compact W_ab∩P_ab 上的 charge 存在，分别推入 Y_ab；任一 compact 相对 clopen test 可延拓至 ambient，merge-zero 使这两个 W-charges 相等（F₂ 中为同一）。记 ω_ab。无需点原子、无需可数可加、也未把 W_ab 中每个 touching comp 都叫活 residue；只有其真实 support 顶点具有 nonzero-in-neighborhood 性。ω_ab 位于 N_ab 所用 actual P_ab，故连续 f_{i,ab} 可推其 support charge。虽然写作 W_ab 上的 ω，push 只需在 suppω（或 W_ab∩P_ab）上。

给任意 clopen U⊂Z_i，分别将各 (R_e^-) 通过真实 f_{i,e} 测试（support-relative clopen 可延拓，独立于扩张）。对任一 incident C，边推输入上的 test 在其原支持相同，等于 f_{i,C}^{-1}(U)，且 side μ_C^- 已由原支持的闭侧相对 charge inclusion-push 给定，所以同一个 μ_C^- 总按 |C∩E_i| 次计入，双数消去，奇数留一。此处已含全部触 E_i 的 old-only 标签与 extra 标签；绝非只保留 extra tag 而漏 ab-related old tag。剩余真实 ν side 项同式。右边 ab 为双方严格同一 ω_ab 但各自不同真实 f；其余额外 Dirac 顶点若系数非零必真实是 y 单点 comp 属 P_e，因此 y∈N_i^*，所推均为同一个 ζ_i(y)。β=1 保证对 a,b 均有至少一个非零实际 extra ε，故两个 ζ_i(y) 都定义；β=0 时可全为零、无需定义 y 的星 membership，或两个非零实际 ε 都汇同像而相消。遂在每一 ambient clopen U 上严格得到
[
 \sum_{C:\,|C\cap E_i|\;odd}(f_{i,C})_*\mu_C^-+
 \sum_{e\in E_i}(f_{i,e})_*\nu_e^-=
 (f_{i,ab})_*\omega_{ab}+b_{tr}(\theta)\,\delta_{\zeta_i(y)}.
]
“odd”的意思始终标签 i 的两 incident edges 中恰一 selected、另一旧 c/d；所有真 comp 的闭侧代数拆分可 overlap，不构成独立新 raw 或截断域新 EB 解。原 Σ EB 仅有限次 clopen test，未对无限个组件求和。ω_ab **同一**之结论来自一份共同拆分，换另一份合法拆分 ω 的具体值可能改，但仍得到共同双方的等式、未称 ω 本征。D 通过。

## 6. D1：实际同一星分量达到 earlier y，或者真实 ab residue 吸收；D2 真 parent bridge

先核 l 真单点唯一 compulsory C4，contained in B。对任一 θ∈I，B 的实角均在 (θ,θ+κ)，故 B 严格在 w disk 内，l 特别如此。l actual tag 在原 μ 上的实际 Dirac1 来自前置同一 raw AP 及 isolated cycle site，不是从其它 solution 换过来的。其 occurrence comp 真 singleton 严格 inside，plus side image 不包含此 comp；原 isolated clopen1 总量全由 minus 保留。该 C4 在 a-star/b-star 计数均奇（分别 ab 选边 + ad/bc 不选边），其 f 到真实 P_i^B，因为实际 l∈B；故 (4.1) 左侧含真实 δ_{ζ_B}。

条件 (a) 的量词准确：在该星真 P_i^B 中无除 l 外的其它**原 support odd cycle occurrence comp**有真实物理点在闭 inside chamber，且无任何 selected live rim comp 与闭里面实相交。其物理 comp 可能在原图不只 inside、可能 rim 真实点只在外；条件须以真实 comp **接触**闭 inside 为准，而非“在里面找不到 rim point”。因为 μ_C^- 原 support-preserving，任何 active side comp 顶点属于 supp μ_C∩X_C^-，存在真实 closed D^- 物理 occurrence 点；若 f_{i,C} 像 ζ_B 则该 full physical comp 真包含在 P_i^B。由 (a) 不可能（除 l）。每个 side ν_e^- 同理：其 support 顶点在真实 Y_e^-，有闭里面的真物理 edge site，原 ν live comp 且在 P_i^B ⇒ (a) 排除。特别 ab 的 ν split 任意而非按物理 rim point strict side，不影响此 stronger condition。删除 l 的孤立 Dirac 后剩余 charge 支持 compact 且缺 l，所有这些 left support images 的有限并 compact 避 ζ_B。

条件 (b) 指该同一 true P_i^B 无真实 charge-carrying ab comp 触 S(w,1)。由 (\operatorname{supp}\omega_{ab}\subseteq W_{ab}\cap P_{ab})，若 ω 的任何支撑顶点在 f_{i,ab} 像 ζ_B，它就正是该真实星内有实际圆壁点的 full K_ab comp；与 (b) 冲突。因此 ω push 的支持也避 ζ_B。作者更弱充分条件“ω_ab support image 不含 ζ_B”确也足够；不需要证明 ω_ab=0 globally。

若 b_tr=0，或 b_tr=1 但 ζ_i(y)≠ζ_B，则可在实际紧零维 Z_i 选 clopen 包含 ζ_B 且避刚才有限 compact images 和（若存在）不同的 ζ_i(y)。测试 (4.1) 左1（只 l），右0，矛盾。因此 b_tr=1 且 ζ_i(y)=ζ_B，即真实 y 属原 P_i^B，非一个假的极限 source 或另一星 comp。这个 clopen 测试逻辑在 ζ_B 非 isolated 也成立，仅要求从有限紧集分离，不以任意单点做原 charge test。

反之若只 (a)，而 bit0 或 bit1但 y 不归该星，则在 ζ_B 邻域右边唯一可平衡左真 Dirac1 的竟是 common ω_ab push。形式上若其 support 不含 ζ_B，用上同一个分离反证；故 ζ_B 属 push support，而 push support ⊂ f(suppω)（连续映射下，clopen test 若其域避 support 原 charge 为0）。从而真存在一个在此 P_i^B 的 charge-carrying ab component 触真实圆壁，确实来自 ω support，而非 merely near circle。不可倒推出每个触圆壁者都必有 ω，也不可等同 strict crossing；若另有真实 P_i^B 严格出 shadow disk 且避 y，此时前置星 collar theorem 用真实 compact crossing component 证明真 K_ab strict crossing，原文明确是另一条件/论证。D1 完全通过。

若两 tracks 同一源 θ、同一 raw/EB 同时满足 (a),(b)，则 P_a^B、P_b^B 真分别含 y，且各真实 compact connected P_i^B⊂H_i，故 whole original H_i parent containing B 真含同一 earlier y（θ<M）。这恰是 reviewed common-return 的原条件 parent bridge；以 y 和 B 后段真父 anchor 对新的中间 σ 做严格单位远/近，旧 T 两侧真父排 c,d，得真实 HK-only W' shadow 延伸跨 M，取两个真 transverse directions 的开 HK midpoint moat 即原补强。没有声称 true ab 穿越 M、所有左侧 off-B activity 消失、另一 extra parent at M 不存在，保留 exact3/exact4 和其它旁路。

如果该 EB **本身就是** §1 同一 chosen inclusion-minimum，并在此实际 y 周围确能选择包含 θ 的合适 E 端点 J（具有前置局部 bit1 真双 gap relays），则 R_a,R_b 是该原 N_a^*,N_b^* 的真实 compact connected subsets，且分别与 P_i^B 共享 y；由 actual component maximality 整 R_i⊂P_i^B。无有限 graph path 假设。建议 D2 最后一句显式写出同一 minimum / same μ、ν、N，而不是“先在一般 EB 用 D1，再在不同同 raw minimum 找 ribbon”。(4.1) 与 two-track parent bridge 本身不需 minimum；换 solution 后 β、support、P_i^B 都不保证不变。原稿 §1 的 same fixed minimum ribbon 条件、§4 的 can use chosen minimum、末句 choose local ribbon from reviewed theorem 已足以作此合取读法，但更清晰是明确标示。D2 在此精确意义通过。

## 7. 结论与保留边界

- A：PASS。真实 strict chamber 全物理 angular root，closed extra-support wall 唯一 y、连续；每个 gap 的双真 comp angular image 恰 closed gap，E 真 cutpoint。可将上面直接由整个 F_g 的 f_z(s)≤0≤f_z(t) 证明加作短化，不需额外 hue adjacency case。
- B：PASS。整个无限双 ribbon 的任意有界补域由实际圆 cutter 与真实补域 first exit 局限一个 actual gap，U_g 的真 essential S_i 安全填充使其远离全部原 K。故 ribbon 本身不围外 K 点，完整 geometry confined R 的 winding=0；不能禁止从其它真实支撑/父经 gate 或 ab corridor 得到非零 winding。
- C/C1：PASS。不需局部 minimum，四闭实际 cell images 的共同 support split 证明 arbitrary 完整 gap 跃迁必须有真 single-extra hue 的 old-edge odd/rim 外部见证；每物理点至多两 gap root，ceil(n/2)，没有 countable charge sum 或 witness=hub 假设。
- D：PASS。实际共同 ab 界面 residue ω_ab 为真触/跨 wall 的原 charge support；闭 cover 支持限制、same charge 的两星 push 与奇 tag parity 精确。注意 arbitrary non-support-preserving cycle toggle 不可送入只在原 support 定义的 f；此处已选合法 support-preserving split。
- D1：PASS。no-inner-other-odd/rim 与 no-ab-wall residue 在指定原星的合取迫使同一星 true P_i^B 归源 y，且 bit1；仅 (a) 而 bit0/非归源要求 real ab common wall-supported comp；touch≠cross。
- D2：PASS，whole original parent bridge 独立成立；包含 whole ribbon 的末句限同一个 inclusion-minimum EB、同一 y、合适局部 J。不得把不同原 EB 的 N 识别或用 earlier y 的点集替代整体 true carrier。

总体只增加精确的真实 separator 局部/宏观限制，零证据支持进一步把 ab 的 actual wall charge、其它内侧 odd/rim、外部接续都排除；未证明 β 全零，更未证明全平面六色存在/不存在。没有把无限连通组件视为 countably additive 或抽象关系图 = 物理路径。可以作为所声明 scoped 结构结果进入下一审查/整合。
