# Inheritance of the six labels along a sparse tail

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the infinite sparse chain and notation of [limiting cells](two-shared-limiting-cells.md). Discard a bounded forward part to use the [no-third-step theorem](two-shared-no-third-step.md). All statements here concern the actual charts, before taking limits.

## 1. Inherited labels

Let \(H_i\) denote the two exterior letters at site i. The three groups \(A_i,B_i,H_i\) are ordered by the outgoing step, not by a fixed orientation in the plane. Under the split rule the next \(A,B\) each take one member of the current A and one of the current H, and the next H is the current B. Write
\[
 A_i=x_i y_i,\quad H_i=\eta_i\theta_i,\qquad
 A_{i+1}=x_i\eta_i,\quad B_{i+1}=y_i\theta_i .
\]
Let \(\alpha_i=+1\) if \(x_i=x_{i-1}\) and \(-1\) otherwise. Let \(\beta_i=+1\) if \(\eta_i=y_{i-2}\) and \(-1\) otherwise; this uses \(H_i=B_{i-1}\).

Then \(\beta_i=-\alpha_i\). To check it, drop the starting subscript and write the three groups at sites 0 through 2 as
\[
     xy,cd,\eta\theta;\qquad x\eta,y\theta,cd;\qquad
                   zc,wd,y\theta ,
\]
where \(z,w\) are x and \(\eta\) in some order, and c,d are named by the selection at site 1. The old partition \(xy\eta\mid cd\theta\) splits each of the three groups at site 2, with z,w,y on one side, c,d,\(\theta\) on the other. Choosing z and y together, or c and \(\theta\) together, would repeat that partition at site 3. This is precisely the prohibited equality \(\alpha_2=\beta_2\).

In particular if \(\alpha_2=-1\), the groups at site 3 are
\[
                        cy,\ z\theta,\ wd .
\]
If also \(\alpha_3=+1\), the groups at site 4 are
\[
                         cd,\ yw,\ z\theta .
\]
This is a recurrence of \(xy\eta\mid cd\theta\) **with reversed roles**: the type of the old A endpoints is that of the new B endpoints. If instead \(\alpha_3=-1\), the first two groups at site 4 are interchanged. In this latter case, if \(\alpha_1=-1\) as well, then \(w=x\), and **both** old partitions recur.

## 2. Geometric sign constraints

Put \(f_i=+1\) for F and \(-1\) for S. Let \(p_i=+1\) if \(x_i\) is the inner label at \(O_{i+1}\) relative to the circle of \(O_i\), and \(-1\) if outer. We have
\[
             \alpha_{i+1}=p_i p_{i+1},\qquad
             \beta_{i+2}=p_i f_{i+1} f_{i+2}.
\]

Indeed write \(O=O_i=0,\ X=O_{i+1}=e_0,\ Y=O_{i+2}\) in the current frame. The actual shared pair arm at X on the circle of O points vertically up or down, with sign \(\sigma\). When the arm points up, the translate at 300 takes the inner label of \(A_i\), and the translate at 60 the outer one, by [the split table](two-shared-mixed-order.md). When down the roles reverse by reflection. Since the first of these translates gives the next outgoing type in F and the second in S, we obtain \(p_i=\sigma f_i\). The same vertical arm at X has projection sign \(\sigma f_i\) toward Y, by the bearing of \(Y-X\) in [growth §2](two-shared-turn-growth.md). Thus \(x_i\) is inner at Y exactly when \(p_i=+1\), proving the first formula.

On the circle of Y through X, the two labels of \(B_{i+1}\) cover locally: otherwise an arc using only the shared pair \(A_{i+1}\) would activate a cross at Y. At X consider the side pointing vertically up in the frame of site \(i+1\). Its bearing in the old frame is \(30+t_{i+1}\) for F and \(330-t_{i+1}\) for S. It projects positively on the upper representative near 60 of an interior \(B_{i+1}\) activation at X in F, and negatively on the upper representative near 120 of one in S. Such radii are available arbitrarily close to the respective representatives by the translated intervals. The label \(y_i\) of this pair has strict limiting sign \(\sigma\) on the chosen upper representative, by its true vertical direction at X on the circle of O and duality. The other label has opposite sign. Thus the upper side in the frame of site \(i+1\) carries \(y_i\) exactly when \(p_i=+1\).

Near X on the circle of Y the old bearing 180 in the frame of site \(i+1\) is the predecessor position for site \(i+2\). In the latter chart the colors there are g before the position and h after it, by [growth §1](two-shared-turn-growth.md). The upper side just tested corresponds to decreasing bearings at 180, hence carries h if \(f_{i+1}=+1\) (the next frame reflects), g otherwise. Finally \(\eta_{i+2}\) is h if \(f_{i+2}=+1\), g otherwise. This proves the second formula.

Consequently on an infinite backwards tail with all \(\alpha_i=+1\), the \(p_i\) are constant and \(f_i\) are constant or alternating. On such a tail with all \(\alpha_i=-1\), the \(p_i\) alternate, and \(f_{i+1}f_{i+3}=-1\) by multiplying the second formula at consecutive indices.

*Independently checked AI-assisted working proof; not peer reviewed.*
