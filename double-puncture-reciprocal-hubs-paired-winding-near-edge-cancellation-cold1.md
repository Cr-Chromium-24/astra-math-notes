# 独立 Geometry Cold1：双实际 puncture、配对四轴荷及共同包围

**结论：Theorems A/B 及可核对的 §§1–6 数学主证 PASS。** 审阅 `double-puncture-reciprocal-hubs-paired-winding-near-edge-cancellation.md`（32,780 B/142 行）。独立重建；读有关旧实际单孔证明和 reciprocal source geometry，未读本稿其他审核。唯一文字修订建议：末 §7 关于 “coincident support/are equal ... without a bc defect” 须保持**单向**。相同 support 并不推出荷相等，荷相等也只推出 component-quotient 上的 barδ_bc=0，不反推未推荷 δ_bc=0。§6 正式定理明确从 δ_bc=0 推两奇荷相等，完全正确；建议末总结明确这个方向及其非逆命题。不是主定理缺口。不声称全平面解决。

## 1. 实际配置、真前提与几何侧约束

核对旧 `isolated-radial-hub-four-arm-annular-charge-and-uniform-reuleaux-trap.md` §§3–5（single-hole raw refinement、merge、VB、限定 trap）、`reciprocal-lower-upper-radial-hubs-and-outer-pair-return-to-extra-source-palette.md` §§2–5 及前轮 same-raw 两星范围。q,l 两点为同 A、同原 D=clB(p,1) 的**两个真实** isolated C4 hubs，相距1，q=0，l=x_L，皆 intD。q 实际只有 ac,bc,bd,ad，l 实际只有 ab,bc,cd,ad；两者支持 a,b,c,d，h,k 原闭支持真缺。q/l compulsory Act 来自各自实际旧 AP（l 来自原真实 rotated nonactive puncture branch，非任意 circle endpoint），对同一 raw 的所有合法 EB。孤立性是实际 cyclic-site 孤立，非单一所选荷偶然孤立。真实 A_C、K_e 是原 A 的发生/边集合，Λ_ij⊂S_i∩S_j⊂H_i∩H_j 只单向。沿用 prepared U_i=int H_i 最大开独立集和原 H_i 闭覆盖、U_i-to-H_i unit exclusion。连通 H_i set 对任一真 H_i 点不能严格跨 1（以 U_i 点近似该点保持 strict signs，再连通中间值，违 unit exclusion），故 diam≤1。不需 H_i 整体独立，不等同共支撑为 Λ。

旧 shared fan 在 q 附近对所有实际 H_i（不限 parent）给两对真实固定 unit source/rotated centers y_j,r_j 的 side inequalities：a,b 对 y_j 分别 weak far/near；c,d 对 r_j 分别 weak near/far。y_j 相近不同方向，r_j 亦；真实 q pure-cone witnesses 的方向在 strict lower t=L 下与 l 存在严格内/外 dot signs（旧 §2 实际四条 q cones）。实际 AC/BD reciprocal arcs at q centered l 已有整连通 arc，z_+=u−R_{−ε}u、z_−=u−R_εu 连同 q 是实际 same-parent contacts，其中 u=l, τ=Ju。旧 q true near/far witnesses 给 l 附近所有 original H_i 相对这些 contacts 弱侧，h,k absent；未擅自假定 q 与 l 的 a/d 或 b/c parents 相同。

重核新 l 的 c/d genuine cones。相对 l，q−l=−u，z_−−l=−cosε u−sinετ，z_+−l=−cosε u+sinετ。取 0<λ<tan ε，v=−λu+τ 时对 q−l dot>0，对 z_−−l dot=λcosε−sinε<0。沿 l+tv (t>0 微小)，到真实 BD 同连通弧两个点严格一近一远，排 b,d；radial inward |l+tv|<1 排 local weak-far a，h,k 缺，故只 c，实际 U_c。v=λu+τ 时 dot q−l<0、dot z_+−l>0，AC arc straddle 排 a,c，radial outward 排 b，只 d。旧 v=λu−τ 得 BD straddle+outward 的纯 a，v=−λu−τ 得 AC straddle+inward 的纯 b；四种都为 strict ray signs，微扰 open cone，径向射线连 l 的点在同真 H_i parent。故 l 的 a,d 有 within-parent strictly far q witness，b,c 有 strictly near q witness。q 的原纯 ray 相对 l 同色 partition 已证。

