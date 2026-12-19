from itertools import product
import base64,zlib
M=[sorted({((k+d)%7)%6 for d in (0,1,3)}) for k in range(7)]
T=7
W,H=84*T,4*T
def vid(w,z,s):
 q,h=divmod(z,H)
 return ((w-20*T*q)%W)*(2*H)+2*h+s
def hue(w,z,s):
 # Start at barycenter of the open microtriangle. Coordinates times 3.
 X=3*w+1+s; Y=3*z+2-s
 # Inverse root coordinates of the point measured in units of old center spacing.
 A=(2*X-Y)//(36*T); B=(2*Y-X)//(36*T)
 cells=[]
 for a in range(A-1,A+3):
  for b in range(B-1,B+3):
   dx=X-12*T*(2*a+b);dy=Y-12*T*(a+2*b)
   if max(abs(dx),abs(dy),abs(dx-dy))<12*T:cells.append((a+3*b)%7)
 assert len(cells)==1
 return cells[0]
D=[(70,35),(35,70),(35,-35),(55,65),(-10,55),(-65,-10),(65,55),(10,65)]
V=list(product(range(W),range(H),range(2)))
N=len(V)
L=[M[hue(*v)] for v in V];A=[set() for _ in V]
for i,(w,z,s) in enumerate(V):
 assert i==vid(w,z,s)
 for du,dv in D:
  j=vid(w+du,z+dv,s);A[i].add(j);A[j].add(i)

col=zlib.decompress(base64.b64decode(
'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'
))
assert len(col)==N==32928 and all(col[i] in L[i] for i in range(N))
assert len(D)==8 and all(du*du-du*dv+dv*dv==3675 for du,dv in D)
assert all(len(n)==16 for n in A) and all(col[i]!=col[j] for i in range(N) for j in A[i])
# A transverse seam crossed by an infinitesimal angular perturbation gives a conflict.
for du,dv in D:
 for sig in (-1,1):
  P,Q=sig*(du-2*dv),sig*(2*du-dv)
  for i,(w,z,s) in enumerate(V):
   u,v=w+du,z+dv
   if s==0:faces=[(-P,-1,0),(Q,0,1),(P-Q,0,0)]
   else:faces=[(P,1,0),(-Q,0,-1),(Q-P,0,0)]
   if any(n>0 and col[i]==col[vid(u+dw,v+dz,1-s)] for n,dw,dz in faces):break
  else:raise AssertionError('missing transverse seam witness')
import hashlib
print('PASS:',N,'triangles;',N*len(D),'undirected edge checks; all 16 transverse seam checks;',hashlib.sha256(col).hexdigest())