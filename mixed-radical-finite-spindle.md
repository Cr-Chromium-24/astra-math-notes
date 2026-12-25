# An explicit finite four-chromatic mixed-radical unit-distance graph via a lifted Moser spindle

**Status.** AI-assisted working manuscript, independently cross-checked on 26 December 2026 (Beijing time); not peer reviewed.

**Statement.** There is a concrete finite planar unit-distance graph with \(5084\) vertices and \(11032\) selected edges, all vertices in \(\frac1{114}\mathbb Z\times(\frac{\sqrt2}{114}\mathbb Z+\frac{\sqrt3}{114}\mathbb Z)\), whose ordinary chromatic number is exactly four. Its selected edge set is not required to be induced; including additional actual unit-distance pairs preserves the conclusion. We claim neither minimality nor a new whole-plane lower bound. This is an explicit finite witness for the [four-chromatic mixed-radical theorem](mixed-radical-two-three-exact-four.md) (and hence for \(\chi(\mathbb Q\times\mathbb R)\ge4\)) that does not rely on infinite-group compactness, SAT, or the ordinary Cayley three-color character criterion.

In the companion self-contained generator \(\texttt{verify-mixed-radical-finite-spindle.js}\), \(\texttt{node filename.js --json}\) emits the complete vertex and selected edge index arrays. Default execution prints the exact replay summary. The proof is below. The [independent all-BigInt replay](independent-mixed-radical-finite-spindle-replay.js) reproduces the exact same canonical vertex and selected-edge sets. It also enumerates all 34 signed integer 114-unit displacements (pure type 2 or 3 by irrationality of √6, each coefficient bounded by 114); exact dictionary lookup counts all 18,082 induced unit edges, including 7,050 incidental edges, and verifies the four-coloring on all of them. The generator checks **every** selected norm, not just the template vectors. This graph is intentionally a checked finite lifting certificate rather than an attempt to minimize order.

## 1. Exact coordinates and unit steps

Represent a vertex by an integer triple \((x,b,c)\), embedded as
\[
             (x,\ b\sqrt2+c\sqrt3)/114.
\]
This is injective: equality of two embedded points gives equality of their \(x\)'s; a rational relation between \(\sqrt2\) and \(\sqrt3\) can only be the zero relation because \(\sqrt{2/3}\notin\mathbb Q\). A selected displacement \((x,b,c)\) is an actual unit step whenever
\[
             bc=0,\qquad x^2+2b^2+3c^2=114^2.
\]
The verifier checks both conditions exactly with integers. The first condition ensures there is no unaccounted irrational cross term.

Define the following three unit steps, all of type 3:
\[
       h=(114,0,0),\qquad
       w=(78,0,48),\qquad
       \bar w=(78,0,-48).
\]
For each \(s=(a,0,c)\) among these, put
\[
        t_s=((a-3c)/2,0,(a+c)/2).
\]
These are integer triples and implement planar rotation by \(60^\circ\). Both \(t_s\) and \(s-t_s\) are unit steps, either by the rotation or by the exact norm check.

## 2. Triangle ladders synchronize a proper three-coloring

Work with hypothetical proper labels in \(\mathbb Z/3\). For a base vertex \(p\) and \(s\) as above, include the seven ladder vertices \(p+n s\) for \(n=0,1,2,3\), and \(p+n s+t_s\) for \(n=0,1,2\). Include the three edges of each triangle
\[
       \{p+ns,\ p+(n+1)s,\ p+ns+t_s\}\qquad(n=0,1,2)
\]
and of
\[
       \{p+(n+1)s,\ p+ns+t_s,\ p+(n+1)s+t_s\}
                      \qquad(n=0,1).
\]
All edges are units. These triangles extend a unique three-color sequence along the base line:
\[
       c(p+ns)=c(p)+n\varepsilon_s(p)\pmod3
                         \quad(n=0,1,2,3),\qquad
       \varepsilon_s(p)\in\{1,-1\}.
\]
Indeed the first triangle uses distinct colors; the second shares two of its colors and forces \(p+s+t_s\) to have \(p\)'s color. The third triangle determines \(p+2s\)'s remaining color, and repeating once gives \(c(p+3s)=c(p)\). This proves the claimed sequence without presuming a particular order of the three labels.

