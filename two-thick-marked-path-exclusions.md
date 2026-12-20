# Small components: marked geometric path exclusions

AI-assisted working manuscript, independently checked, not peer reviewed.

[Proof guide and theorem](two-thick-small-interface.md). Prior foundations: [finite critical interface](finite-critical-interface.md) and [small-supplier bound](three-pin-small-supplier.md). [Part 1](two-thick-small-blocks.md) · [Part 2](two-thick-finite-catalogue.md).

## Two direct geometric constraints on the surviving two-leaf words

This is a companion to the exact catalogue excluding the three-leaf cases. Retain the two-thick assumptions (marked Euclidean 7-critical G, exactly three low components, H five-colorable, two other pin covers>156), so the small low component C in the following analyses is a two-leaf block path. Cover S has four distinct highs: A,B seeing both low leaves p,q; C₀ seeing p but not q; D₀ seeing q but not p (statements about marked adjacency). We abbreviate C₀,D₀ to the coordinate vectors C',D'.

### 1. Saturated two-pin slots yield central symmetry, and an induced exclusion

Suppose exactly six low sites other than leaves have internal degree two, as in catalogue words 00110, 01010, 011110. Six pairs in S have at most two common low marked neighbors each; the two leaves have consumed six such incidences, leaving six slots. Each degree-two low needs at least two S high pins and at least one remaining pair slot. Hence every one of these six lows sees exactly two S highs and uses exactly one slot. The pair AB already exhausted its slots; AC', BC', AD', BD' each has one remaining, and C'D' two.

The two known common unit apices of A,B are p,q, so A+B=p+q. Likewise the AC' slot besides p gives low site a=A+C'−p, the BC' slot gives b=B+C'−p, the AD' slot gives c=A+D'−q, and the BD' slot d=B+D'−q. The remaining two sites e,f are the distinct common unit apices of C',D' and satisfy e+f=C'+D'. Thus
    a+d=b+c=e+f=C'+D'.
The six sites are distinct, and reflection in the common midpoint is fixed-point-free on them. This coordinate identity holds also in marked graphs. Their geometrically unit-induced graph is centrally symmetric.

In an INDuced witness, word 00110 is impossible. Indeed the six degree-two lows for this word are the 3-site path made from the terminal port and the neighboring selected bridge, together with three isolated sites (the other terminal port and the two noncut triangle sites); the low graph on the six sites has exactly one nontrivial connected component P₃. Reflection must preserve it and fix its unique central vertex, contrary to the fixed-point-free symmetry. If an embedding has unmarked geometric unit pairs, the reflective image of a marked edge may be unmarked and this last exclusion is NOT valid as a marked-graph statement.

### 2. Near-stop restriction in the marked word 0110

In this word the selected blocks are terminal bridges {p,a},{h,q} and triangles {b,c,d},{e,f,g}, with omitted bridges {a,b},{c,e},{f,h}. The cover S and the outside-pin rules are as before. Each leaf has exactly two outside pins; they are marked adjacent and cannot both see its adjacent low port (four sites would form a unit K₄). Thus choose an outside high x seeing p but not a. Its attachment must be a nested-support loss set; since it cannot touch both leaves it misses q. The larger block cover takes {p,a}, smaller retains a via {a,b}, hence retains b. Larger then needs triangle bcd (cannot take {a,b}), smaller cannot take it, so d is lost.

If c is lost, x sees c,d and is the outer unit apex of side cd. This is the near stop. Otherwise smaller retains c and e via {c,e}; larger must take triangle efg and smaller cannot, so g is lost. If f were retained via {f,h}, larger would need {h,q} to cover retained h, which would require smaller to cover q through {h,q} too (x cannot touch q), conflicting with {f,h}. Thus f is lost. This is the far stop: x sees d,g,f and is the outer apex of fg. By mirror reversal, an outside high y seeing q but not h is either near (sees e,g, outer apex of eg) or far (sees b,d,g, outer apex of bd).

