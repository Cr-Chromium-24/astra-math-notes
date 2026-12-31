# Cold2 独立完整审计：真正 rank4 / 11 轴 scalar minimum 的三份连续二元 loop 排除稿

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

2026-12-31。冻结逐字所读的作者稿：
1. `actual-scalar-minimum-binary-loops-at-most-two-by-seven-mark-primitive-deletion-and-dual-correction.md`，27749 B / 130 行；
2. `actual-scalar-minimum-binary-loop-two-elimination-by-short-circuit-repacking.md`，16506 B / 71 行；
3. `single-binary-loop-scalar-residual-doubled-five-circuit-and-common-six-divisibility.md`，32405 B / 206 行。

**独立结论：三个主稿均 PASS，未发现需修改的实质数学论证。** 结论准确为：在实际内禀 rank4、11 个有标号的不同无向实体单位轴、hereditary density≤3 的 scalar-minimal 假设下，必 z=0，或 z=1 且十个非零 β 由二重五元 circuit 组成，同时唯一的单位 l∈6H_0（literal actual integer group）；两种均仅为必要结构，不表示可实现，更不表示整个平面可六染。有限分类的完整独立重跑、作者原代码的完整重跑、所有显式证书以及 affine 稳定子全复核均一致。未读 Cold1 主审，未发布。可选 stronger one-coloop 简化以另稿单独审核，不作为本三稿 PASS 的依据。

## 0. 精确上游接口及依赖

实际读取了旧稿 genuine_affine_density_three_rank_four_reduction_and_scalar_crt_residual_v1 §§5–6、rankfour_scalar_residual_gram_pencil_local_norm_and_exact_hex_type_exclusions_v1 §1、hereditary_density_three_optimal_two_adic_factorization_v1 §1、actual_ambient_parity_rechoice_nonloop_triangle_difference_and_low_loop_nucleus_triangle_avoidance_v1 §§4–5。另读取公开 `ranktwo-forced-lengthtwo-complete-index-two-exclusion.md` §6 的真实 primitive deletion 结论及两个 at-most-six 中央相位三带证明的公开入口。均作为已建立的数学输入，非把普通 3/6 色性假冒为中央/标量证书。

- 旧 genuine affine reduction 使有限 genuine minimal scalar failure 在 hereditary δ≤3 下具有 whole δ=3、r_Q=4、N=11；真正 relation rank s=7。不能从已知 ordinary s≤7 颜色结果推 scalar，作者正确停止于此。H=<S>_Z 为自由秩4实际子群。
- 任一单删除还生成实际 H：若省略 e 对 literal H' 的商为无限循环或有限 m≥2，则旧 scalar-safe 相位能沿保留实际关系延拓（无限自由；有限根等距间隔≤1/2，小于等于安全闭弧 2/3）。故任一实际 p 残数矩阵无 coloop，尤其实际 β rank4。
- 对任意真 proper X，|X|−b₂(X)−b₃(X)≤2。实际旧 mixed extension 在 G/(H_X+2G)、G/(H_X+3G) 的独立选择上用先三分之一步放入双半步安全子弧，后半步修复；选最大 excess 的 proper core 后普通两-matroid union 给所需独立分割。该输入不是 rational rank 替代 residues。由 H_X/pH_X→H/pH，b_p(X)≤r_Q(X)。
- 上游更强实际 affine flat 限定：非满 span 的 density 最多 1；余维至少2的 density 1 不可能；故此次 r=4 中 rank-two flat 至多4 original marks，rank-three flat 至多7。已从旧 §1 的 one-spare theorem 与 actual projected lattice extension 对照；不能用二元 plane 的容量代替实际 flat 限制。
- 公开真实 relation-rank≤2 中央三带与 forced length-two 完整排斥给出：如果 genuine bad-central A 之 relation rank 恰3，任何 rational noncoloop e 删除保持 rational rank、使 relation rank 降到2 并给实际有限 deletion index m。若 m≥3，m 的 central root 总可取；若 m=2，2e 是长2 actual 元，旧 theorem 提供中央 base 相位使 2e 值落 closed 2C 可取半根。二者都可按真实循环商约束延拓，与 bad-central 矛盾，只有 m=1。故 e∈literal H_{A−e}。rational coloops 可作为真正自由直和因子先除而不改变这一结论。这里直接核对旧公开 §6，未借前稿自己的新诊断。若真正 β(e) outside span of others，则 literal inclusion 不可能（只用正向 residue map）。新七-mark A 必 r_Q(A)=4 才可直接套 primitive deletion；若另有真正 central A 则可独立作半步修复，与 r_Q(A) 无关。
- 旧 public three-band at-most-six 包含真 additive character on generated group，而不只是 ordinary coloring。所有上述几何证明及 relrank 输入的**传递依赖**原样保留，包括经典二维对称 flatness、Wang–Xue arXiv:2612.28987v1 Thm1.1 的三维对称 flatness preprint（未独立重证该外部定理）、所用一般二维 Hurkens 宽度界、六方向 triangle 分支的椭圆曲线 rank/torsion/descent 和无 triangle 分支精确有限 integer/zonotope replay、forced length-two 的此前 mod-three/index 检查、此前 hereditary relative affine/W 与旧精确证书。此次 PASS 是在既有明确输入下验证新三稿证明，绝不删除传递依赖。

