# A radial triangle test: every thin 12 site in 98303 needs an exceptional word

Use [the bridge](98303-bridge.md), [the antipodal deletion](98303-no-antipodal.md), and [the marking theorem](98303-thin-marked.md). At a signed thin site \(p=0\) let \(I=hc,\ J=sd\) be the two compulsory pairs, in either order. Let \(b\) be the remaining leaf, which is marked. Write \(u,v,w\) for limiting unit directions of the nondegenerate common continua \(K_0,K_v,K_w\) of \(hs,hd,sc\) through zero. On \(I\) bearings the projections of \(u,v,w\) have signs \(+,+,-\) up to common reversal; on \(J\) bearings their signs are \(+,-,+\) up to common reversal. Angles are in degrees.

**Proposition.** Some generic word at \(p\) is exceptional: it has the form \((hb,c6)^3\) up to rotation and choice of which pair to call \(I\). In particular, that hub is 2 if \(b=5\) and 1 otherwise by the antipodal deletion, §1.

## 1. Two adjacent exchanges impose a radial sign

Put \(x=e_\gamma,\ y=e_{\gamma+60}\), with \(e_t=(\cos t,\sin t)\). Suppose both \(x,y\) support \(h,c,b\) and are approached along \(I\) slots on the circle about zero. Assume these approaches have opposite senses: at \(x\) the small angular offsets have sign \(\sigma\in\{+1,-1\}\), at \(y\) sign \(-\sigma\), and **at least one** of the two approaches carries \(I\) on a whole one-sided interval by closedness. Then at every open \(J\) bearing \(\theta\) with \(\sin 3(\theta-\gamma)\ne0\),
\[
             \operatorname{sgn}(u\cdot e_\theta)
                =-\sigma\,\operatorname{sgn}\sin 3(\theta-\gamma).       \tag{1}
\]

To prove this, take \(\theta\) simultaneously generic at all three centers; this suffices by density and strict signs on open \(J\) bearings. For \(n=e_\theta\) the slots at \(x+n,y+n\) must be \(hb,c6\) in one order, by exactly the translated-triangle argument of [the antipodal deletion, §2](98303-no-antipodal.md): each center supports \(h,c,b\) with robust \(hc\) and the first slot at \(n\) is \(sd\). In particular these three slots are all exact pairs.

