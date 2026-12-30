# 独立 arithmetic Cold1：strict exchange、dual tight sets、torsionful affine, density-five nonpositive reduction

**判定：§§1–6 全部 PASS（保留此前已审证明的确切接口与明示额外条件）。** 审阅 `strict-exchange-dual-tight-cores-torsion-affine-and-density-five-nonpositive-reduction.md`（33,067 B/144 行），独立逐条重推，未读本稿其他审查。无实质数学缺口。有一处建议显式澄清的已满足前提：§3 enlarging F' 吸收的是**完整**原 rational quotient line class，故 F' 仍是 full rational flat、所有新外 quotient vectors 非零，即使 new cut 只有 weak inequalities。后续 abstract affine 仍需此 nonloop 条件；不应只从 weak cut 推无环。整个证明已经通过选择 entire class 满足，无需增添额外假设。结论不解决整 hereditary δ≤5、整个 no-fullspan 残余或全平面。

## 1. Strict mixed cut 的真实单交换 Lemma A

固定 actual rational vector matroid ρ 与实际 residue vector matroid β 于同一 indexed E；假设每个非空 Y 的 ρ(Y)+β(Y)≥|Y|+1，全 E 等号。普通 union 覆盖 E 后，从 β-independent side 转移若干仍能增加 rational rank 的 marks，使 I basis，J 保独立；于是 |I|=q、|J|=β(E)−1。图的坐标取 **当前选定初始** true rational I basis、true β-independent J。由 J span 缺全 residual rank1，某个 x∈I 有 β(x) outside spanβ(J)，称 free。箭头 y→x 由初始 Q 坐标 a_x(y)≠0；非 free x→y 由初始 J 坐标 b_y(x)≠0。对任意 designated e∈J，reachable 若不含 free x，则 reachable 的 X⊂I,Y⊂J (含 e) 满所有 y 的 Q 支持在 X、所有 x 的 residue 支持在 Y。X/Y 自身各 independent，故 ρ(X∪Y)=|X|, β(X∪Y)=|Y|，非空 strict cut 矛盾。确有 reach-free path。

取到任一 free endpoint 的最短 path
    y₀=e, x₁,y₁,x₂,...,y_{k−1},x_k.
无重复顶点、中间 x_i 皆 nonfree；a_{x_i}(y_{i−1})≠0 对1≤i≤k，b_{y_i}(x_i)≠0 对 i<k。若 j>i，y_{i−1}→x_j 会跳过 path 中间段而严格更短，x_i→y_j 同理，因此
    a_{x_j}(y_{i−1})=0 (j>i);
    b_{y_j}(x_i)=0 (j>i).
这些零的**方向**非常重要，是原坐标，非想当然地交换过程不变。

倒序实际 swaps (x_k,y_{k−1}),...,(x_i,y_{i−1})。到 i 时此前移走了初 I 的 x_j,j>i。y_{i−1} 的初 Q expansion 根本没使用这些 x_j，余下初 I 标记仍在当前 I；故此 expansion 在现在 basis 仍真正成立（新插 y 的坐标0，因独立性唯一性），at x_i 非零，实际换入 y_{i−1} 成 basis。归纳建立 rational side。

β-side i=k 时 x_k 初 free，换入当然 independent。到 i<k 前当前 J 已移去 y_i,...,y_{k−1} 并插 x_{i+1},...,x_k。假设 x_i 的 β 在 current J-span。所有项除 x_k 都在初 J-span，x_i 也在，故 x_k 的系数必0。用初 J independent coordinate 观察缺失的 y_{i+1},...,y_{k−1} rows：x_i 在这些 row 上全0，由前述 shortestness。原 J 成员在缺失 rows 全0，只有 inserted x_{i+1}...x_{k−1} 可贡献。其矩阵按 row y_j, col x_h 排序，j>h 时 b_{y_j}(x_h)=0，故 upper triangular；j=h 的 b_{y_j}(x_j)≠0。可逆，逼这一整组 inserted coefficients=0；空块亦成立。余仅 initial J\{y_i,...,y_{k−1}}，但初 x_i 在缺 y_i 坐标非零，矛盾。故 x_i 在 current J-span 外（比仅在删 y_{i−1} 后 independent 更强），每一步 β 保独立。末 y₀ 真入 I。k=1 直接两基交换亦完全包含。

