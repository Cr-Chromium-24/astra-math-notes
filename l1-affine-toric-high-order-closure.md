# True L1 mixed path: all six nondegenerate high-order affine candidates are colorable
Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; mathematical argument and applicable computational certificates independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. Combines the earlier two-relation and cyclic-component menu with a new constructive finite certificate. This proves an absolute bound on the order of W for the specified nondegenerate failed affine path; not an exclusion of all mixed 111.

## Theorem and scope

Use the genuine controlled path setting: D=Y+W with equal signed nonzero core free speed, W of finite order M, T∈<W> the actual outsider self of order N≥10, prime to3 and not a prime power, W≠±T, actual doubled-cross P=kY+S with S∈<W>. Normalize k≡±1 mod3 to k≡1, changing S sign if P inverted. Assume S∉{0,W}.

Then the true mixed path is colorable whenever M>12,986,073. Consequently any failure under these hypotheses has M≤12,986,073. The earlier exact cyclic toric component theorem gives only six possible actual systems in large M; all six are now explicitly colorable. This does not cover the degenerate relations, small M, uncontrolled paths, k≡0 (covered by its separate theorem), or the whole remaining rank-one radial square.

## A finite word certificate

By the genuine mixed-path coloring lemma, it suffices to define f,g:<W>→Z/3 satisfying
 f(q+W)−f(q)∈{0,1},  g(q+T)≠g(q),  g(q)≠f(q),  g(q)≠f(q+S)+1.
The actual free Y-coordinate adds +1 to both labels; the other infinite leaf and isolated rings extend as previously proved. Here all word constructions implement these exact conditions, not merely character-phase inequalities.

Encode the six allowed site pairs (f,g), with f≠g, by the ordered alphabet
 0=(0,1), 1=(0,2), 2=(1,0), 3=(1,2), 4=(2,0), 5=(2,1).
If all steps W,T,S have bounded integer representatives w,t,s in a cyclic generator coordinate, choose R=max(w,|t|,|s|). A state is a string of R symbols. Appending a symbol shifts the state and must respect every pairwise condition whose second endpoint is that new site, oriented according to the sign of the actual step. A closed walk at a state is a cyclic word; any concatenation of closed walks at the same state gives a proper longer cyclic word, because all local pair conditions are checked at their later endpoint. The seed state's internal pairs are necessarily also checked when the closed walk returns. Repeating the period is legitimate even if the original cyclic group contains wrap seams.

In the four unshifted systems, the theorem below provides two explicit closed walks at a common state with coprime lengths. For any positive coprime lengths a,b, every integer n≥(a−1)(b−1) is a nonnegative combination of a,b. Indeed choose the b-coefficient in {0,...,a−1} to match n modulo a; the remaining divisible integer is at least −(a−1), hence nonnegative. Therefore the finite words color every sufficiently large cyclic group of the appropriate generator.

The actual generator coordinates for the four unshifted candidates are:
 (T,S)=(4W,2W): generator W; (w,t,s)=(1,4,2).
 W=3T,S=−2T: generator T; (w,t,s)=(3,1,−2).
 W=−3S,T=−2S: generator −S; (w,t,s)=(3,2,−1).
 W=4T,S=2T: generator T; (w,t,s)=(4,1,2).
Each indicated generator generates <W> since W generates it and is a multiple of the indicated element. The exact seed, two append words and lengths are listed and checked in verify-l1-affine-toric-high-order-closure.js. Their lengths are (12,13),(7,9),(7,10),(12,13), respectively; the universal length threshold for these four is M≥132.

## Shift of order three

In the fifth survivor let R=T−W have order3 and S=T−2W. Since T has order prime to3, <T> and <R> intersect trivially. They jointly generate <W> (W=T−R), and therefore M=3m where m=ord(T). Use coordinates hT+jR, h mod m, j mod3. The actual steps are W:(h+1,j−1), T:(h+1,j), S:(h−1,j−1). A site for fixed h consists of three symbols, one for each j, encoded in base6 with most significant digit j=0. Each step along h must satisfy all adjacent-column conditions:
   f_new(j−1)−f_old(j)∈{0,1},
   g_new(j)≠g_old(j),
   g_new(j)≠f_old(j−1)+1.
The checker verifies two closed walks at the same column state 1, with appended columns [128,173,1] and [56,192,154,1], lengths 3 and4. Thus every m≥6 works, and in the theorem m≥10 already.

## Shift of order two

In the sixth survivor let R=T−W have order2 and S=2W, M=2m, so R=mW. Use coordinates (h+jm)W, j=0,1, now with twisted periodicity: column L(h+m) is L(h) with the two symbols swapped. This is exactly the identification of the actual cyclic group, not a separate periodic approximation. The steps are W:(h+1,j), T:(h+1,j+1), S:(h+2,j) with this twisted seam. Encode each pair of symbols in base6. A state is two consecutive columns. The checker verifies all pairwise constraints newly involving each appended column, as in the scalar case, and finds two closed words at state [0,8] of coprime lengths 9,10 and one twisted word of length9 from this state to its swapped state [0,13]. Specifically the append words are
 [22,30,27,29,6,8,10,0,8],
 [20,32,3,15,29,6,8,10,0,8],
 [23,24,9,4,1,13,25,0,13].
For every m≥9+(9−1)(10−1)=81 choose a nonnegative combination of the closed walks of total length m−9, append the twisted word, and extend by swapping columns on every period. The two-column states agree exactly at the seams, and the coloring rules are invariant under simultaneous swap of stripe labels. Thus the resulting assignment on the actual M-point group is proper.

This excludes all six high-order toric candidates, since the theorem's bound M>12,986,073 exceeds every explicit length threshold. It is important that these words are actual non-character colorings of the path: the six surviving toric possibilities were precisely character-selector obstructions, not actual impossible paths.

## Reproduction

The accompanying small pure JavaScript verifier checks the explicitly listed certificate words against the stated actual constraints; it does not depend on the exploratory automaton search that found them. It uses no floating-point approximations, random search, or external tools. All modular differences are evaluated directly in Z/3. The result above follows for arbitrary large M from the coprime length concatenation proof, not an enumeration of large cyclic groups.
