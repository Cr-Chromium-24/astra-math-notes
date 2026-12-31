# Cold1 review: simple actual ternary residues at mixed surplus at most three

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Verdict: PASS, in the stated scope.** Independent mathematical review and finite replay of the January 1, 2027 frozen manuscripts `simple-ternary-mixed-surplus-three-pencil-exchange-and-double-pivot-closure.md` (main) and `hereditary-mixed-surplus-three-forces-two-disjoint-short-ternary-circuits-in-one-three-flat.md` (HC). No correction to the frozen main proof is required. A shorter independent verification of its key common-support claim is given below. The new conclusion is an order-dividing-three character with rationally independent actual zero marks on the old flat. It is not an assertion of a scalar extension across every quartet.

## 1. Ground sets, packing and single exchanges

All reductions are in the fixed true space V=H/3H; its dimension equals the rational rank r because H is a finitely generated torsion-free abelian group. The hereditary inequality gives Edmonds' partition criterion for the rational matroid, the actual ternary matroid and the uniform rank-m matroid. For |X|<m the uniform bound alone suffices. Total rank equals |F|, so the partition saturates both bases and the m spares. With the rational basis B split off, A spans V and has nullity m. Now only this partition property is needed. Every y in A has at least two nonzero rational B coordinates: otherwise y would be proportional over the rationals to one of the unit axes, forcing equality up to sign. If a near-character is nonzero on B coordinate b with y_b≠0, y is independent of all the zero B marks. If y itself is nonzero the zero set is a subset of B anyway.

Exchanging y for b uses y_b≠0 only in Q; it is valid even if the B matrix is singular modulo 3. In old coordinates z−(z_b/y_b)y has b coordinate zero, so the new coefficient of y in z is z_b/y_b. On the ternary side, each exchange used has A−y already spanning the actual V: deletion of the first marked coordinate in the two saturated blockers preserves rank (also checked below); each triangle-mark deletion leaves four pencil points and a quotient basis. The new A has unchanged size and nullity. H and its reduction never change, since both partitions use the same complete F. Contradiction is to the absence of *any* successful character on F, invariant under every such exchange; there is no assumption that B remains ternarily independent.

## 2. Blocker classification, substitutions and sign slices

I reconstructed the finite classification independently, using full invertible matrices for the equivalence check. For a minimal blocker S let its complete dependency row space have dimension s≤3, and take U a row basis. Characters evaluate as exactly the orthogonal space to U, because they extend from span(v(S)). Thus the columns of U have no zero signed sum, but acquire one after any single deletion (the formerly relaxed coordinate then necessarily has value zero). A zero column cannot belong to a minimal system; proportional nonzero columns cannot either, as two signs on one line already realize each value on it. Exhaust all masks of the at most 13 projective points in F3^s, testing rank and signed sums. Equivalence to the four input representatives is checked by full finite set equality, not by matching orbit counts. Counts: 1, 1, 234, 78. The two latter representatives' primal models are checked by column rank and exact orthogonality to all dependency rows, including their independence. This reproduces the classification interface from `two-disjoint-ternary-bases-complete-loop-free-surplus-three-and-all-surplus-two.md` §6 without relying on its two-ternary-bases hypothesis. The earlier Gram-specialization manuscript uses the same finite table; no specialization of a Gram ring is needed here.

For the six/seven cases the blocker uses all three dependencies, so all remaining A slots are independent modulo its span. Independent free signs show that the annihilator of near-characters lies in that span, and agrees there with the computed local one. Deleting the first point gives respectively two and four near-characters there. The projective annihilators are exactly {001,120,121,122} and {0001,0120,0121,0122}. Substitution generates a full pencil exactly for 120/121 and 0120/0122 respectively; the four specific pencils, including normalization of 220 or 0220, were independently verified. With no one-coordinate pivot every true B support slot must lie in that annihilator. Simplicity of all indexed F forbids the y direction in B and forbids repeating the one remaining non-producing direction. Since the support size is at least two, at least one actual exchange creates the pencil.

