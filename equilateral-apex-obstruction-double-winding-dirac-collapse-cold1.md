# 独立 Geometry Cold1：equilateral apex、真实双荷 Dirac 收缩及外邻阻碍

**审查判定：Theorems A–C, Lemmas A/D 与 §7 主数学结论 PASS；两处角值/不等号文字需修正，均不改变证明。** 审阅 `equilateral-apex-obstruction-double-winding-dirac-collapse.md`，31,801 B/130 行，只读作者及前置原始几何/荷证明，未看本稿他审。两处明确勘误：
1. §6 line112 plus case 的 d cone 与 t_- direction 差为 3π/2−2κ−(L−θbar)=5π/6−(L−θbar)，真实范围 **(π/2,5π/6)**，原误写 (5π/6,7π/6)；仍严格 cos<0，far sign 正确。
2. §7 line123 z_- 的角 L−κ **≤α**，允许 L=α+κ 的等号。其到 β 的实际正角差仍 0<β−(L−κ)<κ，因为 β>α、L>β。因此 z_- 严格位于 x_β unit disk 的关键排除仍无误。
另建议 §3 “Each ... is a literal short arc” 读作已经证明的**局部真实边弧**（后续实际所需的是小 cut 边形），不要用这句话替代全 global parent 的另证。其余范围无须扩大，没有全平面结论。

## 1. 真实 q,l 旧前提与双 apex 的全支持弱侧

核对旧 `double-puncture-reciprocal-hubs-paired-winding-near-edge-cancellation.md`、`reciprocal-lower-upper-radial-hubs-and-outer-pair-return-to-extra-source-palette.md` §§2–5、`isolated-radial-hub-four-arm-annular-charge-and-uniform-reuleaux-trap.md` 及 old selected-star/shadow chamber。这里固定 same original A/H_i/S_i/Λ_e、D/raw EB；q=0,l=u=x_L，是相距1的两个 true isolated compulsory C4 hubs，双方原支持恰 a,b,c,d、h,k 闭支持缺。真 Γ_q=ac,bc,bd,ad，Γ_l=ab,bc,cd,ad；两点都 intD，compulsory for every same raw，非某个最小选择偶然活。原 y1,y2 actual q near/far constraints 和真实 pure U-sector cone rays 已证——q 中 a,b,c,d cone central directions θbar+κ+π/2, θbar+κ−π/2, θbar+π/2, θbar+3π/2，strict lower θ_j<L<θ_j+κ 给 0<A=L−θbar<κ。l 中真实 four pure rays λu−τ,−λu−τ,−λu+τ,λu+τ （τ=Ju、固定小 0<λ<1）；前稿是用真实 AC/BD reciprocal arcs 与 strict signs 导出这些实际一色 rays，非假设标签扇区。两点各色 rays 加该 hub 连于**同一原 H_i parent**；这个连接是 unit straddle 转移到 all local supports 的真正依据。

原 prepared closed cover、U_i=int H_i、U_i-to-H_i 无单位对，故连通 H_i set 对真 y∈H_i 距离不能严格跨1（用 U_i 真点近似 y，仍跨则连续中间值矛盾），各 whole connected component diam≤1。Λ_ij⊂S_i∩S_j⊂H_i∩H_j 仅单向；从真实 uncovered exact2 点结合 K=⋃Λ、X⊂K 才可得 actual edge。不能直接从共支撑推出 Λ。

设 z_+=R_κu,z_−=R_{−κ}u。真实 |z_±−q|=|z_±−l|=1，z_±−l=R_{±2κ}u。逐项验 q rays 对 z+ direction 的 angle differences（以上 A∈(0,κ)，κ=π/3）：
    a: π/2−A ∈(π/6,π/2), b: −π/2−A ∈(−5π/6,−π/2),
    c: π/2−κ−A ∈(−π/6,π/6), d: 3π/2−κ−A ∈(5π/6,7π/6).
故 +,−,+,−。向 z−：
    a: π/2+2κ−A ∈(5π/6,7π/6), b: −π/2+2κ−A ∈(−π/6,π/6),
    c: π/2+κ−A ∈(π/2,5π/6), d: 3π/2+κ−A ∈(3π/2,11π/6).
