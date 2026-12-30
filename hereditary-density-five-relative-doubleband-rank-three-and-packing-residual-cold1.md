# 独立 Cold1：相对 doubled-band 仿射目标定理与密度五装包剩余

**结论：PASS（按作者明确列出的既有数学定理接口）。** 审阅对象 `hereditary-density-five-relative-doubleband-rank-three-and-packing-residual.md`（22,460 字节/115 行），独立重建证明，未读本稿其他审查。新一般无环关系秩≤2、遗传双稀疏关系秩≤3的任意仿射 nearzero 定理及实际 W 拼接成立；density-five 的主应用严格附加 δ(F)=3，不得提升到整个 hereditary δ≤5 或全平面结论。

## 1. 实际群、真偶行、保 W

固定有限实际单位方向列表 D，F 真子表，H=H_F、G=H_D、V_F=Qspan(F)，投影 v_e∈V_D/V_F。I,J 是外表的分割，I 有理独立模 V_F，J 的实际类在二元向量空间 B=G/(H+2G) 中独立。这里二元类不是由抽象有理行随意 mod2 得来，也不是 H 的饱和商。对
    A={a∈Z^J: ∑ a_j j∈H}
逐行 reduce mod (H+2G) 得 ∑ a_j β_j=0，独立性逼每个 a_j 偶。因此 K=A/2⊂Z^J 并包含于饱和投影关系格 R_J=ker(Z^J→V_D/V_F)。两者有相同 Q 行空间：每个 R_J 的实际整数行的真和在 V_F，把它写为 F 的 Q 组合，再乘清分母整数 n 得 n a∈A；因而 n a∈K 亦可（2 n a∈A），满秩有限指数。无需 K=R_J。

给任一 F 上真正 W ψ_H。只在 K 上定义 λ(k)=ψ_H(∑2k_j j)，这是字符，**不是**对一般 k 写 ψ_H(∑k_j j)，后者真和未必在 H。把 λ 扩到 R_J 是利用 R/Z 可除性延拓子群字符；不会把 H 的实际方程偷换为必须满足一组错误的除二值。若对扩大的仿射行组有 y∈L=[−1/3,1/3] modulo 1，因 2C=L（C 为闭 [1/3,2/3]），每个 y_j 可任选一个 z_j∈C 使 2z_j=y_j。于是对所有真正 a∈A，写 a=2k，
    ∑ a_j z_j = ∑ k_j y_j = λ(k) = ψ_H(∑ a_j j).
故在 H+ZJ 上赋 ψ(h+∑n_j j)=ψ_H(h)+∑n_j z_j 定义良好，由可除性扩整个 G。注意这里只是选相位，未插入群中 q_j=j/2。F 的旧非中央集合及每个近零抬升不变；J 全中央；新增非中央是 I 的子集。新增 lifts 在第一坐标投到 V_D/V_F 后是 Q 独立的，故它们自由且与旧 lifted subgroup 真直和，给每个新的 parity1，与旧 parity 拼接得真实 W。既不用把 intrinsic parity 扩至环境 mod2，也不用 F 本身 scalar。

## 2. 任意仿射目标、Haar 接口及 full flat 收缩

对任意有限有指标非零 rational vectors v_i （可重合、平行、不同长度、任意 Q 维），实际生成群 L_v 自由有限秩 r；关系格 R=ker(Z^S→L_v) 饱和。τ 任意 R→T 字符，先扩到 Z^S，得一个不必安全的 y^0。所有无安全约束的解与 y^0 的差消灭 R，故恰是 α∈Hom(L_v,T) 的坐标评价 α(v_i)。这是连通 r 维 character torus。任一有理独立指标子表给自由子群，其任意相位均可延拓到 L_v，故评价到相应 T^m 为满射连续同态，Haar 推为 product Haar；仿射平移保持分布。非零单坐标的 forbidden open arc (1/3,2/3) 精确概率 1/3，没有假定所有坐标独立。

Full flat X 含全部列表中落于其有理 span 的向量。先解 restricted τ 的 row lattice，确为 R 中支撑于 X 的全部行，固定 y_X。对 a∈R，投影 π(a) 为外坐标。τ(a)−∑_{i∈X}a_i y_i 只依 π(a)（两个 lift 差在已解真实行核），并为字符。π(R) 满秩于 quotient vectors 的饱和关系格：任一 rational zero row modulo span(X) 可用 X 的有理组合补内部分，清分母后成为原真整行。故仍可延拓目标然后解，外解和所固定 y_X 对**每条原行**兼容。因是 full flat，剩余 vector projections 非零；关系秩恰 s'=s−(|X|−r(X))，用剩余指标数与商有理秩相减可验。若 X 非 tight，遗传双稀疏无需保留；只有 |X|=2r(X) 时，任意外 Y 由 |X∪Y|≤2r(X∪Y) 减去 |X| 得 |Y|≤2ρ(Y)，精确保留。反复收缩时必须以上一步商为准逐次核实 full/tight/looplessness，作者的 flag criterion 是充分条件而不是机械保证任意高秩皆可分。

