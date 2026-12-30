# 独立 Cold1：返回弧真实外边注入、逐真分量外传及双阴影夹逼

**判定：PASS（严格按作者所述真实几何、同一 A/D/raw/归一化 EB 的范围）。** 审阅 `exterior-incidence-injection-pointwise-exit-shadow-bracket-localization.md` v1，28,458 B / 115 行；独立重建并核对前两篇作者稿的精确接口，未读同稿其他审查。新 A+、B+、E+、F、G、G1/G2 及 M 端点缩小均成立。没有把此判断理解成任何未审几何构造对一般六染色自动成立，也没有对整个历史依赖链作重新独立认证。

## 1. 真对象及调用范围

旧《common return arc ... normalization actual endpoints》§§1–6 和旧《exterior interval ... endpoint exit》§§1–2、6 给出的是同一组原有最大开独立色 U_i、H_i=cl U_i、同一真实选择 A 的本质支撑 S_i⊂H_i 和真转移 Λ_ij⊂S_i∩S_j，同一受保护的 D 及合法原始 EB，不是仅有一组任意画出的接触边。读核旧归一化的结论正是：W0 为包含每个严格返回内弧点的真实开域且在 intD；W0∩S(q,1)⊂strict B，归一化后的 Act∩W0 在 strict B 且只 ABH/ABK。全物理支持是对应实际支持商点的**整份真连通分量**。归一化固定之后不能对任意新 EB 无条件复用其 Act 捕获。

关键几何输入均能在旧精确范围内调用：
- q=0，B=x([M,L]) 是整个 global 真 Λ_ab 分量，整个 B 紧在 intD，未覆盖，B∖{l} 缺 c,d；l 缺 h,k，真实 Γ_l 为唯一无弦四环且**任意**同 raw EB 皆强制 Act_cd。这个最后的任意性是在后续重新取从属最小时不可省的。
- 一切 B 邻近点的 H_a/H_b 局部外/内侧条件，用于局部纯度；**整条实际 a 母分量** C_a(B) 在 |z|≥1，用于整 K_ah 分量的外侧限制。不能由单个球的局部条件推出任意远 a 支撑为外侧。真 K_ah 分量遇 B 时，连通且包含于 H_a，故确在 C_a(B) 内。它也包含于 H_h。
- T=x([L,R]) 是完整的真实纯 CD 终结弧。对严格 σ∈(M,L), τ∈(L,R)，0<τ−σ<2π/3；w=x_σ+x_τ 到 B、T 的各自本地两侧点有严格距离跨 1，故 w∈真实 OPEN Ω，排除四个 CLOSED H_a,b,c,d。Ω 无需包含于 D。这个排除而非某种未指定的匹配色/密度屏障，是 A+、G 的依据。
- U_i 到 H_i 无单位距离；若 E⊂H_i 连通，对 y∈H_i 距离在 E 上有严格跨 1，则换 y'∈U_i 足够逼近 y 后跨越仍严格，连续像中间值给 y' 到实际 E 一点单位距离，矛盾。因此使用的是禁止严格跨越，允许等距；取 y∈E 即得到 diam(E)≤1。最大开集恒等式 U_i=plane∖(H_i+S¹) 给每个未覆盖严格 B 点一个 **actual** 接触 y∈H_i，而 q 不属 h/k 避掉 y=0。H_i 闭且覆盖全平面，int H_i=U_i。
- 检查真实纯 A 的缺边引理而非闭共支撑等号：此前 realization 论证中 S_i 是「每邻域有正 A_i 面积」的本质支撑，Λ_ij 包含于两 S；缺实际交叉边在紧内局部给相应跨标签平移重叠 o(|t|)，对有限跨组的项求和后，组指示函数的局部平移差 o(|t|)，故检验光滑紧支撑函数得到分布梯度零。在连通开放双标签域只能一色 a.e.。真 Λ_ij 则排除任一标签在小邻域 a.e. 缺失。此接口在新实现的纯 A 上已建立，不需要它继续服从旧 score 公式。
- 每条 K_e、A_C 为紧度量集，真连通分量等准分量，其商紧、Hausdorff、零维、可度量。相对 clopen 可由商的 ambient clopen 延伸（分离两紧集）。F₂ 荷仅在 clopens 上有限可加；对无 support 的紧 clopen 集有限覆盖零子检验便得零。因此对相同 support 上的 clopen 试验可替换，不在非 clopen 单纤维宣称任意质量。suppν_e 点对应真到 rim 的整个分量，非单纯近 rim，亦无条件推 ν 不存在，除实际 rim/J 排除。

