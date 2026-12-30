# 独立 Geometry Cold2：纯 apex 原 D 内三孔、有限真缺陷、Reuleaux 增生与共三围

**判定：Theorems A/B/C、Lemma A 和 §§1–8 主数学证明 PASS。** 审阅 `pure-apex-triple-puncture-finite-defects-reuleaux-proliferation.md`（29,295 B/117 行），独立逐条重建；只使用作者稿和必要的此前已审原始理论，不读本稿其它评审或作者回复。没有发现需修改的数学缺口。条件严格为 genuine reciprocal q,l plus **纯等边 apex z∈原同一 intD**。没有将任意外部 apex 当第三 compulsory hub，未推一般平面六染色结论。

## 1. 三个原实际孤立 compulsory hubs 与真 Reuleaux body

沿用 `double-puncture-reciprocal-hubs-paired-winding-near-edge-cancellation.md` 的 exact same-raw trim/merge/VB/AP，以及 `equilateral-apex-obstruction-double-winding-dirac-collapse.md` 的 all-support opposite-center bounds、pure apex local actual edges、compulsory AP 与外邻额外色。原 q=0,l=u=x_L 真实 unit-separated isolated C4 hubs，a,b,c,d 原支持全有 h,k 全缺；Γ_q=AC,BC,BD,AD，Γ_l=AB,BC,CD,AD。此稿另外假设 z=R_{±κ}u pure 且**严格**在 original intD；真实 Γ_z=AB,AC,BD,CD（AD/BC 的 normalized overlap 缺边在前稿独立证明），实际几何 cyclic isolation 及 same-raw compulsory 真由原非活点 cut AP（若非 active，四唯一 cut touches 导致零缺陷，违 odd AP）成立。三个各自有 unique C4 标签；每个纯 hub uncovered（到另 old four-support hub 单位距离，h/k 缺，旧4均不可 U）。原 Act 允许有其它无穷活点。各 hub 由几何孤立和强制活性得到 actual support-relative isolated singleton 的 Dirac1 限制；绝不从一般 finite-additive F₂ 荷的“支撑在该点”就赋任意点质量。

继续使用 original H_i、U_i=int H_i、实际 essential S_i、同一个 pure selection A、真实 Λ_e（仅 Λ_ij⊂H_i∩H_j，不取逆），actual H_i 连通集相对于任何真 H_i 点不能严格跨 unit-distance1、diam≤1；original K 存在且 X⊂K。所有 EB 仍在原受保护 p,J/Q,D=cl B(p,1) 与一份固定 raw f_m/stabilized ν_e。此稿 R_3 与旧 source trap R_0 **不是同一个**：
    R3=clB(q,1)∩clB(l,1)∩clB(z,1).
三圆心真等边 side1，旧 Reuleaux proof 由三段边界短弧的 support widths=1 得 diameter1；也可直接用三边各长κ=π/3的单位圆弧、其径向方向区间及反区间覆盖全圆验证。因 q,l,z 全严格 inside D，p 到三圆心皆<1，故 p∈intR3。若某 x∈R3 到 p=1，则微移 p 向背 x 且留 intR3 得一条 >1 弦，违反 diameter≤1。R3 紧，故 R3⊂intD 有正 margin。此 strict original interior trap 不靠一条边是否含 J label，也不靠把 p 移到新盘。若 z 在原 rim 或 outside 或 extra-bearing，此三孔论证不能无条件实施。

## 2. 六真边的双 hub ends、第三圆和 minor/major 方向

核对 actual graph 三行（每个 type 正出现于两个 hubs）：
    q: AC BC BD AD
    l: AB BC CD AD
    z: AB AC BD CD.
在缺该 type 的第三 hub 有真实开邻域缺 Λ_e，故其 sufficiently small cut sphere 无该 e，非“标签没活就不在 edge”。