## 1. 三稿共同的七-mark rephase 与双基交换

记 z=|L|、L 为 literal S∩2H，B=S\L；β(B) 为真实非零标记，V=H/2H≅F₂⁴。B 跨 rank4 且无 coloop，L proper；mixed gap 在 L 上给 z≤b₃(L)+2≤6。真实 B dependence 空间 R=ker(F₂^B→V)，矩阵 M 真 row basis (t=|B|−4)；column c_e 非零等价标记 e 不是 β-coloop；若 c_e 是 column matroid coloop，则某线性 row combination 只在 e 非零，强迫 β(e)=0，矛盾。故 c 无 coloop。|T|=t 时 c(T) 满秩 iff restriction row space 到 T injective iff 无非零真实 β dependence 支持在 J=B\T iff J 是 β-basis。这是 actual residue duality，不假定 rational matroid 和 β 相同。

A=L∪T 必有7 marks。若 A 有 true central ψ_A，按 torus divisible 延拓到实际 H，再用 H 的实际自由整基给真实半 character θ，满足 2θ=ψ。A 的 θ 值两种半步都在 U=[1/6,5/6]（精确逆像 [1/6,1/3]∪[2/3,5/6]），其他 J 至少有一种（不可保留的开弧长度 1/3<半周）。在 J 随意挑安全位，T 的 free bits 由 c-basis 解 M a=0。ker M 正为真实 β 功能所有 B 上 evaluation，因为 row M 为全 kernel 的基且 β spans。χ/2 是实际 additive half character，L 位全为0并已安全。故 full scalar，矛盾。闭弧端点全部保留。这既不是独立任选不一致半根也不制造外部 group parity。

交换 lemma：对 coloopless 非零实际 list 分成 full basis J 与 independent I。给 x∈J，以 J 的 x-coordinate ℓ_x 判断。若 x∈span I，将 ℓ_x 作用于独立 I 展开，选一个系数 非零 且 ℓ_x(p)≠0 的 p，即可同时换基与换 I；若 x∉span I，全 list 无 coloop 使某 p∈I 有 ℓ_x(p)≠0，而 I 内任何改换 x 都独立。可用于真实 quotient，但**交换后的 rational rank 保持/提升必须另证**。各稿都另证，下面逐案。

## 2. 第一稿：z=6,5,4,3

### z=6
mixed gap 迫 b₃(L)=r_Q(L)=4；B 五个非零 β rank4 coloopless，唯一关系支持全部五个。所以任 T singleton 的补全都是 basis，唯一 T mark 既 β-coloop 又 rational noncoloop（L 满 rank4），七-mark lemma 成立。独立可选 dot-width 证明亦正确：六个 L 的 relrank2 给中央 θ；沿 physical unit a 的 dot-character t∈[-1/6,1/6] 添加保持 L 安全。B 唯一全五 relation 若某一 mark 双半步皆安全即可满足 parity。否则 2θ(a)+2t 的连续真实 lift 长2/3，必须始终处于同一个开 complement of C 的周期拉回区间（长度2/3且开），不可能。它无需另外引入格坐标或间隙。

