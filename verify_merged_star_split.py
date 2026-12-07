"""Standalone exact verifier for the open merged-cap saturated-star obstruction.
Python standard library only; coordinate, sign-arrangement, and polynomial checks.
"""
from fractions import Fraction as Q
from itertools import combinations
from functools import lru_cache

INACTIVE_SCALE = 98281684944900
P5 = (
    (62161105300371, 45252976100400, -13178646539500, 4467337810000, -421087726371),
    (-14160251786571, 5028108455600, 57852024639500, 40206040290000, 9355763346371),
    (4800085351380, 65114004500020, 40206040290000, -13178646539500, 1340201343000),
    (43200768162420, -14832919944020, 4467337810000, 57852024639500, 7594474277000),
)
P5 = tuple(tuple(INACTIVE_SCALE*int(i==j) for j in range(5)) for i in range(5)) + P5
Fcols = ((961743,493214,-892859,-444936), (477577,-1000000,-446828,895340))
Gcols = ((483701,-1000000,-452487,895336), (961743,499553,-892878,-450631))
AX = ((1,0),(-1,0),(0,1),(0,-1))
# Geometry is expressed in the first four of the five affine coordinates.
P = tuple(x[:4] for x in P5)

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def trans(m):return tuple(zip(*m))
def mul(m,n):return tuple(tuple(dot(row,col) for col in trans(n)) for row in m)
def mv(m,v):return tuple(dot(row,v) for row in m)
def det(m):
    if not m:return 1
    return sum(((-1)**j)*x*det(tuple(row[:j]+row[j+1:] for row in m[1:]))
        for j,x in enumerate(m[0]) if x)
def inv(m):
    n=len(m);d=det(m);assert d
    return tuple(tuple(Q((-1)**(i+j)*det(tuple(row[:i]+row[i+1:]
             for k,row in enumerate(m) if k!=j)),d)for j in range(n))for i in range(n))

A5=tuple(Q(x+y,2) for x,y in zip(P5[5],P5[6]))
B5=tuple(Q(x-y,2) for x,y in zip(P5[5],P5[6]))
C5=tuple(Q(x-y,2) for x,y in zip(P5[7],P5[8]))
A=A5[:4]
Ucols=(B5[:4],C5[:4])

@lru_cache(None)
def hull():
    out={}
    for inds in combinations(range(9),4):
        orig=P[inds[0]]
        us=tuple(sub(P[i],orig)for i in inds[1:])
        n=tuple((-1)**j*det(tuple(row[:j]+row[j+1:]for row in us))for j in range(4))
        if not any(n):continue
        v=tuple(dot(n,sub(x,orig))for x in P)
        if min(v)<0<max(v):continue
        assert any(v)
        if max(v)>0:n=tuple(-x for x in n)
        f=tuple(i for i,x in enumerate(v)if not x)
        out.setdefault(f,n)
    return out

def geometry():
    assert all(sum(row)==INACTIVE_SCALE for row in P5)
    assert A5==tuple(Q(x+y,2) for x,y in zip(P5[7],P5[8]))
    assert min(A5)>0 and any(u for u in B5) and any(det(rows) for rows in combinations(trans(Ucols),2))
    FF=hull()
    assert len(FF)==18 and all(len(f)==4 and sum(i>=5 for i in f)==1 for f in FF)
    for i in range(9):
        fs=[set(f)for f in FF if i in f]
        assert fs and set.intersection(*fs)=={i}
    negative=tuple(tuple(j for j,x in enumerate(P5[i])if x<0)for i in range(5,9))
    assert negative==((2,4),(0,),(3,),(1,))
    edges={tuple(sorted(set(f)&set(g))) for f,g in combinations(FF,2)
           if len(set(f)&set(g))==3 and max(set(f)&set(g))<5}
    assert len(edges)==9 and set(combinations(range(5),3))-edges=={(0,1,3)}
    for signs,hi,lo in (((1,1,-1,-1,0),5,6),((-1,1,1,-1,0),7,8)):
        n=tuple(Q(s,a)for s,a in zip(signs,A5))
        v=tuple(dot(n,p) for p in P5)
        assert all(v[lo]<v[j]<v[hi]for j in range(9)if j not in (lo,hi))
    S={}
    for i,j in combinations(range(5),2):
        m=((B5[i],C5[i]),(B5[j],C5[j]))
        if not det(m):continue
        v=mv(inv(m),(-A5[i],-A5[j]))
        if all(a+b*v[0]+c*v[1]>=0 for a,b,c in zip(A5,B5,C5)):S[i,j]=v
    assert set(S)=={(0,1),(0,3),(1,2),(2,4),(3,4)}
    # Eight outer polygon corners; the fifth shadow corner is strictly internal.
    order=(AX[0],S[3,4],AX[2],S[0,3],AX[1],S[0,1],AX[3],S[1,2])
    for i,z in enumerate(order):
        w=order[(i+1)%8]; ray=(-w[1]+z[1],w[0]-z[0])  # left of oriented edge
        assert all(dot(ray,sub(v,z))>0 for v in (*order,S[2,4])if v not in (z,w))
    return S


