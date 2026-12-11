# Four finite unit motifs rule out B2405 across the low transverse interval

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Use fine coordinates with squared norm $Q(a,b)=a^2+ab+b^2$, so the unit condition is $Q=4$. The closed native shape is $\max(|a|,|b|,|a+b|)\le1$; stocks have center phases
$
 A:(0,0),\qquad B:(1+\epsilon,0),\qquad C:(\alpha,1),\qquad \alpha=(1+\epsilon)/2
$
and translate each native tile by the index vectors $(2i,2j)$. Both primary words specify tile hues by parity $2(i\bmod2)+(j\bmod2)$, and all hues lie in one six-hue alphabet.

**Theorem.** For every $0<\epsilon\le\sqrt5-2$, if the primary words are $A=0123,\ B=2405$, there is no ordinary or weak selector, even allowing every closed-tile offer at seams, with each actual C tile initially allowed any label. Indeed the [arbitrary-C cap-shadow reduction](detuned-hex-low-non-aligned-primary-shadows.md) forces $C=5341$ at these parameters. The fixed triple of words $0123/2405/5341$ is excluded by the certificate below on the slightly larger interval $0\le\epsilon\le1/4$. The deduction uses no chosen-hue periodicity. Combined with the earlier low results this leaves **nine of the 26** normalized primary words not ruled out, all within this fixed stock geometry and low range.

## 1. One binary chart seed, not a prescribed backbone

Let $t=1-\alpha$ and
$
 K=\{(a,b):\epsilon<a,\quad 0<b,\quad a+b<\alpha\}.
$
The only closed offers at each of its points are strict offers $A_{00}=0$ and $B_{00}=2$: the small positive ordinate belongs to primary row 0, and the C gap is $(-t,\alpha-b)$; A is inside, and the section of the B tile starts at $\epsilon$. The unit translate $K+(2,0)$ has the same two labels with roles swapped. A point in either open chart has two nonparallel outgoing unit directions into the opposite chart, since its exact unit translate lies in that chart's interior. In the two out-and-back walks using those directions, vary the two return angles independently. The endpoint varies over a neighborhood of the starting point by rank two, and even walks in the two-list union preserve hue. Thus on each chart the hue is locally constant, so constant on each connected triangle, and the two constants differ.

For $h>0$ sufficiently small consider $(\epsilon+h,h/2)\in K$. The strict $A_{1,0}$-only cap of hue 2 is $P+(2,0)$, where $P=\{-t<a<\epsilon,\ \epsilon<a+b<\alpha\}$. Its closure vertices $(\epsilon+2,0)$ and $(2-t,1)$ give, respectively, a near squared norm $4-5h+7h^2/4<4$ and a far limit $Q(1+t,1)=3+3t+t^2>4$. This comparison is strict throughout $0\le\epsilon\le1/4$ for sufficiently small $h$ at the given parameter because $t\ge3/8$. Perturb into the open cap and interpolate to obtain the true unit blocker. Consequently $K$ is forced to hue 0 and $K+(2,0)$ to hue 2. The only use of this fact below is the one seed already strictly in $K+(2,0)$, and no choices anywhere else are prescribed.

## 2. The four actual motifs and their unit edges

A pair $(i,j)$ in this section denotes the physical site with **fine coordinates**
$
                 ((10i+1)/70,\ (10j+3)/70),
$
not a native tile index. Consecutive sites in each line below are at unit distance; after multiplying their displacement by 7 the norm condition is
$
                     (\Delta i)^2+\Delta i\Delta j+(\Delta j)^2=196.
$
The labels after colons are the complete raw hue lists under the three fixed stock words, and arrows indicate the order of forcing, not directed unit edges.