## 2. A+：从单个外边真分量桥接到整个真实 ABH 区间

独立重建旧 A 几何。E 为含 x_u,x_v 的真 K_ah 分量，1≤|z|≤2 对所有 z∈E（外侧 a 母分量、h 的 diam≤1）。其角连续取值于 [u−κ,u+κ]，因 |z−x_u|≤1 ⇒ cos(arg z−u)≥|z|/2≥1/2；角像包含 u 到 v。对任意 u<σ<v，s=x_σ 未覆盖，取 y∈H_h 距 s 一，d=|y|∈(0,2]。若 d<2，真圆根为 angle(y)±acos(d/2)。若第二根不在闭 [u,v]，两个实际 E 端点严格跨过 1，非法；若第二根在闭区间（可在端点），两根的短弧完全在该区间（长≤κ），d≥√3。两个端点弱远，至少一个严格远，故全 E 距 y≥1；取 E 内真实角为 angle(y) 的点，半径 r∈[1,2] 则 |r−d|<1，矛盾。于是只可能 d=2,y=2s。E 两端严格远，E 上选同角 r，|r−2|≥1 强 r=1，故 s∈E，且 2s∈H_h。这对每一个 strict intermediate 点都成立，不限于已有 Act 或推测接触；包括端点根的非切情形都已排除。

有真 doubled arc {2x_φ:u<φ<v}⊂H_h。对 s 的充分小外帽 z，r∈(1,2)、角 φ∈(u,v)，近 2x_φ 的距 2−r<1；另固定不同角 ψ 的 doubled 点，在 s 严格远且小球内仍严格远。所以任何该外帽 z 不属 H_h，使用 doubled arc 的真实连通性，不仅 E 的那一母分支。还要排除 k：取严格 τ∈T，w=s+x_τ∈Ω。令 A=τ−σ、δ=φ−σ，直接展开
    |w−x_φ|²−1=2(1+cos A)(1−cos δ)−2sin A sin δ.
δ<0（φ=u）时严格正；对 φ=v，0<δ<A<π，经 tan(δ/2)<tan(A/2) 得严格负。E 横跨距 w 的 1，故 w∉H_h。Ω 及 H_h 闭性给 w 附近只有 H_k，w∈U_k；|w−s|=1 排除 s∈H_k，且邻域真 k-free。c,d 同样已缺。选小球同时满足这些条件和 a/b 局部径向条件。外帽只 a，内帽只 b/h（内帽是两个开盘交，连通），单位圆平面零测。s 是真 ab 且已证真 ah，所以同一 A 的 b,h 两标签在每个小球均正面积，且只能位于内帽 a.e.。若 s 缺真 bh，则由 Λ_bh 闭性可缩球全缺此边，内帽缺交叉边引理迫使单色 b 或 h a.e.，直接与前述两个实面积条件矛盾。于是 s 真 bh，得 A_C 中的实际 ABH，不必假定某个内边 bh 分量跨过该 cut；也没有宣称某个事先指定的 bh comp 含 s。

所有严格区间点为真三角，闭性纳两端（即便 u=M）。l 缺 h 故不参与。真实 ABH occurrence 分量遇 B 后必为 B 的子集（其 ab 边落于该 global comp），且恰是 F_B=A_C∩B 的 comp。若一个 K_ah comp 含 B 上不止一点，其 B 交集为闭区间；前述证明置入真三角全部该区间，故等于单个 ABH comp；单点且有 ABH 时同理。反向整 ABH comp 必在同一真实外边 comp。于是 p|E_B injective；连续由已有真 incidence，紧→Hausdorff 得到嵌入。单推零即荷零的证明是：对任意紧子空间 E'⊂E_B 的 clopen A'，p(A') 和 p(E'∖A') 不交紧，ambient Y_ah clopen 可分离，故此一外推试验正好检验 λ(A')。无需另一推、无需假设有限荷/点质量。该结论没有给未隔离 B 自动定义限制。

## 3. B+：按真实支持三角分量的外边逃逸