由 fixed opposite parent 含 hub 及 strict witness、weak sign、严格余量在小邻域保留，得 q 附近全部 H_a,H_d weak outside B(l,1)，H_b,H_c weak inside；l 附近同色相对 q 反向中心而同 far/near 标签。**全 connected parent extension** 更需注意等号：若连通 F⊂H_i 含某近 hub z 且对 opposite hub 严格近/远，就由该真正 H_i opposite hub 令整个 F weak 同侧；若 |z−opp|=1，则用 opposite actual pure ray 的 w_t=opp+t v∈H_i，v·(z−opp) 在该小邻域保留应有严格正(near)/负(far) 符号。|z−w_t|²−1=t²|v|²−2t v·(z−opp) 对小 t 严格同所需号，连通 F 各自 weak 对 w_t 同侧，t→0 得整 F 对 opp 弱侧。这个论证用实际全部 ray witnesses，而不是假设每个 F 可路径连到 opp。因而切触即让整个真 H_i connected parent（含其原 global parent）满足 opposite-hub 约束，且 diam≤1 给在 own center 半径 1+ρ 盘内。远 a/d parent 触某 cut 后弱外于另一 hub 单位盘，ρ<1 排另一 cut，真正两类 disjoint；近 b/c 可同 comp 触两孔，不得按标签先验分离。

旧 Reuleaux 条件：同一个实际 retained y0,r0 rot κ、q,y0,r0 side1、三点皆在 intD，y0∈H_b,r0∈H_c。原 R0=三闭单位盘交 diam=1，p∈intR0 故 R0 compact strictly intD（若 z 距 p=1，微移 p 背 z 仍在 R0，违 diameter）。q 的 old uniform near-near trap K_q 适用于整体连通 H_b∩H_c subset 只需碰实际小 q 球，不要求与 q 同 parent；来自两个实际近源对的 full-parent side 与闭盘扰动紧性，给 fixed compact K_q⊂intD；可进一步选择源对趋 y0 才可把 K_q 收进任意 R0 邻域。finite q-trap 不等 exact R0。l strict lower angular pattern θ0<L<θ0+κ，故 l 至 y0,r0 都 strictly <1，此后 l 端另证 exact R0 陷阱。以上都是作者保留的真实条件，不从一般2个高点推出。

## 2. 双真孔 trim、same-raw lift/merge 与 VB

旧 isolated hub 单孔 proof 明确其真实支持 singleton 和 raw rim refinement。现在两 hub 的真实 C4 tags 不同；each hub 的 active occurrence comp 真 singleton，support-relative clopen 隔离给 Dirac1（任何含此支持点的 local subtest 同值，support 要求非零），不是任意 finite-additive 荷点质量。减去这两真 Dirac 得 μ'_C，其物理 Act'=Act\{q,l} 紧，且离 q,l 有正距。取公共 ρ 小于该距、rim 距、两孔不交及 §1 全几何裕度。删两个**实际开球**，获得 K_e^ρ,A_C^ρ、parent K_i^ρ=(H_i∩clB(p,3)) minus holes。每个剩余原 supported occurrence 的 whole comp 远离两孔，作为 trim component 不拆/不与别的原 comp 合，故 j_C 在对应 support copies 的 induced map bijective compact→Hausdorff homeomorphism。true μ'^ρ 使用 support-relative clopen 延拓，推回恰 μ'_C。

检查 same raw ν^ρ 的合法性而非“再开一套 charges”。旧单孔证明用固定 stabilized rim f_m，parent/edge quotient 的有限 clopen block test；真物理 rim 以及 sufficiently localized raw crossings 远离**两个**闭切，所有旧原子试验仍在原 rim 上，可直接细分成 doubly-trimmed compact block test；必要时进一步取同 sequence 的 stabilization，原稳定试验值不会变。紧度量零维 quotient 的 clopen algebra 可数（每个 clopen 可用有限基开集并表示），相应 mod2 有限测试可稳定化。按旧实际 raw localization，refined ν^ρ support 属 genuine refined rim-reaching components，仅 Q-type；refined charge 可能在 merge 时相消，不假设每个 refined live point 都原 live。原 clopen 的 pullback tests 与原 rim crossing tests 同值，给 π_*ν^ρ=ν。这些旧 lift 的前提是 rim/labels true、cut 远离 rim 与 retained support，而非只有一个洞或原 K_e merge-zero；两真孔不影响同 raw 论证。