故 −,+,−,+。从 l，unit direction to z± 的坐标 (−1/2, ±√3/2)，与四 ray dot 在 + 为 (−λ/2−√3/2, λ/2−√3/2, λ/2+√3/2, −λ/2+√3/2) 即 −,−,+,+；在−为 +,+,−,−，λ<1 保所有严格。对任一旧色 H_i，取相应 hub 出发真实纯 ray 上足够近的点，dot>0/<0 给到 z 严格<1/>1；对所有 H_i 中邻近 z 的点，该严格距离仍真。用该 ray 点与 hub 的实际同色连接，弱跨越律强制这些邻近 H_i 点也对 hub 距离 weak inside/outside。这个推导不需要 z 支持该色，更不需要 z 所处母 comp 已与 hub 相连。因此作者表确为 **全部原 local supports**：
    z+: a I/O, b O/O, c I/I, d O/I (q/l 列)；
    z−: a O/I, b I/I, c O/O, d I/O.
某色缺则该断言在其 absent neighborhood vacuous。特别 h,k 可以同支持 apex，不影响上述表。

## 2. Lemma A：对向 support singleton 与 true 缺 AD/BC，包括额外色

两 opposed pairs ad,bc 在两单位盘的 weak side 均相反；用 z+v 坐标，c_j=q−z,l−z 实际 unit independent（夹角κ）。任一其中 pair 的双支撑点同时满足两等式 v·c_j=|v|²/2；两行可逆 ⇒|v|≤C|v|²，小邻域只有 v=0（如果 z 自身不双支持，交甚至空）。这只是原共支持的 singleton，需另证真 edge absent。

对 same selector 的实际 normalized overlap，base z+v 属 pair 一色、translated z+v+w 属另一色。若 base I，则 v·c_j≥|v|²/2≥0，而 shifted O 给 (v+w)·c_j≤|v+w|²/2，故上界 |v+w|²/2+|w|。若 base O，则 v·c_j≤|v|²/2，而 shifted I 给 (v+w)·c_j≥0，故 v·c_j≥−|w|。两种对两 rows 都是 abs≤C'( |v|²+|w| )（|w|≤1）。逆矩阵和足够小固定 ball 吸收 C|v|²，得到所有符合 actual two-label overlap 的 base 满 |v|≤C''|w|。面积 O(|w|²)=o(|w|)，两顺序均同；same A 的实际 normalized local transition 定义遂给 AD、BC absent at z。闭 Λ loci 再给开邻域缺真边。这不依赖其它标签是否出现，因为只计 tested pair 两个 points；没有偷用 pure apex 或原 support singleton 自动消真边。因此 unconditional 对两个 apex 的双缺边成立。

## 3. Pure apex 的局部真 C4、compulsory AP 与几何 alternatives

若 h,k 在 z 真缺，则小邻域仅旧四色，c_1,c_2 非平行的四个严格 leading sign sectors 各有非空 open cone，表中的四种 I/O pattern 恰各一旧 hue。点足够近且在严格 cone 时 dot leading 正负压过二次项，排其余三支持；闭有限 cover 迫唯一 H_i 且该点有 open neighborhood 只有 H_i，故实际 U_i。四 cones 都趋 z，闭性使四 H_i 都在 z；z 对 q/l 单位距离且各旧色支持 q/l，故 z 没 actual U，确 uncovered（不能在 cut AP 使用普通 covered score 点）。先前 opposite intersections 只在 z，小球每一点≠z 最多含2色，故实际 cyclic sites 中 z 真孤立，非只归一化 Act 的 tag 数有限。

