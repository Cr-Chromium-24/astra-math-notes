# 独立 Geometry Cold1：same-raw 选星远程复现与真实旧源双盘屏障

**结论：PASS，严格在作者给定的实际 common-terminal、outside-only lower return、同一 A/D/raw 配置及明确列出的上返回条件内。** 审稿对象 `same-raw-selected-star-macroscopic-recurrence-shadow-disk-barriers.md`，31,436 B/112 行。独立重建 A、B、C 和各推论，读取有关原始依赖，未读本稿其他审查。没有得到一般全平面六染色的排除/构造。

## 1. 真配置及依赖接口逐项

本稿继承的几何不是任意环标签示意图。核对旧 `common_terminal_full_reciprocal_shadow_and_synchronized_upper_mixed_endpoints` §§1–4、`global_common_terminal_pure_cd_lower_active...` §3、`reciprocal_lower_upper_radial_hubs_and_outer_pair_return...` §§4–6、`isolated_radial_hub_four_arm_annular_charge_and_uniform_reuleaux_trap` §§3–4，以及已经独立审核的 `exterior_incidence_injection_pointwise_exit_shadow_bracket_localization` 准确范围。保持原 U_i=int H_i，H_i=cl U_i、有限闭覆盖、U_i 到 H_i 无单位距离，真实 H_i 连通体距任何 H_i 点不能严格跨 1、diam≤1。Λ_e 是同一个 actual pure selection A 的**真实**边，Λ_ij⊂S_i∩S_j⊂H_i∩H_j（仅单向）；A_C 是同一 A 的实际所有环边在 D 内相交的发生集，不由共支持反推环。本稿在此处不新换 selector/原始 rim。

- q=0 原支持恰 a,b,c,d，实际缺 ab，h,k 真闭支持均缺。原 θ∈(α,β) chart 窄，源端 x_α,x_β 各实际 H_a,H_b；T 真实完整 global CD component，x([L,R])，β<L≤α+κ，β+κ≤R≤α+2κ，宽<κ，严格内为 exact2 c,d（旧 shadow 原文尚未排 a/b，但后继 pure-global-terminal 已排）。新 lower l=x_L 为 outside-only 真孤立无弦 C4 ab,bc,cd,da，AP 强制**所有**同 raw 合法 EB 都活 cd；旧证明在原 r0 的实际 nonactive puncture 分支提供下端活性，R0 下侧整弧无 rim，且 T 严格内部没有环；本稿不是凭任意圆弧端点而定 Dirac。
- 连通 B=x([M,L]) 完整 global Λ_ab component，β<M<L，整个紧在同一 intD，a,b 全支持、除 l 外 c,d 真缺（旧稿对 M 单侧实际圆接触另证），l h,k 真缺。全原 a 母 comp C_a(B) 真 exterior |z|≥1，全 C_b(B) true interior |z|≤1；B 邻域所有局部 H_a/H_b 有相同径向弱界。这是全母 comp 已证性质，不由局部推远处，也不认定这些母 comp 已和 old source parent 相同。
- 另固定原 retained bilateral y=x_θ（strict α<θ<β）及 r=x_{θ+κ}，q,y,r 真实 equilateral side1，三者皆在 intD；y 恰 a,b,h,k，原实际 ab 缺且闭性给空间缺边裕度，H_h,H_k 各自含 y 的 whole comp 均 singleton。旧 source full-cover y((α,β))⊂H_h∪H_k 结合 singleton 得两色各有真正支持参数在 θ 左、右任意逼近：若整一侧小弧全有一种色，即与 y 连成非退化同色 comp，违 singleton；其缺口由另一色覆盖。没有称这些逼近点和 y 在同母 comp。
- 旧 Ω_old 开 HK-only（严格源/t 的真实 sum shadow），对双支持 y，整个 w(t)=y+x_t, t∈[L,R] 为真 H_h∩H_k 弧（内段 exact2 真 Λ_hk，端点由闭性）。旧实际旋转 t0=θ+κ 严格在 (L,R)，故 w=y+r 在该真实双支持弧的中间而非切端。所用两侧移角可在这同一真弧内进行。
- R0=交三闭单位盘圆心 q,y,r，确为旧实际 Reuleaux trap。之前证明三等边顶点产生三小弧，其出射正方向与反方向覆盖所有支撑宽度，宽皆 1，从而 diam R0=1。q,y,r∈intD 等价 p∈intR0，若某 z∈R0 距 p=1，则轻移 p 背离 z 仍在 R0，违 diam≤1；紧性给整 R0⊂intD 严格 rim 裕度。此核查仅用本稿所声明的那一个真实 y/r，不借另一个近似 y0 的 R0。