定义 δ_e=∑ p'^ρ_* μ'^ρ_C+ν_e^ρ，逐相容 map 真 commute，原 EB plus removed singleton 直接给
    (π_e)_*δ_e = [e∈C_q] δ_{b_e(q)} + [e∈C_l] δ_{b_e(l)}.
若共享 e 的两个原 edge comp 实相同，右两 Dirac modulo2 真相消；没有预设 bc 不同，也未声称 μ' 是原 EB 的新解。

VB for all true parent clopens：每一个 actual μ'^ρ occurrence copy 在同一个 trimmed H_i comp 内，其 simple cycle 若使用 label i 正有两个 incident e，逐实际 parent clopen test 相同故偶消。ν^ρ 项按旧真实 raw block-lift、闭 rim loop 的 incident signed crossing parity，在任一个由有限 clopen 子分割表达的 parent block 进入/离开总偶。具体任取 ambient parent clopen，把它纳入 actual finite partition 再稳定同 raw；测试是该 finite partition 的 union，closed graph loop 顶点块 parity even。所有 rim crossing/local label-parent support 仍在真实 rim 邻域且避两 cuts，因此这一步不需 original modified EB、Dirac merge 或 AP；它关乎 rim closed loop，和孔数无关。遂
    ∑_{e∋i}(q^ρ_{e,i})_*δ_e=0
在真 Z_i^ρ 的全部 clopens。没有把“两个缺陷总奇偶”当 VB。

δ support⊂所有 transported μ' incidence support images 及 suppν^ρ 的紧有限并（若商点不在此并，ambient clopen 可隔离，所有 subtest zero），故每个 supported 真 trim comp 有物理 remaining Act'_e 或 refined live rim。它也必遇至少一 cut sphere。证明：若该原 K_e whole comp 完全缺两闭 cuts，原 compact component quotient 中可找含其的 clopen saturated block，实体完全避闭 cuts（闭 cuts 的商像紧，可分离），该 block 和 trim merge homeomorphic 且不含 removed hub incidence 图。原 merge 在所有该子试验0则 δ support 矛盾。否则原 whole comp 遇 cuts；如果有 open interior cut points，该 trim copy 是原连续体的真 proper closed subset 中一个 comp，boundary bumping 迫它遇此 subset 的相对边界（若不遇，用 compact quasi-component clopen 分离该 comp 与边界，得原 continuum 内非空 proper clopen，矛盾）；边界只能在某 cut sphere。若原 comp 只遇闭球边界，未改 whole comp 已遇 cut sphere。故 conclusion true，即便多 trim copies/两穴同原 edge。由 q/l 真实 local edge support 分别只四类型，δ_e outside 六种实际 edges 全无 support；ac,bd 只能触 q，ab,cd 只能触 l，bc/ad 可初步任侧。这是 support 全灭（不只是全荷总0）。

ad 两个 far 标签皆 obey §1 opposite-hub whole-side；故 supported trimmed ad comp 必唯一一侧 cut，且 same-hue far-parent 也不能双触。实际 cut-touch subsets 在 suppδ_ad 的 quotient 中为对应紧物理 intersections 的连续像，互不交且覆盖，relative clopen；分成真实荷 δ_ad^q,l，和为 δ_ad。原 b_ad(q),b_ad(l) 亦不同（整原 across-cut parent 约束，即使 anchor hub 或 equality）。任一原 K_ad comp 若 merge from q-side 支持则它 whole a/d parents 触 q-cut，已证弱外于 l disk，不能还触 l sphere 或含 l；l-side similarly。故两 support compact original merge images 不交，各避 opposite hub original vertex。用 ambient original clopen 分离两像（连同对应两个 hub Dirac tests），对原 merge identity 子测试合法分别得到
    π_*δ_ad^q=δ_{b_ad(q)},  π_*δ_ad^l=δ_{b_ad(l)}.
每个 totals1。其余非共享 q/l edges 的 direct merge totals1；shared bc total0，可以有非零 support。这些结论即便 original bc comp 同一也成立。

## 3. 真实联合 selected-parent comp quotient 的两个 odd 荷

