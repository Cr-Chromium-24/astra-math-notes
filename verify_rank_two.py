#!/usr/bin/env python3
"""Independent exact audit of the Hirsch planar-core fixtures; stdlib only."""
from fractions import Fraction as F
from itertools import combinations, permutations

CORE = ((1,0),(-1,0),(0,1),(0,-1))
N = 10_000
A = (1751,1873,3311,2802,263)
B = (1965,-3475,3109,-1402,-197)
PARAM = (0,153,154)
DIRECTIONS = (
    (0,153,0,((2602333553,-1677439933),(-3777152380,994896176),
              (3636262056,6449506200),(-2203780016,-6101002708))),
    (0,154,1,((-442012153,700219035),(-40913081,-703252906),
              (1667101461,613817973),(-1114682089,-553030933))),
)
ACTIVE_MATRIX = ((77764410,59669402,42361948,34035211),
                 (69837264,24279384,-63625291,-70737169),
                 (181610063,219611995,267287211,283282985),
                 (-170739570,-199706352,-228698183,-244297465))


def dot(x,y):
    return sum(a*b for a,b in zip(x,y))


def matvec(m,x):
    return tuple(dot(row,x) for row in m)


def columns(m):
    return tuple(zip(*m))


def det(m):
    # Direct Leibniz expansion, independent of the fixture scripts.
    n = len(m)
    total = 0
    for perm in permutations(range(n)):
        prod = (-1) ** sum(perm[i] > perm[j] for i,j in combinations(range(n),2))
        for row,col in enumerate(perm):
            prod *= m[row][col]
        total += prod
    return total


def make_base(k):
    c = (-1249,1151,5210,-5222-k,110+k)
    return A,B,c


def ambient(a,b,c,p):
    s,t = p
    return tuple(x+s*y+t*z for x,y,z in zip(a,b,c))


def vertices(k):
    result = [tuple(N*(i==j) for i in range(5)) for j in range(5)]
    result.extend(ambient(*make_base(k),p) for p in CORE)
    return tuple(result)


def shadow(a,b,c):
    points = set()
    for i,j in combinations(range(5),2):
        # Homogeneous cross product of parameter-plane facet lines.
        l = (b[i],c[i],a[i])
        m = (b[j],c[j],a[j])
        w = tuple(l[i]*m[(i+1)%3] - l[(i+1)%3]*m[i] for i in (1,2,0))
        if w[2]:
            p = (F(w[0],w[2]),F(w[1],w[2]))
            if min(ambient(a,b,c,p)) >= 0:
                points.add(p)
    return points


def facets_and_normals(points):
    result = {}
    for ix in combinations(range(len(points)),4):
        anchor = points[ix[0]][:4]
        rows = [tuple(x-y for x,y in zip(points[j][:4],anchor)) for j in ix[1:]]
        n = tuple((-1)**i * det([row[:i]+row[i+1:] for row in rows]) for i in range(4))
        if not any(n):
            continue
        values = [dot(n,p[:4]) for p in points]
        mx,mn,h = max(values),min(values),values[ix[0]]
        if h == mn:
            n = tuple(-x for x in n)
        elif h != mx:
            continue
        face = frozenset(i for i,v in enumerate(values) if v==h)
        result[face] = n
    for i in range(len(points)):
        assert set.intersection(*(set(face) for face in result if i in face)) == {i}
    return result


def strict_extrema(points, norm, hi, lo):
    score = [dot(norm,p) for p in points]
    return all(score[lo]<x<score[hi] for i,x in enumerate(score) if i not in (lo,hi))


def cert_local():
    saved = {}
    for k,count in zip(PARAM,(17,16,18)):
        points = vertices(k)
        faces = facets_and_normals(points)
        assert len(faces)==count
        assert all(len(set(face) & {5,6,7,8})<=1 for face in faces)
        assert {face for face in faces if len(face)>4} == (
            {frozenset({0,1,2,3,8})} if k==153 else set()
        )
        assert strict_extrema(points,(999,-999,958,-999,-950),5,6)
        assert strict_extrema(points,(-467,999,606,-999,-999),7,8)
        saved[k] = faces,shadow(*make_base(k))
    print("Local fixtures: exact facet counts 17, 16, 18 and strict antipodes." )
    return saved


