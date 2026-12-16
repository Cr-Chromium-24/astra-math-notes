# A four-site cannot be surrounded by full hexagons

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Fixed sample and theorem

Take six disjoint open sets with dense union in the real plane, each avoiding unit distance. The list S(z) consists of the labels of the closed supports containing z. Write Γ_z for the unit circle at z. A site is low below order four, high from order four up and full at order six. Join high sites a unit apart and fix a component. No condition on the other components is required.

A pair of labels of a site is active if it occurs as the exact list on an open arc of that site's circle. It is robust if in every neighborhood there is a nondegenerate compact connected subset of the two supports together, meaning their intersection. A true arm of a hue at a point is connected through that point. A hue passes through on a circle if present throughout an open arc containing the point.

**Full-hexagon lemma.** Assume the following within the component:

* There are no five-sites; adjacent nonfull sites have equal lists. A four-site with a full neighbor has at most one active pair. At full sites each label of an active pair has at least two robust neighbors.
* At four-sites with a full neighbor, forbid the [supported-interface data, §1](dual-four-six-2-local-moves.md) for a source with two nonparallel unit witnesses. Only the one-target case is needed here.
* At every four–full edge **both** common unit neighbors are full.

Then there is no four–full edge.

**Combined theorem.** With [assumptions 1–4](one-active-through-doubles.md) on the fixed sample and component there is no four–full edge. Indeed, the degree and no-dual assumptions give at most one active pair at a four-site adjacent to a full one, since active and robust edges are disjoint. At such an edge at least one common unit neighbor is full by [the full-common-neighbor theorem](four-six-full-primary.md), read with the [AA order clarification](one-active-aa-17a-orders.md) and the [mandatory double-outsider marker correction](one-active-bb-6-markers.md). The other is full or low by assumption 1. If low, it carries both outsiders to the four-site by [the single exclusion](four-six-single-exclusion.md), contrary to [the low-double exclusion](four-six-low-double.md). Thus the lemma applies.

The rest proves the lemma. There is no presumption that an individual component survives a change of sample, or that an arbitrary six-coloring gives these hypotheses.

## 2. Setup and local tools

Suppose Y=0 is four with full neighbor X=e₀, where e_t is the unit vector of bearing t in degrees and J rotates by 90°. Call Y's four labels central and the two others k,m; write F=km, using juxtaposition for sets. By the common-neighbor hypothesis all six sites

                Wᵢ=e_{60i},      i mod 6,

are full. The same holds after rotating to any full neighbor of Y. Write

                yⱼ=e_{60j+t},    zᵢⱼ=Wᵢ+yⱼ,    xⱼ=X+yⱼ.

We also use slots to denote lists. Generic t have locally constant lists for all indicated slots, avoiding finitely many exceptional angles. These samples are dense open. Cofinal means occurring at generic parameters arbitrarily close to a given value, on a specified side if indicated. Compulsory membership extends by closure.

Use the [contact tools, §§1–2](equal-four-1-contacts.md) and [angular conventions, §1](dual-four-six-1-rules.md) in their following local forms.

* A singleton is genuine and cannot face a closed witness of its hue at distance one. Distances to a connected set in one closed hue from any point of that hue cannot strictly straddle one. Thus a through-hue has no transverse unit witness. On generic samples adjacent slots in a row are disjoint, and corresponding slots in rows with centers a unit apart are disjoint, by transverse chords.
* If a true arm from a site H has a direction projecting strictly positively (negatively) toward a unit neighbor L, that hue near L is confined to the closed disk (exterior including boundary) of H, by nonstraddling. An arc in a hue excludes that hue in two opposite punctured sectors at its center about the tangents to an interior radius.
* A generic slot without outsiders at any four-site with a full neighbor must be an exact active pair. Indeed a singleton is impossible; an arc of all four is impossible by tangent exclusion. A triple interval gives robust triples (exact triples with all pairs robust). Their circles are covered by the complementary three, forcing the fourth central hue through the four-site against its full neighbor for an off-diameter triple, impossible. At Y call the unique active pair P if present and the other central pair Q.
* Each slot on a full rim needs at least two letters. On Γ_X a generic opposite union has size at most four: otherwise at most one hue remains in both tangent sectors, impossible against a transverse full witness, available among W₁,W₅. At full sites the active degrees are at most three by the robust-degree hypothesis. Two cofinal distinct exact pairs on a full rim at a low site make it a robust triple by [the low shift, §3](full-six-edges-1-rules.md).
* Two neighboring zᵢⱼ,z_{i+1,j} in a column each need two letters disjoint from each other and from yⱼ. Thus yⱼ has at most two labels generically.