令 S_e=suppδ_e，P_i=incident q_{e,i}^ρ(S_e) 并，T_i 为其 entire physical preimage（各真实 whole trimmed H_i parent），均紧。T=四标签 T_i 并紧，Z=Comp(T)。各 selected parent/edge 都是 N/T 中 connected subset，故 factor map g_i:P_i→Z 和 g_e:S_e→Z continuous（原物理紧→Hausdorff restricted quotient 常值纤维），且对 e 两端真实 parent map 同为 g_e。这没有把所有 unused original K_e 或 H_i 自动装入 T。

在 far a,d 的 P_i 中，触真 q-cut 与 l-cut 的 parent sets 互不交紧且覆盖，故相对 clopen。对某 W⊂Z clopen，在各 P_i 按 q/l 分侧 intersect g_i^{-1}(W)，延 ambient Z_i^ρ clopen 并用 VB：a 的 q-block 只见 ac、ad^q，l-block 只见 ab、ad^l；d 的 q-block 只见 bd、ad^q，l-block 只见 cd、ad^l（每 supported actual edge 所属 comp 的父含其真实触球点，反侧父不可同见）。故在一个 SAME genuine Z clopen algebra 上
    λ_q=barδ_ac=barδ_bd=barδ_ad^q,
    λ_l=barδ_ab=barδ_cd=barδ_ad^l,
二者总荷1。b/c 不做错误分侧，直接用整个 g_i^{-1}(W) 的 ambient 延伸 VB，因 b 的三 incident edge ab,bc,bd，c 的 ac,bc,cd，皆推出
    barδ_bc=λ_q+λ_l.
对任一 t∈suppλ_q，各 barδ 之 support⊂g_e(S_e) 紧，故 t 的真实 T comp 含实际 ac、bd、ad_q whole trimmed counterpart（各真 cut-touch、剩 Act' 或 refined rim）；l 三类同理。若 t∈suppλ_q 而不在 suppλ_l，在相对小 clopen 邻域 λ_l 皆零，故 t∈supp barδ_bc，确含真实 bc defect component。若 t 在两 supports 交集中，则**无**对应 bc 非零/零推论，因为真 clopen charges 可能抵消。这不是 2 个 parity totals 的抽象图回路，也未作假设 countable additivity。

## 4. 两中心角 lifts 的真实 full-parent slit、shared 近父闭覆盖及 local weights

### 4.1 individual slits 与另一孔 common slit

q-cut side: 在实际近 q 点，各标签对其两个真实 centers y1,y2 或 r1,r2 有相应 weak side，距两 centers 同时=1 的近 q 交点只有 q（另一个真交点远，取小 ρ），切球点 q≠z 必至少一个 strict。对该 true center，whole selected trimmed parent 为相应闭 unit-disk 内/外侧。整体还在 clB(q,1+ρ) 由 diam。固定 q-origin slit a:+y1,b:−y1,c:−r1,d:+r1。near slit 的正 ray (t>0) 距两个近角 unit centers >1，far slit 对 0<t≤1+ρ 距两个 unit centers <1（1+ρ<2cos pair angle sep），而其余 ray 点在 bound 外，q 自身 removed。故这四 actual slit 对每个相应 q-cut parent 都安全，包括接触两孔的 b/c 真父。l-cut side 类似，真实中心由 q,z_+ 或 q,z_- 给 angle 0 与 ∓ε，二圆近 l 的重合交点只有 l，至少 strict，且 Whole ≤1+ρ bound；slits far 指向 z_+−l(a) 或 z_-−l(d)，near 相反 (c,b)，同样真正远离所有对应 whole physical comps。

关于 q 的 l-side **common** slit 取从 q 背离 l 的射线。l-side 任何父 anchored l sphere，diam≤1 ⇒ 所有点到 l≤1+ρ。该 ray 参数 t>ρ 距 l=1+t>1+ρ 排；t<ρ 已去 open q cut；t=ρ 须单独核：若父为 l-side far a,d，整个父 weak exterior q-unit 盘，t=ρ<1 排；若 b,c，z 处 q 附近实际 near-support local condition 到 l≤1，反该 z 到 l=1+ρ，排。故所有 l-side 父（**也包括双触 near parents**）整份避该 common slit。关于 l 的 q-side common 背 q slit 由反向 same local/whole-parent 情形逐项相同，边界 t=ρ 不漏。没有误用只对某个 q-origin comp 成立的径向界。

