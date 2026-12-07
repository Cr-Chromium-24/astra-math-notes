"""Off-section lifting checks for the exact anisotropic saturated fixture."""
from verify_full_saturated_section_pair import *
from itertools import combinations
from pathlib import Path
import json

F0=tuple(Q(x,10**13)for x in A_GATE)
G0=tuple(Q(x,10**13)for x in B_GATE)
UNIT=tuple(tuple(int(i==j)for j in range(4))for i in range(4))
DATA=Path(__file__).with_name("anisotropic-offplane-certificates.json")

def rows_projective(S,T,vec,win,projective=True):
    B=T[4]
    E=next((u,v)for u,v in combinations(UNIT,2)if det(trans(B+(u,v))))
    de=inv(trans(B+E))
    R=[]
    for i,q in enumerate(T[0][:5]):
        u=mv(de,sub(q[:4],T[3]))
        for f,n in S[1].items():
            j=win[f];ss=T[2][j];nx=dot(n,vec[:4]);ny=dot(n,vec[4:]);c=ss[0]*nx+ss[1]*ny
            cons=c-dot((nx,ny),u[:2]);nneg=tuple(-x for x in n)
            inc=nneg+(c,)if projective else nneg
            R.append(((f,i),tuple(x*y for x in u[2:]for y in inc)+(cons,)))
        if projective:
            R.append((("den",i),(0,)*4+(u[2],)+(0,)*4+(u[3],1)))
    R.append((("homogeneous",),(0,)*(10 if projective else 8)+(1,)))
    return R

def rows_affine_assignment(S,T,win):
    R=[]
    for f,n in S[1].items():
        m=win[f]+5;p=T[0][m][:4]
        for i,q in enumerate(T[0]):
            if i==m:continue
            R.append(((f,i),tuple(x*y for x in sub(p,q[:4])for y in n)))
    return R

def fixed_ray(S,T,gate,reverse,win):
    de=inv(trans(T[4]+(reverse[:4],reverse[4:])))
    info=[]
    for f,n in S[1].items():
        j=win[f]
        a=(dot(n,gate[:4]),dot(n,gate[4:]));b=tuple(dot(n,v)for v in S[4])
        for i,q in enumerate(T[0][:5]):
            u=mv(de,sub(q[:4],T[3]))
            lhs=dot(a,sub(T[2][j],u[:2]))
            slope=-dot(b,u[2:])
            info.append((f,i,lhs,slope))
    return info

def ddet(rows):
    A=[list(a)for a in rows];z=Q(1)
    for j in range(len(A)):
        k=next((k for k in range(j,len(A))if A[k][j]),None)
        if k is None:return Q(0)
        if k!=j:A[k],A[j]=A[j],A[k];z=-z
        p=A[j][j];z*=p
        for i in range(j+1,len(A)):
            if not A[i][j]:continue
            r=Q(A[i][j],p)
            for l in range(j+1,len(A)):A[i][l]-=r*A[j][l]
    return z

def exact_cofactors(rows):
    A=[list(r)for r in rows]; n=len(A); k=0; piv=[]
    for j in range(len(A[0])):
        i=next((i for i in range(k,n)if A[i][j]),None)
        if i is None:continue
        A[k],A[i]=A[i],A[k];piv.append(j)
        for i in range(k+1,n):
            if not A[i][j]:continue
            t=Q(A[i][j],A[k][j]); A[i][j]=0
            for jj in range(j+1,len(A[i])):A[i][jj]-=t*A[k][jj]
        k+=1
    if k!=n-1:return None
    B=tuple(tuple(r[j]for j in piv)for r in rows)
    w=tuple((-1)**i*ddet(B[:i]+B[i+1:])for i in range(len(B)))
    if not w[0] or not all(y*w[0]>0 for y in w)or any(dot(r,w)for r in trans(rows)):return None
    return w

def main():
    A,B=fixture();fw,_=compare(A,B,F0,False,True);bw,_=compare(B,A,G0,True,True)
    cases=[]
    for name,S,T,v,w,win in (('forward',A,B,F0,G0,fw),('reverse',B,A,G0,F0,bw)):
        X=fixed_ray(S,T,v,w,win)
        bad=[(f,i)for f,i,a,b in X if a<=0 and b<=0]
        assert len(bad)==(7 if name=='forward' else 10)
        print(name,'every-positive-scale-ratio blockers',len(bad),bad[0],flush=True)
        cases+=((name+' projective target lift',rows_projective(S,T,v,win)),
                (name+' arbitrary affine assignment',rows_affine_assignment(S,T,win)))
    saved=json.loads(DATA.read_text());assert len(saved)==len(cases)==4
    for (name,rows),rec in zip(cases,saved):
        idx=rec['support']
        variables=len(rows[0][1]);assert len(idx)==variables+1
        assert exact_cofactors(tuple(rows[i][1]for i in idx))
        print(name,'EXACT INFEASIBLE, full decision rank',variables,'positive support',len(idx))

if __name__=='__main__':main()