def cert_directions(saved):
    for k,l,flip,m in DIRECTIONS:
        _,b,c = make_base(k)
        assert det((b[:4],c[:4],*columns(m)))
        test = CORE+tuple(sorted(saved[l][1]))
        scores = []
        for face,n in saved[k][0].items():
            active = face & {5,6,7,8}
            if not active:
                continue
            i = (next(iter(active))-5)//2
            fs = [dot(n,matvec(m,p)) for p in test]
            vals = sorted(fs,reverse=True)
            assert fs.index(vals[0]) in (2*(i^flip), 2*(i^flip)+1)
            assert vals[0] > vals[1]
            scores.append(vals[0]-vals[1])
        assert len(scores) == 16 and min(scores) > 0
        print("Directed",k,"to",l,"flip =",flip,":",len(scores),"strict winners; complementary.")


def positive_inverse(m):
    # Integer adjugate divided by sign handling only, i.e. |det| times inverse.
    d = det(m)
    assert d
    result = tuple(tuple((1 if d>0 else -1)*(-1)**(i+j) *
                   det([row[:i]+row[i+1:] for k,row in enumerate(m) if k!=j])
                   for j in range(4)) for i in range(4))
    assert tuple(matvec(result,c) for c in columns(m)) == \
        tuple(tuple(abs(d)*(i==j) for i in range(4)) for j in range(4))
    return result


def cert_active_only(saved):
    a,b,c = make_base(0)
    pts = vertices(0)
    sh = [ambient(a,b,c,p) for p in saved[0][1]]
    outcomes = []
    for flip,m in enumerate((ACTIVE_MATRIX,positive_inverse(ACTIVE_MATRIX))):
        assert det((b[:4],c[:4],matvec(m,b[:4]),matvec(m,c[:4])))
        counts = [0,0,0,0]
        for face,n in saved[0][0].items():
            active = face & {5,6,7,8}
            if not active:
                continue
            group = (next(iter(active))-5)//2 ^ flip
            score = [dot(n,matvec(m,p[:4])) for p in pts]
            permitted = {5+2*group,6+2*group}
            hi = max(score[i] for i in permitted)
            other = max(score[i] for i in {5,6,7,8} - permitted)
            assert hi>other
            counts[0] += 1
            counts[1] += int(hi <= max(dot(n,matvec(m,p[:4])) for p in sh))
            counts[2] += int(hi <= max(score[:5]))
            counts[3] += int(sum(score[i]==hi for i in permitted)==2)
        outcomes.append(tuple(counts))
    assert outcomes == [(16,4,16,0),(16,5,16,0)]
    print("Active-only two-way model: 16+16 unique active winners; 4+5 shadow blockers.")


def cert_oriented_counterexample():
    # Valid asymmetric base: opposite covector rays can belong to distinct marked groups.
    a = (1,1,1,1,F(1,5))
    d,e = F(31,20),F(4,5)
    b,c = (d,e,-d,-e,0),(-e,d,e,-d,0)
    ss = tuple(tuple(F(x,100) for x in p)
               for p in ((106,-8),(-88,-5),(1,103),(-20,-105)))
    pts = [tuple(F(21,5)*(i==j) for i in range(5)) for j in range(5)]
    pts.extend(ambient(a,b,c,p) for p in ss)
    faces = facets_and_normals(pts)
    assert len(faces)==17 and all(len(face & {5,6,7,8})<=1 for face in faces)
    assert strict_extrema(pts,(1,1,-1,-1,0),5,6)
    assert strict_extrema(pts,(-1,1,1,-1,0),7,8)
    score = [dot((100,72),p) for p in ss+tuple(shadow(a,b,c))]
    assert score[0]==F(2506,25) and all(score[0]>q for q in score[1:])
    assert score[3]==F(-478,5) and all(score[3]<q for i,q in enumerate(score) if i!=3)
    print("Oriented-circle caveat witnessed: +(100,72) chooses marked 5; -(100,72) chooses 8.")


if __name__ == "__main__":
    fixtures = cert_local()
    cert_directions(fixtures)
    cert_active_only(fixtures)
    cert_oriented_counterexample()
