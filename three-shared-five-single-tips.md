# The single-activation five-tip residual: the two further neighbors

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the [low-tip result](three-shared-five-low-dual.md), including ordinary terminality and (T3),(R4) (no high edge shares four labels; on three-shared edges no four-end sends exact central-pair intervals). With angles in degrees,
\[
 Y=0,\ C=e_0,\ X=e_{60},\ D=C+X,\ E=C-X,\ F=X-C,\ P=C+E,\ W=2X,\ L=X+F ,
\]
\[
 S(Y)=icdhg,\quad S(C)=ijcd,\quad S(X)=ijhg,\quad
 S(D)=cd\text{ or }cd\text{ with one of }h,g.
\]
Only \(cd\) activates at \(C\), only \(ij\) at \(X\). The word activation refers to pairs of the center's own labels that are the exact list throughout an open interval of its unit circle. Exact \(cd\) intervals approach \(D\) on \(\Gamma_C\). Letters within each private pair may be renamed.

## 1. The synchronized intervals

On every exact \(cd\) interval of \(C\), on dense open subintervals, we have
\[
                   C+u:cd,\qquad X+u:ij,\qquad Y+u:hg                  \tag{1}
\]
as exact lists. Here \(u\) is a unit direction. Indeed translate by \(X-C\) and apply the central-only test at the single \(X\), then exclude both pairs at \(Y+u\) by transversality and apply the singleton test against \(Y\). Conversely every exact \(hg\) interval of \(Y\) gives (1) on dense open subintervals by translating to \(C\). We avoid finitely many parallel radii in these arguments.

Near \(E\) on \(\Gamma_C\) the letters \(h,g\) cover. Otherwise the only activation \(cd\) would approach \(E\) there; its translates at \(X\) in (1) would approach \(Y\) on \(\Gamma_X\), contrary to (R4). Thus \(E\) has both \(h,g\), as either alone would pass through against \(Y\).

## 2. The opposite neighbor \(F\)

The site \(F\) is low. Otherwise on the triangle \(X,F,Y\) the mixed exclusions as in [opposite corner, §3](three-shared-five-four-tip.md) give \(S(F)=ijcd\). But then (R4) gives \(h,g\) coverage near \(Y\) on both \(\Gamma_C,\Gamma_F\), impossible against \(E\) by [two-cover splitting, §2](three-shared-split-projection.md) and (1).

In fact **\(F\) cannot have \(cd\)**. For on subintervals of (1), \(F+u\) lacks \(h,g,i,j\) by transversality against \(Y+u,X+u\), because \(F\) is adjacent to both centers. If \(F\) retained \(cd\), these lists would be exactly \(cd\) by the singleton test, an activation at a low site. That contradicts robust connectedness or the [prepared triple rule](prepared-triple-rule.md).

If neither \(c\) nor \(d\) were at \(F\), the pair \(ij\) would pass there on \(\Gamma_X\) against \(Y\). With just one, name it \(c\). Its failure to pass against \(Y\) gives exact \(ij\) intervals approaching \(F\) on \(\Gamma_X\). Hence
\[
                          S(F)=ijc.
\]
Its \(j\) cannot pass against \(X\) on \(\Gamma_Y\), giving exact \(ic\) intervals approaching \(F\) on \(\Gamma_Y\). Thus \(Y\) activates \(ic\) besides \(hg\).

## 3. The other neighbor \(E\)

If low, \(E\) gives exact \(hg\) arcs approaching it on \(\Gamma_Y\): if a third letter occurs, it cannot pass against \(C\). If high, \(E\) has order four, shares two letters with \(C\) including \(j\), and \(C\) must be pure on the edge by the mixed exclusions with \(Y\). Since \(C\) activates \(cd\), the shared pair must be \(ij\); thus \(S(E)=ijhg\). Apply the low-tip result to \(C,E,Y\) instead of \(C,X,Y\). The private activation at \(C\) fixes the orientation, so \(cd\) intervals approach \(P\) on \(\Gamma_C\).

Consequently (1) occurs on intervals arbitrarily near **both** 60 and 300 degrees. On these subintervals \(F+u\) has \(d\): only \(c,d\) are permitted there, and \(c\) alone is impossible against \(F\). Thus \(X\) has exact \(ij\) intervals approaching each of \(C,W,F\), the three alternating positions of a regular hexagon on \(\Gamma_X\). We have not asserted that any side consists of a full interval approaching the limit, or that the prescribed pattern occurs in some sample.