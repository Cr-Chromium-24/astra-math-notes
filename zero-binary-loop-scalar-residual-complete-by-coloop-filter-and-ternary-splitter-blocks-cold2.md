# Cold2 独立完整核验：无实际二元 loop 的 scalar minimum 排除

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

2026-12-31。冻结作者 `zero-binary-loop-scalar-residual-complete-by-coloop-filter-and-ternary-splitter-blocks.md`，33213 B / 188 行。独立核验数学证明，未读 Cold1 主报告，未公开发布。

**结论：全文 PASS，无实质必要修订。** 已独立验证实际 scalar minimum 的上游接口、两个 no-two-β-bases 分枝的真正 rational-rank repair、七-mark 中央相位的实际格群半步校正与一-coloop 充分条件、独立完整 116,280 标准化列表（另原作者代码完整重跑）、三类 CRT 证明中的全部 normal parity/majority/splitter 和 rank4 矛盾。准确合并结论：先前真正 hereditary density≤3 的 actual 11-axis/rank4 scalar-minimum 反设中，z0 不可能，故**若有该类 failure，唯一余类 z=1，实际唯一 loop 单位轴 l∈6H₀，其他十位为五个真实 β circuit types 各二重**。并不表示这个最后余类可实现，不解一般 δ3 scalar，非一般 W/ordinary 6 色转换，非整个 Hadwiger–Nelson 问题。

独立可重算代码 `scalar-minimum-zero-loop-independent-cold2.js`，4,263 B / 76 行，已逐字符回读并在普通 JS 环境等效运行；binary 部分完全独立于作者 span-mask/ID subset recurrence，用所有15个真实二元对偶功能检验 spanning/coloop；附全部 homogeneous ternary normal identity replay。具体输出见 §3、§4。作者原代码亦不改数学运算完整执行输出一致。

## 1. 实际最小反例接口、七-mark 相位、one-coloop 准则

直接依照此前所核过的真实 `genuine-affine-density-three-rank-four-reduction-and-scalar-crt-residual.md` §§5–6、`rankfour-scalar-residual-gram-pencil-local-norm-and-exact-hex-type-exclusions.md` §1、`hereditary-density-three-optimal-two-adic-factorization.md` §1 以及公开 `ranktwo-forced-lengthtwo-complete-index-two-exclusion.md` §6、公开 `six-unit-directions-containing-triangle.md` / `six-unit-directions-without-triangle.md` 对真正 additive character 的定义与结论。此前这两项公开文献入口、primitive 删除输入、三稿 z≥2/一 loop 余类及可选 one-coloop stronger filter 均已独立 Cold2 核过。此处只在这些已确立的明确前提下审查新论证，而非从一般普通色性推相位。

真正 inclusion-minimal scalar failure under hereditary δ≤3 有 N=11、actual r_Q=4、s=N−r=7；每 proper indexed subset scalar，每一原 mark 单删除仍生成 literal actual H。后者是 old scalar lifting 的实际循环商论证：若商无限循环，e 自由；若有限 m≥2，任何旧 phase 的 m-th root 至少一个落闭长度2/3的标量安全弧；故不可能为最小 failure。于是全列表 actual p-residue matroids rank4 coloopless。混合 gap 对任一 proper X 是 |X|−b₂−b₃≤2；b_p≤真 r_Q 是 H_X/pH_X→H/pH 的实际像维数上界，非以饱和格替代。上游 one-spare/实际 affine flat theorem 给真正 rational rank2 至多四原单位轴、rank3 至多七；这些不是一般 F₂ flat cardinality 结论。

在 z0 反设中，所有十一 β(e)∈H/2H 非零、跨 rank4、无原 β-coloop。取实际 kernel R=ker(F₂^S→V) 真实关系空间维7，M 为其 row basis。若 T 为七位，J=S\T 的四位为真正 β-basis，则 restriction R→F₂^T injective（kernel 为支持在 J 的依赖，因 J 独立即零），同维故 M 的 T columns 组成基。若 T 有 genuine central ψ_T on literal H_T，按 circle divisible 延拓到 H，H 自由选 actual half-character θ。每个 T 标记因为 2θ∈C=[1/3,2/3]，两种半步 θ 或 θ+1/2 都落 U=[1/6,5/6]；每个 J 至少一个安全选项，端点允许。任意安全 J bits 后，T 的自由 columns 解 M a=0。ker M 恰实际 β 功能的 S evaluations，故找到 actual b/2 half shift，使所有原位安全。这是真正双步格群相位，不是给各实际生成元无视关系地独立选根。若任何 H 上 true ψ 的 noncentral-mark residues 独立，标准 matroid extension 选 actual 原标记的 basis J 含它们，补 T 其余七位全真 central，立即适用。此条件下 independence 而不是仅“坏标记个数≤4”；后续 C 严格证明独立，避免漏掉二元依赖。

