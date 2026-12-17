# A binary sector cannot end in detached islands

Working mathematical manuscript. Hand proof; not peer reviewed.

Use a sample terminal for [binary-component preparation](binary-component-preparation.md), including its rank-two fills. Write Fᵢ for closed supports and S(x) for their list. Fix a point Y and a closed angular sector based there, with nonempty proper angle interval I. Work on sufficiently short positive radii. Suppose:

* Neither bounding ray carries i off Y.
* At every Fᵢ point in the punctured sector, the list is contained in {i,r}, where r is one fixed other label.

The sector need not be binary at points outside Fᵢ. **If there are Fᵢ points in this sector arbitrarily close to Y, there is a nondegenerate compact connected i set through Y in the sector.** We may suppose i is present at Y by closure.

## 1. The patch

Take a small closed truncation by a disk at Y of radius less than 1/10 and put K equal to its closed i part in the sector. Every component of K must meet Y or the outer circle. Otherwise take a relatively clopen nonempty piece L of K missing both, by compactness and the clopen-component property [of the contact tools, §1](equal-four-1-contacts.md). Indeed a component is the intersection of its clopen neighborhoods, so a finite intersection misses the indicated compact set. L lies in the open annular sector. Take a sufficiently small open neighborhood Ω of L whose closure lies in that open region, admits only i,r and misses K outside L. Its boundary has just r. It can be chosen as a finite union of small open disks with nowhere dense boundary.

The boundary of L has a point p of exact order two: it belongs to Fᵢ, and a singleton i would be interior to L since locally L is all of Fᵢ. All of the closed patch is within distance 1/4 of p. No point of Ω can have an old closed r witness. Otherwise the unit circle of that witness meets Ω, hence also its boundary by connectedness and the small diameter. This is impossible against the singleton r there. Give Ω to r and remove the closed patch from the prior opens. There is no new link and all boundary points retain just r. This is a forbidden rank-two fill at p.

## 2. Limit

If a point off Y is in its component of K, we are done. Otherwise choose i points tending to Y in the sector; their compact components meet the fixed outer circle. A Hausdorff subsequential limit is connected and in K, contains Y and meets that outer circle. This gives the same conclusion.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
