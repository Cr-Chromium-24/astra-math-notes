# Joint links and marked translated hosts at density-only base poses

AI-assisted research note, not peer reviewed. This removes the open-root hypothesis from the necessary joint-link/marked-rim test, not the assumed six-colour palette profile. Every unit edge and triangle used below is a genuine Euclidean one.

## 1. Statement

Let \(c:\mathbb R^2\to[6]\) be a weak proper measurable unit-distance colouring with an allowed palette family \(M\subseteq\binom{[6]}3\) for its equilateral unit triangles. Let \(H\) be any nonempty finite host at fixed distinct Euclidean sites \(x_1,\dots,x_m\), with only true unit edges and any selected genuine equilateral triangles (in particular all such edges and triangles can be imposed). Fix an ordered word \(\gamma\in[6]^m\) and put
\[
  a(t)=(c(x_i+t))_{i=1}^m,\qquad E=\{t:a(t)=\gamma\}.
\]
Assume \(|E|>0\). No individual phase need have open interior.

Define a finite graph \(J=J(H,\gamma,M)\). Its vertices are words \(a\in[6]^m\) that avoid \(\gamma_i\) at every coordinate, are proper on the true edges of \(H\), and satisfy \(M\) on the selected triangles of \(H\). Join \(a,b\) when \(\{\gamma_i,a_i,b_i\}\in M\) for every \(i\). This means the three colours are distinct, and hence these edges have no loops. Its **even-walk classes** are the equivalence classes under existence of a finite even-length walk (including length zero).

**Theorem.** \(J\) has a nonbipartite component. More strongly, at each Lebesgue density-one point \(t_0\) of \(E\) there is one nonbipartite component \(C(t_0)\) such that the set of translations \(t\) with \(a(t)\in C(t_0)\) has density one at **every** point \(t_0+p\), \(p\in S^1\). Consequently for any finite fixed unit displacements \(p_1,\ldots,p_s\), for almost every \(t_0\in E\) the actual words \(a(t_0+p_j)\) all lie in this same component. One can impose all edges, triangles and coincidences of the full Euclidean union \(H\cup\bigcup_j(H+p_j)\) simultaneously.

## 2. Fixed orientations for the weak laws

For a fixed bounded translation ball \(K\), the spatial integral on \(K\) of any prohibited edge-colour or triangle-colour indicator product is continuous in its global orientation: telescope the products and use local \(L^1\) translation continuity of each indicator as each vertex offset varies. These nonnegative integrals vanish for a.e. angle by the weak law, and hence for every angle. Increasing \(K\) over a countable exhaustion proves every fixed orientation's rule for a.e. common translate. Vertex order or reflection does not matter for the unordered triangle palette. In particular every fixed translated finite motif made of exact edges and triangles obeys all of its rules together for a.e. common translation.

## 3. Four steps with anchors mostly in \(E\)

