# 独立 arithmetic Cold1：mod-three affine nearzero、density-five 正密度核闭合及实际 padding

**判定：§§1–7 全部 PASS，在明确的已审数学输入范围内。** 审阅 `affine-nearzero-modthree-mixed-union-all-sparse-two-extras-and-density-five-positive-core-closure.md`，36,212 B/170 行。独立逐节重推，尤其核了旧真实 P 直接 partition 证明 §§2–4，未读本稿其他评审。结论是 arbitrary affine target 的抽象定理及**实际极小 non-W、总 δ=5、无 fullspan 时**每一 maximal mixed-deficient core 的正密度排除；非正密度核与 fullspan 仍待解，非 whole-plane 定理。最后 padding 单独成立，与主定理无循环依赖。

## 1. 模三混合吸收与最小 affine 障碍，不偷换实际生成群

S 为有限有指标的非零 rational vectors（允许平行和重复），G=<S>_Z 自由有限秩 r。实际 b(X)=rank_F3(X mod 3G)，不是 X 内部 subgroup mod3，也不是有理商饱和后的任意模三化。G/3G 的全秩 r 由 S 实际生成 G 保证。m(X)=|X|−r(X)−b(X)，m(S)=δ(S)。任意 target 在实际饱和整数关系格 R=ker(Z^S→G) 上的字符可延到 Z^S（T=R/Z 可除）；给定 offsets t 的实际相位是 t_i+ψ(v_i)，同一 target 的其它解因差消灭 R 恰来自实际 ψ:G→T。对子表限制同一 offsets，保留该子表的自身真实关系，而不是添加它在大 ambient 中未给出的饱和方程。

对 affine-feasible core F，H=<F>，外 E 分成 I 独立模 V_F 和 J 独立于实际 G/(H+3G)。由第一独立性 H+ZI 真直和，把 I 的 offset-after-phase 每项设0，保持原 F 字符，延至 G。非零余移 γ:G/(H+3G)→F3 的三点 orbit 分别 a,a+1/3,a+2/3，open forbidden (1/3,2/3) 长仅 1/3，至多包含一项（闭 L 边界安全），故每个 J 的允许 residue list 至少二值。J 真独立，所有这些选择可同时赋给线性泛函。加 γ/3 到 ψ 保 F 原样、I 都在 {0,±1/3}、J 安全。无 mod-two 的替代，无要求 H saturated、I 是整数 basis。

若 S 极小 affine-infeasible（对子表、这些 fixed offsets），但存在真 X 的 m(X)≥m(S)，取所有真子表中最大 m 的 F。每个 F∪Y（含全 S）m≤m(F)，即两真实收缩秩 ρ(Y)+β(Y)≥|Y|。两拟阵并公式给全 E 的 I/J partition，真 F feasible，再用上段矛盾。故确切
    m(X)<m(S)=δ(S)  (每个真 X).
空集 m=0 给 h>0。对全 S 的并秩最大总独立基数 = |S|−max_X m(X)=|S|−h=2r；两个独立集皆≤r，所以实际得到 disjoint rational basis I 与 actual mod3 basis J，恰 h 个余指标。非在任意非极小高密度表假设存在两基。这同时证明 hereditary δ≤0 的 universal affine 结论，不用后文 density-five 或 W minimality。

## 2. h=1 的所有最小 affine 障碍排除

余单 p。若 residue β(p)≠0，预设 I 相位 after-offset0 并任意延伸，J 基坐标各允许≥2 residue。p 的安全条件是其非零线性 form 的值落一个≥2 集合；固定 form 支持之外及其它变量各任选安全值，留下一个 form 系数非零的变量。其 p-允许值拉回≥2，J 自身允许≥2，F3 上两集合必交。故解。注意 offset 或线性 form 的系数不必是1，预设 I 的原 ψ 值为 −t_i，第三移保 I safe。

