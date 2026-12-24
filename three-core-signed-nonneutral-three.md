# Three high cores: uniform odd-block incidence and at most three nonneutral high pins

**Scope.** Let G be a finite seven-vertex-critical marked planar unit-distance graph at distinct sites, allowing omitted geometric unit edges, whose degree-six induced graph has exactly two nonempty components C and D. Suppose H, the induced high graph, has exactly three distinct induced six-vertex-critical cores and both low components have leaves. The independently verified previous packing theorem bounds the number of distinct physical failed-type-B palette triples in H by three.

**Results.**
1. For any leaf ring B in D, the marked B-pin incidences at any two noncut vertices of an odd block in C are identical. In fact no odd block of either low component can have two or more noncut vertices. Thus every terminal block is a bridge, and both components have at least two leaves.
2. For C, let W be the real vector space of weights on its low vertices whose sum on each original Gallai block is zero. Call a high pin nonneutral if its marked C-neighbor weight sum is nonzero for **some** element of W. There are at most **three distinct nonneutral high pins** in C; the same holds independently for D. This is a statement about the union over all zero-block weights, not merely a count for one chosen weight vector.
3. Neither low component can be a lone bridge, a three-vertex path, or a star with at least three leaves. More generally if a low component is a tree with bipartition sizes n_+≥n_−, then 5 n_+≤6 n_−+6. This is a necessary condition only, not a general tree exclusion.

Together with the earlier both-leafless and mixed four-core theorems, the present result narrows the remaining both-leafful branch at exactly three high cores. It does not prove that branch impossible or settle planar six-colorability. All arguments are analytic except a nine-case integer-coordinate table with a standalone exact replay included in §7.

Dependencies (previously independently checked):
- For exactly two low components, H is six-chromatic and each low component is a Gallai cactus (blocks bridges or odd cycles; no geometric K4). This is the established degree-six critical graph theorem and prior two-low-component result.
- The three-core failed-triple packing theorem [three-core packing](three-core-packing-mixed-four-cores.md): at most three distinct physical independent triples S have, for at least one distinguished w∈S, palette support N_H(S)∪{w}. This counts physical sets, allowing multiple pivots.
- The source prescription from [two-source prescription](two-source-prescription-singleton-four-cores.md): a marked-independent source pair P meeting all but q≤3 high cores can be made monochromatic in a proper six-coloring of H, while independently forbidding that hue on any Z disjoint from P of size≤9. No inducedness assumption is made. A high-neighbor repeat gives a low a strict surplus in its degree-sized available-list bound, hence extends its connected component greedily toward that vertex on a spanning tree.
- The usual bad degree-list characterization for Gallai trees, used throughout the earlier manuscripts: if the available high-color-complement lists do not color the low component and each size is at least its low degree, then their sizes are exactly the low degrees and they arise as disjoint unions of fixed palettes of the original blocks (one hue on a bridge, two on an odd block). In particular noncut vertices of the same odd block have identical lists, and the low vertices where a given hue is available are a disjoint union of whole original blocks.
- The exact special-one-pair-hub geometry of a five-site leaf ring from [three-core packing](three-core-packing-mixed-four-cores.md) §4, including the consequence that on five consecutive hexagonal pins, none of the three one-pair exterior hubs can be unit from a distinct low site that sees two of the ring's pins. We also recall the simple coordinate facts we use about these hubs below.

All edges used to recolor or compute neighbor weights are marked. A geometrically nonunit pair is marked independent, and all the unit-ring combinatorics, hub calculations and common-apex bounds refer to actual geometric sites.

## 1. Uniform opposite leaf incidence and the new block restriction

Fix any leaf in D, with low center b, and its set B of five marked high pins, a subset of the geometric unit circle about b. For a low v in C write T_v for its set of marked high pins. Two sites of B attached to the same low in C must be **marked adjacent**: otherwise their source pair could be made monochromatic by the preceding prescription, creating a high repeat in both components, contradiction. As distinct-centered unit circles meet at most twice, every T_v meets B in at most two sites.

