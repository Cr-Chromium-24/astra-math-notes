# 520191, part 1: contacts, cuts and projected transfer

[Overview](520191-full-exclusion.md) · [Next: the direct triangle and the extra mark](520191-2-direct.md)

Assume a proper coloring with at most six labels omitting the unordered unit-equilateral palettes 236 and 456. Write X=23, Y=45, calling each pair twins. We may interchange the twins in either pair and exchange the two pairs. The 6-link is the complete tripartite graph on 1, X, Y.

## 1. Contact conventions

Use the [dense opening with the same allowed list](closed-list-palette-dense-open.md), starting on the real plane or its real-algebraic points. Take closures Fᵢ of the genuine opens and replace the opens by Oᵢ=int Fᵢ. Their union is dense and tiny common translations verify the proper-pair and allowed-triangle laws on genuine points. Every label is present: otherwise every finite configuration could be translated into genuine opens with at most ten palettes, contradicting the [eighteen-palette bound](eighteen-palette-lower-bound.md) by compactness.

We use the list-independent rules of [the contact analysis, §§1–4,6](262135-1-setup.md) and [reflected switches, §1](245759-2-switches.md), with the following notation.

* A genuine point is not unit from its own closed hue, so distances from a closed hue point to a connected subset of that hue cannot strictly straddle one. Each Fᵢ component Cᵢ(p) through p has diameter at most one.
* The [robust graph](robust-contact-cycles-closed-cover.md) Gₚ is connected on the supported labels S(p)={i:p∈Fᵢ}. A robust edge ij requires a nondegenerate compact common continuum in every neighborhood. Graphs nearby are subgraphs of Gₚ. A **true** contact ij requires such a continuum through p. A projected contact i–H, H a set of labels, uses Fᵢ intersected with the union of their closures. At each of its points, some literal edge ih to H is robust by boundary bumping and the finite closed cover. If only one such edge is robust at p the contact shortens to that literal. Otherwise no individual attachment is assumed.
* By the [robust-edge test](sixteen-palette-frontier.md) there is no robust 16: the 6-link on removing 1 is bipartite. A triple continuum needs a full triangle on the complementary labels in the common link, by the [common-star test](common-star-no-genuine-support-continuum.md). It must therefore meet each omission in zero, two or three labels. Excluding 16 leaves only 123,145,246,256,346,356. There is no four-label continuum.
* On a chart the six **slots**, exact supports at p+e(t+60j) with e the unit direction in degrees, are locally constant in t. Indices are modulo six, and J is a positive quarter-turn. Chart parameters are dense open, also with finitely many simultaneous centers. A row is a pair of consecutive slots. A singleton slot is genuine and absent at p. An interior point of an open arc in a hue cannot have a transverse unit neighbor of that closed hue. Thus consecutive slots are disjoint; at two unit-separated centers the slots at the same bearing are disjoint off the two parallel bearings.
* A robust edge ij, called a root, has a choice of one label per slot making every consecutive pair complete an allowed triple with **both** i and j. Use genuine wheels on shrinking common continua, translating separately into each endpoint hue. In particular ij itself cannot be a slot. A supported individual label has its corresponding one-label test. Here is the complete root table, omitting the impossible 16.

| Root | Common choices |
|:--|:--|
| 12 | 34,35,45,46,56 |
| 13 | 24,25,45,46,56 |
| 14 | 23,25,26,35,36 |
| 15 | 23,24,26,34,36 |
| 23 | all pairs in 1456 |
| 45 | all pairs in 1236 |
| 24 | 13,15,16,35 |
| 25 | 13,14,16,34 |
| 34 | 12,15,16,25 |
| 35 | 12,14,16,24 |
| 26 | 13,14,15,34,35 |
| 36 | 12,14,15,24,25 |
| 46 | 12,13,15,25,35 |
| 56 | 12,13,14,24,34 |

A hue **marks** if it hits each row, equivalently alternates on each chart, with parity possibly depending on t. Distinct centers marking a given hue have distance at least one by the [one-hue gap](one-alternating-hue-unit-gap.md). If two marks always have opposite phases they cannot be robustly joined, by the two-crossing argument of the cited contact analysis §2. If h marks and is present at p, all limiting rays on its component there agree by the [own-mark rule](reciprocal-switch-single-hue.md). The circle Γₚ=p+S¹ cannot be covered by a robust pair ij at p, by the [circle-cover obstruction, §2](229119-signed-activation.md).

