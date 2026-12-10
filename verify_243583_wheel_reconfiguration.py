from itertools import combinations, permutations, product
from collections import Counter
M=set("123 124 125 126 134 135 136 146 156 234 236 245 256 345 346".split())
names="123456"; triples=[''.join(t) for t in combinations(names,3)]
def mask(M): return sum(1<<triples.index(t) for t in M)
assert mask(M)==243583
assert min(mask({''.join(sorted(p[int(c)-1] for c in t)) for t in M})
           for p in permutations(names))==243583
L={i:{t.replace(i,'') for t in M if i in t} for i in names}
assert L['5']==set('12 13 16 24 26 34'.split())
P={p for p in L['2'] if '1' not in p}
assert P==set('34 36 45 56'.split()) and all((a in '35')!=(b in '35') for a,b in P)
W={''.join(w) for w in product('12346',repeat=6)
   if all(''.join(sorted((w[j],w[(j+1)%6]))) in L['5'] for j in range(6))}
assert len(W)==300
Q=set(W); counts=Counter()
while Q:
    q=[Q.pop()]
    for w in q:
        for j in range(6):
            for c in '12346':
                v=w[:j]+c+w[j+1:]
                if v not in Q: continue
                if w[j-1]==w[(j+1)%6]=='6' and set([w[j],c])=={'1','2'}: continue
                Q.remove(v); q.append(v)
    C=set(q)
    assert all(w[1:]+w[:1] not in C for w in C)
    counts[len(C)]+=1
print("243583: 300 exact words; no cyclically compatible class",dict(sorted(counts.items())))

