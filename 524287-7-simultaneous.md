# 524287, part 7: two lit labels at one site

[Overview](524287-full-exclusion.md) · [Previous](524287-6-triangle.md) · [Next](524287-8-marked.md)

Use the signed tᵢ and clopen-flag extraction of [part 1](524287-1-activation.md); the existence of some such site in some dense-open sample follows through [part 5](524287-5-opening.md). We retain a fixed window and mesh sequence, allowing any interior signed cuts within it. Call i lit at p if some such local cut at p is nonzero on a subsequence. Two labels lit here need not use the same flag or the same subsequence. A lit i provides **true iH and true i–{j,k}**, by the two balances at i.

## 1. Nearby different lights

For every neighborhood W of a lit i site p there is a site in W lit in another label. Indeed shrink the clopen Fᵢ flag toward Cᵢ(p) inside the same local disk so that the cut K in Zᵢ lies in W. This preserves the nonzero total eventually: any nonzero difference on the removed part would give an escaping group of iH steps on the difference flag, hence a large Fᵢ component through a point on the removed cut, impossible by the inner-disk choice and the retained flag at p ([the local transfer argument, §4](262143-1-activation.md)). Extend K to a compact clopen subset of the union of the three Z’s within W, with the same trace on Zᵢ, by zero-dimensionality. Since the three t's sum to zero on each closed walk, one of the other two totals on this subset is nonzero along a subsequence. Its clopen extraction gives the assertion.

Suppose there is no site with two lit labels. Take a lit site with minimal robust graph by inclusion. In a small neighborhood all lit sites have that graph, by upper semicontinuity. Every lit site there has arbitrarily close distinct lit sites by the preceding paragraph. We may therefore pass to a smaller open disk still containing lit sites but no centers marking any low (local finiteness by the one-hue gap). Work inside this disk.

## 2. Exclusively mixed exits

Let p be lit in 1, with true B=1H, and suppose A=12 is true also. By absence of a 3 mark choose an open row missing 3, regular for chosen rays b,a. The B root needs 2 at one of its two positions, say v; this choice is unique by transverse noncontact. Thus the b-side collar at v is genuine 2. In particular a and b have opposite projection signs at v, by the A bracket.

Every sufficiently small displacement z∈F₂ from p has projection at v strictly of the a sign, bounded away from zero relative to |z|. For the angular margin use transverse straddling on the 2 arc around v. On the b side the point z+v would lie in the genuine 2 collar, impossible. At any approaching site with the same robust graph we do have z∈F₂, and its own B root requires 2 at z+v since the same upper lists apply. But the A bracket at v forbids this on the a side. Use a small angular interval first and then closedness for the central direction. This contradicts §1.

Consequently the true 1–23 contact is not accompanied by either literal 12 or literal 13. There are displacements tending to p on shrinking through-continua of 1–23 carrying 2, and also such displacements carrying 3. Both 12 and 13 are robust at p: a point on one of these continua missing the other low has a nondegenerate common subcontinuum nearby by boundary bumping, and if both other lows occur throughout one has literal contacts already. The argument holds at every lit site after relabeling.

## 3. Incompatible defect words

Take p lit in 1 and arbitrarily close q lit in 2, passing to a subsequence and exchanging 2 and 3 if needed. The common graph thus has all three robust low pairs by §2, as well as robust B=1H, C=2H. Every slot carrying two lows must carry exactly 123: a two-low one-high continuum is impossible, and the exact low pair is barred by its root. A non-3 row is X=1H against Y=2H in some order by the tests at B,C,12.

Write b for a B ray at p, and a₂,a₃ for rays on the 1–23 displacements carrying 2 and 3 from §2. On an X the signs of a₂,a₃ agree with b by the common 1 component. On a Y adjacent to X, a₂ projects oppositely to b by the B-forced genuine 2 collar, just as in §2. Likewise on a 3H adjacent to X, a₃ opposes b. Take generic charts away from these perpendiculars.

A row missing 3 exists at p. Its alternating X,Y run has length ≤3 since an X cannot be opposite a Y adjacent to X. With no adjacent 3-bearing positions the chart must be, up to a shift,
             X,Y,D,X,Y,D   or   X,Y,X,D,Z,D   or   Y,X,Y,D,Z,D,
where D carries 3 and Z lacks 3. The reversed order of the second two-run in the first word would place X opposite Y. In all three words every D adjoins X or Y, so is 3H: a singleton 3 is impossible at a center supporting 3. The repeated word is excluded exactly as in [part 6, §1](524287-6-triangle.md): the true B receiving-wheel rigid propagation and the far apex from a **robust** 12 root suffice; no true 12 is used. In the second word each D adjoins X and is opposite X, contradicting the two requirements on a₃.

In the last word pass to any sufficiently close q lit in 2. The X,Y row positions are still X,Y by the two robust high exits and the 12 root. Both D positions still carry 3 by the C root against Y. At q there is a true C and a ray on the 2–13 contact carrying 3 by §2. Each D adjoins Y and is opposite Y, a contradiction exactly as in the preceding paragraph, now exchanging 1,2. One can take a regular subchart of the same open interval for the new choices of rays.

Hence some site has two lit labels, say 1 and 2.

## 4. The remaining alternatives

At a site lit in 1 and 2 we have true B=1H, C=2H as well as true 1–23 and 2–13. There is no true 12 by [part 6](524287-6-triangle.md). Hence 3 is present and both 13 and 23 are robust (otherwise the corresponding grouped contact shortens).

If both 13 and 23 are true we have the **square**. If not, say no true 13, then 12 is robust and one can choose a ray a of the 1–23 contact using displacements in F₂. On any non-3 row X|Y as in §3, a agrees with b on X by the common 1 component and opposes b on Y by the forced 2 collar. The C ray c opposes b on both slots by the disjoint forced sets. Thus the defect analysis of [part 6, §1](524287-6-triangle.md) applies without modification to exclude defects. In detail, the repeated word is barred already in §3. In X,Y,X,D,Z,D each D is 3H, next to X and opposite X. Since 12 is not true, the 1–23 arm has a ray using displacements in F₃; this is impossible by exactly the a₃ argument in §3. Likewise the last word Y,X,Y,D,Z,D contradicts the F₃ displacements on 2–13. Thus in the non-square case p **marks 3**.