关于 q：在每个 q-side parent 用其 label individual slit lift；在每个 l-side parent 使用同一个 common q-away-l lift。far 家族不重合；b,c 若某真 parent 同时触二球，两种 lifts 都在其整个 connected actual copy 有效。其 l-cut touch 的 q-angle 在 l−q 的正角邻域，l 位于两个 y/r 角之间，离各 near slit 有正角余量，故可在这小角邻域把 b/c 的 branch 与 common branch 取一致（具体 ranges 见下）。在整个该 connected parent，两真 lifts 之差连续 integer turns，因 touch 点差0故全一致。q/l touch 的父参数集合在 P_i 中均紧（T_i∩cut sphere 的 quotient image）；二者 entire physical unions 闭覆盖各 T_i。共同份实际 intersection 只能同一个真 parent（同标签 comp 不相交），上面已同值，故 closed finite paste 得实际 T_i 上连续 angle lift，**不要求两份 clopen** 或对共享 near 父任意切断。关于 l 反作：l-side individual、q-side common，近 b/c 在 q-cut touch 对齐 direction q−l，完全同理。两中心各 lift independent 真实构造。

任一 supported true e=ij whole edge comp 两 endpoint labels 的两 lifts 同一实际物理点表示角，差除2π连续整数，故在 connected edge comp 恒定；相应 compact support physical preimage 经 restricted quotient 降成 S_e 上连续 finite-valued weight ℓ_e^q/l（mod2 orientation irrelevant）。不需 edge path or finite graph。

### 4.2 q 局部角校准

旋 q 坐标 y1=angle0,r1=κ=π/3。真实 ρ cut directions v 的符号由 |ρv−center|²−1 给 dot thresholds ρ/2；令 ρ 小，limiting sectors 为 true signs：
    b cosθ≥0, a≤0; c cos(θ−κ)≥0, d≤0.
两两 intersect 得 bc [−π/6,π/2]，ac [π/2,5π/6]，ad [5π/6,3π/2]，bd [3π/2,11π/6] (mod2π)，均离 respective endpoint slits 正角 margin。真实小ρ sectors 在这些任意小 open enlargements（若不，units 紧取极限违 normalized dot signs），故局部 weight 恒定可直接读 lift。取 ranges a:(0,2π),d:(κ,2π+κ),b:(−π,π),c:(κ−π,κ+π)。在 l direction angle L−arg y1∈(0,κ) 小邻域，b,c 与以 l direction 为中心半圈的 common lift 同实值（可正规化）。bc 两者实角同，ac 两者均 same positive，ad 两者 same positive；bd 上 b negative,d positive 差一 turn。故
    ℓ_ac^q=0, ℓ_ad_q^q=0, ℓ_bd^q=1, ℓ_bc(q-touch)^q=0.
任何 l-touch true edge 的两个 parent 都有 common q lift（共享 near 在 whole parent 上已正确定义），故 q-weight0；尤其 bc 双触时得到两次一致的0，不需拆 bc support across holes。于是对任意 W⊂Z clopen，
    ∑_e⟨ℓ_e^q 1_{g_e^{-1}(W)},δ_e⟩=barδ_bd(W)=λ_q(W).
这一步是 actual geometric weights，没假借双孔 AP。

### 4.3 l 局部角校准

l-centric zero direction −u（q−l），正 J(−u)=−τ。真实 z_+−l angle−ε，z_−−l angle+ε；a far/c near 对两个 center directions0,−ε；b near/d far 对0,+ε。limiting ab 要 cosθ=0，检查 θ=π/2 时 cos(θ+ε)=−sinε≤0 满 a、cos(θ−ε)=sinε≥0 满 b，另 θ=3π/2 不行；cd 相反挑3π/2。bc all near 对3方向得到 [−π/2+ε,π/2−ε]；ad all far 得 [π/2+ε,3π/2−ε]。选择 ε>0 小固定再取 ρ 小（threshold compact-limit），各 sector 仍与其 two endpoint slits 有正 margin。取 lifts a:(−ε,2π−ε),d:(ε,2π+ε),b:(−π+ε,π+ε),c:(−π−ε,π−ε)。在 q−l 方向0邻域 near b,c 都与 common l lift 实值同。ab π/2 a,b same; cd 3π/2 c 取 negative, d positive 差一 turn；ad 两 positive同；bc near 区间 two same。故
    ℓ_ab^l=0, ℓ_cd^l=1, ℓ_ad_l^l=0, ℓ_bc(l-touch)^l=0.
