"""Six Fano-merge offers on a seven-layer infinite graph; full periodic certificate.
Python standard library only. The square root in coarse search only nominates an
answer: every floor and Voronoi comparison is certified with integer arithmetic.
"""
import itertools,math,base64,zlib,hashlib
def torus(N,K):
    lv=[(a,b) for a in range(-K,K+1) for b in range(-K,K+1) if a*a+a*b+b*b<=K*K]
    H,W=4*N,28*N
    S=list(itertools.product(range(W),range(H))); V=[(i,j,a,b) for a,b in lv for i,j in S]; ID={p:n for n,p in enumerate(V)}
    def sgn(a,b):
        if a==0:return (b>0)-(b<0)
        if b==0 or (a>0)==(b>0):return (a>0)-(a<0)
        return ((a*a>33*b*b)-(a*a<33*b*b))*((a>0)-(a<0))
    def label(i,j,a,b):
        M0=1009*4*N; M=72*M0
        X,Xr=72*(1009*5*i+13)+M0*75*a,-M0*5*(a+2*b)
        Y,Yr=72*(1009*5*j+23)+M0*75*b,M0*5*(2*a+b)
        A=math.floor((X+math.sqrt(33)*Xr)/M);B=math.floor((Y+math.sqrt(33)*Yr)/M)
        assert sgn(X-M*A,Xr)>=0 and sgn(X-M*(A+1),Xr)<0 and sgn(Y-M*B,Yr)>=0 and sgn(Y-M*(B+1),Yr)<0
        sc=[]
        for c in range(A-1,A+3):
            for d in range(B-1,B+3):
                x,y=X-M*c,Y-M*d
                sa=x*x+x*y+y*y+33*(Xr*Xr+Xr*Yr+Yr*Yr)
                sb=2*x*Xr+x*Yr+y*Xr+2*y*Yr
                sc.append((sa+math.sqrt(33)*sb,sa,sb,c,d))
        sc.sort();_,aa,bb,c,d=sc[0];assert all(sgn(u-aa,v-bb)>0 for _,u,v,_,_ in sc[1:])
        return (c+3*d)%7
    O=[label(*p) for p in V]; E=[]; difs={(c-a,d-b) for a,b in lv for c,d in lv};offs=[]
    for a,b in difs:
        for I in range(-4*(K+1)*N,4*(K+1)*N+1):
            for J in range(-4*(K+1)*N,4*(K+1)*N+1):
                if (I,J,a,b)<=(0,0,0,0) or I*b!=J*a:continue
                if 6*(I*I+I*J+J*J)+6*N*N*(a*a+a*b+b*b)+5*N*(2*I*a+I*b+J*a+2*J*b)==6*N*N:offs.append((I,J,a,b))
    for k,(i,j,a,b) in enumerate(V):
        for x,y,c,d in offs:
            n,h=divmod(j+y,H);i2=(i+x+3*H*n)%W;k2=ID.get((i2,h,a+c,b+d))
            if k2 is not None:E.append((k,k2))
    assert all(O[i]!=O[j] for i,j in E)
    return V,O,E,offs

N,K=3,1
V,O,E,offs=torus(N,K)
menus=[{(z%7)%6 for z in (k,k+1,k+3)} for k in range(7)]
col=zlib.decompress(base64.b64decode(
    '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'
    'NK3KSllbV9ydrbotyfyZsW9N1R17oeUfI0VFHg=='
))
assert len(V)==len(col)==7056 and len(E)==57456
assert hashlib.sha256(col).hexdigest()=='ddce01995da764d63fe0417ae47f7f68026d8f177d7adffada103f378f8f2f2e'
assert all(col[i] in menus[t] for i,t in enumerate(O))
assert all(col[i]!=col[j] for i,j in E)
print('PASS: 7 infinite grid layers, 7056-site quotient, 57456 exact unit edges; all menus respected.')
