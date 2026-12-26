# Exact winding leaf bands, including small doubled-cross chains

> Developed with GPT-6.2 Astra Ultra. Two independent internal mathematical reviews and full exact replays passed; not externally peer reviewed.

This document gives the positive local coloring construction used in the certificate for bin (1,3,4). It concerns a genuine selected three-ring path, not arbitrary six-colorings of the plane.

## Half-open thirds and ordinary/large doubled-cross leaves

Write $L=1/3$, and let the middle's phase color be $M(t)=\lfloor3\{t\}\rfloor\pmod3$ on the circle. A self phase of circular norm at least $L$ is proper, including endpoints. For each leaf let $a=\|n\theta_{\rm self}\|$ and $d=\|2n\theta_{\rm cross}\|$. After a leaf gauge translation and swapping its middle neighbors when necessary, those neighbors have phases $t,t+d$ where $0\le d\le1/2$. Each leaf is independent of the other.

An ordinary leaf is colored by angular thirds after an offset zero or half a turn. Its self norm is in $[1/3,1/2]$; its undoubled cross phase is in proper thirds or within $1/6$ of zero respectively. Both signs of either crossed step then receive different colors.

For the large doubled-cross mode, suppose $\beta\in[1/6,L]$, $a\in[\beta,L]$, and $d\ge2L-\beta$. Put $b=2L-d\in[1/6,L]$. The two middle hues differ everywhere. In the first third the unique allowed leaf hue is 2 on $[0,b)$ and 1 on $[b,L)$, extended by adding 1 to the hue on successive thirds. The intervals of a given hue have lengths at most $b$, and differences between its two components have circular norm strictly larger than $L$. Since $b\le a\le L$, the leaf self step is proper, including equality. These are pointwise half-open constructions, not almost-everywhere colorings.

## Small doubled-cross leaves: chain construction

Assume $0<a<L$ and $d<L$. In any third write a phase as $jL+x$, $x\in[0,L)$; subtract $j$ from the actual leaf hue. Allowed relative hues are 1 and 2, with only 2 allowed on the tail $[L-d,L)$. Partition $[0,L)$ into $a$-chains, indexed by start $x\in[0,a)$, following steps $+a$ until the third ends. Let

$$q=\lfloor L/a\rfloor,\qquad \epsilon=L-qa.$$

For $\epsilon>0$, starts $x<\epsilon$ have $q$ internal steps and starts $x\ge\epsilon$ have $q-1$. Alternate the two allowed relative colors along each chain. After its terminal, the next self edge wraps to the next third at start $T(x)=x-\epsilon\pmod a$. The only forbidden wrapping pair of relative colors is terminal 2 followed by next start 1. The constructions below use $d\le a$, so only terminal points can lie in the forced tail.

### Even-chain interval

Let $q\ge2$ be even and $D\ge d\ge0$, with

$$\frac L{q+1}\le a\le\frac{L-D}{q}.$$

In the interior $L/(q+1)<a<L/q$, the displayed integer is indeed $\lfloor L/a\rfloor$, and $d\le D\le\epsilon$. Only starts $x<\epsilon$ may have forced terminals, on even-length chains. Set every start to color 2 and alternate; even terminals are 2 and odd terminals 1. Every wrap to start 2 is safe. At $a=L/(q+1)$, the actual floor is $q+1$, odd, with $\epsilon=0$, all chains have $q$ even steps, and $d\le D\le a$; starts and terminals 2 work. At $a=L/q$, necessarily $d=D=0$; all chains have $q-1$ odd steps, starts 2 and ends 1, safe. This proves all closed interval endpoints.

### Odd-chain interval

Let $q\ge1$ be odd, $j\ge1$ an integer, and $D>0$ with $d\le D$. Suppose $a$ lies in

$$\left[\frac{jL+D}{1+jq},\frac{(j+1)L-D}{1+(j+1)q}\right]\subset\left(\frac L{q+1},\frac Lq\right).$$

Strict containment ensures $\epsilon=L-qa\in(0,a)$ and actual floor $q$. Rearranging the endpoints yields

$$D\le a-j\epsilon\le\epsilon-D.$$

Thus $j=\lfloor a/\epsilon\rfloor$, and $s=a\bmod\epsilon$ satisfies $d\le\min(s,\epsilon-s)$. Odd chains start on $[0,\epsilon)$, even chains on $[\epsilon,a)$. Only odd terminals can be forced, and forced odd starts form the half-open interval $J=[\epsilon-d,\epsilon)$. Successive odd chain starts along wraps are related by $R(x)=(x+a)\bmod\epsilon$, because intermediate even starts subtract $\epsilon$ until reaching the odd interval. The bound implies $J\cap R^{-1}(J)=\varnothing$, including endpoints. Give forced odd starts color 1 and other odd starts 2. Give every even start the color of the next odd start obtained along the wraps. Alternate internal relative colors. A forced odd terminal 2 is followed eventually by a nonforced odd start 2, with all intervening even starts and terminals also 2. A nonforced odd terminal 1 imposes no forbidden wrap. Every even chain ends with its own start color, so its wrap is safe. Hence the pointwise leaf coloring is proper. The displayed endpoint inequalities may be equalities; the strict containment in the floor cell is checked separately.

## Certificate encoding and exact arithmetic

Tag 3 certifies ordinary and large forced leaves. Tag 5 has fields:
```
[5, n, path_index, middle_band, ...eight_fields_leaf1, ...eight_fields_leaf2]
eight fields = [mode, sk, sg, bn, bd, ck, q, j]
```
Mode 0 ordinary dummy values are $sg=0,bn=0,bd=1,j=0$, and $q$ is ordinary crossed band type 0 or 1. Mode 1 uses $\beta=bn/bd$, $sg=\pm1$, $q=j=0$. Modes 2/3 set $D=bn/bd$ and use the above intervals, with doubled-cross band $[ck-D,ck+D]$. The positive self-norm interval $[a_{\min},a_{\max}]$ is converted to signed self-angle interval $[sk+a_{\min},sk+a_{\max}]/n$ for $sg=+1$, or $[sk-a_{\max},sk-a_{\min}]/n$ for $sg=-1$. The doubled-cross band is divided by $2n$. Mode 1 uses $[ck+2/3-\beta,ck+1/3+\beta]/(2n)$. Middle self always lies in proper thirds. Verifier checks genuine path mask and never uses missing cross. Every accepted token has exact rational interval inequalities and a positive construction as above. All data integers are safe, and products for rational chain endpoints use BigInt. Failure to find such a certificate is not evidence of noncolorability.

For each cross of radii $r,s$, $\sin^2(\pi\theta)=[1-(r-s)^2]/(4rs)$; for a self $\sin^2(\pi\theta)=1/(4r^2)$. The verifier uses outward rational corner and stationary-point bounds on this expression, necessary angle-derived quadratic inequalities, and closed partitions. The sine-squared enclosures use a directed fixed-point alternating Taylor series and checked Machin interval for $\pi$. All numerical conditions in the constructive proofs are exact, not approximate floating-point checks.