真实边/发生集均紧（在原 D 内），其 connected-component quotient 紧 Hausdorff 零维；合适 compact-subspace clopen 可延 ambient clopen。suppν_e 真实际同边 comp 到 rim（有 J 端时 ν_e=0），不是任意碰 rim、非实际 closure 的虚拟点。荷在 clopens 上 F₂ 有限可加，支持由所有小 clopen 子检验定义；无支持的 compact clopen 以有限覆盖证零，所以相对 support 的 clopen 试验扩张唯一。各物理 active 是**整份**实际 occurrence component copy，不对非 clopen 单点任意宣告质量。以上旧接口足以支撑以下论证。

## 2. Theorem A：两选星的同真 quotient 精确奇荷守恒

对每个 e，P_e=suppν_e∪⋃_{C∋e} p_{C,e}(suppμ_C) 紧；N_e=b_e^{-1}(P_e) 紧且由全真 K_e comps 构成。E_a={ab,ah,ak}, E_b={ab,bh,bk}。各选星 N_i^*=⋃_{e∈E_i}N_e 真紧，属 S_i。l 强制唯一 C4 真实使用 ab，所以 b_ab(l) 在 P_ab。整个 B⊂intD 为 global comp，故原 K_ab comp 就 B，B⊂N_ab。每个 P_i^B 是 N_i^* 中包含整 B 的实际 connected component，紧连通且在相应 C_i(B) 内。P_a^B exterior、P_b^B interior，二者交集若有只能在 S(q)，但没有理由恰等 B；不把这种实际连通并集当有限 edge-component chain。

固定一个选星 E 及 N、Z=Comp(N)，ρ:N→Z 真物理商。对每 e∈E，b_e|N_e:N_e→P_e 紧闭商，纤维为整个真实 K_e comp，因在 N 内连接故 ρ 常值，得到连续 f_e:P_e→Z。对每个碰 E 的 C，S_C=suppμ_C；其全物理 a_C^{-1}(S_C) 落 N，且每个真 occurrence comp 同时在所有关联 e 的真实 edge comp 内，所以同理 factor f_C:S_C→Z。关键是对每一个 e∈C∩E 的**同一个**真实点/comp，有 f_C=f_e∘p_{C,e}。即使其若干边 comps 不相同，也在此同一星的物理 comp 商相遇，不是在抽象 quotient 上随意合并。

任取 clopen U⊂Z，由 compact zero-dimensional separation 将 f_e^{-1}U 相对 P_e 的 clopen 延为 Y_e 中 V_e。原 EB 在这些 V_e 上逐边求和：
    ∑_{e∈E} (f_e)_*ν_e(U)
       = ∑_{C: |C∩E| odd} (f_C)_*μ_C(U).
理由为每 C 在其 support 上关联各 test p_{C,e}^{-1}(V_e) 都等 f_C^{-1}(U)，所以每个偶数次关联恰在这个实际商上相消；不是只在 total edge count 相消。简单 cycle 在一个 label 的 incident star 有 0 或2 边；取子星 E 后计数可为0,1,2，odd 当且仅当该标签一个邻接在 E 的选择集合内、另一个在 {c,d}，故物理 odd site 必实际支持 c/d。原 ν push 在 P_e 上用 support-relative clopen 扩张合法，无边上其它 omitted tag、无点荷计数假设。