## 3. 定理 A：loopless relation rank≤2，任意仿射 nearzero

s=0 无约束；s=1 取真基行 a。非零 v 排除 1-support 行，||a||₁≥2。闭盒 [−1/3,1/3] 的线性像为长 2||a||₁/3≥4/3 的闭实区间，模一满圆，满足生成行即全部。

s=2 取**实际关系格的整基** R0（一行目标对应一个 torus 坐标）。Z=R0[-1/3,1/3]^n 满维紧凸中心对称体。仿射 target t 的解等价 (Z−t)∩Z² 非空。任一非零整 covector m 的宽为 2||mᵀR0||₁/3。基行的整组合恰原真关系行且非零 m 对应非零 relation。已声明并保留的 Wang–Xue arXiv:2612.28987v1 Theorem 1.1 输入是中心对称 lattice-hollow body 的格宽≤其维数；这里使用的仅 d=2,3，不作任何对非中心对称凸体的无根据推广。未独立重新获取外部论文。

若没有 ℓ¹≤2 的行，w(Z)≥2。检查作者处理**闭**目标覆盖的严格性：假设 Z−t 连边界都没有整数点，则紧体到闭离散格有正距；以它自身对称中心作比率 1+ε 的微扩张，Hausdorff 位移至多 ε 乘其最大半径，小到仍避所有格点，仍中心对称而格宽乘 1+ε，严格>2。与 W–X 冲突。因此在 w=2 的边界也必有闭盒解；没有从「hollow interior」直接误推闭体不能恰等宽。d=3 要用 w>3 时同一论证当然也适用，其实无需微扩。

剩余有 ℓ¹=2 的行（排除 ℓ¹=1），两支持、系数±1，即相同或相反有理向量。取其共同直线的 full flat X，|X|≥2、rank=1；总 s=2 ⇒ |X|≤3。X 的 restricted affine 目标用上述一维连通 Haar torus：每个非零坐标 forbidden inverse image 为非空开集、meas=1/3，两个无法覆盖。三个若覆盖，则三者测度之和恰一；各二交测度必须零（有限组 ∑ indicators≥1 且期望=1）。非空开交在 Haar torus 必正测，故三个开集两两不交，这和连通性矛盾。于是有共同 closed L 解，允许恰端点。这里即使有理频率为整数多倍、仿射 offsets 不零，也因各非零坐标评价满射而成立。收缩整 full line 使剩余 loopless 且 s'≤1，直接解 induced target。没有假定该 short row 与随选另一行构成整基。A 成立。

## 4. 定理 B：遗传 |X|≤2r(X)、s≤3

s≤2 已有 A。s=3，无 ℓ¹≤4 行时每非零 covector 宽≥10/3>3，W–X d=3 给所有 target；同前 closed-box 解释。

若有短行：
- 支持≤3（或者任何存在的小至三项依赖，即使其整数行很长）则 full span flat X 的 r_X≤2、|X|≤2r_X≤4，正 relation rank ≤2。A 解它，full-flat contraction 给无环剩余且 s'≤2，A 再解。非 tight 不声称原遗传存续。
- 剩下短行为支持四、每系数±1，且可设不存在任意≤3项依赖，故这四向量 rank=3。其 full flat 大小为 4、5、6。前两种 s_X=1,2，A 两段即结。6 项为真 rational U_{3,6}（所有≤3独立，rank3），其 s_X=3，用下面精确 Haar 论证。

对 X 的任意 affine offset，T_i=1_{coordinate i in forbidden open arc}，每项 p=1/3，任意不同三项**联合独立**由第2节评价满射保证；大于三项无独立假设。N=ΣT_i，三阶 factorial moments 分别
    EN=2, E[N(N−1)]=6·5/9=10/3,
    E[N(N−1)(N−2)]=6·5·4/27=40/9.
故 EN²=16/3，EN³=40/9+3·10/3+2=148/9。验多项式
    p(x)=−(x−1)(x−3)(x−4)/12
在 x=0,1,...,6 的值依次为 1,0,−1/6,0,0,−2/3,−5/2。逐点 ≤1_{x=0}，不能把 p 当恒非负。p 展开为 −(x³−8x²+19x−12)/12，故
    E p(N)=−[148/9−8·16/3+38−12]/12
            =−[ (148−384+234)/9 ]/12
            =1/54.
因此 P(N=0)≥1/54>0。是真任意 affine target 的概率下界，对任意 rational frequencies，不仅零 offset 或某个中心对称极端 target。端点属 closed L；Haar marginal 连续已足够。该 full flat 收缩后 s'=0，外 quotient 无环且 independent，解 trivial。B 成立，无新计算枚举。其宽 8/3 的 short-row case 不被 d=3 flatness 单独错误处置，确由三阶矩补齐。

## 5. 前置公开依赖和 density-five mixed packing

