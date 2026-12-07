"""Standalone exact fully saturated bidirectional sectional witness.
Standard library only. This example is not a full-space winner or width certificate.
"""
from fractions import Fraction as Q
from itertools import combinations
from math import lcm
from functools import lru_cache

EPS=Q(1,10000)
A_SLOPES=(35973823,529290,2368529,412885,-100000000,-100000000,-100000000,-100000000,100000000)
B_SLOPES=(97360939,1296204,520250,688832,100000000,-100000000,-100000000,67922734,100000000)
A_GATE=(3113544911483,-6148146362340,3236651197320,-3971371550356,8125766487056,-6129297555792,7473014257302,-3812999062342)
B_GATE=(-2949630636172,270149388650,-760138516533,2161157325942,-5760800039593,1250802414016,-1050576407507,10005000000000)
MARK=((1,0),(-1,0),(0,1),(0,-1))
AXN=((1,0),(-2,0),(0,1),(0,-Q(1,2)))
ANT=((10,6,1,1),(-100,-8,0,-77))

def rot(x,k):
    for _ in range(k):x=(-x[1],x[0])
    return x

def solve2(a,b,c,d,x,y):
    D=a*d-b*c
    return Q(x*d-y*b,D),Q(a*y-c*x,D)

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def trans(m):return tuple(zip(*m))
def mv(m,v):return tuple(dot(row,v)for row in m)
def mul(m,n):return tuple(tuple(dot(a,b)for b in trans(n))for a in m)

def det(m):
    if not m:return 1
    return sum((-1)**j*x*det(tuple(row[:j]+row[j+1:]for row in m[1:]))
               for j,x in enumerate(m[0])if x)

def inv(m):
    d=det(m);n=len(m);assert d
    return tuple(tuple(Q((-1)**(i+j)*det(tuple(row[:i]+row[i+1:]
        for k,row in enumerate(m)if k!=j)),d)for j in range(n))for i in range(n))

def hull(p):
    D=lcm(*(Q(x).denominator for v in p for x in v))
    X=tuple(tuple(int(D*x)for x in v[:4])for v in p)
    H={}
    for f in combinations(range(9),4):
        V=tuple(sub(X[j],X[f[0]])for j in f[1:])
        n=tuple((-1)**i*det(tuple(row[:i]+row[i+1:]for row in V))for i in range(4))
        if not any(n):continue
        vals=tuple(dot(n,sub(v,X[f[0]]))for v in X)
        if min(vals)<0<max(vals):continue
        assert any(vals)
        H.setdefault(tuple(i for i,v in enumerate(vals)if not v),n if not max(vals) else tuple(-x for x in n))
    assert len(H)==18 and all(len(f)==4 and sum(j>=5 for j in f)==1 for f in H)
    for i in range(9):
        inc=[set(f)for f in H if i in f]
        assert inc and set.intersection(*inc)=={i}
    ridges={tuple(sorted(set(f)&set(g))) for f,g in combinations(H,2)
           if len(set(f)&set(g))==3 and max(set(f)&set(g))<5}
    assert set(combinations(range(5),3))-ridges=={(0,1,3)}
    return H

def compare(S,T,vec,flip,full):
    stars={i:set() for i in range(5,9)}
    failures=0
    win={}
    for f,n in S[1].items():
        i=next(k for k in f if k>=5)
        a=(dot(n,vec[:4]),dot(n,vec[4:]))
        w=tuple(dot(a,z)for z in T[2])
        j=max(range(4),key=w.__getitem__)
        assert all(w[j]>x for k,x in enumerate(w[:4])if k!=j)
        assert (j>=2)==((i>=7)!=flip)
        failures+=max(w[4:])>=w[j]
        stars[i].add(j);win[f]=j
    assert all(len(k)==2 for k in stars.values())
    if full:assert failures==0
    return win,failures

