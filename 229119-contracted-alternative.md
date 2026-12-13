# The contracted triangle and a two-sided alternative in 229119

Use the relabeling of [the projected start](229119-projected-start.md), with omissions \(156,256,346,456\), and the signed sites of [the activation argument](229119-signed-activation.md). At a site with nonzero \(12\) choose nonzero \(1x,2y\), with \(x,y\in\{3,4,5\}\). Put \(I=1y,\ J=2x\). Use the actual angular marks, not just those guaranteed by a recorded family.

**Claim.** Every pair of signed \(12\) partners on a common \(F_1\cap F_2\) continuum has an end not marking 3. At any such end, one of the following holds:

1. Each generic angular slot contains exactly one of \(4,5\), hence they alternate in opposite phases.
2. \(x\ne y\) and **both** \(I,J\) occur as exact active pairs.

In particular the two ends cannot both have robust triangles \(125\). These alternatives alone do not rule out either end.

## 1. Hand reductions

A common mark forces unit separation, by the [one-mark gap](one-alternating-hue-unit-gap.md) and the common component bound. At unit separation a common mark 3 is ruled out by the mandatory 3 role in the residual palettes \(345,356\) off \(12\), as in [signed activation §2](229119-signed-activation.md).

Whenever the robust graph contains \(12,15,25\), every adjacent pair of slots meets 3. Otherwise their common-completion options avoiding 3 are \(45,46\) for edge \(12\), \(24\) for edge \(15\), and \(14\) for edge \(25\). Since neighboring slots are disjoint, the slot opposite the 4-bearing member of this adjacent pair would contain \(1,2\) and at least one of \(5,6\). There is no such triple slot. Hence 3 must alternate.

## 2. Finite verification of the alternatives

Use the family `B` of [the signed activation verifier](verify-229119-signed-activation.js), **before** any no-activity restriction. Section 1 of its proof verifies the hypotheses for each selected \(x,y\). In the following extra check, append the code to that verifier. At a site not marking 3 the record cannot force this mark. If any other marks are forced in that family, the complementary condition already holds. Otherwise \(x\ne y\). To test failure of one of \(I,J\), remove all words containing it. An actual family with this failure would still have a slot avoiding each robust edge and would still not force 3. In those cases all remaining words pass the complementary condition.

```js
const family=B.filter(p=>!(p.M&4)),contracted=B.filter(p=>p.I===17&&p.J===18);
const alt45=T=>T.every(t=>t.w.every(x=>n(x&24)===1));
check(contracted.every(p=>p.M&4),"contracted mark");
check(ct(B).join()==="1541,374"&&ct(family).join()==="419,137","signed rows");
for(let p of family){
 if(p.M){check(alt45(p.T),"complementary");continue}
 check((p.I&28)!==(p.J&28),"distinct");
 for(let e of [p.I,p.J]){
  let T=p.T.filter(t=>!t.w.includes(e)),m=marks(p.g,T);
  check(m===null||(m&4)||alt45(T),"two active or complementary");
 }
}
console.log("signed 12",ct(B),"without guaranteed 3",ct(family),"contracted",ct(contracted),"unmarked",ct(family.filter(p=>!p.M)));
```

The pairs (records, distinct graph masks) are (1541,374) before filtering, (419,137) without a guaranteed 3, (294,100) in the initial contracted subset, and (128,32) in the subset without any guaranteed marks.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
