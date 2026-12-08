"""Exact standard-library check of the six-color rooted and clique-complement law."""
from itertools import combinations
types=(2,3,8,9)
ROWS=[
[[1,3,4,5,6,7,8,10],[1,3,4,5,6,7,9],[1,4,6,7,9,10],[1,3,5,6,7,8,9,10]],
[[2,4,5,6,7,8,10],[1,4,5,6,7,10],[2,4,7,8,9,10],[1,4,6,7,9,10]],
[[1,2,4,5,7,10],[1,2,3,4,7,9],[1,4,5,6,7,10],[1,3,4,5,6,7,9]],
[[1,2,3,4,5,6,8,10],[1,2,4,5,7,10],[2,4,5,6,7,8,10],[1,3,4,5,6,7,8,10]]]
N=44
def G(i,j): return (j%11-i%11)%11 in ROWS[i//11][j//11]
def perm(i,k,f,g):
    t,s=types[i//11],i%11
    if f: t,s=(-t)%11,(s+t)%11
    if g: t,s=(-t)%11,(-s)%11
    return 11*types.index(t)+(s+k)%11
PG=[tuple(perm(i,k,f,g) for i in range(N)) for k in range(11) for f in range(2) for g in range(2)]
assert all(G(i,j)==G(p[i],p[j]) for i,j in combinations(range(N),2) for p in PG)
def orb(t):return set(tuple(sorted(p[i] for i in t)) for p in PG)
D={}; reps=[]
for d in range(2,4):
 for t in combinations(range(N),d):
  if t in D or any(G(i,j) for i,j in combinations(t,2)):continue
  for u in orb(t):D[u]=len(reps)
  reps.append(t)
n=len(reps); ONE=n;ZERO=n+1;SLACK=n+2

def idx(*t):
 t=tuple(sorted(set(t)))
 return ONE if len(t)==1 else D.get(t,ZERO)

SCALE = 100000
VALUES=[44990, 44700, 45494, 45399, 44634, 478, 44943, 98071,
        609, 45566, 45614, 699, 97330, 39803, 39674, 44292,
        303, 40884, 40888, 43627, 348, 39705, 43999, 40943,
        348, 44643, 237, 44622, 39706, 303, 40818, 237, 374, 44832]
assert n == len(VALUES)
assert sum(G(i,j) for i,j in combinations(range(N),2)) == 594

def moment(*t):
    return (VALUES+[SCALE,0])[idx(*t)]
for x,y,z in combinations(range(N),3):
    e=moment(x,y,z)
    ps=[moment(x,y),moment(y,z),moment(x,z)]
    assert min(e,*(p-e for p in ps),SCALE-sum(ps)+2*e)>=0

def check_spd(mat):
    # Fraction-free elimination; diagonal pivots are leading principal determinants.
    mat = [row.copy() for row in mat]
    q=1
    for i in range(len(mat)):
        a=mat[i][i]
        assert a>0
        for j in range(i+1,len(mat)):
            for k in range(j,len(mat)):
                v,r=divmod(mat[j][k]*a-mat[j][i]*mat[i][k],q)
                assert not r
                mat[j][k]=mat[k][j]=v
        q=a


check_spd([[6*moment(i,j)-SCALE for j in range(N)] for i in range(N)])
assert {p[0] for p in PG}|{p[11] for p in PG} == set(range(N))
for r in (0,11):
    f=[i for i in range(N) if i!=r and not G(r,i)]
    check_spd([[moment(r,i,j) for j in [r]+f] for i in [r]+f])
    f=[i for i in range(N) if i!=r]
    check_spd([[5*moment(i,j)-6*moment(r,i,j)+moment(r,i)+moment(r,j)-SCALE
                for j in f] for i in f])


def check_cliques(maxsize=3):
 for m in range(2,maxsize+1):
  seen=set(); ncheck=0
  for q in combinations(range(N),m):
   if q in seen or not all(G(i,j) for i,j in combinations(q,2)):continue
   seen.update(orb(q)); ncheck+=1
   f=[i for i in range(N) if i not in q]
   row=[SCALE-sum(moment(r,i) for r in q) for i in f]
   R=[[moment(i,j)-sum(moment(r,i,j) for r in q) for j in f] for i in f]
   check_spd([[(6-m)*SCALE]+row]+[[r]+rr for r,rr in zip(row,R)])
   K=[[(24-5*m)*moment(i,j)+6*sum(moment(r,i,j) for r in q)
       -sum(moment(r,i)+moment(r,j) for r in q)+(m-4)*SCALE
       for j in range(N)] for i in range(N)]
   check_spd(K)
   # In addition all clique-complement-weighted two-site label atoms
   # are nonnegative. Test the four distinct cases (ordered i,j).
   for i in range(N):
    for j in range(N):
     p=moment(i,j); t=sum(moment(r,i,j) for r in q)
     si=sum(moment(r,i) for r in q); sj=sum(moment(r,j) for r in q)
     assert min(p-t, SCALE-p-si+t, (5-m)*p+t, (4-m)*(SCALE-p)+si+sj-2*t)>=0
  print('Exact clique-complement tests, clique size',m,'representatives',ncheck)
if __name__=='__main__':
    from parts_geometry import run
    assert run() == ROWS
    print('Exact geometry matched all contact rows.')
    check_cliques()
    # Optional independent exact simple-coloring check on the non-UDG quotient.
    allv=(1<<N)-1
    bit=[1<<i for i in range(N)]
    nonneighbors=[sum(bit[j] for j in range(N) if i!=j and not G(i,j)) for i in range(N)]
    maximals=[]
    def bronk(P,X,R):
        if not P:
            if not X: maximals.append(R)
            return
        while P:
            b=P&-P; i=b.bit_length()-1; P-=b
            bronk(P&nonneighbors[i],X&nonneighbors[i],R|b)
            X|=b
    bronk(allv,0,0)
    from collections import Counter
    assert Counter(x.bit_count() for x in maximals)=={4:44,6:22,8:11}
    hits=[[x for x in maximals if x&b] for b in bit]
    from functools import cache
    @cache
    def cover(U,k):
        if not U: return True
        if not k or U.bit_count()>8*k: return False
        return any(cover(U&~c,k-1) for c in hits[(U&-U).bit_length()-1])
    assert not cover(allv,6)
    assert cover(allv,7)
    print('Exact 7-chromaticity of the quotient (not of the plane).')