l 的孤立性是全真实 cyclic site 孤立，且唯一真实 C4；强制 Act_cd 因而其实际 C4 occurrence comp singleton，商点 isolated clopen（或至少在 compact support 相对孤立）。限制原 μ_C4 得 Dirac1，而非仅“活即点质量一”。只为分析在原 μ_C4 加这份 Dirac 取消 l，μ'_C4 support compact 且缺 l；不声称改后仍解原 EB，也不重算原 N、f maps。该 C4 在 a/b 两选星均 odd（选 ab，未选 ad 或 bc）。故上式逐商变为
    δ_{ζ_B} = ∑(f_e)_*ν_e + ∑_{odd C}(f_C)_*μ'_C ,
ζ_B 真为所选 P_i^B 的 comp 商点。若 ζ_B 缺右侧全部 live rim support 像与剩余 odd support 像，则与其紧有限并用真实 ambient clopen 分离，检验右零、左一，矛盾。故**每个**选星过 B 的实际 comp 必含另一真实 odd occurrence（需要 c/d，故不在 B∖{l} 且已排 l）或真实 live rim K_e whole copy，后者实际含 rim 点。没有说另一个 odd source 从未出现过，正确意义是与 l 不同。若该星所有 ν 真零则只可能 odd site。此论证无需原 EB 为最小/归一化或 M 离散。

A1: B 每个非 l 点真缺 c,d，l 周围除它没有任何真实 cycle。取这些 open neighborhoods 且闭包在 intD，有限覆盖紧 B 得 W_B^*。其中无别的 odd cycle、更无 rim；固定该真实配置，B 到闭补的距 δ_B>0。于是两个实际选星 comp 都必有超此邻域的 macroscopic excursion。δ_B 是物理距、与上文 Dirac 记号语境不同，不主张跨所有配置统一数值。M 即便 off-B activity 任意密地累积也不破坏仅无 c/d 的开条件，故这是真已排的“整个选星 carrier 仅在 M/B 附近自持”。它不意味着一个特定 mixed component 单独历经全距、也不意味着两个 excursion 是同一条实际路。

A2: 只有上端另已实际 compulsory、isolated C4、整 B' 内 D 及真径向上下反向成立才重复。对同色 i=a 或 b，若上下 whole parents 相同，将同时是 exterior/interior，故该连通 parent 完全在 S(q)。直径≤1 使它为短弧/单点；B 与 B' 测试点角差 <π（B>β>α，B'≤α+π），长绕弧不可能 diam≤1；包含两测试点必跨 int T，违 T exact2 c,d。故同色上下二母 comp（及选星 comp）不同，l 与 upper hub 不能为同色选星身份中的另一个 odd source。没有称 a-track 与 b-track 跨色不交。真实上端若仅初始解活或 B' 达 rim，保留原条件。

## 3. 下返回的整 a/b parent source disk 约束及严格 selected track

任取 strict B 参数 σ，β<σ<L≤α+κ，故 x_σ 到真实 H_a,H_b 中两源端 x_α,x_β 都严格 <1。连通 weak-sign 迫使**整** C_a(B)、C_b(B) 均在这两闭单位盘交。非零 z=r_z x_φ 落此 lens，cos(α−φ),cos(β−φ)≥r_z/2>0。因 α,β 间隔<κ/2<π，二者在实际角 lift 同一正 cos 区间（别个区间隔π）。cos 在该区间严格凹，故任意 α<θ'<β，cos(θ'−φ)>min 两端≥r_z/2，得 |z−x_θ'|<1。原 whole parents 可有 q 边界，未擅去除；但 q 实际 ab 不存在且 h,k 真缺，所以根本不在任何 selected edge，故所选 compact P_i^B 不含 q。两个 P 对每个严格 old source 盘完全 strict，且对紧 source parameter 集合，由联合连续+两紧集确有正 margin。因此任何旧 reciprocal fiber W(σ,t)=x_σ+x_t 距其实际 source 恰1（允许 t 为终弧端），绝不遇 P_i^B，即便是充荷 comp 的无 act 子段。此不排除 P 到该源 x_σ 本身，也未把 upper 取同样 innen-lens。

## 4. Theorem B：真实 extra-parent 双盘 chambers

