// Exact cusp external-apex port table (integer half-degree units).
const report=typeof text==="function"?text:x=>console.log(JSON.stringify(x));
const check=(b,m)=>{if(!b)throw Error(m)};
const mod=(x,m)=>((x%m)+m)%m;
const pop=x=>x.toString(2).replace(/0/g,"").length;
function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]]}
const P=perms([0,1,2,3,4,5]);check(P.length===720,"perms");

// Each site has three full neighbor circles. Use small-circle cap halfwidth
// 89° to split antipodal tangent rays; all chosen representatives have strict
// cyclic order stable at all sufficiently small r. No trigonometric evaluation.
function states(dirs0,edge0,apex0){
 const dirs=dirs0.map(x=>mod(2*x,720)),edge=mod(2*edge0,720);
 const cuts=dirs.flatMap(a=>[mod(a+178,720),mod(a-178,720)]).sort((a,b)=>a-b);
 check(new Set(cuts).size===6,"six actual sector intervals");
 function sec(a){a=mod(a,720);let f=cuts.findIndex(x=>x>a);return f<=0?5:f-1}
 function atMidSign(i,a,half){let d2=cuts[i]+(i===5?cuts[0]+720:cuts[i+1]);return Math.abs(mod(d2-2*a+720,1440)-720)<2*half}
 let port={nu:sec(edge+177),nl:sec(edge-177),fu:sec(edge+179),fl:sec(edge-179),near:Array.from({length:6},(_,i)=>i).filter(i=>atMidSign(i,edge,178))};
 check(port.near.length===2||port.near.length===3,"near size");
 check(port.near.includes(port.nu)&&port.near.includes(port.nl)&&!port.near.includes(port.fu)&&!port.near.includes(port.fl),"port endpoints");
 const avail=apex0.map(a0=>{
  const a=mod(2*a0,720), ends=[mod(a+180,720),mod(a-180,720)];
  check(!ends.some(x=>cuts.includes(x)),"external nonparallel apex");
  let left=0,right=0;
  for(let i=0;i<6;i++){
   let l=cuts[i],r=i===5?cuts[0]+720:cuts[i+1];
   let passesBoundary=ends.some(x=>(l<x&&x<r)||(l<x+720&&x+720<r));
   let sign=atMidSign(i,a,180);
   if(passesBoundary||sign)left|=1<<i;
   if(passesBoundary||!sign)right|=1<<i;
  }
  check(pop(left)===4&&pop(right)===4,"four available hues");
  return [63^left,63^right]; // omitted masks
 });
 function relabel(m,c){return c.reduce((s,v,i)=>s|((m>>i&1)?1<<v:0),0)}
 return P.map(c=>({
   nu:c[port.nu],nl:c[port.nl],fu:c[port.fu],fl:c[port.fl],
   N:port.near.reduce((m,i)=>m|1<<c[i],0),
   omit:avail.map(z=>z.map(m=>relabel(m,c)))
 }));
}
function portok(a,b){return a.N===b.N&&a.nu!==b.nu&&a.nl!==b.nl&&a.fu!==b.fl&&a.fl!==b.fu}
function apexok(a,b){return a.omit.every((z,i)=>z.every(x=>b.omit[i].every(y=>(x&y)!==0)))}
function get(pDirs,qDirs){
 const a=states(pDirs,0,[60,300])[0], B=states(qDirs,180,[120,240]);
 const ok=B.filter(b=>portok(a,b));
 return {ports:ok.length,pass:ok.filter(b=>apexok(a,b)).length};
}

const ordinary=[
 ["00",[15,45]],["01",[30,90]],["02",[30,150]],["11",[75,105]],["12",[90,150]],["22",[135,165]]
];
// Reproduce the independently derived ordinary external-apex table as a positive control.
let ordinaryPass=[];
for(let [s,u] of ordinary)for(let [t,v] of ordinary){
 let z=get([0,...u],[180,...v]);check(z.ports===9,"ordinary port count");
 if(z.pass)ordinaryPass.push([s,t,z.pass]);
}
check(JSON.stringify(ordinaryPass)===JSON.stringify([["00","02",1],["02","00",1],["02","02",1],["02","22",1],["22","02",1]]),"ordinary five passes");
report({ordinaryPass});

// cusp line -> cusp line: both have antipodal horizontal pair, each has a
// third nonparallel/nonresonant axis. Record allowed type pairs for orientation.
const angles=[30,90,150];
let line=[];
for(let t of angles)for(let u of angles){
 let z=get([0,180,t],[180,0,u]);check(z.ports===14,"line port count");
 let expected=(t===30&&u===150)||(t===150&&u===30)?3:t===90&&u===90?1:0;
 check(z.pass===expected,"line-line table");line.push({t,u,...z});
}
report({line});

// cusp transverse -> ordinary generic: the source has the matching horizontal
// edge plus an antipodal pair at projective angle t. The target ordinary
// endpoint's other axes are in the six types.
let mixed=[];
for(let t of angles)for(let [s,u] of ordinary){
 let z=get([0,t,t+180],[180,...u]);check(z.ports===9,"mixed port count");
 let expected=(t===30||t===150)&&s==="02"?1:0;
 check(z.pass===expected,"cusp transverse-ordinary table");mixed.push({t,s,...z});
}
report({mixed});

// cusp transverse -> cusp transverse: zero in every case.
let off=[];
for(let t of angles)for(let u of angles){
 let z=get([0,t,t+180],[180,u,u+180]);check(z.ports===9&&z.pass===0,"cusp transverse-transverse table");
 off.push({t,u,...z});
}
report({off});