Suppose \(P_0,E_0\) is a finite connected base graph of selected unit edges, and ladders are attached for each of our three \(s\)'s at each \(p\in P_0\). For every base edge \(p q\) also include the edges \(p+n s, q+n s\) for \(n=1,2\), which are units by translation. Then \(\varepsilon_s(p)=\varepsilon_s(q)\). Otherwise the two color sequences \(c(p)+n\varepsilon_s(p)\) and \(c(q)+n\varepsilon_s(q)\) agree for some \(n\in\{0,1,2\}\), because their difference has nonzero increment modulo3. This violates one of the original or translated edges. Since the base graph is connected, for each fixed \(s\) its orientation increment has a common value \(\varepsilon_s\) across all base vertices.

The base graph will also contain the closed unit walk
\[
                 19w+19\bar w-26h=0.                        \tag{1}
\]
It can be taken in any order of these 64 steps (the generator interleaves them so that coordinates remain small). Each orientation increment is common, and the sum of the color increments around this walk is zero. Thus
\[
                 \varepsilon_w+\varepsilon_{\bar w}
                      =2\varepsilon_h\pmod3.
\]
Each increment is \(1\) or \(-1\). The only possibility is that all three are equal, say to \(\varepsilon\in\{1,-1\}\). This is checked directly from the possible integer sums \(-2,0,2\).

## 3. The two finite translation gadgets

A **horizontal path** for displacement \((m,0,0)\) with \(m\in6\mathbb Z\) is any sequence of \(k_1\) signed \(h\)-steps and \(k_2\) signed pairs \(w,\bar w\) where
\[
             114k_1+156k_2=m
        \quad\Longleftrightarrow\quad19k_1+26k_2=m/6.        \tag{2}
\]
The integers exist since \(\gcd(19,26)=1\). A negative multiplicity means taking the indicated step in the negative direction. All path vertices and edges will belong to the base graph. The generator finds coefficients of small absolute total word length by a bounded search and checks the equation and exact endpoint for every requested path. No completeness of that bounded search beyond these explicitly checked requests is needed.

By the synchronized ladder increments and (2), the color difference along the path is
\[
              (k_1+2k_2)\varepsilon=(m/6)\varepsilon\pmod3.
                                                               \tag{3}
\]
Hence horizontal displacements by a multiple of \(18\) preserve color, while displacements congruent to \(6\) or \(12\bmod18\) change color. Note that these are consequences of the inserted unit paths and ladders, not assumptions of translation-invariant color.

A **vertical period gadget** joins \(p\) to \(q=p+(0,\pm36,0)\). Attach a horizontal path from \(q\) to \(q+(102,0,0)\) and a second from \(q\) to \(q-(102,0,0)\). Include the unit edges from \(p\) to those two endpoints, since
\[
               102^2+2\cdot36^2=12996=114^2.
\]
Equation (3) says that the two endpoints have the two colors different from \(q\)'s (because \(102/6=17\equiv2\bmod3\)). The two unit edges therefore force \(c(p)=c(q)\). Multiple vertical shifts by \((0,36,0)\) can be made by chaining such gadgets. This argument also proves the claimed equality for the negative shift, using the same norm and two horizontal paths.

In particular we can move the endpoint of an actual unit edge by any combination of horizontal \(18\)-steps and vertical \(36\)-steps, using these gadgets, and preserve its color.

## 4. A seven-vertex shadow with two diamonds

