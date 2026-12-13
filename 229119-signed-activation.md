# A signed activation alternative in 229119

Use [the projected start](229119-projected-start.md), including its relabeling. The primary hue in this proof is 1. For the single selected clopen block at a large component \(C\subset F_1\), take the simultaneous whole-site totals of that proof. Each site's nonzero neighbors of 1 belong to \(2345\); call them the ports of the site. In the block, keep all such sites with at least one port. There is at least one, each has at least two by balance, and each port \(x\) has a partner at a **different** site of the block with the same port, on a common compact continuum of \(F_1\cap F_x\). Indeed take one common subsequence fixing all nonzero incidences in the finitely many sites and the choices of incidence paths in the signed pairing argument of §3 there. At every site with port 2 retain also one nonzero \(2j\) from that proof. Write \(S\) for the support, \(G\) for the robust graph.

At a site, call an exact pair active if both labels belong to \(S\) and the pair forms the exact support on a nondegenerate open arc of its unit circle. We shall force an active pair from \(12,13,14,15,23,24,25,34\) involving a label of \(\{1\}\cup \text{ports}\) at one of these sites.

## 1. Necessary states

Choose two distinct ports \(x,y\) at a site. Both \(1x,1y\) are cycle edges. If one port is 2 then the additional \(2j\) must also be a cycle edge. Use the angular tests of [the two-hub bridge, §4](98303-bridge.md) with the present palette list: the same upper graph, triple possibilities, witness list and hub isolation apply. For clarity we spell out precisely the restrictions recorded by the calculation.

The six generic consecutive angular support slots are singletons outside \(S\), edges of \(H\), or one of \(356,456\). For neighbors use disjointness, common completing choice for every robust edge, and both versions (center and outside apex) of the individual restrictions \(D\) there. Use the four simultaneous conditions on each diametric pair with the singleton \(1234\) veto. For each robust edge, require an avoiding slot on some word of the family. A mark in a word means the hue occurs on every second slot, a necessary mark for a state means it does so in each retained word.

The directions of any two limiting secants of the common \(1x,1y\) continua agree in strict projection sign on slots carrying 1, and are strictly opposite on the exact pair \(xy\) by [one-component isolation](one-component-literal-pair.md). Hence no \(xy\) is opposite 1, and either no word marks 1 or no word uses three \(xy\) slots, since the angle between the two secants would have to be both below 60 and above 120 degrees. If every word marks 1, their directions coincide by comparing all projective axes, so remove any \(xy\) slot. When the chosen port pair involves 2, make the same restrictions at 2 using \(12\) and \(2j\).

Under the hypothesis of no required activity, discard all words using any active pair on this specified list meeting \(1,x,y\). Retain only families still admitting avoidance for every robust edge.

## 2. Removing states without a partner

For each of the two chosen ports \(k\), require some surviving state with the same port at a potential different site. The same record may be used for the other site; the requirement is only that it pass the following necessary compatibility tests.

* If all slots of one state meet a fixed pair \(e\), then neither site can have that pair as a robust edge. Indeed the whole unit circle about the first site is covered by these two labels by closedness. A nondegenerate common continuum for this pair sufficiently near either site has a point with a transverse contact to a unit-circle point from the covered circle: along a small nonconstant continuum at nonzero distance below two the two angular contact maps cannot both be locally constant. More directly, take a nondegenerate compact connected subcontinuum near the site and avoiding the first center, so a branch of intersections has a nonconstant interval as image. On part of this interval one fixed label covers an open arc. An interior point of that arc then has the common continuum's corresponding point at a transverse unit distance, impossible by nonstraddling. Such a subcontinuum is available by boundary bumping, and the two circle intersections determine the point other than the first center; thus at least one branch is nonconstant. The program only needs the cross-site test here.
* The two sites have distance at most one. If they have a common mark then they are unit apart by [the one-hue gap](one-alternating-hue-unit-gap.md), with the same support status on each common mark by [reciprocity](reciprocal-switch-single-hue.md). No such mark can be \(1\) or \(k\), by [own-hue uniqueness](own-alternator-component.md) on either of their two common hue components.
* In that unit case, each label forced in every allowed palette avoiding \(1,k\) occurs as a support and **cannot** be a mark at either site. Indeed the [crescent sectors](241663-crescent.md) apply to such a label separately, as in [the bridge, §5](98303-bridge.md): it occupies one of the two sectors \(X,Z\), whose angular width at zero radius is 60 degrees. The site has two distinct limiting directions in this hue component, so cannot alternate it by [reciprocity, §1](reciprocal-switch-single-hue.md). The forced sets used for \(k=2,3,4,5\), respectively, are \(35,24,3,2\). Only the prohibition on marks is used.