紧性不是对任意全平面 comp family 假定。若 H_h/H_k 的 whole parent F 遇 compact B anchor，diam F≤1、锚点 |s|=1，故整 F⊂cl B(q,2)，在 H_i∩cl B(q,2) 内的真 connected comp 就是原 comp（双方由 maximal connectedness）。因此 attached parent union 正是此紧空间 component quotient 对锚集 H_i∩B 的 compact image 的 inverse image，紧。对上 B' 全局短弧也一样，即使其部分不在 D；只需 anchor 全为 norm1。空 parent union 可直接视为结论空真。

第一盘 y: 下锚 s=x_σ 严格 θ<σ<θ+κ（θ<β<M，L≤α+κ<θ+κ），故 |s−y|<1。对 actual source 序列 x_θ'∈H_i（i=h/k）从 θ 两侧逼近，s 到它们距离仍严格<1，F 整体 weak interior 于各盘。取极限 F⊂闭 y 盘。若 z∈F 在 S(y,1)，则 g(t)=|z−x_t|²−1 满足 g(θ)=0，而两侧实际参数序列 g≤0；非零导数定会一侧严格正，故 g'(θ)=−2z·Jy=0。结合 |z−y|=1 得 z=0 或 2y。前者 q 缺 h,k，后者与 s 距离平方 5−4cos(σ−θ)>1，违真 parent diameter。于是整 F strict inside。上锚 R≤σ≤M'≤R+κ≤α+π，同时 R≥β+κ>θ+κ 且 α+π<θ+π，故 θ+κ<σ<θ+π：到 y 距>1；同实际序列令 g≥0，导数仍0，两个 tangent candidate 仍不可能，故整 F strict exterior。不是从断续 source 点断定它们连接，也不要求 F 等于源父。

第二盘 w=y+r，|w|=√3，arg w=θ+κ/2。由 |s−w|²−1=3−2√3 cos(σ−θ−κ/2)，下 θ<σ<θ+κ ⇒ cos>√3/2，严格近；上 θ+κ<σ<θ+π ⇒ cos<√3/2，严格远。w 属真实 H_h,H_k，分别用同色 connected weak sign 得整 F weak 相应 side。

对任何 z∈H_i, i=h 或 k，且 |z−w|=1，用整个双支持真 arc w(t)=y+x_t，t0=θ+κ 真严格内部。d/dt |z−w(t)|² 于 t0 为 −2(z−w)·Jr；若不为零，真实两侧 arc points 一近一远，违同原色连接的 weak sign。故 z−w=±r，从而
    (H_h∪H_k)∩S(w,1) ⊂ {y, y+2r}.
第二点 |y+2r|²=1+4+4cos κ=7>4，不在任何 norm1-anchor parent（均在 norm≤2）；第一点 y 的 whole H_i comp singleton，而 s≠y，故 y 也不在 F。上下附着 extra parents 因而严格分居 w 盘的两侧。同第一盘一起得 claimed chambers。compact attached unions 与边界不交便有**固定实际配置**统一正距，上下族甚至跨 h/k 同样正分离（用 distance-to-y/w 的 Lipschitz 和两边 margins）。故任何直接真 extra parent 不能连接上下 B,B'，并且 lower extra attached family 离旧 y-centered HK fiber 有正距；邻近 source 中心换到 y' 后纤维到 y 的距离偏离1≤|y'−y|，同统一 margin 排除。没有把所有非附着原色 comps 纳入，也没有禁止其他 comps 通过别的真实连接。

作者 remark: 任意连通 F⊂H_i∩D 若含 y 盘内/外严格点，该点到两侧真实 source 序列仍严格同号，令 F weak side，再对任何可能的 boundary member 导数得 q 或2y。q 无该支持，且 q∈intD ⇒ D⊂B(q,2)，2y 不在 D；所以这种 F 不能触边。只在 source circle 上的其它 comps 仍可有，不能把互不连通的 comps 极限混作同 parent。这一 remark 成立，非完整 discharge theorem。

B1: 全 global Λ_bh/bk comp 遇 B，其 b whole parent 是 inside q 的 C_b(B)，其 extra parent 属 strict lower w-chamber。因此 whole comp 落 L0=cl B(q,1)∩cl B(w,1)。对 z∈L0，
    |z|²+|z−w|²=2|z−w/2|²+|w|²/2≤2,
