# Endpoint-private bd: exact hc arcs cofinal at Y

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

In the eight two-high menus of [the endpoint-private theorem](p5-endpoint-vs-strict-dual-high-eight-menus-v1.md), normalize the cut bd onto the negative y₀ branch by reflection. The negatives and positives below refer to the *same* YX orientation as the parent replay, not to the reflected lower-primary chart.

Each normalized negative x₃ domain, i.e. near Y on Γ_X, is {a,hc}; the positive domain is {a} or {a,ad}. On the original Γ_Y at X, negative y₀ is the double bd, positive y₀ is the singleton k. These are asserted domains of the relaxed propagation, not existence for every listed option. To verify, append the following dependency-free check to the endpoint .js replay:

```js
for (const v of leftovers) {
  const D = propagate(v).D, neg = v.root.base[0] ? 0 : 24, pos = 24-neg;
  function same(w,k){return w.slice().sort().join("/")===k;}
  if (!(same(D[neg+9],"a/hc") &&
      (same(D[pos+9],"a") || same(D[pos+9],"a/ad")) &&
      same(D[neg],"bd") && same(D[pos],"k")))
    throw Error("endpoint bd half-arcs");
}
```

Therefore the Y-private a contains a whole positive half-arc near Y on Γ_X. Retention prevents a through Y on that circle. Consequently every negative half-neighborhood of Y on Γ_X has a point outside F_a; since the complement is relatively open and generic offsets are dense open, we can choose a small open interval of generic offsets there. Its x₃ list is exactly hc. Thus exact hc arcs accumulate at Y on that signed branch; in particular hc is a robust edge at Y. We do not infer a common hc continuum *through* Y, or an exact hc neighborhood of Y. All conclusions concern the same fixed eight menus, not all endpoint-private charts.