## 3. No central-pair arm starting at a full angle

Suppose y₀=P on a whole generic side of zero, taken positive by reflection. Throughout this short interval the translated slots zᵢ₀ alternate in complementary pairs from FQ as i advances, by the last test. The slot z₃₀ near Y must be Q. Thus odd i give Q and even i give F. In particular x₀=F. Both Q letters at Y have true direction 90° from z₃₀, and both P letters at X have true direction 90° from y₀.

The opposite slot x₃ near Y uses just two central labels by the full-rim bounds. These cannot be P, locally nonrobust by activation. Suppose they are pq with P=pp′, Q=qg. The tangent sectors at X about bearings 90+t and 270+t can then use only p′,g. By [the mixed binary test, §1](one-active-bb-1-shoulders.md), the sectors are pure and opposite.

Here is the precise use of that test, independent of any low primaries. The [binary projection, §4](full-six-edges-1-rules.md) confines common p′g continua near Y to Γ_X. If no exact p′g arcs occur arbitrarily near Y there, then every nearby nonsingleton with p′ must carry q: otherwise its robust graph, connected and locally missing pp′, requires p′g. In a neighborhood lacking q this gives p′g arcs on Γ_X and then an exact p′g subarc since pp′ is locally nonrobust. The compulsory q would give the forbidden one-target supported interface at Y, since p′ has two nonparallel full witnesses. So p′g is active at X. Local nonrobustness and robust connectedness give purity, and a transverse witness Y gives opposite choices.

The p′ sector must be at 90+t: a true p′ ray at 270+t would give the opposite strict comparison to its 90° ray against full W₁. Thus g is genuine in the sector at 270+t. In the corresponding sector translated to Y only Q is available by the P arc at y₀. The genuine g sector a unit away bars g, giving a true q ray at Y at 270+t, again impossible against W₁. Thus x₃=Q throughout the generic side. This itself gives the impossible opposite ray at Y.

## 4. No cofinal central pair at a full angle

Suppose P is cofinal on positive offsets at W₀, again reflecting as necessary. Choose a small window (0,ε), ε<60°, so that the translated column rule of §3 applies at every generic P occurrence. Take the lower endpoint s of a component of the interior within this window of the closed P carrier. Such a component exists by genericity. Generic slots on it are exactly P by the column size bound.

By §3, s>0, and w=e_s is not full, using §3 also at a rotated full frame. A nonfull high w would have Y's list and force P across s by the absence of both outsiders nearby. Thus w is low with P and one outsider, say k, by the cofinal exterior alternatives. It is a robust triple by [the low central-pair switch, §2](dual-four-six-1-rules.md): the exact P interval and cofinal k suffice. Thus Γ_w is covered by mQ.

Put Zᵢ=Wᵢ+w. At Z₁ and Z₃ both Q letters have true direction Jw from the translated arcs in the interval beginning at s. These directions project strictly positively toward Z₂: the two unit vectors to it from Z₁,Z₃ are e₁₈₀,e₆₀, giving projections sin s and sin(60°−s). Thus each Q letter near Z₂ is confined to both closed unit disks of Z₁,Z₃. On Γ_w through Z₂ the tangent JW₂=e₂₁₀ has opposite nonzero projections on those two vectors. Neither punctured side can use Q. Thus m passes through Z₂ on Γ_w against transverse full W₂, impossible.

## 5. A binary window and the isolated-angle obstruction

By §4 at every Wᵢ, or directly if Y has no active pair, all six yⱼ use outsiders for generic t in a small window about zero. They each use exactly one by neighboring disjointness and alternate. Central extras are not excluded. Let D be the relatively closed set of angles in this window giving a full frame, equivalently with y₀ full.

D is exactly the change set of the binary assignment, i.e. the angles with both generic patterns cofinal. Indeed at a change all six positions have both outsiders. Two adjacent positions cannot both be low by [the double-outsider comparison, §2](equal-four-2-entry.md). A high one must be full since a nonfull one would have Y's list. Conversely at any full frame a constant assignment on a neighborhood gives passage against transverse full neighbors. Thus D is nonempty and nowhere dense, and the assignment is constant on each complementary interval.