一般只须 T 真 r_Q=4、N_T=7（即真实 relrank3）且存在 β-coloop p：若 p 是 rational noncoloop，旧真实 primitive deletion theorem 对 bad-central 实际 relrank3 给 p∈H_{T−p} literal。其依据真实单删除 relrank2 central base，actual finite index m≥3 可直接选中央根，m=2 用实际 physical-length-two complete exclusion 得可选中央 half-root，故只余 m=1；此前已核公开证明 §6。literal inclusion 只能映出 β(p) for others-span，和 β-coloop 矛盾。若 p 是 rational coloop，则实际 H_T=H_{T−p}⊕Zp 因没有任何真 Q-relation 涉 p；余六 genuine distinct actual unit directions 由旧**真正≤6三带相位**给 ψ，延伸 p↦1/2，得到 T central。故无论何者都可七位校正。若 β(T) 满 rank4 自动有真 r_Q=4，故 finite stronger filter (2) 必成立；no-two-bases 部分不要求 β(T) 满秩，单独证明 actual rank4 后用相同充分条件是合法而重要的扩大。本文未把 relrank3 规则延伸至>3，也无普通3→中央相位假推。

必须保留全部传递证明与文献依赖：经典二维 symmetric flatness、Hurkens planar width、Wang–Xue arXiv:2612.28987v1 Theorem 1.1 的三维 symmetric flatness preprint（外部证明未在此重证），六方向 triangle 分枝的标准椭圆曲线 2-isogeny descent、rank/torsion 算法与精确证书；no-triangle 的完整有限 integer/zonotope checks；primitive length-two 之前 mod3 coloop 与 actual index1/2 证书；此前 actual affine、mixed gap、旧 loop 结果的所有传递依赖。新有限 binary/CRT 步骤确无需这些外部定理之外新增几何/数值假设，但不删除它们。

## 2. 无两组 disjoint β bases：max excess 4 与 actual rank repair

原 S 长11、rβ4，总 excess=3。无两个 disjoint β-bases，由二-copy matroid union 的最大独立覆盖数公式，存在 X 满足 |X|−2b₂(X)>3（否则可覆盖8，拆成两个 size4 bases）。取 inclusion-maximal 此类 X，proper（S excess3）。加任一个外 mark 后 excess≤3；一次加只能改变±1，故 X 恰 excess4，且每外 residue 不在 β(X) span。c=b₂(X)≥1（所有β非零），|X|=2c+4≤10 所以 c≤3；c=3 留一个外 mark，在 original β-matroid 是 coloop，违反 actual single-deletion generation。故 c=1或2、q=4−c≥2、E=S\X 长2q−1。

任非空 Y⊆E，quotient rank ρ(Y) modulo spanβ(X)，由 X 的最大性得 4+|Y|−2ρ(Y)≤3 即 |Y|≤2ρ(Y)−1。商无 loop，满秩 q；若某商 coloop，删后非空大小2q−2、秩 q−1，违反式。两份商 matroid union 可分 E=J_basis+I_independent（其大小 q 与 q−1；由于全长度2q−1且每独立集至多q，必如此）。取 K 为 X 的 c 位 β-basis，K∪J 实际 β-basis，T=(X\K)∪I 七位。任 i∈I β-coloop of T，因为其非零独立投影不能由余 I 和整个 β(X) 张成。这是商的真实 residue 独立性，不宣称真 rational rank 也从商交换自动获得。

