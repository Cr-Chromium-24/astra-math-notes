# A variable-width, variable-phase, variable-pitch obstruction for complementary six-hue strip chains

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is an impossibility theorem for **one broad constructive architecture**, not a non-six-colorability result for the plane. It genuinely strengthens the previous fixed-profile slit cap: varying the row heights (even independently for P and Q), phase offsets, slab widths, slit sizes, and arbitrary nonlinear complementary profiles does **not** permit the slits to tend uniformly to zero, nor eliminate them all to obtain the required dense-open six-coloring. An additional angular count mismatch lemma concerns true polar unit distances. The obstruction helps isolate why straightforward concatenation of the recently constructed gap-free annular four-row pieces is hard, but it does NOT rule out all possible patching or all six-colorings.

## 1. Explicit class and claimed inequalities

Parallel vertical slabs have boundaries b_k increasing, widths D_k=b_{k+1}-b_k>0, removed half-slit widths R_k>=0 at each boundary b_k. Let R_k+R_{k+1}<D_k so colored interior exists. In slab k, the left P stack uses a fixed palette A of three hues, the right Q stack the other palette B, disjoint. Both stacks have repeated vertical rows, each P row of height Y_{P,k}>0, each Q row of height Y_{Q,k}>0 (allowed different within slab). Each stack is phased arbitrarily in the y direction, and cycles through an arbitrary fixed ordering of its three hues once per three rows. Each row's horizontal profile is the same regardless of row's hue or index in that stack. Both palettes themselves are the same A/B across slabs; arbitrary reorderings of labels within palette allowed; no exchange of the two palettes between slabs is presumed. Shapes in distinct slabs are unconstrained except the conditions below.

For each fixed vertical y in row interiors, the surviving radial/horizontal segment in this slab is exactly [b_k+R_k,b_{k+1}-R_{k+1}], covered by two complementing horizontal intervals
    P: [b_k+R_k, b_k+f_k(y)],
    Q: [b_k+f_k(y), b_{k+1}-R_{k+1}].
Write g_k(y)=D_k-f_k(y). The P right profile f_k(y) depends only on the P local row coordinate and is identical in every P row. The Q inward width g_k(y) similarly depends only on the Q local row coordinate and repeats in every Q row. Complementarity holds at all regular row heights; boundaries may be assigned arbitrarily or treated by limits, as long as the above intervals persist up to their endpoints. No continuity, convexity, symmetry, sawtooth linearity, inter-stack half-row shift, periodic slab spacing, or common pitch is assumed. The only certifying metric requirements are
(a) each individual tile/row region has diameter <=1;
(b) different tiles assigned the same hue have all mutual distances >=1.
Strict versions and half-open boundary handling are included. A general proper coloring with disconnected same-hue point sets can avoid unit distance without these stronger diameter/separation properties; such colorings are NOT covered by the theorem.

For every slab k, put S_k=R_k+R_{k+1}, Y=Y_{P,k}, Z=Y_{Q,k}. Define
    smin_k = min( sqrt(1-Y²)+sqrt(1-Z²/4), sqrt(1-Z²)+sqrt(1-Y²/4) ),
    smax_k = sqrt(1-9Y²/16)+sqrt(1-9Z²/16).
The asserted geometric inequalities are
    D_k <= S_k+smin_k,     D_k >= smax_k-S_k.                         (1)
In particular
    S_k >= (smax_k-smin_k)/2>0,
    D_k/S_k <= K=(sqrt(55)+2 sqrt(3)+sqrt(15))/(sqrt(55)-2 sqrt(3)-sqrt(15))
              ≈186.4824416<187.                                    (2)
This holds for every slab having both neighbors under the certifying conditions (a),(b) on that slab and adjacent same-palette stacks. The result applies to a bi-infinite chain or interior slabs of a finite chain. A chain cannot have two consecutive zero half-slits. Its total excluded horizontal width, summed over ANY finite collection of complete interior slabs, is at least 1/K times their summed widths. Thus changing pitches/phases/profiles cannot produce a dense-open six-colored cover of the plane within this complementary slit class, since a positive removed slit is a whole open vertical strip. The gap-free four-row construction may exist at exterior ends, where some same-palette neighbors are ABSENT; it does not contradict this interior obstruction.