局部真 edges：S(q,1) 在 z 与 S(l,1) transverse（两 normal 独立），其小圆弧两侧分别 strict inside/outside l disk；由表 + h/k absence，只 CD 或 AB 两旧色可在各侧，且该圆每点距真实 q 单位而 q 两色实际支持，故二者谁也不能 U ；cover+closed supports 迫二色都出现、uncovered exact2，真 K realization 的唯一实际 Λ_CD 或 Λ_AB。S(l,1) 同理两侧只 AC 或 BD。闭 Λ 包含 z，ad、bc 已严格缺边，故 Γ_z 真 chordless C4 ab,ac,bd,cd。反向整个小球里任何实际 AB 或 CD edge 按 opposed q inequalities 必落 S(q) 且由 l-side same-sign 限在它的那一小侧；AC/BD 落 S(l) 的相应小侧。局部没有额外绕行的同 tag piece。足够小的 actual cut sphere centered z 与每一条这样的 short genuine arc 交恰一 physical point，因为 chord distance 从 z 沿短侧严格递增。这里是明确的局部边形，不只是支撑交线或图示。

若此纯 z∈intD 而某 same raw 合法 EB 不活于 z，则紧 Act 与 z 正距，可选小 round puncture 避全 Act/rim，z uncovered 真 K 点。旧 nonactive punctured proof 的精确 zero merge conditional 满足；其 AP=1 由 same raw rim 关于 z 的真实 winding degree 与实际 selected angular block lift，原未去任何 z 活荷。所有 supported trim defects 必遇 cut sphere（旧 compact original component merge separation + boundary bumping），只有四实际 edge types 且每类 cut-point 唯一，故各 δ_e support 包在单一 true trimmed quotient point。zero original merge ⇒ total0；单支持点 finite-additive charge 总0 必恒零（不含该点的 clopen 皆因 compact support 定义相消，其它 clopen 由总值确定）。全部 δ=0 违 AP=1，故 z 必活于 **任意** same-raw EB。unique C4 + true cyclic isolation ⇒ 它 occurrence comp singleton、actual support isolated，可依法得 Dirac1（不是“活就点质量”）。若 z 在 D 外或 rim 上不使用此 AP，后续全局几何仍可作用 q/l 的 D。

两 apex 不同为 pure：pure z+ 四真实 sign rays 相对 q 的 a,c 严格近而 b,d 严格远；pure z− 对 q 为相反，each sign-sector ray 真连于 apex，故所有 q 附近 H_i 相对相应 z± 盤 weak side 如原 lemma。若都 pure，取近 q 的 actual positive ray t u：因 z_±·u=1/2，两盘的 strict interior 在 0<t<1 上都成立。a,c 被 z− 的 weak-far 排除，b,d 被 z+ 的 weak-far 排除，h,k 近 q 真缺，contradiction cover。此直接 proof 已足，不需先调用 §4 full-parent extension；作者另一个“两 circle 上非退化 BC comp 不可能”亦可由 §4 得到，因为两个圆交只 q,l 非连通两点。故确至少一个 apex 有 extra original support，不要求它 Act 或整四旧支持。

至少一个在原 intD：水平 q=(0,0),l=(1,0)，p=(x,t)，两 hub 严格在 D⇒ |p|,|p−l|<1 ⇒0<x<1；max |t| ≤√3/2（两个 circle 约束要求 t²<min(1−x²,1−(1−x)²)≤3/4）。若 t≥0，|p−z+|²−1=x²−x+t²−√3t<0；后两项≤0、首项严格负。t≤0 mirror 到 z−。所以原 intD 至少一个 genuine candidate，若 pure 便新 compulsory active hub，否则 real extra-bearing support。没有声称那个 extra-bearing 必 inside D（可能 inside 是 pure 而 extra 在外）。

额外 parent freshness 与前已审 actual dual chamber：下 B attached extras 全 strict inside disks centered y0=x_θ 和 w0=y0+r0 (r0=x_{θ+κ}, norm w0=√3 angle θ+κ/2)，α<θ<β<M<L≤α+κ。记 A₀=L−θ∈(0,κ)。z+ to y0 角差 A₀+κ∈(κ,2κ)，strict far；z− to w0 的 diff A₀−3κ/2∈(−3κ/2,−κ/2)，|z−−w0|²−1=3−2√3cos diff>0。故 presence 的每种 h/k 都不可能在任何真 lower-B-attached original extra parent，含 M 的 true parents。若上支存在且满足旧 upper chamber，extra attached y0 strict outside，而 z− 与 y0 的角差 A₀−κ∈(−κ,0) strict inside，故 z− 更不在任何 upper attached same-color parent；z+ 无同等 upper claim。这是 actual whole parent disjointness from attached family，不由 extra support 自动产生 active tag 或 shared transport。