若 p residue zero 且某个有理 I 坐标在 residue-nonzero x 上非零，真 rational exchange 以 p 替 x 至 I，J 不动，新余项 x 非零，前段解。否则 p 落在 I 中 zero-residue 向量的 Qspan Z。Z+p 是非零向量表而有理关系秩恰1（p 非零、Z 自身独立）；其真生成关系行 ℓ¹≥2，闭 L 盒像长≥4/3，圆投满，任意目标可解。按 offset 表示选实际字符；I\Z 独立模 span Z，扩且 after-offset0；G 上第三移固定所有 Z+p，而 I\Z 仍 safe，J 自由择其允许值。矛盾。故 h=1 无极小失败。若 hereditary δ≤1 的表失败取 inclusion-minimal 子表，h>0≤1 矛盾，得到所宣称任意目标结论。没有将不同子表的 offsets 擅自重抽。

## 3. h=2：两个 forbidden events 的真 cover core, exchange, gap 与 rank2 closure

### 3.1 零 residue

极小 S 的 h=2，取 rational I basis，B=S\I actual mod3-spanning、|B|=r+2，且在此候选中令 I 中 residue-zero 数最大。若 p∈B zero，它在真实 J basis 外。若其 rational support 有一个 nonzero-residue x∈I，则 p 换入 I、x 换出，B 删除 β=0 不降 rank，加 x 仍 span，zeros(I) 加一，矛盾。因此每个零 extra 的真 rational support 只在零 I 中；汇集全部零指标 Z，它的 rank 等于零 I 数、关系秩等于零 extra 数≤2。调用已审 prior `hereditary-density-five-relative-doubleband-rank-three-and-packing-residual.md` §3 Theorem A，确是任何 loopless rational vectors 的 relrank≤2 arbitrary affine target（允许重复/相反；保留 W–X v1 依赖），非三带物理单位定理。解 Z 后在独立模 V_Z 的 I\Z 上 preset after-offset0，延 G；第三移固定 Z，其它 I 仍 safe。至少一个零 extra 时最多一个非零 extra，加上 J 由第2节非零 form 两集合交保证全解。故这个 genuine maximizing I 的 B 没有任何 residue-zero 标记。后续换基不必须继续最大化 zeros；只需新 B 无零即可重新套以下 lemma。

### 3.2 两 open forbidden constraints 覆盖 binary product 的分类

针对任意 I basis、有 mod3 spanning B=r+2 且所有 B residues 非零。选 arbitrary J actual F3 basis⊂B，余 p,q 两非零 forms。在实际字符 preset I after-offset0 后，为每 J 仅选两个互异允许 residue 值（若三个皆可，删任意一个亦不影响必要性）。得到均匀有限 product，变量独立，各二值。若 S 无解，p 与 q 的两个 forbidden events 必覆盖这个 product；每个 event 为某 nonzero form 等于**唯一可能的 forbidden 值**（或空）。

独立验概率：support为1时单 target 概率≤1/2，等号事件实际依该 variable。support为2时两个乘非零系数的二元集合都大小2；它们在F3的 sum multiset 三值都出现（两个2元集一方交移必非空），四对选择总数4，且每个目标至多2（固定一 variable 另一唯一）。故 multiplicities 必(2,1,1)，最大半概率目标唯一。它的两种结果同时使用不同的第一/第二 variable 值，因此在二值棋盘恰对角两角、两变量都 essential。support≥3时先两个所得分布 max1/2 次1/4，第三是两个不同平移均值，任一目标概率≤(1/2+1/4)/2=3/8；进一步平移平均不增 max。因此非零 form 最大≤1/2，等号只 support1或2。

两 events 覆盖全部，故各恰1/2且交集空（每格正概率），即严格互补。互补的 Boolean functions 具有相同 essential-variable set（翻某 variable 会变值 iff 补函数也变），故两 form 支持相同。support1 ⇒ 对同一 J basis direction，p,q 与它为三个非零比例标记。support2 ⇒ p,q 同两个 basis variables，且两个 form 不可比例：比例时等半概率 level set 必对应唯一同一个最大概率 target（乘标量只是值重标），事件相同，不会互补。二维 F3 空间恰 (9−1)/(3−1)=4 条射影线，两个 J basis types 和 p,q 的全系数非零不同 forms 占尽4。所得 C 分别 |C|=3,b(C)=1 或 |C|=4,b(C)=2。