用前稿标准 exchange：coloopless list split 基 J 与 independent I。任 x∈J，用 J 的坐标 ℓ_x。若 x∈span I，独立展开作用 ℓ_x 选系数非零且 ℓ_x(p)=1 的 p；若 x∉span I，无 coloop 迫某 p∈I 有 ℓ_x(p)=1，且换进 x 后 I 仍独立。故可同时换 preserving J/I。本文每次还真查 rational rank drop/add。

c=1, q=3：X 六 marks 一 β 型，任删 singleton K 后，X\K 五 different genuine unit axes，由实际 rank2 cap4 得 r_Q≥3。若 A=T 真 rank不足4，那么必3且有 omitted original mark 在旧 span 外。若 k∈K 在外，取 X\K 的真 Q-basis（rank3，五位）删一非该 basis 的 p，留真 rank3、加入 k 真升4；换过的 K 仍 β-basis，因为 β 平行。若 omitted k 不外，则某 x∈J 真外，应用商 exchange 换进 I，删除 p∈I 不会降低现有真 rank3（X\K 本身≥3），加 x 真升4。两情形余 complement 仍原 β-basis，I 位确在商 independent，β-coloop 良好，即使 T 的**β 秩不足4**也已有真 rank4 的7位 A 故一-coloop 充分。严格避免此处把 β-rank 替代 rational rank。

c=2, q=2：X 八位 actual b₂=2，mixed gap 给 b₃≥4，actual r_Q=4。任选真 Q-basis P⊂X 四位，若余四跨 β-plane，直接取 K 为其两位 β-basis。否则余四同非零型 v，总 multiplicity m∈{4,5,6,7}（不能8因为 b₂=2）。在真实 Q₀ 全 m 位 v 子集上 mixed gap 给 |Q₀|−1−b₃≤2，即 actual r_=r_Q(Q₀)≥m−3。先取 Q₀ 真 Q-basis r_ 位，再由 X\Q₀ 补到 P' rational basis4。余非-v 位计数 (8−m)−(4−r_)=4−m+r_≥1；余 v 位 m−r_≥1，唯一例外 m=r_=4。例外中 P'=Q₀ 就是实际 basis，取任何真非-v mark 按其非零 Q 展开替换某非零系数 P' member，依旧真 basis，补中有释放的一 v 与三非-v。故总能选择实际 rational basis 的补中两 β independent（v 与另一 nonzero type，F₂-plane 不同非零即独立）为 K。X\K 已真 rank4；I singleton β-coloop，删除它仍 rank4，即 rational noncoloop。真实7位校正。两个 no-two-bases 分枝正确完整，并不调用“投影独立等同 actual β”或虚构单位向量。

## 3. 116,280 独立完整分类、3轨及非空 abstract 入口

真实 β-list rank4 ⇒ 某 GL(4,2) 把其一个实际 indexed basis 移为 1,2,4,8，去掉这四 occurrence 各一留下7型的 multiset of fifteen nonzero types。标准化枚举恰 binom(21,7)=116,280；重复每 occurrence 保留为真实索引。反向 GL 作用仍对应同一 actual β-pattern，不声称 abstract pattern 可 realized by unit vectors。 
作者代码审核：16-bit span set，add(S,x)=S∪(S+x) XOR 正确；space graph 从 {0} 生成67全部 subspaces，state IDs≤66适合 Uint8Array；low-bit recurrence 每一 subset 去低位加实际 indexed mark，330个 J4。同一 full-list coloop test 和 J,rβ(T)=4 检验正确；遍历任一这种 complement，delete 某 T 位掉 rank 即 coloop、拒绝；viable 只在确有 spanning pair 时置1，early break 不误计。canon 每一个 ordered actual support basis 的逆变换规范成 1,2,4,8，取排序 hex min，确覆盖所有 equivalences。原 JS 完整独立执行得到：

```
67 subspaces
[116280,108745,330,108415,31]
111224488ee : 4
111224488ff : 5
112234488ff : 22
```
数字分别 total normalized、coloopless有双 basis 的 viable、其中 simple、其中 repeated、无任一 spanning complement β-coloop 的 survivors。三计数是标准化 multiplicity，非 GL orbit size。

