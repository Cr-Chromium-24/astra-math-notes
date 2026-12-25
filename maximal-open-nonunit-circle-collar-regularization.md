# Non-unit circular boundary collars in maximal open covers

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Companion to maximal OPEN overlapping cover normal forms and missing-center unit-circle reflection. This is a general-circular-arc regularization, not a theorem for arbitrary smooth interfaces, not a whole-plane locally finite partition, and not a full six-color solution.

## 1. Statement

U_1,...,U_k individually inclusion-maximal OPEN unit-independent sets, union O dense, H_i=cl U_i, U_i=int H_i=R²\(H_i+S¹). Hues may overlap, no disjointness required.

(A) No nondegenerate circular arc of radius 0<r<1 lies wholly in uncovered X=R²\O. Indeed actual O meets every such circumference in a relatively dense open set.
(B) For any circle of radius r>1, a relatively dense open subset of its angular points admits a neighborhood with either one actual available hue throughout, or two fixed actual available hues on the two sides of that SAME circle (omit the circle in open selection). More precisely at a generic boundary-support subarc of an individual hue, exactly one of the radial normal partner arcs is supported, and the hue is actual on the side away from that partner, absent in closure on side toward it. For r<1 every generic boundary-support hue instead has actual inward collar, absent outward, independent of which partner(s) supplied.
(C) The straight-line limiting analogue also holds: every line has relatively dense open points admitting a pure available patch or a two-hue split along that line. Its exact proof below uses parallel partner segments and not a limiting argument.

Consequently take smoothable open region G as union of all available pure patches and available two-hue single-circle split patches of ANY radius (can also include straight split patches by (C)). G contains O, hence dense, and prior simultaneous locally finite dyadic-cell selection gives a proper local piecewise-circle/straight map ON G. Its residual S=R²\G contains no nondegenerate circular arc of radius r≠1 (and no nondegenerate line segment if straight patches included). For r=1 the earlier covered/low-uncovered-center circular accumulation results remain precisely as scoped. No control of arbitrary nonsmooth residual continua or full regularity across S.

## 2. Generic boundary subarc and normal partner rule

Fix circle centered y, write p(t)=y+r e(t). For hue h with a nondegenerate open subarc K contained H_h\U_h and p interior, maximality provides contact z∈H_h at unit distance. Distances to entire connected K weakly same side of one (open-to-closure weak-sign lemma), so distance² along K has derivative zero at p, forcing z−p parallel e(t). Exactly two possible partners z_+(t)=y+(r+1)e(t), z_−(t)=y+(r−1)e(t). For r<1 the latter is opposite direction with positive radius 1−r; r=1 collapses to center and is deliberately excluded here. For r≠1 both partner loci nondegenerate circular arcs, smooth in t. Their support membership sets {t:z_±(t)∈H_h} are closed relative angular sets; their relative boundaries nowhere dense. Refine to generic open subintervals on which each membership constant. At least one partner supported at each point, so on each subarc at least one full partner arc lies H_h, possibly both initially. These generic subarcs relatively dense in K. No other possible contacts at their interior points, and if one partner absent it is excluded by closedness.

We use only exact straddling geometry. For connected C⊂H_h, W(C) with two strict distance witnesses below and above one is disjoint H_h (open-to-closure and openness). If a fixed strict inequality occurs at a separated-angle point at a given location, it persists in a small neighborhood by continuity; alignment witnesses vary within arc for sufficiently near locations because base point interior. This establishes local collars, not merely inequalities along one radial ray. Also, if p's unit contact list is confined to given neighborhoods of finitely many supported partner points, then sufficiently near p all possible H_h unit contacts lie in those neighborhoods: otherwise x_n→p and contacts w_n outside them have bounded subsequence limit w∈H_h contact of p outside neighborhoods, contradiction. Compactness is used for actual inward/outward availability via maximal identity, not for strict W exclusions alone.

## 3. Outer partner, any r>0

Assume L_+={y+(r+1)e(t): t in subarc}⊂H_h. Set p=y+r n, z_+=y+(r+1)n at interior angle. For w near z_+ radially INWARD (r_w<r+1, near r+1), distance to aligned K point = r_w−r <1 (positive in small neighborhood). At z_+, distance to any fixed genuinely separated-angle K point squared =
      1+2r(r+1)(1−cos offset)>1.
Thus strict > persists for w sufficiently near z_+. Alignment angle stays inside K. So W(K) excludes H_h for radially inward w near z_+; all H_h in that neighborhood have r_w≥r+1.

Likewise outward x near p with r_x>r (near r+1 direction but radius near r), aligned L_+ distance r+1−r_x<1, other separated-angle distance >1 by same formula/continuity. Thus W(L_+) excludes H_h outward near p.

If outer partner is sole contact, for x radially inward r_x<r sufficiently near p, any possible unit contact must lie near z_+, where support radii≥r+1. Reverse triangle inequality gives distance≥r+1−r_x>1, impossible. Hence x∈U_h. If outer partner coexists with another supported partner, this rules out contacts near outer partner for the inward candidate x; handle other partner next.

## 4. Inner partner for r>1

Now L_-={y+(r−1)e(t)}⊂H_h, p=y+rn, z_-=y+(r−1)n, radius positive. For w near z_- radially OUTWARD r_w>r−1, aligned K distance r−r_w<1 (positive locally). At z_-, separated-angle K distance squared =
      1+2r(r−1)(1−cos offset)>1,
strict persists. Thus W(K) excludes H_h outward near z_-; support there has radius≤r−1.

