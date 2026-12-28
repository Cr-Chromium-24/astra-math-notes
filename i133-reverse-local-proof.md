# Complete reverse local resonance cone in radius bin (1,3,3)

In the established finite radial-rank-eight, shortest-support-seven, five-root full-square residual, consider the span-greater-than-one case with endpoint orientation **128**. Every compatible tuple in the closed local cylinder described below admits a positive coloring certificate. This is not the entire orientation or the entire (1,3,3) bin; it is not a conclusion about unrestricted six-colorability of the plane.

## Scope and winding certificate

Let radii 0,1,2,3 lie in the closed intervals [0.507710,0.507730], [0.777860,0.778030], [0.777860,0.778030], [1.461900,1.461960], respectively. Write their unit self-chord angles in turns as alpha_i. With base values b=(4,2,2,1)/9, define delta_i=b_i−alpha_i. Assume 0≤delta_1≤delta_2, delta_3≥0 and s=max(|delta_0|,delta_2,delta_3)≤1/10000. The labels and positive palette completions are those of the [previous full-square reduction](plane6-i133-mask64-proof.md); this is not a relabeling of the proven orientation 64.

For s>0, write the self displacements as s(A,B,C,F). The four closed faces C=1, A=1, F=1 and A=−1 (with 0≤B≤C) cover the normalized directions, including their boundaries. In order 0,1,2,3,01,02,03,12,13,23 the central angle tuple is (4/9,2/9,2/9,1/9,5/18,5/18,1/18,2/9,1/9,1/9). It follows by the chord law with central radii 1/(2 sin(pi b_i)). The verifier bounds each pair-angle derivative in the two input self angles by rational interval arithmetic on the stated closed radius cylinder, with integer outward square roots. Linear interpolation in self angles remains in the same cylinder by monotonicity of each radius. Thus a mean-value enclosure V for (central angle−actual angle)/s is sound.

A leaf specifies an integer residue r modulo 18 and rational time t>1/1000. Choose the integer n≡r (mod 18) nearest t/s. Then n≥1 and |ns−t|≤9s≤9/10000. For any central phase p, n p≡r p (mod 1), so the actual wound phase is in r p−[t−9/10000,t+9/10000]V modulo one. All leaf inequalities use the entire closed interval, not a representative sample.

The three permitted middle/ends paths on these indices for orientation 128 are 1/(0,3), 2/(0,1), 3/(0,2). Their ordinary, large doubled-cross and small doubled-cross constructions are given in the [winding leaf method](plane6-i133-mask64-method.md). A complete three-ring triangle with a common three-hue coloring is also a positive witness via the same residual reduction. Cross 04, absent in this subcase, is not used.

## Last fifteen direction boxes: one two-arm triangle

All fifteen boxes deferred in the preceding narrow-cluster pass are certified by r=1, t=1/35 and the complete triangle with middle ring 0 and arms 1 and 2. In particular, the terminal-to-terminal cross 12 must be checked; treating this as an admissible path would be an invalid shortcut.

For completeness, let L=1/3. The middle receives the half-open thirds coloring M(x)=floor(3{x}) modulo three; its self winding must be in [L,2L] modulo one. For each arm with wound cross phase X, choose a sign sigma so that d=2 sigma X modulo one lies in [L,1/2], and put b=2L−d. In the arm coordinate x=actual wound phase−sigma X, its two middle neighbors have coordinates x and x+d. On the first third give the arm color 2 on [0,b) and color 1 on [b,L); advance the color by one on each succeeding third. This avoids both middle neighbors, and an arm self step of circular norm in [b,L] is proper. Indeed each component of a hue has length at most b, and differences between its two components have circular norm strictly larger than L.

For arm A, hue 2 occupies [0,b_A) and [L+b_A,2L); for arm B replace b_A by b_B. Differences of two nonempty half-open intervals (with the same endpoint convention) are open intervals. Taking their complements gives two closed windows of relative arm-coordinate differences that avoid equality of hue:
* [b_B, L+min(0,b_B−b_A)];
* [2L+max(0,b_B−b_A), 1−b_A].

The other hue classes are translates. With both senses of cross 12, include the coordinate-origin difference (−sigma_B X_B)−(−sigma_A X_A) and require each shifted phase to lie in either window. The executable checks sufficient endpoint inequalities against adverse ends of every input interval.

At s=0 take n=1 separately. The middle winding is 4/9, arm selfs 2/9, arm-to-middle crosses 5/18, and terminal-to-terminal cross 2/9. Both negative signs give d_A=d_B=4/9 and b_A=b_B=2/9; the arm-origin shifts cancel. The opposite terminal steps land exactly at 2/9 and 7/9 in the closed windows. No division by s or limiting argument is used for the center.

## Reproduction and status

Run `node verify-i133-reverse-local.js` alongside [the four-face certificate](i133-reverse-local-directions.json). The exact count is 3532 nodes, 1768 positive leaves, zero empty, zero deferred and zero failed, maximum depth 33. Two independent internal reviews passed; one checked the sixteen closing inequalities separately on 960 corners of the last fifteen boxes. These were internal checks, not external peer review.

Zero deferred here belongs **only to this local cylinder**. It is not a zero-frontier replay of the full physical root; the remaining physical domain of orientation 128 and the distinct span-at-most-one branch are separate.
