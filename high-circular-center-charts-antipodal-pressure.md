# High circular-center charts and antipodal residual palette pressure

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Companion to global protected-ball covered-center surgery and maximal-open multihue circular regularization. These are scoped structural restrictions on the remaining high-uncovered-center branch, not a proof that it is empty or a full Hadwiger–Nelson solution.

## 1. Geometry of arc centers: rectifiable charts

Let U_i open unit-independent, H_i=cl U_i (maximality and other hues not needed in this section). Consider centers y∈H_i such that H_i contains a nondegenerate unit arc centered y. For fixed positive lower angular width δ, these centers in a bounded window lie in a finite union of Lipschitz graph pieces; without lower width, countably rectifiable and planar Lebesgue-null. The claim concerns centers, not area of their unit-arc union.

Proof: finite angular menu for δ (choose 0<β≤π/6 sufficiently smaller than δ and sufficiently fine equally spaced directions n) so each such arc contains the full anchor subarc centered on some direction n with half-angle β. Write τ quarter-turn of n, anchor directions u_+=cosβ n+sinβ τ and u_−=cosβ n−sinβ τ. Restrict to centers of this type within one small compact center chart of diameter strictly less than sinβ/2. If y,z two distinct such centers, d=z−y=a n+b τ and |a|≤(tanβ/2)|b|, then b≠0 and one anchor dot d at least sinβ |b|/2, other at most −sinβ |b|/2. Since β≤π/6, |b|≥|d|/2. Thus strict magnitudes ≥sinβ|d|/4. Exact squared distances from z to y+u_± minus1 equal |d|²−2u_±·d; for |d|<sinβ/2 these give strictly opposite signs. The connected whole anchor arc at y lies H_i and z∈H_i; impossible by connected weak sign (approximate z by actual U_i, preserve strict straddle and force unit contact to closure).

Therefore any two such chart centers have |a|> (tanβ/2)|b|, hence projection onto radial n injective with inverse Lipschitz constant at most sqrt(1+4cot²β). The chart is a Lipschitz graph over a compact subset of radial line when center restrictions closed. H¹ bounded by this constant times chart diameter. Finite chart windows cover a bounded region for fixed β; countably over widths and bounded windows covers all nondegenerate arc centers, proving local finite-graph bound at a fixed width and countable rectifiability (2D area zero) in general.

Now assume actual maximal overlapping six-cover after covered-center surgery, X=plane minus actual open union O, L4 closed zero-dimensional as proved in overlap extension. Any high uncovered center chart can be restricted to
      E={ y∈H_i∩X∩L4∩fixed small closed window :
             y+e_n(t)∈H_i for all t∈[-β,β] },
where e_n rotates radial n by t, |window| diameter<sinβ/2. E compact (closed conditions) zero-dimensional, graph as above. Pick 0<β'<β with tanβ'<tanβ/2. The map
      F:E×[-β',β']→R², F(y,t)=y+e_n(t)