* **$0\le\epsilon\le4/70$.**
  $
  (17,0):02 \to (1,6):25 \to (-13,20):15 \to (3,14):14
       \to (19,8):34 \to (29,-8):34.
  $
  The first site has $K+(2,0)$ local coordinates $(31/70,3/70)$, hence is forced 2 by §1. This forces in order $5,1,4,3,4$ on the subsequent sites. There are then two unit paths from the last site:
  $
   (29,-8):34\to(15,6):04,\qquad
   (29,-8):34\to(45,-18):34\to(31,-4):03\to(15,6):04.
  $
  The first path directly forbids 4 at the terminal site, and the second forces 3 and 0 on its two intermediate sites, then forbids 0 there. Nine actual sites and nine unit edges.
* **$4/70<\epsilon\le11/70$.** A four-site unit path
  $
           (-35,35):4\to(-25,19):34\to(-9,13):35\to(7,7):5
  $
  forces $4,3,5$ in order and leaves no hue for the last site.
* **$11/70<\epsilon\le14/70$.** A four-site unit path
  $
           (-41,48):1\to(-25,42):14\to(-9,36):34\to(1,20):3
  $
  forces $1,4,3$ in order and leaves no hue for the last site.
* **$14/70<\epsilon\le1/4$.** A three-site unit path
  $
           (15,20):1\to(31,14):14\to(21,8):4
  $
  forces 1 and 4 in order and leaves no hue for the last site.

## 3. Exact verification for the full parameter intervals

There is no angle search or solver needed to replay these static motifs. For these rational sites, raw list membership can only change when $a$ or $a+b$ belongs to an integer plus $\epsilon$ (possible B sides) or an integer plus $\alpha$ (C sides); conditions involving ordinate, or the fixed A lines, are independent of $\epsilon$, and neither $b$, $a$, nor $a+b$ is an integer at any motif site. The possible $a$ residues mod 1 are $(1+10r)/70$ for $0\le r\le6$; the possible $a+b$ residues are $(4+10r)/70$. On $[0,1/4]$ they give the complete parameter-cut superset
$
                0,\ 1/70,\ 4/70,\ 11/70,\ 12/70,\ 14/70,\ 1/4.
$
For the B terms this uses those residues below $1/4$. For the C terms, the only such residue in $[1/2,5/8]$ is $41/70$, giving $\epsilon=2(41/70)-1=12/70$. Between successive cuts no listed tile side can change sign, so all strict lists and exclusions are constant there. The seven exact cuts and six exact arithmetic midpoints suffice. A tie at a cut is not identified with either neighboring geometry: all sites of the chosen motif are checked at the cut itself with their complete closed-offer exclusions.

The small companion $\texttt{plane6\_verify\_detuned\_hex\_low\_2405.py}$ performs these 13 checks using integral fine coordinates with denominator 560. The candidate native center per stock is the nearest one in each axial coordinate (grid spacing twice the axial radius). Each candidate is tested for norm $\max(|a|,|b|,|a+b|)$ strictly below or strictly above the native radius; the checker also checks axial choices have no ties at the motif sites. Thus no other closed native tile of that stock can be an offer. The sole rigid seed is separately verified in its correct actual $K+(2,0)$ chart. The checker also evaluates every exact graph edge and verifies the forcing in the displayed order. All 13 replays were independently matched in an integer-only V8 implementation of these same finite motifs. These explicit graphs are not a modular simulation; §2 gives the actual site positions and edges.

The ribbon-style constancy argument for the seed is a statement about ordinary finite walks, so at every fixed phase a finite strict witness suffices to force that seed (including a pure $A_{1,0}$ blocker). The previous C-label reduction likewise uses finite witnesses for each needed actual tile. Combine with the indicated graph. A sufficiently small common rigid motion preserves all these finite strict memberships; almost every such motion meets the conditions of a hypothetical weak selector simultaneously at every site and unit edge via reanchoring, giving the same contradiction. This also shows a small open neighborhood of the fixed phase with the same fixed-word obstruction, and with arbitrary C where the preceding finite C-label-forcing argument is used. All such statements are local in fixed phase, not uniform near $\epsilon=0$ for arbitrary C.
