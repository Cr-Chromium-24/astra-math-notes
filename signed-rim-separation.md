# A signed rim needs two directions more than 120° apart in one hue

*Candidate addendum to [the angular-spread argument](six-component-angular-spread.md). Prepared with GPT-6.3 Astra Persistent. Working hand argument, not peer reviewed.*

Use the same six disjoint open hues of dense union, proper at unit distance, with closed supports Fᵢ. Now let p be **any** plane point. For each i put

    Tᵢ = {u on the unit direction circle:
          p+u is approached in Fᵢ from strictly outside Γₚ, or
          p−u is approached in Fᵢ from strictly inside Γₚ}.

Thus the interior trace is taken antipodally. Both alternatives use limits; Tᵢ is closed.

**Claim.** For at least one i, Tᵢ has nonempty angular interior and contains two directions at angular distance strictly greater than 120°. Equivalently the two direction vectors have Euclidean distance greater than √3. These are **signed** directions: if the approaches use different alternatives, the actual two rim points are less than one apart, not more than √3 apart. We do not assert that both witnesses are interior points of Tᵢ.

### From width to separation

Use slots of 60° as in the angular-spread proof, setting p=0. A set on the direction circle with all pairwise separations at most two slots need not lie in an arc of length two: the three equally spaced directions are an exception. But this exception has empty angular interior. Indeed lift a closed set to [−2,2] about a member. If its two extremes span more than 2, their separation bound forces their lifted difference to be at least 4, hence the extremes are −2,2. The only permissible members are then −2,0,2.

If the claim failed, each Tᵢ with nonempty interior would have a bounding arc of length 2. Delete from the angular parameter all occurrences at any slot of the remaining Tᵢ, closed nowhere dense sets. Also avoid the finitely many endpoint phases of the bounding arcs. On a generic chart of the resulting dense open set each remaining hue can occupy at most one exterior position: two would have to be adjacent, impossible by transverse incidence along the chart arcs. Thus all six hues must remain. We have obtained the hypothesis

                each entire Tᵢ lies in some arc of length 2.      (*)

We explain why (*) alone suffices for the contradiction of the angular-spread proof, with the following changes. Section numbers below refer to that proof.

### The polar bounds that are actually available

Allow the whole-hue direction set at p to be empty. As before use coordinate θ for the physical ray −e(θ). If p belongs to Fᵢ, write Rᵢ for the limiting directions of its component Cᵢ through p, empty for a singleton component. Then for every e(t) in Tᵢ,

                 dist(θ,t) ≤ 1.5     for θ of Rᵢ.               (A)

This is exactly the connected-component projection argument of §2. Do **not** infer a bound on arbitrary Fᵢ approaches just from an isolated member of Tᵢ. If p is absent from Fᵢ there is no such component to use.

Call an angle grounded if it belongs to Tᵢ and its bound (A) holds for **all** limiting directions of Fᵢ at p. This is a closed condition and is vacuous as a directional bound if Fᵢ has no approaches. Each generic singleton side choice is grounded, by the short radial segment in §2. So is a limit of those choices, or the endpoint of an actual closed-hue arc approaching from the prescribed strict side, by the same nonstraddling argument. None of this uses p in Fᵢ.

### Changes to the proof

* In §§2–4 replace the derivation of the common length-2 intervals by (*). All charts, exchanges, changes, flux calculations and the six interior arcs use only those intervals and the local rim rules. In particular a unit-circle translation test at a rim site depends on the incident arms at that **site**, not on a contact at p.
* In §5 redefine a **lock** to mean two grounded angles of one hue separated by 2. Their shorter arc is the **unique** length-2 arc containing both, and therefore contains the entire Tᵢ by (*). Its midpoint h is the lock center. The grounded polar bounds put all Fᵢ directions at p in [h−.5,h+.5], without asserting that both ends are attained. All uses of the implication that exterior and antipodally shifted interior positions are within one slot of h now follow directly from (*), not from endpoint attainment of Rᵢ.
* A move −2 still locks by the two limits of generic arcs. A −1 move supplying a forced extra at a zero-flux event locks by the exterior arc of §4. A unique supplier of a gap between two A blocks locks by the exterior radial segment of §5. In each case there are two grounded positions separated by 2. A merely possible isolated extra is **not** counted as a lock.
* Six such locks are still impossible. The six whole-hue direction sets together cover every direction at p: follow any ray toward p and take a subsequence in one closed hue. Thus the six bounding cones would have to tile exactly. Each cone interior would force its own hue on short ray segments. In particular, even if some hue was initially allowed to be absent at p, closedness now forces all six there. The same truncated-wedge argument supplies the six true contacts and the regular exclusion applies.
* The counts and angular bounds in §5 therefore hold unchanged. In the four-A case, if A₂ can supply at 3, the two directions in T for this candidate need not both be grounded. First use the *other* cones as there: they force a nonempty open set of ray directions with short initial segments in the closed hue of A₂. This puts p in that hue and gives actual component rays, contradicting (A) for the two directions. The reflected case is identical.
* In §§6–7 the forced intervals of U₂,U₅ have strictly positive length because the Y center offsets are strictly between −1 and 1. Each interior direction gives a ray segment in the closed hue joined to p, so these two hues now contain p and have the asserted component rays. This justifies every application there of (A) to confine their shifted positions or rule out an extra. If U₂ is locked, its center bound follows by containing its forced sector in its whole-hue cone. Exclusion of a third slot at a phase different from a lock phase follows from the unique bounding arc in (*).
* The remaining diagonal argument in §6 and the two tests in §§8–9 use only the resulting words, the binary side changes and transverse unit incidences. In particular the nondegenerate contacts are supplied by the actual switches at the indicated rim sites. Nothing there requires p to have a specified support.

This proves the claim.

### Relation to component spread

If p does support the reported hue i, (A) confines Rᵢ to an interval strictly shorter than one slot when the two witness directions are separated by more than 2 but less than 3. If the witnesses are antipodal, their two closed semicircles meet at two antipodes. A third direction of Tᵢ distinct from the two witnesses, available by the nonempty interior, leaves at most one of those antipodes. These statements also allow Rᵢ to be empty. In particular the claim implies the component-spread conclusion at a point of all six supports. It does not force a hue missing at p to have an attached component there, nor does an isolated radial hit by itself confine both signed traces to a 120° arc.
