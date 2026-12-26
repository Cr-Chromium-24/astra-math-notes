# Exact winding exclusion of sorted radius bin (2,2,4)

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026; author exact BigInt replay PASS, independently checked twice. Strict scope exact h8,d7 full-square five-root residual and lower-bin (i,j,k)=(2,2,4), independent of angular rank/number field. This is one of the thirteen complete remaining index cases in low-bin-complete-census-13.md. No overall rank-eight or unrestricted plane closure.

## 1. Region, exact outward box, all arrangements

Use preceding safe common-winding bands [L_n,U_n], with L2=1/√3,L3=1/(2sin(2π/9)),L4=1,L5=1/(2sin(2π/15)),U2=L4,U4=√3. Sort r1<...<r5. Lower-bin i2,j2,k4 and no band contains three roots imply

    L2≤r1<L3,
    U4−1<r2<L3,
    1≤r3<L5,
    1<r4<L3+1,
    U4<r5<L3+1,
    r4−r1≤1, r5−r2≤1.

The r2 lower bound follows r5>U4 and r5≤r2+1. Use closed outward rational endpoints (scale 10^9):

    Lo=[577350269,732050807,1000000000,1000000000,1732050807]
    Hi=[777861914,777861914,1229296668,1777861914,1777861914].

The exact checker independently verifies the relevant trig brackets and rounding. Sorted constraints and the two endpoint gap constraints retain every actual configuration. The two outsiders are not predetermined in this bin, so the certificate checks all twenty arrangements (ten outsider-pair choices × two possible opposite core-cycle orientations). For each arrangement, there are the nine previously exactly enumerated rooted-path selectors: three with both outsiders leaves centered on each core, six with one outsider and two cores in the directed cycle (opposite cycles for opposite outsiders). Also the core triangle selector exists. These are imported from the prior audited full-square classification.

At each interval box, reconstruct every still possible arrangement conservatively. If a pair's smallest possible radial difference exceeds 1, its missing actual cross is forced; only that outsider pair can remain. Two forced missing pairs are impossible. A core with lower radius≥2 cannot occur by prior min<1/core<2 bound; this extra test is harmless and does not use stronger unproved conditions. The verifier does not infer any other absent/present cross type from approximations.

## 2. Winding witnesses and exact multi-arrangement coverage

For a root self or actual cross chord let θ be unsigned angular displacement in turns. Winding n with three half-open phase thirds gives proper edges for nθ mod1∈I=[1/3,2/3]. For a cross one can also use nθ within [−1/6,1/6] of an integer, assigning the endpoints constant phase offsets differing by 1/2. Then +θ and −θ phases both become proper in I after the offset. Within each ring constant offset does not change self edges.

A path witness chooses one of the thirty possible rooted 3-path orientations on five names; its mask is exactly which arrangements have that selector. It requires proper self bands on all three selected roots and proper type0 or type1 cross bands on the two retained edges. Each leaf's offsets can be chosen independently relative to the middle.

A triangle witness chooses any triple of names. It verifies all possible actual cross edges and their offset types. If all three possible cross types can occur, the number of required half-offset flips must be even so that the three ring offset assignments are consistent. If at least one cross is CERTIFIED impossible over the entire rectangle (smallest radial gap>1), the actual triple induces at most a path and flip parity is no restriction. Thus the whole actual triple colors, including any selected rooted path or core triangle, in every possible arrangement. A triangle witness may cover all possible arrangement bits; a path witness covers only its exact selector masks. Each leaf verifies that union of its witnesses covers EVERY remaining arrangement bit, with no negative search inference.

## 3. Exact interval and arithmetic acceptance

Reuse the earlier audited winding interval method. For a self, sin²(πθ)=1/(4r²). For actual cross, f=sin²(πθ)=(1−(r−s)^2)/(4rs)=(1−C)/2, C cosine-law value. C has maximum at rectangle corners (convex in one radius when the other>1, otherwise increasing). Its minimum is at a corner or boundary stationary point √(s²−1); simultaneous interior partial derivatives cannot vanish. Thus f bounds require only those exact candidates; upper bound at stationary point uses downward integer-square-root enclosure for √(1−1/s²). Unit-angle ranges are clipped safely to [0,1]. A missing cross is certified only by min possible radial gap>1.

Compare these exact rational sin² bounds with rigorous endpoint sine-square intervals for proposed phase bands. Machin identity plus alternating rational arctan terms verifies π bracket; alternating Taylor sine/cos terms bound endpoints, monotonicity on [0,π/2]. Exact sin² values at 1/6,1/4,1/3 turns of π are recognized as 1/4,1/2,3/4 respectively, avoiding unnecessary Taylor loss at true equality. All other arithmetic rational BigInt. Also use exact symbolic self phase bounds:
    θ1,θ2 ∈ [2/9,1/3], θ3∈[2/15,1/6], θ4≤1/6.
These follow the exact L_n bins and r4>1. The verifier uses them only to prove an endpoint already included in the corresponding proper phase band.

The full five-dimensional binary interval tree was found by a C++ approximate search running on the a local computing environment; no search acceptance is trusted. The exact replay uses rational bounds only. At every split clip sorted and two gap constraints, then divide one coordinate at integer floor midpoint and verify both closed subboxes. There were no discarded leaves. Every positive leaf verifies all its witnesses and the mask coverage. No UNKNOWN/cutoff interpretation.

## 4. Exact author replay and artifacts

The complete C++ candidate tree finished with no unresolved/hard leaves. The exact Node.js BigInt verifier replayed the GZip-compressed JSON tree and returned:

    bin 224
    nodes 999089
    leaves 499545
    discards 0
    maximum depth 51
    witness instances 1177458
    exact sine threshold cache 13573.

Independent tree census gives max winding 512, max witnesses in one leaf 10, path witnesses 942128 and triangle witnesses 235330. Raw JSON approximately 42MB, compressed standard gzip 1.3MB.

Public-ready artifact names (same folder):
    verify-low-i224-winding.js
    plane6_low_i224_winding_tree_v1.json.gz
Run: node verify-low-i224-winding.js [tree-file].
The checker reads ordinary gzip (Node standard zlib), parses JSON, verifies exact brackets and every tree node.
SHA256 checker: fe0869dcd7de0d689c46a0e495bdb417035839c8ff50f11d672ae4867592efec
SHA256 gzip: 5a70f4bd2501bd92b53aad81dc5c04a65bc28cbfe399fa4a116ff4ce935b960e

This establishes bin i224 exclusion when independently audited, not i234 or any other bin. Credit earlier exact square selectors, safe common winding bands v4/v5, Construct's exact interval core and C++ generator framework.