## 4. Pure apex 的 opposite hub extension 与 q/l 真 AD/BC 单触点

条件固定任一个 pure z，允许 z itself outside D（此前几何均 global）。由 z 的四 strict pure rays，实际 q/l 的 unit distance 相对各 hue 的 weak side：
- z+: 相对于 q 在 z 处 a,c near；b,d far；相对于 l，c,d near，a,b far；
- z−: 相对于 q，b,d near；a,c far；相对于 l，a,b near，c,d far。
所以**在每个 old hub 的 local supports** 相对 S(z,1)，ad 和 bc 的两 label opposite sides。如同原 weak-sign 搬运，固定 z ray witness 与实际 z 连通，近 q/l 的同 H_i 点均保 weak side。还需 entire connected parent version：若 anchor v near hub 的 |v−z| 严格近/远，直接用实际 z∈H_i 与其 parent 的 weak sign；若 equality，取 z 出发相应 pure ray direction 与 v−z 的 strict near/far dot（在该 old hub 小邻域正余量），任意短 ray points w_t∈U_i 给 v 对 w_t strict side，整个连通 parent 对每个 w_t weak same sign，t→0 给整 parent 对 z weak same side。未假设 anchor parent 与 z 的 actual source parent 相同。故真实 global Λ_ad 或 Λ_bc component 只要遇 q/l 小邻域，均为 H_i/H_j 各真实 linked subset，整份在两 opposite closed side 的交，即 S(z,1)。K_e^ρ trimmed comp 同样；任一 δ_ad/bc supported copy 触某 cut，当然满足。其它 hue 或其它 edges 无这种一维界，作者没有对整个 T 断言 circle。

在 q，水平 q→l=u，S(z) 的 q-l minor arc 位于 chord opposite center 侧。z+ 的 q 沿 minor toward l 切向角−π/6（相对 u），z− 为+π/6；global angle L∓π/6。从 q 原 weak disks，写 A_j=L−θ_j∈(0,κ)。该切向与 y_j angle diffs 为 A_j∓π/6，z+ 取 (−π/6,π/6)、z− (π/6,π/2)，两种 cos>0；与 r_j diff A_j−κ∓π/6，分别 (−π/2,−π/6) 及 (−π/6,π/6)，均严格正。因此 sufficiently short actual circle minor side tangent persists positive，原 H_a,H_d 的 weak exterior to source/rotated unit disks 不可能在此（实际 dot>0压二次 terms）。对侧 tangent 正好反号，排 near b,c。h,k 近 q 真缺。S(z) 整圈每点到 pure z 单位且 z 支持四色，任意局部 surviving pair 都不能 actual U，finite cover 迫两 H、uncovered exact2、same A 的真唯一 edge。故 minor side 真 BC、另一 side 真 AD。Off-circle AD/BC 已由 opposite S(z) local constraints 排光。于 l，minor tangent toward q 的 u dot<0（两 mirror angles 为向左的 ±π/6 附近），故 near q radial inward 排 far a,d，other tangent outward 排 b,c；同 z unit contact argument 得 minor side真 BC、other 真 AD，且 off-circle excluded。足够小 actual round sphere centered each q/l 每类边只一个物理点；它们位于 intD，因为 q,l 在 intD，且 cuts ρ 足小。这是**唯一实际触点**强于“near family angular bound”；若 edge elsewhere 有许多 components，不影响 cut support 的唯一性。

## 5. Double-puncture 荷 collapse 与 exact BC dichotomy

