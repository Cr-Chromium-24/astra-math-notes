# Extended winding selector: forced leaf band for large doubled phase

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 26 December 2026 UTC, author elementary proof. Scope a selected three-ring path with the usual angular gauges; extends the earlier equal-third winding criterion, independent of angular rank. This lemma is a positive coloring condition, not a claim to close any residual box by itself.

Let a circle phase character (e.g. integer winding n) give middle self phase with circular norm in [1/3,1/2]. Color middle by M(t)=floor(3{t}) mod3 using half-open thirds of T=R/Z. For a leaf its two gauged middle-neighbor phases are t and t+D. We can change the leaf gauge to swap neighbors, so assume D's representative is d=||D|| in [0,1/2]. Write a=||A|| for leaf full self phase.

The usual sufficient condition is a∈[1/3,1/2], d≤1/3, since an independent phase offset on the leaf places both cross phases in the closed proper band [1/3,2/3], and the leaf self remains proper.

NEW sufficient condition:
    1/3 ≤ d ≤ 1/2,    2/3−d ≤ a ≤ 1/3.
Indeed set b=2/3−d∈[1/6,1/3]. The middle-neighbor colors M(t), M(t+d) are distinct at all t. In the fundamental third t∈[0,1/3), for 0≤t<b they are 0 and 1, so forced third leaf color2; for b≤t<1/3 they are 0 and 2, so forced third leaf color1. Extend via f(t+j/3)=f(t)+j mod3. This assigns the unique allowed hue everywhere, including t=b and all half-open endpoints.

For example hue2 occupies exactly [0,b) and [1/3+b,2/3) in the real representative circle. All other hue sets are translations by thirds. Within either component same-hue differences have absolute magnitude STRICTLY less than b because the component lengths are b and 1/3−b≤b, with half-open endpoints. Between the two components, positive differences lie strictly in (1/3,2/3) whenever the second is nonempty; the negative differences yield the same wrapped interval. Therefore no same-hue pair has circular difference norm in [b,1/3]. Both signs of the selected leaf self shift are proper, including equality at b and 1/3. At d=1/3 the second component empty; conclusion still valid. At d=1/2 b=1/6 both components nonempty. Cross edges already proper by forced hue.

Apply to either leaf independently; one may use the original band and the other the new one. The middle phase map is shared, and independent leaf gauges/offsets preserve actual self shifts. Pull back on each angular coset. This colors the actual path by three colors, with no extra leaf-leaf edge assumed. For a triangle selector the new argument alone does not promise a coloring.

## Exact interval acceptance form
Write unsigned cross-angle phase x=nδ/(2π), doubled circular norm d=||2x||, unsigned leaf self phase y=nθ/(2π). For any chosen rational β∈[1/6,1/3], certify leaf norm a∈[β,1/3], and doubled norm d≥2/3−β. Then new condition holds. Equivalently choose integer l and sign so y in [l+β,l+1/3] or [l−1/3,l−β]; choose integer k so x in [k/2+1/3−β/2,k/2+1/6+β/2]. These are closed intervals; they express d=||2x||≥2/3−β since 2x−k lies in [2/3−β,1/3+β]. Middle self still ordinary phase band. Existing rational sine² comparison tools can verify these bounds directly, no inverse trig needed for proof. β can be an exactly stored rational; for a strict point witness choose it between 2/3−d and min(a,1/3), with lower bound 1/6.

Exploratory random point sample in original i133/i134 bins: using max winding128 and expanded conditions, respectively 7,474 and 4,000 valid geometry/orientation samples all have a positive path witness, minimum observed slack about .029 and .032. With max winding16, only17 of3728 i133 and36 of2000 i134 samples miss. These figures are exploratory only; rigorous complete box coverage not yet established. No full square/plane conclusion.