这是**指定某个 mark 能由一系列逐步合法 swaps 进入 basis**，不声称能连接任意两个 packing 状态或一般 matroid intersection exchange graph 全连通。前提 strict cut 保证路径；倒序三角证明依 genuine vector representation Q 与 residue field，而非套不适用的抽象路径增广规则。

## 2. Dual tight dependent sets 与一层 hereditary 改善

|E|=2q+a，所有 nonspanning ρ(Y)<q 满 Δ(Y)=|Y|−2ρ(Y)≤a−2。Dual rational matroid 的 rank formula ρ*(L)=|L|−q+ρ(E\L) 直接给 dual dependent iff original complement nonspanning，且
    Δ*(L)=|L|−2ρ*(L)=Δ(E\L)−a.
故所有 dependent dual sets Δ*≤−2。Original 达界 a−2 恰对应 dependent dual Δ*=−2。取这些 inclusion-maximal tight dependent L's。a>2 ⇒ Δ*(E)=−a<−2，所以 L 真 proper。

两不同 maximal tight-dependent sets L₁,L₂ 若交集至少两标记：交集若 dependent 则 Δ*≤−2；若 independent 则 Δ*=−|∩|≤−2。rank submodular⇒Δ* supermodular，故 union Δ*≥Δ*(L₁)+Δ*(L₂)−Δ*(∩)≥−2。Union 仍 dependent，≤−2，故恰 −2，和 distinct inclusion-maximal 矛盾（不可有一个包含另一个）。因此它们任意不同 pair 交≤1。这里没有对 independent singleton 硬用 nonspanning bound，也不需 dual field 代表。

任意 packing I,J，若 J 含 nonspanning Δ=a−2 的 subset Y，则 complement L=E\Y 是 dual tight dependent，含 I，且可扩至上述 maximal one；反过来某 maximal L 含 I 则 E\L⊂J 正是这类非张满 tight 原表。因此目标 exact 是 I 不在任何这类 maximal L 内。q≥3 时 I 至多被一个 maximal L 包含（其实 q≥2 已足够于唯一性）。若没有则已好；否则选 e∈E\L⊂J（L proper），由 Lemma A 得真实逐交换路径，直到终态含 e∉L。取**首次**使 I 不再包含于 L 的那个 swap，新的 I 保留上一步 q−1 个 L 标记，q−1≥2，故不能处在任何其它 maximal L'（交≤1），也不处原 L。于是停在合法 packing，成功同时避所有 tight 原 sublists，数量多少无关。不能在 q=2 直接沿用 q−1≥2，也不能把此当一次可无限迭代的消去近 tight sets 的证明。

对新 J，所有 nonspanning sublists integer Δ≤a−3；spanning sublists ∣Y∣−2q≤∣J∣−2q=(q+a)−2q=a−q≤a−3 true（|J| from basis size q）。故真正 hereditary Δ≤a−3，全子表包括 spanning 都已覆盖。d<0 时一层改善给 2−d，而非自动全 affine solve。

## 3. d=0,q≥3 完整排除；weak-cut enlargement 的无环核查

前置已审 `hereditary-density-four-W-fullspan-or-scalar-critical-flat.md` §2/3: arbitrary h 的 minimum non-W deficit gap，非张满 δ≤h−2、所有 proper δ<h（两有理商独立吸收及 surplus-one actual phase extension，q=1 case 也已核）；以及 exact actual G/2G mixed cut。设 D 真 minimum non-W，|D|=2R+5、no actual fullspan split。任一 inclusion-maximal F with m₂(F)>5，m₂(F)=6，F proper nonspan；strict cut (1) 使每 outside projection rational nonloop，等价 F full rational **flat**。q=R−r(F)>0、d=δ(F)≤3、a=5−d、|E|=2q+a，nonspanning bound (3) 用 δ(F∪Y)=d+Δ(Y)≤3 得。此前 genuine scalar 接口保证 F non-scalar 且含 δ3 sublist（非认定总 δ3）。此前 positive-core theorem d=1,2,3 已分别闭合。

