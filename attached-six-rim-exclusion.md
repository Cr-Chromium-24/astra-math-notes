# Exclusion of a six-rim attached to its center

*Working mathematical note. Prepared with GPT-6.3 Astra Persistent. Not peer reviewed. The proof combines geometric arguments with a small exact finite check.*

Let six disjoint open hues of dense union in the plane be proper at distance one. Write Fᵢ for their closed supports. At a point p belonging to all six supports, write Cᵢ for the connected component of Fᵢ through p.

**Theorem.** The Cᵢ cannot together cover the entire unit circle about p.

Thus even at a point supporting all six hues, some open arc of the unit rim must avoid all six components attached to the center. No local finiteness, regular cell boundaries or assumptions on the other components are used. This does **not** assert that any proper sample has such a six-hue point or such a covered rim. It does not decide the six-color question.

This completes the extreme case left by [the attached-rim interior note](attached-six-rim-interior.md), called Part I below. Run the accompanying [exact endpoint check](verify-attached-six-rim.js) with `node verify-attached-six-rim.js`. It uses no data files, packages, numerical geometry or solver.

## 1. Lists and endpoint words

Suppose an attached rim exists. Use Part I §§1–2, with p=0, qᵢ=e(60i), e(t) the unit vector at angle t degrees. Indices and actual hue labels are modulo six. A **relative** label k at index i means the actual hue i+k. Write Γ_x for the unit circle centered at x.

Recall that Cᵢ carries the whole primary arc from qᵢ to qᵢ₊₁. A point in Fᵢ strictly inside the primary rim has distances at most one to that arc, and one strictly outside has distances at least one. This follows by nonstraddling against Cᵢ. A closed-hue arc excludes its hue at any transverse unit witness to its interior. A true contact means a nondegenerate compact common continuum through the indicated point.

There is a true contact Kᵢ of i−1,i from p to qᵢ. Choose its limiting ray at p of bearing 60i+τᵢ−30, with 0≤τᵢ≤60. All τᵢ equal is impossible by the [regular six-cycle exclusion](regular-six-cycle-exclusion.md). At
                   uⱼ(t)=e(60j+t),       0<t<60,
the inside approach to the rim has only j. The exterior candidates are
                   Aⱼ=j+2,      Mⱼ=j+3,      Bⱼ=j+4.
An Aⱼ approach requires t≤τⱼ₊₂ and Bⱼ requires t≥τⱼ₋₁. At qᵢ the exterior candidates are relative 2,3, together with 1 only if τᵢ₊₁=60 and 4 only if τᵢ₋₁=0: the two extras pin the corresponding entire inner contact to Γ_{qᵢ} by Part I §2.

Work on simultaneous generic angular charts, avoiding thresholds, with the primary lists and all the side traces in §3 locally constant. These charts are dense open by finiteness and closedness of the traces. At any chart choose one available exterior letter at each of the six positions. No adjacent step M→A or B→M is possible by transverse incidence at unit-separated shifted slots. Opposite letters cannot be A and B since these require opposite strict comparisons to the same threshold. There are 42 such words.

Let w be any word recurring on charts arbitrarily close to 0 and z any word recurring arbitrarily close to 60. **Every combination of the two endpoint sets is possible for this bookkeeping**, since their sequences are chosen independently. If every recurring word at one end has the same letter in a column, then all sufficiently close charts at that end have that letter alone in the column, by finiteness. Its closed arc extends by density. We will not infer a whole arc at an endpoint merely from one recurring word.

For a pair w,z use a mask Tᵢ of the possible τᵢ types 0, strictly intermediate, 60 (bits 1,2,4). Impose
          
           wⱼ=B ⇒ τⱼ₋₁=0,        zⱼ=A ⇒ τⱼ₊₂=60,
           wⱼ=A ⇒ τⱼ₊₂>0,        zⱼ=B ⇒ τⱼ₋₁<60.

Reject an empty mask or six forced zeros or six forced sixties. Use Eᵢ for the upper list at the corner qᵢ, allowing each extra when the corresponding bit in T is present.

## 2. Two flex tests