为避免只重跑同一实现，另独立使用所有原非零 dual functionals 的 indexed evaluation masks：
对每个 f∈V^*\0 构造 11-bit F_f={i:f(β_i)=1}。索引子集 K 满秩4 iff F_f∩K 对每 f 非空；满秩时有 coloop iff 某 F_f∩K 恰一位（删除该位后 f 对余全部零；反向删列 rank drop 产生该非零 f）。由此对全部 330 个 J4 mask 独立复核 spanning 与 coloop，无需作者的 subspace-ID/低位 recurrence。canonical 独立生成全部 20,160 GL 元（image of ordered standard basis 的满秩四元组），对 normalized image 含1,2,4,8 才取 lex min；这与遍历实际 support basis 等价。独立执行同样给 [116280,108745,330,108415,31] 和三个 4/5/22 exact canonical keys。完整 executable code 路径在报告开头，已从冻结文本回读并重执行。额外独立测试三 canonical reps：
```
key             spanning complements   one-coloop comps     example J indices
111224488ee         96                      0                1,4,6,8
111224488ff        112                      0                1,4,6,8
112234488ff        128                      0                1,3,6,8
```
各全列表本身亦 zero β-coloop。此说明 abstract list 分类确实有剩余类型、有 disjoint bases，不是因输入的某个组合条件自相矛盾而把空域包装成新数值定理；**不宣称这些 abstract β lists 对应任何实际 unit-axis scalar failure**。后续 CRT 直接排每个类型的所有真实 ternary matrices（actual rank4），不是仅给真实角构造或有限域近似。

## 4. Ternary 零-indicator 与 split 法向工具

实际 W₃=H/3H 自由秩4 的 residue space，原 marks 生成 H ⇒ 真实 ternary residues w_e span W₃。任何 true b∈V^*、γ∈W₃^* 构造 genuine mixed order 6 phase ψ=b(β)/2+γ(w)/3 mod1，两项均真实 group chars。定义 z_e(γ)=1 iff γ(w_e)=0；实际中央 iff b_e=z_e：b0 时 γ nonzero 给1/3或2/3；b1 时 γ0 给1/2，γ nonzero 给1/6或5/6 不在 central（但在 scalar U 中）。zero ternary vectors 允许、同 β pair 的 ternary zero 与 nonzero 实际标签也可不同、正负代表不会改变 z。

Homogeneous parity lemma：对有限 ternary 空间 U 内若干 homogeneous zero-hyperplane indicators 和 constants 的 F₂-sum 恒定，则每个非零 projective normal type 的 multiplicity 为偶。取一个实际出现的 type u，三个 affine levels u=t 各 3^{dim U−1} 奇点。任何不同 projective normal 与 u 独立，交各 level 的零超平面有 3^{dim U−2} 奇点，各 t 贡献相同；constants 同。该 type 自己只在 t=0 贡献全部其重数 mod2，恒等两边按奇层求和相同迫其重数偶。dim1 无其它独立 normals，singleton level 同理；dim0 vacuous。可用于任真实子空间 ann(W) 上，把 normals 限制到 quotient W₃/W；零 projected vector 提供 constant1。故 k 个 such terms 若总和恒定，最多 floor(k/2) 个 distinct nonzero projective types，真实 span 维也不超过该数。

Split f=z_a+z_b。若 f≡0，则两 zero sets 同，故两 vectors 均零或均 nonzero proportional；exactly one zero 时不能 f=0。若 f nonzero，span W=⟨w_a,w_b⟩ dim1或2。在 dim1 只能一零一非零，quotient dual F3 的双点 f=1 集，唯一 translation stabilizer trivial。dim2 时 two independent normals，其零线在 dual F3² 中相交只 origin，symmetric difference四点；任何 nonzero translation over F3 的轨道长度3，不能保持四点。因此真实 U 上 stabilizer 正好 ann(W)。相同 nonzero f ⇒ 同 stabilizer ⇒ perfect pairing 决定同一 W。dim2 时在该 W 的真实 dual quotient，f=1 的四点恰两条不同 projective kernel lines 的非零点；可从型对唯一恢复无序两 kernel lines、即无序两个 projective normals。dim1 同样唯一一零与一个 nonzero projective normal。故一个 common nonzero f 的 block 的 pair 各 span 同一 W 和 norm types；同步 f=0 时，两 zero values 均1 iff γ annihilates W，否则都0。这里没有从两向量共线推出其一特殊零，实际分类已分情况。

