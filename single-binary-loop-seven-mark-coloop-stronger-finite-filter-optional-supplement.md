# Separate reviewed supplement — the at-most-six phase theorem plus a stronger one-coloop binary filter

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

Status: independently derived optional simplification during Cold1 review, **separate optional simplification, independently checked in the companion Cold2 review**. It is not part of the three original manuscripts' audit. It gives the same doubled-five restriction through a shorter proof, not a new solution of the common-six-loop residual.

Assume the exact intrinsic one-loop eleven-axis rank-four scalar-minimum setting of `single-binary-loop-scalar-residual-doubled-five-circuit-and-common-six-divisibility.md`, with the already proved exclusion of the branch without two disjoint binary bases. Let T be six nonloop marks, complementary to a true β-basis J, and suppose β(T) spans rank4 and has a β-coloop p. Then the seven actual axes A=L+T span rational rank4. If p is a rational noncoloop in A, a bad central A (relationrank3) would force p to be in the literal integer-generated subgroup of the other A marks by the genuine primitive deletion theorem, contradicting its β-coloop (L is β-zero). Thus A central. If p is a rational coloop, delete it: at most six actual distinct unit directions always have true three-band circle character by the earlier independently audited public triangle/no-triangle six-unit-direction theorems. Extend freely on the actual direct cyclic factor of p. Again A central. In either case original seven-mark half correction produces genuine scalar, contradiction. Therefore any spanning T with complementary β-basis in a scalar-minimum one-loop candidate must have **zero** β-coloops, not just fewer than two. This is the alternative observation explicitly mentioned in §1 of the original manuscript, with the at-most-six proof dependencies retained (Wang–Xue v1, planar flatness bounds, elliptic rank computation, exact finite replays).

Apply this stronger binary-only necessary filter to all normalized length10 lists, including simple lists as well as repeated. Since β spans4, a GL map puts some actual support basis at types 1,2,4,8; subtract one copy each, and enumerate all six-multisets from types1..15, exactly binom(20,6)=38,760. Check no coloop of whole B by deletion, and whether a four-index β-basis J has spanning T complement. Reject if such a T has even one β-coloop. No geometric realization is presumed. The exact span-mask code below is independent from the original author Gaussian-elimination implementation: a vector subspace is represented as a sixteen-bit mask, addition along a vector closes the span using v XOR x, and a low-bit subset recurrence gives all indexed subset span masks. This enumerates all 67 binary subspaces. For every list that survives no-coloop and two-basis checks, it tests the spanning complements. Because the stronger rejection leaves exactly one normalized list, even GL canonicalization is unnecessary.

```javascript
const F=65535;
function add(S,x){let T=S;for(let v=0;v<16;v++)if((S>>>v)&1)T|=1<<(v^x);return T}
const spaces=[1], ids=new Map([[1,0]]);
for(let i=0;i<spaces.length;i++)for(let x=0;x<16;x++){
 const t=add(spaces[i],x);
 if(!ids.has(t)){ids.set(t,spaces.length);spaces.push(t)}
}
const trans=spaces.map(s=>Array.from({length:16},(_,x)=>ids.get(add(s,x))));
const full=ids.get(F);
const js=[];for(let m=0;m<1024;m++){let q=0;for(let i=0;i<10;i++)if(m>>i&1)q++;if(q===4)js.push(m)}
const low=[];for(let m=1;m<1024;m++)low[m]=Math.log2(m&-m);
function spans(B){let S=new Uint8Array(1024);for(let m=1;m<1024;m++){
 let i=low[m];S[m]=trans[S[m&~(1<<i)]][B[i]]
}return S}
const survivors=[],counts=[0,0,0,0,0];
function visit(a,start){
 if(a.length<6){for(let n=start;n<=15;n++)visit([...a,n],n);return}
 const B=[1,2,4,8,...a], S=spans(B);counts[0]++;
 if(B.some((_,i)=>S[1023^(1<<i)]!==full))return;
 let viable=false,anyColoop=false;
 for(let j of js){let t=1023^j;if(S[j]!==full||S[t]!==full)continue;viable=true;
  for(let i=0;i<10;i++)if((t>>i&1)&&S[t^(1<<i)]!==full){anyColoop=true;break;}
  if(anyColoop)break;
 }
 if(!viable)return;counts[1]++;
 if(new Set(B).size===10)counts[2]++;else counts[3]++;
 if(!anyColoop){counts[4]++;survivors.push(B.sort((a,b)=>a-b).map(x=>x.toString(16)).join(''))}
}
visit([],1);
console.log(JSON.stringify({subspaces:spaces.length,counts,survivors}));
```

Actual independent execution output:
```json
{"subspaces":67,"counts":[38760,34545,462,34083,1],"survivors":["11224488ff"]}
```
Counts respectively all 38,760 normalized lists, 34,545 valid no-coloop/two-basis lists, 462 simple valid and 34,083 repeated valid, one survivor under the stronger zero-coloop requirement. Thus without requiring any additional actual geometry of the ten nonloop marks, the only allowed intrinsic repeated/simple binary structure in this branch is the normalized doubled five-circuit `11224488ff`. This provides an alternative route to precisely the original manuscript's simple and repeated residue restriction; the actual affine stabilizer argument excluding l∉3H is still needed unchanged. The preceding no-two-bases branch and z≥2 eliminations still needed. No conclusion for the remaining common-six-divisible actual unit or z0 class, no W/ordinary6/whole-plane theorem, no publication.

Standalone replay: [one-coloop filter](scalar-minimum-one-loop-stronger-coloop-filter.js).