当前 d=0,a=5,q≥3。设 P 是 E 中**完整**一条 rational quotient line class，c=|P|≥4。ρ(P)=1，(1)⇒β₂(P)≥c ⇒即 c、β-independent；(3)（q>1）⇒c≤5。令 F'=F∪P，原 rank 增1、ambient residue rank 增 c，故 m₂(F')=6+c−1−c=5。每个 superset F'∪Y 严格大于 F，原 maximality 保 m₂≤5，且 m₂(D)=5。因此 new contracted ranks 满弱 cut ρ'+β'≥|Y|，取全 E' 达等号。Union 给 partition 全 E'，移动 residue side 标记使 rational side basis，independent β' 保留。q'=q−1≥2，d'=c−2∈{2,3}。关键**nonloop**保证不由弱 cut 本身给出，而由 F 原 full rational flat 且 P 为整 quotient line class：若 j∈D\F' 在 V_F'，其旧 quotient image 在该 rank-one line，因已无旧零投影，j 必是同一 P 标记，矛盾。故 F' 自身 full rational flat，外部所有 actual projected vectors 非零。这一重要前提应显式写出，已经包含在作者 “entire” 的选择中。

逐项重核旧 `affine-nearzero-modthree-mixed-union-all-sparse-two-extras-and-density-five-positive-core-closure.md` 的 positive branches：d'=3 的独立残侧 J' 若 span q'，|J'|=q'+2 hence s=2, earlier arbitrary target A；否则每个 subset nonspanning original relative to F'，由 min-W original deficit gap 得 hereditary Δ≤0 ⇒ mod3 affine theorem。d'=2,q'≥2 时 |J'|=q'+3，spanning subset Δ≤3−q'≤1；nonspanning subset Δ≤3−d'=1，故 hereditary Δ≤1 ⇒ same universal theorem。两者仅需 actual nonloop projected complement、basis/residue packing、original min-W gap 与 actual double-band gluing；**没有**用新 strict cut（旧 d'=1 designated mark 和特殊 q'=1 才使用 strict 的强化）。F' proper ⇒ old W on F'，actual β'-independence 给真 half-row target，得到 full W D，矛盾。于是 d=0,q≥3 时全 E 每 line class ≤3。用 §2 选择 hereditary Δ(J)≤5−3=2 的 packing，且 no four parallel，旧 complete affine nearzero theorem 解真相对 target，W glue 矛盾。整个该 branch 闭合，不限 total ranks 或 initial missing dimension。