def shape(ep,params):
    qs=[]
    for k in range(4):
        base=rot((Q(3,4),Q(1,4)),k)
        u=rot((1,1),k);v=rot((1,-1),k)
        qs.append(tuple(a+ep*(params[k]*b+params[k+4]*c)for a,b,c in zip(base,u,v)))
    s=Q(11,10)+ep*params[8];t=Q(7,10)
    m=[]
    for i,j in ((1,2),(2,3),(3,0),(0,1)):
        (x,y),(u,v)=qs[i],qs[j]
        m.append(solve2(x,y,u,v,-1,-1))
    m.append((-s,-t))
    b,c=zip(*m);h=Q(1,5)
    k0,k1=solve2(b[0],b[1],c[0],c[1],h*s-sum(b[:4]),h*t-sum(c[:4]))
    a=(1+k0,1+k1,Q(1),Q(1),h)
    b=tuple(x*y for x,y in zip(a,b));c=tuple(x*y for x,y in zip(a,c))
    N=sum(a);assert min(a)>0 and sum(b)==sum(c)==0
    pp=tuple(tuple(N*int(i==j)for j in range(5))for i in range(5))
    pp+=tuple(tuple(u+x*v+y*w for u,v,w in zip(a,b,c))for x,y in MARK)
    assert tuple(tuple(i for i,u in enumerate(p)if u<0)for p in pp[5:])==((2,4),(0,),(3,),(1,))
    p0,p3=solve2(b[0],b[3],c[0],c[3],Q(1,3),Q(-1,3));p=(p0,0,0,p3,0)
    def ch(x):
        D=1+dot(p,sub(x,a))
        assert D>0
        return tuple(y+v/D for y,v in zip(a,sub(x,a)))
    verts=tuple(ch(x)for x in pp);ff=hull(verts)
    for n,(i,j) in zip(ANT,((5,6),(7,8))):
        vv=tuple(dot(n,x[:4])for x in verts)
        assert all(vv[j]<v<vv[i]for k,v in enumerate(vv)if k not in (i,j))
    S={}
    for i,j in combinations(range(5),2):
        if b[i]*c[j]==b[j]*c[i]:continue
        x,y=solve2(b[i],c[i],b[j],c[j],-a[i],-a[j])
        if min(u+x*v+y*w for u,v,w in zip(a,b,c))<0:continue
        D=1+(x-y)/3;assert D>0
        S[i,j]=(Q(4,3)*x/D,Q(2,3)*y/D)
    assert set(S)=={(0,1),(0,3),(1,2),(2,4),(3,4)}
    outer=(AXN[0],S[3,4],AXN[2],S[0,3],AXN[1],S[0,1],AXN[3],S[1,2])
    for i,t in enumerate(outer):
        u=outer[(i+1)%8];x,y=sub(u,t);v=(-y,x)
        assert all(dot(v,sub(q,t))>0 for q in outer+(S[2,4],)if q not in(t,u))
    pts=AXN+tuple(S.values())
    for v,i in (((1,2),2),((-1,-2),1)):
        assert all(dot(v,pts[i])>dot(v,x)for j,x in enumerate(pts)if i!=j)
    U=tuple(Q(3,4)*x for x in b[:4]),tuple(Q(3,2)*x for x in c[:4])
    assert all(sub(verts[i+5][:4],a[:4])==mv(trans(U),x)for i,x in enumerate(AXN))
    return verts,ff,pts,a[:4],U

def check(ep,sA,sB,F,G):
    A,B=shape(ep,sA),shape(ep,sB)
    F,G=tuple(F),tuple(G)
    a,b=(F[:4],F[4:]),(G[:4],G[4:])
    T=mul(trans(a+A[4]),inv(trans(B[4]+b)))
    assert mul(T,trans(B[4]))==trans(a)
    assert mul(inv(T),trans(A[4]))==trans(b)
    fw,i=compare(A,B,F,False,True);bw,j=compare(B,A,G,True,True)
    x0,y0=A[3],B[3]
    L=tuple(sub(row[:4],x0)for row in A[0]);R=tuple(sub(row[:4],y0)for row in B[0])
    off=[]
    for fs,norms,wind,rel in ((A[1],R,fw,T),(B[1],L,bw,inv(T))):
        off.append(sum(any(dot(n,mv(rel,sub(norms[w+5],v)))<=0 for v in norms[:5])
                       for f,n in fs.items()for w in (wind[f],)))
    return off,fw,bw
@lru_cache(None)
def fixture():
    args=EPS,tuple(Q(x,10**8)for x in A_SLOPES),tuple(Q(x,10**8)for x in B_SLOPES)
    return shape(args[0],args[1]),shape(args[0],args[2])

