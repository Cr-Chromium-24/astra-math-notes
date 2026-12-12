'use strict';
// All pentagons, including endpoint distance 1. No solver or external input.
// Run: node verify_pentagon_fans.js
const E=[0,1,2,3,4], A=[...E,5];
const rot=(i,d)=> i===5?5:(i+5-d)%5;
const permutations=a=>a.length ? a.flatMap(x=>permutations(a.filter(y=>x!==y)).map(b=>[x,...b])) : [[]];
const states=[], pos=new Map();
const name=rows=>rows.map(r=>r.join('')).join('/');
function add(rows){
  const forced=E.map(()=>Array(5).fill(false)),active=Array(5).fill(false);
  for(const i of E) for(const h of rows[i]){
    active[h]=true;
    for(const j of [h,(h+1)%5]) forced[i][j]=forced[j][i]=true;
  }
  // Disjoint diameter pairs have to alternate in the boundary order.
  for(const i of E) for(const j of E) if(i<j)
    for(const k of E) for(const l of E) if(j<k&&k<l)
      if((forced[i][j]&&forced[k][l])||(forced[i][l]&&forced[j][k])) return;
  const fan=E.map(i=>[5,i,...rows[i],(i+4)%5]);
  pos.set(name(rows),states.length);
  states.push({rows,active,forced,fan});
}
function build(rows,used){
  const i=rows.length-1;
  if(i===4) add(rows);
  else build([...rows,[]],used);
  for(const h of E){
    if(h===i||h===(i+4)%5||used.includes(h)) continue;
    build([...rows.slice(0,i),[...rows[i],h]],[...used,h]);
  }
}
build([[]],[]);
for(const s of states){
  s.turn=E.map(d=>pos.get(name(E.map(i=>s.rows[(i+d)%5].map(h=>rot(h,d))))));
  if(s.turn.some(i=>i===undefined)) throw Error("rotation missing");
}
const blocks=[], index=new Map();
const tri=(u,v,m)=>[u,v,m.join('')].join(':');
for(const t of [3,4,5,6]){
  const nodes=[], left=new Map();
  for(const [i,s] of states.entries()) if(s.fan[0].length===t){
    for(const extra of permutations(A.slice(t))){
      const pal=A.map(h=>s.fan[0].indexOf(h));
      for(let h=0,k=0;h<6;h++) if(pal[h]===-1) pal[h]=extra[k++];
      const plus=pal.map(h=>h<t?(h+1)%t:h);
      const right=s.fan[1].map(h=>pal[h]).join('');
      const g=s.fan[4].map(h=>plus[h]), key=g.slice(1).concat(g[0]).join('');
      if(!left.has(key)) left.set(key,[]);
      left.get(key).push(nodes.length);
      nodes.push({i,pal,plus,right});
    }
  }
  const arcs=[];
  for(const [j,x] of nodes.entries()) for(const k of left.get(x.right)||[]){
    const y=nodes[k], s=states[x.i], u=states[y.i];
    if(s.active[0]&&u.active[4]) continue;
    const m=y.plus.map(h=>x.pal.indexOf(h));
    const key=tri(x.i,y.i,m);
    const rev=tri(u.turn[4],s.turn[1],A.map(h=>rot(m.indexOf(rot(h,4)),4)));
    if(!index.has(key)) index.set(key,{id:index.size,i:x.i,j:y.i,rev});
    else if(index.get(key).rev!==rev) throw Error("inconsistent reversal");
    arcs.push({j,k,id:index.get(key).id});
  }
  blocks.push({t,nodes,arcs});
}
const pairs=[...index.values()];
for(const [key,p] of index){
  const q=index.get(p.rev);
  if(!q||q.rev!==key) throw Error("reverse is not an involution");
  p.back=q.id;
}
let alive=pairs.map(()=>true);
console.log("states, pair keys",states.length,pairs.length);
for(;;){
  const has=new Set(), ok=pairs.map(()=>false);
  for(const {t,nodes,arcs} of blocks){
    const good=arcs.filter(e=>alive[e.id]&&alive[pairs[e.id].back]);
    const out=nodes.map(()=>new Set());
    for(const e of good) out[e.j].add(e.k);
    function reaches(i,j,n){
      if(n===1) return out[i].has(j);
      for(const k of out[i]) if(reaches(k,j,n-1)) return true;
      return false;
    }
    for(const e of good) if(reaches(e.k,e.j,t-1)){
      ok[e.id]=true;
      has.add(nodes[e.j].i);
    }
  }
  const possible=states.map(s=>s.turn.every(i=>has.has(i)));
  const next=pairs.map(p=>ok[p.id]&&possible[p.i]&&possible[p.j]);
  console.log(has.size,possible.filter(Boolean).length,next.filter(Boolean).length);
  if(next.every((v,i)=>v===alive[i])) break;
  alive=next;
}
const count=s=>s.rows.reduce((k,row)=>k+row.length,0);
const groups={};
for(const i of new Set(pairs.filter(p=>alive[p.id]).map(p=>p.i))){
  const s=states[i], H=E.filter(j=>s.rows[j].length);
  if(count(s)!==H.length||H.length>2) throw Error("unexpected degree profile");
  let group=String(H.length);
  if(H.length===2){
    const j=H.find(h=>H.includes((h+1)%5));
    if(j!==undefined){
      group="adjacent";
      if(!s.forced[j][(j+1)%5]) throw Error("unforced high edge");
    }else{
      group="separated";
      const n=s.turn.filter(r=>{
        const candidates=pairs.filter(p=>alive[p.id]&&p.i===r);
        return candidates.length&&candidates.every(p=>count(states[p.j])===1);
      }).length;
      if(n<3) throw Error("missing one-high neighbors");
    }
  }
  groups[group]=(groups[group]||0)+1;
}
console.log(groups);
