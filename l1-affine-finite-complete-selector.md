# Complete normalized affine L1 equivariant selector classification: one exceptional order-14 pattern
Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; mathematical argument and applicable computational certificates independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. This is the finite completion of the preceding high-order and 1008 bounded-order path theorems. Its scope is the actual controlled mixed L1 path described throughout the preceding notes, with W=D−Y finite, T∈<W>, W≠±T, N=ord(T)≥10 prime to3 and not a prime power, actual P=kY+S, S∈<W>, and k≡±1 mod3 normalized to k≡1 by inverting P if needed.

**Theorem.** The true path is colorable by the stated additive free-coordinate selector in every such configuration except possibly
      ord(W)=14,   T=±3W,   normalized S=W.
For this exact exceptional torsion system no selector of the form f(q)+h, g(q)+h exists. This is a genuine obstruction to that selector, NOT an impossibility theorem for unrestricted colorings of the path. Consequently in a failed actual 111 residual every normalized k nonzero mod3 controlled mixed L1 path must have this one torsion configuration.

The previous exact order bound shows every true failure has M=ord(W)≤1008. The following exhaustive integer finite verification covers all smaller M, with direct witness words rather than an untrusted CSP solver assertion.

## Exact enumeration

Choose the W generator coordinate, t representing T, s representing normalized S. The outsider self step sign does not matter. We therefore enumerate every integer
  10≤M≤1008, 2≤t≤floor(M/2), 0≤s<M,
with N=M/gcd(M,t)≥10, 3∤N, N not a prime power. This covers every actual system in scope up to T sign; t=0,±1 are excluded by N≥10 and W≠±T. There are 113,849 (M,t) and 78,557,587 (M,t,s) triples in this complete range.

For each (M,t) let Q be the integer character indices with 0≤q≤M/3 and M/3≤tq mod M≤2M/3. It is nonempty, as independently shown in the S=0 proof and checked by the script. A genuine character selector succeeds whenever one q in Q has sq mod M either 0 or ≥M/3. Hence all remaining candidates s must satisfy, for EVERY q in Q,
      0 < sq mod M < M/3.
The checker constructs the exact bad-s lists for each integer q and takes the full intersection. This is not a random subset of characters or a finite approximation to an angular phase grid: it is the entire group of M characters. Sorting by list length only speeds the intersection. There are 115,568 residual triples, including S=W in every (M,t).

For S=W apply its true balanced-word selector from the degenerate proof, testing all r with 0≤r≤M/3 and beta=min(tr mod M,−tr mod M): if max(r,M/3−r)≤beta≤M/3, it succeeds. This proves 113,690. The W=±2T word for M≥132 handles another 148. For all candidates apply the six explicit high-order actual word patterns at their valid specific thresholds [132,48,54,132,18,162] for M. These prove another 1,647 across the six patterns, respectively [307,472,376,148,144,200]. When more than one pattern holds and the first selected pattern is below its threshold, the script retains the case, so it cannot omit any actual failure.

Exactly 83 triples remain, all with M≤160. The companion certificate script verify-l1-affine-finite-complete-selector.js contains explicit f/g words for 82 of those triples. Their discovery used a constraint backtracking search, but the verifier does not depend on that solver or any completeness claim about its search. Instead it just checks the provided 2M ternary digits against ALL actual constraints:
 f(q+1)−f(q)≠2 mod3;
 g(q+t)≠g(q);
 g(q)≠f(q);
 g(q)≠f(q+s)+1 mod3.
Each exact complete witness passes; there is one and only one missing case (M,t,s)=(14,3,1). The checker verifies that there are no extra provided words and that all 82 are used. This leaves only the stated survivor.

## Why the remaining equivariant obstruction is genuine

For M=14,S=W write delta(q)=f(q+1)−f(q) as 0 or1, fixing f(0)=0 by hue translation. Closure means sum delta(q)≡0 mod3, and g(q)=f(q)−1−delta(q) is forced by the two actual crosses. There are exactly 2^14 binary increment words; 5,461 satisfy closure. In the actual finite exhaustive test NONE of these closed words has g(q+3)≠g(q) for all q. The same result holds for T sign reversal because the outsider edge condition is symmetric. Thus this is the unique equivariant selector obstruction, including non-character f/g choices.

## Consequences and limitations

This result reduces any actual failed controlled path of normalized integer k not divisible by3 to one exact low-order torsion pattern. It does not assert the true order-14 path is not 3-colorable with a more general free-coordinate dependence, nor does it close the k≡0 structure, the noncontrolled W=±T path, or the full mixed-outside 111 system. The expected next step is to use the multiple controlled spokes and their actual geometric angle identities to exclude or strongly constrain the sole survivor, together with the prior k≡0 necessary relation P=kY±T and odd outsider order.

All tests here use exact integers and explicitly verified finite color assignments, no random sampling, floating point phase calculation, or solver UNSAT claim. The mathematical completeness of the bounded-order range derives from the independently checked order-1008 proof and all named actual word lemmas. 
