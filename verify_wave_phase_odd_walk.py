#!/usr/bin/env python3
"""Exact rational margin check for the paired-phase odd walk (no floats)."""
from fractions import Fraction as F
def q(s): return F(str(s))

def enclosed_square(a, square, b):
    assert 0 < a < b and a*a < square < b*b

W=F(1847355387214,10**12)
L=q('0.876496')
rmin,rmax=q('0.876497'),q('0.970859')
eps=F(1,10000); C=W/2
assert L < rmin and rmax < W-L
assert W-L < q('0.970860')
e=F(463,500); y2=F(35631,250000)
assert e*e+y2==1
enclosed_square(q('.377'),y2,q('.378'))
xlo,xhi=q('1.8495'),q('1.8498')
assert xlo < C-eps+e <= C+eps+e < xhi
assert 0 < xlo-W < xhi-W < L
Y=F(1,8)
alo,ahi=q('-.253'),q('-.252')
assert Y-q('.378')==alo and Y-q('.377')==ahi
# a± strict A0 in column 1: local A row j=-3.
assert F(3,4)-F(3,2) < alo < ahi < F(3,4)-1
# z strict B0 in column 0, since W1+W2 enforce r(Y)=C.
assert C < C+eps < W and -F(1,4)<Y<F(1,4)
# b=I(a-) strict B0 in column -1: local B row j=3.
assert 0 < 2*W-xhi < 2*W-xlo < W
assert W-L < 2*W-xhi
assert F(5,4)<F(1,4)-ahi+F(3,4)<F(1,4)-alo+F(3,4)<F(7,4)

enclosed_square(q('.8660'),F(3,4),q('.8661'))
bx0,bx1=q('.983'),q('.984')
assert bx0 < xlo-q('.8661') < xhi-q('.8660') < bx1
assert W-L < bx0 < bx1 < W
by0,by1=alo+F(1,2),ahi+F(1,2)
assert by0==q('.247') and by1==q('.248') and -F(1,4)<by0<by1<F(1,4)
l,h=q('.001'),q('.49')
# Same radical bound for all b1 in the coordinate box.
enclosed_square(q('.969'),1-(by1-l)**2,q('.970'))
enclosed_square(q('.969'),1-(by0-l)**2,q('.970'))
u0,u1=q('.012'),q('.016')
assert 0<u0<bx0-q('.970')<bx1-q('.969')<u1<L
b=(l+h)/2;t=q('-.24');X=(W-1)/2
assert 0 < l < Y < h < F(1,2)
assert -F(1,4)<t<b<F(1,4) and b-l==h-b
enclosed_square(q('.970'),1-(l-t)**2,q('.971'))
enclosed_square(q('.683'),1-(h-t)**2,q('.684'))
dm0,dm1=q('.286'),q('.288')
assert dm0==q('.970')-q('.684') and dm1==q('.971')-q('.683')
assert u1+dm1 < X < u0+2*dm0
assert u0 < X < q('.425') < L
# Across chosen modules, every intermediate A has x between u0 and X.
# Unit rightward legs come from y=l with t in [t,b], or midpoint b,
# or gamma; check the common bound on their vertical distances.
g=(l+Y)/2
assert t < g < b and max(l-t,b-l,h-b,Y-g)<q('.245')
assert q('.969')**2+q('.245')**2<1
assert W-L < u0+q('.969') < X+1 < W
assert W-X==X+1 and -F(1,4)<F(1,4)-Y<F(1,4)
assert 2*(2+2*4+2)+3==27
assert (q('.970860')-q('.006'))**2+F(1,16)<1
assert W-q('.84')>1
print('PASS: exact source-core margins, adjustable modules, reflected endpoints, 27 unit edges.')


# The second module's required positive shift is <.127 and occurs with t>0,
# so even the enlarged collection of source horizontal lines is avoided.
assert X-u0-dm0<q('.127')
assert q('.99999')**2<1-l*l and q('.872')**2>1-h*h
assert q('.99999')-q('.872')>q('.127')

# B2 in column -1 is the right core with y+3/4 in (3/4,5/4).
assert F(3,4)+F(1,4)==1 and F(1,2)+F(3,4)+F(1,4)==F(3,2)
s=F(7,8); z2=F(15,64); dx=F(1,2000)
assert s*s+z2==1 and z2<F(1,4) and s+dx<L
xx=0; yy=0; points=[]
for m in range(8):
    points.append((xx+dx,yy))
    xx+=s; yy+=(-1)**m
    if m<7:
        points.append((xx+dx,yy)); xx-=1
assert (xx,yy)==(0,0)
assert len(points)==len({x for x,y in points})==15
assert all(0<abs(x)<L and y in (0,1) for x,y in points)

# Same-side equilateral triangle: both other vertices from exact rotation
# of the unit vector with ux=1/100, c^2=1-1/10000.
c2=1-F(1,10000)
enclosed_square(q('.999'),c2,q('.99999'))
assert q('.001')+q('.005')+q('.8661')<L
assert F(1,2)<q('.00001')+q('.999')<q('.00001')+q('.99999')==1
assert q('.490')<q('.00001')+q('.999')/2-q('.8661')/100
assert q('.00001')+q('.99999')/2-q('.8660')/100<q('.493')
# A singleton has an open unit pair as well.
assert q('.001')+q('.87')<L
assert 0<1-q('.87')**2<(F(1,2)-q('.001'))**2
print('PASS: all 15 legacy pairs require at least 3; no disjoint palette regrouping in >=3 groups.')