Let u,v be distinct noncut vertices of the same odd block of C. Each has low degree two and exactly four high pins. The following argument also applies to the two endpoints of a lone-bridge component, whose two degree-one lists in any bad assignment are identical. Write A=B∩T_u, D'=B∩T_v. If p∈A−D' and there is another pin r∈B−D' geometrically nonunit from p, prescribe the same hue to P={p,r} while forbidding it on all T_v (at most five forbidden sites). This gives a repeat in the D leaf, hence D is list-colorable. C cannot be list-colorable under this proper H coloring, or G would be six-colored. But the hue is unavailable at u and available at v, contradicting the required identical bad lists. Thus for every p∈A−D', all other survivors in B−D' must be geometrically unit from p.

The geometric unit graph on B has maximum degree two (angular steps ±60 degrees). Since |B−D'|≥3, a nonempty A−D' forces |D'|=2, with p the middle of three consecutive survivor directions. There is at most one such blocked middle among those three survivors. If D'−A were empty then D'⊂A with |D'|=2 and A−D' nonempty, impossible as |A|≤2. Thus D'−A is nonempty too, and symmetrically |A|=2 with a unique exclusive middle on the other side. Consequently A,D' share exactly one pin h. As the two pins of A are marked adjacent, h is geometrically unit from p. But p already has both of its geometrically unit neighbors in the three survivors B−D', whereas h∈D' is distinct from them. This contradicts geometric maximum degree two. Therefore A=D'. Their common size is at most one: a two-site common set would have the three distinct geometric low neighbors b,u,v.

Now if an odd block of C has at least two noncut vertices, choose U={u,v} as above. Their four-pin high sets intersect in at most two sites by geometric codegree, so their symmetric difference contains at least four distinct partial high pins. Uniform B incidence means all those partial pins are outside B. For each such exterior w, its unit circle meets B in at most two geometric pins; at least three survive and include a nonunit pair P⊂B. By the earlier whole-block partial comparison, P∪{w}, with distinguished pivot w, is a failed-type-B triple. The at least four different exterior pins give different physical triples (each has exactly one site outside this fixed B), contradicting the global cap of three.

This proves no odd block has two noncut vertices in either component. In particular any sole or terminal odd block would have at least two noncuts, so none occurs. Each non-singleton Gallai cactus either is a sole bridge, or has at least two terminal blocks; all terminal blocks must be bridges. Each such bridge supplies a leaf. Thus both components have at least two distinct low leaves. The later signed bound will rule out the sole bridge too.

## 2. Block-zero weights and the nonneutral set

For a low component C, let
    
    W = { (a_v) : a_v real,  Σ_{v in a block F} a_v=0 for every original block F of C }.

For each high site w put m_a(w)=Σ_{v∈C, wv marked} a_v. Define X to be the set of high sites with m_a(w)≠0 for at least one a∈W. The set X is well defined for the fixed C, independent of which weights are subsequently chosen.

For any w∈X and any geometrically independent triple S=P∪{w}, where P is a two-pin subset of any opposite leaf ring B and w∉P, S with distinguished w must be a failed type-B triple. To prove it, fix weights witnessing m_a(w)≠0. If a proper H coloring omitted a hue c from N_H(S)∪{w}, first recolor P to c, providing a high repeat and extension at the opposing leaf component D. Compare C's lists with those after also recoloring w to c. Both are proper high colorings because of the absent hue and independence; if C extends in either, G is six-colorable. Under uncolorability the available sites for c in each assignment form a disjoint union of whole original blocks, so their total weight is zero. If any low marked neighbor of w already had an incident high pin colored c before the pivot recolor, the additional c gives a repeat and C extends. Otherwise exactly the marked low neighbors of w lose availability of c. The difference of the two availability-weight sums is −m_a(w)≠0, contradiction. This proves the claim for every w in the union X, regardless of the chosen witness weights. It applies even if w itself is a third pin of B; the only requirement is w∉P and geometric independence of S.

Fix any opposite leaf ring B. Every distinct w∈X−B gives at least one failed triple with exterior pivot w (at most two B contacts, ≥3 surviving pins, hence a nonunit pair). Distinct w yield distinct physical triples. Thus |X−B|≤3.

