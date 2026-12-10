from collections import Counter

def add(p,q): return p[0]+q[0],p[1]+q[1]
def sub(p,q): return p[0]-q[0],p[1]-q[1]
def mul(k,p): return k*p[0],k*p[1]
def N(p): return p[0]**2+p[0]*p[1]+p[1]**2
def B(p,q): return 2*p[0]*q[0]+p[0]*q[1]+p[1]*q[0]+2*p[1]*q[1]
def C(p,q): return p[0]*q[1]-p[1]*q[0]
def rot(p): return -p[1],p[0]+p[1]
def flip(p): return p[0]+p[1],-p[1]
def ty(i,j): return 4*((i-j)%3)+2*(i%2)+(j%2)
def typ(p): return ty(*p)
def canon(t):
    h={}
    return tuple(h.setdefault(x,len(h)) for x in t)

# Coarse period types; fixed order for counted inference passes.
R=list(dict.fromkeys(typ((i,j)) for i in range(6) for j in range(6)))
reps={}
for i in range(6):
    for j in range(6): reps.setdefault(ty(i,j),(i,j))
K=[reps[k] for k in R]

S=[(1,1),(-1,2),(-2,1),(-1,-1),(1,-2),(2,-1)]
T=[S]
parents=[[(0,0)]]
w,e=[(2,-1),(3,0),(1,1)],(1,0)
for _ in range(6):
    T.append(w);parents.append([(0,0),e])
    w=[rot(x) for x in w];e=rot(e)
for s in (1,-1):
    T.append([add(x,(2*s,2*s)) for x in S])
    parents.append([(0,0),(s,0),(0,s)])

D=6
U=3*D*D

def hull(points):
    points=sorted(set(points))
    out=[]
    for seq in (points,points[::-1]):
        H=[]
        for p in seq:
            while len(H)>=2 and C(sub(H[-1],H[-2]),sub(p,H[-1]))<=0:
                H.pop()
            H.append(p)
        out.extend(H[:-1])
    return out

def minimum_compare(poly, f):
    W=[add(x,f) for x in poly]
    inside=True
    tie=False
    for a,b in zip(W,W[1:]+W[:1]):
        p=sub(b,a)
        z,m=-B(a,p),N(p)
        inside &= C(p,mul(-1,a))>=0
        if z<=0: w=N(a)-U
        elif z>=2*m: w=N(b)-U
        else: w=4*m*(N(a)-U)-z*z
        if w<0: return -1
        tie |= w==0
    return -1 if inside else 0 if tie else 1

def touch(poly,f):
    return any(N(add(w,f))>U for w in poly) and minimum_compare(poly,f)<0

def cover(P,Q,f):
    e=[minimum_compare(Q,sub(f,p)) for p in P]
    return (max(e)<=0 and min(e)<0 and
            any(minimum_compare(P,mul(-1,add(f,q)))>=0 for q in Q))

V=[(r,k) for r in K for k in range(9)]
slot={(typ(r),k):i for i,(r,k) in enumerate(V)}
geometry=[[] for _ in T]
for l,P in enumerate(T):
    for k,Q in enumerate(T):
        poly=hull(sub(y,x) for y in Q for x in P)
        for a in range(-4,5):
            for b in range(-4,5):
                if l==k and a==b==0: continue
                f=mul(D,(a,b))
                if touch(poly,f):
                    geometry[l].append((k,(a,b),cover(P,Q,f)))

E=[]
F=[]
for r,l in V:
    E.append(tuple(dict.fromkeys(slot[(typ(add(r,t)),k)]
                for k,t,g in geometry[l])))
    F.append(tuple(dict.fromkeys(slot[(typ(add(r,t)),k)]
                for k,t,g in geometry[l] if g)))
assert all(i not in E[i] and all(i in E[j] for j in E[i])
           for i in range(len(V)))
assert len(V)==108 and sum(map(len,E))==4932 and sum(map(len,F))==756

def all_maps():
    t=[0,1,2,3]
    def rec(i,n):
        if i==12:
            yield tuple(t)
            return
        for c in range(min(6,n+1)):
            if any(c==t[j] and (i//4==j//4 or i%4==j%4) for j in range(i)):
                continue
            t.append(c)
            yield from rec(i+1,max(n,c+1))
            t.pop()
    yield from rec(4,4)

G=[]
for w in K:
    for m in range(2):
        q=[flip(reps[k]) if m else reps[k] for k in range(12)]
        for _ in range(6):
            G.append(tuple(typ(add(z,w)) for z in q))
            q=[rot(z) for z in q]
assert len(set(G))==144

def mask(t,r,k):
    return sum(1<<j for j in {t[typ(add(r,q))] for q in parents[k]})

def collapse(t):
    L=[mask(t,r,k) for r,k in V]
    pure=[False]*len(V)
    passes=0
    change=True
    while change:
        passes+=1
        change=False
        for i in range(len(V)):
            b=L[i].bit_count()
            if not pure[i] and (b==1 or b==2 and any(L[i]==L[j] for j in F[i])):
                pure[i]=True
                change=True
            c=L[i]
            for j in (E[i] if pure[i] else F[i]):
                if L[j].bit_count()==1 and c&L[j]:
                    c &= ~L[j]
            if not c: return passes
            if c!=L[i]:
                change=True
                L[i]=c
    return 0

cases={
 '012310452430':((-2,10),[(-1,2),(0,1),(0,2)],[(-2,2),(1,0),(0,3)]),
 '012312453504':((2,8),[(0,1),(0,2),(1,1)],[(-1,1),(0,3),(2,0)]),
}
def direct(t,p,A,F):
    assert len({typ(x)//4 for x in A})==3
    for q,f in zip(A,F):
        a,b=sub(p,mul(D,q))
        assert max(abs(2*a+b),abs(a+2*b),abs(b-a))<9
        assert t[typ(q)]==t[typ(f)]
        assert touch(S,sub(mul(D,f),p))

draws=list(all_maps())
assert len(draws)==7112
known=set()
stats=Counter()
for t in draws:
    if t in known: continue
    orbit={canon([t[j] for j in g]) for g in G}
    known |= orbit
    u=min(orbit)
    step=collapse(u)
    stats[step]+=1
    if not step:
        direct(u,*cases[''.join(map(str,u))])
assert known==set(draws) and stats==Counter({1:66,2:2,0:2})
print("7,112 maps; 70 orbits; 68 chart-rule contradictions and 2 direct shadows")
