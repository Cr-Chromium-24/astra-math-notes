#!/usr/bin/env python3
"""Independent exact replay for two-column arbitrary-row overlap cuts."""
import json
from collections import Counter
from itertools import combinations
from pathlib import Path
from verify_parts_index_four_periods import check_geometry, step_ok

def canon(A):
    z={}
    return tuple(z.setdefault(a,len(z)) for a in A)

def words(n,k=6):
    def rec(L,used):
        if len(L)==n:
            yield L
            return
        for i in range(min(k,used+1)):
            yield from rec(L+(i,),max(used,i+1))
    return set(rec((0,),1))

def images(h):
    return [tuple(2*(h-1-i//2 if r else i//2)+(i%2^f) for i in range(2*h))
            for f in (0,1) for r in (0,1)]

def trim(V):
    E={w:(canon(w[:-2]),canon(w[2:])) for w in V}
    nvert=len({v for e in E.values() for v in e})
    while True:
        head={v for u,v in E.values()}
        tail={u for u,v in E.values()}
        new={w:(u,v) for w,(u,v) in E.items() if u in head and v in tail}
        if len(E)==len(new):
            return set(E),nvert
        E=new

def narrowing(batch,C,P,E):
    h=batch['h']
    bits={z:1<<k for k,z in enumerate(combinations(range(2*h),2))}
    def mask(A):
        return sum(bits[(a,b)] for a,b in set(tuple(sorted(p)) for p in A) if a!=b)
    nogoods=set()
    for cut in batch['cuts']:
        n=cut['n']
        D=list(range(2*h))
        def rep(a):
            while D[a]!=a:a=D[a]
            return a
        for a,b in cut['eq']:
            assert 0<=a<b<2*h
            D[rep(a)]=rep(b)
        def residue(T):
            k,m=T
            assert n<=m<n+h
            return 2*(m-n)+k%2
        def lab(T):
            return rep(residue(T))
        paths=cut['paths']
        assert len(paths)==2 and all(paths)
        p=paths[0][0][0]
        assert paths[0][-1][1]==(p^1) and paths[1][0][0]==(p^1) and paths[1][-1][1]==p
        for W in paths:
            assert all(a[1]==b[0] for a,b in zip(W,W[1:]))
            for a,b,j in W:
                # Even parent choices not used to derive the implication are
                # inside the band; no restriction on external labels is used.
                for v in (a>>1,b>>1):
                    for T in P[v][2:]:residue(T)
                for T in E[j][3:]:residue(T)
                step_ok(P,E,lab,a,b,j)
        for g in images(h):
            nogoods.add(mask((g[a],g[b]) for a,b in cut['eq']))
    live=set()
    for w in C:
        m=mask((a,b) for a,b in bits if w[a]==w[b])
        if not any(m & q == q for q in nogoods):
            live.add(w)
    core,nvert=trim(live)
    print(f'H={h}: {len(C)} input; {len(batch["cuts"])} exact paths-pairs, '
          f'{len(nogoods)} symmetry masks; {len(live)} live, {nvert} overlap vertices, '
          f'{len(core)} two-sided words; palette sizes {dict(sorted(Counter(len(set(w)) for w in core).items()))}.')
    return core

def terminal(core):
    a=tuple(map(int,"0123145240"))
    b=tuple(map(int,"0123403514"))
    assert core=={a,b}
    assert canon(a[:-2])!=canon(a[2:])
    assert canon(a[:-2])==canon(b[2:]) and canon(a[2:])==canon(b[:-2])
    assert len(set(a[:-2]))==len(set(a[2:]))==6
    U=tuple(map(int,"012314524035"))
    for n in range(6):
        w=tuple(U[(2*n+i)%12] for i in range(10))
        assert canon(w)==(a if n%2==0 else b)
    # Position 1 of row 0 and position 0 of row 2 are the same
    # label, but their A-translates have different labels.
    assert U[1]==U[4] and U[0]!=U[5]
    X={
        27:(-7,2,(-1,2),(-1,1)), 32:(-7,7,(0,4),(-1,3)),
        61:(-5,2,(-1,0),(-1,1)), 22:(-7,-3,(-2,-2),(-2,-1)),
        90:(-3,-3,(-1,-2),(-1,-1)),
    }
    E={
        0:(27,32,0),
        1:(32,61,-1,(-2,2),(-2,1)),
        2:(27,61,-1,(-2,-2),(-2,-1)),
        3:(22,27,0),
        4:(22,90,-1,(-3,-4),(-2,-3)),
        5:(27,90,-1,(-3,-2),(-2,-1)),
    }
    check_geometry(X,E)
    paths=(
        ((54,65,0),(65,123,1),(123,55,2)),
        ((55,44,3),(44,180,4),(180,54,5)),
    )
    assert paths[0][0][0]==paths[1][-1][1]==54 and paths[0][-1][1]==paths[1][0][0]==55
    def label(T):
        k,n=T
        return U[2*(n%6)+k%2]
    for W in paths:
        assert all(a[1]==b[0] for a,b in zip(W,W[1:]))
        for p,q,e in W:step_ok(X,E,label,p,q,e)
    print('Terminal PASS: unique six-row lift, then two exact complementary 3-link paths.')
    # Complete physical parent footprint, including both bridge parents.
    footprints=[T for x,y,p,q in X.values() for T in (p,q)] + [
        T for R in E.values() for T in R[3:]
    ]
    k,n=zip(*footprints)
    return (min(k),max(k)),(min(n),max(n))

def main():
    A=json.loads(Path(__file__).with_name('parts-horizontal-two-bands.cert.json').read_text())
    P={int(x):v for x,v in A['points'].items()}
    E={int(x):v for x,v in A['links'].items()}
    check_geometry(P,E)
    B=words(8)
    assert len(B)==4111
    for h,batch in enumerate(A['passes'],4):
        assert batch['h']==h
        core=narrowing(batch,B,P,E)
        if h==4:
            assert len(core)==199 and all(len(set(w))==6 for w in core)
        if h==5:
            assert len(core)==2 and all(len(set(w))==6 for w in core)
        B={u for w in core for a in range(6) for b in range(6)
           if canon((u:=canon(w+(a,b)))[2:]) in core}
        print(f'Exact frontier into H={h+1}: {len(B)} words.')
    h=A['passes'][-1]['h']
    for w in sorted(core):
        print('core:',''.join(map(str,w)),canon(w[:-2]),'->',canon(w[2:]))
    assert h==5
    terminal(core)
    return core

if __name__=='__main__':
    main()
