# Pair and sign structure of a three-list five-primary with two cuts at each parent

Independent hand refinement of the [double-cut spanning reduction](three-list-five-primary-double-cut-spans-v1.md), not required for its spanning or mixed-edge conclusions. Use exactly its fixed hypotheses, W of exact order five with a third list, and two actual true cuts from each strict parent. Use the exact received activations by local no masking and the disjointness within each comparison proved there. This note does not exclude 2/2 or any full primary.

## 1. One shared cut, and necessarily on complementary phase sides

Write the two W-private labels relative to the parents as d (retained by A, not B) and k (retained by B, not A). On either side the two cuts cover all four shared labels. Exactly one cut from B avoids k, hence lies in the three labels shared at all vertices. Its two labels have the same AB role because they occur on the same true Γ_W arm through B. The AB roles agree at both strict sites. At A the two cuts have opposite strict comparisons to B, so that B pair must be one of A's two cuts. Call it P. There cannot be another such common pair: two disjoint common pairs would need four labels shared among all three. If h is the third shared label, the other A cut is dh and the other B cut kh.

For the shared pair P the actual arms from A and B compare to the other parent with the same inside/outside sign. Viewed in angular order on Γ_W, either both arms face the other parent or both face away. Since A and B are consecutive hexagon slots on Γ_W, the two arms therefore have opposite small phase signs, as also follows from transverse adjacent-slot disjointness. Thus a received pair necessarily repeats across the two ends and the two signs; it is not correct to pretend the four received pairs are all distinct.

## 2. Reverse arms and when a full active cycle is impossible

For x retained by both W and A write a(x)=+1 for its inside full support role at W relative to Γ_A, and −1 for its outside role. Define b(x) similarly for comparison to B. Let τ=+1 or −1 be the common AB role for the labels of P (inside or outside). These roles were obtained from the true strict components. The two members of P have opposite a-roles and opposite b-roles; also a(d)=−a(h), b(k)=−b(h).

At W the short branches of Γ_A have opposite strict signs relative to Γ_B. For either label x in P the endpoint tangent exclusion from its true arm through A on Γ_W allows only the Γ_A branch with Γ_B sign τa(x). For x in dh it allows only the branch with sign −τa(x). Indeed the tangent at A of the P arm has strict projection of sign τ to B−A; as a tangent to Γ_A at W it has that same strict sign to B−W. The opposite tangent changes sign. An inside hue can approach W only in the tangent direction into its actual arm, an outside hue only in the opposite direction (or it has neither); use the two-point comparison of [retaining matching v3](strict-edge-retaining-primary-matching-v3.md) §2. The same formulas apply with A,B exchanged.

On the short Γ_A branch through W of Γ_B sign b(h), k is absent (its full side is b(k)=−b(h)). The tangent exclusions leave one member X∈P with a(X)=τb(h), and exactly one of d,h. Both remaining labels are compulsory by the singleton test against A, so this is an actual reverse pair-arm at W. Since X is also retained by B it necessarily has b(X)=b(h). Thus a(X)b(X)=τ, which then holds for both P labels because they are opposite in both roles. Likewise the d-free Γ_B branch has sign a(h) toward A, and its reverse pair chooses Y∈P with b(Y)=τa(h), a(Y)=a(h).

There are two possibilities.

* If a(h)b(h)=τ, then X=Y and the reverse pairs are Xd on Γ_A and Xk on Γ_B. Both pairs are robust at W by their actual arms, and therefore nonactive there. The three mandatory active edges are P, dh and hk. No active five-cycle can contain these while omitting both Xd and Xk: in such a cycle the endpoints d,k of the path d–h–k must connect one each to the two endpoints of P, so X must connect to d or k. By the already established spanning conclusion, this sign branch has exactly four active edges, a spanning path, not a full active cycle.
* If a(h)b(h)=−τ, then X≠Y and the reverse pairs are Xh and Yh. This proves a fixed attached arm at W on both parent circles in h, hence the h component is not locally trapped on either circle. No active-cycle exclusion is claimed here.

The reverse-arm calculation uses existing side roles at W, strict opposite branches and two-point tangent exclusions, not any full support confinement around a parent deduced backwards from its own component.
