# Two signed windmill squares cannot be paired

Use [the signed square strip](241663-square-strip.md) at both $p,q$ of [the signed starts](241663-component-lifts.md), with $0<d=|p-q|<1$ and a common $F_1$ component. Both squares, if present, are the $1256$ square with edges $12,15,26,56$, up to a common renaming of the arms. At each center the two complementary alternating bits are 3 and 4. Their actual defective slots, if any, lie in antipodal open sectors of width 60 according to which of 3 or 4 is missing. All other positive bits place the corresponding point in the indicated closed hue.

**Theorem.** These two squares cannot coexist at $p,q$.

This proof is independent of the width-return argument of [the one-sector theorem](one-sector-alternator-unit-gap.md). Unlike that theorem, it allows defects at **both** centers, but uses the opposite flanks and the two complementary labels. Use degrees.

## 1. A forbidden strip of bearings

Put
$$
               \theta=\arccos(d/2),\quad r=\theta-60\in(0,30),
               \qquad g=60-r=120-\theta\in(30,60).
$$
At either center no actual generic defect occurs at a bearing within $g$ of the direction **directly away** from the other center. Indeed both flanks of such a defect, at bearings $60^\circ$ to either side, would have angular distance more than $\theta$ from the direction to the other center. Both flank points would be strictly farther than one from that center. But each supports 1 and a single limiting secant of the $F_1$ component at the defect's center has opposite strict projections on the two flanks by the square-strip proof (§2, use the $12$ secant). Thus the distance to one of the flanks on this same component takes values strictly below one near the defect's center and above one at the other center. This violates nonstraddling.

## 2. Two elementary expansions

Put $p=0,\ q=(d,0)$ and let
$$
 U(t)=\arg(e_t-q)-\arccos(|e_t-q|/2),\qquad V(t)=-U(-t).
$$
Use continuous arguments through zero. The contact maps from $q-e_t$ to the circle at $p$ have actual bearings $180+U(t),180+V(t)$. They are strictly increasing, with $t-180<U(t)<t<V(t)<t+180$, as in [the one-sector theorem, §1](one-sector-alternator-unit-gap.md). We use only the following simple facts:
$$
 U(r)=r-60=-g,\quad V(r)=120-r,\quad
 U(t)>t-60\ \ (30\le t\le180).                            \tag{1}
$$
For the first value $e_r-e_{r-60}=e_\theta$ is unit from $q$. For the second $e_r-e_{120-r}=2\sin(60-r)e_{-30}$ is unit from $q$, since $2\sin(60-r)=2\sin(60+\theta)=\sqrt3\cos\theta+\sin\theta$ and $d=2\cos\theta$. The ordering selects the respective branches. For the last inequality, $e_t-e_{t-60}=e_{t+60}$ is strictly farther than one from $q$, and $t-60$ is below the argument of $e_t-q$ by less than a half-turn.

Write $J=(a,b)$ of width $L\le60$. In the ranges used below $-30\le a<b\le120$.
* If $0\le(a+b)/2\le90$, then $U(J)$ has width strictly greater than $L$. For an interval straddling zero the argument gain already exceeds $L$, and the subtracted arccosine does not increase since $b\ge|a|$. Otherwise $a\ge0$; put $c=a-U(a)\in(0,90)$. The vectors $e_t-e_{t-c}$ for $t=a,b$ have the same length and angles $t+90-c/2$ of mean strictly between 0 and 180. Thus the cosine at $b$ is smaller; the second vector is strictly farther than one from $q$. Since $b-c$ is less than a half-turn below the argument of $e_b-q$, $U(b)>b-c$.
* If $V(a)+b<180$, then $V(J)$ has width strictly greater than $L$. With $c=V(a)-a$, the vectors $e_t-e_{t+c}$ have angles $t-90+c/2$ of mean strictly between $-180$ and 0, hence the second is strictly closer than one to $q$. Thus $V(b)>b+c$ by the same contact equation (the candidate lies in $(b,b+180)$).

## 3. A longest repaired arc has to be defective

Take the maximum $L$ of the widths of the open pure bit components for **both** centers. As in [the one-hue proof](one-alternating-hue-unit-gap.md) the pure bits are the exclusive parts of the two closed bit closures. The maximum exists and is at most 60. Since the bits are complementary, the components for one label are precisely the opposite components for the other. Exchange centers, rotate the arc by an integral multiple of 60, and reflect if necessary, to obtain a longest positive arc at $q$, written $q-e_t,\ t\in I=(a,b)$, with midpoint in $[0,30]$. Call its repaired hue $h$ (3 or 4), and the other hue $h'$.

Whenever a length-$L$ arc at $q$ is actually in $F_h$, each contact image of width exceeding $L$ must contain an actual defect of hue $h$ at $p$. Indeed the whole open image misses $F_h$ by strict transverse contact with the source arc. If there were no defect, the generic bit would therefore be zero throughout that open image, impossible by maximality. Use normalized image bearings **minus 180**, so §1 forbids defects in $(-g,g)$.

If both $U(J)$ and $V(J)$ have width greater than $L$ and $|a|\le60$ for the left endpoint $a$ of $J$, this already contradicts the single sector for that missing hue. The left endpoints are separated by $2\arccos(|e_a-q|/2)\in(120,180)$. For either image with left endpoint $x$, a lift $(s,s+60)$ of its missing sector meeting that image must satisfy $x-60<s\le x+60$: the portion preceding this sector is pure zero of width at most $L$. Here it suffices to take the first sector meeting the image when proceeding from its left endpoint, counting a sector already containing that endpoint. The two required starts are therefore incompatible modulo 360.

If $I$ itself were fully in $F_h$, $U(I)$ would have width greater than $L$ by §2. But $U(b)\le U(60)<g$, since
$$
 |e_{60}-q-e_g|^2-1=2\cos(30-\theta)\bigl(2\cos(30-\theta)-\sqrt3\bigr)<0.
$$
Thus a required defect on $U(I)$ must be at or below $-g$, so $U(a)<-g=U(r)$. Hence $a<r$, giving $V(a)+b<120-r+60<180$. Both image widths exceed $L$, impossible. There is consequently an actual generic defect of hue $h$ in $I$.

## 4. The two flanks give the contradiction

The entire arcs $I\pm60$ at $q$ are in $F_{h'}$. Indeed the sector for its defects is antipodal to that for the defect in $I$, and cannot meet either shifted open interval of width at most 60. Closure gives the claim at all interior points.

Both $U(I+60)$ and $V(I-60)=-U(60-I)$ have width greater than $L$ by §2, since the relevant midpoints are in $[30,90]$. Both images therefore need a defect of hue $h'$ at $p$. By (1) the first image lies in $(-30,120)$ since $a\ge-30$; its defect has normalized angle at least $g$. The second image starts above $-90$. Its defect cannot be at or below $-g$, since the two defects would then differ by more than 60 in both directions around the circle. Thus
$$
                -U(60-b)>g,\qquad b>60-r,\qquad a>-r .
$$
The last inequality follows from $b-a\le60$. Now take $J=60-I=(60-b,60-a)$ and reflect the bearings at both sites. We have $0\le60-b<r$ and
$$
                  V(60-b)+(60-a)<120-r+60+r=180.
$$
Both contact images of this actual $h'$-arc expand by §2, with left parameter $60-b$ of absolute value less than 60. This is the same single-sector contradiction as in §3, completing the proof.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
