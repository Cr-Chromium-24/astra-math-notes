# Face excess at a five-way junction

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

Use the hypotheses and notation of [pentavalent rhombi](pentavalent-rhombi.md). The five incident tiles in cyclic order are denoted by
$$
       A=(q,s),\quad B=(s,r),\quad E=(r,v),\quad
       D=(v,t),\quad C=(t,q),
$$
where the pair indicates the endpoints of the two spokes of that tile. Let $k(T)$ count edges and let $d(u)$ denote junction valence. Then
$$
 \boxed{\displaystyle
       \sum_{T\ni p}(k(T)-4)
          +\sum_{u\in\{q,r,v\}}(d(u)-3)\ \ge\ 2 .}
$$
Equivalently, the number of incident pentagons plus the excess valences at the three long tips is at least two, **plus** one more if $E$ is triangular. In particular, if the five neighboring junctions are all trivalent then at least two of the five sectors are pentagons. This is a necessary local inequality in the non-strict separated class.

## 1. Angle notation and trivalence

At a trivalent junction there cannot be two long spokes. Otherwise each of the three incident tiles contains one of the two far endpoints. The two closed unit disks about those endpoints would cover a neighborhood of the junction. Any nonzero direction making nonpositive dot products with the two endpoint vectors contradicts this. Similarly two opposite long spokes are impossible at a four-way junction. At a five-way junction there cannot be three consecutive long spokes, by pentavalent rhombi. Consequently **three consecutive long spokes at any junction force valence six**.

Set $p=0$ and measure angles around its unit circle from $q$ in the direction through the outer path of $A$. We use degrees and denote angular positions by capital letters with prime marks to distinguish them from tiles. For some $0<b<60$, the angles of $r,v$ are $120+b,180+b$. In order the four flanking sectors $A,B,D,C$ have their outer arcs on the rim from $q$ to $x$, $y$ to $r$, $v$ to $w$, and $z$ to $q$; the missing-hue tiles contain the intervening closed intervals $xy,wz$. Each of these six angular spans is at most $60$. Hence
$$
     b\le x'\le60,\qquad 60+b\le y'\le x'+60,\qquad
     z'-60\le w'\le240+b,\qquad 300\le z'\le300+b .
$$
A flanking tile has four or five sides. With four it has one whole rim edge, with five it has two. A putative division of the outer path of $E$ into two edges places their joining vertex strictly between $r$ and $v$ on the rim, even if one edge has a missing-hue neighbor.

## 2. Two endpoint rules

**Rule Q.** If $d(q)=3$ and $k(A)=k(C)=4$, the same external tile contains both full arcs $qx,zq$. Then $x'+360-z'\le60$. Comparing with §1 forces
$$
                 x'=b,\quad y'=60+b,\quad
                 w'=240+b,\quad z'=300+b.
$$
Thus if also $d(r)=3$, then $B$ must be pentagonal: otherwise the spokes from $r$ to $p$ and $y$ are both long. Similarly $d(v)=3$ forces $D$ pentagonal under this rule. If $E$ is triangular and $B$ a quadrangle, the three consecutive long spokes from $r$ to $y,p,v$ force $d(r)=6$; and symmetrically for $v$.

**Rule RV.** Suppose $d(r)=d(v)=3$ and $B,D,E$ are all quadrangles. Let $h$ be the intermediate vertex on the outer path of $E$. At $r$ the one external tile contains $y,r,h$; at $v$ the one external tile contains $h,v,w$. Thus $w'-y'\le120$. As $y'\le120$ and $w'\ge240$, equality is necessary:
$$
            x'=60,\qquad y'=120,\qquad h'=180,\qquad
            w'=240,\qquad z'=300.
$$
If $d(q)=3$, **both** $A,C$ must now be pentagons, to avoid two long spokes at $q$. If both are quadrangles instead, $x,p,z$ give three consecutive long spokes at $q$, and $d(q)=6$.

## 3. Proof of the inequality

If $E$ is triangular, both $r,v$ are at least four-valent, because each has long spokes to the other one and to $p$. To miss the claimed bound we would need $d(r)=d(v)=4,\ d(q)=3$ and all flanking tiles quadrangular. Rule Q instead gives $d(r)=d(v)=6$.

Now suppose $k(E)\ge4$. If at least two long tips are nontrivalent, or there are at least two pentagons, or there is one of each, we are done. With all three long tips trivalent and at most one pentagon, Rule Q first forces at least one pentagon among $A,C$, since otherwise $B,D$ would both be pentagons. But then $B,D,E$ are quadrangles, so Rule RV forces both $A,C$ pentagonal, again a contradiction. It remains to check no pentagons and just one nontrivalent long tip. If that tip is $q$, Rule RV gives valence six; otherwise Rule Q forces both $r,v$ nontrivalent. This completes the proof.

The inequality does not exclude all five-way junctions. The two endpoint rules record additional forced metric equalities useful in studying a broader neighborhood.
