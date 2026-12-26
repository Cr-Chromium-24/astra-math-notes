// Positive finite path templates for the deep mixed-spoke dominance lemma.
// No search or cutoff: direct exact edge checks of frozen middle and leaf arrays.
const configs=[{"p":5,"d":2,"M":[[0,1,0,1,2],[1,0,1,0,2]],"A":[[[1,0,1,2,0],[1,0,1,2,0],[2,0,1,0,1]],[[0,1,0,2,1],[0,1,0,2,1],[2,1,0,1,0]]],"C":[[[1,2,2,0,0],[1,0,2,2,1]],[[0,2,2,1,1],[0,1,2,2,0]]]},{"p":7,"d":2,"M":[[0,1,0,1,0,1,2],[1,2,1,0,1,2,0],[1,2,1,0,1,2,0]],"A":[[[1,0,1,0,1,2,0],[1,0,1,0,1,2,0],[2,0,1,0,1,0,1]],[[0,1,0,1,0,1,2],[0,1,0,1,2,0,1],[0,1,0,1,0,1,2]],[[0,1,0,1,0,1,2],[0,1,0,1,2,0,1],[0,1,0,1,0,1,2]]],"C":[[[1,2,2,0,1,2,0],[2,0,1,2,2,0,1]],[[0,0,2,2,0,1,2],[2,0,0,2,2,0,1]],[[0,1,2,2,0,1,2],[0,1,2,2,0,1,2]]]},{"p":7,"d":3,"M":[[0,1,0,1,2,0,2],[0,1,0,1,2,0,2],[0,1,0,1,2,0,2]],"A":[[[1,0,1,0,1,2,0],[1,0,1,2,0,1,0],[1,0,1,0,1,2,0]],[[1,0,1,0,1,2,0],[1,0,1,2,0,1,0],[1,0,1,0,1,2,0]],[[1,0,1,0,1,2,0],[1,0,1,2,0,1,0],[1,0,1,0,1,2,0]]],"C":[[[2,2,2,0,1,1,1],[1,2,2,2,0,1,1]],[[2,2,2,0,1,1,1],[1,2,2,2,0,1,1]],[[2,2,2,0,1,1,1],[1,2,2,2,0,1,1]]]}];
function ck(c,m){if(!c)throw new Error(m);}
let checks=0;
function neq(x,y){ck(x!==y,"edge conflict");checks++;}
for(const {p,d,M,A,C} of configs){
 const ell=M.length;
 ck((p===5&&ell===2&&d===2)||(p===7&&ell===3&&(d===2||d===3)),"parameters");
 for(let j=0;j<ell;j++){
  for(const arr of [M[j],...A[j],...C[j]])ck(arr.length===p&&arr.every(x=>Number.isInteger(x)&&0<=x&&x<3),"arrays");
  for(let k=0;k<p;k++)neq(M[j][k],M[j][(k+1)%p]);
  for(let a=0;a<3;a++){
   const s=[0,2,-2][a],F=A[j][a];
   for(let k=0;k<p;k++){
    neq(F[k],F[(k+1)%p]);neq(F[k],M[j][k]);neq(F[k],M[j][(k+s+p)%p]);
   }
  }
  for(let a=0;a<2;a++){
   const s=[1,-1][a],F=C[j][a];
   for(let k=0;k<p;k++){
    neq(F[k],F[(k+d)%p]);neq(F[k],M[j][k]);neq(F[k],M[(j+1)%ell][(k+s+p)%p]);
   }
  }
 }
}
ck(checks===832,"comparison census");
console.log("PASS: 3 configurations, 8 residue-layer middle arrays, 40 leaf arrays,",checks,"exact edge comparisons.");