from fractions import Fraction as Q
from itertools import combinations
from functools import lru_cache
from math import gcd,lcm

def primitive(row):
    d=lcm(*(Q(x).denominator for x in row))
    t=tuple(int(d*x)for x in row)
    g=gcd(*t)
    assert g
    return tuple(x//g for x in t)

@lru_cache(None)
def chambers(rows):
    m=len(rows); n=len(rows[0]); full=(1<<m)-1
    assert all(any(row) for row in rows)
    if m==n:
        assert det(rows)
        return frozenset(range(1<<n))
    if n==1:
        x=sum((1<<i) for i,a in enumerate(rows) if a[0]>0)
        return frozenset((x,x^full))
    done=set()
    out=set()
    for ids in combinations(range(m),n-1):
        a=tuple(rows[i]for i in ids)
        ray=tuple((-1)**j*det(tuple(r[:j]+r[j+1:] for r in a)) for j in range(n))
        if not any(ray):continue
        z=primitive(ray)
        k=next(i for i,x in enumerate(z)if x)
        if z[k]<0:z=tuple(-x for x in z)
        if z in done:continue
        done.add(z)
        v=tuple(dot(row,z)for row in rows)
        mask=sum(1<<i for i,x in enumerate(v)if x>0)
        zs=tuple(i for i,x in enumerate(v)if not x)
        # Dropping coordinate k is an isomorphism on covectors orthogonal
        # to z since z[k] is nonzero. This subarrangement has rank n-1.
        reduced=tuple(primitive(rows[i][:k]+rows[i][k+1:])for i in zs)
        for ch in chambers(reduced):
            bits=mask|sum(1<<j for i,j in enumerate(zs)if ch&(1<<i))
            out.add(bits)
            out.add(bits^full)
    assert out
    return frozenset(out)

def screen(facets):
    rows=tuple(primitive(n) for face,n in facets)
    masks=chambers(rows)
    g=sum(1<<i for i,(face,n) in enumerate(facets)if next(j for j in face if j>=5)>=7)
    stars=tuple(sum(1<<i for i,(face,n) in enumerate(facets)if a in face)for a in range(5,9))
    full=(1<<len(rows))-1
    pair=tuple(m for m in masks if m^g in masks)
    assert all(m^(g^full) in masks for m in pair)
    pats={tuple(int(m&s not in (0,s)) for s in stars) for m in pair}
    return masks,pair,pats


def split_arbitrary_target(facets, max_records=1):
    rows=tuple(primitive(n)for face,n in facets)
    masks=tuple(chambers(rows))
    group_a=sum(1<<i for i,(face,n)in enumerate(facets)if any(5<=j<7 for j in face))
    stars=tuple(sum(1<<i for i,(face,n)in enumerate(facets)if a in face)for a in range(5,9))
    full=(1<<len(rows))-1
    # One sign pattern per projected target diagonal. For each, request
    # both signs at each of the two source stars for that target group.
    rs=[m for m in masks if m&1 and all((m&s)not in(0,s) for s in stars[:2])]
    ss=[m for m in masks if m&1 and all((m&s)not in(0,s) for s in stars[2:])]
    cs=tuple(sum(1<<k for k,m in enumerate(masks) if ((m^group_a)>>i)&1==0)
             for i in range(len(rows)))
    all_= (1<<len(masks))-1
    @lru_cache(None)
    def bucket(q):
        if not q:return all_
        b=q&-q
        return cs[b.bit_length()-1]&bucket(q-b)
    kept=[]
    for r in rs:
        rev=r^full
        for s in ss:
            if all(bucket(q) for q in (r&s,r&(s^full),rev&s,rev&(s^full))):
                kept.append((r,s))
                if len(kept)>=max_records:return kept,len(rs),len(ss)
    return kept,len(rs),len(ss)

def generic_zero_minors(facets=None, points=None):
    """Count determinant zeroes at the fixture; verify which are identities
    in general nearby rank-two source positions (including unequal radii).
    All polynomials are exact sparse integer dictionaries.
    """
    if points is None:points=P5
    def term(k):return {(k,):1}
    def add(p,q):
        r=p.copy()
        for k,x in q.items():r[k]=r.get(k,0)+x
        return {k:x for k,x in r.items()if x}
    def sc(p,c):return {k:c*v for k,v in p.items()if c*v}
    def times(p,q):
        r={}
        for m,x in p.items():
            for n,y in q.items():
                k=tuple(sorted(m+n));r[k]=r.get(k,0)+x*y
        return {k:x for k,x in r.items()if x}
    def motion(k):
        q=[term(k+i) for i in range(4)]
        q.append({(k+i,):-1 for i in range(4)})
        return q
    a=[term(i)for i in range(5)]
    b,c=motion(5),motion(9)
    src=(tuple(add(x,y)for x,y in zip(a,b)),
         tuple(add(x,sc(times(y,term(13)),-1))for x,y in zip(a,b)),
         tuple(add(x,y)for x,y in zip(a,c)),
         tuple(add(x,sc(times(y,term(14)),-1))for x,y in zip(a,c)))
    F=tuple(hull().items()) if facets is None else tuple(facets)
    inf=[]
    for f,n in F:
        ac=next(i for i in f if i>=5)
        ij=tuple(i for i in range(5)if i not in f)
        i,j=ij
        fsign=1 if points[ac][i]<0 else -1
        p=src[ac-5]
        vec=tuple(fsign*(points[ac][j]*(w==i)-points[ac][i]*(w==j))for w in range(5))
        ray=tuple(vec[4]-x for x in vec[:4])
        assert primitive(ray)==primitive(n)
        inf.append(((i,sc(p[j],fsign)),(j,sc(p[i],-fsign))))
    from itertools import product
    zero=ident=central=0
    atyp=[]
    for ii in combinations(range(len(F)),4):
        if det(tuple(F[i][1]for i in ii)):continue
        zero+=1
        val={}
        for r in product(*(inf[i]for i in ii)):
            perm=tuple(k for k,p in r)
            if len(set(perm))<4:continue
            perm+=tuple(k for k in range(5)if k not in perm)
            sg=(-1)**sum(x>y for x,y in combinations(perm,2))
            out={():sg}
            for k,p in r:out=times(out,p)
            val=add(val,out)
        if not val:ident+=1
        else:
            change={}
            for m,c in val.items():
                k=tuple(x for x in m if x<13);change[k]=change.get(k,0)+c
            if not any(change.values()):central+=1
            else:atyp.append(ii)
    return zero,ident,central,atyp

def perturbed_source():
    """Explicit unequal-radius neighbor with general source sign matroid."""
    dr=(
        (3,-4,21,-11,-9),
        (-7,-12,-19,19,19),
        (15,15,4,12,-46),
    )
    a,b,c=tuple(tuple(x+y for x,y in zip(p,d))for p,d in zip((A5,B5,C5),dr))
    r=Q(1000000000009,1000000000000)
    s=Q(250000000001,250000000000)
    assert r!=1 and s!=1 and min(a)>0
    p5=P5[:5]+tuple(tuple(x+t*y for x,y in zip(a,u))for u,t in ((b,1),(b,-r),(c,1),(c,-s)))
    assert all(sum(p)==INACTIVE_SCALE for p in p5)
    for signs,hi,lo in (((1,1,-1,-1,0),5,6),((-1,1,1,-1,0),7,8)):
        n=tuple(Q(e,u)for e,u in zip(signs,A5))
        vals=tuple(dot(n,p)for p in p5)
        assert all(vals[lo]<v<vals[hi] for i,v in enumerate(vals)if i not in (lo,hi))
    negative=tuple(tuple(i for i,x in enumerate(v)if x<0)for v in p5[5:])
    assert negative==((2,4),(0,),(3,),(1,))
    idx=tuple(range(len(p5)))
    d=lcm(*(Q(x).denominator for p in p5 for x in p))
    p=tuple(tuple(int(d*x)for x in v[:4]) for v in p5)
    faces={}
    for f in combinations(idx,4):
        dif=tuple(sub(p[i],p[f[0]]) for i in f[1:])
        nr=tuple((-1)**j*det(tuple(row[:j]+row[j+1:] for row in dif)) for j in range(4))
        if not any(nr):continue
        ev=tuple(dot(nr,sub(v,p[f[0]]))for v in p)
        if min(ev)<0<max(ev):continue
        assert any(ev)
        ff=tuple(i for i,e in enumerate(ev)if not e)
        faces.setdefault(ff,primitive(nr if not max(ev) else tuple(-x for x in nr)))
    assert set(faces)==set(hull()) and len(faces)==18
    for i in idx:
        here=[set(f)for f in faces if i in f]
        assert here and set.intersection(*here)=={i}
    return tuple(faces.items()),p5

def check_target_quadrants():
    S=geometry(); V=(AX[0],S[3,4],AX[2],S[0,3],AX[1],S[0,1],AX[3],S[1,2])
    for i,m in enumerate(V):
        if m not in AX:continue
        # CCW polygon, hence clockwise quarter-turn is outward.
        ns=tuple((y,-x)for x,y in (sub(m,V[i-1]),sub(V[(i+1)%8],m)))
        exp=(1,1) if m==AX[0] else (-1,-1)if m==AX[1] else (1,-1)if m==AX[2] else (-1,1)
        for x,y in ns:
            assert exp[0]*(x+y)>0 and exp[1]*(x-y)>0
    return True

def main():
    f=tuple(hull().items())
    m,p,s=screen(f)
    assert (len(m),len(p),s)==(1494,8,{(0,0,0,0),(1,0,0,0)})
    print('PASS original merged source:',len(m),'sign chambers,',len(p),'compatible sign templates')
    P,p5=perturbed_source()
    m,p,s=screen(P)
    assert (len(m),len(p),s)==(1516,8,{(0,0,0,0),(1,0,0,0)})
    print('PASS unequal-radius merged source:',len(m),'sign chambers,',len(p),'compatible sign templates')
    assert check_old_relaxation_again(P,p5)
    print('PASS all 36 unsaturated bidirectional sectional comparisons; these gates have no split stars')
    z,i,c,a=generic_zero_minors(P,p5)
    assert (z,i,c,a)==(111,111,0,[])
    print('PASS every one of the 111 source zero maximal minors is a general rank-two polynomial identity')
    assert check_target_quadrants()
    print('PASS a strict two-line target sector separator; source and target conclusions hold on open neighborhoods')
    # The arbitrary-target sign relaxation really does leave a pattern.
    anytarget,u,v=split_arbitrary_target(f)
    assert anytarget
    print('Arbitrary-target sign relaxation still has a residual pattern; no exclusion claimed there.')


def check_old_relaxation_again(new_facets, p5):
    r=Q(1000000000009,1000000000000)
    s=Q(250000000001,250000000000)
    a=tuple((r*x+y)/(1+r)for x,y in zip(p5[5],p5[6]))
    b=sub(p5[5],a); c=sub(p5[7],a)
    assert sub(p5[8],a)==tuple(-s*x for x in c)
    shadow={}
    for i,j in combinations(range(5),2):
        M=((b[i],c[i]),(b[j],c[j]))
        if det(M):
            q=mv(inv(M),(-a[i],-a[j]))
            if min(x+y*q[0]+z*q[1]for x,y,z in zip(a,b,c))>=0:shadow[i,j]=q
    assert set(shadow)==set(geometry())
    qold=AX+tuple(geometry().values())
    qnew=((1,0),(-r,0),(0,1),(0,-s))+tuple(shadow.values())
    Unew=(b[:4],c[:4])
    assert det(trans(Unew+Fcols)) and det(trans(Ucols+Gcols))
    for flip,fac,gate,target in ((False,new_facets,Fcols,qold),(True,tuple(hull().items()),Gcols,qnew)):
        stars={i:set() for i in range(5,9)}
        for face,n in fac:
            active=next(i for i in face if i>=5)
            gt=active>=7
            score=tuple(dot(tuple(dot(n,u)for u in gate),x)for x in target)
            j=max(range(len(score)),key=score.__getitem__)
            assert j<4 and ((j>=2)==(gt!=flip)) and all(score[j]>v for i,v in enumerate(score)if i!=j)
            stars[active].add(j)
        assert all(len(winners)==1 for winners in stars.values())
    return True

if __name__=='__main__':main()