For x near p radially INWARD r_x<r, aligned inner partner distance r_x−(r−1)<1 and separated-angle strict > persists, so W(L_-) excludes H_h inward near p. If both full partner arcs supported on same subarc, §§3–4 exclude both radial sides of p from H_h. Then neighborhood of p contains actual U_h only possibly on circle itself, impossible since U_h open and p∈cl U_h. Thus both partners cannot be supported on any such generic boundary subarc.

If sole contact inner partner, x radially OUTWARD r_x>r sufficiently near p has all hypothetical unit contacts near z_-, where support radii≤r−1, so distance≥r_x−(r−1)>1 impossible. Hence outward U_h full collar, inward closure excluded. This proves individual hue collar statement for r>1.

## 5. Opposite inner partner for 0<r<1

Let s=1−r>0, L_-={y−s e(t):t in subarc}⊂H_h. At p=y+r n, z_-=y−s n. For w near z_- radially OUTWARD r_w>s, aligned OPPOSITE point of K (radial direction −w/|w|) has distance r_w+r>1. At z_- distance to genuinely separated-angle K point squared =
      1−2rs(1−cos offset)<1,
strict persists even for arbitrarily small fixed r,s>0 (choose neighborhood suitably small). Therefore W(K) excludes H_h outward near z_-; all support there radius≤s.

For x near p radially OUTWARD r_x>r, aligned opposite point of L_- distance r_x+s>1, separated-angle point strict <1 by same formula/continuity. Thus W(L_-) excludes H_h outward near p (same side exclusion as outer partner, in contrast r>1).

For x near p radially INWARD r_x<r, any hypothetical unit contact near the opposite partner lies at radius≤s, so triangle inequality gives distance≤r_x+s<1. Any near outer partner ruled out by §3 (distance>1). At least one partner supported, and compactness puts all possible contacts in neighborhoods of supported partner(s), so no unit contact whatsoever. Shadow identity gives full inward U_h. At least one supported partner arc gave outward H_h exclusion. This works even when both supported, and at r=1/2 where opposite partner has same numerical radius as K but opposite angular sector: z_- still a distinct point and separated-angle formula strict (rs>0). No assumption r bounded away from1 needed for individual local neighborhoods. At r=1 exact opposite partner collapses to center, W of partner arc not available; case intentionally excluded.

## 6. Deducing generic circle patches and absence of small-radius uncovered arcs

For any fixed positive-radius circumference, remove relative boundaries of all finitely many H_i and U_i intersections with it. On resulting relatively dense open subset, each point has small subarc with constant support palette A and constant actual-hue status. At least one support by dense union. If some palette hue actual at p, there is a pure available patch about p already. Otherwise all palette hues boundary along subarc, and other hues absent in small ambient neighborhood of p (closed supports, finite labels). Further remove finitely relative partner-membership boundaries for each hue on subarc, or directly on the whole angular circle for each h and each map t↦y+(r±1)e(t). At each remaining generic p exact relevant partner arcs supported/absent on angular neighborhood.

If 0<r<1, every supported boundary hue locally excludes outward side by §5 (and actual inward). Thus all A exclude the same open outward region; all other hues locally absent. Contradicts dense open union. Therefore every such generic angular point actually belongs to some U, giving O relatively dense open along circumference. Any uncovered nondegenerate arc would meet such points, impossible.

If r>1 and all palette boundary, §§3–4 give each hue exactly one actual side and opposite side absent in closure in a small common neighborhood. Density forces at least one available hue on each side (otherwise all A exclude that side and other labels absent). Choose one fixed hue for inward, another outward; independent available split along same circle. Omit exact circle in chosen disjoint open sample, still dense in patch. Thus G of pure/circular splits contains generic points, relative dense along circle. There is no assumption that S(y,r) itself meets actual O at these split points; it may be entirely uncolored interface.

## 7. Straight-line case

For an open supported boundary segment K of line with unit tangent v and normal n, each point p unit contact forced p±n by derivative of distances along K at equality same-sign extremum. Generic membership of the two parallel partner segments constant, as above. For plus partner segment: points w near p+n on side toward original line (signed normal height<1 near1) have aligned K distance<1, separated tangent point distance>1; hence H_h near p+n lies height≥1. Points x near p on plus side height>0 have aligned partner distance<1 and separated-angle (here separated tangent coordinate) distance>1, so H_h excludes plus side. Sole plus contact and x on minus side height<0 imply any unit contacts near partner height≥1, normal separation>1 impossible, thus minus side U_h. Minus partner symmetric. Both full partner segments would exclude both sides, impossible density of U_h in its own closure. Generic points of any line thus pure available or opposite-side collars of at least two different hues as in r>1, giving available straight split. No extension to arbitrary differentiable/smooth arcs is asserted here.

## 8. Global scope

Use earlier simultaneous smoothable-region selection on open G (now union pure patches and single-circle splits of arbitrary radii, optionally line splits). Locally finite dyadic square cover subordinate to patches; choose hue subsets available on interiors, omit cell edges/split boundaries, dense proper open partition ON G. New residual S closed subset X, contains no nondegenerate circle subarc radius≠1 (nor straight segment with §7). Source unit arc accumulation centered at covered or uncovered-low centers remains handled by previous global protected-ball and reflection theorems; high uncovered unit-radial centers remain unresolved. The new theorem does not imply residual empty or map across S, even if S has no smooth non-unit arc.

This also suggests but does not prove removal of a residual unit arc whose missing-center hue has reflected radius2 support: that reflected arc is locally smoothable, but its selected boundary may itself be uncovered, and deleting its hue to free the original unit arc could require transferring other hue collars along further unit-parallel arcs. No cascade absorption result claimed. Compare prior FS111 unit-normal partner/regularity results (https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS111-derivation.md) with regularity hypotheses; exact nonunit circular collar here uses maximal open cover and support arcs, no assumed honest partition or local finite junctions.