Inside B, call a pin blocked when it is in no geometrically independent three-set entirely in B. If it has fewer than two geometric unit contacts on B, at least three other pins survive as its geometric nonneighbors and include a nonunit pair. It is thus not blocked. A blocked pin has exactly two unit contacts and its remaining two nonneighbors are unit adjacent. The five-ring geometric unit graph is a path forest (angular hex-cycles, with only five distinct sites). Directly for its possible path-component partitions:
- a five-vertex path has exactly the second and fourth vertices blocked;
- a four-path plus an isolate has none (a nonneighbor isolate remains);
- a three-path plus a two-path has just the middle of its three-path;
- a three-path plus two isolates has none;
- smaller path components have no degree-two vertices, hence none.
So at most two pins of B are blocked, and two blocked pins force the sole five-path, five consecutive directions, with positions two and four blocked.

We also use a separate elementary counting fact: the path forests on five vertices with at most two independent three-sets are precisely the five-path (one independent triple, its positions one, three and five) and the three-path plus a two-path (two independent triples, the two endpoints of the three-path and either endpoint of the two-path). To verify exhaustiveness, for partition (4,1), the three nonunit pairs of the four-path can each use the isolate, giving three triples; for (3,1,1), any single of the three-path together with both isolates already gives three; (2,2,1) gives four by one from each edge and the isolate; (2,1,1,1) gives at least three; and (1,1,1,1,1) gives ten. These are all the partitions of five. In particular the unique independent-triple case is exactly the five-path.

## 3. At most two exterior nonneutral pins for every opposing leaf

Suppose some B has exactly three exterior pins of X. They must each produce exactly one compatible pair in B and use all three global failed physical triples, each triple containing only its own exterior pin outside B. Such an exterior pin is one of the special one-pair hubs: it has exactly two B contacts and the other three B pins are consecutive in one angular length-two path. Since three distinct such pins exist, their three distinct survivor paths force B to be five consecutive hexagonal directions (only a sole five-path contains three length-two paths).

For each such exterior pin w, its unique source pair consists of the two ENDPOINTS of the survivor three-path, angularly separated by 120 degrees. Their common low geometric unit apex is the source leaf b; their other common unit apex is their middle pin (the sum of endpoint directions 1+ω²=ω for ω=exp(iπ/3)), a high B pin. No other low leaf center can see that pair. On the other hand w appears in only its own failed triple, since all three global triples each have their different outside-B pivot and all sources in B. If w were not in the marked pin ring of another opposing leaf b', it would have to produce a compatible triple with some pair of that ring by §2. That pair would have to be its same unique source pair, impossible by the preceding apex geometry. Thus every one of the three exterior pins must belong to every other opposing leaf ring.

There is another opposite leaf by §1. But the three exterior hubs of a P5 normalized to B={1,ω,ω²,−1,−ω}, b=0, include the extremes ±(1+ω), at distance 2sqrt(3)>2, so no common unit ring can contain both. Contradiction. Therefore
    
    |X−B|≤2 for every opposing leaf ring B.                 (1)

For two distinct such rings B_1,B_2, their physical intersection has at most two sites. Both contain at least |X|−2 elements of X by (1), so 2(|X|−2)−2≤|X|, and |X|≤6.

## 4. Excluding five or six nonneutral sites

If |X|=6, the last inequality is tight for every two opposite leaves: each ring contains four X pins, with common intersection exactly two X pins h,k. Each has two exterior nonneutral pins, giving at least two distinct global triples. Since at most two pins inside that ring can be blocked, at least one inside nonneutral pin occurs in an independent triple inside it, also failed by §2. Hence there is exactly one distinct failed triple entirely inside that ring. Every geometrically independent triple inside the ring contains a nonneutral pin (only one neutral pin there), so there is exactly ONE independent triple on each B_i; each is a P5. Let L_i denote its unique independent triple (alternating positions one, three, five).

L_1,L_2 are different (distinct unit rings share at most two physical pins). Each is an internal failed triple for its own B and must be an exterior failure triple for the other: that other B has two exterior nonneutral pins giving two distinct exterior triples, which together with its internal triple use all three. Thus each L_i contains the two common pins h,k and its third is an exterior nonneutral pin for the other ring.

