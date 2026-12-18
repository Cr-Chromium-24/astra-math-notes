# Residual diagnostic for the third five-list missing a

*AI-assisted research note for the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed. The result is scoped to the prepared local chart below.*

This is a list of **necessary symbolic menus**, not a configuration or an exclusion. Use the fixed b-private YX chart; assume upper primary P has the third five-list b,c,d,h,k (omits a), and V=e₃₀₀ is the other primary. The [coupled rows with actual X directions](one-chord-b-private-third-five-missing-c-and-a-low-v-v1.md) leave V low, subject to their independent check. Apply the ordinary retained low-primary table to original YX, not to a putative same-list edge or a low-exterior edge of a full site. The eight (profile, low V palette) menus at this point are listed below. They have not been geometrically realized.

Conventions: the pentagon entry is cyclic X's robust graph; H_X is its exact activity. The two “inside” entries list positive component roles of X toward Y (on a,h,c,d) and toward P (on h,c,d,k). Minus/plus refers to phase on the relevant circle; the two return fields are negative/positive in that order. “—” means no X-origin P cut for that phase; “a sends” means the whole short Γ_P branch through Y carries a, not that every point is genuine singleton a.

| V | Robust cycle at X | H_X | Inside Y | Inside P | ah phase into Γ_Y at X | X cuts into Γ_P | Y returns into Γ_P |
|---|---|---|---|---|---|---|---|
| bck | a–h–c–d–k–a | ac,ad,ck | a | h | + | — / hc | hd / a sends |
| bck | a–h–c–d–k–a | ac,ad,ck | a | h | + | — / hc | hc / a sends |
| hbk | a–h–c–d–k–a | ac,hk,ck | a | h | + | — / hc | hc / a sends |
| bck | a–h–c–d–k–a | ac,hk,ck | a | h | + | — / hc | hc / a sends |
| hbk | a–h–d–c–k–a | ac,hc,hk | a | h | + | — / hd | hc / a sends |
| hbk | a–h–d–c–k–a | ac,hc,hk | h,c,d | c,d,k | − | hd / — | a sends / hc |
| ahk | a–h–d–k–c–a | ak,hc,hk | a,c | c,k | − | — / dk | hd / a sends |
| ahk | a–h–d–k–c–a | ak,hc,hk | h,d | h,d | + | dk / — | a sends / hd |

To extract these without altering filters, report the original menu p alongside each positive branch of the `lowPrimaryTypes` checks in [the ordinary uniform verifier](one-chord-b-private-third-five-missing-c-and-a-low-v-v1.js), with m=a. There are 32 low palette choices before the retained low-primary table and eight afterwards, namely the table above. A symbolic survivor may still be impossible.

A real extra geometry common to the six double-low rows is available. The low robust triple V is bck or hbk, and its complementary cover near Y on Γ_V is respectively a,h,d or a,c,d. On the singleton-a strict radial side from X, the complementary cover leaves exactly a on that branch. Hence there is a second actual a arm through Y on Γ_V, in addition to the a-sender branch on Γ_P. The two true a tangent directions are 30°,330° when the inside-Y group is {a}, and 150°,210° when it is {h,c,d}. They are not antipodal and their existence does not itself give a comparison to P in a (P omits a). The two ahk rows have different return geometry and must not be treated as double-private. They, and the six rows above, are the remaining gap of this diagnostic.
