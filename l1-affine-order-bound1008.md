# Sharpen the normalized L1 affine torsion bound to 1008
Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; mathematical argument and applicable computational certificates independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. This is an exact quantitative improvement to the previously frozen high-order closure for all S. Use all the hypotheses of that closure: true controlled L1 path, normalized k≡1 mod3, W≠±T, T∈<W>, N=ord(T) prime to3 and not a prime power, S∈<W>. The statement is now:

**If the actual mixed path fails, M=ord(W)≤1008.**

For S=0 use the earlier exact direct coloring. For S∉{0,W}, use the same two bounded actual relations, primitive connected slope lambda=(A,B,C), and component image order d, with dA,dB≤56 and d|C|≤113. For S=W use the separate two-dimensional short relation p²+q²<189 and the balanced-word selector triangle. The only improvement is that we compute maximal actual interval lengths rather than use a crude universal rational-endpoint bound, so the grid-hitting threshold is much smaller.

## Nondegenerate S: exact identity-component threshold

For any primitive 1≤A,B≤56, A≠B, |C|≤113, now INCLUDING C=0, calculate dmax=min(floor(56/A),floor(56/B),floor(113/|C|)), treating the last term as infinity for C=0. This is an upper bound for the actual component image order d, not necessarily achieved. Compute all positive-length intersections of the W-lower and T-middle intervals at theta∈[0,1] with the S-good intervals (1/3,1) modulo1, using exact rational endpoints. If C=0 the S phase is 0 and permitted for all theta. Let L be the longest positive interval, if any. The actual identity-component theta-grid has mesh d/M. If M>dmax/L, that interval must contain an actual character phase, hence a true coloring. Strict inequality is maintained to avoid reliance on an endpoint.

The self-contained verifier verify-l1-affine-order-bound1008.js evaluates all 586,722 primitive identity triples, of which 1,930 have no positive-length interval (the same prior menu). Across every other triple, the exact maximum of dmax/L is 1008, attained for (A,B,C)=(2,3,8), dmax=14, L=1/72. The maximum is checked by rational cross multiplication, not numerical estimates.

## Nondegenerate S: exact component subgroup threshold

Run the complete earlier canonical cyclic component subgroup enumeration for the 1,930 identity survivors plus B=0 and B=A. For each of the 75,647 canonical groups, apply the same actual order and degenerate-equality filters. Compute the longest eligible interval L in ANY of its d visited components. If L>0 and M>d/L, the translated theta grid in that component must meet the interval, giving a real path coloring. Again permit a constant S phase on either valid closed endpoint, including wrap zero, and only require positive interval length.

Exactly six groups have no positive-length interval, as before. The maximum of d/L among all other remaining groups is 2994750/8745<343 (attained at slope (1,0,−2), d=55, offsets (0,1,1)/55, L=8745/54450). Thus M>1008 suffices both for the first-stage identity classification and the full component rejection. The same six true cyclic-word colorings already proved have maximum sufficient M threshold 162, so exclude all six whenever M>1008. The new bound does not assume their character selectors exist.

## Degenerate S=W

For the stated two-dimensional primitive direction and order menu of 135 cases, compute the maximal interval length inside the closed selector triangle on ANY visited component for EITHER T orientation. The exact checker verify-l1-affine-order-bound1008-degenerate.js gives maximum d/L=90 among the 134 positive-length menu survivors. The unique no-interval case W=2T has the earlier true 12/13 coprime word construction for M≥132. Thus S=W can fail only for M≤131. This applies a fortiori to M>1008.

Combining these three scopes proves the stated bound for all S. Every endpoint calculation uses small exact integer arithmetic: the largest denominator in an original interval is at most 3d max(|A|,|B|,|C|)≤339, and all comparisons of derived interval lengths and mesh bounds have integer products far below 2^53. The checker uses the prior full direction and component coverage, merely replacing first-success tests by exact maxima. The remaining finite 1008-order range is classified in [the finite selector completion](l1-affine-finite-complete-selector.md).
