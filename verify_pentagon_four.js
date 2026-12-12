'use strict';
// Standalone finite discharging certificate, Node.js; no dependencies.
const weights = {
  330:46, 340:99, 350:122, 440:45, 441:55, 451:108, 452:144,
  462:57, 552:77, 553:87, 664:2
};
for (const k of [3,4,5]) {
  const prev = i => (i+k-1)%k, next = i => (i+1)%k;
  const n = Array(5).fill(0), row = [];
  let checked=0, low=Infinity, lowSpecial=Infinity, special=0;
  function test() {
    const t = row.map(r => 3+r.length);
    const seq = row.map((r,i) => [prev(i),...r,i]);
    const c = [];
    for(let i=0;i<k;i++){
      const x = seq[i], y = seq[next(i)];
      if(x[x.length-2] === y[1]) return;
      c.push(x.filter(h=> h!==i && y.includes(h)).length);
    }
    if(t.some((v,i)=>v===3 && c[prev(i)] && c[i])) return;
    const g = t.map(()=>Array(k).fill(false));
    function unit(i,j){g[i][j]=g[j][i]=true;}
    for(let i=0;i<k;i++) for(const h of row[i]){
      if(h<k){ unit(i,h); unit(i,next(h)); }
      else for(let j=0;j<i;j++) if(row[j].includes(h)) unit(i,j);
    }
    for(let i=0;i<k;i++) for(let j=0;j<i;j++)
      if(g[i].filter((u,h)=>u && g[j][h]).length>=2) return;
    const D = t.reduce((s,v)=>s+[0,0,0,10,15,18,20][v],-60);
    let score = -40*D;
    for(let i=0;i<k;i++){
      const u=t[i], v=t[next(i)];
      const w=weights[100*Math.min(u,v)+10*Math.max(u,v)+c[i]] || 0;
      score += n[i] ? w : -w;
    }
    checked++;
    if(k===5 && t.includes(4)){
      special++; lowSpecial=Math.min(lowSpecial,score);
    } else low=Math.min(low,score);
  }
  function build(i,r) {
    if(i===k) { test(); return; }
    row[i]=r;
    build(i+1,[]);
    for(let h=0;h<5;h++){
      if(h===prev(i)||h===i||r.includes(h)||n[h]>=(h<k?1:3)) continue;
      n[h]++; build(i,[...r,h]); n[h]--;
    }
  }
  build(0,[]);
  console.log(k,checked,special,low,lowSpecial);
  if(low<4||lowSpecial< -375) throw Error("charge bound failed");
}