### z=5
r_L≥3。B 六 mark，c-rank2，共有至少两个非零 c classes。r_L=4 时，若所有跨 c class 的 β 均相同则 connectivity 强迫所有 β 一个型，与 rank4 矛盾，故存在 c 独立且 β 独立的 pair。r_L=3 时至少四 B 位真在 rational L-span 外（七位 flat bound），至多二内。如果外位跨至少两个 c 型而所有相关跨型 pair β 相同，则又强迫全 B β 同；若外位全同 c 型，另型 B 存在，所有外位和另型位 β 相同，其余至多两内位，总 β rank≤3，矛盾。故选 pair 至少一实际外位使 A rank4。两个 β-coloops 不可能都为 rational coloops，因为 L rank≥3。成立。

### z=4
r_L≥2，B 七位、c-rank3。有双 c bases 时取 T 三位 c-basis、其 complement J 含 c-basis，所以 T 无 β relation，J 本身 β-basis。若 rank(L+T)<4：r_L3 时 T 全在 span L，删任一不降；r_L2 时 L 四位饱和实际 rational plane，所有 B projection 非零，缺 rank 意味三 T 投影同真正一维，删任一仍 rank3。用真实 β 交换将一个外 span x∈J 换入 T，删不降、加升，得实际 rank4。T 三 β-coloops 中至多2 rational coloops。

无双 c bases：两副 rank3 matroid union 给 |X|−2r_c(X)>1（七位）。r_c=2 意味六位且只留一外位 coloop，矛盾；r_c=1 意味四位同 c 型，五或以上强迫剩余两 q-projections 独立从而 coloop，故恰四 P 一型。其余 Q 三位的商秩2，三商向量为三不同非零型、无 coloop；由 annihilate P-line 的两个独立 M-row combinations 给 Q 上两个原 β relation，故 Q 的原 β rank1（全部相同非零）。若 L+Q 七位 actual rank≤3，则 mixed gap ≥7−1−3=3，矛盾。选 Q 两位使 L+Q' 满 rank4（r_L≥2），再任一 P 位 p。三者 c-basis；补四位由 3P+1Q c-rank2，所以 T 的真实 β relation space 只有一维，并由两个相等 β 的 Q' 提供。故 p β-coloop，由 L+Q' 已满 rank4 而 rational noncoloop，成立。

### z=3
r_L≥2（任两 distinct actual unit axes）。B 八位。有双 β bases 时与前类 repair 相同：r_L2、三 L 已占 rank2 flat 至多4，故 T 四位至多一内位，至少三非零投影；若 A deficient 皆同实际一维，删任何不降。r_L3 同理。交换添一个真外位即 rank4，四 β-coloops 非全 rational coloops。

无双 β bases：最大 proper deficient X 取 excess>0，则一次加入至多改变1，必 excess=1，且所有 outside residue 不在 span，任非空真实商子集 Y 由 inclusion maximality 有 |Y|≤2rho(Y)−1。c=b₂(X)∈{1,2}；c=0 因 nonzero 不可能，c=3 留一外 coloop；q=4−c≥2，E 长2q−1，删除商 coloop 会给 2q−2≤2(q−1)−1 矛盾。两-matroid union split E=J_basis+I_independent，|J|=q、|I|=q−1。另 K=X 里的实际 β-basis，T=(X\K)+I 补为 β-basis；I 所有 marks 相对于 T 是 β-coloops（独立商）。

c=1，X 三平行 β，任剩两与 L 的 rank≥3：r_L2 时最多一 X 内实际 plane；r_L≥3 自然。若 A deficient rank3，遗漏 k∉span 可换掉选中 X 中非必要的一位（保留至少一个真外投影）；否则 J 中真外 x 可商交换入 I，L+X\K 保证 removal no rank drop。实际 rank4 后两 I 的 β-coloops 至多一 rational coloop。
c=2，X 五位 β-plane，L+X 八位用 mixed gap 得 b₃≥4 hence r_Q=4。r_L4 任 K；r_L3 可留一个真外位 x 若非 β-coloop；若所有外位是 β-coloop，某 coloop p 的其余四位 β 平行、皆非 coloop，四位若全真在 L-span，会以 7−1−3=3 违反 mixed gap，故存在所需外位。r_L2 找两真实独立 L-quotient projection 使剩余三位 β rank2：若初选对的补三位全 v 型，v multiplicity3 时至少一 v projection 非零，能换入一个并保留一个非 v 于补；v multiplicity4 时四 v 的真 projection rank≥2，否则 L+4v 七位 mixed gap 违规，选双 v 留有第五不同型于补。取 K 为所留补中的 β-basis，L+X\K 真 rank4；I 唯一 mark 于是 rational noncoloop 且 β-coloop。成立。