Call h witnessed if Γₚ meets Fₕ. It suffices that on deleting h from some robust root table all remaining choices share a label: otherwise absence persists on unit circles centered on short nearby root continua, forcing that label to mark on the continuum. This is the common-star argument. For a row M|N, narrow opposite sectors at p about the tangents to M permit only labels h such that some n∈N completes an allowed triple hmn for every m∈M. Use the [common-apex sector test](98047-simultaneous-arc-centers.md) with both neighbors and the antipodal slot. In particular the labels in M and its antipode are excluded. A singleton in this bilateral test is impossible if witnessed. If the permitted labels have no robust edge, each small connected sector is pure by graph connectivity.

## 2. Signs, collars and reflections

Take a limiting ray on a true contact by nonzero displacements on shrinking subcontinua through p. Use corresponding lower-case letters. On generic charts omit the finitely many perpendiculars. Equalities and oppositions of rays at specified positions refer to projection **signs** there. An open hue arc forces the same strict projection sign on all limiting rays in that hue component at p. Two opposing strict signs in one component exclude the hue near the indicated radius point. At any exact pair slot ij with both hues supported and one component nontrivial at p use the [active-pair rule](one-component-literal-pair.md). Its common component is a closed seam on Γₚ of width at most 60°. The nontrivial component rays have strict sign at each interior radius, and on exact pieces the other hue's closed secants at p must have opposite strict sign in the limit. With both components nontrivial this controls all secants on both sides.

A true contact forcing a label set on a slot gives a full thin radial half-strip with support in that set on each smaller subarc: exterior for positive sign, interior for negative. Hold p=0 and a short contact displacement fixed first. Distances from each nearby point on the prescribed side to 0 and that displacement strictly bracket one, cutting the contact. At a genuine point use the wheel at the cut with the old slots as upper lists; use density to conclude. For projected contacts the restriction must hold for each possible root. Disjoint forced sets require opposite signs. Two distinct forced singletons give the exact pair, the same singleton forced on opposite sides gives a singleton. For merely robust approaches compare with existing collars by taking wheels on the witnessing continua, not by claiming a new collar. We also use [binary strips, §3](262135-1-setup.md): two consecutive short open radial strips permitting the same two labels each have fixed, opposite labels locally on smaller strips, by the transverse four-edge path argument.

For a cut against a genuine guard g both equilateral apexes must support a common neighbor of its root endpoints in the g-link. A g-incident cut is impossible. At g=6 a root from X to Y forces 1, a root from 1 to X forces 4 or 5 and one from 1 to Y forces 2 or 3. The same demands hold for a robust root unit from a genuine 6 by shrinking genuine wheels.

For an alternating phase, possibly with specified blanks, call an open interval full when all its generic charts have that phase. These intervals have dense union; a maximal one has opposing charts arbitrarily near the other side of an end. We use this convention also for records of more detailed chart data. An asserted label throughout a full side on generic parameters extends by closedness. Put qⱼ=e(60j) at an angular boundary and form
           
          xⱼ(v,w) = e(60j−60+v) + e(60j+60+w).

This is transverse unit from both summand arcs. For v>0>w it is exterior (outer order), for v<0<w interior (inner order). The finite signs of a displacement z at qⱼ are +,− or a pin P according as |qⱼ−z| is less than, greater than or equal to 1. A true arm with + blocks at sufficiently close exterior points, with − at interior points. Choose arbitrarily short arms and stabilize their sign rows on a subsequence. Each has two or three successive pluses and three or four successive minuses, with at most one pin. A pin gives P,s,s,−,−s,−s starting there. A plus has a minus opposite; a minus can have a pin opposite.

Use the [moving-apex and neighboring-order comparisons](245759-2-switches.md) as follows.

* At a true cut near p the apex near qⱼ₊₁ is unit transverse to the circle of p at offset w+o(|v−w|) near qⱼ, and the other at v+o(|v−w|). The error coefficient is small by shortening the arm first. This can exclude a central-slot label when the corresponding variable is on a full side and comparable with the separation.
* Opposite radial orders forcing the same genuine hue at consecutive positions are impossible when using full sides with the requisite angular margins: a variable with room much greater than |v−w|² suffices to solve the exact unit relation. With both positions in the outer order and no comparability condition we will use the separate comparison in [part 5, §3](520191-5-square.md).
* An exactly solved hit on a short continuum can be approximated arbitrarily closely by genuine hits on a small subcontinuum at the selected point, by genuine-wheel density. Keep errors negligible compared with all strict margins. When an argument imposes exclusions on an open region of reflected values, showing that all genuine points there have one hue gives genuine membership throughout (Oᵢ=int Fᵢ). Where auxiliary reflected points must be genuine simultaneously, the sum and difference maps of two varying nonparallel directions are open, so use a dense set of offsets first.