故 |z−w/2|≤1/2，diam L0≤1。y,r 自身在 lens（各到 q/w 都恰1）。故 lens 整体也在 y/r 两闭单位盘，L0⊂旧 R0⊂intD。这样整 actual global inner mixed comp 已在原 D 内，与其 K_e comp 一致，真实 rim 不可能，ν 不 live；没有依赖 e 是否 Q，也没有把实际 global exterior ah/ak 赋同 inside q 条件。M 的实际 lower angular 范围同样严格，若有真 bh/bk there 也是整 parent 陷阱。

## 5. Theorem C：真实旧 shadow crossing 或真实 source recurrence

B 的全部锚角 θ<σ<θ+κ，故 B 全 inside B(w,1)。所选连通 P 若有 outside shadow 的点：
1. 若 y∈P，则 y 在真实 N_i^* 某选边载体，原真实 ab 在 y 缺，不可能 N_ab。因此 e=i-h 或 i-k。该真 K_e comp 是 singleton {y}（H_h/H_k 相应 whole parent singleton），y∈intD 故无 live rim。其商点在 P_e 只能由某一真实 active tag 支持像提供；该真 tag 整物理 comp 在这个 singleton 内，故 y 真 Act_e，非无荷 co-support 接点。P 连接整 B 与 y，故相应整个原 parent 确同含 earlier y；不凭 off-B sequence 识别。
2. 若 y∉P，由 (4.1) 及 D⊂B(q,2)（另一 tangent 点 norm√7），紧 P∩S(w,1) 全避闭 H_h,H_k。于是存在 ε>0 使 actual P 的整个闭径向 collar |dist_w−1|≤ε 无这两支持（否则 ε_n→0 的 points 紧极限违上句）。缩 ε 还能确保 P 有真内/外严格超 collar 两侧的点。F=P∩{1−ε≤dist_w≤1+ε} 紧且 F⊂N_ab（其余 selected 边都要额外支持），两个 level sets F_-、F_+ 非空，由 P 连通及连续距值。
   若 F 无真 comp 同时遇两 level，这两 compact sets 在 Comp(F) 的像不交紧，clopen 分离，提为 F 的紧相对 clopen partition F^-⊔F^+，分别包含整个 F_-/F_+。则 (P∩{dist≤1−ε})∪F^- 和 (P∩{dist≥1+ε})∪F^+ 是不交、非空紧集并覆盖 P，矛盾。故有**真实连通** collar comp 穿两 level，而非只有投影达到区间。它在 N_ab⊂原 K_ab 内连通，故属于单一真实 K_ab comp；N_ab 本来是整支撑 comp copy 的并，所以此 K_ab comp 必 charged/live genuine。此 crossing comp 不可能是全 B（全 B strict inside）。没有要求它沿路径可走、整个 comp 在 collar、跨越子段处处 Act 或端点本身有活 tag。

若 P_b^B 有 live rim，其在 q 闭单位盘，若还全在 w 闭盘则 whole P_b^B⊂L0⊂intD，矛盾；具体 rim 点必 strict outside w 盘。故内星 rim 逃逸必触上述 real source/charged ab crossing alternative。外星缺 q-inside 限制，live rim inside w 盘仍合法；另外真实 odd source 可以在允许 chamber 内，不能从 A 强迫所有星都离开 w 盘。作者保留正确。

