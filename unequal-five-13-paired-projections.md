# Two paired projections at the repeated row

Working mathematical manuscript. Hand proof; not peer reviewed. Keep the fixed hypotheses and conclusions of [the repeated row](unequal-five-repeated-row.md). In particular Y=0, Wⱼ=e_(60j), X=W₀, U=W₁, L=W₂, Z=W₃, M=W₄, V=W₅. We use C={a,d,r,g}, the lists C+h at Y and C+k at X, kad at U,V, arg at L,M and either ahk or adghk at Z. Put uⱼ(t)=e_(60j+t), yⱼ(t)=S(uⱼ(t)), and write

                       N(t)=L+u₀(t),    T(t)=M+u₀(t),    b(t)=Z+u₀(t).

These approach U,V,Y respectively. We use simultaneous generic offsets as in [Part 1](unequal-five-1-axial.md).

## 1. Two types of samples

First, y₀ always misses k. For y₂,y₄ never send, and y₁=ad forces y₂=rg and y₄=ar by adjacency and opposition, exactly as in [Part 5 §3](unequal-five-5-cusp.md). Thus y₁ and y₅ cannot both be ad, and at least one sends, excluding k at y₀.

On Γ_Y the low switches at U,V have the following implication for small generic offsets:

          y₁ or y₅ misses k    ⇒    y₀=rg,    k at N,T,    d at b.         (1)

In fact a nonsender y₁ or y₅ is ad and its adjacent y₀ is exactly rg by disjointness. The slot b misses r,g and lies in a,d,h. In the low-Z case complementary coverage requires d. In the high case Z has all of a,d,h; ha is robust there, and a,d cannot coexist on a locally constant arc near Y by activation ad at Y. Thus b again has d, and in the high case it is exactly hd. Now N,T avoid d by their columns with b. These slots are covered by d,k since L,M are robust arg triples and h is absent near U,V. So they carry k.

A complementary implication is

        N or T misses k    ⇒    that slot is a singleton d,    y₀=ar,    g at b.     (2)

Indeed say N misses k. Then it needs d as above. Thus y₀ lacks d, and b lacks d. If y₀ contained both r,g, the same argument as for (1) would require d at b. Hence y₀ is ar by its activity and size restrictions. This excludes a at N as well. The slot b is confined to h,g, with g compulsory by the singleton test since Z has h. In the high-Z case b is exactly hg.

## 2. Projection coordinates and the component of k

For x near X write uniquely

                    x=u₁(t)+u₅(v),

with both offsets small. These are smooth coordinates by transversality. They come from the two intersections of Γ_x with Γ_Y. In particular x∈F_k excludes k on either projected slot whenever the respective offset is generic, by transversality to its locally constant arc there.

Suppose the component of F_k through X is nontrivial. Take nondegenerate compact connected sets through X in shrinking disks in these coordinates, by the compact-component argument of [the contact tools, §1](equal-four-1-contacts.md). On a subsequence one fixed coordinate ranges in each set over a nondegenerate interval starting at zero on one fixed side. Suppose this is t, and write σ for the sign of that side. For all generic t in the first such interval y₁=ad. By (1) the arc N(t) thus gives a k arm through U in direction σ e₉₀.

For σ positive this arm points strictly away from X, so all k points near X must be outside the open disk of U. But in the displayed coordinates the sign of |x−U|²−1 for t nonzero is **opposite** the sign of t: the expression vanishes at t=0 for all v, and its partial derivative in t at the origin, in radians, is 2V·JU<0. Thus the shrinking connected sets supply k points approaching X strictly inside that disk, impossible.

For σ negative the inside and outside tests reverse. The case of a varying v is the reflection. Therefore **the closed k component through X is a singleton**.

## 3. The nearby records forced by genuine k

There is a second smooth coordinate system, with offsets t′,v′ determined by

                     |x−N(t′)|=1,      |x−T(v′)|=1.

These are again the local intersections of circles near U,V, now with Γ_L and Γ_M respectively. At X the variable-radius derivatives in the offset variables are nonzero, since V·JX and U·JX are nonzero. The derivatives in x give independent normals V,U, so the coordinate map is locally invertible.

Take genuine k points x arbitrarily near X, perturbing in their open sets so t,v,t′,v′ are all generic by the two coordinate systems. Then (1) applies at t,v and (2) at t′,v′. In particular

           y₀(t)=y₀(v)=rg,        y₀(t′)=y₀(v′)=ar,

and the two types each occur cofinally. In the high-Z case this activates both hd and hg at Z in addition to ag from [Part 6 §4](unequal-five-6-synchronization.md).

This proves a detached component and the listed cofinal samples, not a single limiting phase word or existence of the repeated row.