Repeat the removal to stability. Every actual choice at every site survives, inductively: at each actual partner fix the shared port and any second actual port, with suitable sign branches. [The calculation](verify-229119-signed-activation.js) leaves 56 records on 26 graphs from the 460 records on 141 graphs after §1. The final table gives the necessary marks and permitted supports:
\[
\begin{array}{c|c|c|r|l}
\text{type}&xy&\text{marks}&\#&S\\ \hline
 A&23&45&8&123,\ 1236\\
 A&23&456&2&1234,\ 12346\\
 B&25&3&8&125,\ 1245\\
 C'&34&2&10&134,\ 1345,\ 1346,\ 13456\\
 D&45&35&8&1245,\ 12456\\
 E&45&24&20&1345,\ 13456
\end{array}
\]
At every A site each slot contains exactly one of \(4,5\). If 4 is supported at A, every 4-bearing slot equals \(46\). No E graph has edge \(46\). At D (respectively E) every slot contains exactly one of \(3,5\) (respectively \(2,4\)), and every word without the exact pair \(45\) marks 6. These properties are included in the checks.

## 3. The block is impossible

The graph of surviving port pairs is a square, so every site has exactly two ports: three ports would realize a triangle of choices. There is **at most one** site of type A. Indeed two would be a unit apart because both mark 5. At either site the reciprocal direction on generic charts near the other would always carry 4, because the other site lacks 5. Thus both sites would support 4 and have a constant reciprocal flag there, contradicting reciprocity for their common mark 4.

For the same reason there is at most one D site and at most one E site: each has two opposite marks, one absent from its support.

A cannot coexist anywhere on \(C\) with D or E. With D it shares mark 5 with inconsistent support status. With E it shares mark 4, which is supported at E. The reciprocal flag must be present arbitrarily close to that E site, on generic charts about A. Thus \(46\) is a robust edge at E by the 4-slot condition at A and closedness of the robust locus, contrary to the table. Consequently if A occurs then neither D nor E occurs.

Now B must have an A partner on port 2 since another B would share the forced mark 3. Likewise \(C'\) must have an A partner on port 3, since another \(C'\) would share the forced mark 2. If A occurs, at A the signed \(12\) coefficient is nonzero. At all B sites the coefficients on \(12,15\), oriented out of 1, are negatives of each other, and their \(15\) coefficients sum to zero since B is now the only type with that port. But the \(12\) coefficients of the whole block must also sum to zero, impossible with the single A site.

Only D and E are left. Each occurs exactly once, and they partner on **both** ports 4 and 5. Thus they have common components of \(F_4\) and of \(F_5\). Neither site can have an active \(45\) arc. Indeed at one site \(p\), each point on such an open arc has opposite strict distance comparisons to points on the two components near \(p\), using the [one-component projection signs](one-component-literal-pair.md) and the nondegenerate \(14,15\) continua through \(p\). By nonstraddling on both components every point of the arc must then be exactly unit from the other site, an impossibility for two different centers. This leaves both D and E marking 6. They are therefore unit apart, impossible on the common 4 port since D marks the forced hue 3. This proves the activation alternative.

The proof does not give activation at every signed site, or by a hub pair alone. The exact \(34\) pair remains possible; the pair \(45\) no longer needs to be included.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