|C|−b(C)=2，恰耗尽 B 的 mod3 nullity2；B\C 数量 r−b(C)，在 G/3G 除 span β(C) 后生成且数量=维数，故为 quotient basis。每个 outside marker 是真实 B residue matroid coloop；C 每项非 coloop（平行三或四不同线的平面）。故 C 恰 B 的完整 indexed noncoloop set，**唯一**不依赖选 J、初始实际延伸或其中 safe 二值选择。此仅 failure 必要构型，不说这些 forms 任意 offsets 都会覆盖。

### 3.3 全真交换和 m-gap 强制低秩

固定这样 B/C，X⊂I 为 C 中任一 d 的非零 true rational basis coordinates 所涉及的所有 x。C⊂V_X，X independent。若 d 的某 nonzero coordinate at x，β(x)=0 无需交换已有入 span；若 β(x)≠0，换 d 到 I，x 到 B。真 rational basis multiplier nonzero；原 d 为 residue noncoloop，所以 B−d 仍 mod3 spanning，加 x 不降秩，且 B' 全部 residue-nonzero，旧最大化零数无需维持。

新 B' 必有上述 C'。C−d 中每标记即使只在此 restricted list 也 noncoloop：平行3剩平行2，四平面射影线剩三条互异线构成 actual F3 circuit。故全都属 C'。旧平行3时 C' 已含平行对，不可能四不同线；旧 outside residues 独立模旧 span，不可能补第三平行成员，只能新 x，必须同 d 线。旧四平面时 C' 已含三个互异类型，不可能平行三；该组三 types 张成旧平面，第四须在此平面且不同于现有三。旧 outside residues 不在平面，唯新 x 填 d 的缺射影线。所以所有 x∈X 的真 β(x) 都在 span β(C)，且非零者若被 d 使用，必须与 d 同 projective type。没有把 β(x)=0 也当某射影线。

U=C⊔X，r(U)=|X|（C 真有理坐标落 X）；b(U)=b(C)（C 本身在 U，且 X 残差包含在其 span）。因此 m(U)=|C|−b(C)=2。§1 affine minimal gap 逼 U 不得是真子表，从而 U=S，X=I,C=B。B spans mod3 得 r=b(C)=1 或2。该 reduction 没有依赖 physical dimension2、没有用有限 n 搜索、没有借已经想证明的 rank2 case。

### 3.4 r=2 六列无障碍

r=1 就 S=4 个非零 rationally parallel marks，保留其 affine 可能失败。r=2 时 I={x,y}，B=C 为实际4个不同 mod3 projective types。若二实际有理向量平行，它们生成真实 rank-one free subgroup，有一个实际 generator w，两者为整数倍。若两 residues 非零，必为同一 β(w) 的非零倍（若 β(w)=0 则两者都零）。故四个 B 真有理线两两不同。

x,y 若都 residue-nonzero，根据上一段 coordinate 类型限制，总共最多能 support 四 B 向量中的两个，余下非零向量无基坐标，矛盾。若仅一个 nonzero，它最多 support 一个，其余≥3 个必须全在另一 zero coordinate 的真同一有理线上，矛盾。故二者 residue 都零。四 B 有不同线，选 d 与 x,y 都不平行；{x,y,d} 真 relation rank1，primitive row n_x x+n_y y+m d=0 中两 n 及 m 非零。令 d after-offset0，选择 x,y 在闭 L 满足真 relation 的 affine 目标；真实线性像为长 (2/3)(|n_x|+|n_y|)≥4/3 的闭区间满圆，故存在解，满足该小组所有整行。减 offsets 得 actual character on subgroup，再延 G。第三移固定 x,y，且 d from0 to0,±1/3 全 safe。其余3 B 的非零不同 projective normals 各最多一条 forbidden affine line（或空）in F3² functional space（9 points，每线3个）。两条非平行线必交一点，三条总和不超过8（其实≤7），所以余至少一安全 shift，矛盾。