## 3. Guard and packed coefficients

On a closed mesh walk denote signed outgoing counts by xij=−xji. Put

          t₁=x12+x13=−x14−x15,  t₂=x21+x23,  t₃=x31+x32,
          t₄=x41+x45,           t₅=x51+x54.

Thus t₁+t₂+t₃=0 and −t₁+t₄+t₅=0. Write Zᵢ for the closed locus where some closed robust walk has nonzero tᵢ. The unit shadow of any genuine 6 disk misses Z₁. Indeed a nonzero t₁ needs a path after deleting 1 from X to Y. In that shadow 6 itself is absent, so the path uses an X–Y edge. Together with both kinds of 1-edge this forces 1, a member of X and a member of Y on the same open arc of apexes, impossible by the triple list and finite closed cover.

Use the [projected guard winding, §§1–2](projected-guard-paired-transition.md) at a genuine 6 disk with symbols 1|X|Y. Take a synchronized shrinking mesh sequence with genuine rim vertices and nonzero t₁ rim sum; a rim has positive clearance from Z₁ as just proved. Only the trace and winding steps are used: the continuous projected trace differs from its 60° shift everywhere, hence has nonzero degree. The meshes have one reversed path for the two orientations of each edge, each triangle walk in the graph of its nearby chart center.

Each Zᵢ satisfies [large-component packing](large-component-cycle-packing.md): for every δ>0 the sites on Fᵢ components of diameter ≥δ are locally finite, summed across components. Indeed a simple cycle nonzero at i has a path after deleting i between its two classes of neighbors. For i=1 it uses a crossing 24 or 26 up to swaps. In a row omitting 1 these require 35 or a choice in {34,35}, forcing 3. For i=2 there is a crossing from 13 to 456, up to symmetry 14,34 or 36. Omitting 2 these require respectively one of {35,36}, {15,16}, {14,15}. Thus in each case a fixed label occurs exactly once on every row omitting i, the local hypothesis of the cited packing proof.

## 4. Splitting a port if a triangle edge is absent

At a hue, a port means one incidence or a group of incidences, retaining their sum. The projected ports from §3 retain tᵢ and its opposite at each hue. In the following cases we may also retain separate literal ports. The enlarged packed sets are the unions of simple-cycle loci using these literal incidences, locally under the indicated robust edge absences.

* With 15 absent, x14=−t₁ and x54=t₅. At 4 retain x41,x45 and the group of steps to 236. A simple cycle through 14 has a nonincident 12 or 13 root, forcing 5 in a row omitting 4. One through 45 has a nonincident 25,35 or 56 root at the 5 end, forcing 1 in a row omitting 4. These are the required packing tests.
* With 45 absent, x41 and x51 are the projected coefficients already. At 1 retain x14,x15 and the group to 23. A simple cycle through 14 or 15 has a nonincident crossing from 45 to 236. On omission of 1 its choices force a fixed label, by §3 and symmetry.
* Use these tests also with the twin swaps and the exchange of X,Y. If several tests are used at a site we retain all needed packed loci. Totals at one hue always use the same cut, even when invoking several projections.

## 5. Local charge and transfer

Use the fixed mesh sequence of §3 in a compact window slightly larger than its disk, taking the Fᵢ relative to the window for clopen cuts. For p∈Z₁ in the mesh interior take an open disk D of radius r about p, with diameter <1, closure in the mesh interior, and Gₚ containing all graphs on its closure. Require no other Zᵢ sites on Cᵢ(p) in this closure for i=1 and for each further supported hue and packed cycle set to be used in transfer. This is possible by packing (for a trivial component it is automatic). Include the applicable §4 tests now. Choose an inner open disk of radius <r/2 about p whose closure contains no other sites of each selected locus on components of its hue of diameter ≥r/2. For each such hue take a relatively clopen part Bᵢ in Fᵢ containing Cᵢ(p) so close that Bᵢ meets the corresponding cycle locus in the closure of D only within the inner disk. Compactness and equality of components and quasi-components suffice.

