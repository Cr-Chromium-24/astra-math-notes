# Galois-congruence filter for unit-distance graphs in selected real quadratic fields

**Status and scope.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Exact independent four-color theorem for a special class of labeled realizations over real quadratic fields. It is a useful arithmetic filter complementary to the valuation-menu tests. It does not establish that all high-chromatic graphs are globally rigid, or that their two real quadratic embeddings are always congruent. In particular, ordinary infinitesimal rigidity or having only finitely many congruence classes of realization does not imply the hypothesis here.

## 1. Statement

Let \(d>0\) be a squarefree integer with \(d\equiv2\) or \(3\pmod5\), and \(F=\mathbb Q(\sqrt d)\). Let \(\sigma:F\to F\) be the nonidentity Galois automorphism, \(\sigma(\sqrt d)=-\sqrt d\). A labeled unit-distance realization \(p:V\to F^2\subset\mathbb R^2\) of a simple graph \(G=(V,E)\) gives another labeled unit-distance realization \(\sigma p\) by applying \(\sigma\) coordinatewise. This is because \((p_{u,1}-p_{v,1})^2+(p_{u,2}-p_{v,2})^2=1\) is a polynomial identity over the rational numbers for every edge, and \(\sigma\) is injective.

**Theorem.** If \(p\) and \(\sigma p\) are congruent as labeled Euclidean frameworks, then \(G\) is four-colorable. Consequently:
1. Every graph of chromatic number at least five realized over \(F\) has two noncongruent labeled Euclidean realizations, namely \(p\) and \(\sigma p\).
2. If all pairwise squared distances in the specified realization are rational, then \(G\) is four-colorable.
3. If this specified realization is globally rigid in the usual real-plane sense (every other labeled realization with the same specified edge lengths is congruent), then \(G\) is four-colorable.
4. The reflection-fixed coordinate class obtained below permits an explicit coloring by a fixed \(5\times5\) word. This is a pointwise graph coloring; no measure or regularity hypothesis or valuation-level bound is needed.

The familiar rational unit-distance bipartite case occurs as one branch of the proof.

## 2. Anchor a unit edge

If there are no edges, color every vertex by the same hue. Otherwise fix a labeled edge \(s,t\), and write points as complex numbers \(z=x+iy\in F(i)\). Complex conjugation, denoted by a bar, fixes \(F\) and reverses \(i\); extend \(\sigma\) to \(F(i)\) by fixing \(i\). These automorphisms commute. The unit difference \(w=z_t-z_s\) satisfies \(w\bar w=1\).