d<0 同样 a=5−d>5，§2 只给 hered Δ≤a−3=2−d≥3，不能调用度2 universal。若 q≥3 且某 entire line class c≥4−d，(3) 给 c≤5−d；同 rank/residue 计算 m₂(F')=5、d'=d+c−2∈{2,3}、q'≥2，full-flat nonloop 条件同上，弱 cut extension 矛盾。因此 line classes ≤3−d。两个界都是真必要 structural reduction，旧 abstract hered-density3 的7标记失败仍说明不得把它们当全部 nonpositive closure。

## 4. Separate actual prime-residue gap

对每 prime p≥3（和 actual mod-two packing 区分），在 G/pG 中 b_p(X)，m_p(D)=δ(D) 因 G 自由且 D 生成。设 proper core F true W，外 I rational independent mod V_F，J independent in actual G/(H_F+pG)。初任意 extend ψ_H，任一 j 的 p-step equally spaced orbit 至少一值在中央 closed C（长1/3≥1/p，p=3 边界闭合也允许）；任选这些 field values 由 J independent 同时赋给 whole ambient quotient 线性 functional，pullback 加 divided-by-p 到 circle。F phases **unchanged**，J all central；I 不必预设任何相位，所有新坏抬升第一坐标 mod V_F 独立，故可自由 parity1 并保持旧 actual W parity。此为 actual W-absorbing，不用 scalar 或 P⇒full 的逆箭头。

若 min non-W D 有某 proper m_p(X)≥m_p(D)，取 proper F 最大 m_p；对每 superset m_p≤m_p(F)，quotient weak cut 由差分，ordinary union 给吸收 partition，F W 逼 D W。故每一 proper X m_p(X)<m_p(D) 独立对每个 p≥3（不要求不同 primes 共有 basis），h5 时 m₃(X)≤4。这不是对 p=2 的另一个未经证明的 gap，也不将 residue-two 的实际 core 改选 p-core；下一节允许同一旧 F。

## 5. Torsionful affine feasibility 保留 literal target

### 5.1 Abstract Γ and minimum mixed excess

Γ finitely generated abelian、indexed generating marks g_i，**每个** rational image nonzero；允许 Γ torsion，但无 rational loops。r(X) actual Γ⊗Q rank，b₃(X) actual Γ/3Γ images，M(X)=|X|−r(X)−b₃(X)，不要误设 b₃(S)=r(S)：f.g. structure gives b≥r (b−r 等含3因子 cyclic torsion summand 数)。Offsets t_i，ψ actual Γ→T，安全 L closed nearzero。对子表 X 自身产生 subgroup Γ_X，自身 mod3 rank 映到 ambient residue rank 可下降不可上升（natural hom induced by inclusion，未必 injective）；故 M 的 hereditary upper bound 在限制子表后 **依然成立**，能选 inclusion-minimal true affine failure 并重算 intrinsic group。r(X) invariance 同实际 rational span，无 loop unchanged。

若 core H actual subgroup 可有 torsion，外 I rational independent 模 rational span H，任何 integer relation Σ I coeff 落 H 时 projected independence 迫 coeff 全0；H+ZI 仍是与 free subgroup 的真 direct sum（torsion H 不破坏）。预设 I after-offset0 并延 whole Γ；third-shift orbit at most one open forbidden，同 old actual mod3 functional on Γ/(H+3Γ) 给 J safety、保 H。故与 earlier exact mixed maximum proper F 同证明 M(X)<M(S) on all proper X of minimum failure，空集给 h=M(S)>0。Matroid union 最大总 independent |S|−max M=|S|−h=r+b，所以 disjoint I rational basis r、J true mod3 basis b，恰 h 个余项（未误用 2r）。

h=1 的原 nonzero form 两 list 交立即；若余 p zero 且其有理 I 坐标支持 nonzero residue x，则换 p/x 保两基，余 x nonzero；若否则 P 落 zero I span，zero I+p 的 rational relation rank1。当 actual subgroup 有 torsion，其 true relation lattice A (kernel of Z^marks→actual subgroup) 可能未 saturated，但**满秩**于 rational relation lattice（任何 rational integer zero-sum 在 Γ 中成 torsion，乘其有限 order 即真正零）。Offsets 定义在 A 的字面 target，可由 T 可除延到 rational-saturated lattice，再用 previous loopless rank1 affine interval solve；此给仍满足 A 所有原真方程的 after-offset phases，减原 offsets 得 actual character on actual subgroup（并非把 Γ 改成饱和集团）。其余 I 独立 modulo span zero part，actual direct extension 设 after-offset0，third-shifts 固定全部零，J 各择安全，矛盾。

h=2 取 I 使零 residue markers 数最大且 B complement actual mod3 spanning b+2。若外有零，旧 exchange 迫它的 every nonzero rational coordinate 在 zero I；故 all zero list relation rank≤2，目标在真 unsaturated lattice 延到 saturated 用 prior universal affine rank≤2 theorem （same genuine loopless rational proof，保留 Wang–Xue v1），解 literal actual rows、actual character，再扩其余 I。最多一个 nonzero extra，旧 intersection argument 解。故 B 无零。之前两 forbidden events binary-product cover 分类仅依真实 B rank b，有 b+2 marks，与 r 是否= b 无关；仍 C 为 rank1 parallel triple 或 rank2 plane all 4 distinct projective types、nullity2 且 outside coloops。rational exchange d↔x（若 x true residue nonzero）preserves actual B spanning & all nonzero；旧 C−d noncoloop remains，故 x 同 d residue type；zero x 在 span 明显。把 C 的 all rational I-support X 聚合，M(X⊔C)=|C|−b(C)=2，minimum gap 逼 X=I,C=B。于是 b=b(C)∈{1,2}，r≤b。因为 all g_i rational nonzero，r≥1。

若 r=1，则 |S|=r+b+2=4或5，全部 rationally parallel，保留其可能实际 affine failure。没有套 free-group “恰4” 于 b>r torsion。
唯一另 case r=b=2，|S|=6。由 group decomposition Γ 无 nontrivial 3-primary torsion（b=r）；可有 prime-to-3 torsion。两个 rationally parallel 元素实际生成 rank1 subgroup，其 torsion 也无3-primary（真 subgroup torsion⊂Γ torsion），故其 intrinsic /3 rank1，自然映 ambient 能降不能升 ⇒ 两 nonzero ambient residues 比例。四 B distinct projective types 因此是真 pairwise rationally nonparallel。两个 I basis marks 如有 nonzero residue 每个只能支持 B 中对应唯一 type；两非零总支持最多两项，若一个非零，另外至少三项在唯一 zero I 的 rational line，俱矛盾。故 I 两者 β=0。选 d∈B 不平行两 I directions。三者真 subgroup relation lattice rank1，actual generator n_x,n_y,m all nonzero（可非 primitive in saturation）；set d after-offset0，其它两 phase 闭 L interval image 长 2(||n_x||+||n_y||)/3≥4/3 覆盖 actual affine target，满足 generator 则所有真 rows。减 offsets，actual character extend Γ。第三移固定 I 且将 d 从0变0,±1/3 全安全。其余3 marks actual β normals nonzero、distinct projective types，每约束最多一个 forbidden line in F3²（3点），两个非平行必交，三线最多8点<9，故 full safe。Rank2 contradiction 不需要 Γ 无任何 torsion，只要求 equality b=r 确排3-primary、此前 actual relation generator 的系数/幅度 argument 合法。

因此 abstract Γ hereditary M≤1 全解；M≤2 若失败，取真实 inclusion-minimal sublist recompute groups，只有 rank-one 4/5 marks residual，原 ambient sublist 也同一实际 subgroup affine 问题。特别 no four rational parallel 足够（或所有真 4/5 rank1 subproblems 已 feasible），不是任意 four parallel 必失败。数学证明无循环：调用旧 free rational A nearzero rank≤2 及已审 two-event/classification/exchange proof，不依本次 W application。

### 5.2 Literal relative Γ=Z^J/(A/2), actual mod-three comparison

在任一旧 m₂-critical F 的实际 I,J packing，H=H_F，J true ambient mod2 independent over H。原 actual rows A={a∈Z^J : Σa_j j∈H} 皆 coordinatewise even。K=A/2 lattice 属 Z^J，V_K rational span 恰 rational projected relation space（clearing denominators into H），Γ=Z^J/K finitely generated，其 coord marks 的 rational projections 精准 ρ|J、nonzero loopless。Literal target λ(k)=ψ_H(Σ2k_j j) on K（不写未定义 half sum on H），extend to offsets t on Z^J by divisibility，after-offset character on Γ 恰满足所有 literal doubled equations；中央 halfroots 从 2C=L 还原到 A 原真实 row equations，再以 I quotient rational independent 完成旧 W。保留 Γ torsion 的用处在这里，没有另改 ψ_H 或声称 Γ 就 G/H。

严格验 b₃ 比较：
    Γ/3Γ = F3^J/(K mod3) = F3^J/(A mod3),
因 A=2K，乘2在F3为 unit。P=<j+H:j∈J> ⊂ G/H 的真 presentation Z^J/A（kernel 正 A）。故 Γ/3Γ 与 P/3P 在各 coordinate mark 上同自然表示；由 inclusion P→G/H 再 quotient to G/(H+3G)，induces map P/3P→ambient field，可能有 kernel、无错误“等秩”。所以每 X⊂J 真 b₃^Γ(X)≥ ambient β_{3,F}(X)。这一步用 quotient presentations 而非断言两个 torsion groups 本身同构。

I is quotient basis nonempty q>0，故每 F∪X (X⊂J) proper in D（至少缺 I mark）。§4 p3 gap 给 m₃(F∪X)≤4。于是
    M_Γ(X)=|X|−rho(X)−b₃^Γ(X)
          ≤|X|−rho(X)−β_{3,F}(X)
          =m₃(F∪X)−m₃(F)≤4−m₃(F).
identity 逐差 original ambient rank 与 b₃ ranks，非 intrinsic wrong. 若 m₃(F)≥3，所有 X 均 M_Γ≤1（包含全部 J），abstract Γ theorem 解 literal target，old W glue D，矛盾。不需要 d 或 q>1、不限制 actual indices、不需选择特定 packing，只要旧 true one exists。若 m₃(F)=2，bound≤2；有一个 genuine packing J 无4 rational parallel（或所有它的真实 4/5 rank1 restricted affine 都 feasible）即可排。故所有 remaining maximal F 必 m₂(F)=6, m₃(F)≤2，ambient rank difference b₃(F)−b₂(F)=m₂(F)−m₃(F)≥4；m₃=2 时任何 admissible packing 不能有上述 sufficient feasible property，仅必要，不断言 m₃≤2 各可实现或各不解。合旧 positive-core closure & §3，d≤0（其内某 δ3 子表，勿当 d3）、r(F)−b₂(F)=6−d≥6；d=0 必 q≤2。未把 prime3 gap “m₃(F)≤4” 本身误说无条件≤2，后者是 literal torsion theorem 的附加排除得到。

## 6. Old winding=0 的真实修复、q1 开集边界与精确条件

给 fixed actual W phase on core F，noncentral old signed lifts 在 (−1/3,1/3)，假设对**所有 old integer relations** winding ω=0。W 意味这些 old relations Σcoeff even，故 σ=0 mod2 on kernel。Intrinsic P 单独只需要 even coefficients，不控制 Σ signed phases 的整数 winding，可以非零；先前 padding 的 rank≤1 bad branch 不自动零 winding，只有 independent bad branch 自动 vacuous。此隔离必须保留。

设全部 E true mod-two independent over H_F。先 arbitrary extend ψ_H，若 2ψ(e)∈L 等价存在 e 的 central halfroot；如其 doubled phase 在 open C=(1/3,2/3)，两个 halfroots 在 (1/6,1/3) 和(2/3,5/6) 两非中央开段，halfshift 都非 central。故 forced set T fixed，不随 bits 改；其它 E 可 individually centralize，而 T 每个有 independent 可翻位。旧 F phase 保留。T 的两个 signed nearzero lifts 分别正(1/6,1/3)或负(−1/3,−1/6)，差为 ±1/2，且闭 endpoints 允许者已归不 forced；因此翻转不改变 bad support 与 true relation lattice。

R_bad actual integer relation lattice on old bad+T，投影至 T 坐标 A_T；核恰只 old bad relation rows。actual mod2 independence over H_F ⇒ projection 每个 a_j 偶。ω=Σ n r_n∈Z（true character relation），σ=Σn mod2；由 old winding-zero & old even 两者分别 descend 到 A_T（若只是 P，ω 未必 descend，作者没有跳步）。翻某 T j 改 ω(a) 以 ±a_j/2，整数由真偶性；σ 不变。令 K_T=A_T/2；difference character η(k)=σ(2k)−ω(2k) mod2，翻位改它任一标准 coordinate functional（± 在 F2 中无区别）。因此任意 bit choice 真实可实现而非仅 abstract syndrome。

rank A_T=0 时所有 full bad relations 是 old，故 W。rank1 选**真实** lattice generator a 及任一 actual lifting relation（projection onto A_T defines surjectivity）；某 coordinate a_j≠0，flip 改该 generator winding 非零 integer step ±a_j/2，于两个选择至少一个 ω(a)≠0。因 old winding0，ω descends，所以任何 actual bad relation 若 projected=n a≠0，ω = nω(a)≠0；故零 winding 关系必 projection0 属 old、even。W 定义只要求 zero winding relations even，不要求所有 relations even，这条修复合法、无需额外 parity equalities。若 arbitrary rank 且 η vanishes on K_T∩2Z^T，它 descends to actual residue image of K_T→F2^T，可 extend to ambient functional；选 bits 消 η，使 every relation σ=ω mod2，故 zero winding ⇒ even。一个充分 lattice 条件 K_T∩2Z^T=2K_T 等价 map K_T/2K_T→F2^T injective，显然任何 η hom to F2 消 2K_T。不能因 A_T coordinates even 就假设 K_T primitive mod2，原文正确分开。

在 genuine strict q=1 critical quotient 中全 E cut equality ⇒ β₂(E)=|E|，正好满足 all-E independence。沿 G/(G∩V_F) rank-one free actual quotient 的 Haar torus 添加 char（vanish on H_F，未认 H_F saturated），每个 outside true rational image nonzero，evaluation doubled after arbitrary core extension 仍 uniform。每个 forced bad preimage 非空 proper open、概率1/3。若 |E|≤8 avg<3，某 phase ≤2 forced。若 |E|=9 avg=3；假设 everywhere count≥3，则任何 count>3 的点由四或更多 open forbidden sets 交有 nonempty open neighborhood 正测，违平均，故处处=3。任选一 proper nonempty open forbidden set 的 boundary x（连通 torus 确存在，且 x 不属該 open set）。在 x 有另外3 actual indexed forbidden sets，开性令它们在一邻域保持；选一点从 boundary 进入原 set，于是≥4，矛盾。故仍有 count≤2。这证明在平均等号时使用 open forbidden／closed safe 的严格端点，频率重复和 affine offsets 不影响；不是把期望≤3 误当 ≤2。

此时 T≤2，且所有 T projected nonzero 在 actual rank1 quotient。任一 actual full bad relation 的 projection T coefficients 属 quotient rational row kernel（old H_F 投零），其 rational rank ≤ |T|−rank(span projected T) ≤1（T empty 直接0）。A_T 为其 subgroup，rank≤1；不要求 old bad span=V_F。于是 if core phase genuinely zero-old-winding，前述 rank-one repair 给 D W，矛盾。在 total h5 的 q1，|E|=2+5−d=7−d≤9 ⇔ d≥−2。只有这些 q1 支持和 phase 条件下才有 closure；之前 real padding independent-bad P branch 满足，但 relation-rank1 bad branch 未必可选 zero winding（甚至必 fixed old winding 非零的可能性留着），不能把 supplemental mechanism 当一般 d≥−2 的无条件排除。

**审查总评。** 所有新定理在明确范围内经独立重推成立；§3 的 whole-line absorption 已含必要 nonloop persistence，建议把该句补在 weak cut 使用前，避免未来误用 weak cut 去推 nonloop。维持已审 genuine min-W deficit gap、scalar/relative double-band glue、任意 affine A/B、实际 two-event classification 与 Wang–Xue v1 的相应假设，未作外部重新认证。剩下的真实 nonpositive-core、fullspan、affine-target obstruction avoidance 与 old nonzero winding 均开放；不存在一般 δ5 或 unrestricted planar six-colorability conclusion。

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

