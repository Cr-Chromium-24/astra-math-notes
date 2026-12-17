# A spanning path and a common 135 arm at its opposite center

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the [joint preparation](witnessed-triple-preparation.md), including the [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) rules. Consider adjacent different five-lists Y:12345 and X:1345k in a high component with no four–five edge. Let U be one common unit neighbor, with list k34. Suppose 12,23,34,45 are active at Y, i.e. each is the exact list on an open arc of Γ_Y.

**Theorem.** No one-sided open arm of Γ_X ending at Y has constant list 135. In particular, if neither private passage occurs, X is matched: it has two disjoint active edges. This result does not require any prescribed status of the other common unit neighbor.

## 1. Opposite rays at Y

Suppose there is such an arm. Put Y=0, let v be its unit tangent at Y pointing into the arm, and use the shortest closed arcs Iᵢ of full limiting directions at Y from [Part 1](five-path-1-projection.md). They have lengths below 180°, and along each of the four active edges the two corresponding arcs are disjoint. A true direction uses the closed component of the letter through the center; a full direction uses the whole closed support.

The arcs I₁,I₃,I₅ all contain v. Take contact directions
                   
                       z₁∈I₁∩I₄,    z₅∈I₅∩I₂

available by Part 1. Neither is v or −v. They are on opposite open semicircles between v and −v. Indeed if they were on the same one, the closer to v on it would belong also to the other of I₁,I₅, a contradiction. Along the short interval from v to z₁ there is a genuine sector of 1. The interval lies in I₁ so misses I₂; its initial point belongs to I₃∪I₅, its last point to I₄, and these two closed sets are disjoint. In a compact nondegenerate subinterval of the intervening gap only 1 is possible sufficiently near Y off Y. Likewise there is a genuine sector of 5 toward z₅. Thus we have true directions of 1 and 5 with strictly opposite signs toward X, which retains both.

## 2. A separation at X

By the [primary table, §2](neither-five-1-primaries.md), the pair 34 is cofinally active at U on Γ_Y and k3,k4 are cofinally active there on Γ_X. Equivalently each indicated exact list occurs on intervals arbitrarily close to U. One can also see the latter directly: on Γ_X near U at least two letters are needed, and neither 3 nor 4 can pass through U against Y. On Γ_Y the letter k cannot pass against X, forcing 34 on its omissions.

At Y the true 3 direction v projects nontrivially toward U since U is off the line YX. There is a genuine 4 direction nonperpendicular to U by Part 1; the two signs are opposite by the cofinal 34 activations. Hence near U the closed 3 and 4 supports are confined to opposite closed sides of Γ_Y by [radial comparison](equal-four-1-contacts.md). In particular on Γ_X near U punctured they cannot both occur. Thus k passes through U on Γ_X.

Now consider the directions at X. At each interior radius of the 135 arm the two small opposite tangent sectors at X miss 135 by bracketing points of the arm. Thus only k,4 are available. Each sector is genuine in one letter: k4 is active and hence locally nonrobust, so a point with just this pair is impossible by robust connectedness. The two choices are different, since either letter has a transverse witness direction from the open k4 activation, precluding opposite true directions. Both letters are therefore attached at X. Passing to a sequence along the arm toward Y, the endpoints v,−v of the two semicircles in §1 are represented at X by one full k direction and one full 4 direction, in some order.

At X the compact set of full k directions misses the union of the full 3 and 4 direction sets. Indeed at every interior k4 activation both full signs are strictly opposite by [the one-component comparison, §1](equal-five-edges-1-rules.md), used with both attachments. At the limiting radius U−X the full k directions thus have a common weak sign by subselection, strict by the k passage. At the interior k3 activations approaching U, the full 3 signs are opposite a fixed true k direction by the same comparison, hence weakly opposite the strict k sign at the limit. The same holds for 4. This proves the separation.

## 3. Transfer from tangent arms

For i=1,5 let σᵢ be its true sign obtained at Y toward X in §1. Near X, Fᵢ lies in the closed unit disk of Y if σᵢ is positive and the closed exterior otherwise. Thus its full directions at X have weak sign σᵢ toward Y.

Any full i direction at X tangent to this disk must be v for positive σᵢ and −v for negative σᵢ. Indeed use genuine points approaching X in that direction, possible since the closed set is the closure of the open hue. For direction v, take a fixed point q of the given 135 arm sufficiently close to Y. The scalar product v·(q−X) is positive, so the approaching genuine points are strictly nearer than one to q. If σᵢ were negative they would be strictly farther than one from Y (equality is impossible against the closed i witness Y), contradicting nonstraddling on the arm including Y. The proof reverses for −v.

Consequently at every radius from X to a point of the 135 arm sufficiently near Y **all full directions** of i have strict sign σᵢ. Indeed such a radius is a positive linear combination of Y−X and v. Directions close to the only allowed tangent have the required strict sign toward v, and the remaining compact set has the strict sign toward Y−X uniformly.

Both 1 and 5 are attached at X. To see this, in either closed semicircle of directions between v and −v at X, the full k directions and the union of the full 3 and 4 directions cannot cover the semicircle: the two closed sets are disjoint and the two endpoints meet different sets by §2. So an open subinterval in the interior misses all three. Of 1,5 just one is possible there by the opposite weak signs toward Y, giving a genuine sector of that letter. The two semicircles give different letters.

This contradicts [the two-sided triple test](two-sided-triple-test.md) at X on the 135 arm: two attached members cannot both have a single full sign at an interior radius.

## 4. Matching consequence

If X is unmatched, it has no active pair from 1345 except possibly 34: any other one is disjoint from k3 or k4. Near Y on Γ_X the cofinal generic nonsenders supplied by nonpassage are within 1345 and have at least two letters. They cannot have 34 together and the only independent triple of the path is 135 by Part 1. Thus every such nonsender is 135. Pass to a sequence approaching Y on one side; the limiting tangent belongs to I₁, so misses I₂. On that whole sufficiently short punctured arm, 2 is therefore absent. Every generic position there has list 135, hence the entire arm does, by closure and the punctured order bound in Part 1. This is the contradiction just proved.