For the absolute pencil its kernel-nullity contribution is two; with m=2 all other slots split off, leaving just the near-annihilator line of the omitted pencil point z. With m=3 the quotient T modulo the pencil plane P has one relation, lifting with right side p in P. After sign normalizations and fixing a pencil functional ν whose only marked zero is z, the remaining condition on its support I is a sign sum with target ν(p). For k=|I|≥4 weights 1,2,3 of the negative coordinates realize all targets, each strictly between 0 and k. Permuting a fixed interior-weight tuple yields every coordinate-difference direction, hence affords the entire affine sum hyperplane; for k=3 the same works for nonzero target, and for k=2 for zero target. For k=1 the feasible nonzero target's slice has the required affine dimension zero. Off-I signs are independent, so differences of extensions span the full annihilator of P. We are free to take ν(p) nonzero for k=3,p≠0 or k=1 (p cannot be zero in this loop-free case), zero for k=2, and arbitrary for k≥4. Each admissible ν kills exactly one marked pencil point. Thus on failure only k=3,p=0 remains. There is no missing k=0 relation, since the pencil's own dependencies have already been quotiented out.

The three exceptional marks I span an actual ternary plane Q complementary to P in their combined span: the three-term dependency lifts to true zero in V, and any two form a basis modulo P. They occupy three of its four points, with missing line L. All remaining T marks are basis vectors modulo P⊕Q. On Q the simultaneous three nonzero values specify a functional up to nonzero scaling with kernel L; on P the fixed projective functional killing z is separately scalable. Free-slot evaluations vary independently. Consequently the common near-annihilator is exactly ⟨v(z)⟩⊕L; every true support slot of z lies there on failure.

## 3. Shared-support rigidity and a rational determinant

Fix q in I, z in the pencil and b in both true supports. Exchange q for b. The surviving T−q is a basis of V/P. Applying the preceding pencil analysis to the exchanged partition forces a new homogeneous triangle, necessarily of the form b,u,w with u,w in T−q. Write Q′ for its span and L′ for its missing point. The new rational coefficient of q in z is z_b/q_b≠0, so v(q) belongs to ⟨v(z)⟩⊕L′. In the fixed quotient basis T−q, the support of v(q) modulo P consists of exactly the two slots I−q. Its quotient belongs to the span of u,w, implying {u,w}=I−q by basis uniqueness. Their *actual* vectors now give Q′=Q, not just equality in the quotient. Disjointness from P forces v(q)∈L′, so b must be the original missing point L.

Shorter independent derivation: from the *old* near-annihilator, v(b)∈⟨v(z)⟩⊕L and simplicity excludes v(b)∈⟨v(z)⟩. Its quotient is therefore a nonzero point on the image of L. This fourth point of the original triangle has both coordinates nonzero in the basis I−q of Q, hence has exactly those two support slots in the quotient basis T−q. The exchanged homogeneous triangle then identifies {u,w}=I−q immediately. Thus v(b)∈Q and also lies in ⟨v(z)⟩⊕L, whose intersection with Q is L. Simplicity gives **at most one actual common B slot**, not just one projective image with possible multiplicities. This argument also shows why allowing a nonhomogeneous exchanged relation would be invalid. The Python replay below enumerates all 4×3 choices of z,q with one free basis coordinate, every projective b in the old near-annihilator permitted by simplicity, and every candidate replacement triangle and its missing point. It returns exactly L in every one of the 12 cases. The arbitrary number of free coordinates is covered by independence in the quotient basis, not by extrapolating the replay.

