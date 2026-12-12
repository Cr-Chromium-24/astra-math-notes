# The two-crescent obstruction reaches the inner-lens threshold

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

Let $A=(-b,0),B=(b,0)$, with $0<b\le1/2$. In the real unit-distance graph take the **disconnected** open region
$$
 U_b=\{(x,y): (|x|-b)^2+y^2<1<(|x|+b)^2+y^2\}.
$$
Its two components are the strict crescents of the two unit disks, omitting their intersection. Let $t_0=0.3150596098\ldots$ be defined by
$$
 \sqrt{1-t_0^2}+\sqrt{1-(t_0+1/2)^2}
       =\sqrt3\,t_0+\sqrt{1-(t_0-1/2)^2}
$$
as in the [inner-lens theorem](three-hue-lens.md).

**Theorem.** If $b>t_0$, then $U_b$ cannot be three-colored. Consequently, in a six-color dense-open sample, if two points are in the same connected component of **each of three distinct closed supports separately**, their distance is at most $2t_0=0.6301192196\ldots$. The connecting sets need not be shared.

Indeed each component connection excludes the corresponding genuine color at every point of $U_b$ by the strict distance bracket. The one-hue component diameter bound gives $2b\le1$. Finite common translations into the dense open union and compactness would give an ordinary three-coloring of $U_b$.

For context, the [matching nine-cell coloring](lens-threshold-sharp.md) gives a three-coloring when $b\le t_0$, since $U_b$ is contained in the larger disk-minus-lens region there. At least three colors are needed even then: the unit arc with bearings between $-60^\circ$ and $60^\circ$ belongs to $U_b$, so the even-walk argument of that reference applies. This threshold is sharp for the open graph, not an assertion that a six-color sample realizes equality.

## 1. A reflected walk in the narrower crescents

Assume $U_b$ is three-colorable and $b>t_0$. The [one-crescent triangle motion](three-hue-crescent-diameter.md) rules this out if $2b>(\sqrt{11}-\sqrt3)/2$; it needs only three-colorability of the right crescent. Hence
$$
                              .315<b<.397 .
$$
By [§1 of the two-crescent argument](two-crescent-diameter.md), the two components $R,L$ are simply connected and active; upward edges on $R$ all have one odd charge $a$, and upward edges on $L$ one odd charge $a'$. Indeed the angle-domain argument there used only $0<2b<1$; the upward vertical edge used as a sign check may now be taken from $(.75,-.5)$ to $(.75,.5)$, which are strictly in $R$. On any closed walk,
$$
                               3|\textstyle\sum q|\le\ell .             \tag{1}
$$

Here are replacement coordinates for the reflected walk, valid over this whole range. Start at $P=(.056,-.933)$, and reach $Q,H,S$ by successively adding the unit vectors
$$
        (308,75)/317,\qquad (16,63)/65,\qquad (-208,105)/233.