故第一稿完全排除 z=3..6。Theorem G 真 intrinsic β 总秩4、z≤2 因此可用于所有该类假设的实际 nuclei，得到 weight≥6 且每个真实三角非全零；zero list≤5、rank-two bound4 ⇒ relrank≤2，故真正中央 phase。它的 ambient extension 和 relative mixed packing、relative q1 frequency hypotheses 仍是独立假设，特别不能从本结果推出 H₀/2H₀↪G/2G。

## 3. 第二稿：z=2

两 L distinct unit axes actual rank2；B 九位，rβ=4，coloopless。无双 bases 时 maximal excess>|B|−8=1，恰2；X=2c+2，E=2q−1 及真实商 |Y|≤2rho−1 无 coloop，c=1或2（c=3 留一原 coloop）。同样 split。
c=1，四平行 X、选三，L-span 真平面至多四 total marks，故 X 最多二内；留三必 rank≥3。缺秩3 时，若 K singleton 真外则删一选中但保留至少一原真外位；或向商 I 交换 J 中真外位。rank4、I 两 β coloops 至多一 rational coloop。
c=2，六位 X 与 L 成八，mixed gap 强迫实际 rank4；投影零至多二。真独立 projected pair 的补四位若全 v：multiplicity4 时至少一 v 真投影非零，换入兼留另一非 v 在补；multiplicity5 时该五 v 的真投影 rank 必2，否则与 L 七位 b₂=1,b₃≤3 违 gap。可选两 v，使补仍 β rank2。K 选在补，L+X\K 真 rank4，I singleton 是所需非 rational coloop。每步都是原 indexed mark，不相同 residue 合并实体。

有双 bases 时短 circuit repacking 完全正确。从补对 J4 basis、T5 span4，T 的唯一二元关系支持 R 是长度2..5 的 circuit（nonzero）。若长4/5，删 e∈R 仍为 basis。对 p∈J 若 β(p) 是 R 中 U（1或2位）之和，ℓ_p(sum R)=0，而 ℓ_p(sum U)=1，故有 e∈R\U 的 ℓ_p(e)=1，交换 e,p 保双 span4，并使唯一 circuit 为 p+U 长≤3。

R 长5：五向量与十 pair sums 均不同非零，彼此不交，否则出现长度<5 的 relation，正好全部15类型，故任 p 可交换。R 长4：rank3 W 内四型加三 pair-sum 型恰七非零型；若 J 有 W 内 p，按上法。否则 v0∈T\R 和 J 全在同一 affine coset，共五位 P。任三个不同 P 型独立（非零、不等，三个位在商的和非零）；其 span 与 W 交 rank2。若恰一 duplicate pair，留 pair 与 R 除 s 的三位；另三 P span3，择 s 不在其 W-intersection，使新 J basis，新 T 包 pair 且 spans，短2 relation。有五不同型时固定 r∈R，八点 coset 被 translation by r 分四 pair，五点必择 whole pair a,b with a+b=r。余三 P 给一 W-intersection rank2；四 R sum0，在 W/intersection 的非零数正且偶、至少2，择 s≠r 使补 J basis。T 包 a,b,r 三关系与 R\s basis of W，故 rank4、唯一短3。没有偷把 β-circuit 当真实 rational circuit。

应用：短2 时 T 有3 β-coloops，L rank2 ⇒ 至多2 rational coloops；短3 时两个 β-coloops 若同为 rational coloops，删后 L+R 五 actual unit marks 落 rank2，违 flat bound4。A rank4 因 T rankβ4；七-mark criterion 终结 z=2。第一与第二稿的 necessary z≤1 精确成立。