For the two-zero family fix q. The action on Q has kernel ⟨v(q)⟩, on P it is any nonzero functional, and on off-I coordinates it takes arbitrary independent signs. By varying each factor separately, the annihilator of the whole family is exactly ⟨v(q)⟩. In particular any b_q in the genuine nonempty P_q, not parallel to q by simplicity, is live for at least one character. Fix that character; it determines its pencil zero z. All b in P_z are live *for this same character*: they have nonzero L component since they cannot be proportional to z, while the phase kills z and is nonzero on L. With |P_z|≥2 and at most one overlap, choose b_z in P_z outside P_q. The true rational minor on ordered columns (b_z,b_q) and rows (z,q) is upper triangular, with entries z_(b_z), q_(b_q) on the diagonal and zero in the lower-left. Both diagonal entries are nonzero; no claim about the determinant follows solely from two live columns. Projection kills every zero B mark and is injective on the rational span of the two exceptional A rows. Therefore all actual zeros are rationally independent. This finishes the main theorem for the exact hereditary or equivalent mixed-packing scope.

## 4. HC, quartet implications and exclusions

I also checked the weaker HC conclusion, including its nonsimple cases. A circuit-free cap of five points in PG(2,3) would meet every line through one of the five in exactly two chosen points, violating parity on the four lines through an outside point. Thus there are at most four. In the six-blocker case under absence of a B circuit, the six distinct annihilator planes use all six pairs of four B slots. Each corresponding true unit in their two-slot rational span forces the inner product of that pair rational. The invertible rational Gram matrix of two distinct axes then puts a third axis rationally in their span, contradicting B-independence. The seven-blocker has four concurrent annihilator lines inside the same rank-three K for its first four slots and the A triangle 2,3,4 is in K. The cap bound rules out two B slots on all four lines; the same bound applies to the exceptional family in P⊕L. The shorter cases use either a pencil and two B marks on a single line, or two true loops. In the exactly-one-loop case with no other short circuit, each extra sign form has support at least three; the zero probabilities obey p_(k+1)=(1−p_k)/2, hence p_k≤3/8 there, with equality only at four. For two support-four forms their zero sets intersect when they share at most two positions (two remaining signs realize any target), three (choose both partial sums nonzero), or all four except for a single relative sign flip, up to negation. That exceptional flip itself makes a forbidden three-slot relation. Thus more than a quarter of cube points are feasible. A codimension-two subspace contains at most a quarter of the cube by pivot-coordinate projection, so the common annihilator has dimension at most one and cannot contain both support slots without a short circuit. These checks confirm HC's disjoint-short-circuit necessary condition; it is not a sufficient obstruction.

I read the exact quartet interfaces in `density-five-fullspan-residual-modthree-quartet-or-two-deletion-scalar-structure.md` §§2–3, `rank-one-quartet-complete-affine-obstruction-types-and-torsion-collapse.md` (statement and application), and `rank-one-quartet-cyclic-lift-and-two-cut-zero-winding-extension.md` §§1–3. For inclusion-minimal non-W D of size 2R+5 and an inclusion-maximal nonspanning ambient m3=3 flat F, these give |F|=2r+3, r=R−1, the hereditary bound on F, a scalar core, and rank-one Γ=G/H with every outsider triple generating Γ and dim Γ/3Γ=1. The absence of 3-torsion implies H∩3G=3H directly, so ranks on old subsets computed in G/3G agree with their ranks in H/3H. Apply the new theorem to one *simple* eligible F. Its actual order-three phase has noncentral values exactly at its zeros and their signed lifts are all zero. All true bad relations are therefore zero-old-winding, and its bad subgroup has intrinsic parity by rational independence. No binary character on all G is needed.

Independently, the established scalar core on F extends as a circle character to G; a solvable actual affine quartet would already give scalar D and hence W. Thus under non-W one may use the reviewed classification for *some* obstructing offsets, not assume every actual offset obstructs. Possible quotient types: Z with positive speeds (1,1,1,n), n≥1, or (1,1,2,n), n≥2 and n not 3 modulo 6; or Z⊕Z/2 with two pairs of height-one marks. For (1,1,1,n≥2) and (1,1,2,n≥4), the reviewed winding extension uses the separate zero-old-winding W phase just obtained and gives W irrespective of scalar offset. Whenever every height is nonzero modulo three, extend χ over G/3G and shift by t times primitive height: precisely four zero incidences among three shifts, so some shift has at most one outside zero; its nonzero rational height keeps it independent of the old zeros. This gives P in particular for 1111, 1122 and the torsion pair case, and also any overlapping nonzero-mod-three large speeds. Neither every large-speed case being P nor a full scalar character follows. Therefore every eligible F of a surviving minimum has a loop or a repeated projective residue, *as well as* HC's disjoint circuits; the two conditions are necessary, not sufficient. Nothing here solves nonsimple arbitrary flats, all density-five minima, or whole-plane six-colorability. The asserted outer classification and structural theorems remain inherited dependencies; the finite checker is a proof asset for the new local algebra, not a reproof of those external inputs.