独立 normals a,b 的乘积恒等式：
z_a z_b=1+Σ_{d∈P(span(a,b))} z_d。dual F3² quotient 原点四个 z 都1、RHS1；其他八点恰一个 projective normal annihilated、RHS0。pullback 全空间成立。这不要求实际 a,b 不存在同组其他依赖，只有这一对独立。

辅助 exact replay（冻结 code 中最后一段）：F3⁴ 的81向量、projective nonzero normal 40 types plus zero 共41，枚举不同 unordered pairs 820。每 pair 的81点 indicator bitset；所有820个非零 split functions 不重复（same normal pair recovery）；每个 pair 的所有81种 translations 逐点检查，stabErr=0；全部780个独立 normal pairs 的 product identity err=0；各不同 projective types 的7020个双 affine levels 交点皆9（levelErr=0）。解析证明独立成立，此重跑是附加核对。

## 5. 第一轨 111224488ee

五 distinct binary types 中 type1 三重，2,4,8,e 四类型二重且 e=2+4+8，组成 rank3 内四 circuit，type1 独立。实际功能指定 b(1)=b(2)=b(4)=b(8)=1，则 b(e)=1（F₂ 三个1）。所有十一 mark 的真实 b/2=1/2，直接 scalar，矛盾。完全不需要 ternary 条件、非 coloop 相位或 physical generalization。

## 6. 第二轨 111224488ff：四 pairs + triple 中央 majority CRT

唯一五 distinct types relation 为 all five sum0，故允许 type-bit assignment 的充分必要恰 even parity。三重组至少2 central、四 pairs 各≥1 central，总6；若另多一个 central（某组全部 central），即可从该组全部选 T、其他各组选“全组少一位”，得到7 central，余 J 每其余四 types 一位，是真 β-basis。具体若 extra in triple，则 3+4*1=7；若 extra in pair，则 2+2+3*1=7。故此结构给真实七-mark scalar，所有实际 CRT phases 均不得出现。

任 γ 若四 pairs 中 mix split 与 sync，三组选 majority ≥2，sync 各两 central，split bits 至少一个自由可使总 parity even，于是≥7 central 的上述可选结构。故四 pair f_i 必 pointwise 相等，即 common function f。若 f nonzero，§4 得真实共同 ternary span W dim≤2。对每个 γ∈ann W，四组 pairs 都 bothzero，四 bits1 parity0；若 triple 的实际三个 ternary residues 中至少两位 γ 非零，取 triple bit0 便≥2 central，且总 even，引 contradiction。因此每 γ∈ann W 至多一位 γ非零。若 triple 中两个 indexed projected residues 在 W₃/W 非零，即便相同/比例，也有一个 dual 功能同时对二者非零（两个 proper kernel 不能覆盖 F₃ dual；可直接对独立两位赋1），矛盾。故至多一个 triple indexed residue 投影非零，实际总 ternary span≤dimW+1≤3，违反 rank4。所以 common f 恒0。

四 synchronized pairs 的 actual zero-indicator z_i 各 constant1 或 single homogeneous hyperplane indicator（不排原 ternary loop）。Triple x1,x2,x3 的 majority bit m=x1 x2+x1 x3+x2 x3 (F₂)，直接按 #ones=0,1,2,3 为 0,0,1,1。若 Σ z_i + m even，选全部这些 actual admissible bits，八 pair central 与≥2 triple，矛盾。故全 γ 上 Σ4 z_i + m =1 (F₂)。

