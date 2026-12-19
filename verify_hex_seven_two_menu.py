"""Exact obstruction to two-hue lists on a fixed seven-hue hexagonal geometry.
Python 3 standard library. Optional --ledger emits two contradiction paths per row.
Vertex index via V=lexicographic product range(-14,15)^2. Lit=2*index+option.
"""
from collections import Counter,deque
from hashlib import sha256
from itertools import combinations,combinations_with_replacement,permutations,product
import json,sys
N=7
V=list(product(range(-14,15),repeat=2)); ids={v:i for i,v in enumerate(V)}
steps=[(i,j) for i in range(-14,15) for j in range(-14,15)
       if (i,j)>(0,0) and i*i+i*j+j*j==49]
edges=[(a,ids[(i+s,j+t)]) for a,(i,j) in enumerate(V) for s,t in steps if (i+s,j+t) in ids]
assert len(V)==841 and len(steps)==9
def original(i,j):
    X=1009*5*i+13;Y=1009*5*j+23;M=1009*4*N
    a,b=X//M,Y//M
    def val(p):
        c,d=p;z=X-M*c;w=Y-M*d;return z*z+z*w+w*w
    candidates=sorted((val((c,d)),c,d) for c in range(a-1,a+3) for d in range(b-1,b+3))
    assert candidates[0][0]<candidates[1][0]
    v0,c,d=candidates[0]
    return (c+3*d)%7,candidates[1][0]-v0
data=[original(i,j) for i,j in V];O=[c for c,gap in data]
assert all(O[i]!=O[j] for i,j in edges)
def types(k):
    n=k-1; es=list(combinations(range(n),2));seen=set()
    maps=[tuple(es.index(tuple(sorted((p[a],p[b])))) for a,b in es) for p in permutations(range(n))]
    for x in combinations_with_replacement(range(len(es)),k):
        if x in seen:continue
        C=tuple(es[i] for i in x);deg=Counter(i for pair in C for i in pair)
        if len(deg)!=n or min(deg.values())<2:continue
        reach={0}
        for _ in range(n):
            for i,j in C:
                if i in reach or j in reach:reach.update((i,j))
        if len(reach)!=n:continue
        seen.update(tuple(sorted(m[i] for i in x)) for m in maps)
        yield C
def patterns(C):
    # None would not sort relative to tuples, so use (-1,-1) for ignored classes.
    todo=set(permutations(C+((-1,-1),)*(7-len(C))))
    while todo:
        p=min(todo)
        for a in range(1,7):
            for b in range(7):todo.discard(tuple(p[(a*j+b)%7] for j in range(7)))
        yield p
def make_graph(p):
    M=2*len(V);g=[[] for _ in range(M)];rg=[[] for _ in range(M)]
    J={(c,d):[(a,b) for a in (0,1) for b in (0,1) if p[c][a]>=0 and p[c][a]==p[d][b]] for c in range(7) for d in range(7)}
    for i,j in edges:
        for a,b in J[O[i],O[j]]:
            v,w=2*i+a,2*j+b
            g[v].append(w^1);rg[w^1].append(v);g[w].append(v^1);rg[v^1].append(w)
    return g,rg
def paths(g,rg):
    M=len(g);seen=bytearray(M);order=[]
    for i in range(M):
        if seen[i]:continue
        stk=[(i,0)];seen[i]=1
        while stk:
            u,k=stk[-1]
            if k==len(g[u]):order.append(u);stk.pop();continue
            v=g[u][k];stk[-1]=(u,k+1)
            if not seen[v]:seen[v]=1;stk.append((v,0))
    comp=[-1]*M
    for a in reversed(order):
        if comp[a]>=0:continue
        comp[a]=a;q=[a]
        while q:
            for v in rg[q.pop()]:
                if comp[v]<0:comp[v]=a;q.append(v)
    opts=[a for a in range(0,M,2) if comp[a]==comp[a+1]]
    assert opts, "candidate survives"
    def path(a,b):
        seen={a:-1};q=deque([a])
        while q:
            u=q.popleft()
            if u==b:break
            for v in g[u]:
                if v not in seen:seen[v]=u;q.append(v)
        z=[b]
        while z[-1]!=a:z.append(seen[z[-1]])
        return z[::-1]
    a=opts[0];return path(a,a^1),path(a^1,a)
def check_path(P,p):
    for z,w in zip(P,P[1:]):
        i,a=divmod(z,2);j,b=divmod(w,2);dx=V[i][0]-V[j][0];dy=V[i][1]-V[j][1]
        assert dx*dx+dx*dy+dy*dy==49
        assert min(p[O[i]])>=0 and min(p[O[j]])>=0
        assert p[O[i]][a]==p[O[j]][1-b]
h=sha256();classes=Counter();count=Counter();profile=Counter();mx=0;example=None
for k in range(3,8):
    for C in types(k):
        classes[k]+=1
        for p in patterns(C):
            P,Q=paths(*make_graph(p));assert P[0]==Q[-1]==(P[-1]^1) and P[-1]==Q[0]
            check_path(P,p);check_path(Q,p);count[k]+=1
            mx=max(mx,len(P)+len(Q)-2)
            row=json.dumps([p,P,Q],separators=(',',':'))
            h.update((row+'\n').encode('ascii'))
            if example is None:example=row
            if '--ledger' in sys.argv: print(row)
print('mesh vertices, edges, unoriented steps:',len(V),len(edges),steps)
print('min independent Voronoi integer gap:',min(gap for c,gap in data))
print('core types:',dict(sorted(classes.items())))
print('proved cases:',dict(sorted(count.items())),'max total implication edges:',mx)
print('ledger SHA-256:',h.hexdigest());print('first path pair:',example)
assert list(sorted(count.items()))==[(3,2),(4,16),(5,136),(6,570),(7,870)]
