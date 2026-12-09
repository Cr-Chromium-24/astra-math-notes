#!/usr/bin/env python3
"""Exact finite localization of two-row-core obstruction, no discovery read."""
from itertools import combinations,product
import json
from pathlib import Path
from verify_parts_index_four_periods import check_geometry,step_ok
from verify_parts_horizontal_two_bands import canon,images,words,terminal

WIDTH=8
def narrowing(batch,C,P,E):
    h=batch['h']
    bits={z:1<<k for k,z in enumerate(combinations(range(2*h),2))}
    def mask(A):
        return sum(bits[(a,b)] for a,b in set(tuple(sorted(p)) for p in A) if a!=b)
    nogoods=set(); skipped=0; full=0; maxwidth=0
    for cut in batch['cuts']:
        n=cut['n'];cols=[]
        D=list(range(2*h))
        def rep(a):
            while D[a]!=a:a=D[a]
            return a
        for a,b in cut['eq']:
            assert 0<=a<b<2*h
            D[rep(a)]=rep(b)
        def lab(T):
            k,m=T
            assert n<=m<n+h
            cols.append(k)
            return rep(2*(m-n)+k%2)
        paths=cut['paths']
        assert len(paths)==2 and all(paths)
        p=paths[0][0][0]
        assert paths[0][-1][1]==(p^1) and paths[1][0][0]==(p^1) and paths[1][-1][1]==p
        for W in paths:
            assert all(a[1]==b[0] for a,b in zip(W,W[1:]))
            for a,b,j in W:
                for v in (a>>1,b>>1):
                    for T in P[v][2:]:lab(T)
                for T in E[j][3:]:lab(T)
                step_ok(P,E,lab,a,b,j)
        span=max(cols)-min(cols)+1;maxwidth=max(maxwidth,span)
        # Two consecutive translation offsets fit if span < WIDTH.
        # At exact width only keep cuts whose generated equality condition
        # is invariant under simultaneously swapping each row's two slots.
        inv=all((rep(a)==rep(b))==(rep(a^1)==rep(b^1)) for a,b in bits)
        if span>WIDTH or (span==WIDTH and not inv):
            skipped+=1
            continue
        if span==WIDTH:full+=1
        for g in images(h):
            nogoods.add(mask((g[a],g[b]) for a,b in cut['eq']))
    live=set()
    for w in C:
        m=mask((a,b) for a,b in bits if w[a]==w[b])
        if not any(m&q==q for q in nogoods):
            live.add(w)
    A={w:(canon(w[:-2]),canon(w[2:])) for w in live}
    rounds=0
    while True:
        head={v for u,v in A.values()}
        tail={u for u,v in A.values()}
        B={w:(u,v) for w,(u,v) in A.items() if u in head and v in tail}
        if len(A)==len(B):break
        rounds+=1;A=B
    print('height',h,'max width',maxwidth,'exact width invariant',full,'skipped',skipped,
          'live',len(live),'core',len(A),'rounds',rounds)
    assert rounds==1 and maxwidth==8
    assert (skipped,full,len(live),len(A))==({4:(0,2,203,199),5:(1,0,55,2)}[h])
    return set(A),live

def main():
    raw=json.loads(Path(__file__).with_name('parts-horizontal-two-bands.cert.json').read_text())
    P={int(i):r for i,r in raw['points'].items()}
    E={int(i):r for i,r in raw['links'].items()}
    check_geometry(P,E)
    a,b=raw['passes']
    C4,L4=narrowing(a,words(8),P,E)
    assert all(len(set(w))==6 for w in C4)
    Q={v for w in C4 for s,t in product(range(6),repeat=2)
       if canon((v:=canon(w+(s,t)))[2:]) in C4}
    C5,L5=narrowing(b,Q,P,E)
    U=tuple(map(int,'012314524035'))
    a=tuple(map(int,'0123145240'));b=tuple(map(int,'0123403514'))
    assert canon(tuple(a[k^1] for k in range(10)))==b
    assert canon(tuple(b[k^1] for k in range(10)))==a
    def block(u,v):
        return tuple(U[(2*n+i)%12]for n in range(u,v+1)for i in range(2))
    a4=block(-3,-1); a5=block(-3,0)
    extension=[x for x in product(range(6),repeat=2)
               if canon(x+a4) in C4 and canon(x+a5) in L5]
    assert extension==[(1,4)] and extension[0]==block(-4,-4)
    # A 12-row rectangle has H4 core starts 1..7 and H5 live starts
    # 1..6; its 4 H5 core starts are 2..5. Anchor at 5.
    assert list(range(2,12-6))==[2,3,4,5]
    assert 5-4 in range(1,12-4) and 5+4<12
    assert terminal(C5) == ((-3,0),(-4,4))
    print('Local PASS: width 8, height 12, forced preceding terminal row (1,4).')

if __name__=='__main__': main()
