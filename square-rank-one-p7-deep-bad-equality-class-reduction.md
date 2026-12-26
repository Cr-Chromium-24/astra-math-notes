# Deep prime-field p7 residual: forced bad equality class census and linked-leaf path reduction

> Working manuscript developed with GPT-6.2 Astra Ultra. Independently checked by two internal reviews as part of the stated proof chain; not externally peer reviewed. The full planar six-colorability problem remains open.

Frozen 27 December 2026 Beijing local date. This is a new scoped necessary-configuration reduction after the mixed lower path completion, not a complete exclusion of p7 deep depth.

## 1. Forced bad same-class edges and class census
Use full-square three cores (0,1,2) and two outsiders (3,4). Genuine paths with middle first are (i,i+1 mod3,3), (i,i−1 mod3,4), and (i,3,4), for each core i. The first two core cycles have opposite orientations as established by the selector checker; relabeling cores/outsiders allows this fixed convention.

At deep integer common α=K e and G∈F7*, the self inverse classes are u_i=1,2,3. All-same already excluded. Every mixed path with exactly one same-class spoke is now excluded unless that repeated-class actual edge is bad equality, by prior higher and lower mixed proofs. Mark that edge forced bad. Every forced bad pair satisfies k=v_7(M_i−M_j)=K and the same normalized inverse class u, with fine-digit difference d=(M_i−M_j)/7^K=±2G u² mod7. Thus any triangle of forced bad edges is impossible: its roots have one common coarse label mod7^K and their distinct fine labels would form a triangle on a cycle C7 of step ±2G u².

The exact class census companion verify-rank-one-p7-deep-bad-equality-class-census.js checks all 3^5−3=240 labeled mixed class assignments. Mark every forced edge as above, reject forced triangles, then search genuine paths whose two leaves share a class different from the middle and whose leaf pair is a forced bad edge. Call such a path linked-leaf, and write d for common leaf self ratio to middle (2 or3 up to sign). Counts:
* 96 forced-triangle assignments impossible;
* 27 have a linked-leaf path with ratio2 but none with ratio3;
* 27 have ratio3 but none ratio2;
* 54 have both ratios;
* 36 have no linked-leaf path.

The 36 unlinked assignments consist exactly of the following shapes, preserving labels/positions: both outsiders share one class; exactly two cores share a class and one other core differs. In 18 assignments the repeated core class is the outsiders' class (4+1 distribution); in the other 18, the outsiders' class, repeated core class, and singleton core class are all different (2+2+1 distribution). The checker verifies all shapes and counts, no geometric realizability claimed in remaining patterns.

## 2. Arithmetic relation on linked-leaf paths
Let middle class v, leaf class u distinct; normalize half-self M_i at residue u_i as in the preceding deep proofs. For a between-class actual cross z_{ij}, orient so residue(z)=u_i/u_j. Put q_ij=a_i/a_j. Deep integer expansion a_i/a_j=M_i/M_j modulo depth 2K e (proved in predecessor). The exact equation (z−q_ij)(1−1/(z q_ij))=a_i a_j has second factor a unit since u_i/u_j≠±1, hence z=M_i/M_j modulo depth 2K e. Extended local logarithm gives
    p_ij L = log(M_i)−log(M_j) modulo depth 2K e,
where L=log(t) and v(L)=(K−r)e. This orientation is allowed on each spoke.

For linked leaves a,b of the same class u, forced bad equality gives (M_a−M_b)/7^K≡±2G u². Therefore
    (log(M_a)−log(M_b))/7^K = ±2G u mod maximal ideal,
by principal ratio expansion at depth K e. Subtract the two between-cross log equations, with common middle, and multiply by 2 for the doubled cross. Since 2K≥K+1, division by L gives the free-coordinate relation modulo 7^{r+1}
    E_0−D_0 = ±4·7^r u = ±2 C,
where C is common full-self free generator of the leaf class (2·7^r u). Their doubled residues agree because both leaf normalized residues u coincide. We may gauge the two spokes by the same orientation choice so both doubled cross residues are the generator of Z/3; this only changes the sign of the displayed relation. In particular their free orders modulo H agree, and for leaf ratio d=3, C=±3B gives E_0−D_0=±B (since ±6B=∓B).

## 3. Ratio3 linked-leaf paths with nontrivial relative order color
Suppose d=3 and D_0 outside H, hence E_0 also outside H. Fix χ(B)=1/7, vary extensions on Q. Evaluation χ(D_0) fills an equally spaced coset of order ≥7, so choose it within the closed length-1/7 arc [6/7,1] if E_0−D_0=+B or [0,1/7] if E_0−D_0=−B. For f(x)=floor(7χ(x)) mod7, exact self translation is f(x+B)=f(x)+1, and both cross free effective shifts belong to {−1,0,1}. This follows from the floor-sum identity and the fact that χ(E_0) lies in the opposite near-zero arc after the ±1/7 shift.

Use the same middle proper 7-cycle M=[0,1,0,1,2,0,2] in every residue layer. The two different-class leaves both have self shift3 and each sees a middle neighbor in its own residue layer plus one in the next layer at offset s∈{−1,0,1}. The companion checker verifies the three positive leaf self-cycle list colorings for these offsets. Because f translates by exactly1 along H, individual effective offsets are constant on the leaf H-coset, and each leaf can be colored independently. Thus the actual linked-leaf path is 3-colorable.

This also directly colors fixed shifts D_0,E_0 in H if their normalized offsets both lie in {−1,0,1}; other fixed shifts are not claimed. Consequently for any surviving deep prime-field p7 class assignment among the 81 admitting ratio3 linked-leaf paths, EVERY such path must have its two between-class free doubled steps in H. Ratio2 linked-leaf cases, other fixed shifts, and the 36 unlinked assignments remain. The finite class census and arithmetic support relation are exact. No full p7, full square, or whole-plane exclusion.
