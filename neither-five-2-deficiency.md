# A low five-site switch without a disjoint active mate

Working mathematical manuscript. Hand proof; not peer reviewed. Use [Part 1](neither-five-1-primaries.md), including the same sample and no-four–five condition. Here Y may be **any** five-site of the component. The argument does not need the binary-component supplement.

## 1. Deficient switches

Write S(Y)=ad+R with |R|=3 and missing label k. Suppose D on Γ_Y is a low switch with S(D)=adk and switched pair ad. Call it deficient if no pair in R is active at Y. A low switch always has such a three-letter list: the nonsenders require at least two letters and the other samples supply k. It is a robust triple by [the short shift argument, §3](equal-five-edges-1-rules.md), which uses just this list, the status change and the two central letters at Y.

If it is deficient, **all of Γ_Y is covered by a,d,k**. Otherwise a generic interval carries only R. No singleton or exact pair is possible there; a common R interval is impossible too, since its translate by D−Y would exclude all R by transversality at an interior offset, against complementary coverage of Γ_D. This proves the coverage by closure.

Take Y=0 and use degree angles. Write Wⱼ=e_(60j), D=W₁, X=W₀, T=W₂ and uⱼ=e_(60j+t), yⱼ=S(uⱼ), rotating the frame as needed. Near D

* y₁=ad forces both y₀ and y₂ to send k;
* y₁ carrying k forces both y₀ and y₂ to be nonsending, with d or a required by the coverage.

Thus both neighbors are switches. Neither can be low: two adjacent low switches have disjoint switched pairs by [the switch comparison in §1](unequal-five-1-axial.md), which uses only their two low lists and the center. Both X,T are high.

## 2. Distinct omissions and the two sides

First consider an end having a whole generic side with y₁=ad. On this side
                   
                       X+u₂,       T+u₀

approach D with k excluded by the sending columns y₂,y₀ respectively. Each can use only a,d and must carry both against its center unless that center lacks one of a,d, in which case it must carry the missing letter. Each center omits at most one letter. If any one letter were compulsory at both translates, the two resulting arms through D of that letter would have directions 210° and 90° (or both reversed). These give opposite strict signs against the witness Y of bearing 240° at D. Thus the high neighbors must omit distinct letters of ad, one each.

Now assume **at least one flank is of order five**, as is automatic if D is a primary on an edge of different five-lists. Such ad-side ends approach the original switch. Indeed stay in a neighborhood of the low list and take an interval generically ad, extending toward a sending sample to the first end of the interior of the closure of the ad status. There the opposite status is cofinal. Work in arbitrarily small initial neighborhoods; at all such ends the same analysis applies. The known five-flank still omits its missing label at the approaching ends by closedness of that support. Thus it omits one of a,d; we may assume this is X omitting a. Every such nearby end has the other flank omitting d.

These switches cannot accumulate at the original one. At any nearby ad-side end of phase s the two translated arms force Fₐ near Y to lie inside the closed unit disk of e_(60+s) for a positive ad side and outside its open disk for a negative ad side (the arm at X+u₂ points toward Y or away, respectively). Take a fixed limiting direction v of a at Y. Its projection on e_(60+s) therefore has the corresponding weak sign at the end. It has a constant strict sign on each sufficiently short punctured side of zero. Thus at most one orientation of ad-side ends is possible on each such side. Infinitely many switches on a side would give both orientations there: between two generic sending samples with a generic ad sample between them, take the two ends of its maximal generically ad interval. These are ad-side ends of opposite orientation. Such three samples exist near distinct changes on that side, by taking disjoint neighborhoods of three switches. This proves nonaccumulation. In particular the original switch itself has whole generic sides of the two different statuses, and T really omits d. No omission has been inferred from a limit of lists retaining the other five.

## 3. Exact pair arms and the second mate

Reflect and interchange letters or flank names if necessary, so y₁=ad on the positive generic side and X lacks a, T lacks d. Reflection interchanges the flanks; the distinct-omission conclusion applies to them both. Then
                   
| slot near D | positive t | negative t |
|---|---|---|
| u₁ | ad | k |
| X+u₂ | contains a | dk |
| T+u₀ | contains d | ak |

On the negative side y₀ has d, y₂ has a by §1 and the omissions. These exclude d,a at y₁, giving exact k. Their columns exclude a at X+u₂ and d at T+u₀, forcing the exact pairs against X,T. In particular D is a low switch at **each** of these five-sites.

Both switches at X,T have disjoint active mates, necessarily pairs in R. Suppose for instance the dk switch at X were deficient. Its positive side carries the sender a, its negative side dk. One flank is Y, the other is H=X+D. By §§1–2, as Y lacks k, H lacks d. Applying the same table in this frame shows that on Γ_H through D one whole side carries the exact pair ak: this is the central pair of the D-list for H, compulsory on the opposite side to the dk arm of Γ_X.

But H+T=2D. On Γ_H every point other than D is strictly farther than one from T. The a arm through D just obtained would therefore strictly straddle the a witness T together with the ad arm on Γ_Y: its positive direction at D is 150°, strictly toward T of bearing 180°. This contradiction gives a mate at X. For the other flank use G=T+D opposite X about D. A new dk arm on Γ_G would be strictly away from X whereas the k arm on Γ_Y of direction 330° points strictly toward X of bearing 300°.

## 4. Application to a low primary

At any low primary of a different five–five edge at least one endpoint has a low switch there with a disjoint active mate. With a single private letter at the primary there is a switch at one end by [Part 1 §2](neither-five-1-primaries.md). Its flank at the other end misses a label outside the switched pair, so deficiency fails by §2. With two private letters both ends have a switch. If one is deficient §3 gives a mate at the other.

In particular this argument applies on the original neither-passage edge itself if it has a low primary. It does not exclude a deficient switch at one end, nor presume that a primary is low.