整个真实 global component 在第三圆不是仅局部弱约束：对某一对 incident labels，在第三纯 hub 有 actual same-color ray witnesses，relative to either endpoint 一个 near、另一个 far；这些给 endpoint 邻域所有原 H_i weak side of disk centered third。对任何 actual whole H_i connected parent passing near endpoint，若 anchor strict，直接用 third∈H_i 与 weak sign；若 anchor equality，取 third 处同色 genuine pure-ray points 任意接近，固定方向对 anchor−third 的 strict dot (near/far) 在小邻域稳定；这些点令 anchor 距严格一侧，weak sign 推 entire parent 对各 true point weak 侧，再趋 third。于是 whole e component 位于两个 opposed closed sides 的交即第三 S(w,1)；不用 local shape 假设 distant parent 路径或等于 third's own parent。以下 local sides 还逐真 geometry 核对。

**z=z+**。坐标 q=0,l=u=(1,0) 水平，z+=(1/2,√3/2)。
- q,l share BC/AD，center z。前纯-apex proof 的 S(z) minor q→l tangent at q angle−π/6 relative horizontal u；真实 q source y_j angle 老 θ_j，与 L strict θ_j<L<θ_j+κ。切向与 y_j/r_j 的 dots 均严格正，排 a,d的 weak-far constraints，故在真实 S(z)-minor side 只 b,c；对侧 tangent dots 负排 b,c只 a,d。两侧各 label 支持 z，单位距之上无 actual U ⇒ uncovered exact2 actual BC/AD。at l 向 q 的 minor tangent strict inward S(q)，旧 a,d 外 b,c 内，故同 local BC toward、AD away。前稿已证 whole S(z) local pair arc，不是 actual support intersection alone。
- q,z+ share AC/BD，center l。S(l) at q toward z+ tangent +τ=Ju，通过 q genuine reciprocal arcs（因为 l 两对标签真支持）。q actual y_j 的 dot 与 +τ 为负、r_j 为正，排 b,d，剩 a,c；−τ 排 a,c，剩 b,d。到 l 单位，two labels no U、finite cover forcing uncovered exact2 true AC or BD。At z+ apex table (q,l) a=I,O; b=O,O;c=I,I;d=O,I，在 S(l) 向 q 的 strict inside-q side 恰 a,c，反向 strict outside-q side b,d。这些是 literal minor vs complementary tangent，非假说 global reflection。
- l,z+ share CD/AB，center q。at l 原 true T right-facing CD、B left-facing AB，且原 opposite bounds/local unique-label 边已证实际局部 circular arcs。z+ S(q) toward l 属 inside-l side，恰 c,d；另一侧 a,b。
故 minor={BC(q,l),AC(q,z),CD(l,z)}，major={AD(q,l),BD(q,z),AB(l,z)}。

**z=z−**。上文实际 radial table 改为 a=O,I;b=I,I;c=O,O;d=I,O（q,l依序）。Relative direction q→z− on S(l) tangent −τ，q 的真实 local side 为 BD；z− at S(l) inside-q 同 b,d；outside-q a,c。l→z− on S(q) 左侧 B=AB，z− inside-l 同 a,b，另一侧 c,d。BC(q,l) 仍 minor，因为 q toward l 的 tangent +π/6，true angle L−θ_j∈(0,κ)，与两 old center vectors dot 严格正；l toward q 依然 strict inward。故 minor={BC(q,l),BD(q,z),AB(l,z)}，major={AD(q,l),AC(q,z),CD(l,z)}。非从 z+ 给任意 global symmetry 转移 A，确用原 actual q/l arcs 与 z− table。

每个上述 local S(w) 短侧都是一段 literal actual edge arc；局部其它 side 是对应另外 edge，off-circle pair 由 opposed disk bounds 排除；第三 hue pair 真实 opposite缺边且 h,k absent open neighborhoods。每 hub 足够小的 true round cut sphere（均在原 intD）与它的每个4 true local edge **恰一物理点**：短弧距该 hub 的 chord length strictly monotone，且无第二 local piece。这些 exact single cut points 是后续有限 support 的依据，不将 global comps 假设为可路径遍历的有限图。

## 3. Saturation、至少四对必 split 及所有 minor actual rim traps