因此所有 h=2 minimal affine failures 只可为4个 parallel 非零标记。任意 hereditary δ≤2 list 若失败，inclusion-minimal sublist h>0 且 h≤2，§2 排 h1、此处排全部非四平行者；指定的四标记 restricted offsets 必真失败。特别无四平行类时全 universal affine feasible。没有说存在四平行就必失败（需特定 affine constraints）。证明非虚构的 modulo3 “坐标独立”与真实群相连，且所有闭端点保持安全。

## 4. 真 density-five 应用，前置公开接口与 d=1,2,3 全排

核对先前 `hereditary-density-four-W-fullspan-or-scalar-critical-flat.md` §2/3 的已审真实 W minimal-deficit gap 对任意 h 成立，不依赖 h=4：proper δ<h，NONSPANNING δ≤h−2（两有理商独立吸收与 surplus-one genuine central extension 包括 q=1 三点）。其 mixed cut 用 actual G/2G rank。令当前 D inclusion-minimal non-W，|D|=2R+5、确无真实 disjoint full-basis split。普通 union 公式给 inclusion-maximal F 使 m_2(F)>5，m_2(D)=5 ⇒ F proper。对每非空外 Y 的 m_2(F∪Y)≤5，singleton 两 contraction ranks≤1 逼 m_2(F)=6且每 outside direction nonloop in both。故 F 非张满，ρ(Y)+β₂(Y)≥|Y|+1；取全部 E 得等号 ρ(E)+β₂(E)=|E|+1。真实 quotient β₂ 是 G/(H_F+2G)，与主 affine theorem 的 mod3 完全分开。用 union partition E→I,J 并从 J 转移增广到 rational quotient basis I，J 剩仍实际 β₂ 独立。因此 q=R−r(F)>0、d=δ(F)≤3、a=5−d、|E|=2q+a、|J|=q+a。每个 rho(Y)<q 的 F∪Y 非张满，其实际 δ≤3，给
    |Y|−2rho(Y)≤3−d=a−2.
未对 fullspan Y 错用此界。

另外 F 若 actual scalar θ，旧 true scalar mixed half-shift gluing（I prescribed1/4，J half-bit 安全、保 F）得 D scalar⇒W，矛盾。F 子表全非张满且 δ≤3；`six-colors-relation-rank-thirteen.md` §1 Theorem1 的公开对应原稿确是 hereditary δ≤2 ⇒ **actual scalar6**、不限 relrank（不是普通 rank13 结论）。故 F 内至少有 δ3 子表，不能据此声称 F total δ3 或该特定子表非 scalar。

前置相对 doubled-band 拼接复验：F 有真实 W；J actual β₂-independent 迫任何 A={a∈Z^J: Σa_j j∈H_F} 真偶行，K=A/2⊂饱和 projected rational relation lattice；λ(k)=ψ_H(Σ2k_j j) 为真实 target，在扩大格上用 circle 可除扩张（不写不一定定义的 ψ_H(Σk_j j)），转为 arbitrary affine offsets。若抽象 projected J 满足 L target，逐 j 选 central halfroot，满足全部原真实 rows；加 I lifts 时 modulo V_F rational independence 给自由奇偶 extension。真实 mod2 packing + mod3 affine target theorem 正确接合，不用 scalar/P 逆成 W，也不引入无依据 quotient torsion 消除。

d=3 ⇒ a=2。J 若 span q，s_J=2 ⇒ 旧 arbitrary affine A；若不张满，每个 J 子表都满足上面的 δ≤0 ⇒ §1。两者均得 W，整个旧 d3 多缺维 residual 被排。
d=2 ⇒ a=3。q≥2 时，对每个 nonspan J subset 用 δ≤1，对每个 span subset |Y|−2q≤|J|−2q=3−q≤1；故 §2 universal。q=1 另证。
d=1 ⇒ a=4。q≥2 时，同理 hered δ_J≤2（span subset≤4−q≤2）。需 actual packing J 无四平行。全 E 的任一 quotient rational line 至多4标记，因 q≥2 时 rank1 真 proper，|Y|≤2+2=4。若 q≥3 存在两组4类，八标记 rank2<q，违 bound 8≤6；故至多一组。
若唯一 quadruple class，指定其一 e 走 I，先 contract e in actual rational quotient，e genuine nonloop。对 Y⊂E−e，由非空 Y+e 的 strict cut，
    rho(Y+e)+β₂(Y+e)≥|Y|+2,