One near and one far is impossible. For example left far and right near are the two outer apices of sides fg and eg of the same triangle; they have mutual distance 2, and both outside highs see g, so their uncovered pin edge contradicts S. The other orientation is symmetric. Both far is impossible too. They would both see d,g and be marked adjacent (both outside S), making d,g their two common low equilateral apices. Normalize d=0, g=√3 and put y=(√3+i)/2, x=(√3−i)/2 (reflection allows this sign). Since y is the outer apex of bd with c the other apex, b=y+c; both c and b unit from 0 imply c is y rotated by ±120°, giving c∈{−x,−i}. In the right triangle x−g=−y and e is the other apex of fg, giving e=g−c' with c'∈{−x,−i}. Then |e−c|² is 13 or 7 (sum g−c−c'), never 1, contradicting the connecting bridge {c,e}.

Therefore both sides have only the near stop, and since each corresponding outer apex is unique, exactly one outside high pin at each leaf avoids its adjacent low port. The other outside pin touches that port. This narrows the actual marked 0110 geometry; it does not yet exclude the word. In particular the proof did not assume inducedness for any step in Part 2.

---

## A marked exclusion of the two-triangle word 0110

Keep the two-thick single-spare hypotheses: a finite marked planar unit-distance 7-critical graph, H five-colorable, exactly three nonempty low components, two pin covers >156. In the surviving two-leaf catalogue, suppose the small C is word 0110. We rule it out entirely, without inducedness or computation.

Let its selected blocks be bridges {p,a},{h,q} and triangles {b,c,d},{e,f,g}; the omitted bridges are {a,b},{c,e},{f,h}. The leaves are p,q. The mixed cover S has exactly four highs: A,B see both leaves; C₀ sees p but not q; D sees q but not p. Every leaf has exactly two outside-S high pins, and these pins are marked adjacent. Use the previous exact marked near-stop theorem: the outside high x of p that misses a is the other unit apex of side cd, so x=c+d−b; the other outside high z of p sees a. The near-stop theorem did not presume inducedness. (Its proof compares nested spare supports, forces left and right outside pins to stop either at the near or far triangle, rejects mixed stops by distance 2 between the outer apices, and rejects two far stops by connecting bridge squared length 7 or 13.)

### 1. The left geometry fixes the three p-anchors

Any pair of distinct lows has at most two common high pins. The pair p,d already has x and the pair p,a already has z, both outside S. Hence at most one of the p-anchors A,B,C₀ can see d, and at most one can see a. Both d and a have internal degree two and need at least two S pins, so D must see BOTH. The distinct low b and high D are the two common unit apices of a,d; hence their vector sum equals a+d, giving D=a+d−b.

Normalize b=0,d=1,c=ω=exp(iπ/3) in complex coordinates (reflection if necessary). Then x=1+ω=(3+i√3)/2. Because x,z are outside high pins at p and hence marked adjacent, the distinct a,x are both unit from p,z. They are the two equilateral apices of that marked unit pair, so |x−a|=√3. Also |a|=1 (the bridge {a,b}), |x|=√3, so Re(x ā)=1/2. Therefore with ε=±1,
    a = x(1+ε i√11)/6 .
The distinct p,z are the two common unit apices of a,x. With η=±1,
    p = (a+x)/2 + η i(x−a)/(2√3),    z = a+x−p .
Here “unit apices” means unit away from both centers even when those centers are not themselves unit-separated. These formulas can be read directly from intersecting the two unit circles; no orientation choice omitted.

Set s=√33. With c=ω and d=1, D=a+1 gives
    |D−b|²=(15−ε s)/6,       |D−c|²=2−ε s/3 .
Neither value is 1, so D cannot see b or c. Among the three high sites that could see two of b,c,d, one is x (other apex of cd) and is outside S; the others are y₁=c−1=ω−1 (other apex of bc) and y₂=1−c=1−ω (other apex of bd). Neither y₁ nor y₂ is unit from p. Indeed
    Re p = 2/3 if η=+1, and (13−ε s)/12 if η=−1,
so Re p>1/2 (s<6), while Re y₁=−1/2, giving |p−y₁|>1. For y₂ the exact squared distance simplifies to
    |p−y₂|² = (10+ε s)/3 if η=+1, and 5/3 if η=−1,
both >1. For convenient independent replay the imaginary part is Im p/√3=(9+ε s)/18 in the first case, and (3+ε s)/36 in the second; y₂=(1−i√3)/2. All these statements concern geometric distances and therefore also constrain marked edges.

Thus each p-anchor in {A,B,C₀} sees at most ONE of b,c,d. On the other hand b,c each have internal degree three and need at least one S pin, neither available from D, while d needs at least two (one besides D). All three p-anchors therefore biject to b,c,d. Denote them by W,U,V respectively. W is unit from b=0. Since x is already the other common unit neighbor of p,c and of p,d, vector-sum identities give
    U=p+c−x=p−d,     V=p+d−x=p−c .
No assertion that W must equal a particular one of the two unit intersections is needed.

### 2. None of these pairs can also anchor q

The pair A,B can be any two of W,U,V. Their distinct common low apices are p,q, so q=A+B−p. In every case |q−D| must be 1 by the definition of D.

- If {A,B}={U,V}, q=p−c−d=p−x. Thus q−D=p−x−a−d=−z−d since p+z=a+x. But Re z≥Re x−1=1/2 because z is unit from x, so |z+d|>1.
- If {A,B}={W,U}, q=W−d and q−D=W−(a+2d). The target a+2d has squared norm 6−ε s/3>4, while |W|=1. By triangle inequality W cannot be unit from it.
- If {A,B}={W,V}, q=W−c and q−D=W−(a+x). Here |a+x|²=1+3+2Re(x ā)=5>4, likewise impossible.

This excludes every alternative, proving that word 0110 is impossible in the marked branch. No reliance on extra geometric unit adjacencies being marked is used. Together with the prior exact catalogue pilot exclusions, the only remaining marked two-leaf words in this scoped two-thick branch are 01010, 00110, 01110, 011110 (0=bridge, 1=triangle among the selected blocks); 00110 was separately excluded only if the witness is unit-induced. There is no full conclusion for the other four marked words or for arbitrary three-component cases.

---

## Consecutive selected triangles: the three-triangle word is impossible

Keep the two-thick one-spare hypotheses and the marked Euclidean 7-critical small-component two-leaf catalogue. Suppose the selected path word is a terminal bridge, t consecutive triangles, and a terminal bridge, with omitted bridges between successive selected blocks. Number the triangles T₁,…,T_t along the path. Let p,q denote the low leaves, a,h their low neighbors. The mixed cover S has highs A,B seeing both leaves, C seeing p but not q, and D seeing q but not p. Both outside-S pins at each leaf are marked adjacent, and no outside high sees both leaves.

**Exactly one bypass pin per leaf.** The two outside high neighbors of p cannot both touch a: these two adjacent highs and the adjacent lows p,a would form a unit K₄. Take one, x, that misses a. Its attachment is a nonempty difference between nested block-cover supports (otherwise helpful in S). The larger cover takes the terminal bridge of p; the smaller, retaining a, uses the first omitted bridge to T₁, so retains the left cut of T₁. The larger is forced to take T₁, the smaller cannot, and its noncut site d₁ is therefore lost. If both outside pins at p missed a, both would see d₁ and p. This exhausts the two common-high slots of p,d₁, leaving none of the p-anchors A,B,C available there. Only D could see d₁, but d₁ has degree two internally and needs ≥2 S highs. Thus exactly one x misses a, and the other outside pin z touches a. The right side has the analogous y.

**Stop index.** If the right cut of T₁ is lost, x stops in the first triangle. Otherwise the smaller cover retains that cut via the next omitted bridge, forcing the next left cut retained and its larger block a triangle. Continuing shows x sees every noncut d₁,…,d_i up to some stop triangle T_i and also its right cut; x is its outer unit apex with d_i. The process cannot reach the far terminal bridge: the retained initial port of it would force that bridge in the larger, and because q is not lost the smaller would need the same bridge while using the previous omitted bridge. Hence a stop exists. Reversal gives right stop j; y sees d_j,…,d_t and the left cut of T_j, and is its outer apex.

A stop at one's very first triangle is forbidden for ANY length t by the exact local argument in the marked 0110 exclusion. That argument only needs x as the outer apex of the first triangle's right side and z touching a, already established here. All the other inputs are leaf-cover geometry, the first marked triangle, and the opposite leaf q with its S high D. Thus i≥2 and j≤t−1 in any realization; the same reasoning works for any longer word starting with bridge, triangle, provided these local conditions hold.

**The stops cannot overlap.** If i=j, x,y are the two outer apices of different sides of the same triangle sharing its noncut. They have distance 2 and are both outside S yet share that low, an uncovered pin edge. If i≥j+2 then x,y share at least three distinct noncut lows, contrary to the unit codegree cap. If i=j+1, they share d_j,d_{j+1}, hence are marked unit adjacent by the outside-cover rule. Those lows are their two equilateral apices at distance √3. In the left triangle T_j, y is outer apex of the side joining its left cut to d_j; in the right triangle T_{j+1}, x is outer apex of the side joining its right cut to d_{j+1}. The adjacent-triangle computation of the marked near-stop proof applies directly: normalize d_j=0,d_{j+1}=√3 and y=(√3+i)/2,x=(√3−i)/2. The right cut of T_j is one of −x,−i, and the left cut of T_{j+1} is √3 minus one of those two; their mutual squared distance is 7 or 13, never 1. That contradicts the omitted connecting bridge. Hence i<j.

For t=2 or 3 the inequalities i≥2, j≤t−1, i<j are inconsistent. For t=3 this eliminates the marked catalogue word 01110; for t=2 it also gives the earlier exclusion, independently of assuming its special near-stop lemma. For t=4 (word 011110), necessarily i=2 and j=3. This is an exact stop restriction, not an exclusion of word 011110. No graph or plane six-colorability conclusion outside the two-thick scoped case is made.
