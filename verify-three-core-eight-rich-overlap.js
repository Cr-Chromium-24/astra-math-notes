// Exact overlapping three-triple incidence / unit-distance obstruction.
// Standalone JavaScript; BigInt fraction-free row elimination, no packages.
const pop = x => { let k=0; while(x){x&=x-1;k++} return k; };
const ids = (m,n) => Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
const abs = x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b!==0n){let r=a%b;a=b;b=r}return a}
function normalize(row){
 let g=0n;for(const a of row)g=gcd(g,a);
 if(g===0n)return row;
 let out=row.map(a=>a/g);
 if(out.find(a=>a!==0n)<0n)out=out.map(a=>-a);
 return out;
}
// Preserve the row space over Q. Pivots appear in increasing coefficient columns.
function eliminate(input,ncol){
 let rows=input.map(row=>normalize(row.slice())), piv=[], r=0;
 for(let c=0;c<ncol;c++){
  let i=r;while(i<rows.length&&rows[i][c]===0n)i++;
  if(i===rows.length)continue;
  [rows[r],rows[i]]=[rows[i],rows[r]];
  let p=rows[r][c];
  for(let j=0;j<rows.length;j++)if(j!==r&&rows[j][c]!==0n){
   let q=rows[j][c], s=rows[r];
   rows[j]=normalize(rows[j].map((x,k)=>p*x-q*s[k]));
  }
  piv.push(c);r++;
 }
 return {rows,piv};
}
// All canonical overlap patterns of three distinct three-sets.
// c common to all, a,b,e in exactly the indicated two sets.
function patterns(){
 const ans=[];
 for(let c=0;c<=2;c++)for(let a=0;a<=3-c;a++)for(let b=0;b<=a;b++)for(let e=0;e<=b;e++){
  let x=3-c-a-b,y=3-c-a-e,z=3-c-b-e;
  if(Math.min(x,y,z)<0 || Math.max(a+c,b+c,e+c)>2)continue;
  const counts=[c,a,b,e,x,y,z], membership=[7,3,5,6,1,2,4];
  let ts=[0,0,0],n=0;
  for(let k=0;k<7;k++)for(let j=0;j<counts[k];j++,n++)
   for(let i=0;i<3;i++)if(membership[k]>>i&1)ts[i]|=1<<n;
  if(new Set(ts).size!==3||ts.some(t=>pop(t)!==3))throw Error("bad pattern");
  ans.push({key:counts.slice(0,4),ts,n});
 }
 return ans;
}
// Exact masks of the known pool pins in a rich ring. Outside-pool pins
// are deliberately omitted. Two triples must yield distinct exterior pivots.
function families(ts,n){
 const cand=[];
 for(let m=0;m<1<<n;m++){
  let k=pop(m);if(k<2||k>4)continue;
  let pivots=ts.filter(t=>pop(t&m)===2).map(t=>t&~m);
  if(new Set(pivots).size<2)continue;
  let pts=ids(m,n),pairs=[];
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)pairs.push(pts[i]*n+pts[j]);
  cand.push({m,k,pairs});
 }
 cand.sort((a,b)=>a.k-b.k||a.m-b.m);
 const used=new Uint8Array(n*n), chosen=[], result=[];
 let nodes=0;
 function visit(start){
  nodes++;
  if(chosen.length===8){result.push(chosen.slice());return}
  for(let j=start;j<cand.length;j++){
   const a=cand[j];
   if(a.pairs.some(k=>used[k]>=2)||chosen.some(m=>pop(m&a.m)>2))continue;
   for(let k of a.pairs)used[k]++;
   chosen.push(a.m);visit(a.k===2?j:j+1);chosen.pop();
   for(let k of a.pairs)used[k]--;
  }
 }
 visit(0);return {nodes,result};
}
// Each geometric pair repeated at two distinct low centers gives
// low_i+low_j=high_a+high_b. Translate high 0 to 0. Compute a scaled
// integer basis representation of every possible positioning.
function positions(n,fam){
 const N=n+fam.length,rows=[];
 for(let i=0;i<fam.length;i++)for(let j=i+1;j<fam.length;j++){
  let m=fam[i]&fam[j];
  if(pop(m)===2){
   let row=Array(N).fill(0n);row[n+i]=row[n+j]=1n;
   for(let a of ids(m,n))row[a]=-1n;
   rows.push(row);
  }
 }
 let origin=Array(N).fill(0n);origin[0]=1n;rows.push(origin);
 const {rows:R,piv}=eliminate(rows,N);
 const free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i));
 let D=1n;
 for(let i=0;i<piv.length;i++){let p=abs(R[i][piv[i]]);D=D/gcd(D,p)*p;}
 const vs=Array.from({length:N},(_,i)=>free.map(c=>{
  let k=piv.indexOf(i);
  return i===c?D:(k<0?0n:-R[k][c]*(D/R[k][i]));
 }));
 // If two coefficient vectors agree, the sites coincide for every solution.
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)
  if(vs[i].every((a,k)=>a===vs[j][k]))return null;
 return vs;
}
// All perfect matchings on eight labeled low vertices; no geometric
// restrictions imposed in generating these pairings.
function matchings(){
 const out=[];
 function go(mask,p){
  if(!mask){out.push(p);return}
  let i=0;while(!(mask>>i&1))i++;
  for(let j=i+1;j<8;j++)if(mask>>j&1)
   go(mask^(1<<i)^(1<<j),[...p,[i,j]]);
 }
 go(255,[]);if(out.length!==105)throw Error("bad matchings");return out;
}
// If point i = sum v[i][k] Z_k for vectors Z_k in R^2, Gram
// coordinates are g_ab=Z_a dot Z_b. A squared distance is linear in g.
function gramReject(n,ts,fam,vs,matching){
 const d=vs[0].length, index=[];
 for(let i=0;i<d;i++)for(let j=i;j<d;j++)index.push([i,j]);
 const C=index.length;
 function coefficients(a,b){
  const x=vs[a].map((v,i)=>v-vs[b][i]);
  return index.map(([i,j])=>x[i]*x[j]*(i===j?1n:2n));
 }
 function unit(a,b){return [...coefficients(a,b),1n]}
 const equations=[];
 for(let j=0;j<fam.length;j++)for(let a of ids(fam[j],n))equations.push(unit(a,n+j));
 for(let [i,j] of matching)equations.push(unit(n+i,n+j));
 const {rows:R,piv}=eliminate(equations,C);
 if(R.some(row=>row.slice(0,C).every(a=>a===0n)&&row[C]!==0n))return "inconsistent";
 // Introduce symbolic value T of the tested squared length.
 // Row [coeff...,0,1] means coeff dot g = 0+T.
 // Eliminate using the known equations with T coefficient zero.
 // If the Gram coefficients vanish, 0=RHS+K*T.
 function fixed(a,b){
  let row=[...coefficients(a,b),0n,1n];
  for(let i=0;i<piv.length;i++){
   let c=piv[i], p=R[i][c], q=row[c];
   if(q!==0n)row=normalize(row.map((x,k)=>p*x-q*(k<=C?R[i][k]:0n)));
  }
  return row.slice(0,C).every(x=>x===0n)?[-row[C],row[C+1]]:null;
 }
 for(let a=0;a<vs.length;a++)for(let b=a+1;b<vs.length;b++){
  let f=fixed(a,b);
  if(f&&f[0]*f[1]<=0n)return "nonpositiveDistance";
 }
 // Every pair within any failed physical triple is geometrically nonunit.
 for(const t of ts){
  let p=ids(t,n);
  for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){
   let f=fixed(p[i],p[j]);
   if(f&&f[0]===f[1])return "forbiddenUnit";
  }
 }
 return "survived";
}
function verify(){
 let pats=patterns();
 if(pats.length!==12)throw Error("pattern count");
 let matches=matchings(),out=[],total={families:0,collisions:0,matchings:0,inconsistent:0,nonpositiveDistance:0,forbiddenUnit:0,survived:0};
 for(let {key,ts,n} of pats){
  if(n===9)continue; // disjoint case proved analytically
  let f=families(ts,n), r={key,ts,n,nodes:f.nodes,families:f.result.length,collisions:0,matchings:0,inconsistent:0,nonpositiveDistance:0,forbiddenUnit:0,survived:0};
  for(let fam of f.result){
   let vs=positions(n,fam);
   if(vs===null){r.collisions++;continue}
   for(let p of matches){r.matchings++;r[gramReject(n,ts,fam,vs,p)]++;}
  }
  for(let k of Object.keys(total))total[k]+=r[k];
  out.push(r);
 }
 if(total.survived!==0)throw Error("surviving overlap chart");
 return {out,total};
}
const result=verify();
if(typeof text==="function")text(result);else console.log(JSON.stringify(result));