Use Part I §7: a slight flex of a regular unit hexagon with all six vertex neighborhoods restricted to the same three hues is rigid if any proper supported assignment is abcabc with a,b,c distinct. That particular assignment then persists along any continuous family of such hexagons over a connected interval.

For prescribed near-unit radii about the center the angle between consecutive radii a,b is determined by cosine (a²+b²−1)/(2ab). At unit lengths its derivative in either argument in radians is −1/√3. Thus one may balance inward and outward radial changes by requiring the six angles to sum to one turn, as in Part I §8.

**Primary flex.** On the interval
                        τⱼ₊₁<t<τⱼ
slot j−1 cannot use A, and slot j+1 cannot use B. Select the three consecutive slots j−1,j,j+1 from outside the primary rim and the other three from inside. All six sides have only j+2,j+3,j+4. If M occurs at j on a chart in this interval, its two neighbors must also be M by disjointness; in turn they force j to be M alone. This gives the repeated triple. On any compact subinterval realize these sides by three radii 1−ε and three 1+s, with s>0 chosen to close the polygon. The restrictions hold in open neighborhoods by the strict comparisons and compactness. Singleton side traces at a chart give actual monochromatic half-neighborhoods by the trace definition. Rigidity then propagates the triple, so on the whole interval every chart has M alone at these three exterior positions: one can retain any specified chart's upper side lists at small ε, and the propagated M marks force each other. In particular if τⱼ=60, τⱼ₊₁=0 the M flag in column j is identical for all endpoint words.

**Sparse secondary flex.** Put
           Pᵢ,ᵣ=qᵢ+uᵢ₊ᵣ(t),       r=−3,−2,−1,0,1,2.
Name the four middle positions Zᵢ,Uᵢ,Vᵢ,Wᵢ in that order. Use approaches from inside Γ_{qᵢ} for the middle four and from outside for the two ends. Before subtracting any exterior marks, their relative upper lists are
                 4 ;   123, 1234, 1234, 234 ;   1.             (1)
Here digits in a list denote separate candidate hues. As in Part I §8, the middle four lie outside the primary rim but the chosen sides are inside Γ_{qᵢ}, excluding relative 5 and 0 by the attached arcs. Zᵢ is also inside Γ_{qᵢ₋₁}, Wᵢ inside Γ_{qᵢ₊₁}. At r=2 the point is inside the primary rim and only the arcs of relative 0 and 1 fit its unit disk; the side excludes 0. Reflection gives r=−3.

We rule out the following, and also its reflection:
                wᵢ₋₁=wᵢ=wᵢ₊₁=M,       zᵢ₋₂=zᵢ₋₁=B.           (2)
At qᵢ there are relative 3 arcs accumulating from both sides. At qᵢ₋₁ there are arcs of its relative 3 accumulating from the left. At an initial chart as in (2), Wᵢ₋₁ carries actual i+1. Indeed move its summand qᵢ₋₁ to one of the close left arcs. This moves the point inside Γ_{qᵢ₋₁}; the two summands exclude actual i+2 and i+3 by transverse incidence, leaving i+1 by (1). Pass to the limit. This works on the whole chart; Vᵢ thus loses relative 1 by transverse incidence with that Wᵢ₋₁ arc.

Flex between this chart and one with Bᵢ₋₂. At the middle positions keep the unit steps in the pairs Z,U and V,W. In the first pair replace the summand qᵢ by a point on a close right 3 arc, in the second by a point on a close left 3 arc. Rotate the added unit vectors in the second pair by a common small correction to make U,V unit: the angular derivative of this length in the limit is √3/2 in radians. These four positions stay strictly inside Γ_{qᵢ}, uniformly over the compact angular interval for sufficiently close choices: the displacements of the first summands are asymptotically +Jqᵢ and −Jqᵢ in direction, where J rotates by 90°; their dot products with the respective added vectors are strictly negative. Each position loses relative 3 by transverse incidence at the displaced summand.

Set the two remaining radii about qᵢ equal to 1+s. Closing the remaining three steps by the angle formula gives a continuous small s>0. With s=0 the angle sum, including the three realized middle steps, is larger than a full turn since the four middle lengths are below one. The sum is strictly decreasing in s near zero. Thus all six vertices have neighborhoods using just relative 1,2,4.

