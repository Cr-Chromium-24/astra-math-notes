'use strict';
// Independent finite replay for the collinear-quartet relative-baseline theorem.
// Node.js: node collinear-quartet-relative-baseline-cold2.js. No dependencies.
const F=x=>((x%3)+3)%3;
function ck(x,msg){if(!x)throw new Error(msg);}
function vec(n,b=3){return Array.from({length:b**n},(_,i)=>Array.from({length:n},(_,j)=>Math.floor(i/b**j)%b));}
function dot(a,b){return F(a.reduce((v,x,i)=>v+x*b[i],0));}
function comb(a,n){if(!n)return [[]];return a.flatMap((x,i)=>comb(a.slice(i+1),n-1).map(t=>[x,...t]));}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a);}
function eg(a,b){if(!b)return [a,1,0];let [d,x,y]=eg(b,a%b);return[d,y,x-Math.floor(a/b)*y];}
const mod=(x,n)=>((x%n)+n)%n, two=vec(2);
let lattices=0,relative=0,avoidableAbsolute=0;
// Scale N' to Z-span of (s,0),(0,s),(a,b). Build an actual Z-basis
// E=(s/d,0), F=(c,d); enumerate ALL true characters in that basis.
for(let s=1;s<=20;s++)for(let a=0;a<s;a++)for(let b=0;b<s;b++){
 if(gcd(gcd(a,b),s)!==1)continue;
 let[d,u,v]=eg(b,s);ck(u*b+v*s===d,'Bezout');
 let h=s/d,c=mod(u*a,h);
 let X=[d,0],Y=[-c,h],Z=[(a-b/d*c)/h,b/d];
 ck(Z.every(Number.isInteger)&&h*d===s,'exact lattice basis');lattices++;
 let restrictions=new Set(two.map(t=>dot(t,X)+','+dot(t,Y)));
 for(let beta of two)for(let chi of two){
  let delta=chi.map((v,i)=>F(v-beta[i])),pred=s%3!==0||dot(delta,[a,b])===0;
  let actual=restrictions.has(delta.join(','));
  ck(pred===actual,'relative cyclic condition');relative++;
  if(actual&&s%3===0&&dot(chi,[a,b])!==0)avoidableAbsolute++;
 }
}
ck(avoidableAbsolute>0,'absolute-vs-relative distinction');
// All affine configurations of up to four pairwise nonparallel normals, up
// to changing coordinates, reordering and rescaling the equations: fix an
// independent sublist to the first r coordinate covectors. Ambient directions
// complementary to their collective span do not affect cover/avoidance.
let arrangements=0,fourCovers=0;
for(let n=0;n<=4;n++)for(let r=(n?1:0);r<=n;r++){
 const V=vec(r),basis=Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>+(i===j)));
 const other=V.filter(x=>x.find(v=>v)!==undefined&&x.find(v=>v)===1&&x.filter(Boolean).length>1);
 for(const A of comb(other,n-r))for(const b of vec(n)){
  let rows=basis.concat(A),privatePts=new Set(),least=5;
  for(let x of V){let J=[];for(let i=0;i<n;i++)if(dot(rows[i],x)===b[i])J.push(i);
   least=Math.min(least,J.length);if(J.length===1)privatePts.add(J[0]);}
  ck(n<=3?least===0:least<=1,'shared zeros');arrangements++;
  if(least>0){ck(n===4&&privatePts.size===4,'private hyperplane witnesses');fourCovers++;}
 }
}
// Affine private circuit constraints, arbitrary baseline values. In rank r
// choose first two support projections to be coordinate vectors. A point on
// any one prescribed hyperplane can avoid simultaneous vanishing of both.
let privateTests=0;
for(let r=2;r<=4;r++){let V=vec(r);
 for(let w of V.filter(x=>x.some(Boolean)))for(let rhs=0;rhs<3;rhs++)
 for(let offsets of two){
  ck(V.some(q=>dot(q,w)===rhs&&(q[0]!==offsets[0]||q[1]!==offsets[1])),'rank-two private freedom');privateTests++;
 }
}
// All possible scalar rows, even ignoring some of the restrictions arising
// from actual projective points. A solitary nonzero coefficient is forbidden.
let scalar=0;for(let a of vec(4)){if(a.filter(Boolean).length===1)continue;
 ck(vec(4,2).some(z=>dot(z.map(v=>1+v),a)===0),'signed all-live');scalar++;}
// Two-row last case: four pairs of class evaluations on (r_i,u_i). Iterate
// all 9^4 arrays, even allowing geometrically unnecessary zero columns.
let systems=0,signedOnly=0,repair=0;
for(let z of vec(4,9)){let P=z.map(i=>two[i]);let works=false,full=false;
 for(let mask of vec(4,2)){
  let signs=mask.map(q=>1+q);
  if([0,1].every(j=>F(signs.reduce((t,k,i)=>t+k*P[i][j],0))===0)){works=full=true;break;}
 }
 if(!works)for(let j=0;j<4&&!works;j++){
  const rest=[0,1,2,3].filter(i=>i!==j);
  for(let bits of vec(3,2)){
   const evals=[0,1].map(c=>F(-bits.reduce((t,b,i)=>t+(1+b)*P[rest[i]][c],0)));
   if(evals.some(Boolean)){works=true;break;}
  }
 }
 ck(works,'no signed/two-coordinate repair');systems++;if(full)signedOnly++;else repair++;
}
// Check independent pairs of intrinsic vectors really permit all target values.
let independent=0;for(let r=2;r<=3;r++){let V=vec(r);for(let x of V)for(let y of V){
 if(!x.some(Boolean)||!y.some(Boolean)||[1,2].some(k=>y.every((v,j)=>v===F(k*x[j]))))continue;
 ck(new Set(V.map(q=>dot(q,x)+','+dot(q,y))).size===9,'intrinsic two-evaluation surjectivity');independent++;}}
// Test the preliminary phase-pattern implication (not W-failure itself):
// each translate with <=1 bad, or with two distinct bad phases, suffices.
// For offsets on the twelfth-grid each shift cell is tested by its midpoint
// and its endpoints (24-ths); fix the first offset to zero by translation.
let phaseLists=0,hardPatterns=0;
for(let a of vec(3,12)){let p=[0,...a];let hard=true;
 for(let t=0;t<24;t++){let bad=p.map(x=>mod(2*x+t,24)).filter(x=>x<8||x>16);
  if(bad.length<=1||(bad.length===2&&bad[0]!==bad[1])){hard=false;break;}}
 let set=[...new Set(p)];let shape=set.length===2&&p.filter(x=>x===set[0]).length===2&&Math.min(mod(set[0]-set[1],12),mod(set[1]-set[0],12))>4;
 ck(hard===shape,'preliminary doublet criterion');phaseLists++;if(hard)hardPatterns++;}
let thirdShifts=0;for(let p of vec(4)) {ck([0,1,2].some(t=>p.filter(x=>F(x+t)===0).length<=1),'height third shifts');thirdShifts++;}
console.log(JSON.stringify({phaseLists,hardPatterns,thirdShifts,lattices,relative,avoidableAbsolute,arrangements,fourCovers,privateTests,scalar,systems,signedOnly,repair,independent}));