Let \(T\) be rotation by \(90^\circ\), and write
\[
                A=n\cdot Tx=\sin(\theta-\gamma),\qquad
                B=n\cdot Ty=\sin(\theta-\gamma-60).
\]
The three numbers \(0,A,B\) are distinct. Consider first-order radial displacements at the three translated points, radial relative to their own centers \(0,x,y\). By small rotations and translations of this unit triangle we can prescribe these displacements by *any affine function* \(l\) on the coefficients \(0,A,B\), respectively: the infinitesimal motion at the point \(z+n\) is \(l(0)n+l' Tz\).

We claim that an affine function with the three signs
\[
    \operatorname{sgn}l(0)=\operatorname{sgn}(u\cdot n),\quad
    \operatorname{sgn}l(A)=\sigma\operatorname{sgn} A,\quad
    \operatorname{sgn}l(B)=-\sigma\operatorname{sgn} B                    \tag{2}
\]
would realize the forbidden genuine palette \(db6\). Indeed, at the first point the \(s\) label is impossible for sufficiently small such motions of positive parameter: the moved point has distance excess over one from zero of first-order sign \(\operatorname{sgn}(u\cdot n)\), and the opposite strict comparison to a fixed point of \(K_0\) sufficiently near zero along the limiting approach \(u\). Thus \(d\) is genuine by nonstraddling and the two-label neighborhood. Similarly at a position with the whole one-sided \(I\) arc into \(x\) or \(y\), that arc has limiting direction \(\sigma Tx\) or \(-\sigma Ty\). The same argument excludes its \(h\) or \(c\) label from the corresponding translated slot, leaving only \(b\) or 6 respectively.

At the possibly non-interval position \(z=x\) or \(y\), let \(m\) be the \(h\) or \(c\) label to exclude. Choose genuine \(m\) points \(z+a_k\) approaching along the stated limiting ray (by genuine approximation to the given \(I\) approaches). At the point \(z+(1+r_k)n\) where
\[
           r_k=n\cdot a_k+\sqrt{1-|a_k|^2+(n\cdot a_k)^2}-1
\]
the distance to \(z+a_k\) is one, so \(m\) is excluded and the other label genuine. The nonzero \(r_k\to0\) have the prescribed sign for all large \(k\). To keep this equality exact, anchor the new triangle at \(z+(1+r_k)n\) and rotate each of its two difference vectors by \(t_k l'\) **radians** where \(t_k=r_k/l(n\cdot Tz)>0\). The first-order radial displacements at the other two positions are still \(t_k l\) evaluated at their respective coefficients, with errors \(O(t_k^2)\). Thus their genuine labels persist as just proved. This establishes the claim, including when no second uninterrupted \(I\) arc is known.

Consequently (2) is impossible. An affine sign prescription on three distinct real arguments is impossible precisely when the middle sign differs from both outer signs. In the order of \(0,A,B\) this requires the first sign in (2) to equal
\[
             \sigma\,\operatorname{sgn}(AB(A-B)).
\]
For instance if \(A,B>0\) the sign is \(\sigma\operatorname{sgn}(A-B)\), and the same holds for two negative arguments; for opposite signs it is the negative of this. Since \(4AB(A-B)=-\sin 3(\theta-\gamma)\), this proves (1).

## 2. If all words are ordinary

Assume now every generic word alternates \(b\)-bearing lists with \(I\) or \(J\). Every generic projective axis has an active end, so \(w=-v\) as in [the marking proof, §1](98303-thin-marked.md). The \(u,v\) projection product determines the active pair on the axis. Let \(\alpha\in(0,180)\) be the angle of \(u,v\). Interchanging \(I,J\) if necessary replaces \(v\) by \(-v\), so assume \(\alpha\le90\). Rotate and reflect coordinates to put \(u=e_{-90}\), \(v=e_{\alpha-90}\). Then the \(J\) axes are precisely
\[
                    0<t<\alpha \pmod {180},
\]
and \(I\) the remaining open axes. These descriptions apply on generic charts off the two normal directions. At the \(v\)-normal \(\alpha\) the orientation of the active end stays fixed in a neighborhood on both sides, by the tangent-disk argument of the marking proof, §1.

On the real line of angles let the bit be 1 when \(b\) is present, 0 otherwise, defined on the dense open generic charts. Its value flips every \(60^\circ\). Call an open interval pure if every generic chart in it has the same bit at the given bearing. Maximal pure intervals have length at most 60. At either endpoint the other bit occurs arbitrarily close, on the other side. These assertions use only density and local constancy, not finiteness of the intervals.

Consider such an endpoint \(t\), away from the \(0,\alpha\) axes modulo 60. The three projective axes of this hexagon have fixed types in a neighborhood. Two are alike; choose adjacent spokes of that repeated type. They have opposite bits on the interval and exchange bits on a sequence on the other side. Thus §1 applies to this pair or its renamed version. The opposite pair has active bearings densely on the projective interval of its type: on every generic axis of that type one orientation is active, and (1) is invariant under adding \(180^\circ\) to \(\theta\). On this interval \(u\cdot e_\theta\) has constant strict sign for a continuous choice of representatives. Therefore **no** spoke of this hexagon can lie in the open interval of the opposite type: the sine in (1) changes sign there. This proves that all three axes are of the same type. It has to be \(I\), since the \(J\) interval has length at most 90.

## 3. The number of bit changes

If \(\alpha\ge60\), the three axes cannot all be \(I\), so every endpoint is at \(0\) or \(\alpha\) modulo 60. Endpoints at \(\alpha\) modulo 60 are impossible by the fixed orientation there and the shift rule. Thus the possible endpoints already occupy at most one position modulo 60.

If \(\alpha<60\), the all-\(I\) endpoints away from the two normals must lie, modulo 60, in \((\alpha,60)\). At each such endpoint \(\gamma\) in this interval use the adjacent spokes \(\gamma,\gamma+60\). On \(0<\theta<\alpha\) we have \(u\cdot e_\theta<0\) and \(\sin 3(\theta-\gamma)<0\). By (1) the side of \(I\) at the first spoke must have \(\sigma=-1\). Thus on any maximal pure interval with such an endpoint the bit must be 0 if it is a right endpoint, and 1 if a left endpoint. There cannot be two such endpoints inside \((\alpha,60)\): any pure interval through a generic point strictly between them would have its left and right endpoints within that closed subinterval, with incompatible values. This also precludes any accumulation there.

Hence in either case the set of endpoints modulo 60 is finite and has at most two positions, including the possible position zero. On each intervening interval the bit is constant on generic charts, by density and the endpoint description. At each endpoint it must flip by maximality, while after a \(60^\circ\) shift it must also flip. There is thus exactly one endpoint modulo 60, and every maximal interval has length 60.

The three bit-zero arcs of length 60 have disjoint interiors modulo 360, one orientation of every projective axis away from endpoints. At most two of them have either normal axis in their interior. The third therefore has one fixed pair on all generic bearings throughout. By closedness it contains a full common arc of length 60 of that pair, contrary to [strictness in the bridge, §5](98303-bridge.md). This proves the proposition.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
