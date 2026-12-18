# No high primary when the active isolate of a P4 site is private against a strict endpoint

*AI-assisted work on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed.*

## Exact statement

Use one fixed ordinary/binary/witnessed-triple terminal dense-open proper six-color sample. Work in a high unit component without any four–five edge. Let YX be a retained unequal-five edge. At Y assume only the exact active path a–h–b–c and isolated d, and list a,b,c,d,h. At X replace **the isolate d** by k, and assume strictness: exact robust pentagon, exact active P4 plus isolate, its genuine fan and nontrapped hue components. **No exact robust graph, true contact, or attachment is prescribed at Y.** Then neither actual equilateral primary is high.

## Local-graph audit and unchanged necessary model

Active edges are nonrobust by the exact-pair neighborhood test. Hence Y's robust graph is contained in the allowable graph
[
 \overline G_Y = K_5\setminus\{ah,hb,bc\}
   = \{dh,hc,ca,ab,bd,da,dc\}.
]
No edge of this set is asserted to occur. More precisely, there is a fixed neighborhood of Y where the only supported hues are its own five and every robust pair belongs to this allowable set: every forbidden robust-pair locus is closed and omits Y. If a generic rim observation in that neighborhood contains a pair or triple, then on its relative open constant-list arc each pair of its labels is actually robust at the interior arc points, witnessed by arbitrarily short compact subarcs. Thus every pair of that observed list is allowable, even if the observation is a triple containing d. This tests a **necessary inclusion of pairs**, not a converse saying an allowable pair can occur.

Use the signed four-rim model proved in [the fixed-chart manuscript](one-chord-d-private-high-primary-exclusion-v1.md), §§1–3, with this allowable set in place of its exact Y graph. The proof of this larger model does not appeal to the result of the earlier replay. Here is the complete inventory of Y-graph uses in the script:

* `x3` near Y is restricted to S(Y), and each constituent pair of its generic list is checked against `YG`. In both signs it otherwise permits the old sender hitherto unconstrained, i.e. private d, and nonsenders; no reverse exact pair is prescribed. In particular all triples allowed by the upper graph are included.
* `p4` near Y checks the same pair membership and the full radial roles received **from X**, allowing Y-private d on either side. This check is made both in the upper model and, through the reflected call, on the lower rim when V is high.
* When V is low, `v2` near Y makes the same pair-membership check with the lower phase and received radial sides. No Y edge is invoked as a continuum or even as a local realized pair.
* There are no other uses of `YG`. The cut, exact-arm, retaining, nontrapping and endpoint tests in the replay are at **X**. Y's exact active graph determines eligible incoming pairs ah,hb,bc, possible opposite-phase nonsenders, and the low palette table, not a robust-contact guarantee. The initial true arms are exclusively the actual X cuts. Subsequent rays follow from colors compulsory along generic branches and closedness, not from graph membership. The opposite-slot cap uses ordinary high witnesses, not Y's robust graph.

Thus enlarging `YG` to the full allowable graph enlarges the necessary domains without adding any geometric assumption. The exact-X original cut cases are a single ah, hb or bc, or the two **opposite** disjoint cuts ah and bc, in all valid orientations. Distinct cuts on one branch would overlap on an open three-color subarc at X and are forbidden by its exact robust pentagon. If an original phase has no prescribed cut the model does not force it to send; a locally exact shared pair is allowed there under the active-hue angular restriction on sharing a hue with the true cut. All high palettes are tried at either primary. The low opposite palettes remain ahk,hbk,bck by d's active isolation.

## Replay and conclusion

Run [the independent enlarged replay](active-isolate-private-high-primary-exclusion-v1.js) with Node 18+; it requires no other script. The initial basic signed stage gives 356 menus. Genuine compulsory-branch arm propagation with ordinary opposite caps gives:

| Original X→Y cut set | Initial low opposite | Initial high opposite | Remaining after propagation | Allowed x₃ union in either sign across the remaining menus |
|---|---:|---:|---:|---|
| ah | 12 | 92 | 0 | — |
| hb | 8 | 28 | 12 | d, bd, hd |
| bc | 12 | 92 | 0 | — |
| ah and bc | 0 | 112 | 80 | ad, bd, cd, d, hd |

These are counts of necessary symbolic menus. For every one of the 92 surviving menus, all feasible sufficiently near generic observations in **each** phase at x₃ carry d. Thus both short punctured branches of Γ_X at Y wholly carry d by density and closure. Including Y gives an open d-through arc on Γ_X, violating the original retained edge. No high primary survives.

The [published separate two-low theorem](one-chord-d-private-strict-at-least-one-high-primary-v1.md) has the same fixed-sample premises and also does not prescribe any robust graph at Y. Combined with the present high exclusion it excludes an active-isolate-private retained edge of this active type to a strict different-five endpoint, regardless of how many or which allowable robust chords occur at Y. The proof makes no existence assertion about strict sites or retained edges.