逐案完全：
(a) triple 全非零且至少二 proportional：其两 z 相同，m 就是此 single indicator。五 terms 非零 normal types 均偶、最多两种；未被表示的第三 triple residue 至多加1 actual rank，总≤3。
(b) triple 全非零三 distinct projective types spans rank2：两两独立，三个 product terms 都是 ann(whole plane) indicator，三次 mod2 等一次。用 §4 identity m=1+Σ plane 四个 distinct projective types，故四 pair indicators 必为这些 type 每一种奇次。仅四 entries，只能恰四种一次，all actual ternary span rank2，矛盾。
(c) triple independent rank3：三个 product identity 展开，constants 三次即1；纯 a,b,c 各两次抵消；a±b,a±c,b±c 六 mixed normal types 在独立三基下 projectively distinct（支持不同或相对符号不同）。四 pair terms 不可能同时给六 types 奇次数，矛盾。
(d) triple exactly one zero：其 x=1，另两 x,y 给 m=x+y+xy。若非零两 vectors proportional，m=x，同 (a) 的一类型 parity；若 independent，product identity 给 m=1+z_{a+b}+z_{a−b}。两个 mixed types 独立且 span 等于 a,b span，四 pair terms 需各奇至少一次，其他 nonzero types 偶。至多多一个之外的类型（至少占余两位），总 rank≤2+1=3。
(e) triple ≥2 zeros：m=1，四 pair indicators 总0，实际非零 normal types 偶至多2；triple 剩至多一个 actual nonzero residue，总 rank≤3。
五型无漏（零数分类，非零数三时 projective equality/rank 2/3 分类）。因此该轨全排。论证确用完整所有 actual ternary γ 的点wise identity，不只 all-thirds 的某些赋值，不假定任何 mod-three 非零或几何角域。

## 7. 第三轨 112234488ff：splitter blocks、额外 s 与完整 rank4 contradiction

t1=1,t2=2,t3=4,t4=8,t5=f，每类型二重；singleton extra s 类型3=t1+t2。六 distinct types rank4 的实际 β relation space dim2，两个独立 rows: all five circuit、s+t1+t2，第三 nonzero row 相加为 s+t3+t4+t5。除此没有别的依赖。故可给 t1..t5 的 bits 当且仅当总 parity even，b_s 真实必 b1+b2，不能当第六独立自由 bit。定义 blocks A={1,2}, B'={3,4,5}，它们只是原 pair-group indices。singleton ternary w_s 真实可能0。

任 γ，split indices R。所有 sync groups prescribed bits common z、两位 central；split groups 任 bit 都恰一 central、恰一 bad，各 bad actual β 型互不重复。R 非空可选 split bits 达 even。若 singleton s central 且 R proper，则 bad 类型为 proper subset of circuit，独立；若 s noncentral 且 R 不包含整 A 或整 B'（而又 proper），则 bad 加 singleton 仍独立，由前述全部三个 relation supports 直接判定。因此按 §1 genuine basis extension 得 scalar，即将 noncentral 原索引连同其他任选 actual β marks 扩成 J basis，补七位全 central。

若 R proper nonempty 且两 block 都有 split，则两块都各有自由 bit，可分别把 block bit sum 设 z_s，使 even 同时 s central，contradiction。若 R 只在一个 block 且为其 nonempty proper subset，even 下无论 s central/bad 都独立，contradiction。故在真反设下每 γ 只能 R=∅、A、B'、all；这使 A 内两个 pair split functions 相同 f_A、B' 内三个相同 f_B。当 R=∅，common prescribed pair bits 如果总 even 全十 central，s 至多一坏，独立；故**同步五组 zero parity odd**。
当仅一块 split，s 必 noncentral（因 R proper，若 central 则独立），而 even parity 令 b_s=Σ_A b=Σ_B' b=同步块指定 common z 总数 mod2。所以 y_s=1+z_s=γ(w_s)≠0 indicator 恰同步块 both-zero count parity。所有等式是必要条件，不声称可据此构造 scalar failure。

若一个 block 的 split function nonzero，§4 保证其全部甚真实 ternary residues 处于共同 W dim≤2，且共同无序 normal pair（或一零一非零）；同步时全 pair zero indicators 等于 1_(γ annihilates W)。所以 nonzero f_A 的同步 A 两组 parity 始终0（bothzero 两组或都 nonzero）；nonzero f_B 的同步 B' 三组 parity 等于 ann W_B indicator。下面按这两个 split functions 的零性穷尽四种。