Consider the following seven integer pairs modulo 9, labeled \(0\) through \(6\):
\[
         (4,0),(3,1),(2,2),(3,3),(7,7),(5,8),(8,8).
\]
The explicit lifted representatives \((i,j)\) chosen for them are
\[
         (4,0),(30,1),(11,20),(30,39),(52,34),(23,-19),(71,53).
\]
Define the corresponding seven **roots** to be \((2i,4j,0)\) in the integer triple coordinates. All are distinct and the stated lifts have exactly the prescribed residues modulo9.

The actual edges used to realize the shadow relations have the form \((2a,4b,0)\) with
\[
                      a^2+8b^2=57^2.
\]
The following table lists all shadow relations, the actual step (if any), and the differences between its resulting endpoint and the desired lifted endpoint, in the scaled integer triple coordinates:
\[
\begin{array}{c|r r|r r}
(u,v)&a&b&\Delta x&\Delta b_2\\ \hline
(0,2)&7&20&0&0\\
(0,1)&-19&19&90&-72\\
(0,5)&19&-19&0&0\\
(1,2)&-19&19&0&0\\
(1,5)&-7&-20&0&0\\
(2,4)&41&14&0&0\\
(2,3)&19&19&0&0\\
(3,6)&41&14&0&0\\
(3,4)&-41&-14&126&36\\
(4,6)&19&19&0&0\\
(5,6)&\text{virtual}&\text{virtual}&96&288
\end{array}
\]
For each of the first ten rows, insert the actual unit edge from root \(u\) with displacement \((2a,4b,0)\). Then take a horizontal path for \(\Delta x\), and a chain of vertical period gadgets for \(\Delta b_2\), ending at root \(v\). Every indicated horizontal correction is divisible by18 and every vertical correction is divisible by36. Thus the corrections preserve color, and the actual unit edge forces the two roots to bear different labels.

The last row uses no asserted actual edge between the roots. Instead start directly at root 5 and insert the horizontal path of displacement96 and the vertical chain of displacement288. Here \(96/6\equiv1\bmod3\) and \(288/36=8\). By (3) and the vertical equality property, this also forces different colors at roots 5 and 6.

The eleven forced color differences are precisely the edges of two diamonds joined to give the usual abstract Moser-spindle obstruction. The first diamond has vertices \(0,1,2,5\) and common edge \(0,1\), so roots 2 and 5 must have identical colors. The second has vertices \(2,3,4,6\) and common edge \(3,4\), so roots 2 and 6 must have identical colors. But the final row forces roots 5 and 6 to be different. This is impossible in three colors. No numerical coloring search is used in this argument; the shadow is simply the listed finite pattern.

## 5. Assemble the graph and replay

The base graph consists of the seven roots, the actual edges and correction gadgets for the eleven rows in §4, and the 64-step closed walk (1) attached to root 0. Each correction is connected to its endpoints as a unit-edge path or connected vertical equality gadget. The shadow graph is connected, so the base graph is connected; the verifier separately checks this by an elementary graph traversal. All base coordinates are integers. Then attach the ladders and translated base edges specified in §2 to this entire base graph.

The graph's finite construction now meets all the synchronization hypotheses used in §§2--4. In a hypothetical proper three-coloring, all the deductions apply to the actual selected unit edges. The two diamonds and final relation yield a contradiction. Its chromatic number is at most four by the explicit four-coloring of the whole mixed-radical domain in the companion theorem. It is therefore exactly four.

Canonical duplicate integer triples, and duplicate unordered selected edges, are identified when generating the graph. Injectivity of the embedding was proved in §1, and every norm is rechecked in exact integer arithmetic after assembly. Deterministic replay gives:
* Base graph vertices: 368; base selected unit edges: 384.
* Final vertices: **5084**; final selected unit edges: **11032**.
* Maxima of the absolute integer coordinate entries: \((670,212,207)\).
* Distinct roots: seven; embedding injective; every selected edge: exact unit.

An incidental unit edge not in the selected edge list cannot invalidate the lower bound, and the full-domain four-coloring is proper on such edges as well.

This is a finite explicit certificate for the mixed-radical result, not a claim that the ordinary plane needs additional colors.
