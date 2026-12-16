# A five-pole incidence has a unique pair of ends

Working mathematical manuscript. Hand proof. Not peer reviewed.

## 1. Setting and two degree facts

Use the terminal dense-open sample of [the preparation](nonfull-edge-preparation.md), with [the transverse triple rule](prepared-triple-rule.md). Assume for contradiction work that **no two high sites are at unit distance**. High means support order at least four, and low means order at most three. We have not excluded order four or assumed that complementary partners are absent.

A partnership consists of robust exact triples of complementary lists at distance strictly between zero and two. Its poles are the two intersections of their unit circles. A pole retaining two labels of a triple is partial for that triple, one retaining three is full for it; partial for both means dual. Use [the partial-pole comparison](partner-partial-poles.md) and [the contact tools, §§1–3](equal-four-1-contacts.md) throughout. In particular each partnered triple has at most three poles, with at least one partial. A partner is determined by the unordered pair of its poles.

A triple with a full pole has just one partner. Indeed there is only one partial pole and full poles lie on one diameter by the contact tools §2. Even two antipodal full poles are impossible: take an arm of any retained hue through the triple on the partial pole circle, from the splitting argument. It points strictly toward one full pole since the partial radius is transverse. The same hue has an arm on the opposite full pole circle by the clean full switch there. That arm lies strictly outside the first full pole's unit disk off the triple by external tangency, contradicting nonstraddling against the first full pole.

We also need the **no 1×1** fact at a dual pole D. It suffices here that no one partner pair on Γ_D can be alone in both of its complementary endpoint classes there. For clarity we recall the argument. On Γ_D the two diagonals are the two retained pairs. The [primary endpoint and gap tests, §§3–4](equal-four-3-sectors.md) apply in their zero-high-neighbor setting: D is an actual dual pole; the splitting and true square contacts follow from the contact tools §3; every point on its rim is low. In particular:

* Each partner on this circle is an endpoint of a maximal opposed interval carrying its retained diagonal. Its list is that diagonal with one of two exteriors. Every such interval endpoint is a robust triple; different-diagonal endpoints cannot be antipodal.
* Endpoints with complementary lists are therefore all partnered across the two classes. Each such class has at most two members when the other occurs, since a fixed opposite member has at most two other poles besides D.
* A partnered interval has length strictly below 60°, and a gap between primary intervals has length at most 120°.

Suppose the two complementary classes each have a single point. For either diagonal, its other endpoint class must also occur since a nondegenerate interval has two different endpoints. Hence all four classes occur, all are partnered and each has at most two members. Each diagonal then has at most three endpoints and hence exactly two: the maximal nondegenerate intervals are disjoint even at their ends and there are no high ends. The states are closures of their interior intervals, so there are just two intervals total. Together with their two gaps they cannot cover 360°. This proves the required fact without a global exclusion of dual poles.

## 2. Five-center states

Let C=0 have five labels, the sixth denoted k. Write E for the graph on the five whose edges are the exact pairs occurring on open subarcs of Γ_C. A central singleton there is impossible; any exact central pair therefore persists on a relative interval. The robust degree condition at active labels implies maximum E-degree two. Each all-central triple on the circle contains an E edge: if not it would be locally constant and then constant on the whole circle, impossible by transversality at 60°.

For e∈E let U_e be the closure of the relative interior of the trace carrying both members of e. Let K be the closure of the complement of the union of all U_e. These states cover the circle. K carries k: on any open arc avoiding k a dense open set has locally constant lists by the finite closed cover, and each such list contains an E edge. Every U_e carries its indicated pair and gives a robust edge there by accumulating common arcs. Generic parameters have locally constant memberships and lists at all six 60° translates. They form a dense open set. At a generic slot K excludes every U_e by definition. Consecutive generic slots have disjoint lists by transversality.

We record three comparisons.

**Outside and central.** Two positions 60° apart cannot both carry k and a specified central label h. Suppose x,y did. If kh were nonrobust at x, then along Γ_y near x some third label is compulsory, since a singleton in kh is impossible against y and an exact pair would require a robust edge. The same holds if kh is robust at y by the two-label ball obstruction. There is at most one further label, central, so this through-arc is impossible against C. Thus kh would be robust at x and not at y, contradicted by reversal.