Suppose a full angle is isolated. Reset it to zero, with k on the positive side at W₀ and m on the negative. Consider a point on Γ_{W₀} just above Y,

                  T=e₀−e_{−h},       h>0 small.

Its list is central. For fixed such h, both adjacent slots T+y₁ and T+y₂ on Γ_T exclude both outsiders for all sufficiently small positive t:

* At T+y₁ near W₁, the positive k arm at W₀ confines k inside the closed disk of W₀. At t=0 the squared excess over one is |T+W₂|²−1>0 by the positive first-order term in h. The negative m arm at W₂ similarly confines m to the closed disk of W₂; the excess is |T+W₀|²−1=4(1−cos h)>0.
* At T+y₂ near W₂, the negative k arm at W₃ confines k to the closed disk of W₃, with excess |T+W₁|²−1>0. The positive m arm at W₁ confines m to the closed disk of W₁. Here |T−W₀|²−1=0, but the derivative in t of the squared excess at zero is positive, with sign of 2(−e_{−h})·JW₂.

All four confinements use fixed arms of the original isolated switch. If T is four, its central list is that of Y; without outsiders the two adjacent generic slots must both be its sole active pair, or there is no such pair and even one slot is impossible. Both alternatives contradict the two adjacent slots. If T is a robust triple, its remaining central letter must fill both slots by complementary coverage, also impossible.

Reflection and rotation give the same exclusions on both punctured sides at Y of all six circles Γ_{Wᵢ}. Each side therefore has a fixed pair generically, present throughout: two labels are needed, a triple interval gives robust triples, and a change of exact pairs gives a robust triple by the low shift. Thus each direction 30°+60°j at Y has at least two true central rays in different labels. For any hue two directions separated by 120° or 180° would straddle a full witness among the Wᵢ strictly. Hence each central hue has at most two directions, giving capacity eight for twelve required incidences. D has no isolated point.

## 6. The remaining full angles

Take two sufficiently close distinct full angles, resetting one to zero. Put W′ⱼ=e_{60j+β} at the other. We first show, for either sign of β, that

                  T=Wᵢ+W′_{i+3},       Z=Wᵢ+W′_{i±2}

have **Z full**. Indeed T is near Y, hence not full, and they are adjacent on Γ_{Wᵢ}. A four-site among them forces the other full by the common-neighbor hypothesis. Both cannot be low, as follows.

Each would have two transverse full witnesses Wᵢ and its respective W′, so must be a robust triple with all three pairs cofinal on each witness's circle: two labels are required, none can pass through against the other witness. These triples cannot share two or more labels by [the adjacent low test, §3](full-six-edges-1-rules.md), or one label since that gives active degree four at Wᵢ. Disjoint triples contradict [no complementary partner, §5](full-six-edges-1-rules.md). That proof needs just two fixed transverse full witnesses and the three cofinal pair choices on their circles at one triple, not that its two witnesses are themselves a unit apart.

Now take arbitrarily close lower endpoints of two complementary intervals with different assignments. Such endpoints exist: D has no isolated points, so take a sufficiently short interior gap, and approach its upper end from above by generic points of the other state. The lower end of one of those gaps and the first lower end work. Reset the first to zero. Thus 0<β<60°, W₀ has a right-hand k arm on Γ_Y, and W′₂ a right-hand m arm. Further full angles δ approach zero from below. The choices can all be made within the comparison range above, since T's distance to Y depends only on the angular difference.

Put

                   T=W₀+W′₃,       G=W₀+W′₂=T+W′₁.

The k direction at W₀, bearing 90°, points strictly toward G. The m direction at W′₂, bearing 210°+β, points strictly away. Thus near G, k is inside the closed disk of W₀ and m outside the open disk of W′₂. The positive tangent of Γ_T at G, bearing 150°+β, goes outside the first disk and inside the second. Thus neither outsider occurs on that short positive arm. If T is low it is a robust triple by the two full witnesses, forcing the remaining central letter along this arm. If four it has Y's list and a fixed active pair is forced generically there. In either case some central r has a true arm at G reaching strictly outside the disk of W₀. Hence all r points near W₀ are outside the open disk of G.

Yet for the negative full angles δ tending to zero the points

                         W₁+e_{300+δ}

are full by the comparison at the start of this section, using i=1 and i−2. They approach W₀ in limiting direction 210°, whose projection on G−W₀=e_{120+β} is strictly positive. They are r points inside the open disk of G, a contradiction. This proves the lemma and the combined theorem.