令 x∈S_C=supp μ_C 对应严格 B 中 supported ABH comp，其不含 M，亦不可能含 l，整 comp⊂W0。全 comp 在 W0 的商点集开，因为补为紧 A_C∖W0 的连续像；选含 x 的 ambient clopen H 在该开集内。H∩S_C 紧，实体在 strict B 且 p 单射。令 y=p(x)。若该真外边 comp 恰无 off-B Act_ah 及 ν live，则一切其他使用 ah 的 supported tag 的物理 copy 若映 y 只能全处在 B；A+ 说明该 comp 与 B 的交**正好**是 x 的真 occurrence comp，不能再碰 M/l，严格 B 只 ABH 标签。因此其他 tag 的 support 像不含 y，p(S_C∖H) 也不含 y，ν support 亦不含。并非把其它真共支撑或非活真边排掉，而是排净所有 EB 竞争**荷支撑**。这些均紧，选 y 的 clopen V 避开它们。在原 EB 中测 V∩V' 任意 clopen V'，得 μ_C|[H∩p⁻¹V] 的整实际外推零（V 外自动零）。这份限制由实 ambient clopen 定义，support 在紧 E_B；A+ 的单推结论得零，和这个 clopen 含 support 点 x 矛盾。故每个不达 M 的 supported strict triangle 的**自己的**外边真 comp，必有 off-B 真同边活点或真 live rim。反色同理。M-containing comp 的排竞争环节未有普遍成立，未赋给其任意 Dirac，正确保留。

若全 B 无相应外传及 live，则每个 strict supported comp 必达 M；每种至多一个 M-containing comp（实际 comp 不交）。若两者都非退化含 strict 区间，严格重叠处由 A+ 的同连通外阴影排 k，或旧同一 h 母分量阴影排 k，矛盾。没有 strict Act 时，必要 l 的实际 ab 传输只能由 M 承担（整 B rim-free）；此用从属最小合法，非断言一般非极小荷所有点有传输。

## 4. E+：整 B 的较弱无传输假设，M 精确替换

前提「off-B Act 不积于 M」加 W0 严格内捕获及 l 几何环孤立，给整个 B 的真实开邻域 W_B，内无外部 Act。Act∩B 在紧 Act 中相对 clopen。支持 comp 整个连通 copy，故不会跨该 clopen 分离；各 tag 的 B/outside support 商像为不交紧集，选择 ambient clopen 分离得原荷真限制。只对 e∈{ah,ak,hk} 使用无外传/live 假设。B 部分及 outside 竞争 support 像和 ν support 不交紧，可分离 clopen；原 EB 逐 V∩分离子集给这些边的**聚合** B 推均零。bh,bk 可能有外部港口，完全不在此切断。

B 除 l 外只 a,b,h,k 可用，strict 已归一化，故非 ABH/K 的 h/k tag 的 B 限制若非零，support 只 M 的真实 singleton comp；物理整个 copy 不能扩到 strict（tag 不许）或 outside（相对 clopen）。此时合法限制是 Dirac1（其所有 clopen 值由含否唯一 support 点决定）。取这些被删 singleton M 标签的 mod2 环链和 Z。hk 聚合整空间试验得 Z_hk=0；偶度方程给
    Z_ah=Z_bh=x, Z_ak=Z_bk=y, Z_ab=x+y.
x 或 y 为一，必确有对应真实两 mixed 边在 M，真实 ab 原有，所以相应 ABH/K occurrence 确实存在，非单凭四共支撑。加 Dirac 到其**真 occurrence component 商点**（可以是非退化弧），删除的和新加入的每一个边 e 均通过同一个真实 b_e(M)； Z 的环链等式于是逐 clopen 完全保存原 EB，包括根本未声明无外传的 bh/bk。这是有限相加/抵消，不是对一般非 clopen 纤维拆原荷。新 triangle comp 整份在 B，故无新增外部支持，同时其非零外边 incidence 必是旧被删标签曾使用的同一个 b_e(M)，因此保留 E+ 的较弱无外传前提。旧 W_B 对 outside 有效，重新隔离新 B（不是继承原 tag support partition）。