The shared h,k in each P5's alternating triple cannot occupy positions (1,3) or (3,5): their other geometric common unit apex besides that ring's low center is the intervening angular high pin, but the other low leaf already gives a distinct common unit apex. This leaves positions (1,5) in both P5s, with the missing sixth direction between them, equal to the other low's position. Normalize the low centers to 0,1 and the shared high pins to ω,ω^-1. The two P5 rings must then be exactly

    B_1={ω,ω²,−1,−ω,ω^-1},
    B_2={2,1+ω,ω,ω^-1,1+ω^-1}.

The first unique independent triple is {ω,−1,ω^-1}, with exterior nonneutral pivot −1 for B_2. But −1 is geometrically unit from no B_2 pin (their real coordinates are all at least 1/2). Thus it makes every nonunit pair of B_2 a failed triple, at least six (a 5-ring has at most four geometric unit edges). This contradicts the global three-triple cap and excludes |X|=6.

If |X|=5, every opposing leaf contains at least three X pins. At least one B contains exactly three, since two distinct rings cannot each contain four of five when their intersection has size at most two. Its two exterior nonneutral pins consume at least two triples, and among three inside X pins at least one unblocked pin produces an internal triple. With only two neutral inside pins every independent triple of B contains X, so B again has a unique independent triple and is P5. Both exterior nonneutral pins must give exactly one source pair, and are therefore among the three one-pair hubs of this P5.

No distinct low center can see at least three sites of B∪{these P5 hubs}. It sees at most two B pins (circle intersection); it cannot see two hubs (the extremes are more than two apart, and either extreme and middle are at distance two with midpoint a high B pin); and a P5 one-pair hub cannot be unit from a distinct low with two B pins, by the exact previously checked special-hub lemma. This contradicts the fact that every other leaf ring must contain at least three X pins from this set. Thus |X|≤4.

## 5. Excluding four nonneutral sites

Suppose |X|=4. Every opposite leaf B contains at least two X pins by (1). We first derive a property for any B containing exactly two X pins.

Its two exterior nonneutral pins consume at least two distinct global triples. If either inside X pin is unblocked, there is at least one internal failed triple, forcing both outside pins to have exactly one compatible pair each, and exactly one independent triple inside B that contains X. There are only three neutral pins of B, so at most one additional independent triple in B can avoid X. The geometric path-forest classification above implies B is P5 or P3+P2. The latter has only one consecutive length-two path, hence can have at most one one-pair exterior hub, impossible for its two exterior pins. If B is P5, the two one-pair outside hubs each have a unique global triple and do not occur in the other exterior triple or the internal triple. Their unique source pairs are endpoints of three consecutive B directions, whose other common geometric apex beside b is a high middle pin, as in §3. Thus neither source pair can occur in another leaf ring; both nonneutral hubs must lie in every other leaf ring. But no low distinct from B's high pins can see two P5 special hubs, as above. Contradiction.

Consequently every B containing exactly two X pins must have them BOTH blocked. This forces B=P5, with the two X pins at the second and fourth positions.

### 5.1 There is no such leaf containing exactly two X

Normalize this assumed P5 as B={1,ω,ω²,−1,−ω}, center 0, with X∩B={ω,−1}. The two exterior X pins are each a unit hub on two B contacts and one must have exactly one compatible pair (total≤3). Indeed if it contacted at most one B pin, at least four would survive and produce at least three independent pairs, already excessive together with the other exterior X pin. Thus both exterior pins equal the sum of their two geometric contacts, and each has either one or two compatible pairs. Exclude sums equal the low center or B pins. Exhausting the ten unordered contact pairs gives the following five possibilities, writing the two-pair alternatives explicitly:
    
    one-pair hubs:
      A=1+ω           source pair {ω²,−ω}
      M=1−ω           source pair {ω,−1}
      C=−1−ω          source pair {1,ω²}
    two-pair hubs:
      F=−1+2ω         source pairs {1,−1}, {1,−ω}
      J=−2+ω          source pairs {1,−ω}, {ω,−ω}.

For clarity, this list follows by taking sums of the two distinct ring directions, checking squared lengths to all five B pins; a valid sum outside B and 0 has exactly its two contacts and one or two compatible nonunit pairs. There are three choices with one and two with two. The exterior X pair is any pair from this list except F,J together. This is nine possibilities.