所有 q-touch 边两 label parent 使用 common l lift，weight0（包括 shared bc）。因此 paired equation
    ∑⟨ℓ_e^l 1_{g_e^{-1}(W)},δ_e⟩=barδ_cd(W)=λ_l(W)
逐真实 clopen 成立。l 不是把 q 简单旋转换标签假设，确用了两个 reciprocal actual contacts ±ε 的 sector。两个中心 weights 真独立保留了不同 angle obstruction。

## 5. Theorem A：每个 odd charge support 的真实 enclosing comp

固定 z∈suppλ_q，其物理 T component C_z 紧连通，缺 q（在真 trim 外）。若 q 在 C_z complement 无界分量，则实际开补的该 component path-connected，可由 q 取避 C_z 的 path 至充分远处并接一条逃向 infinity 的 ray，整 path 可闭且与紧 C_z 正距离。取薄连通 open neighborhood of C_z 避该 path，填其 bounded holes（可取有限 disk/polygonal neighborhood 再作填洞，path 仍与 unbounded portion 相接，q 不会被填），得到避 q 的 simply connected neighborhood V、有真一个 argument lift。也可只要求 V 上真实连续 arg，本证明够用。compact T component quotient 选 clopen W⊂Z 含 z，使 whole physical preimage⊂V：Z 中 ρ(T\V) compact，z 不在，可分离。没有把 nonseparation 换成 C_z 中不存在某个 finite cycle。

