# Independent Cold 1: three genuine ternary loops and a ninth-order repair

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Verdict: PASS.** The obstruction is to choosing one character from the full intrinsic group into the ternary grid and then assigning an intrinsic binary character to its zero marks. The same actual marks have a single globally central character, hence this does not obstruct P, W, or a coloring. I checked the definition and the positive lower-surplus/loop-free interfaces in *Two disjoint ternary bases give a genuine ternary/binary factor*, statement and §§1, 4–6; no positivity assertion at surplus three with one or two loops is needed here.

1. Put w=ω. The real-plane vectors are unit: (1+35)/36=1 for u,v, and the numerator and denominator of α are conjugate; w is a third root. The fields Q(√−35) and Q(√−3) are distinct by the rational-square test. Thus K and wK intersect trivially since a nonzero intersection would imply w∈K. The four slots (u,v,wu,wv) are a rational basis of their sum, using 3(u+v)=1, 3(u−v)=η. In the first pair the matrix of multiplication by η, in column convention, is M=[[-17,18],[-18,17]]; M²=−35 I. Multiplication by α has the simpler exact matrix
   `A = (−1417 I+9M)/1418 = [[−785,81],[−81,−632]]/709.`
   It acts on the second pair by the same matrix. The integer numerator coordinates listed in the independent checker therefore give all eleven *actual*, rather than just residue, vectors. None are equal up to a simultaneous sign. This also independently checks the manuscript's real-part comparison: |Re(u/v)|=17/18, |Re(α)|=1417/1418.
2. In these coordinates H₀=Z⁴, H₀⊆H⊆(1/709)H₀. In particular reduction after inverting all nonmultiples of three identifies each actual H/nH with (Z/n)⁴ in this basis, n=3,9; apply localization to the free group or clear its unit denominators. More explicitly the map sending a vector with numerator v over 709 to 709⁻¹v mod n is onto (the B slots) with kernel nH (if all coordinates reduce to zero, multiplication by 709 puts the vector in nH₀; use Bezout and membership in H). The actual H/H₀ has order 709²: the gcd of the two-by-two minors of (709I,709A) in each separate pair is 709; the loops already belong to H₀. This additional exact index is not required in the manuscript. The four old slots and four rotated slots pair modulo nine, since 709≡7 and 709A≡7I mod 9. Thus they are disjoint true bases modulo three, all the other three marks are in 3H₀, and 11−2·4=3.
3. The loop triangle sums to zero in the actual group, with three unit coefficients. A homomorphism on any zero subgroup that takes every zero mark to one in F₂ would give 0=1. Negating representatives does not change oddness. Every ternary character kills this same triangle. This proves impossibility without any assertion about what happens for characters defined only on a smaller preselected group.
4. Prescribing four fours on the B coordinates mod nine is a genuine order-nine character of H. The computed mark phases are eight fours followed by three sixes in Z/9. In particular 6/9 is an allowed endpoint. Three half-open thirds give different colors across every one of these increments; the optional replay checks all nine start residues. Combined with the cited positive theorem, this is sharp only with respect to unrestricted loops at surplus three and to the stated global ternary criterion.

Independent exact replay (standalone Node.js, no packages):

```js
// Node.js; exact independent witness replay. Physical B=(u,v,w*u,w*v).
const ck=(c,s)=>{if(!c)throw new Error(s);}, mod=(n,m)=>(n%m+m)%m;
const den=709, unit=i=>Array.from({length:4},(_,j)=>i===j?den:0);
const B=Array.from({length:4},(_,i)=>unit(i));
const A=[[-785,-81,0,0],[81,-632,0,0],[0,0,-785,-81],[0,0,81,-632]];
// alpha=(-1417+9*eta)/1418 and M_eta=[[-17,18],[-18,17]].
const E=[[-17,18],[-18,17]], a=[[-785,81],[-81,-632]];
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  ck(2*a[i][j]===-1417*+(i===j)+9*E[i][j],'basis action');
  ck(E[i][0]*E[0][j]+E[i][1]*E[1][j]===-35*+(i===j),'eta square');
}
ck(1417**2+35*9**2===1418**2,'alpha norm');
const L=[[3,3,0,0],[0,0,3,3],[-3,-3,-3,-3]].map(v=>v.map(x=>den*x));
const F=B.concat(A,L);
const key=v=>v.map(x=>v.find(z=>z!==0)<0?-x:x).join(',');
ck(new Set(F.map(key)).size===11,'signed axes');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const cols=[...B.slice(0,2),...A.slice(0,2)];
let g=0;for(let i=0;i<4;i++)for(let j=0;j<i;j++)
  g=gcd(g,cols[i][0]*cols[j][1]-cols[j][0]*cols[i][1]);
ck(g===den,'index in cleared ambient coordinate pair');
for(let i=0;i<4;i++)ck(L.reduce((s,v)=>s+v[i],0)===0,'literal odd triangle');
const red=(v,n)=>v.map(x=>mod((n===9?4:1)*x,n)); // 709 inverse = 4 mod 9, 1 mod 3
for(const n of [3,9])for(let i=0;i<4;i++)
  ck(red(A[i],n).join()===red(B[i],n).join(),'actual paired residues');
const vals=(v,z,n)=>mod(red(v,n).reduce((s,x,j)=>s+x*z[j],0),n);
let blocked=0,central9=0;
for(const n of [3,9])for(let k=0;k<n**4;k++){
  const z=B.map((_,j)=>Math.floor(k/n**j)%n), phases=F.map(v=>vals(v,z,n));
  if(n===3){ck(phases.slice(8).every(t=>t===0),'loop');blocked++;}
  if(n===9 && phases.every(t=>3<=t&&t<=6))central9++;
}
const p=F.map(v=>vals(v,[4,4,4,4],9));
ck(p.join()==='4,4,4,4,4,4,4,4,6,6,6','repair');
for(let j=0;j<9;j++)for(const t of p)
  ck(Math.floor(j/3)!==Math.floor(mod(j+t,9)/3),'3-strip');
console.log('axes=11; true H/H0 index='+den**2+'; obstructed ternary characters='+blocked+
  '; globally central ninth-grid characters='+central9+'; witness='+p.join(','));
```

Output: `axes=11; true H/H0 index=502681; obstructed ternary characters=81; globally central ninth-grid characters=50; witness=4,4,4,4,4,4,4,4,6,6,6`. The finite enumeration independently verifies the displayed character, not a hypothesis about all possible higher-order extensions.