The anchored realization
\[
z'_v=(z_v-z_s)\bar w
\]
is still over \(F(i)\), and satisfies \(z'_s=0,z'_t=1\). Also \(\sigma z'_v=(\sigma z_v-\sigma z_s)\overline{\sigma w}\), precisely the same anchoring procedure applied to the conjugate realization. Both anchoring maps are Euclidean isometries (orientation-preserving rotation and translation).

A labeled congruence between the original realizations therefore becomes one between \(z'\) and \(\sigma z'\), fixing both 0 and 1. An isometry of \(\mathbb R^2\) fixing these two distinct points is either the identity or reflection across their common line, the real axis. The same choice applies to every vertex, including those on the axis.

If identity holds, both coordinates of every \(z'_v\) are rational. The ordinary rational plane is bipartite: all rational unit differences have 2-adically integral coordinates, exactly one odd mod 2 (clear a common denominator with minimum valuation; a primitive Pythagorean equation cannot have even hypotenuse). For each coordinate choose a representative of its additive coset modulo \(\mathbb Z_2\), subtract it, and reduce mod 2. Edge increments are integral, so both coset representatives cancel. The XOR of the resulting two bits flips on every edge. This supplies two colors even when the vertex coordinates themselves have large denominators.

If reflection holds, write \(z'_v=x_v+i y_v\) with \(x_v,y_v\in F\). Then \(\sigma(x_v)=x_v,\ \sigma(y_v)=-y_v\), which gives \(x_v\in\mathbb Q,\ y_v=b_v\sqrt d\) for \(b_v\in\mathbb Q\). Thus each edge difference \((a,b)\in\mathbb Q^2\) in the coordinates \((x,b)\) satisfies
\[
a^2+d b^2=1.
\]

## 3. The mod-five anisotropy and coloring

The form \(X^2+dY^2\) is anisotropic over \(\mathbb F_5\): if \(Y\ne0\) and the form vanishes, \((X/Y)^2=-d\), but \(-d\) is 3 or 2, neither a square mod 5. If \(Y=0\), then \(X=0\).

Let \(a,b\) be rational and satisfy \(a^2+d b^2=1\). Normalize the 5-adic valuation by \(v_5(5)=1\), and suppose \(m=\min(v_5(a),v_5(b))<0\). Multiplying by \(5^{-m}\), obtain integral \(A=5^{-m}a,\ B=5^{-m}b\), at least one a unit, whose form satisfies \(A^2+dB^2=5^{-2m}\equiv0\pmod5\). This contradicts anisotropy. Thus **both edge coordinates are in \(\mathbb Z_5\)**, without any assumption on the vertex coordinates.

Choose once for all a representative of each additive coset of \(\mathbb Z_5\) in \(\mathbb Q_5\) (or only those meeting \(\mathbb Q\)). For \(q\in\mathbb Q\), let \(\rho(q)\in\mathbb F_5\) be the residue of \(q\) minus its representative. Then \(\rho(q+u)=\rho(q)+\bar u\) whenever \(u\in\mathbb Z_5\cap\mathbb Q\). Apply \(\rho\) to each of the two rational coordinates \(x_v,b_v\). Every edge maps to a difference satisfying \(X^2+dY^2=1\) in \(\mathbb F_5\). If \(d\equiv3\pmod5\), replace the second residue \(Y\) by \(2Y\), since \(2(2Y)^2=8Y^2=3Y^2\) in \(\mathbb F_5\). Both cases map to the same finite graph
\[
\Gamma=\operatorname{Cay}(\mathbb F_5^2,\{(X,Y):X^2+2Y^2=1\}).
\]

Its six nonzero steps are exactly \((1,0),(4,0),(2,1),(3,1),(2,4),(3,4)\). The following 25-letter word, indexed by \(X+5Y\) in residues \(0,\ldots,4\), is a proper four-coloring:
\[
\begin{array}{c|ccccc}
Y\backslash X&0&1&2&3&4\\\hline
0&0&1&0&1&2\\
1&2&0&1&2&3\\
2&0&1&0&1&2\\
3&2&0&1&2&3\\
4&3&0&1&3&2
\end{array}
\]
For completeness the replay in §5 checks all 25 points times six directions; all 150 directed edge checks pass. Pulling the word back gives the required proper four-coloring.

Notice that the coloring uses the special fixed-point class under the anchored reflection. It does not color the unrestricted split unit hyperbola in \(F\) from earlier valuation notes.

## 4. Congruence consequences and selectable thick fields

If all squared distances are rational, they remain unchanged under \(\sigma\). Finite labeled point configurations with identical distance matrices are congruent: after fixing one point, their Gram matrices of differences agree by polarization, yielding an isometry of their spans, extended orthogonally to the plane. The same argument applies to infinite configurations using a basis of their at-most-two-dimensional span. Thus consequence 2 follows. Global rigidity of a specified realization implies congruence with its conjugate because the conjugate preserves all specified unit lengths, proving consequence 3. These statements involve **labeled** congruence; a permutation of the vertices with no fixing of their labels is not enough unless it genuinely provides the required labeled congruence.

The earlier concrete field \(F=\mathbb Q(\sqrt{635087})\) has \(d\equiv2\pmod5\), so the theorem applies there. In the selectable thick quadratic field construction, the conditions on the radicand at 2 and at small rational primes \(p\equiv3\pmod4\) leave its nonzero class mod 5 free. Hence one can additionally impose \(d\equiv2\) or 3 mod 5 by the same CRT-and-squarefree progression argument. This restriction does not require any odd split prime above 5 to have residue size 5; here 5 is inert in \(F/\mathbb Q\). It is compatible with the earlier thickness verification. If invoking the imported Kooshi field-transfer theorem under its EL and W inputs, a hypothetical finite non-six-colorable field witness in such a field must therefore not be globally rigid and must have at least one irrational pairwise squared distance. This last conditional observation does not assert anything about a specific real-plane witness being realizable in this field. A field-equality theorem is not a universal realization theorem for individually specified graphs.

There are significant limitations. A graph can possess a locally isolated realization yet a second noncongruent isolated conjugate realization. A flexible graph likewise may satisfy the necessary failure of congruence. We have no proof that a chromatically critical unit-distance graph can be replaced by a globally rigid unit-distance graph over these quadratic fields. This result must not be used to assume such replacement.

Prior background: rational unit-distance bipartiteness is classical; the proof above includes the necessary elementary argument rather than relying on an unverified citation. The new observation here is the elementary Galois-congruence reduction to one of two rational-coordinate branches and the explicit four-hue anisotropic mod-five pullback. Field-transfer assumptions are those stated in Kooshi, `Collapse.chromaticNumber_planeOver_eq_plane_of_thick`, https://github.com/kooshi/hadwiger-nelson . No Lean artifact is claimed independently replayed.

## 5. Exact replay

[Standalone reproduction program](verify-galois-congruence-mod5-filter.js).

```js
// Node or plain modern JavaScript. All arithmetic is exact small integers.
const word=[0,1,0,1,2, 2,0,1,2,3, 0,1,0,1,2, 2,0,1,2,3, 3,0,1,3,2];
const S=[];
for(let x=0;x<5;x++)for(let y=0;y<5;y++){
  if((x*x+2*y*y)%5===0 && (x!==0 || y!==0))throw Error('isotropy');
  if((x*x+2*y*y)%5===1)S.push([x,y]);
  if((x*x+3*y*y)%5 !== (x*x+2*((2*y)%5)**2)%5)throw Error('map');
}
if(JSON.stringify(S)!==JSON.stringify([[1,0],[2,1],[2,4],[3,1],[3,4],[4,0]]))
  throw Error('steps');
let checked=0;
for(let x=0;x<5;x++)for(let y=0;y<5;y++)for(const[a,b]of S){
  if(word[x+5*y]===word[(x+a)%5+5*((y+b)%5)])throw Error('edge');
  checked++;
}
if(checked!==150)throw Error('count');
console.log({steps:S,checked});
```
