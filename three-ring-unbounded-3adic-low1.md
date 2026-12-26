# Unbounded rank-one three-ring path theorem: lower 3-adic valuation one
Dated 27 December 2026. This completes the companion's analytic theorem for lower valuation s=1 and higher valuation k≥3, with no upper bound on free steps or cross displacements. Exact miniature checker `verify-unbounded-3adic-low1-gain-words.js` author replay PASS 8 local gain paths and 27 exceptional increment checks. The exact k=2 limitation is discussed at the end. Under the square-specific triangle/path selectors it is enough for the remaining consecutive (1,2) case via an earlier independent result, not a universal k=2 individual-path theorem.

Use the same half-self and cross free coefficient convention, torsion-free projection, parity division, phase arcs and high-leaf equivariant extension as `three-ring-unbounded-3adic-low-ge2.md` §§1–2. Middle valuation zero, two leaf valuations 1 and k≥3, all cross coefficients arbitrary. Put H=3^k, N=3H, g=3, n=H/3≥9. Normalize the middle self step to 1 in Z/N, the lower self step a=3 A0 with A0 a unit modulo H, and the high self step ±H. Let d be the normalized lower doubled cross displacement. We will color the middle and lower pair with nonzero hue twist at shift H, allowing the high leaf to extend for arbitrary cross.

## 1. Character case when d is divisible by three
Choose character residue q=H+r, r unit modulo H in 1..H−1. The middle phase is proper, the lower self phase proper exactly when u=A0 r mod H belongs to Q={u:n<u<2n, 3∤u}. For d=3d0, the cross fraction is d0 r/H. As proved in the companion's stabilizer argument (which uses L=H≥9, not g≥9), some r gives a cross phase in J=[−1/3,1/3] unless d≡±a mod N. That exception is already handled by the companion §4 for all g≥3, and hence for g=3. Specifically d0 A0^(-1) mod H zero or nonunit gives an immediate grid choice; if unit and its product with Q avoids J entirely it preserves Q, whose unit multiplicative stabilizer is ±1 by overlap counts. All the companion hypotheses hold.

## 2. Character failures when d is a unit
Reverse d to assume d≡1 mod3, write d=1+3K modulo N. Suppose no above q character works. For each u∈Q set r=A u mod H with A=A0^(-1) mod H and 1≤r<H. The lower self is proper; failure of cross phase means d(H+r) mod N lies strictly between H and 2H. Since dH≡H, equivalently d r mod N lies in (0,H). Write λ=K A mod H. If l is the balanced representative of λu modulo H, the latter condition is exactly
    0 < r + 3l < H, hence |l| < n.                 (1)
Indeed d r = r+3 K r and the unique possible representative of K r modulo H with this inequality lies in (−n,n) and is balanced. If λ=0 then K=0 mod H and d≡1 mod N. If λ is nonzero nonunit, λQ contains all unit multiples of w=gcd(λ,H) since Q's interval covers a full period modulo H/w; it includes a residue of magnitude at least H/3=n (take w(H/w−1)/2, a unit representative in that quotient). Contradiction. Thus λ is unit and λQ∩Q=∅.

### Classification of disjoint middle-third multipliers
We prove for every n=3^{k−1}≥9:
   λQ∩Q=∅, λ unit modulo 3n  ⇒ λ∈±{2,n−1,n+1,(3n−1)/2}.       (2)
Since Q is symmetric under sign, choose representative 1≤λ≤(3n−1)/2. An element of Q has form n+v with 1≤v<n and 3∤v. Every image under λ is also a unit, so an image in (n,2n) is forbidden.

If λ≡2 mod3 then testing u=n+2 gives λ<n: if λ>n, its image is 2λ−n∈(n,2n). If λ=2, retain. If 5≤λ≤n/2, choose unit v in (2n/λ,3n/λ). This interval has length≥2, and the endpoints are nonintegral (λ prime to 3 and λ≥5), so it contains two consecutive integers and at least one unit. Its endpoints are within (0,n). The image λ(n+v) mod3n=λv−n lies in (n,2n), contradiction. If n/2<λ<n, write λ=n−w with 0<w<n/2, w≡1 mod3. If w=1, retain λ=n−1. If w≥4 and w≤n/3, choose v≡1 mod3 in (n/w,2n/w), an interval of length at least three (strictly greater than three since w is a unit and n/3 is divisible by three). It is contained in (0,n). Then λ(n+v)≡−w v mod3n, inside the middle interval, contradiction. If n/3<w<n/2 choose v=4, which is valid since n≥9 and gives n<wv<2n. The same contradiction follows.