## 4. 第三稿前半：z=1 的不双基、true rank-three core 和简单类型几何

一般 T6 补 β-basis，A=l+T。若 T rankβ4，A真 rank4；任何 β-coloop 若非 rational coloop 已使 scalar。故原证明只用较弱条件：(i) 两个 β-coloops 不可能（若同为 rational coloops，删二得五 actual marks 真 rank2）；(ii) 一个指定 β-coloop p 则 Q=T\{p} 与 l 的真实 rank3 被证明。若两个 Q 核的交有 β rank≥3，则 actual rational rank≥3，或交≥4 indexed marks 与 l 合共≥5 真不同 axis 故同样实际 rank≥3；两真 3-spans 必相同。合并后的集合仍保此论证，不能只用重复 β-type count。主审下文不用可选 one-coloop 更强筛选。

无双 bases：最大 excess>2 ⇒ 恰3，X=2c+3，quotient E=2q−1、coloopless，c=1或2；c3 留一原 coloop。c=1 五平行 X、选四，与 l 五位实际 rank≥3。若缺 rank 恰3，交换 omitted k 外位时保留至多二原 X 加 L 的真 rank3 basis，删另一 X 不降；或者用 quotient I/J exchange 保 rank。两个 β-coloops I 不能都是 rational coloops。c=2 七 X，加 L 八位 mixed gap 迫 r_Q=4，实际 L-quotient 投影 rank3，所有 X projection 非零（原 unit axes distinct）。选真独立 triple，补四 β 全 v 才需 repair。v multiplicity4 时任 v 投影可取代独立 basis 中一位并将其另一型放回补；multiplicity5 时五 v projection 至少2（否则连 L 六位 rank≤2 违 flat four），若3选三 v，若2选两 v + 一个真外投影的非 v，补总留另一非 v；multiplicity6 时 L+6v 七位 b₂=1 ⇒ b₃≥4 ⇒ v projections rank3，选三 v，补仍非 v。K 取所留补中两个 β-basis，L+X\K rank4，I singleton 给 contradiction。无双基分支通过。

简单十 β 型下，任 F₂³ hyperplane W 中四不同非零型已 rank3；任 W 外三个不同在单 affine coset，必独立，其 span∩W rank2；五不同外型必 rank4（任 rank≤3 subspace 外 coset 最多4）。High W ≥5 actual B marks。
- 5 interior：五外型含 basis J，余 p，Q五 W marks span3；T=Q+p 有指定 β-coloop，故真实 rank(l+Q)=3。
- 6 interior、4 outsider：选一个 interior s 与三外 J basis；若四外 rank4，各三个 span 的全交零，任非零 s 可选 omitted p；若四外 rank3，任三均给同 span，与 W 交 dimension2，仅最多三 interior 型在交中，故至少三 s 可选。取两个不同 s，两个 Q5 重合四 distinct β rank3，合并为 all six interior 的真 rank3。
- 7 interior、3 outsider：固定 p 入 T，u,v 入 J；span(u,v)∩W=line d=u+v，商 W/d rank2。任选两 W indexed marks 使 quotient bases，即得到 J4、T 的其余五 W 类型 Q span3 及真 rank3 核。基础 basis exchange graph 连通，相邻两组 Q 共有四 distinct 型 rank3 hence true span equal；每一个七 interior mark 都可从所选 quotient basis 排除（每一非零 quotient type 有两代表，d 型零从不被取）。故七 W mark+l 八 actual axes 都在真 span3，违反 bound7。

不同 high W 的各自真 rank3 space 不同：W1∩W2 rank2 至多三 distinct inside，两个 ≥5 的 B_W 联集≥7，加 l 至少8 actual marks，不可同真 rank3。固定任一 b，有七超平面过 b，每个另外九不同 β 位在其中恰三次，总 count 34。如至多两 high，其余≤4、高≤6，则≤32，矛盾；故至少三 high 过 b。如果彼此仅共享 b，则至少 3·4=12 其他不同 marks，超过九，故有两个 high 另共享 q。真实两 rank3 空间在 rank4 全空间中的交真 rank2，包含 l,b,q，三者 genuine distinct unoriented unit axes。