核对旧 `hereditary-density-four-W-fullspan-or-scalar-critical-flat.md` §2/3：其极小 non-W 的 deficit gap 证明**确适任意 h**，并无必须 h=4 的要求。任意真子表 W+两份有理独立吸收令所有真子表 δ<h；若真非满秩 gap-one，则 quotient 2q+1 的 surplus-one central extension（q=1 的实际三点真行也覆盖）把 δ=h−1 排除，得 δ(X)≤h−2。核对旧 mixed-cut：r,b 都是全 D 的方向拟阵，b 是 actual G/2G；无 disjoint full bases 的并秩公式找 m(X)=|X|−r(X)−b(X)>h 的 inclusion-maximal F。非空 Y⊆E 的 m(F∪Y)≤h 和 singleton 两秩和≤2 给 m(F)=h+1、每个 outside element 在两拟阵收缩均非环；ρ(Y)+β(Y)≥|Y|+1，取 Y=E 由 m(D)=h 达等号。F proper nonspanning。原 scalar mixed gluing 从 F 真 scalar θ 出发，I=1/4、J 的真实半位选择保 F，得 D scalar ⇒ W。这些接口均先于本稿，非把 h=4 的最后结论误外推到 h=5。

另一方面 `six-colors-relation-rank-thirteen.md` §1 的对应作者源 `six-colors-relation-rank-thirteen.md` Theorem1 是对 **所有子表** δ≤2 之 actual scalar six-band 字符，不是该文 relation-rank13 的 ordinary 结论；其旧半移 induction 的输出类型正确，保持此前 W–X 等传递依赖。

现在设 D 极小 non-W，h=5，且没有 actual G/2G basis 的 rationally spanning complement。上面给任一 critical F 的 m(F)=6。两收缩拟阵并按每个非空 Y 的不等式（空集 0≤0 单独）可将全部 E 分为 I rational independent、J actual β independent。ρ(E)=q，若 I 不满秩，从 J 移一个 quotient rational class 不在 span(I) 的指标进 I，重复至 basis，J 子集仍 β independent；不假设某种三拟阵公共基。F 真子表，本身有 W；若还有 scalar，上段旧 scalar 拼接 D 得 W，故 F 不 scalar。F 所有子表非张满于 D，δ≤3。若所有又≤2 则旧 scalar 定理逼 F scalar，所以**至少有一个 δ=3 的子表**。不保证这一特定 δ3 子表本身非标量，也不保证 F 的总 δ=3。数值恒等式 m(F)=δ(F)+(r(F)−b(F))=6，因此 δ(F)=6−(r(F)−b(F))；不替代额外等式假设。（正文用“nonscalar sublist of density 3 can lie...”的示意宜理解为：若有这种表，加有理自由方向不改变旧非标量限制且降低 δ；新推导仅保证存在 δ3 子表。）

主应用**另设 δ(F)=3**。|E|=|D|−|F|=(2R+5)−(2r(F)+3)=2q+2。如 rho(Y)<q，则 F∪Y 真非张满，δ(F∪Y)=3+|Y|−2rho(Y)≤3。故每个外表的非张满 Y 真满足 |Y|≤2rho(Y)，不对张满 Y 作同样断言。取任意上面的 packing E=I⊔J、I quotient basis、J actual β independent，|J|=q+2。投影无环已由 maximal cut。J 若满秩 q，则 s_J=2，A 无需双稀疏；结合 §1 把 F 的 W 延到 D，矛盾。若仅缺一维，r(J)=q−1，则 s_J=3、J 的全部子表都非满秩，恰为 B 所需 hereditary |Y|≤2rho(Y)；一样给 W 矛盾。任何满足 §2 的真可解 flag 的 J 亦同理排除。于是**每一个**这种 I-basis/actual-β-independent J 都有 r(J)≤q−2、s_J≥4，且因自身非满秩，
    q+2=|J|≤2rho(J)≤2q−4
推出 q≥6。q=6 只是剩余允许的下界，未建立存在性。这是任意总方向数及 q 的结构必要条件，并未证明所有 packings 必能近张满。因此没有获得一般 δ5 no-fullspan 矛盾。

若 F 总 δ 更小，令 a=5−δ(F)≥2，则 |E|=2q+a, |J|=q+a,s_J≥a；仍可使用各 affine sufficient criterion，但一般只有非满秩 Y 的 |Y|−2rho(Y)≤3−δ(F)=a−2，a≥3 时已不是 hereditary≤0。特别 a=3 满秩 J 虽 s_J=3，仍需独立证明所有子表双稀疏，不能由 gap 直接得（小 q 时甚至整体 |J|=q+3>2q）。F 的 δ3 子表不变成 F 自身 δ3；fullspan density5 分支也没解决。作者最后保留此范围正确。

**审查终结。** 新相对相位定理、收缩 flag、全 short-row case 处理及 U_{3,6} Haar 三阶证书均通过。未发现需修改的数学论证；仅建议公开表述中把 δ3 子表与非 scalar core 的性质分开以免误读。保留 Wang–Xue v1 Theorem1.1 的直接/传递假设。本成果不声称整 hereditary density-five、一般高关系秩或六 vs 七的全平面结论；没有任何数值搜索冒充证明。

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

