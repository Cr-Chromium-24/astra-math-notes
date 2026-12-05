#!/usr/bin/env python3
# Exact certificate for the two subtree-mean thresholds; requires SymPy.
from itertools import combinations,product
from math import prod
def connected(S,F,ends):
 if not S: return False
 A={min(S)}
 for _ in S:
  for e in F:
   i,j=ends[e]
   if i in A or j in A:A.update((i,j))
 return A==S
def kernel(n,ends,L,unit):
 Z=0*unit; O=unit
 # none of the displayed kernel vertices
 H=sum((l*(l-1)/2 for l in L),Z)
 R=sum(((l**3-l)/6 for l in L),Z)
 E=Z; J=Z
 for mask in range(1,1<<n):
  S={i for i in range(n) if (mask>>i)&1}
  inside=[e for e,(a,b) in enumerate(ends) if a in S and b in S]
  half=[e for e,(a,b) in enumerate(ends) if (a in S)!=(b in S)]
  for fmask in range(1<<len(inside)):
   F=[e for j,e in enumerate(inside) if fmask>>j&1]
   if not connected(S,F,ends):continue
   h=O;r=O*len(S)
   for e in half+[e for e in inside if e not in F]+F:
    l=L[e]
    if e in half: c=l;d=l*(l-1)/2
    elif e in F: c=O;d=l-1
    else: c=l*(l-1)/2; d=l*(l-1)*(l-2)/3
    r,h=r*c+h*d,h*c
   w=sum((prod((L[e] for e in F if e not in B),start=O) for B in combinations(F,len(S)-1) if connected(S,B,ends)),Z)
   H+=h;R+=r;E+=(w-1)*h;J+=(w-1)*r
 return H,R,E,J

def templates():
 return [
 ('theta',2,[(0,1,1),(0,1,2),(0,1,2)]),
 ('barbell',2,[(0,0,3),(0,1,1),(1,1,3)]),
 ('figure8',1,[(0,0,3),(0,0,3)]),
 ('theta-pole',3,[(0,1,1),(0,1,2),(0,1,2),(0,2,1)]),
 ('theta-internal',4,[(0,2,1),(2,1,1),(0,1,1),(0,1,2),(2,3,1)]),
 ('barbell-junction',3,[(0,0,3),(0,1,1),(1,1,3),(0,2,1)]),
 ('barbell-bridge',4,[(0,0,3),(0,2,1),(2,1,1),(1,1,3),(2,3,1)]),
 ('barbell-cycle',4,[(0,1,1),(0,1,2),(0,2,1),(2,2,3),(1,3,1)]),
 ('figure8-junction',2,[(0,0,3),(0,0,3),(0,1,1)]),
 ('figure8-cycle',3,[(0,1,1),(0,1,2),(0,0,3),(1,2,1)])]
from sympy.polys.rings import ring
from sympy import QQ
for title,n,tab in templates():
 P,*v=ring(','.join('abcde'[:len(tab)]),QQ)
 L=[x+m for x,(_,_,m) in zip(v,tab)]
 ends=[(i,j) for i,j,_ in tab]
 H,R,E,J=kernel(n,ends,L,P.one)
 f=(J*H-E*R)*144
 assert all(c>0 and c.denominator==1 for c in f.values())
 assert f.get((0,)*len(tab),0)>0
 print(title,len(f),min(f.values()),f.get((0,)*len(tab)),flush=True)

from fractions import Fraction as F
def literal(n,ends,L):
 edges=[]
 for (a,b),l in zip(ends,L):
  walk=[a]+list(range(n,n+l-1))+[b]
  n+=l-1; edges+=list(zip(walk,walk[1:]))
 assert len({tuple(sorted(e)) for e in edges})==len(edges)
 supp={1<<i for i in range(n)}
 nt=rt=n
 for m in range(1,1<<len(edges)):
  T=[e for k,e in enumerate(edges) if (m>>k)&1]
  S=set(v for e in T for v in e)
  if len(T)+1!=len(S):continue
  reach={min(S)}
  while True:
   nxt=reach|{b for a,b in T if a in reach}|{a for a,b in T if b in reach}
   if nxt==reach:break
   reach=nxt
  if reach==S:
   vmask=sum(1<<v for v in S);supp.add(vmask)
   nt+=1;rt+=len(S)
 h=len(supp);r=sum(mask.bit_count() for mask in supp)
 return (h,r,nt-h,rt-r)
def small_check():
 count=0
 for _,n,tab in templates():
  ends=[(a,b) for a,b,_ in tab];mins=[m for _,_,m in tab]
  for j in range(-1,len(tab)):
   L=[l+int(i==j) for i,l in enumerate(mins)]
   a=kernel(n,ends,list(map(F,L)),F(1));b=literal(n,ends,L)
   assert a==b,(tab,L,a,b)
   count+=1
 print('Independent edge-subset enumeration:',count,'subdivisions OK')
small_check()

from fractions import Fraction as F
ends=[(0,1),(0,1),(0,2),(2,3),(3,1),(2,4),(3,5)]
lengths=[1,2,118,713,118,150,150]
H,R,E,J=kernel(6,ends,list(map(F,lengths)),F(1))
assert (H+E)*R-H*(R+J)>0
print("1251-vertex witness",H,R,H+E,R+J,R/H-(R+J)/(H+E),"X",E*R-H*J)
assert (H,R,H+E,R+J)==(12609909127,11017840034526,24951974976,21801641141526)
ends3=[(0,1),(0,1),(0,2),(2,3),(3,1),(2,3)]
lengths3=[1,2,94,578,94,582]
h,r,e,j=kernel(4,ends3,list(map(F,lengths3)),F(1))
assert (h,r,h+e,r+j)==(65543484319,64207167718009,129013138723,126382714826312)
assert e*r-h*j>0
for K,ek,base in [(6,ends,[1,2,1,1,1,1,1]),(4,ends3,[1,2,1,1,1,2])]:
 for k in range(-1,len(ek)):
  lens=[l+int(i==k) for i,l in enumerate(base)]
  assert kernel(K,ek,list(map(F,lens)),F(1))==literal(K,ek,lens)
print('Witness shapes also independently enumerated on 15 subdivisions.')
P,t=ring('t',QQ)
h,r,e,j=kernel(4,ends3,[P.one,2*P.one,t,6*t,t,6*t],P.one)
f=e*r-j*h
assert all(f(k)<0 for k in range(1,97))
assert all(a>0 for a in f.compose(t,t+97).values()) and f(97)>0
den=h*(h+e)
assert f.degree()==9 and den.degree()==8 and f.LC/den.LC==QQ(50,2583)
print('2-connected family: strict reversal exactly at integer t>=97; slope=50/2583.')
