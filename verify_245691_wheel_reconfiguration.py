from collections import Counter
from itertools import combinations, product
M=set("123 124 126 134 135 145 146 156 234 235 236 245 256 345 346".split())
names="123456"
T=[''.join(t) for t in combinations(names,3)]
assert sum(1<<T.index(t) for t in M)==245691
L={i:{t.replace(i,'') for t in M if i in t} for i in names}
block={'2':'A','5':'A','3':'B','6':'B','4':'C'}
assert L['1']=={a+b for a,b in combinations('23456',2) if block[a]!=block[b]}
shown={('2','3'):'14 16 45 56',('6','2'):'14 15 34',
       ('5','3'):'14 16 24 26',('6','5'):'12 14 23 34'}
for (i,j),s in shown.items():
    P={p for p in L[i] if j not in p}
    assert P==set(s.split())
    assert any(all((a in U)!=(b in U) for a,b in P)
               for n in range(7) for U in combinations(names,n))
W={''.join(w) for w in product('23456',repeat=6)
   if all(block[w[j]]!=block[w[(j+1)%6]] for j in range(6))}
assert len(W)==1216
todo=set(W);out=Counter()
while todo:
    q=[todo.pop()]
    for w in q:
        for j in range(6):
            for s in '23456':
                v=w[:j]+s+w[j+1:]
                if v not in todo: continue
                if w[j-1]==w[(j+1)%6]=='4' and block[w[j]]!=block[s]: continue
                todo.remove(v); q.append(v)
    C=set(q); out[len(C)]+=1
    assert all(w[1:]+w[0] not in C for w in C)
assert out==Counter({416:2,24:12,16:6})
print("245691: four cross-pair vetoes; 1,216 words; no cyclically compatible class")