前已独立审 `double-puncture-reciprocal-hubs-paired-winding-near-edge-cancellation.md`：删除 q/l 两 actual isolated Diracs 后 same raw trim，δ-support 每一 actual comp 触至少一个 cut sphere且有其他 Act' 或 refined live rim，ad 两 far slices 各 total1、merge 到两个不同实际原 comp；bc support trapped compact strictly intD（q 附近旧 K_q、l 附近 actual R0，不把前者固定认为 exact R0）。真 Z=Comp(T) 上
    λ_q=barδ_ac=barδ_bd=barδ_ad^q,
    λ_l=barδ_ab=barδ_cd=barδ_ad^l,
    barδ_bc=λ_q+λ_l, λ_q(Z)=λ_l(Z)=1,
每 actual suppλ_q comp encloses q，suppλ_l encloses l。所有这些恰在 same D/raw、非任意抽象 graph component；本稿仅加强，不重写这些接口。

Theorem B: 每 δ_ad^q supported actual trimmed comp 必触 q，并且 far sides 不能 l cut。上述 q-cut sphere 的真实 AD 仅一个 physical point，所有这些 comp 必含这个 point，connected component uniqueness ⇒ 至多一个支持 quotient vertex。其总荷1，故单点真实 Dirac1；clopen 不含支持点皆0，含它由总荷给1。l 同证。推至 Z 于是 λ_q=Dirac_{ζ_q}, λ_l=Dirac_{ζ_l}，两是真实 connected parent unions 的 component index，并分别实际 enclosing q,l。不存在把任意无限 finite-additive charge 当 atomic 的错误，有限 support 是由 actual local geometry 保证。其它 defects 仍可能有 nonzero δ 而 bar push 消掉，未称 T 只有两个 comps。

Theorem C1: 若原 global BC comp at q,l 相同，由 §4 whole-side argument 位于真实 S(z,1)。该 compact connected circle subset diam≤1，不能全圆；取 circle cut gap 后为短闭角 interval，span≤κ（若长于 κ，就可选角差∈(κ,π] 的两点，弦>1）。q,l unit chord 相隔κ，故包含二者必恰 minor κ arc，无另一 orientation、无延伸可能。这个 comp 是实际 global Λ_bc 全体（不是把局部弧选出来），整真在原 D 内由旧 q/l compact trap（含 l 时甚至 old exact R0，从 whole side 相同证明可得）；故 original K_bc comp 和 global comp 相同，不是 rim truncation 人工的等同/分离。两个 disjoint tiny round cuts 删掉 arc 两端的短段，余一个非空 connected middle interval（diam chord monotone，选择 ρ<1/2 足够），触两 actual spheres。两个唯一 BC cut points 都在这一个 true trimmed component 上。所有 δ_bc support 必触某 sphere，故只有这个 vertex possible。原 merge 的两个 hub Diracs 在同 true original vertex 抵消，总荷0 ⇒这 actual δ_bc 恒0，不仅 bar push zero，也不要求 middle arc 没别的 physical Act。遂 λ_q=λ_l，结合 Theorem B 实 Diracs 为同一 ζ，旧 paired-winding theorem gives 一个 actual double-enclosing T comp 和六真分支槽 ac_q,bd_q,ad_q 与 ab_l,cd_l,ad_l，并有旧 b/c 真实 father odd equalities。注意 T 由**δ-supported** parents 选择，δ_bc 全零 so BC defect 未被选入；不能认为 common double enclosure 只是显然的 saturated BC link。某些实际 T points 仍可跟 unused BC 弧相交，不影响说明。

