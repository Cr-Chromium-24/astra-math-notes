"use strict";
// Node.js, no dependencies. A point is its zero-test mask across every
// admissible evaluation word. In particular there is no chosen basis for
// the primal quotient of the six- and seven-coordinate dependency codes.
const check = (x,label) => { if(!x) throw new Error(label); };
const tuples = n => n ? tuples(n-1).flatMap(t=>[0,1,2].map(i=>[...t,i])) : [[]];
const dot = (x,y) => x.reduce((s,a,i)=>s+a*y[i],0)%3;
const sum = t => t.reduce((a,b)=>a+b,0);
const unit = (n,i) => Array.from({length:n},(_,j)=>+(i===j));
const eq = (a,b) => a.length===b.length && a.every(x=>b.includes(x));
function model(probes,generators,realPoints) {
  const mask = x => probes.map(h => dot(x,h) ? "1" : "0").join("");
  const ambient = [...new Set(realPoints.map(mask))].filter(w=>w.includes("1"));
  const slots = generators.map(mask);
  const family = (zero,active=slots.map((_,i)=>i))=>probes
    .map((_,h)=>active.every(i=>(slots[i][h]==="0")===zero.includes(i)) ? h:-1)
    .filter(h=>h>=0);
  const ann = H=>{check(H.length>0,"vacuous family");return ambient.filter(x=>H.every(h=>x[h]==="0"));};
  return {ambient,slots,family,ann};
}
for(const rows of [["000111","011001","102010"],["0000111","0111000","1012012"]]) {
  const n=rows[0].length,R=rows.map(w=>[...w].map(Number)),T=tuples(n);
  const m=model(T.filter(x=>R.every(r=>dot(r,x)===0)), T[0].map((_,i)=>unit(n,i)),T);
  check(m.ambient.length===(3**(n-3)-1)/2,"ambient count");
  const L=m.slots.map((_,i)=>m.ann(m.family([i])));
  check(L.every(l=>l.length===4),"near lines");
  const activeIntersections=[];
  for(const [i,j] of n===6?[[0,5],[1,4],[2,3]]:[[3,6]]){
    const forms=m.family([i,j]);
    const good=forms.filter(h=>[i,j].every(k=>eq(L[k].filter(x=>x[h]==="0"),[m.slots[k]])));
    check(good.length>0,"no eligible paired test");
    const common=L[i].filter(x=>L[j].includes(x));
    if(n===6){check(common.length===1,"not a single crossing");activeIntersections.push(common[0]);}
    else check(common.length===0,"not disjoint");
  }
  if(n===6){
    check(new Set(activeIntersections).size===3,"repeated crossing");
    check(m.family([3,4,5]).some(h=>activeIntersections.every(x=>x[h]==="1")),"final triple gap");
  }
  console.log("pass: dependency quotient "+n+", "+m.ambient.length+" projective points");
}
const S=[[1,0],[0,1],[1,1],[1,2]];
const P=S.map(([a,b])=>[a,b,0,0]), Q=S.map(([a,b])=>[0,0,a,b]);
let c2=0;
for(let i=0;i<4;i++) for(let t of [1,2]) for(let [a,b] of tuples(2)){
  // Change the first outside lift and both possible scalar targets on each pencil point.
  const [c,d]=S[i], g=[...S.map(v=>[...v,0]),[a,b,1],[(3+t*c-a)%3,(3+t*d-b)%3,2]];
  const T=tuples(3),m=model(T,g,T);
  check(eq(m.ann(m.family([i])),[m.slots[i]]),"pencil+two near annihilator");c2++;
}
let c3=0;
for(let missing=4;missing<=7;missing++) {const T=tuples(4),m=model(T,[...P,...Q],T);
  const marked=[0,1,2,3,4,5,6,7].filter(i=>i!==missing);
  for(let o of marked.filter(i=>i>=4)){
    let allowed=m.ambient;
    for(let y=0;y<4;y++){
      let Ly=m.ann(m.family([y],marked)), hpair=m.family([y,o],marked), Lo=m.ann(hpair);
      check(Ly.length===4&&Lo.length===4,"expected two lines");
      check(hpair.every(h=>eq(Ly.filter(x=>x[h]==="0"),[m.slots[y]])),"kernel on support line");
      allowed=allowed.filter(x=>Ly.includes(x)||Lo.includes(x));
      c3++;
    }
    check(eq(allowed,[m.slots[o],m.slots[missing]]),"support containment across pencil");
  }
}
console.log("pass: pencil+two "+c2+" realizations; pencil+circuit "+c3+" pair tests");
let cnt=0; // explicit normalized syndromes, including zero
const pts=[...P,...Q];
for(const w of tuples(8)) {if(![0,1,2,3].every(j=>dot(w,pts.map(p=>p[j]))===0))continue;
  check(Array.from({length:256},(_,s)=>Array.from({length:8},(_,i)=>1+((s>>i)&1))).some(s=>dot(s,w)===0),"no signed match");cnt++;
}
check(cnt===81,"syndrome count");
console.log("pass: exact sign match on all "+cnt+" relation syndromes");
