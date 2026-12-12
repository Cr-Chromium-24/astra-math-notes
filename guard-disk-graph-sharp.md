# The sharp disk threshold for the projected link graph

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Let $V=B(0,R)$ be an open disk of radius $0<R\le1/2$ and $G(V)$ the [marked-apex unit graph](guard-graph-three-criterion.md): an edge is present only if at least one of its equilateral apices belongs to $V$. Then
$$
                 G(V)\text{ is three-colorable}\quad\Longleftrightarrow\quad
                 R\le R_c={\sqrt3\over2}-{1\over2}\cot40^\circ
                         \simeq0.2701486075 .
$$
The condition holds identically for arbitrary real, algebraic-plane and Borel three-colorability in the senses of the criterion. This is **not** the inradius threshold for the six-color pendant profiles: additional unit edges and literal color restrictions give stronger obstructions there. Instead it isolates exactly how much the projected guard links alone can do.

## 1. Sectors below the threshold

For any linked chord, put its endpoints at $(\pm1/2,0)$, and its marked apex at $(0,\sqrt3/2)$. In this frame the disk center is $(x,y)$ with
$$
          x^2+(y-\sqrt3/2)^2<R^2.
$$
The positive short bearing angle $\theta$ of the chord at the disk center satisfies
$$
                    \cot\theta=(x^2+y^2-1/4)/y .
$$
At fixed $y$ this is minimized at $x=0$, and $y-1/(4y)$ increases in $y>0$. Thus $\theta<2\arctan\big(1/(2(\sqrt3/2-R))\big)\le80^\circ$ when $R\le R_c$. For the other bound, substituting the circle bound on $x^2$ gives
$\cot\theta<\sqrt3+(R^2-1)/y$, increasing in $y$, and hence $\theta>2\arctan\big(1/(2(\sqrt3/2+R))\big)>40^\circ$. The last inequality follows already from $\sqrt3/2+R<1.14$ and $\tan20^\circ<0.37$.

Color nine half-open sectors of width $40^\circ$ cyclically with three colors. Equal colors have short differences below $40^\circ$ or above $80^\circ$, so this works. The nine-sector coloring itself is familiar; compare Chybowska-Sokół, Junosza-Szaniawski and Węsek, [*Coloring distance graphs on the plane*, §4](https://arxiv.org/pdf/2201.04499), for a different graph of forbidden distances on an annulus.

## 2. A finite walk above the threshold

If $R>R_c$, take a rational $p/q>2/9$ so close to $2/9$ that, writing $\theta=360^\circ p/q$,
$$
             0<\sqrt3/2-\tfrac12\cot(\theta/2)<R .
$$
At radius $1/(2\sin(\theta/2))$, take $q$ successive positive angular steps of size $\theta$. All chords are unit, and their left equilateral apices have exactly the displayed radius. The short arcs about the chosen apices have positive bearing increments $\theta$ about the origin: each such arc lies on a unit circle enclosing the origin, so its bearing increases strictly and by less than one turn. Thus $S=q$, $w=p$, and $3(6p-q)>q$. This violates the [walk criterion](guard-graph-three-criterion.md). The walk itself is not a non-three-colorable graph; necessity of the criterion uses the open link family around the walk.

## 3. A faithful triangle-free finite consequence

For example take $R=0.29$, $p=9$, $q=40$. The apex radius is between $0.2805$ and $0.2807$, and the walk test fails by $42>40$. By the criterion and compactness a finite set of algebraic sites in the open annulus
$$
                            0.71<|z|<1.29
$$
is not three-colorable even using only the marked edges. The **full** unit-distance graph induced on these same sites, retaining every additional unit edge, is four-chromatic and triangle-free. Here are direct checks of both assertions.

Every unit chord with both radii in that annulus subtends a short angle strictly between $45^\circ$ and $90^\circ$. The upper bound follows from $2(0.71)^2>1$. For the lower, at an angle of at most $45^\circ$ the squared distance is at most $a^2+b^2-\sqrt2 ab$. Its maximum on the two-radius square is at a corner by separate convexity, and is strictly below one at all four corners. Three bearings cannot have all shorter differences strictly between $45^\circ$ and $90^\circ$: either all cyclic gaps are less than $90^\circ$, impossible by summation, or one exceeds $270^\circ$, leaving insufficient room for the other two. Twelve half-open $30^\circ$ sectors colored cyclically with four colors work since equal colors have shorter difference below $30^\circ$ or above $90^\circ$.

In particular the finite consequence is localized to this annulus; no explicit list of witness vertices or bound on their number is asserted. The same triangle-free four-color conclusion holds for the whole shadow graph for $R_c<R\le0.29$, even with all unit edges restored, by monotonicity and the same sector argument.
