# Local finiteness across all large components of a hue in profile 98047

We prove finiteness across **all** components, requiring only a positive lower bound on their diameter. The issue when the components vary is an extra possible exceptional direction. For a generic extra direction a second-order transfer suffices. At angular resonance we use the exact limiting phases as transverse barriers for a sequence of approaching circles.

**Theorem.** In a fixed prepared dense-open sample for profile $98047$, write $F_a$ for a closed genuine hue, $a\in\{1,2,3\}$. Count the points $z$ which have a simple robust cycle through $a$ other than the literal triangle $456$, and for which the connected component of $F_a$ containing $z$ has diameter at least $\delta>0$. There are **only finitely many in any bounded window**, summed across all components of this hue.

In particular the nontrivial-component part of each such cycle locus is countable in the plane. An infinite sequence of different cycle sites of the indicated kind in a bounded window must have component diameters tending to zero. This includes the high own-hue arc sites selected on the bridges, but does not exclude arbitrarily small components or singleton components. This is a result on the prepared $F_a$, not on arbitrary enlargements to the original closures. We make no uniform numerical claim as the sample varies.

## 1. Angular marks

The needed local rule is: at every site counted there is a fixed hue $i\ne a$ such that whenever two adjacent locally constant angular slots on the unit circle **both omit $a$**, exactly one contains $i$. Slots are adjacent at angular difference $\kappa=\pi/3$. Here is the local rule for this profile.

The robust edges are contained in $K_5+\{46,56\}$, by the common-star exclusions and, in 98047, the [core gap](98047-core-gap-no-36.md). If a cycle edge $jk$ uses neither $a$ nor 6, the common peripheral choices from the two slots completing both $j,k$ must either use the two labels in $12345\setminus\{a,j,k\}$, or 6 and a common neighbor of $j,k$ in that two-element set in $L_6$. Each guard link is four-cycle-free, so in the latter case there is just one possible such neighbor. Use it as mark if it exists, otherwise either of the two labels. The common peripheral choice exists by true-wheel density on the common continua; adjacent slots share no label by transverse contact of unit arcs.

Absent such an edge, the only cycle to consider is $4,6,5,a,4$ with $a=1,2,3$, since $456$ was excluded. In $98047$ the link is $12,13,23,24,15$. For $a=1$ use edge 46, forcing 23. For $a=2$ use edge 56, forcing 13. For $a=3$ use edge 46, forcing 12 or 15, hence mark 1.

## 2. Aligned centers and one exceptional direction

Suppose infinitely many counted sites occur in a bounded window. Pass to a sequence with the same mark $i$, converging to a point translated to zero, with their directions from zero tending after rotation to $v=(0,1)$. The components are compact connected sets in a bounded region, since each has diameter at most one. By Hausdorff compactness pass to a common limit $C$, a compact connected subset of $F_a$ containing zero with diameter at least $\delta$. It need not equal the full component at zero. Choose a subsequence with successive norms decreasing by at least a factor two.

Take successive groups of three sites, in **increasing** order of norm within each group, denoted $p_n,q_n,y_n$. With $x_n=0$ all six forward unit secants of $x_n,p_n,q_n,y_n$ converge to $v$ by the norm ratios. Use $C$ itself at zero and the corresponding connected components at the other three points. Write $q_n-p_n=d_n v_n$, where $d_n>0,\ d_n\to0,\ v_n\to v$.

For $z=p_n,q_n$ the point $z+u$, $|u|=1$, misses $F_a$ for large $n$ uniformly on compact sets of directions avoiding
$$
       u\perp v\qquad\text{and}\qquad
       C\subseteq S(u):=\{x:|x-u|=1\}.
$$
Indeed, take a countersequence of directions tending to $u$ with $u\cdot v\ne0$. The squared distance excesses from the tested point to $0,y_n$ have opposite strict signs by alignment. Each sign then holds weakly throughout the corresponding connected set, by genuine approximation and nonstraddling. Passing to the Hausdorff limit forces **both** weak signs throughout $C$, as claimed. A nondegenerate continuum cannot be contained in two different unit circles, so the second condition contributes at most one extra direction $u_*$.

## 3. Regular sectors and the first-order interval

Put $e_j(t)=(\cos(t+j\kappa),\sin(t+j\kappa))$, indices modulo 6. Modulo $\kappa$, the forbidden parameters of §2 are $0$ and possibly one further value $\beta\in(0,\kappa)$. A regular sector is a complementary open interval. On each compact subinterval of a regular sector and for all large $n$, all six slots at both middle centers omit $a$. On dense open simultaneous charts the mark then occurs in exactly the slots of one parity. An interval having that parity in $F_i$ is called a phase interval. In a regular sector one fixed slot throughout the interval in $F_i$ suffices to give the corresponding full phase by chart density, alternation and closedness.

For clarity, the transport is as follows. For a source slot $j$ in $F_i$, transfer to the other center by the near-identity solution $s$ of
$$
              |d_n v_n+e_{j+\sigma}(s)-e_j(t)|=1,\qquad \sigma=\pm1 .