新 B 只有 ABH/K 涉 h/k，ah/ak 各自聚合推零即各自 B 单推零，A+_charge 分别杀掉。B∖{l} 上任何简单环需要 h/k，故全 B 中只余强制 l。取同 raw EB 的从属 inclusion-minimum；l 由原 AP 仍活，其唯一无弦 C4 和实际几何环孤立（故 D_ab 的闭包成员即 l 自己的 D_ab）要求真实 ab 的不同物理活点或 live rim。真 ab comp 为整 B⊂intD，不存在任一。矛盾。因此必须有 exterior ah/ak 或 hk 真港口、或 off-B activity 累积到 M。若 M 不同时支持 h,k，strict 仅三角且 l 缺 h/k，hk 不可能由 B tag 使用。该结论**允许内侧 bh/bk 外传**，且未在 M off-B 积聚情形硬作 B 的荷限制。

## 5. F：真 h 荷载并集的连通分量逃逸

P_e= suppν_e ∪ ⋃ p_{C,e}(S_C) 紧；N_h 是 e∋h 的 b_e⁻¹(P_e) 的有限并，紧且包含于 D∩S_h⊂H_h。每个 constituent 是整条原真边 comp，不是从有限抽象边图反造的点/路径。记 Z_h=Comp(N_h)。每条真实 edge comp 在 N_h 一个 comp 内，故 ρ_h 在 b_e 的 restricted fibers 常值，经紧满射/商因子得到连续 f_e:P_e→Z_h；每个含 h 的 tag 的 whole physical support 同理有 f_C:S_C→Z_h。所有关联 h-edge 在同一个实际 occurrence copy 包含它，故 f_C=f_e∘p_{C,e}，不需选代表。

若 strict ABH active 点落在全 comp ⊂W0，Z_h∖ρ_h(N_h∖W0) 是含该 comp 商点的开集，取其中 ambient clopen U，ρ_h⁻¹U 整体在 W0（不是只选 comp 某一段）。用紧集 clopen 延伸把 f_C⁻¹U 与 f_e⁻¹U 从相应 S_C/P_e 延为原商 H_C/V_e。令 λ_C=μ_C|H_C，则 arbitrary clopen V 试验的 H_C∩p⁻¹V 与 p⁻¹(V∩V_e) 在 S_C 一致，所以 μ 值一致。对 e∋h，所有使用 e 的 tag 都含 h，无遗漏的外部竞争项，得到
    ∑_{C∋e} p_*λ_C(V)=ν_e(V∩V_e)=0.
最后零来自 ρ_h⁻¹U 全在 intD，不可能包含任何 ν live 的**整个**真实 rim-reaching comp。不是只验某个点无 rim。所有 λ_C 物理 support 在 W0，固定归一化只可能 ABH（因为此处限制含 h 的 tag）。其 ah 推已零，且 compact support 属 E_B，故 A+_charge 得 λ_ABH=0。原活点商 x∈H_ABH∩S_C，与零限制冲突。故真 N_h comp 必达 D∖W0；不要求真实连接由有限条 constituent 链组成，也不宣称整 N_h 全处 Act 或每个 constituent 都有 remote port。此论证无需 A+ B+ 的“不含 M”前提；若 comp 真达 M 则原 W0 自然不包含其全体。

## 6. G：实际三方向统一薄带估计及有限严格交替

u<σ<v 在严格 B，x_u,x_v∈原 H_k，F⊂H_h 连通含 s=x_σ。对任意严格 τ∈T，w_u=x_u+x_τ∈Ω，w_u 到 x_u∈H_k 单位距离，故不可在 U_k。Ω 缺四个 H，若 w_u 还缺 H_h，闭性+有限覆盖则 w_u 有纯 H_k 邻域，在 U_k，矛盾。故实际 w_u∈H_h，w_v 同理。这里不要求 k 是这些 marker 的 A 赋色，也不要求它们是真 Λ/Act 点。上面 angular 公式给 |s−w_u|<1（0<σ−u<τ−u<π），|s−w_v|>1（σ−v<0）；同真实连通 F 无 strict straddle，在全 F 获 |z−w_u|≤1，|z−w_v|≥1。令 w_σ=s+x_τ、δ=v−u≤1，弦长不超过角差，故两边同可移到 w_σ 得 1−δ≤|z−w_σ|≤1+δ。非负后平方，
    −2δ+δ²≤|d|²−2d·x_τ≤2δ+δ²,    d=z−s.
取三个固定实际 T 内方向 τ_1,τ_2,τ_3，减去第一式消 |d|²，并得 |d·(x_τj−x_τ1)|≤2δ (j=2,3)。三个不同圆点非共线，2×2 差行矩阵 M_T 可逆，故 |d|≤2√2 ||M_T⁻¹||₂ δ。常数只依这三真实方向、而不依 F/夹点/是否活动；对任意连通 F 甚至不必紧/路径连通成立。全母分量及实际 N_h comp 确实适用。符号为两边相反：u 给近，v 给远，正确。