Credit: Pritikin, JCTB 73 (1998), and Axenovich et al. strip Fig.4 as cited in the previous project manuscripts. The fixed complementary profile cap was derived previously in the earlier derivation, published as a section of https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/radial-pitch-slits.md . The new gain is the asymmetric nonperiodic variable-width and arbitrary row-pitch/phase version; not the fixed template itself.

## 2. Diameter upper bound

Every row contains its full flat outer/inner vertical edge of its prescribed height at radial coordinate b_k+R_k (P) or b_{k+1}-R_{k+1} (Q), up to boundary limits. These edges have length Y_stack, so requirement (a) implies Y_stack<=1. In its own stack, another same-hue row is three row heights apart, and the distance between their nearest flat-edge endpoints is 2 Y_stack; requirement (b) implies Y_stack>=1/2. Thus all row pitches lie in [1/2,1], including weak-limit endpoints.

For a given vertical height y, let u_P(y) be its maximum distance vertically to either endpoint of its P row, and u_Q(y) similarly. In particular Y/2<=u_P<=Y and Z/2<=u_Q<=Z. The farthest flat-edge endpoint test in each row yields
    f_k(y) <= R_k+sqrt(1-u_P(y)^2),
    g_k(y) <= R_{k+1}+sqrt(1-u_Q(y)^2).
Sum using f+g=D_k. Choose y tending to an endpoint of a P row, so u_P(y)->Y, while u_Q(y)>=Z/2 at all y, and ignore finitely/countably many exact seams in the approach. This gives the first expression of smin_k as upper bound for D_k-S_k. Repeat approaching a Q row endpoint for the other expression. Taking the minimum gives the first inequality of (1), without any continuity of the profiles or assumptions about relative row phases. Endpoint openness does not affect the necessary inequalities because the distance bounds are weak and limits can be taken along points of the full flat edge or interior heights.

## 3. Nearest vertical gap to another stack: mismatch and same-pitch cases

Fix a stack of source pitch h∈[1/2,1], and a same-palette target stack of pitch h' in the adjacent slab. Consider a source row of one hue, at local height t (measured relative to the row). Its identical profile point appears in all source rows of that same hue, with vertical positions t+phase+3jh, j integer, because the color cycle uses one copy of every palette hue. The target rows of this hue occupy intervals of length h' repeated every 3h', with an arbitrary phase (depending on the two orderings and row phases). At the target's flat edge, every such vertical interval is populated, up to boundary limits.

Let delta(t) be the infimum of vertical separations from any such repeated source profile point to the target flat-edge same-hue intervals. This infimum may use a different source row than the original height y, but its **horizontal profile coordinate is exactly the same**, by identical profiles in source rows. Thus requirement (b) must hold for that infimum even if it is not attained. For each hue and local height:
- If h/h' is irrational, the source heights mod 3h' are dense; hence delta=0.
- If h/h'=p/q reduced, the same residues form q evenly spaced points mod 3h'. If q>=3, spacing <=h', hence at least one lies in the closed target interval (or at a limit of its interior). Then delta=0.
- If q=2, the possible residues form two points separated by 1.5h'. To compute min distance to the target interval, equivalently add its translate by 1.5h'; these two intervals leave two gaps of length .5h', so their maximal nearest-distance deficit is .25h'. Hence delta<=h'/4.
- If q=1 and h!=h', the range [1/2,1] allows only ratio 2, so h=1,h'=.5. The nearest target interval distance is always <=h'=.5 (half of its intervening 2h' gap).
Consequently when h!=h' we have uniformly delta<=.75 h, regardless of phase and local height: in the q=2 case h'/4<=1/4<.75*(1/2), and in the integer ratio 2 case .5<.75*1. This includes the endpoint pitches and needs no generic irrationality assumption.

When h=h', the repeated source heights see one fixed phase of target intervals for that hue. The set of vertical locations within one period 3h whose vertical distance from the target intervals exceeds .75h+epsilon (take 0<epsilon<h/4) is one open subinterval of the gap of length
    2(h-(.75h+epsilon))=.5h-2epsilon.
