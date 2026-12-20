# A signed radial test for finite weighted placements

*AI-assisted working manuscript, independently checked, not peer reviewed.*

AI-assisted working note. Not peer reviewed. Uses the periodic reduction and elementary Bessel bounds in the companion *Certifying exact non-six-colorability with rational near-unit graphs*. Positive radial Fourier spectra and finite graph monochromatic-weight inequalities are classical tools, not claimed as new.

Give a finite marked graph positive edge lengths r_e from one fixed planar placement and nonnegative weights w_e summing to 1. Nonedges need not be checked. Write d for its minimum monochromatic weight in k labels. Define
     
     D(t) = Σ_e w_e J₀(r_e t) − J₀(t).

If the ordinary plane admits k colors, then

     d ≤ (1−1/k) max(0, sup_{t≥0} D(t)).

There is no restriction on the marked lengths apart from positivity. Unlike replacing each length error by an unsigned square-root penalty, the test sums before maximizing over frequency; oscillations from different edges can cancel. Its converse for a given graph is not asserted.

Indeed use periodic colorings with P_L(1)→0 from the ordinary-to-weak transfer and cut-and-periodize argument of the companion. A random rigid placement gives d ≤ Σ w_e P_L(r_e). Subtract P_L(1) and expand in the common nonnegative spectral weights. D(0)=0, and by Parseval and Cauchy–Schwarz the mass off zero is at most 1−1/k. This yields the formula on passing L→∞. A positive lower bound for d by any rigorous finite method suffices.

**Exact example testing the estimate, not the six-color problem.** Take the triangle on (0,0), (1,0), (24/52,45/52), with equal weights, k=2. The lengths are 1 and 1±1/52: the integer identities are 24²+45²=51² and 28²+45²=53². Its exact d is 1/3. Even including the nonzero spectral mass factor, the companion's elementary bound gives (1−1/2)·8·(2/3)/√52 = 8/(3√52) > 1/3; this estimate does not certify the obstruction from this placement.

In contrast, D(t) is one third the centered second difference of J₀ with step t/52 at t. The integral representation gives |J₀''(s)|≤1/2 (the angular mean of cos²). For 0≤t≤64 twice integrating the second derivative bounds |D(t)|≤(64/52)²/6 < 1/3. For t≥64 the bound |J₀(s)|≤3/√s gives |D(t)|≤4/√[(51/52)t] ≤ (1/2)√(52/51) < 2/3. Thus sup D < 2/3 with a strict uniform margin, and the signed test excludes two-colorability. The conclusion that two labels fail is of course already witnessed by an exact equilateral triangle. The rational fixture only compares tests on the *same* approximate placement; it supplies no seven-chromatic witness.

**Computable strict comparison for arbitrary rational data.** Suppose sites and weights are rational. The squared lengths are rational. For any rational tolerance η>0, the following gives a certified upper bound for sup D of accuracy tending to zero with η:
1. For t≥T use |D(t)|≤3(1+Σ w_e /√r_e)/√T. Upper-bound the radical constant rationally by squaring or interval bisection and take T so that this tail is ≤η. Zero is attained at 0, so omitting this tail loses at most η.
2. On [0,T] the Lipschitz constant of D is at most 1+Σ w_e r_e since |J₀'|≤1. Bound the constant above rationally and use a rational mesh including both ends, with step making the interpolation error ≤η.
3. At rational mesh abscissae t, use J₀(s)=Σ_{n≥0} (−s²/4)^n/(n!)². For s=t or r_e t the squared argument is rational, so every partial sum is rational. After the ratio s²/[4(n+1)²] drops below 1, the remaining alternating terms decrease and the first omitted term bounds the absolute error. Approximate D at each mesh point by a rational interval of width ≤η; keep the largest upper endpoint plus η, together with the tail bound. The largest lower endpoint is a lower bound. Increase T and refine for arbitrarily tight enclosures. This ensures detection of a strict successful test, not necessarily efficient computation or termination in equality cases.
Companion: [the multiscale bound](near-unit-multiscale.md).