在任一严格 compact angle J，x(J)⊂W0 且至其闭补集的距正。取 δ_J<1、距角端点、r_J/max(1,C_T)，若 ABH 活 s 双边有相反**闭支撑** k 的 markers 且宽<δ_J，G 把实际 N_h comp 全锁入 W0，违 F。反色对称。双侧任意精细积聚时甚至原 h 整母分量 singleton，故禁的是活动 support 本身，而不是禁止某个单点荷。若该 ABH 活点还属 H_k，则左右两侧至少一边长 δ_J/3 的开角区间没 k 支撑，否则取左右 marker 矛盾；点自身属闭支撑，故确为全 B 上某个长≥δ_J/3 的补区间端点。这样的不交区间有限，两端最多两个，故 J 内 a,b,h,k 全支持的归一化 active sites 真有限，不能与一般无活动高支撑集合混淆。

严格单调交替序列（同角不可重复，同时 tag 时任选其一），任意相邻三项的中项由其相反原色支撑夹住，跨宽≥δ_J。取 (1,3),(3,5),... 这些内部互不重叠的角子区间，总长不超 |J|，数量 floor((n−1)/2)，推出 n≤2 floor(|J|/δ_J)+2。若某 strict angle 的同一侧两类 active 都累积，可递归选严格靠近该点交替反向顺序，任意长，违界。所以每个严格点各足够短单侧只可有至多一种 active type；高/同时活动局部有限。不能推出单一类型的任意支持有限，更没有 uniform δ_J 到 M。l 有 h,k 真缺邻域，故开放 B 的无限严格交替只能在 M 端累积。

## 7. M 与上返回的范围核查

M 是整 global Λ_ab 分量的左端，原 local radial 条件含 M。因而附近 Λ_ab⊂H_a∩H_b⊂单位圆。若左侧没有任意近的真实 Λ_ab 缺口，则一整左短弧接 B，违反完整 global component。取 u<M 的真实 gap，取 v>M 在 B 且都尽近 M；在全有局部径向限制的邻域挑极小开极坐标矩形，角 (u,v)，半径 (1−ε,1+ε)，闭包在邻域内。其边界可能有 Λ_ab 仅 x_u,x_v（径向两边不在圆）；前者缺，后者在 B。任何其他 global Λ_ab comp 遇矩形都避其边界，由 connectedness 整份在矩形。可任意小，且 B 在 intD，故趋近 M 的**不同**真 ab comp 确缩至 M 附近、终为同一 D 内的无 rim real comps。不是 M 所在真 comp 向左延长。若 M 支持恰 {a,b,h}，邻域 c,d,k 真缺，off-circle 由径向限制最多两标签无环；on-circle 的其他活点只能真正 ABH-tag，且不在 B 就在左侧这些收缩的 global ab components。没有证明它们与 M 或 B 的真实 b_e 同 comp；四支持 M 仍有其他 HK/mixed 等残余，缩小结论只作用 ab。

上返回须反向角次序、交换外侧 a/b。真实两测试角和中间弧留同一 D；若 q≠p，原单位圆裁剪由 cos(θ−arg(p−q))≥|p−q|/2>0 给短于 π 的闭弧，和短上返回的交是连通角区间（长度和小于 2π；可取共同无缠 lift），q=p 则全圆，strict in-D W0 当然仍需实际存在。A+ 局部到真正 in-D 圆弧/端点；B+ 需 whole supported comp 在 strict in-D 部分方能作 clopen 包含测试，F/G/G1/G2 用反向严格 W0 与对应阴影。E+ 若整上返回尚达 rim，或原上 hub 仅初解活而非任意 same-raw 强制，最后从属极小矛盾就不能移植。作者的附加条件正确。

**审查结语。** 相对于前述已审接口，单推注入是真加强，内边远传允许亦自洽；未发现逻辑缺口。无限 M 外侧收缩、真外边/rim 或其它真实传输仍可能，没有以「端点积聚」偷换成同 comp 港口，或以有限局部交替偷换全平面结论。建议保留原精确局部范围，无须为新定理扩写成普遍六染色结论。

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