These subintervals are spaced by 3h. A single source row of height h can meet at most one, because the gap between bad subintervals exceeds h. Thus for EACH source row, irrespective of its hue and its relative target phase, the subset of heights with delta>.75h+epsilon has length <=.5h-2epsilon. This uniform rowwise estimate does not require the same phase offsets for different hues, or commensurability of the P and Q pitches.

## 4. Cross-slab separation lower bound with arbitrary phases

For a point at vertical height y in slab k, apply Section 3 to the P source against the P same-palette stack in slab k+1, and to Q against the Q same-palette stack in slab k-1. Call their infimal vertical distances delta_P(y),delta_Q(y). Their relevant horizontal separations from source profile to target flat edge are exactly D_k+R_{k+1}-f_k(y) and D_k+R_k-g_k(y), respectively; these are nonnegative since the slabs do not horizontally overlap beyond their common boundary. These horizontal expressions are independent of which repeated source/target rows are chosen in minimizing vertical distance. By (b), after taking the infimum in vertical coordinate,
    f_k(y)<=D_k+R_{k+1}-sqrt(1-delta_P(y)^2),
    g_k(y)<=D_k+R_k-sqrt(1-delta_Q(y)^2).
Here delta is always <=h'<=1 from the interval-gap geometry, so the square roots meaningful. Add and use complementarity to obtain
    D_k>=sqrt(1-delta_P(y)^2)+sqrt(1-delta_Q(y)^2)-S_k.              (3)

We need a joint upper bound on both delta's at ONE vertical height. Fix epsilon>0 sufficiently small, e.g. epsilon<1/16. For either stack with mismatch its bad set {delta_source>.75 h+epsilon} is empty. For an equal-pitch counterpart, Section 3 gives each source row bad fraction <=1/2-2epsilon/h <=1/2-2epsilon (h<=1). Over a long vertical interval [-T,T], ignoring at most two partial rows adds a uniformly bounded length, so its total bad fraction is <=1/2-2epsilon+O(1/T). These estimates hold for the two stacks in slab k separately even with different row partitions, phases and hue orders. A union bound then shows that for sufficiently large T the two bad sets together do not cover [-T,T] (indeed leave positive length). Choose a height y good for BOTH stacks and avoiding row boundaries. This yields
    D_k>=sqrt(1-(.75Y+epsilon)^2)+sqrt(1-(.75Z+epsilon)^2)-S_k
by (3) and monotonicity of the square-root expression (epsilon small enough that .75Y+epsilon<1). Sending epsilon down to zero gives the second inequality of (1). We do NOT require a single same source copy to attain both infima simultaneously, because the two separate separation inequalities on complementary profile coordinates hold independently for their own copies. The common height used to sum them is only a local source profile height; it need not be a common target vertex.

This lower bound covers arbitrary row phase adjustments and even differing row pitches, including irrational ratios. In fact a mismatch often forces much smaller delta, making separation demands stronger, rather than supplying a loophole.

## 5. Ratio and consequences

Let
    M(h)=sqrt(1-h²)+sqrt(1-h²/4),
    H(h)=2 sqrt(1-9h²/16).
For h∈[1/2,1], M(h)/H(h) strictly decreases from its value at 1/2, as in the fixed-profile proof. Details: set u=h², c=9/16, b=1/4, then
    M/H = 1/2 [sqrt((1-u)/(1-cu))+sqrt((1-bu)/(1-cu))].
The derivative of each square root has common positive factor 1/[2(1-cu)^(3/2)], with terms (c-1)/sqrt(1-u) and (c-b)/sqrt(1-bu). The negative numerator magnitude 7/16 exceeds positive 5/16 and its square-root denominator is no larger; hence derivative negative on u<1, extend by continuity. At u=1/4 the ratio is (2 sqrt3+sqrt15)/sqrt55<93/94; the exact comparison is 237123²>5*106032² after squaring (both sides positive).

We have
    smin_k <= [M(Y)+M(Z)]/2
by averaging the two alternatives, and
    smax_k = [H(Y)+H(Z)]/2.
Thus smin_k/smax_k <= max{M(Y)/H(Y), M(Z)/H(Z)} <= F0=(2sqrt3+sqrt15)/sqrt55<1. In particular smax-smin strictly positive. The inequalities (1) imply S_k>0 and
    D_k/S_k <= 1+smin_k/S_k
      <= (smax_k+smin_k)/(smax_k-smin_k)
      <= (1+F0)/(1-F0)=K<187.