任一 clopen W'⊂W，对所有实际 selected parent whose g_i ∈ W'，将其 chosen θ_i^q − θ_V 的整数 turns 当 s_i，其他 selected parents 置0。真 parent 全 copy 在相应 V 与 actual slit/共粘合 lift domain，差 continuous integer，comp 上常值；由 W' clopen 与 P_i compact 真实 factor 得 finite-valued locally constant on P_i。将其 finitely many relative clopen level sets 分别隔离并延为 ambient Z_i^ρ locally constant finite function，余处0。对于任意 supported e，两个 actual endpoints 在同 W' block 或都不在；在内 s_i−s_j 正是 ℓ_e^q，因 same physical point θ_V 相消；在外同为0。VB 对这些真 finite clopen level tests 分别配对求和（F₂ signs don’t matter），得上段 q weighted equation 左值0，即 λ_q(W')=0。W 下**every** clopen subtest 真为0 与 z∈support 矛盾。故 C_z 真 separates q from infinity。对 λ_l 用另一中心的实 lifts/weight identity 完全同一论证。若同真实 comp 支持两荷，它同时分别围 q 和 l（不要求同一个 bounded complementary domain）。没有对 singleton nonclopen 强行赋 parity1，也没有从 topological comp enclosure 直接推实际 embedded finite loop。

## 6. 真 bc traps、第三 Act source、共同六槽与 b/c father identities

所有 δ_bc support 必有 q 或 l actual cut touch。q touch 的原统一 K_q trap 是每一连通 H_b∩H_c subset 碰小 q 球即整在 K_q，这不要求原 comp 含 q；trim actual bc comp 满足。l touch 处 z sufficiently close l 有实际 |z−y0|<1, |z−r0|<1（l 本身 strict）。y0 真 H_b、r0 真 H_c，故 entire bc connected comp weak inside 两旧 source disks。又由 §1 opposite-hub full-parent extension，b/c 近色触 l 后 whole weak inside clB(q,1)，不是只在 l-cut local point side。故这整个 bc comp ⊂exact R0⊂intD。两情形共 K_* = K_q∪R0 compact strictly intD，任何 true δ_bc comp 根本没有 actual refined live rim (即使 e 属 Q 或原 rim charge 合并相消)，所以前述 support incidence 必来自实际剩余 Act'_bc 在 K_*，而 Act' 去掉两个 hubs，是真**第三**物理点（并不自动新 C4 或新 hub）。无这样的 third Act 则 δ_bc=0 all clopens，因此 `barδ_bc=λ_q+λ_l` 给 λ_q=λ_l=λ, λ(Z)=1。

在后一情况 λ 的每个实际 support comp 同时支持 q/l 两充荷族，Theorem A 真包围两个；其物理整-copy 含 q slots ac,bd,ad^q 与 l slots ab,cd,ad^l，共六种实际 support branch。每个真实 branch 有另剩 Act'/refined live rim（bc 不在其中）；ad slots 真互异 far parents/trim comps，没声称六 remote sites pairwise distinct。T 从 δ-supported parents 构造而不是把 unused bc edge 或全真实 separator 装入，故若 δ_bc=0，六臂共同配置并非靠直接选中那个 original （可能无荷）bc link 两端连接；当然某些 T_i 点由于 geometry 可能同 unused edge 相交，也不需要排除那些点。结论是未选 bc edge support 的 real connected union，不是 simple loop。

严格区分固定 K_q 与极限 R0：只有旧实际 accumulation-source pairs 可随意趋同一 y0/r0 时才能令 q trap 在任意给定 exact compact R0 邻域（旧闭盘扰动取极限的严格证明）。取这样的配置和两 cuts 趋0，若 δ_bc 非零 arbitrarily fine 则选真实 Act'_bc∈K_q∪R0 的点，Act'_bc compact（q,l 在实际 Act 中孤立）取极限得其在 exact R0。若 exact R0 没其它实际 Act_bc，则与 compact Act'_bc 正距，可令 q trap 的邻域在这个间隔内，且 l trap 始终 exact R0，于是足够细 choices δ_bc=0。固定 prechosen pairs 没这逼近信息时只能 K_* 版本，作者没有错称每个有限 q-cut 在 R0。另须注意实际 q/l 固定、同 A/raw，随 refined cuts 的 ν 选择 may vary，但 Act' 原 support 不依这些 trim refinements；用于极限的 third Act 确是原物理 support 集，非移动问题。

(6.1) 真 b/c **各自 parent quotient** identity：δ_bc=0 后，b 的 only incident residual bd、ab 两类型，VB 给 push same，c 则 ac、cd same，各 totals1。非零共荷的 support 在两个 genuine compact support images 交集中。故每一相应支持 parent comp 实际含两 q/l branch copy，并因此在真 trimmed H_b 或 H_c whole comp 中触两个 cut spheres。没有把 b,c 父识别为另一种色或同物理 comp，只至少各有一个同色 genuine near parent 通，两者都是在双 open holes 外。若 arbitrarily small cuts 维持此情形，从非空 support 取一 b comp sequence，紧 bounded H_b 内 Hausdorff subseq → compact connected set，真实触 sphere 的点趋 q/l，于是极限含 q,l，由 maximal connectedness 原 whole H_b comp through q equals through l；c 同理（c 可已从真实 T 有相应身份）。这是**实际 connected parent limits** 给等式，不是活点积聚的辨认。固定正 ρ 的双触还不足以仅凭趋近宣称 global hub parents 同一，正文说趋0条件正确。

## 7. 文字边界与审查总评

§7 建议把关于 support coincident/equal charges 的末总结改为：“共同 support 的每一实际 comp 真围两 hubs；若 δ_bc=0 则两荷相等且每个 support comp 同时含六个真分支槽。反之即便 λ_q=λ_l，也只知 `barδ_bc=0`；actual δ_bc 可能经 T component quotient 抵消而非自己为零。”相同支持集一般不足以等荷（可有不同 finite-additive clopen values）。作者 §4/6 正式陈述已区分，故这只为阻止末总结被逆读，不需改主证明。若一荷在某 comp 支持而另一不支持，`barδ_bc=λ_q+λ_l` 确逼该 comp 另有 actual bc defect 及第三 protected-interior active incidence；未说其不围另一 hub，也未推 well-founded 全局增殖。

旧 source/whole-parent/contact geometry 与新真双孔荷 coherent。两孔 selected union T 是真实 full trimmed H_i parent comps，大量实际几何点可无 edge/act；只有真正 δ-supported branch copy 保证 charge 与 incidence。故这不是 finite graph path/loop 论证，也没有用 arbitrary infinite forest cancellation。M 端点积聚、其它远程/rim 与 common double enclosure 仍可能；不把共同包围说成终局矛盾。这是精确的局部 shared-fan q,l paired-winding advance，**全平面结论未定**。

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