任何 actual global e comp 含其两真实 unit-separated hubs，已证在 unit circle centered 第三 hub；它 compact connected、diam≤1，故为 short closed circle interval（非 full circle，选择缺点 lift；若角 span>κ 就含某角差在(κ,π] 则 chord>1），包含两端时必须恰饱和 minor short arc，长度 angle κ，无长绕 arc 或额外延伸。Major at both ends local direction 为 opposite side，故三 major pairs **必 split original comp**。此外 z+ 的 CD(l,z+) 由 original GLOBAL T=x([L,R]) strict width R−L<κ，z+ angle L+κ 不在 T；z− 的 AB(l,z−) 由 original GLOBAL B=x([M,L])、β<M<L≤α+κ ⇒ L−M<κ，z− angle L−κ 不在 B。这两必 split 不是因 D 裁掉某一端（依据原 global component）。故三个 minor 中至少一个 split、余两可 common or split，k∈{1,2,3}。没有先假定 optional ones common 来得一般计数。

Lemma A 的新 R3 trap 验全部 six minor ends。对于 one minor label pair x,y with third w，actual comp through x 由 diam inside clB(x,1)，由 §2 在 S(w,1)。再须 inside clB(y,1)：真实 reciprocal signs 给 indicated labels 在 y 的 pure ray toward x strict closer（thus same-color actual small points within H_i parent containing y；且反向 at x toward y 同 near sign）。若 comp anchor x 与 y 等距1，用这些 tiny actual rays 在 y 产生 strict near to x，weak sign 令 whole H_i-connected comp through x within their unit disks，limit to y 令整个 e comp inside clB(y,1)。各具体 near pair:
- BC(q,l)，原 q,l 向对方 b,c near，旧 q/l strict lower；
- z+ AC(q,z+)：q rays toward z+ a,c positive，z+ pure rays toward q (table I relative q) a,c near；
- z+ CD(l,z+)：l rays toward z+ c,d positive，z+ pure toward l c,d near (both I)；
- z− BD(q,z−)：q rays toward z− b,d positive，z− pure q-column b,d near；
- z− AB(l,z−)：l rays toward z− a,b positive，z− pure l-column a,b near。
每组在实际 table/sector 有严格 open directions，而非仅由二端共同支持该 pair。由此 actual whole **global** minor comp⊂R3∩S(w,1)。该交恰 connecting x,y 的 closed minor arc：on S(w) membership clB(x),clB(y) 分别要求 angle distance to respective radial unit direction ≤κ，二 radial directions separated κ，两短区间 intersection 只间隔内的 κ-arc；不会第二个绕行区间（总半宽仅60deg）。三边 boundary arcs strict interiors 不交，只在 q,l,z meet。由于 R3 compact strictly original intD，这些 global comps 和实际 K_e=D∩Λ_e component 一致，任意 corresponding trim comp 都不可能 live refined rim（与 e∈J 无关）。这个 trap 比老双孔 q trap K_q 与 l trap R0 另有新 R3，不能替换成未经证明的 generic major trap。

Major global comp through x 仍 true S(w) interval diam≤1；因为从 x local 只能 opposite tangent，无法向 minor 直接延伸（x 邻域 true local side 已证明），若绕另一方向抵达 strict minor arc，必包含过长 circle portion/另一 hub，diam≤1 排。因此在 R3 的唯一可能位置为 x 本身（R3 与该 S(w) 交仅 minor short arc）。故所有非 anchor major physical points 在 R3 外，可能在 rim 或 outside D，未对 major 假设 rim-free。

## 4. Same-raw triple trim：support 真有限、exact 0/Dirac

删除三实际孤立 singleton C4 荷，得 μ' 及 compact actual Act'=Act\{q,l,z}。取公共 ρ 足够小，使三个 closed cuts 不交、inside intD、避 Act'/rim，local geometry 覆盖全部 spheres。实际删三个 open balls，K_e^ρ,A_C^ρ,Y_e^ρ,X_C^ρ 和 parent spaces 为原 K/H 的真实 compact trims，induced mergers π_e,j_C。Remaining supported whole actual occurrence comp copies 全远离 cuts，trim 对它们不拆也不合；j_C restricted supports 为 compact-Hausdorff homeomorphism，transport μ'_C using true support-relative clopen extensions。旧 single/double puncture 的 same raw rim f_m further stabilization 用原 physical rim neighborhoods 远离切球，有限 compatible block partitions 可 refine simultaneously，故真 ν_e^ρ 实 rim incidence 且推回原 ν_e；further refinement 的 live rim 可以在 merge 相消，不借不同 raw/new selector。

