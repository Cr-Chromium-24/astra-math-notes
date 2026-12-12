# A unit gap for one alternating hue

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Suppose $F=\overline O$ where the open set $O$ avoids distance one. For a center $p$, call a hue with this closed support an **alternator** if on a dense open set of angular parameters $D_p$, invariant under shift by $\kappa=\pi/3$, there is a locally constant bit function $h_p$ satisfying
$
 h_p(t+\kappa)=1-h_p(t),
 \qquad h_p(t)=1\Longrightarrow p+u_t\in F,\quad u_t=(\cos t,\sin t).
$
In particular, one can use a membership flag that alternates on every chart. The zero bit need not force absence from $F$.

**Theorem.** Two distinct centers with the same alternating hue have distance at least one. On any set of diameter at most one, there are at most **two** such centers, and two must have distance exactly one. The other slot labels need not share any structure.

## Proof

At each center take the relative closures of the two open bit sets. They cover the angular circle. Use the two exclusive parts of the closures as the open pure bit sets, ignoring their common boundary. Each generic bit site belongs to the corresponding pure set by local constancy. The shift by $\kappa$ interchanges the pure sets exactly. The pure 1 set lies in $F$ in spatial coordinates by closedness.

Suppose $0<d<1$ is the distance between two such centers. Choose a longest connected pure bit-1 arc among the two circles. A maximum exists by finite total angular length and positivity of some component, and the length is at most $\kappa$ by alternation. Orient coordinates from the center of this arc's circle toward the other center. By shifting the arc through a multiple of **$2\kappa$**, put its midpoint in $[-\kappa,\kappa]$ without changing its bit. Its interval $I$ now lies in $[-3\kappa/2,3\kappa/2]=[-\pi/2,\pi/2]$.

Use the same two transverse contact maps as in [the full two-literal unit gap](two-full-circles-unit-gap.md), namely
$
 D=1+d^2-2d\cos t,\qquad
 s_\pm(t)=\arg(u_t-(d,0))\ \pm\arccos(\sqrt D/2).
$
Each image is an open arc containing **no** $F$-point. Indeed any such point could be approximated by genuine points of $O$, re-solving the unit equation on the source arc in $F$ by strict transverse brackets, contrary to genuine-to-closed same-hue unit noncontact. Thus both images miss the closure of the bit-1 set and lie entirely in the pure 0 part, whether or not their individual sites were charted. Their shifts by $\kappa$ are pure bit-1 arcs.

The expansion step in the linked proof works on this larger interval too. For an arc straddling zero the average argument gain is strictly larger than the input length since $1-d e^{-it}$ has argument of the strict sign of $t$ for $0<|t|\le\pi/2$. Otherwise reflect if necessary and use $s_-'(t)>1$ for $0<t\le\pi/2$: the same calculation requires only
$
 D-2(d-\cos t)=(1-d)(1-d+2\cos t)>0
$
when $\cos t<d$. This holds throughout. At least one of the shifted pure 1 images is longer than the maximal arc, impossible.

If two centers are exactly unit apart, the points at the same absolute bearing on the two circles are also unit apart. At common generic bearings, except for the two parallel directions, transversality forbids both bits being 1. Shifting both by $\pi$ forbids both being 0. Thus such centers have opposite bits at these bearings. Three pairwise unit centers with this same alternating hue are impossible, by taking a common generic bearing avoiding all exceptional directions. Since any distinct centers in a set of diameter at most one now have to be unit apart, the last assertion follows.