Any other leaf center z must be unit from at least two X sites. The positions are in the triangular lattice Z[ω]. Two distinct lattice points with distance≤2 have squared separation 1,3 or 4: write their difference a+bω with norm a²+ab+b²≤4, hence |a|,|b|≤2, and check these integers. Vectors of these norms are rotations by multiples of 60 degrees of 1,1+ω,2 respectively. Their geometric common unit apices lie in the same lattice (for these representatives they are respectively ω,ω^-1; 1,ω; and 1). Thus z is in this lattice, obtained by adding a unit direction from {±1,±ω,±(ω−1)} to one of the four X points. Exclude the original center 0 and the known high sites B and the two hubs. If exactly two X are geometrically unit from z, both must be marked X pins there by (1), and they are both blocked as proved above for B with exactly two X; their mutual squared distance is then three (positions two and four in P5). For centers geometrically seeing at least three X, retain them without any further restriction on marked subset.

The resulting complete finite coordinate table is:

    exterior hub pair       surviving candidate center(s) z, with geometric X contacts
    A,M                      none
    A,F                      2ω : {ω,A,F}
    A,J                      none
    A,C                      none
    M,F                      none
    M,J                      none
    M,C                      none
    F,C                      none
    J,C                      −2 : {−1,J,C}

This table is exact by the short standalone integer-lattice replay in §7. The omitted pair F,J would yield four failed triples already.

For the first surviving candidate z=2ω, the nonneutral pin −1 is geometrically nonunit from z and thus exterior. The three global failed triples are already those from A and F above (one plus two). The only such triple containing −1 is {F,1,−1}. To be a failure with exterior −1 on this new leaf requires 1 as one of its marked source pins, but |1−2ω|=sqrt(3)≠1. This is impossible. The other candidate is its reflection (z=−2, missing nonneutral ω, only triple {J,ω,−ω}, requiring −ω at distance sqrt(3) from z). Thus no opposing leaf can contain exactly two X pins when |X|=4.

### 5.2 If all opposite leaves contain at least three X, contradiction as well

Choose two distinct rings B_1,B_2. With four total X and their at most two common pins, both contain exactly three X, with shared two pins h,k and one exclusive X in each, say a in B_1 and b in B_2. Their physical intersection is exactly {h,k}. Each ring has one exterior X, leaving at most two internal independent triples: every independent triple within the ring contains at least one X (only two neutral pins) and is therefore failed. Each ring thus has geometric unit graph P5 or P3+P2.

If both were P3+P2, each supplies two internal failed triples and those physical sets are all distinct across the two rings (intersection only two), impossible. At least one is P5, and its unique internal triple has the following useful property. It cannot be used as an exterior comparison for the other ring: otherwise its third pin is the corresponding exterior X, and its other two are the shared {h,k}. As in the |X|=6 argument, h,k in that alternating triple must be endpoints one and five, since using positions (1,3) or (3,5) would put the other low leaf at a high middle pin. The missing angular direction of this P5 is the other low leaf center at distance one from its own center. Its alternating third pin is opposite that direction, hence at geometric distance two from the other low leaf center. A unit circle about this third pin and that about the other leaf are tangent at the first leaf center (a low, not a high pin). Therefore this third pin has NO geometric unit contacts on the other leaf ring, and would give at least six distinct failed triples there as an exterior X pin. Contradiction.

If one ring is P3+P2 and the other P5, their internal triples already use three distinct global triples, so the P5 internal triple must supply the exterior nonneutral pin of the P3+P2 ring (its own two internal triples cannot contain a pin outside it). This is just excluded.

If both rings are P5, their unique internal triples are distinct and neither can be used as the other ring's exterior failure. Hence the two exterior failures must use the same remaining third physical triple, and each exterior X pin gives exactly one compatible pair (only that triple available). In particular b, exterior for B_1, is a one-pair hub of P5 B_1. But B_2 contains b and the two B_1 pins h,k. This is an inadmissible double-B_1 low center unit from the P5 special hub, excluded by the previously verified geometry lemma. Contradiction.

All cases at |X|=4 are impossible. Combined with the preceding sections and |X|≤6, this proves the asserted **at most three nonneutral high pins** (union over all W).

## 6. Additional actual low-shape exclusions and tree constraint