Call p **lit** if for some such fixed cuts the sum of t₁ over mesh triangle walks with centers in D∩B₁ is nonzero along a subsequence. No stabilization of the value is needed. The cut Z₁∩D∩B₁ is compact relatively clopen in Z₁ and contains p. At a local **signed terminal** we require just this nonzero sum with the local cut properties, allowing also a new fine mesh sequence in a different window and a polar rectangle instead of the disk (use a diameter threshold below the distance from the inner site disk to the boundary). Every lit site is a signed terminal.

Here are the [local transfer rules, §3](large-component-charge-transfer.md), including grouped ports as in [the signed corner proof, §2](524286-1-activation.md). A nonzero port gives a true contact through p. Indeed join closed triangles carrying any steps of that port in connected groups, including vertex contacts. A group with nonzero subtotal inside D must reach outside by internal cancellation and consistency of its clopen flag. A triangle of nonzero coefficient has center in the corresponding packed set and in the inner disk. A Hausdorff limit of such groups is in the common supports of the hue and its opposite port, reaches the disk boundary and has diameter at least r/2. By the inner cut, the limiting center is p. For a literal port retained at both ends any such group must also have the other clopen flag, as the common continuum contains p. Thus the literal totals agree up to sign at the two cuts. One may fix a common subsequence of nonzero-port patterns, without assuming stabilized magnitudes.

Consequently we have true contacts A=1–23, B=1–45. With 15 absent we have true 14 and either true 4–236, or true 45 and 5–236 by balancing at 4,5. With 45 absent a nonzero x14 gives true 14 and true 4–236; a nonzero x15 gives the analogous pair, and at least one is nonzero. Apply symmetry freely.

## 6. Extracting a minimal lit site

Consider any compact relatively clopen set K of Z₁ entirely in the mesh interior on which the t₁ sum is nonzero along a subsequence. Then K contains a lit site. One starting K is the inside of the chosen rim in Z₁, by positive clearance and internal step cancellation.

To prove the assertion, on each mesh group all closed triangles carrying any 1-incident step by connected components of their union (including vertex contacts). Any group with nonzero total on K must reach a center in Z₁ outside K or the mesh boundary, by cancellation. Its diameter in the limit is thus bounded below by a fixed positive η, using the separation of K from the two closed sets and shrinking charts. Any Hausdorff limit lies in one F₁ component containing a site in K. By packing there are only finitely many possible such components. For each of them C, its Z₁ sites in K are finite. Take mutually disjoint local disks D and inner disks for these sites as in §5, small enough also that each D meets Z₁ only in K and the closure of each D misses every other possible C. Make the additional packing choices at each site now.

Take pairwise disjoint relatively clopen neighborhoods B_C of these components, so close that B_C∩K lies in the union of the corresponding inner disks and meets none of the other local disk closures. These B_C serve at once as all the local B₁ for their respective sites: in making them sufficiently close, impose also each of the finite additional packed-cycle requirements of §5. Every one-hue group with nonzero subtotal on K is eventually in one of these B_C in terms of its chart centers, by compactness and the limiting argument. Every group is consistent on each flag, by the fixed positive separation of clopen sides. Thus the whole t₁ total on K equals the sum of the finitely many local totals for fine meshes. Some site is lit, as required.

Choose p with inclusion-minimal graph among lit sites, including the vertex set. If this graph forces a mark, then D contains no other lit site: any such site must have exactly the same graph and hence the same mark, contrary to diameter <1 and the one-hue gap.

Still assuming this minimal graph forces the mark, suppose that, with a fixed sign, on every closed walk in Gₚ one has t₁=±tᵢ. Then Z₁=Zᵢ inside the local disk, and the same signed equality holds on the projected totals cut by B₁ and Bᵢ respectively, for all sufficiently fine meshes. Indeed these two cuts on the common locus are compact relatively clopen in Z₁ and contain p. A nonzero difference infinitely often would give, on a subsequence, a nonzero t₁ subtotal on one of their two set differences. Apply this section’s extraction result to that compact clopen subset of D avoiding p, a contradiction. This proves the transfer without ever matching a neutral literal. The nonzero tᵢ totals give their true projected exits by the same cancellation proof as §5.

In particular, at such a marked minimal lit site, if the only robust neighbors of 3 belong to 12 then t₃=0 and t₁=−t₂ pointwise on local walks. Thus there is a true D₂=2–456 contact, and analogously D₄=4–236 when 5 is a neutral satellite.

We use this proportionality only when **both** X and Y are doubled, meaning both their labels are robust neighbors of 1. Without that hypothesis all exclusions below hold at any signed terminal. The distinction matters when we return to an endpoint of an active seam in part 10.
