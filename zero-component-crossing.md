# Crossing by a zero component, without finite overlap

Working mathematical manuscript. Hand proof, not peer reviewed.

A continuum here is a nonempty compact connected metric space. Singletons are allowed.

**Crossing lemma.** Let \(f\) be continuous and real valued on a continuum \(K\), taking both strict signs. There is a connected component \(D\) of \(f^{-1}(0)\) with the following property. In every relatively open neighborhood of \(D\) in \(K\), a subcontinuum containing \(D\) has points of both strict signs.

In particular this does not assume local connectedness of \(K\), a finite zero set, or paths to a selected zero.

## 1. Proof

Put \(A=\{f\ge0\}\) and \(B=\{f\le0\}\). Recall two compactness facts:

* For a compact metric space, the equivalence relation of being in the same connected component is closed, since a sequence of continua containing converging pairs has a subsequential Hausdorff limit containing the limiting pair, still connected. The component space is compact Hausdorff and zero-dimensional: distinct components are separated by clopen sets since components and quasicomponents agree for compact Hausdorff spaces. These saturated clopen sets separate points on the quotient and give a base by compactness.
* If a continuum \(L\) meets an open set \(U\) and has a point outside its closure, every component of \(L\cap\overline U\) meeting \(U\) meets \(\partial U\). Otherwise a clopen neighborhood of that component in the compact intersection missing the boundary would disconnect \(L\).

Say an \(A\)-component is effective if it contains a point with \(f>0\), and analogously for \(B\) using \(f<0\). Suppose the crossing lemma fails. For each zero component \(D\) choose an open neighborhood \(U\) in which no subcontinuum containing \(D\) meets both signs.

No two effective components of opposite types can meet. Otherwise they meet at a zero and both contain its entire zero component \(D\). Within a smaller open neighborhood \(V\) of \(D\) with closure in \(U\), omit a strict-sign point in each component even from \(\overline V\). Apply the second fact to the two components with \(V\): in each, the component of the closed intersection containing \(D\) reaches \(\partial V\). It therefore contains some point outside \(D\), and so a point of its own strict sign, by maximality of \(D\) in the zero set. Their union contradicts the choice of \(U\).

Every point belongs to an effective component. It suffices to check a zero component \(D\). Again choose \(V\) with closure in \(U\), omitting a nonzero point from the closure. In \(K\cap\overline V\) the component containing \(D\) reaches \(\partial V\), hence takes at least one strict sign and by the choice of \(U\) only one. This puts all of \(D\) into an effective component.

The effective components thus partition \(K\). Their equivalence relation is closed: it is the union of the component relations of \(A,B\), both closed by the first fact. Indeed any noneffective component of either closed set lies in one zero component and thus wholly in a piece of the partition. The quotient \(Q\) is compact Hausdorff (closed equivalence relation on a compact Hausdorff space) and connected. It has at least two points since the signs differ.

For positive integers \(n\) take the compact subset of the component space of \(A\) consisting of components meeting \(\{f\ge1/n\}\). It is compact as the image of that closed set. Its natural map into \(Q\) is continuous by the quotient property and is injective, since the indicated components are effective and distinct. Its image in \(Q\) is therefore compact, closed and zero-dimensional. Do the same with \(B\) and \(\{f\le-1/n\}\). These countably many closed zero-dimensional sets cover \(Q\).

A closed zero-dimensional subset of a nondegenerate connected compact Hausdorff space has empty interior: otherwise a nonempty relative clopen subset contained in the interior and avoiding a fixed other point is clopen in the whole space. Thus the cover contradicts the Baire property of the compact Hausdorff space \(Q\). This proves the lemma.

## 2. Binary application

Let \(K\subset F_c\cup F_d\) be a continuum in two closed hues of a dense-open unit-distance sample. Fix \(w\in F_c\cap F_d\), and suppose \(K\) has points at distances strictly below and above one from \(w\). Call a point of \(F_c\cap F_d\) a double. Apply §1 to \(f(z)=|z-w|-1\).

The resulting zero component \(D\) contains a double. Otherwise it has just one hue by connectedness, and the same hue covers a neighborhood in \(K\) by compactness. A connected set there meeting both strict signs would contradict nonstraddling against \(w\).

Consequently it is impossible that **every double \(z\) of \(K\) unit from \(w\)** has a neighborhood in which all connected subsets of \(K\) through \(z\) lie, off \(z\), on one fixed strict side of \(\Gamma_w\) (the side may depend on \(z\)). Indeed a nondegenerate \(D\) through such a \(z\) would supply small nondegenerate zero continua through \(z\) by the second compactness fact. With \(D=\{z\}\), the crossing lemma itself contradicts the strict-side property.

This replaces the finite-overlap step of [the rectangle argument, §3](two-shared-wall-closure.md) whenever its local strict-side conclusion holds. No restriction on the number or accumulation of other doubles is needed.