We use simple choices of block-zero weights for several low components. For a tree C of bridge blocks, its bipartition signs ε_v=+1 or −1 sum to zero on each bridge, hence belong to W. Put X_ε={w: Σ_{v∈C,wv marked} ε_v≠0}⊆X, so |X_ε|≤3.

If C is a lone bridge, its two low ends each have five marked high pins; membership in their symmetric difference is exactly nonneutrality for ε. The two distinct low-centered circles intersect in at most two pins, so that symmetric difference has size at least 5+5−4=6, contradiction.

More generally let n_+,n_- be the bipartition sizes, choose signs so n_+≥n_-. Then

    Σ_{high w} m_ε(w)
     = Σ_{low v} (6−deg_C(v)) ε_v
     = 6(n_+−n_-),

since each low bridge contributes one degree on each sign. Only X_ε contributes on the left, and m_ε(w)≤ the number of its positive low neighbors. For these at most three high sites the sum of positive-neighbor counts is at most n_+ +6: each positive low with k incident sites in X_ε contributes k≤1+binom(k,2) when k>0, and the at most three high pairs have at most two common low unit neighbors each. Thus

    6(n_+−n_-) ≤ n_+ +6,
    or 5 n_+ ≤ 6 n_- +6.

A star with at least three leaves has n_- =1, n_+≥3, violating 5 n_+≤12. If C is the three-vertex path, n_+=2,n_-=1, total signed m is six. Each of the at most three nonneutral high sites contributes at most two, so equality forces exactly three nonneutral sites each adjacent to BOTH positive lows and no negative low. This gives the two distinct leaves three common geometric unit neighbors, contradiction. Thus that path is also excluded.

The remaining both-leafful configurations are not excluded by these arguments. The new necessary shape after §1 and §6 is: each low component has at least two leaves, every terminal block is a bridge, every odd block has at most one noncut vertex, neither is a sole bridge, a three-site path, nor a star with ≥3 leaves, and every high neighborhood outside an at-most-three-site set is orthogonal to all zero-block low weights. The complete Hadwiger–Nelson question remains open.

## 7. Tiny exact lattice replay for §5.1

This is a standalone JavaScript verification of its nine-case coordinate table (also available as [a separate executable file](verify-three-core-signed-hub-table.js)). Pairs [a,b] represent a+bω, with exact integer squared norm a²+ab+b². All coordinates used are tiny integers, exactly represented by JavaScript integers. The geometric completeness of the candidate center set is the lattice norm/apex argument in §5.1; the code merely performs those finite additions and integer norm tests. Reflection/exterior contradiction after the table is proved in §5.1, not inferred from the absence of a numerical solver result.

    const B=[[1,0],[0,1],[-1,1],[-1,0],[0,-1]];
    const U=[...B,[1,-1]];
    const H={A:[1,1],M:[1,-1],C:[-1,-1],F:[-1,2],J:[-2,1]};
    const key=x=>x.join(",");
    const add=(x,y)=>[x[0]+y[0],x[1]+y[1]];
    const sub=(x,y)=>[x[0]-y[0],x[1]-y[1]];
    const norm=x=>x[0]*x[0]+x[0]*x[1]+x[1]*x[1];
    const unit=(x,y)=>norm(sub(x,y))===1;
    const names=["A","M","C","F","J"];
    for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
      if(i===3&&j===4)continue;
      const X=[B[1],B[3],H[names[i]],H[names[j]]];
      const Y=[...B,H[names[i]],H[names[j]]], cand=new Map(), out=[];
      for(const x of X)for(const u of U){
        const z=add(x,u);cand.set(key(z),z);
      }
      for(const z of cand.values()){
        if(key(z)==="0,0"||Y.some(y=>key(y)===key(z)))continue;
        const Z=X.filter(x=>unit(x,z));
        if(Z.length<2)continue;
        if(Z.length===2&&norm(sub(Z[0],Z[1]))!==3)continue;
        out.push([z,Z]);
      }
      console.log(names[i]+","+names[j],JSON.stringify(out));
    }

Author replay: only A,F survives with z=[0,2] and X contacts [0,1],[1,1],[-1,2]; only C,J survives with z=[-2,0] and X contacts [-1,0],[-1,-1],[-2,1]. All other rows empty. These are the reflected two candidates excluded exactly in §5.1.

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*