At the initial chart W loses 4 by Mᵢ₊₁ and takes 2. V loses 1 as shown above, hence must take 4 in a proper assignment. U loses 2 by Mᵢ₋₁ and must take 1. Thus Z takes 2. These exclusions at the original points persist for sufficiently close perturbations. A proper supported assignment exists by arbitrarily small common genuine translations; it is 4,2,1,4,2,1. Rigidity propagates it to the chart with Bᵢ₋₂, where Z cannot have 2 by transverse incidence at its original second summand. This proves (2) impossible.

## 3. The angular row tests

Set Xᵢ=qᵢ+qᵢ₊₁. Represent A,M,B by c=0,1,2 in this section, writing c(x) for this code. For each i let
                a=i+1+c(wᵢ₋₁),      d=i+2+c(zᵢ).
These are marks on right arcs at qᵢ₋₁ and left arcs at qᵢ₊₁, respectively, possibly only on sequences of arcs.

First, Eᵢ minus a,d is nonempty. Indeed the sum of two such unit vectors on the indicated sides lies strictly outside the primary rim and approaches qᵢ. Its transverse summands exclude a,d.

Second, if Eᵢ minus a is a singleton k, then k is absent at Wᵢ(t) for 0<t<60, and also at Xᵢ. To see it put y=qᵢ+e(60i+60+t), allowing t=0. Follow the short outward arc of Γ_y from qᵢ, with tangent of relative bearing t−30. It goes strictly outside the primary rim and outside the disk about qᵢ₋₁; at t=0 the latter two unit circles Γ_y and Γ_{qᵢ₋₁} are externally tangent. For x there the equation
                          |x−uᵢ₋₁(s)|=1
has a small positive solution, since the squared-distance derivative in s at the limiting configuration is −√3 in radians. By continuity these solutions fill an interval from zero. Choose s on a right a chart. Then a is barred at x, leaving an open neighborhood with only k. This excludes k at y: if y supported k, a small translation of the unit pair could make both ends genuine in that hue. By reflection, a singleton after deleting d is barred at Zᵢ(t) and Xᵢ₋₁.

Record these bans as sets D(Wᵢ), D(Zᵢ), empty if the corresponding difference was not a singleton. Put D(Xᵢ)=D(Wᵢ)∪D(Zᵢ₊₁).

For each end separately let x=w or z, and require one actual hue at each of Zᵢ,Uᵢ,Vᵢ,Wᵢ. Start with the relative lists in (1) and apply these tests:

* From each position Pᵢ,ᵣ subtract its second summand's exterior mark i+r+2+c(xᵢ₊ᵣ). Subtract i+2+c(wᵢ) at Z,U or i+1+c(zᵢ₋₁) at V,W. Also remove D(Zᵢ), D(Wᵢ) at those respective positions.
* For x=w restrict Zᵢ to Eᵢ₋₁, and remove D(Xᵢ₋₁) at Uᵢ and D(Xᵢ) at Wᵢ.
* For x=z remove D(Xᵢ₋₁) at Zᵢ and D(Xᵢ) at Vᵢ, and restrict Wᵢ to Eᵢ₊₁.
* Consecutive choices in a row must differ; so must Pᵢ,ᵣ and Pᵢ₊₁,ᵣ₋₁ when both are middle positions.

Indeed the first summand's exterior mark can be subtracted for **an available choice** even when its arc is sparse. At a fixed generic parameter move qᵢ to the prescribed close right arc for negative r, to the left arc for nonnegative r, always entering the selected side. The two summands exclude both marks transversely, and a limit gives an actual inside trace avoiding them. Each such choice lies on an actual support arc on the chart. Thus all the choices obey the two unit-incidence rules, even though the displaced summands were only used pointwise. For the second rule the difference of the positions is the fixed unit direction qᵢ−qᵢ₊₁, transverse because 0<t<60. Finally take sequences to the endpoint and stabilize the finite choices. The additional restrictions at that end follow from the indicated limits, with the corner limits approached from strictly outside the primary rim.

## 4. Three hand cuts for recurring pairs

**Uniform ends.** If AAAAAA and BBBBBB are the sole initial and terminal words respectively, this is the switched case excluded in Part I §§3–6.

