# 9. The alternating word for two flat singleton rows

Part of [Full-six edges](full-six-edges.md). Continue [Part 8](full-six-edges-8-matching.md) with E_X={de}, E_Y={df}. Both X shoulders have through letter e, both Y shoulders through f, and X₀ has e throughout, Y₃ f. Indeed every possible mixed core is assigned by the row lock to its row's nonshared letter, exact mixed pairs with the absent exterior are barred by Part 6 §1, and any triple omitting that letter would contain a pair active at the opposite center. Thus off the XY diameter Γ_X uses only the five letters T,d,e and every such slot is low, since f through X on Γ_Y excludes transverse f witnesses, and similarly Γ_Y with e,f exchanged. In §§1–3 temporarily write D for the set of core partners of d and L for the set of core partners of e. These sets are disjoint, each has at most two members, and L contains both a,c. We prove |D|=|L|=1.

## 1. D is nonempty

If D is empty, each generic slot lacking e contains at least two of T: a pair would need to lie in the T clique, and any larger list avoiding e has the same property. Two such slots cannot be adjacent. Two e slots cannot be adjacent either. At a change of the alternating e parity between columns all slots have switches. At each switch the exact low list is e plus a T pair (a cofinal slot lacking e supplies this pair). Two adjacent switch sites therefore share at least two labels, impossible by the shared-two comparison. Here and below two exact low triples at neighboring positions on a full center's rim cannot be equal either, since their generic lists just to one side would have to be disjoint sets of size at least two drawn from those three.

For clarity on the angular domain: take generic t∈(0,60) for the six slots e_{60j+t}, with membership constant in small intervals. Whenever a binary state of these charts changes on that interval, two opposite generic states must be cofinal at a common interior phase by connectedness of the relative closures. The e parity is initially even by the through letters and finally odd by cyclic shift. In particular the required change has to occur off the horizontal axes.

## 2. D cannot have two members

If D has two members, L={r} is the remaining one, and a=c=r. After f is removed the robust graph at X separates {r,d} from the other two core labels together with e, since each cross pair is active. For genuine f points y tending to Y, a fixed short arc Γ_y near X is missing f and must stay in one group by robust connectedness near X. It meets Γ_U near X; the e tangent gap there from X₄ and the complementary coverage force d. It also meets Γ_{−U} near X, requiring a member of (T∖r)∪{f} from the robust triple at −U. These two tests demand the two different groups, impossible.

## 3. L cannot have two members

Suppose L={u,v}, D={z}. Then P={u,v,d} and Q={e,z} have all cross pairs active. The short arcs Γ_y of §2 must now be entirely P, again because they meet Γ_U near X in d. Two consequences follow.

* There is no robust triple P on Γ_X off the horizontal diameter. If there were, its circle would be covered by Q∪{f} and intersect each of these short arcs transversely near X.
* For any generic hexagon as in §1, the union of the P letters at any two opposite slots has size at most two. Indeed the union is excluded in narrow tangent sectors about both perpendicular directions at X. The Γ_y arcs above enter at least one such sector arbitrarily near X. To see this, project from X onto the line of those two directions: that line meets Γ_Y transversely at X since the slots are nonhorizontal. Take the intersection with Γ_y tending to X; it differs from X since y genuine f cannot be unit from X.

Every slot carries at least one P letter since e z is not active and Q has only two letters. A slot without Q is exactly u v, the only active pair inside P and with the P triple already excluded. Call this slot a hole. Its two neighbors must each carry d; consequently a hole two positions away would force d in the opposite position, impossible by the opposite P-union bound. An opposite hole would also force d in two adjacent positions. Thus there is at most one hole.

At every nonhole there is exactly one Q letter: at least one neighbor is a nonhole and has its own disjoint Q letter. These letters alternate on all successive nonholes, so even in the case of one hole they extend uniquely to an alternating e,z word. The parity of this completed word is even at the start and odd at the end of (0,60), since the three even positions initially have e, the three odd positions finally have e. Yet at a common limit of two opposite parity states at least four of six slots are nonholes on both charts. They then switch e,z, so at least two adjacent positions support both. Each supports at least a third label from P. The shared-two comparison again forbids this.

This proves that on each row there is exactly one d partner and exactly one partner for its own exclusive letter. In particular a=c, b=g.

## 4. The hidden nonedge and two cofinal states

The H_X cross partners are r e and z d, r≠z, with k the remaining core; at Y they are s f and w d, l the remaining core. Thus a=c=r, b=g=s. Now D again denotes the primary omission at Y₄.

For genuine f points y tending to Y, consider the short joining arc on Γ_y between its intersections near X with Γ_U and Γ_{−U}. As in Part 6 §2 it lies in a narrow tangent sector about ±JU and misses e (the through X₄ letter) as well as f. The first endpoint needs d, and z is isolated among T,d by the active T clique and z d. Thus the second endpoint which needs a member of (T∖r)∪{f} has k. The same argument with V forces k at the projection to Γ_{−V}. By the two-projection argument f k is nonrobust at Y: no common arc on Γ_X is possible as f is absent off the diameter, and any common continuum away from Γ_X would give two constant transverse projections to the fixed circles. Likewise e l is nonrobust at X.

Choose genuine f points tending to Y with one fixed nonzero sign of |y−X|−1. At the projection on Γ_{−U} near X, written −U+e_{60+t}, k forces A=k at generic t. At the projection on Γ_V near X, written V+e_{120+s}, d forces X₂(s)=r e, hence A=B=r. The parameters t,s have the same sign since both parameterizations have the same negative horizontal derivative. They range over intervals as the genuine point varies in an open ball, so the generic choices suffice. Thus on one punctured side A varies while A=B=r cofinally.

## 5. Finish

If r≠s (using s now for the Y core), both primary gate pairs are distinct. By Part 5 §3 the two varying pairs must be crossed: variation of A,C on one side would fix B=c and D=a there, violating B=g or D=b. Thus on the side with varying A one has D varying as well, hence B=g=s fixed. This contradicts §4.

Thus r=s. At X, z has the three active neighbors consisting of d and the other two core labels. Both z e and z f are required robust by degree. In particular z≠l by §4, so z=w and k=l. Now k e is nonrobust at X. Use P={r,k,d}, Q={z,e}. Every P,Q cross edge is active at X except possibly k e, which is nonrobust anyway. Hence after f is removed the same separation as in §3 holds. The short Γ_y arcs near X must lie entirely in P. The angular argument there uses only this separation, that P has the sole active internal pair r k, and that Q has none. It yields the identical impossible change of alternating parity.

This finishes the four-low-shoulder 1-vs-1 case.