Choose a density-one point \(t_0\) of \(E\). Fix \(p\in S^1\), write \(\kappa=\pi/3\) and \(R_\alpha\) for rotation by \(\alpha\). Let \(u_\pm=R_{\pm\kappa}p-p\). Both are unit, with mutual angle \(120^\circ\). For two independent uniformly chosen points \(y,y'\) in \(Q_p=B(t_0+p,\delta)\), let \(d=y'-y\). The endpoint displacement of the four unit steps with vectors
\[
 u_+,\ R_\alpha(-u_+),\ u_-,\ R_\beta(-u_-)
\]
is \(F_p(\alpha,\beta)=u_++R_\alpha(-u_+)+u_-+R_\beta(-u_-)\). At zero its derivative has columns \(-I_{90}u_+,-I_{90}u_-\), where \(I_{90}\) is rotation by \(90^\circ\), and is invertible. A local inverse therefore chooses \((\alpha,\beta)\) smoothly as a function of \(d\) alone, for \(|d|\le2\delta\) and \(\delta\) small. The angles are \(O(\delta)\). Their existence radius and the implied constant are uniform in \(p\) by rotation equivariance. Thus the four actual steps go from \(y\) to \(y'\).

For each step fix the equilateral apex branch that returns to \(t_0\) at the unperturbed walk based at \(t_0+p\); this exists by the natural adjacent \(60^\circ\) unit chord, including both reverse appearances. The actual four apex positions have the form \(b_j(y,d)=y+\psi_{p,j}(d)\). At \(d=0\), \(\psi_{p,j}(0)=-p\). The equilateral apex is affine in the edge endpoints, so these functions are smooth in \(d\), with uniform local derivative bounds by rotation equivariance. Therefore for some fixed \(D\ge1\), all four apexes lie in \(B(t_0,D\delta)\).

Let \(B_{\rm bad}=B(t_0,D\delta)\setminus E\). In variables \((y,d)\), the product uniform measure on \(Q_p\times Q_p\) has density \((\pi\delta^2)^{-2}\) on \(y,y+d\in Q_p\), and zero elsewhere. At any fixed \(d\), the map \(y\mapsto b_j(y,d)\) is a translation. Its bad area is at most \(|B_{\rm bad}|\), and the relevant \(d\) disk has area \(4\pi\delta^2\). Thus the probability that **some** apex misses \(E\) is at most
\[
 \varepsilon(\delta)=\frac{16}{\pi\delta^2}\,|B(t_0,D\delta)\setminus E|=o(1)
 \qquad(\delta\downarrow0),
\]
uniformly in the shell direction \(p\).

Let \(y_j\) be the four-step intermediate offsets (including endpoints). At any fixed \(d\) all offsets other than their common translation \(y\) are fixed, so §2 and Fubini in \((d,y)\) give the actual weak rules simultaneously for all five translated hosts \(H+y_j\) and all four equilateral triangles at each coordinate \(x_i\). Each such triangle has third vertex \(x_i+b_j\). On the event all \(b_j\) belong to \(E\), its third colour is the prescribed \(\gamma_i\) at every coordinate. Thus the words \(a(y_j)\) follow a four-step walk in \(J\), even if \(H\) was never open anywhere and even if some of these exact motif sites coincide. Coinciding spatial sites automatically have the same word entries wherever they are used.

## 4. Common class and a real edge inside it

For each even-walk class \(C\) in \(J\), write \(\mu_p(C)\) for the probability that the word at a uniform point of \(Q_p\) lies in \(C\). Their sum is at most one (some words need not be vertices of \(J\)). Independence of \(y,y'\) and §3 give
\[
   1-\varepsilon(\delta)
   \ \le\ \sum_C\mu_p(C)^2
   \ \le\ \max_C \mu_p(C).
\]
For fixed sufficiently small \(\delta\), each \(Q_p\) thus has a unique majority even class of area proportion at least \(1-\varepsilon(\delta)\), and it is the same for all \(p\). Indeed if \(|p-p'|<\delta/2\), the overlap of \(Q_p,Q_{p'}\) contains a ball of radius \(3\delta/4\). When \(2\varepsilon(\delta)<9/16\), this precludes distinct classes, since their two minority sets together have too little area to cover the overlap. Connectedness of \(S^1\) then gives one common class \(C_\delta\).

Now use an exact natural triangle with anchor \(z\), and peripheral sites \(z+p,z+R_\kappa p\). As \(z\) varies in \(B(t_0,\delta)\), each of the two peripheral words belongs to \(C_\delta\) off a set of relative area at most \(\varepsilon(\delta)\). The anchor belongs to \(E\) off a set of relative area \(o(1)\); this uses the actual density-one base word, not an arbitrary fixed exceptional \(t_0\). Their intersection has positive area for small \(\delta\), and the exact oriented triangles at every \(x_i\) are valid for a.e. such \(z\) by §2. Their two words give an edge of \(J\) inside \(C_\delta\). An even return between its ends gives an actual odd graph walk, so the connected component containing \(C_\delta\) is nonbipartite. Conversely in a connected nonbipartite graph every vertex can reach every other by an even walk, because an inserted odd closed walk changes the parity. Thus \(C_\delta\) is the whole component.

For all sufficiently small radii the area error is \(<1/8\). At consecutive radii in a dyadic decreasing sequence the classes cannot differ, because the smaller ball has a quarter the area and its majority size exceeds the larger ball's minority. Thus the same single component works in all the dyadic balls about every \(t_0+p\). Enclosing an arbitrary radius between two consecutive dyadic radii multiplies the minority estimate by at most four. Hence this component has density one at every \(t_0+p\), as claimed.

Finally fix the finite marked offsets \(p_j\) in advance. For a.e. \(t_0\in E\), each \(a(t_0+p_j)\) is the density-one word at its site (apply Lebesgue differentiation to the finite partition by words and shift its null exceptional sets). That word belongs to \(C(t_0)\). Independently §2 enforces every fixed edge and triangle of the full union at a.e. common \(t_0\); there are only finitely many marks and constraints. No simultaneous pointwise statement at uncountably many offsets is made. The assertion at **every** shell offset of a density point is about density of a measurable class, not the actual value of a representative there.

## 5. Finite obstruction criterion and scope

For any fixed actual host \(H\), at least one proper and palette-compatible ordered base word has positive translation measure (there are finitely many words and a.e. translations satisfy the fixed motif). To exclude an entire allowed profile \(M\), it is therefore sufficient to prove that **every** such candidate base word either has bipartite \(J\), or fails to give an actual marked-union filling whose slices all lie in one nonbipartite component. A single base word failure only excludes that finite pattern from positive poses, not the whole profile. This is stronger than the earlier open-host criterion: no prescribed fine phases are assumed to have open regions or be placed at hand-picked points. Nonetheless it has not yet produced a profile obstruction on a concrete host. The smallest hosts tested have not produced an additional profile exclusion. The argument applies to the [weak palette-transfer reduction](universal-six-palette-transfer.md); it does not assert independent preservation of arbitrary decorated words when moving from an unrestricted pointwise colouring to a weak one.
