# Low central transverse selectors: two more exact C-shadow rules

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Use the complete stock-cover geometry, parity notation $e=2,f=1,g=3$, normalization A=0123, singleton caps $P,P_B$ and C holes of [the aligned-shadow theorem](detuned-hex-low-aligned-primary-elimination.md). As there, the entire range is $0<\epsilon\le\sqrt5-2$, $t=(1-\epsilon)/2$, and the C hue of each actual tile and each chosen point hue are unrestricted within six names. Closed-tile offers are allowed. These two additional probes exploit shared primary matches at offsets $e$ and $g$, not at offset zero as before.

**Result.** Given the same primary word enumeration, these probes rule out eight additional normalized words outright, uniformly in the entire low interval: 0214, 0341, 0345, 0451, 2304, 2314, 2410, 2451. In the two further cases B2345 and B2405 they force the actual C hue to equal respectively the parity word 1045 or 5341, with no periodic selector assumption. These two forcing conclusions do not alone prohibit any selector. With the former six aligned cases and 3214, 15 of the 26 cases are excluded. The explicitly remaining 11 are in the table below. As with the first note, not a general plane coloring theorem.

## 1. The horizontal-parity match probe

Put $u=(-3t/4,1-t/8)$. This is in the open B gap at its height, since $\epsilon-(1-t/8)=-15t/8<-3t/4<\epsilon$. It lies strictly in $A_{00}$ (its sum is $1-7t/8$) and $C_{00}$ (local coordinates $(-1+t/4,-t/8)$). Thus its only primary hue is $A_0$. With cap vertices numbered as before, the following entries are $64(Q-4)$:
$
\begin{array}{c|cc|l|l}
\text{tile}&\text{near vertex}&\text{far vertex}&\text{near}&\text{far}\\\hline
A_{1,0}&0&3&-176t+67t^2&192-328t+91t^2\\
A_{-1,1}&0&1&-80t+67t^2&48t+3t^2\\
A_{0,1}&0&1&-256t+67t^2&3t^2\\
B_{-1,0}&0&1&-256t+67t^2&3t^2\\
B_{0,1}&1&0&-48t+3t^2&80t+67t^2
\end{array}
$
The signs are strict on $0<t\le1/2$. Actual cap edges exist by interior approximation and interpolation. Thus if $A_0=B_e$, the fourth row blocks the primary offer and $u$ must select C. In that case the listed cap hues include all four A hues and $B_f$.

For every actual index of parity $w$, the same translated argument implies
$
 A_w=B_{w+e}\quad\Longrightarrow\quad
 \text{C at parity }w\text{ excludes the entire A palette and }B_{w+f}.
$
The geometric inversion $J=(2\alpha,0)-\mathrm{Id}$ swaps A/B and flips the vertical C parity $f$. Apply the same rule in the reflected framework at primary parity $w+e$ and translate back; it follows under the same hypothesis that
$
 \text{C at parity }w+g\text{ excludes the entire B palette and }A_{w+g}.
$
Neither rule assumes any choices on the C-free region other than on the actual singleton caps.

## 2. The opposite-diagonal parity match probe

The point $v=(3/10,18/25)$ lies strictly in B and C and not A. Its native row has height .72. A's successive sections end at .28 and start at 1, whereas B's relevant section is $(\epsilon,1.28+\epsilon)$, and .30 lies inside because $\epsilon<1/4$. Its local coordinates in $C_{00}$ are $(.30-\alpha,-.28)$, with all three absolute coordinates/sum strictly less than 1. The raw offers are exactly $B_{00},C_{00}$. The next two rows give $10000(Q-4)$ from $v$:
$
\begin{array}{c|cc|l|l}
\text{tile}&\text{near vertex}&\text{far vertex}&\text{near}&\text{far}\\\hline
A_{-1,1}&2&1&-23356+26400t+40000t^2&12444+23200t+10000t^2\\
A_{0,1}&0&1&6044-59400t+30000t^2&6044-16800t+10000t^2
\end{array}
$
For the first near polynomial use $t\le1/2$ to upper bound it by $-156$. The second near is negative already on $3/8\le t\le1/2$ (bound $6044-44400t<0$); the second far decreases up to $1/2$ and there equals 144. The first far is positive. The full low interval has $3/8<t<1/2$. So if $B_0=A_g$, the primary hue at $v$ is blocked by the first cap and the resulting C choice cannot be $A_f$ by the second cap.