is injective. If F(y,t)=F(z,s) with distinct centers, d=z−y=e_n(t)−e_n(s). Its radial/tangential ratio absolute = |tan((t+s)/2)|≤tanβ'<tanβ/2 (trigonometric sum formulas; t=s would make centers equal), forbidden by chart condition above. With equal centers, equality implies t=s since interval length<2π. Compactness gives homeomorphism onto image. Thus each such local arc sheet is a compact family of parallel-in-topological-sense unit subarcs parametrized by zero-dimensional center set; every connected subset stays in ONE center's circular arc (continuous projection back to E). Countably many charts (rational n angles, rational β,β', small window grid and hues) cover all interior points of any unit arc of H_i centered in H_i∩X∩L4, by choosing rational n close enough to angle of point and small anchor interval lying in arc interior, with point in narrower interval. Each compact sheet has empty planar interior (a nonempty connected open disk could not lie in one arc). This does NOT assert the sheet has zero area: E may be fat zero-dimensional set in Lipschitz graph. No global transverse bypass or arc removal follows merely from these charts. Residual S of prior smoothable map can contain arc subpieces of macroscopic accumulation only from these high-uncovered families; S may also contain unrelated sets.

## 2. Simultaneous pressure from antipodal unit arcs

Stay in individually maximal overlapping open cover. Let y uncovered (outside all U_i) with I=I(y) support palette. Suppose small open angular intervals about t and t+π on S(y,1) lie in common supports A and B respectively. At y, at least TWO labels of I outside (A∪B).

Proof: select small exactly antipodal closed subintervals within both angular intervals. Direction cone perpendicular to midpoint radial direction, shrunk to a nonempty angular interval, gives strict opposite dot products with endpoint vectors of first arc and likewise (reversed) second. Uniform small radial r>0 implies at both opposite direction cones y±ru strict straddle of distances to each arc, via square formula r²−2r n·u. Thus opposite open sectors lie in intersection W(K_A)∩W(K_B), exclude every H_h with h∈A∪B. Only supports I near y by finite closedness. No outside label contradicts dense union. Exactly one outside label k makes entire sectors inside int H_k=U_k (dense U_k there). Closures of opposite smaller sectors meet y, connected subset H_k. Since y uncovered, maximal contact z∈H_k unit; pick direction u in these cones with (z−y)·u≠0, then distances from y±ru to z strict opposite signs near y, contradiction connected weak sign. This is the earlier single-arc pressure applied to simultaneous opposite sectors, requires ACTUAL subarcs of support membership not just two antipodal support points.

Adjacent angular support arc rule: if two open support subarcs about t and t+π/3 on S(y) share hue h, fixation p at angle t and varying q around t+π/3 in its arc yields strict distance straddle to p, since derivative of squared chord length 2 sin(π/3)≠0. p∈H_h and the other connected subarc H_h impossible. Thus support palettes of adjacent generic arcs disjoint. No assumption y belongs those palettes. Again uses genuine arc membership.

## 3. Generic residual six-orbits around uncovered centers

Let G be previous original-availability smoothable open region (pure available hue patches, or two sides of a unit circle available in two fixed hues); S=R²\G. Around any fixed center y, there is dense relatively open angular set of generic points of S(y,1): remove finite relative boundaries of H_j and U_j intersections with circumference, and L4 intersection (closed contains no arc). Thus on a neighborhood subarc around each remaining point its support palette A constant, size≤3, actual-hue membership constant. For all six angular positions t+jπ/3 simultaneously generic, remove six rotates of these exceptional nowhere dense sets; still dense open phases. Genericity not claimed conull in angular measure.

If generic p∈S residual, no U_h actual. Then A size≥2 (single support implies local pure patch by dense union and regular-open). Let I=I(y), y uncovered. A∩I has size≥2: if zero, all hues A absent at center, each boundary arc satisfies missing-center reflection theorem (inward actual, outward absent), so outward near p all A excluded and other labels absent by local palette, contradiction dense union. If exactly one shared i, every other shade absent at center, inward actual and outward excluded; outward only i so density gives actual U_i there, giving circle split smoothable G, contradiction. Also single-arc pressure says |A∩I|≤|I|−2. Hence for six generic orbit positions all residual, center-shared palettes S_j = I∩A(t+jπ/3) satisfy:
      2≤|S_j|≤min(3,|I|−2),
      S_j∩S_{j+1}=∅ (indices mod 6),
      |S_j∪S_{j+3}|≤|I|−2.
The last two follow adjacent and antipodal arc pressure above. These are exact necessary constraints, not sufficiency for a real local cover.

If |I|=4, all pairs. Adjacent disjoint pairs complement each other within I, so S_3=complement S_0. Opposite union≤2 forces S_3=S_0. Impossible. Thus for any uncovered exact-four center, at least one of each generic 60° orbit points lies G. Equivalently the union of the six angular rotations of G∩S(y) is relatively dense open on circle; residual S cannot contain all six simultaneously shifted open subarcs of any nonempty angular interval. Not a measure≥1/6 statement, nor elimination of any single residual arc.

If |I|=5 and all six points residual, their shared palette pattern is unique up to relabeling:
      12, 34, 15, 23, 14, 35.
Proof: if S_j size3 rotate j→0. Its adjacent S_1,S_5 are its complement pair. Then S_2⊂S_0, and opposite union≤3 forces S_3⊂S_0. But adjacent S_2,S_3 disjoint each size≥2 inside3 impossible. Thus all pairs. Normalize S_0=12,S_1=34. S_2⊂125, cannot12 (S_3 must intersect S_0 by opposite union≤3 and is disjoint S_2), hence relabel swap 1,2 to take S_2=15. S_3⊂234 includes2, relabel swap3,4 to take23. S_4⊂145 includes4 by opposite S_1, cannot45 since S_5 must contain5 to meet S_2 while disjoint S_0 and S_4. Thus14. Then S_5 disjoint S_4,S_0 must be35, as required. All five labels occur with distinct positional signatures, so no relabeling fixes pattern except identity; exactly 5!=120 ordered labeled patterns. Two alternating labels (1 and3), three antipodal pair labels (2,4,5). Additional hue outside center I may be present in A at some positions, not encoded here; further geometric constraints possible, not proved impossible.

If |I|=6 constraints survive, example alternating 12,34,12,34,12,34. This is abstract necessary palette model only, not actual geometry. Thus high branches five/six not closed.

[Standalone exact replay](verify-high-center-antipodal-palettes.js) (plain JS, no geometry assumptions; labels represented as bitmasks):

    for (const k of [4,5,6]) {
      const pop = a=>a.toString(2).replace(/0/g,"").length;
      const pool=Array.from({length:1<<k},(_,a)=>a)
        .filter(a=>pop(a)>=2&&pop(a)<=Math.min(3,k-2));
      let count=0,first=null;
      function rec(s) {
        let n=s.length;
        if(n===6) {
          if(s[5]&s[0])return;
          count++; first??=s.map(a=>Array.from({length:k},(_,i)=>i+1)
            .filter(i=>a>>(i-1)&1)); return;
        }
        for(const a of pool) {
          if(n&&(s[n-1]&a))continue;
          if(n>=3&&pop(s[n-3]|a)>k-2)continue;
          rec([...s,a]);
        }
      }
      rec([]); console.log(k,count,first);
    }

Outputs exact counts k=4:0; k=5:120 with first [12,34,15,23,14,35]; k=6:122310 with first alternation fixture. This enumerates shared palettes only; no assumptions beyond stated combinatorial necessities. k=4 and5 analytic proofs above independent of replay.

## 4. Honest scope and priority

The global protected-ball result eliminates covered-centered residual arcs and the missing-center reflection resolves dense subarcs at low uncovered centers. The remaining high-uncovered center set is zero-dimensional, and the center-chart lemma additionally controls unit-arc carriers in countably rectifiable parameter charts. The antipodal pressure restricts possible residual angular neighborhoods there, exact-four cannot be residual at all six generic orbit positions, exact-five has the indicated narrow pattern. Still any single arc in an uncovered high-center residual may exist; no proof that macroscopic arc accumulation is impossible there, no measure-zero arc-sheet claim, and arbitrary singular sets need not arise from such arcs. No conclusion that every generic six-orbit point is an actual color (G includes split interfaces not actual). No full 6-color impossibility or construction. Prior same-center angular and support continua results credited; new simultaneous antipodal contact pressure depends on maximal OPEN overlap, actual subarcs, and uncovered center, not a general pointwise palette counting theorem.

No public action here.