归一 rotation l=1，q=a+c b，a,c∈Q 且皆非零（否则原两 actual axes rational proportional，unit 强迫±相等）。|q|²=1 ⇒ Re(b)∈Q，Im(b)≠0，平方正有理，故该真正 rational plane 为 Q+Qi√d，d positive squarefree（d=1 允许）。不同 d 对应不同平面；不同 squarefree d 的 √d（包括1）在 Q 上独立，标准 multiquadratic sign-character projection：不同 squarefree prime products 对应不同 sign characters，可用全符号平均取各系数；实 1 又独立于 purely imaginary generators。故 V_S 真 rank4 至多三种这样的平面，每个含 l 并至多再3 actual B marks；覆盖十 B 与 3·3=9 矛盾。实 geometry 和 actual rational rank 缺一不可；没有误用 ambient parity 或简单 β rank 等于 r_Q。原简单分支完整有效。

## 5. 第三稿有限分类与显式证书：两种完整执行

把某 actual ordered β-basis 搬到 1,2,4,8，去掉这一组各一份，剩六型的 multiset of 15 nonzero，binom(20,6)=38,760。每个 indexed repeated 原类型仍独立计数。排除 full-list coloop、要求有 J4 及 complement T6 spans4（等价有双 disjoint basis）；拒绝任何存在 ≥2 β-coloops 的此类 complement；在 repeated 上用规范键将所有等价 list 合并。对每个 GL map 若某 ordered 支持 basis 的 preimage→standard 则且仅则输出含 standard types；所以作者 canon 遍历 ordered support bases 和我的遍历全部 GL 并只留含标准基的像等价。无物理 realization claim。

独立运行采用完全不同于作者 Gaussian pivot 的真 XOR span mask `span=1; for v: new=span∪{w XOR v:w∈span}`，rank=log₂(popcount(mask))；遍历10位掩码的全部210个四索引 J。另生成所有有序独立四元组 (a,b,c,d)，总 GL(4,2) 元 20,160，逐一将标准 basis 映到它们，以像含 1,2,4,8 作归一过滤，并取排序十 hex string 的 lex min。完整执行输出：
```
[38760,34545,34083,139]
1112468ace   4
1122447788   4
1122447789  22
112244778b  18
11224488ff   1
1122478bcf  22
1123468ace  68
```
分别标准化列表数、no-coloop and two-bases 数、其中重复数、原 ≥2-coloop 测试的重复 survivor 数。另逐字提取作者 JS 仅将 console.log 换为 tool text 并独立完整重跑，所得 totals 和上述七键计数完全相同。以上计数是 normalized representatives multiplicity，非 GL orbit size。

独立用 Set XOR spans 又核算六个排除 key 的**全部 16 行**原证书（每行 Q rank3、T=Q+p rank4、actual complement J rank4 且和稿列 J 一致）。合并独立 replay：
```
1122447788 : 2 rows, share (4,6,8) beta rank3, union 7
1122447789 : 2 rows, share (4,6,8) beta rank3, union 7
112244778b : 2 rows, share (4,6,8) beta rank3, union 7
1123468ace : 2 rows, share (3,8,10) beta rank3, union 7
1112468ace : 4 rows, two rank3-overlap(4 indexed) -> unions size6 each;
             final overlap (1,2,3,8) beta rank2, FOUR indexed; union8
1122478bcf : 4 rows, two rank3-overlap(4 indexed) -> unions size6 each;
             final overlap (1,2,3,4) beta rank2, FOUR indexed; union8
```
互相重合的四索引即便 β 重合仍是四不同实际轴，连 l 五位故真实 rank≥3。前四键的合并各7 B + L=8，后两8 B + L=9；全在真 rank3，违 ≤7。剩唯一键 11224488ff；类型 {1,2,4,8,f} 皆二重，其唯一关系 sum all five zero、任四独立。主证明不依赖 optional one-coloop 筛选。

## 6. 最后共同六整除：gamma(l)=1 affine 稳定子及 F₂ 奇偶

