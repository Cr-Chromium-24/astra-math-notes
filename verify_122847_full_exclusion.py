from collections import Counter
from itertools import combinations, permutations, product
M=set("123 124 125 134 135 136 145 146 156 234 245 246 256 345 346".split())
C="123456"
T=[''.join(t) for t in combinations(C,3)]
L={i:{t.replace(i,'') for t in M if i in t} for i in C}
def sg(t): return ''.join(sorted(t))
def mask(W): return sum(1<<T.index(t) for t in W)
def N(a,b): return {x for x in C if sg(a+b+x) in M}
def bip(P):
    return any(all((a in Q)!=(b in Q) for a,b in P)
               for n in range(7) for Q in combinations(C,n))
assert mask(M)==255991
values={mask({sg(p[int(c)-1] for c in t) for t in M}) for p in permutations(C)}
assert min(values)==122847 and len(values)==360
U={i:{i}|{j for j in C if j!=i and not bip(L[i]&L[j])} for i in C}
assert [sg(U[i]) for i in C]==['124','12356','235','145','23456','256']
def alts(b,a,p,U):
    x,y=p
    return {u+v for u in U[x]&N(b,y) for v in U[y]&N(b,x) if sg(u+v) in L[a]}
def keep(b,a,U): return {p for p in L[b] if alts(b,a,p,U)}
frozen=[
 ('13','123456','24 34 45 46'),('15','123456','24 34'),
 ('61','213456','13 24 25 34'),('24','123456','13 14 15'),
 ('34','123456','12 14 15 16'),('63','123456','13 14 15 24'),
 ('64','123456','13 14 15 24 25')]
for (b,a),o,row in frozen:
    V={i:{j for j in U[i] if o.index(j)>=o.index(i)} for i in C}
    assert keep(b,a,V)==set(row.split()) and bip(keep(b,a,V))
pairs={a+b for a,b in combinations(C,2)}-{sg(p) for p,_,_ in frozen}
assert pairs==set("12 14 23 25 26 35 45 56".split())
assert {''.join(X) for X in combinations(C,3)
        if all(a+b in pairs for a,b in combinations(X,2))}=={'235','256'}
def clear(b,a,R):
    out=set(R)
    for p in R:
        if a not in p: continue
        out.remove(p); y=p.replace(a,'')
        out.update(sg(x+y) for x in (U[a]&N(b,y))-{a,b})
    return out
direct={'21':('13 15 34 45 46 56','34 45 46 56'),
        '62':('13 14 15 24 25 34','13 14 15 34'),
        '54':('12 13 16 24 26 34','12 13 16 26'),
        '65':('13 14 15 24 25 34','13 14 24 34')}
for (b,a),(old,final) in direct.items():
    assert keep(b,a,U)==set(old.split())
    assert clear(b,a,keep(b,a,U))==set(final.split())<=L[a]
assert alts('2','3','56',U)=={'46'}
assert alts('5','3','26',U)=={'16'}
assert alts('5','2','12',U)=={'13','43','46'}
assert alts('4','1','26',U)=={'25','35','36'}
assert alts('4','1','16',U)=={'25'}

g='2'
R={i:L[i]-{p for p in L[i] if g in p} for i in C}
def good(i,j):
    return not bip({p for p in L[i] if j not in p}) and not bip({p for p in L[j] if i not in p})
def components(S):
    rest=set(S); out=[]
    while rest:
        q=[rest.pop()]
        for a in q:
            for b in tuple(rest):
                if good(a,b): rest.remove(b);q.append(b)
        out.append(frozenset(q))
    return set(out)
lists={}
for a,b in product(C.replace(g,''),repeat=2):
    S={i for i in C.replace(g,'') if a+i in L[g] or i+a in L[g]}
    S &= {i for i in C.replace(g,'') if b+i in L[g] or i+b in L[g]}
    lists[sg(a+b)]=components(S)
assert {k:v for k,v in lists.items() if len(v)>1}=={
    '44':{frozenset('1'),frozenset('356')},
    '45':{frozenset('1'),frozenset('6')},
    '55':{frozenset('14'),frozenset('6')}}
W={''.join(w) for w in product(C.replace(g,''),repeat=6)
   if all(sg(w[j]+w[(j+1)%6]) in L[g] for j in range(6))}
assert len(W)==668
todo=set(W); out=Counter()
while todo:
    q=[todo.pop()]
    for w in q:
        for j in range(6):
            for c in C.replace(g,''):
                v=w[:j]+c+w[j+1:]
                if v not in todo: continue
                S=lists[sg(w[j-1]+w[(j+1)%6])]
                if not any(w[j] in p and c in p for p in S): continue
                todo.remove(v);q.append(v)
    Wc=set(q)
    assert all(w[1:]+w[:1] not in Wc for w in Wc)
    out[len(Wc)]+=1
print("122847: chamber preparation checked; 668 wheels; no cyclically compatible component",sorted(out.items()))

