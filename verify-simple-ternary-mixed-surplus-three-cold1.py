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