定义 true δ_e=∑ p'^ρ_* μ_C'^ρ+ν_e^ρ。Commuting actual inclusion/merge maps 和原 EB plus removed three Diracs 得
    π_*δ_e=Dirac_{b_e(x)}+Dirac_{b_e(y)}
for six old types，每个在前述两个 true hubs；其余0。Same original vertex 的 Diracs modulo2 相消，不预设 split，也不声称 modified μ' 独自解 original EB。Actual support⊂remaining true Act'_e incidence images ∪ refined live rim support images 的紧有限并；其外 ambient clopen tests all0。每 supported true trim comp 必触至少一实际 cut sphere：若 original comp 整避三闭 cuts，原 quotient clopen saturated block 可分离此 comp 与 cuts 的 compact image，unchanged block merge homeomorphic 且原 merge zero on every subtest，矛盾；otherwise 若有 open cut interior，actual connected original comp 的 proper closed trimmed subset 的任一 component 由 compact boundary-bumping 必遇相对 boundary（只在某 cut sphere）；若只触 closed boundary，unchanged comp 已触。这个通用 proof 对3个不交 holes 同样成立，不需 prior μ finite。每支持 comp 因而真实至少一 physical remaining Act'/rim incidence 与 sphere touch，同旧单/双孔接口。

由 §2 唯一实际 points，小三 spheres 上每 old e 仅在其两 hubs 各有1点，第三缺该 e、无额外色 true edges，故 other e empty δ support（不只是 sum0）；每 old e 支持至多2 actual trimmed quotient vertices through their two points。Common case 仅 minor，原 global arc exact κ saturation、整在 R3⊂intD，第三 hub 是其 center，距离1，第三 tiny cut 完全不影响。删两个 endpoints 处的小开球只留下一个 nonempty genuine connected middle interval（chord distance 单调、小 cut disjoint），含两真实 cut points。因此 entire possible δ support 仅这个 trim vertex，original merger RHS Diracs same cancel ⇒ total0 ⇒ δ_e identically zero（任意其他活动沿该 arc 不会改变这一 finite-additive argument）。Split case 两 spheres respective true point 由 local edge arcs 与相应 hub 连接在原原 comp 中，故它们的 actual mergers 分别是真 distinct original vertices（major global may have clipping but global difference ⇒ same D comp difference；minor inside R3 无 clipping）。最多两个 trim vertices，在原 ambient 以 clopen 分离两个原 vertex 测试 (4.1) 分别值1，迫 δ_e 真 sum of two genuine Dirac1。无任意非clopen fiber evaluation，singleton support relative clopen 值由其 support 定义，compactness 正常。由三 major split 与 k minors split，exact slots number 2(3+k)=8,10,12。有限 support 为 δ 的新推论，未推 original μ,ν finite。

## 5. Theorem A/B 实际 sites 计数及 exterior palette 例外

每 split minor 的两 actual δ-support comps 各含剩余 real Act'_e 或 live refined rim。Lemma A 整 original/trim comp trapped R3⊂intD，故不可能任何 refined live rim support。每 pair 必两 truly different physical active sites，因为两原 components distinct；均 Act' 所以异于 removed q,l,z；位于该 arc strict interior，且不同 minor 的三 strict arcs disjoint。故至少 2k pairwise different new physical Act interior D on R3 boundary，再加三个 hubs =5,7,9。不是数同一 site 多个 tags，不推这些新 sites 自己 isolated 或 same old palette，可能 high/extra 或其他无穷结构。