C2: 若原 global BC components at q/l 不同，每个由相应近邻 original trap 整在 intD，故 exact original K_bc quotient vertices 不同。每个唯一 BC cut point 所在 actual trim comp 的 π merge 必是对应原 comp：local actual short BC arc 从 hub 连到 cut point（虽 open ball 几何 trim 删掉前段，merge 用原 comp）。所以两个 trim vertices 真不同，不可能同 comp 连接不同 original comps。every δ_bc support touch cut ⇒最多这两点。原 merge identity 是这两个**distinct true**原 vertex Diracs，相对用 ambient clopen 分离并检验，迫两 actual trim point charges 各1。Thus δ_bc=Dirac_uq+Dirac_ul exact。这两 actual supported copies 各有另 remaining Act'_bc 或 refined live rim，由 q/l fixed compact interior trap，live rim 真不可能（无 palette Q 例外），故至少两个**不同原 global BC comp 上的不同 physical Act_bc** sites，均异 q,l。它们不被断言是新 C4 hubs。由于 true bar push sum of two Diracs=λ_q+λ_l，若 ζ_q≠ζ_l，ambient Z 的有限点 clopen 分离逼 image pair unordered 正为它们，各 one；若 ζ_q=ζ_l，则右0，左两个 image 必相等（可能在另一个 true T comp，不必在共同 welding Dirac 上）。不反推 actual δ_bc zero，与上一稿澄清一致。

若无另 Act_bc 在统一 K_q∪R0 trap，则 C2 不可能，强 C1 saturated true minor arc 和同 one actual winding Dirac comp. 但 C1 可含别的 Act_bc 且仍 δ_bc=0，这是 merge/unique-support 所致；不能逆成 “没有其他活点”。若两 apex 都额外色则此 collapse 未有前提，旧 general finite-additive supports 保留。Pure apex outside original D 仍能提供 global constraints，所以 collapse applicable q/l same D，但不把该 outside apex 宣称 compulsory active。

## 6. Pure apex 的外邻 t_−,t_+ extra support、真 broad cone straddle

固定水平坐标 q=0,l=(1,0)。z+−q angle60°, z− angle−60°；在 z+ 的 contact directions q−z angle240°,l−z angle300°。inside sign 是 dot>0，故 q-inside sectors (150°,330°),l-inside (210°,390° modulo)。表 I/O 交真 leading open cones 得
    z+: a(150,210), b(30,150), c(210,330), d(−30,30).
z− 的两 directions angles120°,60°，其 q-inside (30,210), l-inside (−30,150)；table intersection 给
    z−: d(150,210), a(−30,30), b(30,150), c(210,330).
标签顺序与方向表吻合；纯 color rays 在各**严格**内部方向 actual open region，非在边界拿 weak sign 当 strict。

t_−=z−u,t_+=z+u，如从水平图直接算：t_- 单位距 z,q，t_+ 单位距 z,l，两个 genuine equilateral contacts，relative to z horizontal −u/+u。b,c 各自 broad cone 都含水平 dot 正和负的真实短 ray directions（例如 b 选60°,120°，c 选240°,300°），和 z 连成同色真 connected subset。到 t 的平方距离 1+ε²−2ε direction·(t−z)，两 actual rays 分别 strictly near/far，故 entire H_b/H_c 在该 t 禁，**不是仅缺它们的 U 或真 edge**。叠加 t 可能 extra does not affect。

为排仅 AD palette：t_- 两 actual contacts q,z。全局 angle t_- 即 L±2κ，和旧 q a,d genuine cone 的差：
plus, a diff π/2−κ−A=π/6−A∈(−π/6,π/6) 正，d diff 3π/2−2κ−A=5π/6−A∈(π/2,5π/6) **负**（正文的 interval 小勘误此处，更改后符号不变）；
minus, a diff π/2+3κ−A∈(7π/6,3π/2) negative,d diff 3π/2+2κ−A∈(11π/6,13π/6) positive。z 至 t_- horizontal left，z+ a 左小 cone near,d右 far；z− 反。故 same a/d near/far across **both real contacts q,z**，且双方 opposite-to-each-other。每个 hub 的纯 ray 与其 actual support parent 连，照 Lemma A 把 strict witnesses transfer 到 **all nearby H_a/H_d at t_-** 的 double disk opposed inequalities。

