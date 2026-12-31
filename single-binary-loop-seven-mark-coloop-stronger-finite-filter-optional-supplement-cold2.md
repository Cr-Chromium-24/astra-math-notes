# Cold2 独立审核：可选 one-coloop 强筛选（单独候选，非三主稿依赖）

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

2026-12-31。对象 `single-binary-loop-seven-mark-coloop-stronger-finite-filter-optional-supplement.md`，5,300 B/46 行；在三主稿原版的全部独立审计和分类已通过之后单独审核。**PASS。** 这是同一 scoped necessary doubly five-circuit 结论的可选短证明，不是新的 residual elimination，不替代原稿 Cold2。

## 1. 较强 one-coloop sufficient 条件

精确置于 genuine scalar minimum: actual H rank4、11个 genuine distinct unit axes、一实际 β-loop l，十 nonloop，已排除无双 β bases 分支。T 为6 indexed marks，complement J 真 β-basis，T rankβ4，某 p∈T 为 β-coloop。A=l+T 的真 r_Q=4；actual integer relation rank3。由于 l 为 loop，p 的实际 residue outside all other A marks 的 span。

若 p 非 rational coloop，公开 primitive deletion theorem（真实 relrank≤2 base 与 physical length-two complete exclusion 的 §6 推论）说明坏 central A 必 p 在其他 A 的 literal 整生成子群，不允许上述 residue。故 A central。若 p 为 true rational coloop，则实际 group H_A=H_{A−p}⊕Zp，且 A−p 六个确切不同无向单位轴。直接读取公开 “six-unit-directions-containing-triangle.md” 与 “six-unit-directions-without-triangle.md” theorem：二者联合给 at-most-six 的 genuine additive central three-band on actual generated group，**不是普通 three-colorability**。故选该 actual H_{A−p} phase，在自由 p 因子赋任一个 C phase，得 A central。两情形可用真实 seven-mark half-rephase：extend A 到 actual H，真实 half θ；T free bits correction with M columns basis（J actual basis），l 固定 β=0，得到 full scalar，矛盾。于是任何 spanning T with complement basis 的实际 β-coloop（哪怕一个）都不可能。证明不要求 p rational noncoloop 才修复，不从 β coloop 推 rational coloop。

完整保留两个旧 at-most-six theorem 依赖：triangle 分支的 rank-three physical split、椭圆曲线 rank/torsion 与 2-isogeny descent、exact finite relation verification；no-triangle 分支的经典二维 symmetric flatness、Hurkens planar bound、Wang–Xue arXiv:2612.28987v1 Theorem 1.1 的三维 symmetric flatness stated preprint 及精确 bounded integer/zonotope verifier；旧 primitive length-two theorem 及其旧 modulo-three/actual index 证书，其余两-matroid union、mixed gap、actual rank2/3 flat inputs 等传递依赖不删除。这里只用其已经建立的相位接口，未独立重证外部文献。

## 2. 独立有限完整重跑与代码本身审核

在主稿首次独立运行时已同时记录更强 β-coloop filter 而不依赖本补充：采用 XOR span masks + 枚举每个 normalized list 的210个 J 掩码，检查 rank(J)=rank(T)=4 并删 T 任一索引测 rank drop；独立结果 simple viable 462 全排，repeated viable 34,083 中恰一 survivor，标准化 key=11224488ff。共 38,760 种，而且不曾仅测试重复类或用 canonical orbit 代替全集。

另用逐字提取本补充自带 JS（只改最后 console.log 为工具文本返回），完整执行得到：
```
{"subspaces":67,"counts":[38760,34545,462,34083,1],"survivors":["11224488ff"]}
```
核其代码：
- 十六位 span mask bit0 代表 zero vector。add(S,x) 并 S+x，正好 span(S∪{x})，XOR 位运算真实二元加法。subspace BFS 遍历从 {0} 经任意 x extension 的所有空间，数量67（1+15+35+15+1）；id 与 full mask=65535 正确。
- trans 表是合法单向 span-extension 索引；subset recurrence 取 lowbit i，将其余较小 mask 的 span 与 B[i] 扩张，这是真正每原索引的 span，重复类型没有误合并。Uint8 足够67 states。
- normalized list by standard types + six-multiset 非降序从1..15 的枚举完整；若原有 full basis，可选有序变换搬到标准 basis 并保 multiplicities，故必在枚举中。38,760=binom(20,6)。
- no-coloop 按每个 full mask 单 index delete 真实 rank4；two-bases 以 J4/T6 都跨全 V 判定（T 内任 basis 就和 J disjoint），正确。anyColoop 在此类 T 删任一个 indexed mark 的 span 不再 full 即真 coloop，break 可合法 reject，不影响统计 viable 或 simple/repeated。
- 恰一个 normalized survivor 已含标准基，不需 canonicalization。其五类型 1,2,4,8,f 各两份，任选四组独立，五组唯一全和为0；在每个可合法 T6 中没有 β-coloop，逻辑与 count 一致。

## 3. 结论与范围

可选 one-coloop filter 在保留旧 at-most-six true-phase 文献/证书前提下，直接排除全部 simple 462 与六个原 repeated survivor orbits，可以替代原第三稿的 simple geometric 和 explicit multi-core proof 作为一个更短独立 route。它仅取到同一个 doubled five-circuit β residual，不证明 l 共同六整除，第三稿原 gamma affine stabilizer/parity 证明仍必须使用（已在主 Cold2 独立通过）。也仍需上游 no-two-bases 和 z≥2 的结果；z0 不动。无 full plane、没有证明真实反例存在、无 ambient H₀/G 扩展。主三个作者稿并非依赖这份补充，单独审稿结束，未发布。
