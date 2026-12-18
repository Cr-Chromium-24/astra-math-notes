// ES2022 certificate suffix. In this directory run:
// cat p5-endpoint-vs-strict-dual-high-eight-menus-v1.js p5-endpoint-vs-strict-no-dual-high-v1-check.js | node

// The proof is independent of whether any possible menu is geometrically realized.
// References i=0..23 for negative t, 24..47 for positive t; normalize by YX reflection.
const nrows=leftovers.filter(s=>s.root.base[0]);
if(nrows.length!==4)throw Error("four reflected orbits");
const Dsum=Array.from({length:48},()=>new Set());
for(const s of nrows){const z=propagate(s);if(!z.D)throw Error("missing predecessor domains");
  z.D.forEach((d,i)=>d.forEach(w=>Dsum[i].add(w)));
}
const key=s=>[...s].sort().join("/");
const table=[[2,["ah","hd"]],[3,["bc","bd","k","ck"]],[4,["k","ck","dk","bd"]],
  [9,["a","hc"]],[10,["a","hc","ad","hcd"]],[16,["a","ab","hb"]],
  [20,["ac","d","cd"]],[25,["hd"]]];
for(const [ix,t] of table)if(key(Dsum[ix])!==key(t))throw Error("domain "+ix);
const D=table.reduce((w,[j,opt])=>(w[j]=opt.map(M),w),{});
D[9]=[M("hc")];  // selected from the independently proved COFINAL generic negative offsets.
for(const [i,j,expected] of [[10,9,"a/ad"],[16,10,"hb"],[4,16,"ck/dk/k"],
  [3,4,"bc/bd"],[3,9,"bd"],[2,3,"ah"],[20,2,"cd/d"]]){
 if(!adj[i].some(([k])=>k===j))throw Error("not a unit edge "+i+"/"+j);
 D[i]=D[i].filter(x=>D[j].some(y=>dis(x,y)));
 if(key(D[i].map(txt))!==expected)throw Error("deduction "+i+" -> "+D[i].map(txt));
}
const direction=j=>(2*info[j].J+3*info[j].T+12)%12; // in 30 degree units
for(const [j,dir] of [[9,3],[20,1]])if(info[j].at!==0||direction(j)!==dir)
 throw Error("limiting ray "+j);
if(info[25].C!==0 || info[25].J!==1 || info[25].T!==1 ||
  [9,20].some(i=>![0,1,2,10,11].includes((direction(i)-2+12)%12)))
 throw Error("both limiting projections must be strictly positive on the hd subarc");
console.log("Four of four normalized endpoint-private menus excluded: cofinal hc forces d at v2-, against exact hd at y1+.");
