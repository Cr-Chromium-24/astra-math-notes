# Two missing-hue classes reach every exact-five rim from inside

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Let six disjoint genuine open hues with dense union cover the plane by their closures and separately avoid unit distance. Work in the same fixed sample with no genuine short relay, so every closed hue splits into compact short-distance classes of diameter at most one, separated by at least one within each hue. Let \(X\) have exactly five closed labels, and call the missing hue \(h\). For any class \(K\), let its inward trace be
\[
T(K)=\Gamma_X\cap\overline{(O\cap K)\cap B(X,1)},
\]
where \(O\) is its genuine open hue. Thus only genuine approaches from the strict inside of the unit disk are counted. All traces are compact and contained in their actual closed classes.

**Theorem.** At least two different h classes have inward traces with nonempty relative interior on the unit circle about X. Together all h inward traces have angular measure at least 60°. For any original Y on the rim carrying h, at least one of these traces lies in a class different from h_Y, hence is at angular distance at least 60° from Y.

## Whole-rim coverage and rigidity of six hulls

Inside \(B(X,1)\), every genuine point of a hue supported at \(X\) belongs to its class at \(X\), by separation. Denote those five classes by \(K_1,\ldots,K_5\). Only finitely many classes of the missing hue meet the open unit disk in genuine points: choose one such point per class, and the chosen points are mutually separated by at least one in a bounded region. At every rim point take genuine approximants strictly inside the disk, possible by density. A subsequence lies in one of the five \(K_i\) or the finitely many indicated h classes. Thus their inward traces cover the entire rim.

Each nonempty trace has an angular hull of length at most \(60^\circ\), with both endpoints attained in the trace. Indeed two actual points in the same class on a unit circle have smaller angular distance at most 60°. Lift all its angles into the closed angular window of length 120° about any one trace point. Ordinary differences in that window are smaller-arc distances, so the extreme difference is at most 60°, attained by compactness. In particular the five anchored traces have total angular measure at most 300°, proving the measure assertion for h.

Suppose at most one h trace has nonempty relative interior. All others are a finite family of closed nowhere-dense subsets of the rim. On the dense complement of their union, the five anchored traces and the one remaining h trace (if any) cover. These remaining traces are a finite closed family, so they cover the entire circle. Fewer than six traces cannot cover, by the 60° hull bounds. With six traces, their hulls necessarily have length exactly 60° and partition the circle into six consecutive intervals of length 60° with pairwise disjoint interiors, since otherwise their union has angular measure less than 360°. Their extreme endpoints are actual points in the corresponding classes, not abstract auxiliary directions.

Take the midpoint ray of the h hull. Each of the five anchored hulls has an actual endpoint at smaller angular separation at least 90° from this ray, by the consecutive 60° partition. A point at positive radial distance \(\rho\le1\) on that ray has squared distance at least \(1+\rho^2>1\) from that endpoint. Thus it cannot lie in the endpoint's class. For sufficiently small \(\rho>0\), h itself is absent, by the exact five-list and closedness. All other hues, if present at this point, must be in their classes \(K_i\) by strict subunit proximity to \(X\). The five endpoint exclusions therefore leave such a point uncovered. This contradiction proves that at least two h inward traces have nonempty relative interior.


No statement about the ranks or unit distances to an original smaller neighbor is inferred. No robust-contact construction is used above.