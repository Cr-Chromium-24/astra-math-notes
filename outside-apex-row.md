# The second equilateral apex strengthens an angular row

Work in a plane with finitely many genuine open hues of dense union, pairwise disjoint, with closures $F_i$ and support sets $S_x=\{i:x\in F_i\}$. Genuine unit pairs have distinct hues; genuine unit equilateral triples must have their unordered palette in a given list $M$. Write
$$
 D(X,Y)=\{i:\exists j\in Y\ \forall k\in X,\ \{i,j,k\}\in M\}.
$$
Use the [genuine-wheel lemma](common-star-no-genuine-support-continuum.md) at a robust pair $ij$, meaning that every neighborhood contains a nondegenerate compact continuum in $F_i\cap F_j$.

Fix a center $p$ and unit vectors $u,v$ differing by $60^\circ$. Suppose the supports at $a=p+u,\ b=p+v$ are constant lists $X,Y$ on open arcs of the unit circle about $p$ containing these points in their interiors. Let $r=p+u+v$ be the **other** equilateral apex on $ab$, and put
$$
 U=([m]\setminus(X\cup Y))\cap D(X,Y)\cap D(Y,X).
$$

**Row tests.**

1. $X\cap Y=\varnothing$, and $\varnothing\ne S_r\subseteq U$.
2. For each $x\in X$, $D(Y,\{x\})$ meets **both** $S_p$ and $S_r$. The same holds with $X,Y$ exchanged.
3. For each robust edge $ij$ at $p$, one can use a single genuine-wheel choice $x\in X,y\in Y$ such that $ixy,jxy$ are legal and $xyz$ is legal for some $z\in S_r$. For a fixed wheel about a center and a fixed edge, these extra choices can be made simultaneously for all six outside apices.

For the simplest use of test 2, one need only require the second intersection with $[m]\setminus(X\cup Y)$, without using tests 1's $D$ factors or 3's simultaneous strengthening.

## Proof

A unit witness of a hue at an interior point of an arc in that hue can meet that arc only normally. Indeed at a transverse contact the distances from the witness to nearby arc points strictly straddle one. This persists after a tiny perturbation of the witness into a genuine point of that hue, contradicting the genuine-to-closed unit exclusion. That exclusion itself follows by translating a closed endpoint into the corresponding genuine open while keeping the other open margin. This proves disjointness of $X,Y$ and excludes all of $X\cup Y$ at $r$: the segment vectors from $a,b$ to $r$ are $v,u$, respectively, nonparallel to the corresponding circle radii $u,v$.

Take $x\in X$. Make $a$ genuinely $x$ nearby and re-solve unit distance to the arc of $b$ by transverse bracketing. Write the perturbed pair as $b'=p+v',\ a'=b'+w$ with $v',w$ unit, freely varying their angles on a sufficiently small open rectangle of parameters preserving the genuine $x$ margin at $a'$. The two apices are $b'+R_{\pm60^\circ}w$. Their maps have rank two off the respective loci where $v'$ is parallel to $R_{\pm60^\circ}w$. Each exceptional locus has empty interior; even the apex near the original center can therefore be made genuine. On the open complement of both loci, the preimage of the dense genuine union for either apex is open dense. Make both genuine there, restricting all perturbations so their labels $i,j$ belong respectively to $S_p,S_r$ by closedness of the other supports. Now translate separately into each of the $Y$ genuine hues at $b'$, keeping the three open margins fixed. This proves test 2 with the same $x,i,j$ for all of $Y$.

Similarly fix $z\in S_r$, approach $r$ genuinely in $z$, and re-solve onto the $a$-arc, again by transversality. Keep that point on its arc and the perturbed $r$ genuinely $z$; the same rank argument makes the apex close to $b$ genuine in some $y\in Y$. Translate separately into all $X$ hues of the arc. This gives $z\in D(X,Y)$; exchange $a,b$ for the other inclusion of test 1.

For test 3, use a genuine rim wheel on a witnessing continuum arbitrarily close to $p$ at angle arbitrarily close to the chosen one. Shrink so that every rim label and every possible outside-apex support lies within the corresponding original list. At the same wheel, translate the root separately into genuine $i$ and $j$ while preserving the six genuine rim margins. These are two different translates, not a claim that a root is simultaneously genuine in two colors. A further arbitrarily small translation preserving those margins makes all six outside apices genuine by the finite intersection of open dense sets of translations. One can also make the outside apices genuine on **each** of the preceding two translates, using the open root margin. The rim choices are unchanged throughout, as required.

## Example

For the list missing $236,246,356,456$, the row $15:26$ is impossible, regardless of the center. In test 2 take $x=6$ on the $26$ side. The only common label completing $6$ with **both** $1,5$ is 2, already on the $26$ arc and thus excluded at the second apex. Equivalently, if $12$ is robust at the center, it needs the common choice $56$, but this pair is completed only by $1,2$, both excluded at that apex.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
