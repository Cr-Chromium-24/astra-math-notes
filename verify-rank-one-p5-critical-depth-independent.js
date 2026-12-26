// Independent direct selector enumeration (no masks), all 24 nonzero functionals.
const reps=[[0,1],[0,2]];for(let a of[1,2])for(let b=0;b<5;b++)reps.push([a,b]);
let funcs=[];for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a||b)funcs.push([a,b]);
const proper=(f,v)=>{let r=(f[0]*v[0]+f[1]*v[1])%5;return r===2||r===3};
let panel=0,bad=[],paths=[];for(let i=0;i<3;i++)paths.push([i,3,4],[(i+1)%3,i,3],[(i+1)%3,i,4]);
for(let a=0;a<12;a++)for(let b=a;b<12;b++)for(let c=b;c<12;c++)for(let d=0;d<12;d++)for(let e=d;e<12;e++){
 let V=[a,b,c,d,e].map(i=>reps[i]);panel++;
 if(!funcs.some(f=>paths.some(P=>P.every(i=>proper(f,V[i]))))){
  if(a!==b||b!==c||d!==e||![2,3].some(k=>V[3].every((x,i)=>x===k*V[0][i]%5))||!funcs.some(f=>proper(f,V[0])))throw Error("bad class");
  bad.push([a,d]);
 }
}
let sets=[],small=0;for(let a=0;a<5;a++)for(let sign of[-1,1]){
 let ok=[];for(let j=0;j<4;j++){let x=((4*a+5*sign*j)%20+20)%20;if(3*x<=20||3*(20-x)<=20)ok.push(j)}
 if(ok.length<2||(ok.length===2&&!ok.includes(2)))throw Error("order 4");
 if(ok.length===2)small++;sets.push({a,sign,ok})
}
for(let i=0;i<sets.length;i++)for(let j=0;j<sets.length;j++)if(!sets[i].ok.some(k=>sets[j].ok.includes(k)))throw Error("intersection");
if(panel!==28392||bad.length!==12||small!==4)throw Error("count");
console.log(JSON.stringify({PASS:true,panel,bad,small,sets}));
