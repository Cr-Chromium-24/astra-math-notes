i=2
for k in range(1,13):
    P=5**k
    i=next(i+j*P for j in range(5) if ((i+j*P)**2+1)%(5*P)==0)
def good(x,N):
    return N<=5*(x%N)<=4*N
out={}
for j in (0,1):
    for e in (0,1):
        for side in ('r','s'):
            f=1 if e else int((j==0)==(side=='r'))
            v=3 if (j,e,side)==(1,0,'r') else 1
            for n in range(0 if e else 1,11):
                k=n+e+1-f
                N=5**k
                u=pow(1-2*i,2*n+e,N)
                if j:
                    u=u*(1+(i if side=='r' else -i))*pow(2,-1,N)%N
                t=i if side=='r' else -i
                if k>1:
                    v=next(v+a*(N//5) for a in range(5)
                           if all(good((v+a*(N//5))*u*b,N) for b in (1,t)))
                assert good(v*u,N) and good(v*u*t,N)
            out[j,e,side]=v
assert list(out.values())==[1970256,869051,21520511,21520511,
                           863208,1953751,6578776,6578776]

print("All eight digit stream prefixes and their tested signed levels verified.")