If MMMMMM recurs at both ends, the mixed sum test in §3 forces τᵢ₋₁=0 or τᵢ₊₁=60 at every i, since both middle candidates 2,3 at qᵢ are removed. On each parity class the thresholds must be a common extreme, by cycling the implication τᵢ₋₁≠0 ⇒ τᵢ₊₁=60. The two extremes must differ by the regular six-cycle exclusion. Hence every other primary slot is forced M throughout 0<t<60, and its neighbors are also M by disjointness. Each primary arc of hue i therefore also carries i+3.

Use the gap outside the primary rim, inside Γ_{qᵢ} and outside both Γ_{qᵢ₋₁},Γ_{qᵢ₊₁}. The two doubled arcs at qᵢ leave only relative 1 and 4 there; near qᵢ only one of these is possible by the alternating thresholds. This is the binary gap argument of [the regular exclusion, §2](regular-six-cycle-exclusion.md): short segments from qᵢ of relative bearings −30,0,30 are in the forced hue, since the strict gap inequalities hold at positive lengths. Their distances straddle one at both tips Xᵢ₋₁,Xᵢ, forcing the other hue near both tips within the gap. An arc about qᵢ of radius just below one from near one tip to near the other stays in the gap, of angular width just below 120°. Its unit-chord angle is smaller than that width. The ordered pair of colors on this chord must be constant as it slides along that arc by the cited binary-neighborhood lemma. This contradicts the identical forced hues at the two extreme ends.

**Complementary transition.** Suppose the primary arc through qᵢ carries relative 2 on a two-sided interval. Then Γ_{qᵢ} is covered by relative 1,3,4. Indeed otherwise there is a ball using only 5,0,2 meeting that circle, hence a smaller one meeting it off the radial line using only 5,0 by transverse incidence with the through-arc. This contradicts Kᵢ by the two-label ball argument of Part I §6.

Consequently there cannot be a true A,M contact at c=uᵢ₊₁(t), 0<t<60. Otherwise, by the same argument using the inner through-arc at c, Γ_c is covered by relative 5,0,2. At x=qᵢ+c the hue 2 is absent by the through-arc at qᵢ. Approach x along Γ_c from both sides of Γ_{qᵢ}, using only 5,0. Nonstraddling and passage to the limit put the entire Kᵢ on Γ_x. But Kᵢ contains p and |x|>1.

Thus in sector j, if τⱼ₋₁=60 rules out B and the two recurring words differ between A and M there, a through relative 2 at qⱼ₋₁ is impossible. Indeed a change between distinct pure charts of those two choices gives a true contact by the strip crossing of Part I §4. If the choices might occur on the **same** chart, use the following observation: a chart supporting both exterior labels in a binary sector also gives a true contact. In an exterior thin open rectangle adjoining a compact subinterval of the chart both hues occur arbitrarily close to every bottom point. The entire bottom arc is itself in both closed supports, already a true contact. Thus either a simultaneous chart or two distinct pure charts suffice. By reflection, when τⱼ₊₂=0 rules out A and the two words differ between M and B, a through relative 3 at qⱼ₊₂ is impossible.

**Two-summand veto.** Suppose wⱼ=zⱼ=zⱼ₋₂=M, and all initial words have A at j−1. We claim τⱼ₋₁=0. Otherwise relative 4 is absent from the actual exterior choices at qⱼ (even if the upper mask Eⱼ permits it). Choose a terminal chart with the indicated marks, at parameter t. As in §3, at y=Zⱼ(t) the initial right mark at qⱼ and the other summand's mark remove relative 3,1, respectively, leaving 2. Yet the outward arc of Γ_y from qⱼ gives the opposite conclusion. Its relative tangent t−30 is strictly between −30 and 30, and it goes outside both neighboring unit disks. Use the reflected construction of §3 to put the summand near qⱼ₊₁ on a left arc with the selected Mⱼ, excluding relative 3. The relative 1 arc immediately right of qⱼ₋₁ points toward qⱼ, so nonstraddling excludes 1 at the same test point outside that disk. The remaining hue 2 is forced in a neighborhood there, impossible at unit distance from y.