If λ≡1 mod3, testing u=n+1 gives λ>n, as otherwise its image n+λ lies in the forbidden middle. Write λ=n+w, 0<w<n/2, w≡1 mod3. For v≡2 mod3, λ(n+v)≡w v mod3n. If w=1, retain λ=n+1. If 4≤w≤n/3, choose v≡2 in the interval (n/w,2n/w) of length greater than three as above, contradiction. If n/3<w<n/2 put j=n−2w, a positive odd integer congruent1 mod3 and less than n/3. If j=1, retain λ=(3n−1)/2. Otherwise j≥7. Choose v≡5 mod6 in (n/j,3n/j), whose length 2n/j>6 and upper endpoint <n. Writing wv=(nv−jv)/2, the first term nv/2 is 5n/2 modulo 3n because v≡5 mod6. The second term jv/2 lies strictly between n/2 and 3n/2. Thus wv mod3n lies in (n,2n), contradiction. This finishes (2).

### Using the stronger interval condition (1)
If λ is negative of one of the positive values in (2), replace A and λ by their negatives simultaneously. Then the representative r changes to H−r, and l to −l, so (1) is invariant. This is merely replacing a by −a, an allowed self sign reversal, because K=λ A^(-1) remains unchanged. We may treat the four positive representatives.

For clarity the following table gives an extremal u∈Q, its positive balanced l, the forced finite possibilities for A modulo H, and the surviving possibilities after a second test of (1).
| λ | u | l | A candidates | not excluded by this test |
|---|---|---|---|---|
| 2 | 2n−1 | n−2 | n−1, 2n−2, n−4, 2n−5 | none |
| n−1 | n+2 | n−2 | (n+1)/2, n+1, 2n+2, 5(n+1)/2 | n+1, 2n+2 |
| n+1 | 2n−1 | n−1 | n−1, 2n−2 | both |
| (3n−1)/2 | n+2 | n−1 | (n+1)/2, n+1 | none |

Here is a direct verification, so this table is not a finite extrapolation. The modular inverses of 2n−1 and n+2 modulo 3n are n−1 and (n+1)/2 respectively (multiply, using n divisible by 3 and n odd). The first two rows' l=n−2 force 0<r<6 and hence r=1,2,4,5; the last two l=n−1 force r=1,2. This gives exactly the displayed candidates. In the λ=2 row take u=n+2, l=−n+4. The four r representatives are n−2,2n−4,n−8,2n−10, respectively; each r+3l≤−n+8<0. In the λ=n−1 row, take u=n+5, l=n−5, for the first and fourth candidate A. Their r representatives are (3n+5)/2 and (3n+25)/2 (both <3n for n≥9). Thus r+3l≥(9n−25)/2>3n, contradiction. In the λ=(3n−1)/2 row take u=n+4, l=n−2; the two r representatives are n+2 and 2n+4, so r+3l≥4n−4>3n. No assertion that all other candidates pass all tests is required; they are retained for a coloring construction.

For the remaining entries invert A to recover A0, use a=3 A0 and d=1+3λ A0 (because λ=K A), and independently reverse the signs of a,d if desired. Direct modular multiplication gives the following four possible pairs modulo N=3H:
  (I)   a=H−3,       d=H+2;
  (II)  a=(H−3)/2,   d=(H+1)/2;
  (III) a=H+3,       d=H−2;
  (IV)  a=(H+3)/2,   d=(H−1)/2.
For example the λ=n−1, A=n+1 entry has A0=2n+1, K=2n−1, so a=2H+3≡−(H−3), d=2H−2≡−(H+2). For its second A entry, both A0 and K divide by two modulo H, giving a≡−(H−3)/2 and d≡−(H+1)/2 modulo 3H. For the λ=n+1 row A=n−1 gives A0=2n−1, K=n−1, hence a≡−(H+3), d=H−2; the doubled A entry divides A0 and K by two and gives a≡−(H+3)/2, d=(H−1)/2. These are all the character-failure possibilities in the unit d case apart from d=±1.

## 3. The d=±1 branch
Use the forced-third-leaf mechanical construction of the companion §3, but now g=3, L0=H/3=n. Choose K1 unit modulo H satisfying A0 K1≡n−1 mod H, in 1..H−1. If 3≤K1≤H−3, the earlier proof works unchanged: α=K1/H and the rare zero-count interval has length 3/H≤min(α,1−α).