Exterior：major e 若有真实 J endpoint，所有 live refined ν_e^ρ absent by old raw Q-only interface，故两 true defect slots 必 each remaining Act'_e；同 pair distinct global comps ⇒ sites physically different；by §3 each strict nonanchor point outside R3。Major comps 也许达到原 rim，故这些 exterior remaining Act 保证在 original D（可 rim，不强断言 original intD），非另 protected disk。

跨 major types 的可能重合查真 supporting unit circles：
- AD circle center z，另外两个 major columns 的 centers q,l。S(z)∩S(l) = {q,z+u}；S(z)∩S(q)={l,z−u}（双 equilateral algebra，适 z±）。q/l removed。前 pure apex Lemma D 证明这两个 exterior neighbors h/k 至少一且 **H_b,H_c** absent，不只是无真边；而 z+ 的其他 majors AB,BD 都用 b，z− 的 AC,CD 都用 c。所以 AD 的两 counted sites 不能与任一其它 major 对的 counted site overlap。没有依赖 original parents 已知 disjoint。
- 两非 AD major circles 是 S(q) 与 S(l)，交恰 z_±；当前 pure z removed、对面 apex 可能唯一 overlap，最多1。没有擅排 opposite apex 的 b 或 c 支持。
major label triangle z+ {a,b,d}, z−{a,c,d}，j=实际 J 与该3 label set 的交数。j=0 时无本证 exterior guarantee，恰 J 为缺那个 old hue + h,k（所有六 hue distinct，J triple），不假设该 exceptional palette impossible。j=1 时两边 J-incident；若唯一是 a/d，AD+另一个各2且跨 overlap 排光，≥4；若唯一 b(z+) 或 c(z−)，两非AD共4，最多一个 overlap ⇒≥3。j≥2 时三个 major 各2，共6，AD 不重，other two 至多1，故≥5。所有 exterior sites outside R3 与前 2k on strict boundary 不交、可加。这些是 conditional lower bounds 3/4/5，不给 all-Q major forced active count，不否认 Q live rim，未从第三实际 Act 自动生成新 compulsory hub。

## 6. 真 finite parent graph、各 AP 及 localized enclosure

取 P_i 为所有实际 δ-support vertices 经 genuine trim H_i comp maps 的像，按 §4 有至多12 个 edge support，所以 parent vertex set finite。每个 indexed true δ-support comp 作一条 graph edge，endpoint 是 (label i, 其真正 trimmed H_i component)。Graph 可有 multiple edges。一个 graph connected component 的 entire physical parent union 是 compact connected：树方式 finite append neighboring compact connected parents，adjacency 由共同的一条实际非空 whole edge comp 作 witness。没有说每个 graph component 是 total physical union 的 topological component；两个不同 graph components 的物理 copies 可由 silent support touch 等相交，这不影响按真 graph incidence 划分的荷计数。

检查 VB：μ'^ρ supported cycle 本来真 whole copy 没被任何孔剪开，若用 i，两条 incident actual edge inclusion 都 map 到同一个 genuine parent component，于每个 ambient parent clopen test 偶消。Refined ν^ρ 来自同一 closed raw rim graph lift，finite clopen parent test 兼容细分，原实际 rim 远离所有3 cuts，closed loop 的 label-parent incidence parity even。故 true VB on all ambient parent-clopen tests（不从 merge=0 推得）。现在 finite true support，给任意选中 parent vertex 可用 ambient clopen 区分其它有限不同 comp indices，VB 表示它的实际 graph degree even。每出现 vertex 非零 even度，不能拿实际物理 co-support intersection 新添 graph edge 或识别不同 comp。