### 7.1 两个 split functions 均非零
全部 pair actual vectors 在 W_A+W_B。真实 W₃ rank4，singleton w 至多补1，故 dim sum≥3。如果 dim sum=3，则 w outside sum、W_A≠W_B（各≤2）；两 split functions 稳定子不同、因此函数不同，有实际 γ 恰一块 split。固定 γ 在全 pair span 的全部 values，不影响 split pattern 或同步块 parity；因 w independent，可另赋 γ(w)=0或1，y_s 将变，违反必须等式。若 sum≤2本就不满4，已排。故唯一尚需检查是 sum dim4、两个 W dim2 直和，w=w_A+w_B。
取 γ_A=0，γ_B 遍历 rank2 common normals 坐标的 split 值（两坐标轴非零部分，spans dual W_B）。A sync parity0，约束 y_s=0 ⇒ γ_B(w_B)=0 在 spanning set，故 w_B=0。再取 γ_A 两法向值都 nonzero（四 choices ±1,±1，span dual：例如 (1,1),(1,-1) determinant −2≠0 mod3），保持任意 split γ_B；A sync parity仍0，w_B已经0故同样迫 w_A=0。w=0。但是取任 split γ_A、γ_B=0，B' sync 三对 bothzero parity1，必要 y_s=1 与 w=0 矛盾。实际直和允许自由指定各限制，无额外 lattice rational lift 假设（γ 在真实 mod3 dual 上，compose actual group quotient 即合法）。

### 7.2 f_A 非零, f_B 恒零
A pair ternary span W_A≤2；B' 每一 synchronized pair 的两 residues 均0或非零 proportional，取代表 v_j 保 common z_j。对 ann W_A 上两块同步、A 两 pair zero parity0，因此 B' 三 indicators 的 F₂ sum恒1。用 homogeneous parity on ann W_A（真实 normals 为 v_j 投影到 W₃/W_A），每非零 projected projective type 出现偶次，三个 terms 至多一种 nonzero type；全部实际 pair span ≤dim W_A+1≤3。actual rank4 强迫该 span 恰3、w独立。在任 γ with A split，保持全 pair values 改 γ(w) 得两个 y_s 值，B' sync parity 不能变，矛盾。零投影与实际 n=3 的限制处理无漏洞。

### 7.3 f_A 恒零, f_B 非零
对称但 parity 计算按照组大小：ann W_B 上 B' 三 bothzero parity1，两块全同步，A 两 indicators 必 sum0。故 projected nonzero normal types 偶次，至多一种，pair span≤3；rank4 forced w independent；固定 B' split 时所有 actual pair values，自由变 γ(w) 违反 A sync parity。作者没有错误把两个 block size parity 互换。

### 7.4 f_A,f_B 皆恒零
五 pair 全同步；common zero indicators sum1 恒等。全部 actual pair representative 非零 projective types 都偶重，5项最多两种；即使加入 singleton w，也总 rank≤3，矛盾。全四 case 穷尽所有真实 w（含0）、所有 split functions、所有 ternary loops/no loops。此轨完全排除。

## 8. Scope / nonvacuity 与新推进的准确表述

主稿确推进真实 scalar minimum **必要结构**：在旧已经审过的 z≤1 与 z1 literal common6/doubled5 残留之上，消掉原来还未排除的 z=0 分支。前提是原 actual hereditary δ3 条件下“假设存在 genuine inclusion-minimum non-scalar S0”所自动获得的 rank4/11 distinct axes、actual deletion-generated 与 mixed/rational flat gaps；本稿并不是任意选择一个可能空的额外 angular subcase 再称已改进整个问题，而是穷尽 z0 内二元 matroid 无双基/有双基，再穷尽所有有双基且通过更强 coloop 必要筛选的 abstract patterns。已证 abstract list 入口确留下三个可检验型。**无需假设任何真实 failure 或 residue pattern 已实际可实现**：这是反设下的必要矛盾定理，若无实际反例当然也真。未证明哪一个 abstract β-pattern 可由真实11轴产生。

因此结合先前高-loop、z2、z1 审过的结果，只剩 z=1、唯一 l∈6H₀ literal（2H₀∩3H₀=6H₀ 的 true free-lattice assertion），ten nonloop doubled5 circuit types。还没证明这个最后余类有 scalar、也没有实际 non-scalar 样本。未消除全部 hereditary-density-three scalar failure，不能进而宣布 arbitrary hereditary-density-five W problem 完结，更不能宣布全平面χ=6/7。Actual H₀ 内 β 的结果对 enlarged G mod2 kernel/injection、actual relative packing 与 earlier W hypotheses 不做新保证。Wang–Xue等全部旧证明依赖如 §1 保存。

最终 Cold2 PASS，未发布。