Otherwise K1∈{1,2,H−1,H−2}. Solve A0 K2≡n−2 mod H. One can take K2=(n+2)K1 mod H, since A0^(-1)≡−K1 mod3 and the linear combination K2=2K1−n A0^(-1) has the required congruence. The respective positive representatives are n+2,2n+4,2n−2,n−4. For n≥27 (H≥81) all lie in [6,H−6]. Then choose α=K2/H; the same mechanical identity gives aα=3u+1−6/H, rare zero count interval length 6/H, and adjacent rare states impossible because α∈[6/H,1−6/H]. The resulting B proper, forced lower leaf proper, and B H-twist nonzero as in the companion.

At H=27, if K1=±1 then K2 remains in [6,H−6], so the preceding construction works. For K1=±2, A0≡±4 mod27 and hence a≡±12 mod81. The exact exceptional witness consists of 27 binary mechanical/general increments encoded by integer z=20943871 (bit i=1 means ε_i=1), repeated with period27. With signed increments δ=2ε−1 it has nonzero hue twist; the checker verifies S_12(t)+S_12(t+1) nonzero mod3 at each of the 27 positions, precisely the forced-third lower-leaf condition from the companion §3. The sign of a is immaterial and d sign can be gauged. This tiny positive certificate closes the only H=27 exception of this argument.

## 4. The four remaining residue families: fixed local gain words
We now construct proper middle/lower pair hue words B(t),F(t) with common +1 hue shift at t+H, so that high leaf extends. In families (II),(IV), multiply integer coordinates modulo N by 2 (a unit), making the middle self step 2 while the high step becomes 2H≡−H. Families (I),(III) keep middle step 1. Using the desired H-twist, all required self/cross edges reduce to fixed local conditions independent of H. Write M for middle self step, D for a short signed offset, and σ∈{1,−1} for the forbidden lower-leaf difference:
    B(t+M)≠B(t),
    F(t)≠B(t),  F(t)≠B(t+D)+1,
    F(t+3)−F(t)≠σ mod3.                             (3)
The quadruples (M,D,σ) in cases I–IV are (1,2,+1), (2,1,+1), (1,−2,−1), (2,−1,−1), respectively. For I, for instance, a=H−3 gives F(t+3)−F(t)≠+1 and d=H+2 gives B(t+2)+1 in the list; III reverses those short steps; II and IV reduce by multiplication by 2 just noted. Thus any bi-infinite word of pairs [B,F] satisfying (3) and common shift +1 for t→t+H gives the required cyclic coloring modulo 3H.

The accompanying exact certificate `verify-unbounded-3adic-low1-gain-words.js` provides, for each of the four fixed (M,D,σ), an initial state of three consecutive ordered hue pairs, a length-nine extension block returning to exactly that state, and a length-eighteen extension block ending at its state with +1 added to every hue. All local relations (3) involve at most four consecutive positions, so checking every such relation within each state+block and its endpoint is sufficient for concatenation. The checker directly verifies the given positive blocks and matching endpoints (eight checks total), with no negative subproblem or reliance on enumerating all states. For any H=3^k≥27, concatenate H/9−2 copies of the nine-extension return block and one eighteen-extension +1 twist block; its total length is H and its final three-symbol state is the initial one shifted by +1. Repeat this combined block bi-infinitely, adding hue +1 each time. Overlaps of three positions match, and all relations (3) hold at every seam by the local checks. This gives the demanded common H-twist exactly. The high leaf extends as in the companion §1. This proves all four exceptional families, unbounded in H.

## 5. Combined theorem and exact k=2 status
We have handled all unit and nonunit lower-cross cases for s=1 and k≥3. Combined with the companion `three-ring-unbounded-3adic-low-ge2.md` (s≥2, k>s) this proves:

For any rank-one fully rooted three-ring path with nonzero free self coefficients, if the middle has v3=0, the leaves have distinct positive valuations s<k, and k≥3, the path is 3-colorable for arbitrary cross shifts and arbitrary torsion offsets. The common 3-power scaling condition stated in the companion also applies.

The case s=1,k=2 is NOT a general path theorem in these manuscripts. In the full-square setting, the earlier `square-rank-one-3adic-staircase-exclusion.md` specifically covers that missing pair when all three cores have valuation zero, using all three both-outsider paths, the low-outsider genuine core-pair paths and finally the genuine core triangle. Thus **within the exact square family with three core free valuations zero and two outsiders of distinct positive valuations, every case is now author-level excluded**, because the higher outsider valuation is either two (earlier square staircase) or at least three (any core's both-outsider path by this combined theorem). This conclusion is conditional on the prior exact selector menus, including the core triangle, and the established hypotheses. It does not address shifted minimum r>0 without common cross divisibility, repeated outside valuations, other minimum-location patterns, or the unrestricted plane.