t_+ 联系 l,z；relative l direction R_{±κ}u，与真实 a=(λ,−1), d=(λ,1) 的 dot：plus a λ/2−√3/2<0,d λ/2+√3/2>0；minus reverse（0<λ<1）。从 z horizontal right，z+ a left far,d right near，z− reverse，same two-center opposed signs。于是两 t 各有两真实非平行 unit contacts 的 weak constraints，重用 §2 normalized overlap proof 给真 ad absent at both t's independent extra support。若 t 没 extras，b,c 已真缺，仅 a,d 可支持；q/l（或 actual pure z）到 t 恰 unit 且支持这两 hue，所以 no U_a/U_d，cover forces BOTH、uncovered exact2，再 K true forces actual sole Λ_ad，矛盾。于是两外邻点各确有 h 或 k，且 b,c 原 H 都不存在。它们未必都有 AD，未必 active 或在 D，未必恰三/四 palette。该 branching obstruction 仅 need one pure z and reciprocal configuration，未利用 charges/D/C1/C2 或不存在 third source。

Freshness: t_- angle L±2κ relative q；A₀=L−θ∈(0,κ)，则到 y0 angle gap 的 abs∈(κ,π)，strict dist>1，故任意它的 extra hue 都不属 lower B actual attached parents。z+ 的 t_+=u+z+ norm√3 angle L+κ/2；与 y0 gap A₀+κ/2∈(κ/2,3κ/2)，dist²=4−2√3cos gap>1，仍 fresh。z− 的 t_+ 角 gap A₀−κ/2 可落旧 lower chamber，作者没有误称 fresh。没有把 t_- 等同原 y0 source 或自动匹配 upper parents。

## 7. Far original parents 的对侧可能 intersection 与极限

Original C_a(q),C_d(q) 由 q anchor/diam inside cl B(q,1)，由 q 真 pure ray 相对 l strict far witness weak outside B(l,1)；C_a(l),C_d(l) 相反。故任一对侧 far groups 的 physical intersection 必在两单位圆交 {z+,z−}，不是任意 annular overlap。同标签通过 q、l 因 opposite disk weak outside 本身不能含对方 hub，实际 whole components 不同故 disjoint。跨 a/d 情况进一步：
- 真实 old x_β∈H_a；q pure a far cone 对它 strictly far （source 相差 <κ/2，a direction θbar+κ+π/2，β 在同窄源 chart），并在 C_a(q)，故全 C_a(q) outside B(x_β,1)。z− angle L−κ≤α<β（注意原 line123 写 strict<α 非必成立），0<β−(L−κ)=κ−(L−β)<κ，所以 z− dist to xβ<1，排 C_a(q)。C_a(q)∩C_d(l) 只能 z+；
- C_a(l) contains B（其 parent C_a(B)），旧 actual selected-star source-lens whole parent inequality 得在 x_β closed disk 内；z+ angle L+κ−β∈(κ,2κ) strict far，排 C_a(l)，故 C_d(q)∩C_a(l) 只能 z−。
即使 candidate 属这两个 closed hues，Lemma A 已证 **true ad** 在候选点缺，包括有额外色时。所以 possible silent actual support contact 不是 ad edge/activity，未禁这类原 parent physical contact。

对 arbitrarily shrinking double cuts，实际 q-side 或 l-side selected far parent copies anchor 相应 cut spheres，diam≤1、bounded，取 Hausdorff subsequences 的 compact connected limit，含相应 hub，仍在原 closed H_i，故确实落对应 original whole parent。若 q/l far sequences 有实际接触极限 points，双方 limits 相交而遵上述离散候选。没有把正 cut radius 的 near-touch 直接转化成真 global same-parent contact，也没有证明整个 T components 分离。Near parents connection 仍开放。

**终评。** 所有关键 strictly local geometry、真实 one-point cuts、same-raw AP 与 actual Dirac merge 推论过审。建议更正上述两处范围笔误、局部短弧措辞，并维持上一稿断言 λ equal 仅必要消失方向；本稿 C1/C2 已严格区分 actual δ_bc 与 bar push。原 q/l 与 lower/conditional upper return chart 的源、闭支持和 whole-parent assumptions 必须保留。至少一个 interior apex alternative、pure branch Dirac collapse / saturated BC alternative、新外邻 extra supports 是非平凡结构 advance，但 common double-enclosing carrier 并未被排除，额外色新父、第三活源及 M endpoint residue 并未得到 well-founded global closure。此稿非平面色数的普遍证明。

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