This proves (2). Summing S_k>=D_k/K over any complete interior slabs gives the asserted positive excluded-width ratio, even if all slab widths, slit sizes, phases and pitches are nonperiodic. In the common special case both source pitches=.5, S_k>= (sqrt55/4 -sqrt3/2 -sqrt15/4)/2≈.0098891907. If Y,Z vary in [1/2,1], the ratio bound and positivity alone suffice, no need assume an optimal common value. Any positive S_k means at least one adjacent split has R>0, hence an actual open uncolored slit. This alone rules out a dense-open cover by the construction, not ordinary full-plane six-colorability via other architectures.

No count cap is asserted for arbitrary lists against adaptive slit placement: a positive total excluded width doesn't in itself prove a finite point configuration hits every choice of nonperiodic slits, nor that the uniform cover cannot be improved with variable templates. The earlier fixed period 186 integer cover cap holds for its specific translation-only guarantee. This theorem instead addresses the stronger geometric impossibility of making this whole architecture gap-free by varying row geometry or phase.

## 6. Optional exact polar angular-count mismatch observation

The phase-gap mechanism also applies literally to radial rows laid out around a circle (not relying on flat approximation). Suppose two corresponding stacks on full concentric circular domains have N,N' divisible by 3 ordinary sectors per turn; each same hue is repeated every three sectors, with any phase or cycle ordering. Each source tile consists of a radial interval profile repeated identically over its angular sectors, and each target tile has a flat radial edge of radius b with the full angular interval of that tile. This reflects the common setup for attempting to attach another concentric annulus/slab using a different integer sector count.

Angular pitches are omega=2pi/N and omega'=2pi/N'. For any chosen local source phase s and profile radius r, its repeated source copies of the same hue sample residues mod 3omega' in q evenly spaced positions, where omega/omega'=N'/N=p/q reduced. All q positions indeed occur within a full turn because q divides N/3 (as N,N' divisible by3), so periodic color closure is respected. Relative to a target same-hue angular interval of length omega', the nearest angular gap among these residues is zero if q>=3, and at most omega'/4 if q=2, by the argument in §3. Hues and row phase offsets do not affect the statement.

If q>=3, some repeated source point of radius r aligns with a target same-hue flat-edge point of radius b at exactly the same angle (or lies at an excluded angular boundary, giving infimum zero). If requiring distinct same-color rows to stay separated by >=1, this entails |r-b|>=1 for that repeated profile point. More directly, with actual included aligned directions, if the source/target radial intervals at this angle realize distances both below and above one, the intermediate value theorem yields a literal equal-hue unit pair, so the gap is not merely an artefact of the stronger separation certificate. With q=2 the cosine-law lower-distance test uses an angular gap at most omega'/4:
    D^2 <= (r-b)^2+4rb sin²(omega'/8)
for some repeated same-hue pair with that profile and flat-edge radius (or the corresponding limiting distance). When that expression is <1 and the separation certificate is assumed, incompatibility is immediate. These are exact finite angular arithmetic and cosine-law statements; they do not in general force an actual unit pair if entire same-hue tile distances lie <1 or if boundary alignments are excluded. They give a necessary geometry caution for trying to change angular sector counts to glue broad gap-free annuli while preserving palette and narrow same-hue radial separations. No universal polar annulus-chain cap is derived, because curvature and radial variation require additional estimates absent from the flat-strip proof.

## 7. Scope

This theorem is a genuine obstruction to phase-compatible extension within the standard "two complementary stacks per slab, fixed disjoint palettes, cyclic three rows, full radial left/right flat boundaries" geometry, even with nonperiodic widths, arbitrary nonlinear asymmetric profiles, distinct row heights and phases. It identifies why naively adjoining the four-row wide strip/annulus repeatedly cannot create dense open coverage. It does not rule out allowing a more complex palette topology, disconnected tiles with distance ranges not all near one side, multiple staggered rows with noncyclic hues, noncomplementary overlaps, partially colored slits with different palette assignments, oscillating angular codings closer to arbitrary measurable coloring, or other constructions. No general six-color obstruction or global six-color construction has been obtained.