现在仅 doubled five-circuit。假设 λ=l+3H ≠0，affine slice F={γ∈(H/3H)^*:γ(λ)=1} 真实 affine dim3 over F3。合法 mixed character ψ=b(β)/2+γ(ternary)/3。b 在五个二重组的位 b_i 正好 even assignment，来自唯一二元关系（rank4）；不把五位当独立 arbitrary。l 的 b=0且 γ=1，故中央1/3。group mark b_i=0 时 iff γ nonzero 才 central；b_i=1 时 iff γ zero 才 central。真实 split 是两个 ternary 评值仅一个为0；有 split 又有 nonsplit，则 nonsplit 可同时 central 两个，split 可任取 b_i 保恰一并校总 parity。故选一 nonsplit pair 两位及其他每组一位共 T6，补四独立类型 ⇒ 真 seven-mark 中央，矛盾。同理全 nonsplit 可中央 iff both-zero groups #even。因此所有 f_i split functions 相同，若共同为0则 both-zero #odd。

非零公共 f 的 translation stabilizer 核查：零集 v=0 为 F；v=kλ,k≠0 为空；otherwise 为九点 affine plane，法向为 v mod λ 在 quotient W₃/<λ>。f=两零集 symmetric difference。两 constant 非零差为全 F，normals0；一 constant one plane 是单 plane 或 complement，只有 common kernel 方向保持；parallel different planes 的并为两个 affine levels，也只有共同 kernel。nonparallel normals 独立时 quotient by common annihilator 得 F3² affine grid，两线的 symmetric difference 4 points；任何非零 translation 有秩3周期、轨道均3，不可能保持4点。因此 stabilizer 恰两 normals 张成的 annihilator，包括所有仿射 offset edge cases。若五同非零 f，stabilizer 相同而 perfect linear pairing ⇒ 五组之 pair-normal span 同一、维≤2；全部真实 γ-residue images 以及 λ（后者投影0）不能跨真实三维 W₃/<λ>，与 H 实际由 S 生成矛盾。故所有 f≡0，pair 零集一致。

g_i 为每组的 both-zero indicator，常量或一真实 affiliate plane；g_i 的非零法向 projective type 合计须 span quotient rank3（原两 normals proportional or zero），至少三个不同类型。每 γ 上 ∑g_i=1 (F₂)。固定真实出现的法向 u，三个 level u=t 各9点，将关系在每个 level 上按 F₂求和。其他 type 之 plane 与 level 正交独立条件下交3点，奇；常量贡献9倍，奇；同类型 plane 重合则9点贡献1，其他同型 level 不交贡献0。各 level RHS=1，故该 type 三层重数 mod2 都相等，一个实际出现 type 若全部偶至少出现2次，若全部奇至少3次。三种以上 type 要最少6个 g_i，与五个矛盾。所以 λ=0；结合 l∈2H，在实际任意 integral basis 检查 l∈2H∩3H=6H（不是某 rational saturation）。

额外独立有限核对：λ 正规化为第四坐标，枚举81个 ternary vector 的全部有序 pair 6,561，在 γ slice 的27点生成 indicator，再遍历全部27 translations，对非零 symdiff（6,400 pairs）逐点检测 stabilizer 是否恰 actual pair-normal annihilator，0 mismatch。非零 f 的大小计数：9→312, 12→5616, 18→468, 27→4。独立 projective normals 的 level pair 共5,616 个，全部交点数3（0 mismatch）。这是辅助验证；解析稳定子/奇偶证明本身充分，未靠抽样。

## 7. 准确归纳与范围

三稿符合 actual additive literal group、true residue ranks、physical unit norm 的全部前提。第一稿消 z≥3，第二稿消 z2，第三稿消 z1 下所有非双五 circuit 与 l∉3H。故只有 z0 或 z1 doubled5 且 l∈6H₀。没有证明这后一类存在、不能将 β 计数视作 actual unit realization，也没有解决 z0。不能删去上述真中央旧定理的证书/外部文献依赖。旧 low-loop triangle-activation 为 intrinsic now applies to every hypothetical actual scalar minimum，但它到 enlarged ambient group 的 extension/kernel 和 actual relative packing 仍须分别证明。任何 hereditary-density-five W、一般 hereditary-density-three scalar、ordinary 六色与整个 Hadwiger–Nelson 问题的全局结论均未由此取得。

主稿 PASS，未发布。
