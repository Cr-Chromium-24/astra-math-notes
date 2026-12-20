// Exact integer replay for the two-arm central pin, scale 20000.
const z=[2678,9998],D=20000,U=[D,0],R=[D,D];
const d2=([x,y])=>(x-z[0])**2+(y-z[1])**2;
const yes=(v,s)=>{if(!v)throw Error(s);};
const brackets=[];
for(const [C,t]of [[U,[-10,-5]],[U,[-10,5]],[U,[0,10]],[R,[-10,0]]]){
 const v=t.reduce((x,y)=>x+y*y,0),e=d2([C[0]+t[0],C[1]+t[1]]);
 yes(v<20**2,'inside chart');
 yes(25*d2(C)>(5*D+1)**2&&25*e<(5*D-1)**2,'stable chart bracket');
 brackets.push([d2(C)-D**2,e-D**2]);
}
const boxDist=(B)=>[Math.max(0,B[0]-z[0],z[0]-B[1])**2+Math.max(0,B[2]-z[1],z[1]-B[3])**2,
 Math.max(Math.abs(B[0]-z[0]),Math.abs(B[1]-z[0]))**2+Math.max(Math.abs(B[2]-z[1]),Math.abs(B[3]-z[1]))**2];
for(const B of [[-8750,-7500,26250,27500],[-3750,-2500,-10000,-8750]]){
 const [l,h]=boxDist(B);yes(25*l<(5*D-1)**2&&25*h>(5*D+1)**2,'stable stock bracket');brackets.push([l,h]);
}
console.log('PASS',brackets);