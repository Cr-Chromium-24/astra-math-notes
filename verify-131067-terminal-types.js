// Finite part of the 131067 exclusion. Standalone ECMAScript, no imports.
"use strict";
function insist(b) { if (!b) throw Error("check failed"); }
const V = "123456", H = "12 13 14 15 23 24 25 34 36 46 56".split(" ");
const L = [...V,...H,"346"], banned = ["125","346","356","456"];
const norm = s => [...new Set(s)].sort().join("");
const minus = (s,t) => [...s].filter(i=>!t.includes(i)).join("");
const inter = (s,t) => [...s].filter(i=>t.includes(i)).join("");
const legal = s => norm(s).length===3 && !banned.includes(norm(s));
const sign = s => !minus(s,"125") ? 1 : !minus(s,"346") ? -1 : 0;
function reach(g,x) {
  const a = [x];
  for (const i of a) for (const e of g) if (e.includes(i)) {
    const j = minus(e,i);
    if (!a.includes(j)) a.push(j);
  }
  return norm(a);
}
const idOf = g => g.reduce((m,e)=>m|(1<<H.indexOf(e)),0);
const rowBank = [];
for (const x of L) for (const y of L) if (!inter(x,y)) {
  const passing = H.filter(e=>[...x].some(i=>[...y].some(j=>
    legal(e[0]+i+j) && legal(e[1]+i+j))));
  rowBank.push({x,y,pass:idOf(passing),
    single:(x.length===1?x:"")+(y.length===1?y:"")});
}
function rows(g) {
  const s=norm(g.join("")), m=idOf(g);
  const r=rowBank.filter(o=>!(m&~o.pass) && !inter(s,o.single) &&
    (sign(s)!==0 || sign(o.x)!==sign(o.y)));
  if (sign(s)===0 && ![1,-1].every(k=>r.some(o=>sign(o.x)===k))) return [];
  return r;
}
function marks(r) { return r.reduce((a,o)=>inter(a,o.x+o.y),V); }
const states=new Map(), exceptional=new Map();
for (let id=1; id<(1<<H.length); id+=2) { // 12 is bit 0
  const g=H.filter((e,i)=>id>>i&1), s=norm(g.join(""));
  if (reach(g.slice(1),"1")!==s) continue; // connected, 12 nonbridge
  const r=rows(g); if (!r.length) continue;
  const m=marks(r);
  insist(m.length>0);
  if (!inter(m,"34")) {
    insist(id===149 || id===163);
    insist(m==="56" && r.every(o=>inter(o.x,"56").length===1));
  }
  if (m.includes("5") && !inter(m,"4")) {
    insist(m.includes("3") || !inter(m,"34"));
  }
  const state={id,g,s,r,m}; states.set(id,state);
  if (!m.includes("5")) exceptional.set(id,state);
}
insist(states.size===409 && exceptional.size===21);
insist(exceptional.get(73).m==="34" &&
  exceptional.get(73).r.every(o=>inter(o.x,"34").length===1));
const canonical=[1305,1337,1433,1449,1465];
const orbit=new Set([73]);
for (const id of canonical) {
  const t=exceptional.get(id);
  insist(!sign(t.s));
  insist(t.r.every(o=>inter(o.x+o.y,"5") || [o.x,o.y].includes("13")));
  insist(t.r.every(o=>sign(o.x)!==1 || o.x==="25"));
  for (const p of ["123456","213456","124356","214356"]) {
    const translated=t.g.map(e=>norm(p[+e[0]-1]+p[+e[1]-1]));
    const j=idOf(translated);
    insist(exceptional.has(j)); orbit.add(j);
  }
}
insist(orbit.size===21);
function D(x,y) {
  return [...V].filter(i=>[...y].some(b=>[...x].every(a=>legal(i+a+b)))).join("");
}
function words(t) {
  const adj=new Map();
  for (const {x,y} of t.r) {
    if (!adj.has(x)) adj.set(x,[]);
    adj.get(x).push(y);
  }
  const kept=[];
  function extend(w) {
    if (w.length<6) {
      const choices=w.length ? adj.get(w[w.length-1]) : adj.keys();
      for (const x of choices) extend([...w,x]);
      return;
    }
    if (!adj.get(w[5]).includes(w[0])) return;
    const T=[];
    for (let i=0;i<3;i++) {
      const sides=[w[i],w[i+3]];
      if (sides.includes("25") && sides.includes("14")) return;
      let a=t.s;
      for (const j of [i,i+3]) for (const k of [1,5])
        a=inter(a,D(w[j],w[(j+k)%6]));
      if (!a || (a.length===1 && ("1235"+w.join("")).includes(a))) return;
      T.push(a);
    }
    kept.push({w,T});
  }
  extend([]); return kept;
}
const counts=[];
for (const id of canonical) {
  const W=words(exceptional.get(id)); counts.push(W.length);
  for (const {w,T} of W) {
    if (id===1337 || id===1465) insist(w.every(x=>sign(x)!==1));
    if (id===1449) insist(w.every((x,i)=>
      (x.includes("1")!==w[(i+1)%6].includes("1"))));
    if (id===1305 || id===1433) {
      const short=x=>x==="13" || x==="25";
      for (let i=0;i<6;i++) {
        const x=w[i];
        insist(short(x)!==short(w[(i+1)%6]));
        if (short(x)) insist(T[i%3]===(x==="13"?"25":"13"));
        else {
          insist(x.includes("4") && !minus(x,"346"));
          if (id===1433) insist(x.includes("6"));
        }
      }
    }
  }
}
insist(counts.join(",")==="176,2,22,4,2");
const terminal=rows(["24","25","46","56"]);
insist(terminal.length && terminal.every(o=>inter(o.x,"13").length===1));
console.log("PASS",states.size,exceptional.size,counts.join(","),terminal.length);