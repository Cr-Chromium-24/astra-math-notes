# Three further actual arcs and a strict bearing cutoff in the low-D branch

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Keep the exact same sample and the hypotheses of [the second robust pole](relay-free-shared-low-d-second-robust-pole-v1.md) and [the split lens](relay-free-shared-second-pole-lens-v1.md). In particular these are the shared-private, h-present, low-D hypotheses, not a new representative and not the high-D branch. The notation is
```
X=e_0,  Y=0,  U=e_{60},  V=e_{300},  R=e_θ,  P=X+R,  q=V+R,  D=X+e_{θ+60},
```
where (e_s) has angle (s) in degrees and (60<θ<120). We have fully robust triples (hct) at (D), (bcr) at (R), and (htr) at (q). Thus (Γ_D,Γ_R,Γ_q) are covered by the unions ({a,b,r},{a,h,t},{a,b,c}), respectively. Relevant established classes are (c_U=c_Y), (b_R=b_P ≠ b_Y), (t_D=t_P=t_X), (h_q=h_Y), (a_P=a_X), and (a_L=a_Y) for (L=D+e_{θ+120}=X+√3 e_{θ+90}). Here equality or inequality of hue symbols with subscripts denotes their class, not simply their hue.

## Further forced arcs

Write (G=e_{θ+60}=D+e_{180}=R+e_{θ+120}) and (K=R+e_{240}).

1. **On (Γ_R), the closed arc (G) to (K) with increasing angles (θ+120 ≤ s ≤ 240) is in (a_Y).** Its open part is inside the Y disk, outside the closed X disk, and inside the D disk. Indeed the closed Y cap of (Γ_R) is ([θ+120,θ+240]), and its closed X cap goes from (Y=R+e_{θ+180}) to (P=R+e_0) in increasing angles. The D cap goes from (G) to (P) in increasing angles: both points are unit from D and the inward bearing of (D-R=e_0+e_{θ+120}) is (θ/2+240) modulo 360. Thus any (t) in that open arc must be (t_D=t_X) and cannot be outside the closed X disk. The arc is strictly more than one from (q=R+e_{300}) (its bearings differ from 300 by strictly between 60 and 120), so (h_Y=h_q) cannot occur on it; any h there would have to be (h_Y) by the Y disk. Complementary coverage forces (a_Y); closure gives both endpoints. In particular this is a full actual arc, not just a membership at (K).

2. **On (Γ_D), the whole closed 60° interval ([120,180]) is in (r_R).** The open interval is strictly subunit from (G) and outside the closed Y disk, since the Y cap of (Γ_D) is ([180,θ+240]). Hence a would have to be in (a_G=a_Y), impossible. It lies strictly inside the R disk: the closed R cap of (Γ_D) goes from (P=D+e_{θ-60}) to (G=D+e_{180}) in increasing angles, as their distances to R equal one and the inward bearing (R-D) is (θ/2+60). It is strictly outside the P disk: (P) has D-bearing (θ-60) and these bearings are all more than 60° from that bearing. Thus b would have to be in (b_R=b_P), also impossible. Coverage forces (r_R), including both endpoints by closure.

3. **On (Γ_R), the whole closed 60° interval ([0,60]) is in (h_P).** Its interior is inside the P disk but outside the closed X disk by the X cap above. Any a or t on it would have to be in (a_P=a_X) or (t_P=t_X), respectively, an impossibility. Complementary coverage gives (h_P), with endpoints by closure. Here (h_P ≠ h_Y) by the prior return theorem.

Each argument excludes the two other *complementary* hues on the specified open arc, not the other three arbitrary hue supports. We need none of these three additional arcs for the cutoff below.

## Bearing cutoff

The exact low-D branch satisfies
```
θ < Θ := 75°+arccos((5/(4√2))).
```
(The arccos is expressed in degrees; (Θ) is about (102.9°).) This improves the old strict upper bound (120°) in that branch.

For (120<s<180), (Z_s=q+e_s) is strictly inside the Y cap on (Γ_q) (that cap runs from (R) to (V) in increasing angles, with endpoints 120 and (θ+180)), and strictly subunit from (R): both lie on the same unit circle about q and their bearing separation is s−120°∈(0°,60°), giving chord 2 sin((s−120°)/2)<1. The Y cap spans (120°,θ+180°), which contains (120°,180°), and these facts remain strict for the perturbation at equality. Thus b cannot occur since (b_R ≠ b_Y); a and c there would be in the Y classes. At (s=150) the horizontal component of (Z_s-U) is (cosθ-√3/2<-1) for (θ ≥ 100). For an exact inequality, (sin10°>1/6) because (3x-4x^3) is strictly increasing on ([0,1/2]), equals (1/2) at (x=sin10°), and at (1/6) is less than (1/2). Also (√3/2>5/6). The strict distance to the (c_Y) witness (U) then excludes c.

Using (V-X=-U), the complex-vector identity (R-√3 e_{θ+90}=2e_{θ-60}), and (e_{150}-U=√2 e_{195}), we have
```
 Z_{150}-L=2e_{θ-60}+√2 e_{195},   and   
 |Z_{150}-L|^2=6-4√2cos(θ-75).
```
In particular this is greater than one for (θ>Θ). We have (Θ>100), since (25°<0.45) radians and (cos25°>1-0.45^2/2>5/(4√2)); also (Θ<120) since (cos45°<5/(4√2)). For (θ>Θ), the distance to the (a_Y) witness (L) excludes a, giving a hole in the complementary ({a,b,c}) cover of (Γ_q).

When (θ=Θ), this last distance is exactly one at (s=150), so one must perturb rather than exclude at that point. Up to the positive degrees-to-radians factor, the derivative in (s) of (|Z_s-L|^2) at (s=150) is
```
2(2e_{θ-60}-U) ·  e_{240}=2(1-2cos(θ-120))<0.
```
Choose a slightly smaller (s) within ((120,180)) so that the a exclusion is strict, while the c exclusion persists by continuity. The b exclusion remains valid on the whole interval. This contradicts the same complementary cover at equality and proves the strict cutoff.

No exclusion for (60°<θ<Θ) is obtained here. In that range the specified (Z_s) tests can leave an eligible anchored hue available; a further argument must force other memberships or obtain a different global obstruction. The arcs and cutoff do not transfer to high D and do not solve planar six-colorability.