对每 x∈{q,l,z}，须单独证明 old AP around x，而不是简单“三个穴奇所以 AP odd”。所有 three actual hubs uncovered；任一 compact connected trimmed H_i parent missing x，由原 original H_i safe-fill（bounded complementary holes⊂U_i），不可能 enclose uncovered x。因此真实 continuous argument lift about x 在该 whole parent 的 open angle neighborhood 存在：q-to-infinity path 类比，thin neighborhood fill bounded holes，保 x 不在。Compact component quotient 可作 compatible finite clopen block partitions whose true physical copies 在这些 open domains 中（selected finite vertices 已够作局部，raw rim 分割进一步 refine）；对应每 label 角 branch 在 true edge comp 两 endpoint difference modulo full turn 给 finite-valued locally constant weight。Remaining μ' cycle contribution 因 all labels 在同 actual point/parent 的 lift 差绕 cycle telescopes。原 raw rim unchanged physical S，x strictly inside original D，故其 argument winding degree1；true rim graph lift of SAME raw 的 crossing parity，按旧 actual angular proof 给 ∑ ν^ρ-weight odd。其 valid 条件是 actual rim/label support localization、holes all avoid rim/support，和孔数、是否 removed hub active 无关，进一步稳定同 raw subsequence 同时容纳三个中心有限测试也不更改旧数据。故对每 x 真 equation ∑_e⟨ℓ_e^x,δ_e⟩=1 不依赖 merge-zero，不擅用旧 double-cut 已算权重。

按 finite real graph component G 聚合这些 signed weights mod2 为 w_x(G)，所有 δ support edges 皆 coefficient1，有限总和合法。若其物理 compact connected C_G 不 separates x from infinity（x 在 true holes 外于 union），找实际 open common argument domain V containing C_G and missing x：在 unbounded complement 取从 x 至远处、接向外 ray 的实际避 C_G path（compact 有正距），薄连通 open neighborhood fill bounded holes，保 path 不被截；可得 simply connected open domain 或至少 real argument branch。每个 genuine connected parent assigned θ_i^x−common θ_V 为 continuous integer turns hence constant on whole parent copy。On actual graph edge exactly same physical point in two parents, difference of constants equals graph edge weight. Sum over finite G gives ∑ parent const×actual degree=0 by even degrees。故 if C_G not encloses x then w_x(G)=0，反之 odd ⇒ genuinely encloses x。没有把 abstract graph cycle 直接当 spatial Jordan loop；finite graph connectedness只提供 physical connected union 和 parity telescope。不同 graph comps physical unions intersect 亦不影响这个 single union conditional implication。来自 whole AP=1，至少一个 graph comp has odd about each x，不先验同一个。

## 7. Theorem C：两 optional common 时 exact 8 graph edges 和真实长六边

k=1 情形（两个未强制 split 的 minor 都 common），§4 exact8 actual δ slots。作者分两 orientation 用实际纯 ray table 证明下列 far-both whole-parent isolation，必须对 trimmed parents，即使与原 global parent relationship 不同亦成立。真正 weak-side extension from any cut-touch 已在 §2 前核对：strict anchor use opposite hub, equality use actual nearby pure rays with stable sign；far relative to both other hubs ⇒整个父 outside 两 unit disks，ρ<1 使其不能碰其他两 tiny cut spheres。于是 corresponding incidence vertex 不可能拥有另 hub 的同 label edge。

**z+**: common BC(q,l),AC(q,z); split minor CD(l,z); major AD(q,l),BD(q,z),AB(l,z). Slots:
    q: AD_q,BD_q
    l: AB_l,AD_l,CD_l
    z: AB_z,BD_z,CD_z.
真实 relative near/far table 验 far-both：
- d at q: old q/l far a,d，而 relative z+ far b,d，故 d far both;
- a at l: old l/q far a,d，relative z+ far a,b，a far both;
- b at z+: apex table b O/O，far both.
因此实际 d_q parent degrees only from two q d-slots AD_q & BD_q；even degree 迫同一个真 trimmed d parent (若不同各degree1)。同理 a_l pairs AB_l,AD_l；b_z pairs AB_z,BD_z。其它 a-slots AD_q 与 AB_z 是**全体剩下两个**，不能入 isolated a_l，故 even degree 真同一 other a parent；b-slots BD_q 与 AB_l 同理；c-slots only CD_l,CD_z 真同 parent。d remainder 允许其它配对/identification，不需猜。

上述真父配对已强制连通 long 6 distinct edges:
    d-end(AD_l) — AD_l — a_l — AB_l —
    b_shared(q,l) — BD_q — d_q — AD_q —
    a_shared(q,z) — AB_z — b_z — BD_z — d-end(BD_z).
