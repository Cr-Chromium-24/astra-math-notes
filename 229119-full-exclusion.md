# Exclusion of the sixteen-palette list 229119

**Theorem.** No proper six-label unit-distance coloring of the real plane, or of the plane over the real algebraic numbers, can avoid all four palettes
\[
                       146,\quad256,\quad356,\quad456
\]
on unit equilateral triangles. Here labels have not yet been permuted; the allowed-list mask in lexicographic order, with \(123\) at bit zero, is \(229119\).

## Proof

The [same-list dense-open transfer](closed-list-palette-dense-open.md) supplies a representative using genuine open hues with dense union, without introducing a forbidden genuine palette. Rename the old labels \(2,3,1,4,5,6\) as \(1,2,3,4,5,6\), respectively. Thus the four omissions are now
\[
                       156,\quad256,\quad346,\quad456 .
\]
Perform first [the nine witness sweeps, §1](229119-complementary-five.md), then [the additional \(6\to4\) sweep](229119-thin-words.md). All arguments below use this **one** prepared representative. In particular no graph, angular mark or signed quantity is transferred across a recoloring.

1. By [the projected start](229119-projected-start.md) and the [clopen endpoint theorem](clopen-two-sided-charge.md), one may use the whole-site signed coefficients in the projected primary block or in an active hub-pair endpoint block, allowing either hub as primary. A nonzero signed \(12\) at a site has a distinct partner in the same block on a common compact \(F_1\cap F_2\) continuum, and at both sites there are also a nonzero \(1x\) and a nonzero \(2y\) with \(x,y\in345\). This uses the literal incidence cancellation of projected start §3, and the same full large-component conclusion for the endpoint blocks. The angular records and partner tests are those of [signed activation, §§1–2](229119-signed-activation.md).
2. If none of these blocks admitted a nonzero signed \(12\) site on arbitrarily fine meshes, [the narrow-node reduction](229119-narrow-nodes.md) would give a signed \(15\) site of its specified kind. [The narrow marking result](229119-narrow-marked.md) and [the signed-\(12\) forcing argument](229119-signed-twelve-forced.md) exclude that case. Thus a signed \(12\) pair as in step 1 exists. No assertion is needed that the two members lie on opposite sides of the original projected rim.
3. Their distance is positive and less than one by the common component bound and [strict chords, §1](229119-strict-chords.md). They cannot both mark 3 by the [one-mark gap](one-alternating-hue-unit-gap.md). Take a site of the pair not marking 3. By [the contracted alternative](229119-contracted-alternative.md) it either has exactly one of 4 and 5 at every generic angular slot, or it is a thin site, with two compulsory crossed active pairs. In using the second case take it outside the first case by definition.
4. For the first possibility [the two cuts at 5](229119-complementary-five.md) exclude support 5 at the site. [The complementary-square reduction](229119-complementary-square.md) leaves just the triangle \(123\) with the three nondegenerate shared continua through the site. [The paired radial contacts](229119-complementary-triangle.md) exclude that triangle.
5. In the second possibility use [the thin words](229119-thin-words.md), [marking of the remaining leaf](229119-thin-marked.md) and [the radial and terminal endgame](229119-thin-endgame.md). These exclude every thin site. In particular their use of signed \(12\) partners at additional terminals needs neither the no-\(12\) hypothesis of step 2 nor any conclusion of step 4: first every non-3-marked signed \(12\) site is shown to mark 5, then the strict partner condition bars simultaneous marks 3 and 5.

The contradiction proves the stated exclusion. It concerns this allowed list and its relabelings, not all possible six-colorings.

## Finite checks

Run the following ordinary ECMAScript sources separately, with the one indicated appendage. Each uses only finite tables and tests its counts or surviving rows.

* [Signed activation](verify-229119-signed-activation.js), with the code in [contracted alternative §2](229119-contracted-alternative.md) appended in the same scope. The initial signed \(12\) family has \(1541\) records on \(374\) graphs; the subfamily without forced 3 has \(419/137\), and that without any forced mark \(128/32\). The no-activity counts \(460/141\) and \(56/26\) are incidental to this route.
* [Strict chords](verify-229119-strict-chords.js): two-sector checks empty; one-sector arrays \(171,227,640,0\) and \(189,173,504,32\).
* [Narrow nodes](verify-229119-narrow-nodes.js): \(681/328\) to \(605/295\); \(20/10\) narrow records; zero port-5 survivors after the additional deletion.
* [Complementary five](verify-229119-complementary-five.js): \(258/105\) initially, \(160\) after the first cut, \(128/56\) after the second, \(64/28\) in one orientation, \(767/282\) terminal records and 33 matches.
* [Complementary square](verify-229119-complementary-square.js): \(51/16\) to \(16/5\), 233 matches for \(14\), and \(142/71\) for \(15:46\).
* [Thin words, marking and endgame](verify-229119-thin.js): \(128/32\) initial records; reversal rows \(16,58,26,0\), \(10,65,28,0\), \(4,30,14,0\); through-label rows \(4/2\) and \(20/8\).

The counts describe the indicated necessary tests, not numbers of realizable colorings.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