Translating over all actual indices gives, with reflections $J$ as before,
$
 B_w=A_{w+g}\quad\Longrightarrow\quad
 \text{C at parity }w\text{ excludes }A_{w+f},\quad
 \text{C at parity }w+e\text{ excludes }B_{w+e}.
$
The second statement is the reflected first: swap stock names at primary parity $w+g$, and then $w+g+f=w+e$ is both the resulting C parity and the B donor parity. These rules are valid also if a chart's two literal hues happen to coincide.

## 3. Exact word table and scope

A reproducible calculation is as follows.
1. For each normalized primary word and each C parity $v$ exclude $A_{v+g},B_{v+e}$ by the baseline strict caps in the aligned theorem.
2. Apply its §2 aligned rule and the two rules above for each matching parity $w$.
3. On each of the upper G and K charts, with raw list $A_v,B_{v+\delta}$ where $\delta=e,0$ respectively, calculate the partial injection $v\mapsto A^{-1}(B_{v+\delta})$ whenever defined. On a directed cycle, the chart is forced to A by the exact two-return or parallelogram proof from [the G/K chart theorem](detuned-hex-transverse-same-four-all-shifts.md). Exclude that A hue at C parity $v$ for G and $v+e$ for K. Swap A/B and use gains $f,g$ respectively for the two reflected chart rules. The gain and anchor bounds used there are strict because $(3-\sqrt5)/2>(\sqrt{13}-3)/2$. For example $\sqrt5+\sqrt{13}<6$ follows by squaring and using $\sqrt{65}<9$.
4. Empty C domains or two repeated singleton parity colors contradict the strict C-only triangular graph. If all domains' union has at most three names, the same graph forces three repeating hues on a native row. The baseline A-to-C cap contact translated by $(0,0),(4,0),(8,0)$ sees all three such C hues at the same fixed A hue; applying any needed parity translate rules out all A hues from this union. The two classes 0425 and 0453 were resolved in the aligned theorem by the two-hole lens and the corner cycle respectively.

Here are the resulting domains on the 20 non-aligned words from that earlier theorem. The remaining eleven are precisely the rows without a veto in the last column.
$
\begin{array}{c|cccc|l}
B& C_0&C_1&C_2&C_3&\text{veto}\\\hline
0214&45&35&45&35&\le3\\
0241&0125&45&5&35&\\
0245&0125&134&45&3&\\
0314&25&0135&45&5&\\
0341&25&45&5&5&\text{repeat}\\
0345&12&0134&45&\varnothing&\text{empty}\\
0415&245&0134&5&23&\\
0451&0124&45&\varnothing&23&\text{empty}\\
2304&5&5&5&5&\text{repeat}\\
2314&5&05&5&45&\text{repeat}\\
2345&1&0&4&5&\\
2405&5&3&4&1&\\
2410&45&35&45&35&\le3\\
2415&045&03&4&1235&\\
2450&0124&3&45&135&\\
2451&0124&\varnothing&\varnothing&1235&\text{empty}\\
3214&045&5&045&5&\text{repeat (also previous veto)}\\
3245&05&14&05&14&\\
3415&0245&0134&0245&1235&\\
3450&24&15&24&15&
\end{array}
$
Here "non-aligned" abbreviates fewer than two zero-offset matches; some listed words have one. This computation performs no identifying of actual C tiles modulo parity in a hypothetical coloring. Every domain follows for **each actual C tile** from its own translated witness. Only where its domain is singleton does a periodic C-hue assignment follow, and choices of point hues are never assumed periodic. Nor do the remaining domains assert actual selector feasibility. The weak and finite strict phase stability conclusions transfer exactly as in the aligned theorem.

One qualitative consequence for the newly forced B2345/C1045 row is already available: the [undetuned skew obstruction](skew-three-stock-no-selector.md) has a strict finite witness in that precise stock labeling, so its obstruction persists for a nonempty interval of sufficiently small positive $\epsilon$, now even for arbitrary C labeling with those primary words by the present forcing. This is a qualitative interval with no explicit endpoint and is not counted in the 15 all-low exclusions.