**Complementary coverage.** The unit circle of any all-central triple x on Γ_C is covered by its complementary labels. The same holds if S(x)=e∪{k} with x∈U_e. Indeed if at w∈Γ_x the whole list were confined to S(x), it could not be a singleton. In the all-central case take any robust edge at w; in the second case the exact pair e is impossible by its robustness at x, so take a robust edge at w containing k. On Γ_w near x the remaining label of S(x) is compulsory by the two-label ball and singleton tests. Since this label is central, the through-arc fails against C except at the two collinear w, handled by closure. In particular two such triples 60° apart, at least one all-central, cannot share two labels: complementary coverage from the other one forces at most one central label through at the all-central site, impossible against C.

**Opposite slots.** Two antipodal through-pairs from E must intersect. Otherwise at C both open sectors near their common tangent directions lack the four labels by transverse intersection with both pair arcs. Thus only the fifth label occurs in those sectors. Together with C this gives a connected set of that hue straddling its unit witness, which exists by preparation (use two opposite rays not perpendicular to that witness).

## 3. The active graph

There is no partition of the five central labels into two and three with no E edge across it. Otherwise group the pair states in the two parts into two extreme states, with K as middle state. These closed states cover, with disjoint extremes since a low point cannot hold two disjoint pairs. At generic positions 60° apart choices differ: within either part any two pairs intersect. At a position shared by K and one extreme there are k and a pair from that part. The same two states cannot meet again 60° away by the outside-central comparison.

Thus the sign of the order comparison from a generic position to the one 60° ahead is constant. In detail, a reversal at a common limit of the two signs would require exchanging the same two consecutive ranks, since at either limiting position only equal or consecutive ranks can coexist. This was excluded. Density and connectedness give constancy, impossible around a six-slot orbit. The argument allows missing states.

Since the degree bound gives paths or cycles and any decomposition into components of size at most three permits the forbidden partition, E is a path or cycle on four or five vertices, with an isolated fifth vertex when appropriate. In particular E contains no triangle. This reasoning applies to any five-center under the standing assumptions.

## 4. Complementary crossings

When E is a path or cycle on five vertices write the labels in order as v₀,…,v₄, putting eᵢ={vᵢ,vᵢ₊₁} modulo five. Denote U_{eᵢ} by Uᵢ and take Uᵢ empty for a missing edge. Define

                      Nᵢ=K∩Uᵢ,        Tᵢ=Uᵢ∩Uᵢ₊₁.

No three states meet. The lists at Nᵢ and Tᵢ₊₂ are complementary triples. If both sets are nonempty they are **singletons**.

To see this take x∈Nᵢ and y∈Tᵢ₊₂. Antipodality is impossible. If y=−x, near C the circle Γ_y is covered by eᵢ from complementary coverage and absence of k. But for u→x, u≠x interior to common eᵢ intervals, the point u−x lies on Γ_y near C and its unit circle crosses those intervals transversely at u, excluding both labels.

At the other pole D=x+y, complementary coverage from x and y gives at least two labels of each triple, since a single retained label would be forced through against the other transverse witness. Thus at each triple some label has witnesses at both C and D, which are nonparallel from it. By the [prepared triple rule](prepared-triple-rule.md), both triples are robust and the pair are partners. Since C is full for y, §1 gives just one partner of y. This proves uniqueness of x.

Suppose x has two partners y,y′ in Tᵢ₊₂ on this circle. All poles of x are partial for x by §1. Their two other poles D=x+y and D′=x+y′ besides C are distinct and dual, since y,y′ each have C full and their other pole partial. The list common to y,y′ is the consecutive central triple eᵢ₊₂∪eᵢ₊₃. At both sites on Γ_C the full switch has the same through-label: its two exact pairs must be the two edges within that triple since E has no triangle. Thus D and D′ retain the same pair of this triple, namely the two labels other than the through-label by splitting.

At D the pair x,y cannot be a 1×1 by §1. Since y has only one partner, x needs another partner on Γ_D. This cannot be y′, whose two poles with x are C,D′. The extra partnership must use D,D′, because x has at most three poles and each pole pair determines a unique partner. But D,D′ retain the same partial pair of that extra partner's list, contrary to partial-pair uniqueness. This proves the singleton assertion.

Finally **every** partnership with a five-label pole C arises from such crossings. At C one partner x is partial and the other y full. The retained pair of x is active by splitting, and y supplies its two neighboring active pairs in the other three labels by the clean full switch. Thus all five labels have active degree at least one, giving a five-vertex path or cycle by §3, with the complementary full-switch edges exactly eᵢ₊₂,eᵢ₊₃ for the partial pair eᵢ. Clearly y∈Tᵢ₊₂. At x the common eᵢ arm supplies Uᵢ; that pair cannot persist through x since its other pole retains at least one member transversely. Arbitrarily close points missing the pair have no other central pair available, so x∈K as well. This proves the assertion.