且 β₂(Y+e)≤β₂(Y)+1，故 (rho(Y+e)−1)+β₂(Y)≥|Y|。
真实 contraction/restriction union 允许 partition 全 E−e；加 e 到有理侧、再增广为 basis（从 residue side 移出不会破坏后者），因此 J 不含完整唯一四类。无 quadruple 则随意 packing。q=2 若两组各4类，|E|=8 故全表恰其并；任何 quotient basis 必各选一，不会 J 包整类。q=2 只有一组仍 designated e 方案有效，不能有第三组。故全 q≥2 可找到无4平行的 hered δ≤2 J，§3 给任意实际 target 解⇒W。这里保证**某一**合适装包，不宣称每个 d1 装包都无4平行。

## 5. q=1 开集平均2边界

在 d=2,1，n_E=5,6。q=1 且全 E cut 等号 ⇒ β₂(E)=|E|，所有实际 outer residues independent。先把原 F 的 ψ_H 延 G，变动仅取自由真 rank-one group G/(G∩V_F) 的 character（投影生成 rank1，核含 H_F，未认 H_F saturated）。Haar character circle 上每个非零 outer quotient 的评价满射，doubled phase 被倍映亦滿 Haar，旧 offsets 不改变分布。一个 e 无法借 0/1 halfshift 取中央 C 当且仅当 2ψ(e)∉L，即严格开中央 (1/3,2/3)；这是非空真 proper OPEN preimage、测度 1/3。闭端点可调中央半根。

n=5 期望 forced-bad 5/3<2，某 char count≤1。n=6 期望恰2；若 count≥2 everywhere，任一点≥3 则三开集共同邻域有正 Haar 测，平均会>2。所以 count=2 **处处**。任选一个 forbidden open set 的 boundary x（非空 proper open 于连通 circle 必存在 boundary；开 set 不含自身 boundary）。在 x 已有另外两 forbidden sets，均开故在邻域持续；靠近 x 可进入选中的第三 set，使 count≥3，矛盾。故某 char forced-bad≤1。不同事件可重合也不影响证明：在 boundary 选中 set 自身缺失，而其余两个 indexed sets 实际在场，就足够。不是对零测边界把≤2 偷改≤1；闭 C/L 是关键。actual β₂(E) independent 允许从同一 quotient 选半位使其余每个全中央且保 F，唯一剩余坏 e 的 rational quotient nonzero，lift 在旧 bad subgroup 上自由添一生成，得 W。q=1 完整覆盖前述 d1,d2 residual 无须 affine theorem 处理六个平行。

综上，对于实际 minimum non-W h5/no-fullspan，**每一个** inclusion-maximal mixed-deficient F 的 d∈1,2,3 均矛盾，不论 q、缺秩、实际 torsion 和 core phase；因此每个 F 必 d≤0 且含某 δ3 子表。由 m₂(F)=δ(F)+r(F)−b₂(F)=6，ambient residue deficit r(F)−b₂(F)=6−d≥6。正确并非全 D δ5 已排，也不推出这些残余核心实际存在。fullspan density5 的接口不存在于已审 density4 theorem，原稿没有误套。

## 6. 七列 robust 抽象 affine 障碍