$$
Write $\sigma(x,y)=(-x,y), P'=\sigma P,\ (X,Y)=S-P'$, and take
$$
       T=(u,-v)=\tfrac12(S+P')+
                  \sqrt{\frac1{X^2+Y^2}-\frac14}\,(Y,-X).
$$
The walk $P,Q,H,S,T,P'$ has all edges unit. The following open coordinate bounds follow directly by substitution and squaring, and put the first five points in $R$, the last in $L$:
$$
\begin{array}{c|c|c}
 &x&y\\\hline
 Q&(1.027,1.028)&(-.697,-.696)\\
 H&(1.273,1.274)&(.272,.273)\\
 S&(.381,.382)&(.723,.724)\\
 T&(.661,.662)&(-.237,-.236)
\end{array}
$$

To see that the last edge and its reflected reverse have the same charge, take
$$
       f=\tfrac12\sqrt{1-(.933-v)^2 z^2},\qquad g=(u-.056)z/2
                              \qquad(0\le z\le1)
$$
and move with endpoints
$$
             (f+g,-.75+(.75-v)z),\qquad (-f+g,-.75-.183z).
$$
This moves the horizontal chord symmetric about the vertical axis to $T\to P'$. By concavity and endpoint values the positive abscissa magnitudes are at least $.5+.161z,\ .5-.444z$ respectively, and bounded above by $.803,.5$. The inner squared distances are at most $.488^2+.75^2$ and $.341^2+.933^2$, both below one. The outer squared distances are at least
$$
                  (.815+.161z)^2+(.75-.514z)^2>1,\qquad
                  (.815-.444z)^2+(.75+.183z)^2>1
$$
by quadratic minimization. Thus both motions, the displayed one and its reflected reverse, are admissible and start at the same directed chord.

Append the reflected walk in its original parameter order. The two cross charges cancel, leaving $3|2a+2a'|\le10$, so $a'=-a$ by parity.

## 2. Radial sweeps without either vertical bearing

Use the [inner-lens sweeps](three-hue-lens.md) with **no bump** and with parameter $b$ in place of $t$:
$$
 e=\sqrt{1-b^2\sin^2\theta},\qquad
 r_s(\theta)=e+
 \begin{cases}
       sb|\cos\theta|&(-1\le s\le0),\\
       .30s\cos^2\theta&(0\le s\le1).
 \end{cases}
$$
For $-1<s\le1$ the whole curve except the two vertical bearings lies in $U_b$. Retain all bearings provisionally to form the increasing next-unit-chord lift $T_s$ as in that reference.

We detail the estimates required on the larger parameter range. The outer sweep has radii in $(.915,1.301)$ and absolute derivatives per radian below $.40$; the [outer-sweep checks](three-hue-square-cut.md) apply since $b<.4$ and $b>.30$. In particular the positive angular advances are between $40^\circ$ and $70^\circ$, uniformly above $60^\circ$ at $s=0$ and uniformly below it at $s=1$. For the latter use $e\ge1-.084\sin^2\theta$, giving a radius sum at bearing difference $60^\circ$ of at least $2(.916)+(.084+.30)/2>2$.

On the inner sweep the radii $r,u$ lie in $(.603,1]$, with absolute one-sided derivatives at most $b<.397$: the two derivative terms in a quadrant have opposite signs. Half-turn chords exceed one, so a positive unit root of angular advance $\delta\in(0,180^\circ)$ exists. At such a root
$$
        (ru\sin\delta)^2=r^2u^2-(r^2+u^2-1)^2/4
                             \ \ge\ .603^2-1/4 ,
$$
since the right-hand polynomial increases separately in $r,u$ on this square. The two radial derivatives of half the squared distance are positive and at most $5/6$. For example
$$
          0<u-r\cos\delta=\frac{u^2+1-r^2}{2u}
                              \le \frac{u^2+.64}{2u}\le5/6
$$
by convexity on $[.6,1]$. Thus the main term $ru\sin\delta$ exceeds the angular radial error $.397(5/6)$ at either endpoint. As in the lens proof, these signs give uniqueness of the positive root, continuity, strict increase of $T_s$ in the starting bearing, and strict decrease with $s$; both one-sided derivatives have the needed signs at corners. For the last assertion both radial derivatives are positive at the root and at least one endpoint has nonzero cosine.

On the limiting inner curve $s=-1$, the nine-step lift advances strictly more than $720^\circ$ at every starting bearing. Indeed this is proved in [§3 of the lens theorem](three-hue-lens.md) for any fixed $t_0<t<\min(b,.316)$. Increasing $t$ to $b$ strictly decreases the inner radius at every bearing. At the old unit chord the squared distance decreases strictly: interpolate the two radii under this change and use the strict positive radial derivatives whenever the distance equals one. Thus each next-angle lift increases, and so do all its iterates. By continuity and compactness the same uniform nine-step excess holds for some $s_*>-1$.

## 3. The four parameter families

On each parameter circle delete the two vertical bearings and their two preimages by $T_s$. Since advances lie strictly between zero and a half turn, the four removed bearings are distinct, alternating between verticals and preimages. They move continuously with $s$. The four remaining families over $s_*\le s\le1$ are separately path connected: the chords within $R$, those within $L$, and the two kinds crossing a vertical bearing.

The same-side chords are upward in $R$ and downward in $L$. For example at $s=0$ the curve is symmetric about both axes, and the chord with endpoints at heights $\pm .5$ on the right, reflected across the horizontal axis, is directed upward for positive bearing advance. Its negative is directed downward on the left. The orientation then persists by connectivity and absence of horizontal same-side unit chords. Hence **both** families have charge $a$, by §1. Write $c_N,c_S$ for the two crossing charges. Any orbit closing in $\ell$ steps with winding $w>0$ and avoiding the vertical bearings crosses each vertical bearing exactly $w$ times. Thus
$$
                    3|a\ell-(2a-c_N-c_S)w|\le\ell .                  \tag{2}
$$

As in [§4 of the lens theorem](three-hue-lens.md), for sufficiently large $j$ the inner sweep yields an orbit with $\ell=9j-1,\ w=2j$, and the outer sweep one with $\ell=6j+1,\ w=j$. Indeed at $s_*$ the uniform nine-step excess repeated $j$ times overcomes deletion of one step, whereas at $s=0$ each advance is below $70^\circ$. For the outer orbit use the uniform comparisons with $60^\circ$ at $s=0,1$. Continuity gives exact returns. Avoiding **both** vertical bearings is legitimate: at each prescribed bearing there is at most one parameter with that return by strict monotonicity in $s$. Any orbit hitting that bearing must use its return parameter and start among its finitely many orbit points. Exclude both finite sets of starts.

Change all signs if needed so $a\ge1$. The outer ratio $\ell/w>6$ in (2) forces the even integer $2a-c_N-c_S>6a-2$, hence at least $6a$. The inner ratio $\ell/w<9/2$ forces it strictly below $(9a+3)/2\le6a$. This contradiction proves the theorem.