$$
This gives the target slot **$j$** in $F_i$ at $s$ provided the target slots $j+\sigma,j$ omit $a$ there. The first target slot $j+\sigma$ cannot have an open subinterval in $F_i$ by transverse unit contact; hence the mark rule on dense charts and closedness give the second slot. The equation is smooth and locally increasing in the angle transfer near zero displacement, by the implicit derivative $2\sigma\sin\kappa$ of the squared norm in the output angle. The reverse transfer uses $-d_n v_n$. No other slots need omit $a$ for these individual steps.

Taking the return with the opposite sign gives the map
$$
             P_{j,\sigma,n}(t)
               =t+d_n\frac{e_j(t)\cdot v_n}{\sigma\sin\kappa}+O(d_n^2)
$$
also after one angular derivative. For phase 0 choose the two maps with $(j,\sigma)=(0,+1),(2,-1)$; for phase 1 use $(3,-1),(5,+1)$. Throughout $(0,\kappa)$ the limiting first-order coefficients are respectively positive and negative. At $\kappa/2$ both derivatives equal 1 for either phase. Choose a small fixed interval in a regular sector sufficiently close to $\kappa/2$ to retain strict expansion, **moving it slightly aside if $\beta=\kappa/2$**. On it the two maps have signed displacements bounded above and below in absolute value by positive constant multiples of $d_n$, and derivatives at least $1+c d_n$.

Starting with any nonempty phase interval near its midpoint, use the rightward map for a midpoint left of the target and the leftward map otherwise, until reaching some sufficiently small fixed length. This works for every large $n$: the midpoint stays near the target by the displacement bound, the interval grows by at least the stated factor, and an upper derivative bound $1+O(d_n)$ keeps the stopping interval inside the fixed one. One can then propagate throughout any fixed compact subinterval in the same regular sector by overlapping successive images, since displacements there are of order $d_n$ with the indicated signs. We have a macroscopic interval of one phase $b_n$ at $p_n$ on this sector, extendible to within any fixed positive margin of its ends for all sufficiently large $n$.

## 4. Crossing a second pair of poles