u,u,v,v,u+v,u+v,u−v，rank2 indexed nonzero vectors，每条真实 rational line≤2，故任意 rank1 子表 δ≤0、rank2 子表 δ≤7−4=3。字符取 x=ψ(u), y=ψ(v)。任选 affine offset 可把 forbidden open third 平移到指定位置。分别两 u、两 v 的 open intervals endpoints 用统一分母150核对：第一 (27,77)/150，第二 (73,123)/150，严格重叠，所以 union=(9/50,41/50)；安全实 lift x,y∈[-9/50,9/50]。两 u+v 的 forbidden arcs 从34/50 到34/50+1/3、从66/50−1/3到66/50，实区间端依次 102/150,152/150 和 148/150,198/150，重叠，再 mod1 为从34/50绕到16/50的 OPEN arc，故要求 x+y∈[16/50,34/50] mod1。实际和范围±18/50，所以只能落 [16/50,18/50] 或 [−18/50,−16/50]。在正 case 两变量都≥7/50、≤9/50；负 case 同号且绝对值同界。于是 |x−y|≤2/50=1/25<1/6，严格击中 last u−v forbidden (−1/6,1/6)，连允许端点都无法救。未给 target 相互矛盾的非法行值，而是同一 rank2 actual character 的 indexed offsets。

每个 proper 子表最多6标记，所有 rank2 subset δ≤2、rank1≤0，无任何4 parallel class，因此 §§1–3 给 proper 全 feasible，确为 minimal abstract affine obstruction at hereditary δ=3。这反证普遍 arbitrary-affine target 的下一阶单调扩展，不是7条不同物理平面单位方向（有重复且一般长度不匹配），不能推相对 W core 必产此 target、不能推它非 W 或 ordinary 6-colouring 不可能。主证明没有使用这个反例来“排”真实残余。

## 7. 单独 padding 的真实 P partition，旧 distinctness 输入逐处审核

读了 `hereditary-density-three-optimal-two-adic-factorization.md` 原稿 §§2–4。直接 theorem premises: |D|=2r+3、两个 disjoint marked rational bases。其证明反证两类 partition 都无：A=span-r, s_A=2 central、B=rank1 relation odd/even actual parity；或 A=span-r, s_A=3 central、B basis binary。它只需两个 distinctness-related 几何输入：(I) 真 actual unit menu relation rank≤2 有 central character；(II) 真 bad-threeband relrank=3 menu 各非 coloop primitive deletion（真 d∈H_{J\d}）。后者是已审旧几何，非任意 projected rational vectors。扩到 indexed copies 的合法性：
- 若 relation rank≤2 的 unit list 有重复无向轴（可相反符号），去重复仍同 actual group、rank不变、relation rank 下降，应用 (I) 给 central C；C 对换符号不变，延回所有 copy。
- 真 bad-threeband relrank=3 的 indexed unit list 若有重复，删除一 copy 不改 actual group/rank，relrank 变2，上条会给 central 延回全部，矛盾。因此被调用 (II) 的每一个 bad-threeband list **自动 distinct unoriented axes**。不将 (II) 当任意重复向量的直接定理。

逐处核旧 proof：选所有 marked partition T,J（T basis,J spanning s3）的有限 v₂(det T) 最优，重复允许并仅交换标记；对非 coloop p∈J，任一负 valuation coordinate 可作真正 basis/complement 交换，故 p 2-integral。A=J−p spanning s2 central；B=T+p relation rank1 的 primitive coeff p 为奇，以奇分母构实际 integral primitive row，真正 intrinsic parity  iff coeff sum even。若无第一优 partition，sum odd；取每个奇 support i 的交换 T_i 保同 localized Z_(2) lattice M 和 optimal valuation，b_i 局部 binary 字符只对 M。对每个 true relation supported d（含偶系数），J_d=A+d spanning s3，若不是 bad-threeband，T_d primitive-independent parity 即给第二 branch，所以它们全自动 distinct（可合法用 II），d∈H_A 且所有 central A phase 迫 d outside C。自由 coloop coefficient lemma 用 H_A 的真直和及可变 C 相位，系数绝对和≥2 会产生闭长≥2/3 圆弧，不能完全落 open 非中央长2/3，故 coeff abs-sum≤1。这是 actual lattice 算法而非几何 distinctness；带重复标记的 true rational coloops 仍真直和（重复本身不可能是 coloop）。