Internal/end vertices possible additional identifications but all six edges in single **actual parent graph component**。两只剩 slots CD_l,CD_z 由于 c_shared，形成短2-edge connected graph path；或接 long（through d identifications），或独立，别无其它 graph comps。若 short separate，actual even degree 强 d-end of CD_l equals d-end of CD_z（否则各degree1），于是两个实际 c,d trimmed parents 各自真实 touch **both l,z cut spheres**。这些 c,d labels 在 l,z 相互皆 near（该 CD minor 已由真实 signs 证明），故 whole connected copies 同时 weak inside disks l,z，包括 cut anchor equality 用实际 pure-ray limiting argument 而非取局部小 x 代替整 C。Short physical union ⊂ clB(l,1)∩clB(z,1)。q 在这两 unit circles，取从 l 背离 l 的 q ray (q+t(q−l),t>0) 全在 l disk outside；q 本身 removed；该 ray 避 whole short union 到 infinity。l 在 S(z,1)，从 z 指向 l 外延同理；z 在 S(l,1) 亦同。故 short truly cannot enclose任何三 hubs，by §6 w_q=w_l=w_z=0。这个结论即便 short physical union 某处实际碰 long physical union 仍有效，因为 ray 必避 short 本身；不要求两个物理 components disjoint。若 short 属 long，则本图只有 long comp；若 separate，则 only long+short。由每个实际 hub AP=1, 必 long graph comp 的三 weights 各1，因而它的 genuine physical compact connected union 同时 separates q,l,z from infinity。未要求同一个 bounded complementary hole，亦未声称 simple loop/well-founded recurrence。

**z−**: common BC,BD；split minor AB(l,z)，major AD,AC,CD。Slots
    q: AC_q,AD_q
    l: AB_l,CD_l,AD_l
    z: AB_z,AC_z,CD_z.
实际 far-both signs：a 在 q 对 l far (a,d), 对 z− far (a,c)；d 在 l 对 q far(a,d), 对 z− far(c,d)；c 在 z− table O/O。故 a_q 真配 AC_q/AD_q，d_l 配 AD_l/CD_l，c_z 配 AC_z/CD_z。Remaining true pairs: c slots AC_q/CD_l；d slots AD_q/CD_z；b only AB_l/AB_z。强制 long sequence:
    a-end(AD_l) — AD_l — d_l — CD_l —
    c_shared(q,l) — AC_q — a_q — AD_q —
    d_shared(q,z) — CD_z — c_z — AC_z — a-end(AC_z).
两 short AB_l,AB_z via shared b；separate 时 a-ends 同一个 actual trimmed a parent，a,b genuine both near relative each l,z 对 AB minor，whole copies 同进 lens centered l,z。三个穴的 outward rays 同上，short parity全零，long 同时三 odd 并真实 triple enclosure。它是真 actual table mirror，不调用原 A/F symmetry。

因此 conditional k=1 即两 optional common，不仅 8 actual defects、2 additional strict minor boundary Act、及 palette-conditional exterior 3/4/5，且 existence one compact connected whole-parent union supporting all three puncture windings。不声称原 total Act finite、不需要把两 uncharged common minor arcs 当 graph transport edges；是否有 T 的某物理点恰落这些旧弧不是荷构造使用的 incidence。k>1 时更多不同 sites 已证，但不自动同一 graph comp triple enclosure（作者只保逐各 hub odd). Pure apex outside D 时不能 lower same raw 增第三 AP，旧双孔情况保留，extra-bearing apex 活性不推。

**终评。** True triple cut, exact six label types with two physical single-cut touches each, real common/split minor saturation, strict interior/exterior actual points counts, all three independently odd AP and conditional real long-carrier simultaneous enclosure 均通过。原第三/后续 Act sites 未必 isolated/pure/compulsory hub，不能自动递归，外部 J/Q rim 与 triple enclosure 仍 genuine residual。不存在 whole-plane conclusion。

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