## 5. Independently runnable finite checker

Python 3, standard library only. The finite model contains one free slot to test actual coordinate separation; §3 above proves the unbounded-rank claim.

```python
from itertools import product, combinations
from functools import lru_cache

def vecs(d): return list(product(range(3),repeat=d))
def scale(x,a): return tuple(a*u%3 for u in x)
def plus(x,y):return tuple((u+v)%3 for u,v in zip(x,y))
def dot(x,y): return sum(u*v for u,v in zip(x,y))%3
def norm(x):
    a=next((u for u in x if u),0)
    return scale(x,a)
def prs(d):return [x for x in vecs(d) if any(x) and x==norm(x)]
def rk(A):
    rows=[list(x) for x in A]
    if not rows:return 0
    r=0
    for c in range(len(rows[0])):
        h=next((i for i in range(r,len(rows)) if rows[i][c]),None)
        if h is None:continue
        rows[r],rows[h]=rows[h],rows[r]
        rows[r]=list(scale(rows[r],rows[r][c]))
        for i in range(r+1,len(rows)):
            rows[i]=list(plus(rows[i],scale(rows[r],-rows[i][c])))
        r+=1
    return r
def sp(A):return {norm(x) for x in vecs(len(A[0])) if any(x) and rk(A+[x])==rk(A)}
def seq(S):return [tuple(map(int,w)) for w in S.split()]
def st(x):return ''.join(map(str,x))
def bundle(A):return {st(x) for x in A}

# Classify the dual relation columns, using full GL rather than a generators' BFS.
def classify(d,models):
    P=prs(d); V=vecs(d); N=len(P); Z=(0,)*d
    @lru_cache(None)
    def sums(M):
        if not M:return {Z}
        t=M&-M
        v=P[t.bit_length()-1]
        return {plus(w,scale(v,s)) for w in sums(M^t) for s in (1,2)}
    blocks=set()
    for m in range(1,1<<N):
        if Z in sums(m):continue
        js=[j for j in range(N) if m>>j&1]
        if rk([P[j] for j in js])==d and all(Z in sums(m^(1<<j)) for j in js):
            blocks.add(m)
    orbitsets=[set() for _ in models]
    data=[[tuple(int(row[j]) for row in rows) for j in range(len(rows[0]))] for rows in models]
    for mat in product(V,repeat=d):
        if rk(mat)!=d:continue
        for orb,cols in zip(orbitsets,data):
            orb.add(sum(1<<P.index(norm(tuple(dot(row,c) for row in mat))) for c in cols))
    assert set.union(*orbitsets)==blocks and sum(map(len,orbitsets))==len(blocks)
    return [len(o) for o in orbitsets]

rows6=['000111','011001','102010']; rows7=['0000111','0111000','1012012']
print('dual orbits', classify(1,[['1']]),classify(2,[['0111','1012']]),classify(3,[rows6,rows7]))
for A,rows,want,good in [
    (seq('001 010 100 011 102 220'),rows6,'001 120 121 122',('120','121')),
    (seq('0001 0010 0100 0220 1000 1211 1122'),rows7,'0001 0120 0121 0122',('0120','0122'))]:
    d=len(A[0]); V=vecs(d); proj=prs(d)
    assert rk(A)==rk(A[1:])==d and rk([tuple(map(int,s)) for s in rows])==len(A)-d
    assert all(all(sum(int(row[i])*A[i][j] for i in range(len(A)))%3==0 for j in range(d)) for row in rows)
    near=[u for u in V if all(dot(u,a) for a in A[1:])]
    assert near and all(not dot(u,A[0]) for u in near)
    U=[p for p in proj if all(not dot(p,u) for u in near)]
    assert bundle(U)==set(want.split())
    generated={st(b):[bundle(norm(x) for x in S) for S in combinations(A[1:]+[b],4)
                      if len(set(map(norm,S)))==4 and rk(S)==2] for b in U}
    assert {b for b,P in generated.items() if P}==set(good)
    expected=(('010 100 110 120','011 102 110 121') if d==3
              else ('0010 0100 0110 0120','1000 1211 1122 0122'))
    for b,witness in zip(good,expected):
        assert set(witness.split()) in generated[b]
    Us=[]
    for i in range(len(A)):
        near_i=[w for w in V if all(dot(w,a) for j,a in enumerate(A) if i!=j)]
        Ui=frozenset(b for b in proj if all(not dot(w,b) for w in near_i))
        assert near_i and len(Ui)==4
        Us.append(Ui)
    assert len(set(Us))==len(A)
    if d==4:
        assert all(seq('0122')[0] in W and all(b[0]==0 for b in W) for W in Us[:4])
    print('near',d,'#',len(near),sorted(bundle(U)),'pencil replacements',sorted(good))

# A one-relation sign-slice check on the small exceptions. Arbitrary k is analytic.
for k in range(1,9):
    for t in range(3):
        X=[v for v in product((1,2),repeat=k) if sum(v)%3==t]
        affine=rk([plus(x,scale(X[0],2)) for x in X]) if X else -1
        if k>=4 or (k==3 and t) or (k==2 and t==0) or (k==1 and t):
            assert affine==k-1
        if k==3 and t==0:
            assert len(X)==2 and affine==1

# P and Q, plus one independent free symbol; other free symbols are removed
# in the proof by taking coordinate differences, not by this bounded test.
P=seq('10000 01000 11000 12000'); I=seq('00100 00010 00110')
L=seq('00120')[0]; free=seq('00001'); A=P+I+free
Qpoints=sp(I[:2]); assert Qpoints==set(I+[L])
V=vecs(5); points=prs(5)
nshared=nsub=0
for z in P:
    near=[w for w in V if all(dot(w,a) for a in A if a!=z)]
    U={b for b in points if all(dot(b,w)==0 for w in near)}
    assert U==sp([z,L])
    for q in I:
        T=[a for a in I+free if a!=q]
        family=[w for w in V if dot(q,w)==0 and any(dot(p,w) for p in P)
                and all(dot(i,w) for i in I if i!=q) and all(dot(a,w) for a in free)]
        assert {b for b in points if all(dot(b,w)==0 for w in family)}=={q}
        zz=[w for w in family if dot(w,z)==0]
        assert zz and all(all(dot(b,w) for b in U if b!=z) for w in zz)
        live=[]
        for b in U-set(A): # all projectively admissible shared slots
            assert rk([a for a in A if a!=q]+[b])==5
            for u,v in combinations(T,2):
                if rk([b,u,v])!=2: continue
                plane=sp([u,v]); leftover=plane-{u,v,b}
                assert len(leftover)==1
                lp=next(iter(leftover))
                nsub+=1
                if q in sp([z,lp]):live.append(b); nshared+=1
        assert live==[L]
print('four-pencil choices x three triangles; candidate new triangles:',nsub,'shared possibilities:',nshared)
print('PASS')
```

Observed output (exit status 0):

```text
dual orbits [1] [1] [234, 78]
near 3 # 2 ['001', '120', '121', '122'] pencil replacements ['120', '121']
near 4 # 4 ['0001', '0120', '0121', '0122'] pencil replacements ['0120', '0122']
four-pencil choices x three triangles; candidate new triangles: 12 shared possibilities: 12
PASS
```