C1: 两星均含 y，则 C_a(B),C_b(B) **各自**实际含同一较早 θ<M 的圆点，满足此前条件性 M parent bridge。任意 θ<σ<L（包括 M 两侧的局部角域）、L<τ<R，把 w'=x_σ+x_τ。每个 a/b 真 parent 含 x_θ 和选定 φ∈(max(M,σ),L) 的真 B 点；用前述 reciprocal angular 公式，δ=θ−σ<0 给远，δ=φ−σ∈(0,τ−σ) 给近。两点真实同色 continuum，故 w' 同时缺 H_a,H_b。真 T continuum 在 τ 两侧对 w' 距离微分非零（0<τ−σ<2κ<π），故缺 H_c,H_d，得到 genuine open HK-only shadow，包括 s=x_M 的相应位移。固定两个不同非平行 T 内方向，其 open shadow balls 给 M 附近 HK connected transport moat：任一非退化连通 F⊂H_h∩H_k 遇足够小球，有任意近不同点 z,z'；取适合横向 x_τ 使 |x_τ·(z'−z)|≥c|z'−z|，位移中点+x_τ 落相应 HK-only 阴影，距离平方差为 ±x_τ·Δ+|Δ|²/4，足够近时严格相反 ⇒ 该点同时排两个 extra hues，反全色覆盖。条件仅需真实二母桥，不能由一轨含 y 替另一轨认父。故若两星都出 w 盘，要么至少一个有真实 ab crossing（含 y 与 crossing 可同时发生），要么两者均有该真实桥。仍没宣称左 M 真 ab 边连续、没把 endpoint accumulation 排光。

C2: 仅在当前所选合法 inclusion-minimal normalized EB 且上述 y recurrence 真发生时。原 y exact4 a,b,h,k、真 ab 缺，旧 Ω_old 的两横向 midpoint 证明在 y 的真邻域所有 HK connected subsets singleton，且可置 intD，故 hk 没物理 different-point transport/live rim，G_y 也不含 hk。ab 真闭边缺有开裕度。y active，旧 minimum physical-transport theorem G_y cyclic，且 G_y⊂Γ_y；四个 label 且 ab、hk 缺，只可能整个 a-h-b-k-a 环。因此四 distinct cross edge 均属 G_y，即实际 D_e 的闭包；y 的对应真 comp singleton、无 rim，所以这些 D_e 真近 y 的点可选不同于 y。若其 K_e whole actual comps diameter 没趋零，紧 D 内可取紧集 Hausdorff 极限，真连通性保持、极限含 y 和正 diameter，属相应 extra closed H，违 y 的 whole extra parent singleton。故 actual transport comps shrunk 且 eventually in intD，无 rim，必须各有真实不同的 active 伴点。并不表示这些 near-y comps 与 y 的 singleton 相连，亦不表示另一个 selected track 必含 y。非最小解只保证 y 活；若另取从属最小须实际重新确认 A/C，作者没有强传上述性质。

## 6. M 的 exact3 剩余与范围

前稿 M endpoint localization 核对：局部径向 H_a∩H_b 在 S(q) 上，真实 global B 左端给任意近的 global Λ_ab gap 在左侧；取 u 为这 gap、v∈B strict 在右，极小极坐标矩形的可用边界只有 x_u（缺）和 x_v（B 点）。其他 global ab comp 避整个边界，connectedness 迫使遇矩形的整份留其中，故对趋 M 的其它真 comp 有真实 shrink。若 M exactly {a,b,h}，附近 c,d,k 真缺，off-circle 至多两 hue 无 actual simple cycle，off-B Act 必在左侧这些缩水的真实 ab comp 上且 ABH tag。取关于 M 的小 compact angular interval ⊂(θ,θ+κ)（由 lower strict inequalities），凡 H_h parent 遇其中任意实际圆点，前述双盘证明取该锚即可（未用锚已有 ab 或 active），compact-union 证明亦同，故 uniform strict margins。不能把此说成其它 comp 属 M 的真 comp；同额外色小支仍可能经其它 actual carriers 连到大 transport。若 M high h,k 两者，可能其它 HK/mixed 机制，正文限制 parent attachment 合理。

综上，新选星 odd-source/live 远程因果对 M 无隔离要求，较早单个外边港口 theorem 仍只对 strict supported component 不达 M 等原条件；真实 attached lower inner rim 已被 lens 排除，实际 external sources 保留。全部结论是在固定 actual prepared configuration 上，既非为 arbitrary co-support 编 route，也没以 macrostar 的 union 连通性冒作有限真 same-edge path，更未由每个 track 的 odd source 必存在推出两者相同。真实剩余仍包括不同 c/d 活源、ab crossing、source recurrence、外星 allowed rim、端点积聚与其它 parent links。**没有发现需要修订的数学缺口，建议按原 scope 出版。**

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