For a same-sign return, use slot indices $j,j+\sigma$ twice, once with each displacement. Write $\alpha=\sigma\sin\kappa$, $A=e_j(t)$, $B=e_{j+\sigma}(t)$, $\ell=(B-A)\cdot v_n$. The one-step expansion at displacement $d_n v_n$ is
$$
      s=t+d_n c+d_n^2 f+O(d_n^3),\qquad
      c=-\ell/\alpha,\quad
      f=-\frac{1+2c B'\cdot v_n+c^2\cos\kappa}{2\alpha}.
$$
This follows by expanding the squared norm; the output second derivative at zero displacement is $2\cos\kappa$. Reversing displacement negates $c$ and keeps $f$, so the return is
$$
             Q_{j,\sigma,n}(t)=t+d_n^2(2f-c c')+O(d_n^3),
    \qquad 2f-c c'=\frac{\ell^2-\sin^2\kappa}{\alpha^3}.
$$
Indeed $A'+B'=2\alpha(B-A)$ for $\kappa=\pi/3$, and $2\alpha^2-\cos\kappa=1$. The expansions are uniform on the fixed ranges used here.

If $\beta$ exists, label the two antipodal slots there (one of them exceptional) $m,m+3$; thus $e_m(\beta)=u_*$ on choosing the index order. The slots $m+1,m+2$ and their antipodes are regular in a small neighborhood of $\beta$ in the sense needed for individual transfers: they stay away from the horizontal poles and the possible extra direction. Use $j=m+1,\sigma=+1$, or $j=m+2,\sigma=-1$, with an extra 3 on the index if needed for parity $b_n$. The limiting $\ell^2$ at $\beta$ is
$$
               (e_m(\beta)\cdot v)^2=\sin^2(\beta+m\kappa).
$$
This cannot equal $3/4$, since equality would require $\beta\equiv0\bmod\kappa$. The two choices consequently give **opposite nonzero** second-order displacements. Choose the one moving toward the other sector.

For sufficiently small fixed $\eta>0$, the chosen return moves across $(\beta-4\eta,\beta+4\eta)$ with that sign and step between positive multiples of $d_n^2$. Start with the $j$-slot interval at distances $2\eta$ to $3\eta$ from $\beta$ on the already reached side. Extend it across by union with successive return images, which overlap for large $n$. Only the two safe slots are used, even at and near $\beta$; intermediate angles differ by $O(d_n)$. On reaching the corresponding fixed interval on the far side, the $j$-slot again gives the entire phase $b_n$. The first-order maps of §3 propagate it to any fixed compact subinterval of that regular sector as well.

## 5. What can fail at the original pole

We now have phase $b_n$ near the inside of both ends of $(0,\kappa)$, to within arbitrarily small fixed margins, whether or not $\beta$ was present. Thus the phase at corresponding negative parameters just left of 0 is $1-b_n$, by reindexing modulo one slot. Pass to a subsequence with $b_n=b$ constant. For clarity denote $E_j=e_j(0)$.

Use the positive-sign return with $j=1$ for $b=1$, $j=4$ for $b=0$, **if** neither $E_j$ nor $E_{j+1}$ equals $u_*$. The pair of slots avoids the two horizontal poles $E_0,E_3$ and the possible extra direction in a small enough interval about zero. At zero $\ell\to0$, so the coefficient tends to $-1/\sin\kappa$. As in §4, overlapping return images pass the $j$-slot from $(2\eta,3\eta)$ into $(-3\eta,-2\eta)$ for a sufficiently small fixed $\eta$. The latter interval already has the opposite phase, contradicting transverse noncontact of adjacent arcs.

Consequently only these two resonances remain:
$$
 \begin{array}{c|c}
 b & u_*\\ \hline
 0 & E_4\ \text{or}\ E_5\\
 1 & E_1\ \text{or}\ E_2 .
 \end{array}
$$
In particular there is no interior $\beta$ in either remaining case. Section 3 and the closedness of $F_i$ give the following **exact** arcs at the limit center zero:
$$
    e_j(t)\in F_i
    \quad\text{if}\quad
    \begin{cases}
       0<t<\kappa &\text{and } j\equiv b\pmod2,\\
       -\kappa<t<0 &\text{and } j\equiv 1-b\pmod2 .
    \end{cases}                                                      \tag{1}
$$
Indeed for each compact subinterval of $(0,\kappa)$ the same phase holds at $p_n$ for all large $n$ in this subsequence; translate to the limit and then reindex. We do not require alternation as an extra rule at zero. In particular (1) can now be used at arbitrarily small offsets compared with the separation from any given approaching site.

## 6. Transverse barriers in the resonant cases

Take $q=q_n$ and put $D=|q|$, so $q=D(v+o(1))$. For a fixed slot $j$ and sign $\sigma=\pm1$, the transfer from zero to $q$ across slots $j,j+\sigma$ takes
$$
        t\longmapsto s=t+D c_{j,\sigma}+o(D)
                   \quad\text{for } t=O(D),
$$
where
$$
\begin{array}{c|rrrrrr}
    j&0&1&2&3&4&5\\ \hline
 c_{j,-1}&-1&-1&0&1&1&0\\
 c_{j,+1}&-1&0&1&1&0&-1
\end{array}
$$
by the linear term of §4. Equivalently, given a target offset $s=O(D)$, its unique nearby source offset is $t=s-D c_{j,\sigma}+o(D)$. Whenever the source belongs to the interior of one of the arcs (1), the target $q+e_{j+\sigma}(s)$ **misses $F_i$** by strict bracketing along the source arc: transversality persists at small displacement. The two-slot mark rule also holds in its closed implication form at arbitrary angles: if adjacent slots both miss $F_i$, one must contain $a$. Otherwise all four absences persist on an interval by closedness, contradicting the dense chart rule.

For $b=0$, at target offset $s=0$ the slots 1 and 2 both miss $F_i$: use source 0 at $D+o(D)$ and source 3 at $-D+o(D)$, respectively. But both target slots miss $F_a$ by §2, since the possible extra direction is in slots 4 or 5. This is impossible.

For $b=1$ use these two groups:
$$
\begin{array}{c|ccc|ccc}
     &\multicolumn{3}{c|}{s=-D/2}&\multicolumn{3}{c}{s=D/2}\\
 \text{target slot}&5&0&1&2&3&4\\
 \text{source slot}&4&1&2&1&2&5\\
 \text{sign of }t&-&+&-&+&-&+
\end{array}
$$
Each listed source belongs to its open arc in (1); the signs follow from the transfer table with strict margins of order $D$. Thus all six indicated targets miss $F_i$. The slot 5 of the first group and slot 4 of the second miss $F_a$ by §2 because the extra direction is in slot 1 or 2. Applying the adjacent mark rule to $5,0$ and $3,4$ gives
$$
             q+e_0(-D/2)\in F_a,\qquad
             q+e_3(D/2)\in F_a.
$$
Taking limits yields $E_0,E_3\in F_a$.

Now $C$ contains zero and is contained in the unit circle about $E_1$ or $E_2$. Thus some $z\in C$ has strictly opposite distance signs relative to one from $E_0,E_3$: choose a nonzero point sufficiently close to zero, since the tangent at zero to that circle has nonzero horizontal component. Choose $z_n$ in the component of $q_n$ tending to $z$.

Set $X=q\cdot E_0$. If $|z-E_0|>1$ and $|z-E_3|<1$, then $|q-E_3|\le1$ by nonstraddling on the component containing $q,z_n$; hence $X\le-D^2/2$. On the other hand the witness $q+e_0(-D/2)$ is farther than one from $z$, so by comparison on $C$ containing $0,z$ it is at least one from zero. This gives
$$
       0\le D^2+2q\cdot e_0(-D/2)=2X+o(D^2),
$$
a contradiction. In the opposite case $|q-E_0|\le1$ gives $X\ge D^2/2$, while comparison of the same witness on $C$ gives $0\ge 2X+o(D^2)$, again impossible. This computation uses only $q\cdot v=D+o(D)$, not a second-order alignment of the approaching sites.

Both resonances have thus been excluded. The original infinite sequence cannot exist, proving local finiteness across all components of diameter at least $\delta$.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