旧 single-odd 论证中，每个 J_i 的非 coloop a 由同 valuation 交换须落 M，再以 A'=J_i−a spanning s2、B'=T_i+a rank1 逼 b_i(a)=0；旧 A 的非 coloop 在每 J_i 中仍非 coloop，从而每 b_i 消 H_{C_A}。若 O 奇 support≥3，其 d 在 H_A 的 coloop 分解必各用一个不同 coloop（binary patterns 互异且非零，core 水平皆消），投影到该 actual 整 coloop coordinate，primitive relation 仅一个奇项 ±1，其他奇标记各用不同 coloop、偶项系数全偶，矛盾。故每个原 J noncoloop p∈2M。最后旧 active X 意为 T 中被原 noncoloop core C₀ 某 p 真坐标使用的 basis marks；交换 x↔p 得 J* spanning s3 bad（若非 bad 就第二 branch），自动 distinct，故 II 使 x∈H_{J−p} 且 outside central forced；用 free-coloop lemma，x= h_x ±u_x ，h_x∈H_C₀⊂2M，u_x 必原 J coloop（新暴露 coloop 属 C₀亦在2M不能用）。由 u_x≡x mod2M，不同 x 对应不同真实原 coloop；且这些 u_x 都在 V_X，和 C₀ 真有理独立 modulo，rank≥|X|+r_C₀>|X| 矛盾。此整过程除了已标出的 (I),(II) **只用真实 indexed 有理/整 group 数据或中心相位**，并无对 repeat 的其它物理几何禁忌。包括 (I) 的每个被删列表仍是实际 unit length，不能把该 proof 套到本稿的抽象 rational projected theorem。故已验证 direct P partition 的 repeated-list 扩展（并不是从一般 P-factorability 逆推该特定 partition）。

现有非空原实际 distinct F、rank r、hereditary δ≤3。两 rational matroid union 给 disjoint independent I₁,I₂ 覆盖 ≥|F|−3，所以未用 ell∈[0,3]。各自补为 basis 时可以各用**新的 index copies**，因为原 F span 全，其某 mark 不在当前 span 即可选；复制不会改变实际 generated group。已有两独立 sets 的标记不重用，新标记分属二基；原 ell 余标志继续留余。故 padded 大小 2r+ell，另添原任一 mark 的 3−ell 个 copies（不加到两基），达 2r+3；两真 disjoint marked bases，实际 rank/group 原样。不需要 padded list 遗传 δ≤3（直接 theorem 只用总数和两个额外基）。

得 direct repeated partition A',B'，A' spans、s_A'≤2或3，B' 相应 intrinsic parity s_B'≤1 或 independent。还原到原不同的 axes：A 取所有在 A' 至少出现一次的原 type，B 取其它原 type。这样 A 与 A' 的实际 span 相同（即使 padded A' 的 basis 某些原 label 被换到 B'，type map 保 span），且 actual central character restriction 有效（sign symmetric）并减少重复时 relation rank 不增加。B 是 B' 中各 remaining type 取一 copy 的子表映回原向量，s_B 不增（删除一项最多 rank−1）；若方向符号需翻，模二 intrinsic parity 不改 1。B 实际 subgroup 上的 parity 是原 B' 字符真限制，无 ambient G/2G extension 假设。空 F trivial。结论确为带 spanning all-central A 的所需 P partition 类型且原 noncentral lifts 只涉及 B 的 subgroup（relation rank≤1），不等于任何 winding gcd 或新 joined affine target 已受控。此独立 §7 不是 §§1–6 的输入。

**终评。** 未见循环、闭盒或量词缺口，§§1–6 与 P padding 应可按原精确假设使用。既有 true W/true scalar/primitive deletion 依赖保留；原 affine relrank≤2 的 Wang–Xue arXiv:2612.28987v1 T1.1 及旧 P 的传递依赖未消除，本次不重新联网取证。主结论仅为 h5 minimum non-W/no-fullspan 的**所有正密度最大混切核**排除，非正密度残余、h5 fullspan 及一般六色问题仍开。

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

