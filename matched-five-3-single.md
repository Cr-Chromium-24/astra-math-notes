# A single-private low primary between two active pentagons

Working mathematical manuscript. Hand proof; not peer reviewed. Use the [fixed two-cycle setting](matched-five-2-two-cycles.md). Here the only assumptions on the edge are that the two different five-lists have active five-cycles, neither private passage occurs, the high component has no four–five edge, and the sample satisfies the stated terminal rules. In particular we use no assertion that every matched vertex in the component is cyclic.

Place Y=0, X=e₀ and write X,U,L,Z,M,V=e_(60j) for j=0,…,5, N=U+X. Suppose

                 S(Y)=abcdh,    S(X)=abcdk,    S(U)=kab.

Set uⱼ=e_(60j+t), yⱼ=S(uⱼ), xⱼ=S(X+uⱼ), with generic offsets as in [the primary table](neither-five-1-primaries.md). We use [the fan, §§1–2](neither-five-3-contact-fan.md). In particular every hue at either center has two distinct nonantipodal true contact rays. Against any witness, some ray has strict projection and all strict signs agree, by nonstraddling. Call this the role toward that witness, positive for pointing toward, negative for away. The full support of that hue near the witness lies respectively inside or outside the unit disk about the center, allowing its boundary. For a pair active on arcs cofinal at the witness the two roles are opposite: apply the fan sign comparison on the interior radii and take limits using one strict ray per hue. At Y two opposite generic slots together have at most three central letters: the directions perpendicular to their axis are strictly in two different fan gaps, whose respective letters have true rays of both signs and so are absent.

## 1. The three exact arms and two omissions

By the primary table ab is active at Y and ka,kb at X, with those exact pairs cofinal at U. Name a to have positive role toward U at Y; b has negative role. Name c,d so that the robust order at X is k,c,b,a,d (in one orientation); this is possible since the active cycle there has the two indicated edges at k.

On Γ_X near U the upper and lower offset lists are
                   
                      x₂(+) = ka,       x₂(−) = kb.

Indeed the positive-offset side lies strictly inside the disk of Y, excluding b, the other outside excluding a. Singletons against X fail. Thus k passes at U on Γ_X, so L,N lack k by transversality.

Near X on Γ_Y, exactly one punctured side is a constant pair P within abcd, and k occurs throughout the other side. For at a point very close to but distinct from X, absence of k forces an exact pair by the singleton test and punctured order bound at X. This condition and the pair are both open and closed on each short punctured side: a change would require a third label. At least one such side exists by nonpassage. Its pair is robust at X by the arm and so is ab,bc or ad. Both sides cannot be of this kind, since each would give a true direction at X of a or b, at bearings 90° and 270° respectively. They would compare oppositely to U, yet a,b there have the same role by the activations ka,kb at X.

Call the side with P the s side, s=+ or −. Thus the roles at X toward U of a,b are both s, that of k opposite. On Γ_Y near U this gives
                   
                       y₁(s) = k,        y₁(−s) = ab.

Indeed the positive side is strictly outside the disk of X; on the side without k the singleton test applies against Y. These short arcs and the x₂ arcs above hold on the punctured intervals, not just on sequences.

If s=+, both L and N lack a: on each of Γ_L and Γ_N the arm through U with tangent bearing 270° goes strictly inside both disks of X,Y, so only a is possible, giving genuine points of a. For s=− use bearing 90° exterior to both disks, forcing b and excluding b at both L,N. Thus L,N are low since they each lack two labels and have a five-neighbor. Write f=b for s=+ and f=a for s=−; in particular

                       S(L), S(N) ⊆ fcdh.

Also V cannot have list kab. Otherwise where y₀ sends k both y₁,y₅ must be ab. Then y₂, which cannot send, is disjoint from ab but opposite ab, contrary to the bound of three.

## 2. The fixed complementary pair

L is not a robust cdh triple. Otherwise U,L are complementary robust triples with poles Y and B=U+L=2U−X. By [the pole comparison, §2](equal-four-1-contacts.md) B retains at least two of k,a,b. If just two, take their fixed common arc approaching U in §1. On a short segment of Γ_L about B the only possible covering letters from kab are those two. The constant-projection argument of that comparison therefore puts sufficiently short nondegenerate compact pieces of the common arc on a unit circle centered on that segment. But such a piece determines its center, X or Y, neither arbitrarily close to B.

Thus B carries all kab. The ka,kb arcs on Γ_X are off U strictly exterior to the disk of B by external tangency. Hence all three supports near B lie exterior to the open disk of U by nonstraddling. This contradicts kab coverage of Γ_L crossing Γ_U at B.

On the −s side y₂ avoids ab and lacks k, so it is an exact **fixed** pair Q in cdh. Indeed a cofinal triple there or two different cofinal pairs within cdh would make L a robust cdh triple by [the short shift, §1](equal-five-edges-1-rules.md), which uses only low order and those central letters at Y. Shrink the interval; compulsory closed memberships extend to the entire short side. There are no additional letters on that side except possibly at nongeneric offsets. On the s side every generic y₂ is Q or contains f and at least one letter of Q. This follows from low order at L and the same no-second-pair test.

If f appears on the s side at a generic slot, L has exact list f+Q and is robust by its transverse f witnesses Y,U. Moreover **some** q in Q has fq active at Y. Indeed at the slot of f the two roles toward the slot must occur among its letters: otherwise all their supports are confined locally to the same radial side, against coverage. Take q of opposite role to f. For a generic radius avoiding perpendicularity to the five chosen directions, the two labels cannot be robust neighbors since their chosen common contact would have to take both strict signs. Thus fq is active by cyclicity. In this case, writing Q=qp and cdh=qpr, the active order at Y is forced:
                   
                (other of a,b), f, q, p, r.

This is because ab and Q are also active, and these three consecutive edges prescribe the remaining two of a five-cycle. Without any such f occurrence, Q passes through L on Γ_Y in both its letters, so neither occurs at Z. These conclusions restrict a single-private primary; they do not exclude it.