In particular, if τⱼ₋₂=60 and the two M flags at j−2 differ, this gives a contradiction by the full primary flex interval at j−2.

## 5. Exact exhaustion of endpoint words

The only computer step is [verify-attached-six-rim.js](verify-attached-six-rim.js). All labels are bit sets of the six actual hues; all arithmetic in the tests is integer. For the row check, enumerate the allowed four-letter rows independently. Start at a shortest row list. For each candidate in that list, propagate all reachable next rows through the five other lists by the three fixed-summand inequalities; test the closing inequalities to that same initial candidate. Thus this is a test for a cyclic choice, not just five pairwise extensions.

The stage counts in order are

               ordered pairs of words                   1764
               after threshold masks                     916
               after sparse secondary flex               782
               after mixed sum test                       326
               after the initial row test                107
               after both row tests                       95.

The script also verifies closure under simultaneous cyclic shifts and under reflection (reverse both words, exchange A and B, and interchange the two ends), and prints orbit representatives and sizes.

For the final finite test first discard a pair if it forces τⱼ=60 and τⱼ₊₁=0 but its M flags in column j disagree, by the primary flex. This leaves 71 pairs. Apply **synchronous deletion**. Freeze the current set S at the start of a round. For each pair w,z in S form upper lists of the possible initial and terminal words:

* keep an initial word x if the pair x,z is in S and x agrees with w at every M flag frozen by the **fixed** w,z pair;
* keep a terminal word y if w,y is in S and y agrees with z at those flags.

Delete w,z for the next round if §4 rules it out using these data. In particular the through relative 2 at qⱼ₋₁ is certified by a forced A at j−1 initially and a forced M at j−2 terminally. The through relative 3 at qⱼ₊₂ is certified by a forced M at j+2 initially and a forced B at j+1 terminally.

This preserves **every** combination of actual recurring words, by induction. It holds before the first round by the preceding tests. If w,z actually recur, each actual initial x gives an actual combination x,z by the independent choice of the ends; by induction that pair is in the frozen S, and §2 gives all the flags required of x. The argument for terminal y is the same. A forced column therefore supplies an actual one-sided arc as in §1. No actual w,z satisfies a deletion test. In particular the argument does not use a forced arc obtained from another deletion within the same round.

The script checks the sizes 71 → 30 → 24, then stabilization. Here is the specific second-round step, with columns numbered 0 through 5. The six shifts of BAAMMM/MMMBBA remain after round one. The only other possible initial word with that same terminal word before round one is BBAMMM. But BBAMMM/MMMBBA is ruled out in round one: τ₅=0, sector 3 changes M to B, and the forced initial M in column 5 and terminal B in column 4 give the through relative 3 at q₅. Indeed both initial options have that M, and the terminal options at BBAMMM are AMMMBA, MMMMBA and MMMBBA. Now for BAAMMM/MMMBBA the initial A in column 1 is forced. Both possible original terminal words at BAAMMM, namely MMMBAA and MMMBBA, have M in column 0. Hence q₁ has through relative 2, impossible since τ₁=60 and sector 2 changes A to M.

The script verifies that every surviving pair has the following form up to cyclic shift and reflection:
                    B A X B A Y     /     M M M M M M,
                         X,Y independently M or B.           (2a)

## 6. The residual phases

Choose a pair in (2a), with the indicated orientation. Every terminal word must now be all M, because every combination with the chosen nonconstant initial word has to survive. Every initial word has the indicated two B,A drops: for such a word, the antipodal columns with the initial B's require a pair of thresholds both zero, followed cyclically by a pair both positive because of the two A's. On a cycle of three column pairs such a transition is unique. Hence sufficiently near the ends these four initial letters and the entire terminal word are forced on charts.

We have τ₂=τ₅=0 and τ₀,τ₃>0. If τ₁>0 then X cannot be B, so X=M; the two-summand veto at j=2 now gives τ₁=0. Thus τ₁=0 in any case, and similarly τ₄=0.

