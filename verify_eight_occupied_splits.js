// Three missing unordered 3+3 splits on six hues.
// Standalone Node replay. The 20 face bits use lexicographic order from 123.
const L = "123456", F = [];
for (const i of L) for (const j of L) if (i<j)
  for (const k of L) if (j<k) F.push(i+j+k);
const comp = s => [...L].filter(x=>!s.includes(x)).join("");
const canon = s => s.includes("1") ? s : comp(s);
const key = splits => splits.map(canon).sort().join("/");
const mask = splits => F.reduce((m,t,i)=>splits.includes(canon(t))?m:m|(1<<i),0);
const D = F.filter(t=>t.includes("1")), cases = new Set();
for (const i of D) for (const j of D) if (i<j)
  for (const k of D) if (j<k) cases.add(key([i,j,k]));
function check(b) { if (!b) throw Error("split census failed"); }
check(F.length===20 && D.length===10 && cases.size===120);
function* perms(s) {
  if (!s.length) {yield ""; return;}
  for (const z of s) for (const t of perms(s.replace(z,""))) yield z+t;
}
const seen = new Set();
for (const [seed,m] of [[["123","124","125"],131064],[["123","124","135"],245724]]) {
  const orbit = new Set();
  let best = (1<<20)-1;
  for (const p of perms(L)) {
    const s = seed.map(t=>canon([...t].map(x=>p[L.indexOf(x)]).sort().join("")));
    orbit.add(key(s));
    best = Math.min(best,mask(s));
  }
  check(mask(seed)===m && best===m && orbit.size===60);
  for (const k of orbit) {check(cases.has(k) && !seen.has(k)); seen.add(k);}
  console.log(key(seed), best, orbit.size);
}
check(seen.size===cases.size);
console.log("PASS: all 120 unordered triples of missing splits, in two disjoint orbits.");