def main(run_width=False):
    A,B=fixture()
    X,Y=(A_GATE[:4],A_GATE[4:]),(B_GATE[:4],B_GATE[4:])
    assert det(trans(A[4]+X)) and det(trans(B[4]+Y))
    T=mul(trans(X+A[4]),inv(trans(B[4]+Y)))
    assert mul(T,trans(B[4]))==trans(X)
    assert mul(inv(T),trans(A[4]))==trans(Y)
    fw,_=compare(A,B,A_GATE,False,True)
    bw,_=compare(B,A,B_GATE,True,True)
    args=EPS,tuple(Q(x,10**8)for x in A_SLOPES),tuple(Q(x,10**8)for x in B_SLOPES),A_GATE,B_GATE
    bad,_,_=check(*args)
    assert bad==[18,17]
    print('PASS 18/18 merged facets, strict antipodes, eight-corner sections, both fail two-line separation')
    print('PASS same complementary placement, 36 strict complete sectional wins, all 8 stars split')
    raw_failures(A,B,T)
    if run_width:width(A,B,T)



def raw_failures(A,B,T):
    runs=[]
    for X,Y,M,vec in ((A,B,T,A_GATE),(B,A,inv(T),B_GATE)):
        bad,loss,ties=0,0,0
        for f,n in X[1].items():
            g=dot(n,vec[:4]),dot(n,vec[4:])
            j=max(range(4),key=lambda i:dot(g,Y[2][i]))
            mark=Y[0][j+5][:4]
            leads=tuple(dot(n,mv(M,sub(mark,v[:4])))for v in Y[0][:5])
            bad+=min(leads)<=0
            loss+=sum(x<0 for x in leads)
            ties+=sum(x==0 for x in leads)
        runs.append((bad,loss,ties))
    assert runs==[(18,18,0),(17,17,0)]
    print('Raw placement (affected facets, strict losing inactive comparisons, ties):',runs)

def iprim(r):
    from math import gcd
    r=tuple(r);d=gcd(*r)
    return tuple(x//d for x in r) if d else r

def ired(rows):
    from math import gcd
    B=[]
    for r in rows:
        for j,v in B:
            if r[j]:
                g=gcd(r[j],v[j])
                r=iprim((v[j]//g)*a-(r[j]//g)*b for a,b in zip(r,v))
        j=next((k for k,x in enumerate(r)if x),None)
        if j is not None:
            B.append((j,r))
            B.sort()
    return B

def ikernel(rows,d):
    from math import gcd
    B=ired(rows)
    if len(B)!=d-1:return None
    k=next(j for j in range(d)if all(j!=p for p,r in B))
    x=[0]*d;x[k]=1
    for p,r in reversed(B):
        y=-dot(r,x);g=gcd(y,r[p])
        x=[t*(r[p]//g) for t in x]
        x[p]=y//g
    return iprim(x)

def width(A,B,T):
    """Exhaustive support facets in exact homogeneous integer coordinates."""
    from collections import deque
    def mk(v,h):
        z=v+(h,);D=lcm(*(Q(x).denominator for x in z))
        return tuple(int(D*x)for x in z)+(D,)
    P=tuple(mk(sub(p[:4],A[3]),1)for p in A[0])+tuple(mk(mv(T,sub(p[:4],B[3])),-1)for p in B[0])
    assert len(ired(P))==6
    top,bot=frozenset(range(9)),frozenset(range(9,18))
    F={top,bot}
    for I in combinations(range(18),5):
        if I[0]>=9 or I[-1]<9:continue
        n=ikernel(tuple(P[i]for i in I),6)
        if n is None:continue
        hits=[];sg=0
        for i,p in enumerate(P):
            z=dot(p,n)
            if not z:hits.append(i)
            elif not sg:sg=z
            elif z*sg<0:break
        else:
            assert sg
            F.add(frozenset(hits))
    assert len(F)==154
    F=(top,bot)+tuple(sorted(F-{top,bot},key=lambda f:tuple(sorted(f))))
    adj=[[]for _ in F]
    for i,j in combinations(range(len(F)),2):
        c=F[i]&F[j]
        if len(c)>=4 and len(ired(tuple(P[k]for k in sorted(c))))==4:
            adj[i].append(j);adj[j].append(i)
    q=deque([0]);parents={0:None}; dist={0:0}
    while q:
        i=q.popleft()
        for j in adj[i]:
            if j not in parents:
                parents[j]=i
                dist[j]=dist[i]+1
                q.append(j)
    assert dist[1]==5
    path=[1]
    while parents[path[-1]] is not None:path.append(parents[path[-1]])
    print('PASS raw five-prismatoid: 154 facets and exact width 5')
    print('Shortest path:',tuple(tuple(sorted(F[i]))for i in reversed(path)))

if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser()
    p.add_argument('--width',action='store_true')
    main(p.parse_args().width)