For j=0,3 the primary flex on 0<t<τⱼ prevents Mⱼ there, since Bⱼ is present initially. As Aⱼ is impossible, Bⱼ is forced throughout this interval. Then j+1 cannot use M, nor B by threshold, so it uses A. It follows that τⱼ≤τⱼ₊₃. Write τ₀=τ₃=α, necessarily 0<α<60 in view of the terminal phase.

For t>α no A is possible. Then all six letters are uniformly B or uniformly M, by disjointness. By the exterior order test in Part I §2, M cannot precede B there. Thus there is some α≤β<60 with these chart choices:

             interval                 exterior word
             0<t<α                    B A X B A Y
             α<t<β                    B B B B B B
             β<t<60                   M M M M M M .

Here X,Y may vary on the first interval. The middle interval may be empty. In particular q₁ has a through-arc of actual 3 on the primary rim.

## 7. The terminal five arc

The exterior at q₀ has only 2 and 4 available in a sufficiently small outside half-neighborhood. Indeed the extra 1 is forbidden by τ₁=0, and 3 is excluded even at q₀ by the through-arc at q₁. The arcs on the two sides of q₀ carry 2 on the left and 4 on the right. On the left 4 is impossible by the primary lists and on the right 2 is impossible by τ₂=0. By the half-box crossing of [regular six-cycle pins, §3](regular-six-cycle-pins.md) there is a true common 24 contact D through q₀ contained in the closed exterior.

For any 0<t<α the inside approaches at W₀=q₀+u₁(t) have only 4. The initial candidates are 2,3,4. The left 2 arc at q₀ has points strictly farther than one from W₀ and excludes 2 from that side. The through interior of the A₁ arc at u₁(t) excludes 3. Thus D lies inside the closed unit disk about W₀ by nonstraddling and passage to the limit. Its limiting ray at q₀, of bearing δ in [−90,90], has nonnegative projection on e(60+t). This requires δ≥t−30, in particular δ>−30. Thus D has a point strictly inside the disk about X₀=q₀+q₁. The left 2 arc at q₀ has points strictly farther from X₀, so **X₀ cannot carry 2**, using the connected union of D and that arc.

At q₁ use the through-arc table of Part I §8. In actual labels the lists in order are
                    5 ;   24, 245, 245, 45 ;   2.
On the terminal charts Z₁ and W₁ are both 4 since M₅ removes 2 from the former and M₂ removes 5 from the latter. Thus U₁,V₁ are the two distinct labels 2,5. The order U₁=2,V₁=5 would give the rigid repeated triple 5,4,2,5,4,2. As in Part I §8, flex the four middle positions inward and the other two outward, propagating this triple back to any sufficiently early chart on a compact angular interval. This contradicts the absence of 2 at U₁ close to X₀. Consequently
                     q₁+u₀(t) belongs to F₅ for β≤t<60,        (3)
by density and closedness. No choice of X or Y on the initial charts was used.

## 8. Contradiction at a translated unit circle

Put b=u₀(β). At b there is a true 34 contact. Indeed A₀ is impossible throughout by τ₂=0, and §6 gives B₀=4 on the left and M₀=3 on the right. The unwanted exterior choices are absent even on the intervening nongeneric points of these short punctured arcs: M₀ on the left is barred by the A₁ arc when β=α or by the B₅ arc when β>α, and B₀ on the right by the M₁ arc. Half-box crossing gives the contact. The inner hue 0 has a through-arc there. As in §4, this implies that **Γ_b is covered by 1,2,5**.

Set
                       u=q₁+b,      z=q₂+b.
Near z the hue 1 is absent: |z|>1 and |z−q₁|=|b−q₀|<1. The following other two restrictions hold near z:

* Hue 2 requires distance at least one to q₂. Indeed the core arc of 2 right of q₂ has points strictly farther than one from z, since b·Jq₂=sin(β−120)<0.
* Hue 5 requires distance at most one to u. Indeed the 5 arc (3) from u has points strictly nearer than one to z, since u−z=q₀ and q₀·Jb=−sin β<0.

But at the points b+e(120+s) on Γ_b for small positive s the distance to q₂ decreases strictly from one, by the first sign above. The distance to u increases strictly from one, since
                      (z−u)·Jq₂=−q₀·Jq₂=√3/2>0.
None of the three covering hues remains. This contradicts the attached rim, completing the proof.
