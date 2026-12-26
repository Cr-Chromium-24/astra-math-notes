// Cold verifier for h=8, d=6, q=6. Standalone ES2020+, no dependencies; run: node this-file.js
// Enumerates raw diameter-two menus incl. nonsymmetric ones in their small varying cube,
// enumerates all group coordinate masks and admissible shifts, then checks every subset
// of the complete signature family to recover every shortest basis; no cutoff.
// Imports as mathematical dependencies the two-group/large-variation results, the N=12..16
// bound and the two null (3,3) pair panels with overlaps 0 and 2. The embedded 23
// radial search inputs are then checked for exact one-per-GL-orbit coverage.
'use strict';
const seq=n=>Array.from({length:n},(_,i)=>i),pc=seq(256).map(i=>i.toString(2).split('1').length-1);
const units=[1,2,4,8,16,32], perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]], nm=(x,y)=>x-y;
const die=(s)=>{throw Error(s)}, need=(v,s)=>v||die(s);
const sort=a=>[...a].sort(nm), join=a=>sort(a).join(','), diff=(a,b)=> {let z=a[0];return a.reduce((m,x)=>m|(x^z),0)};
const cache=new Map;
function templates(m){
 if(cache.has(m))return cache.get(m);
 let bs=units.filter(b=>b&m),v=seq(64).filter(i=>(i&m)===i),used=new Set,forms=[];
 // Require symmetric prototypes (sets closed under the coordinate permutation group, equivalent to unions of Hamming shells).
 let proto=[];for(let shell=1;shell<1<<(bs.length+1);shell++){let a=v.filter(t=>shell>>pc[t]&1);if(!a.length||diff(a)!==m||!a.every(x=>a.every(y=>pc[x^y]<=2)))continue;proto.push(a)}
 // Deterministic sorting only chooses a representative, preferring the unit-vector prototype.
 proto.sort((x,y)=> Number(y.every(z=>pc[z]===1))-Number(x.every(z=>pc[z]===1)) || Number(y.includes(0))-Number(x.includes(0)) || x.length-y.length || join(x).localeCompare(join(y)));
 for(let t of proto){if(used.has(join(t)))continue;let stab=[];for(let d of v){let k=join(t.map(x=>x^d));if(k===join(t))stab.push(d);used.add(k)} forms.push({t,stab,label:t.map(x=>pc[x]).sort(nm).join('')});}
 // Brute enumeration even of nonsymmetric menus proves prototypes/translation orbits exhaustive.
 for(let mask=1;mask<1<<v.length;mask++){let a=v.filter((_,i)=>(mask>>i)&1);if(diff(a)===m&&a.every(x=>a.every(y=>pc[x^y]<=2)))need(used.has(join(a)),'unrepresented diameter-two menu')}
 cache.set(m,forms);return forms
}
function normGroup(g){
 let m=diff(g);if(pc[m]>3)return null;
 for(let F of templates(m))if(F.t.length===g.length){let wanted=join(F.t);for(let p of F.t){let d=p^g[0];if(join(g.map(v=>v^d))===wanted)return {m,d,...F};}}
 die('no symmetric prototype')
}
function normalize(groups){
 if(groups.some(g=>!g.length))return {bad:'two groups'};
 let G=groups.map(normGroup);if(G.includes(null))return {bad:'large'};
 let [X,Y,W]=G,z=X.d^Y.d^W.d,S=new Set;for(let i of X.stab)for(let j of Y.stab)for(let k of W.stab)S.add(i^j^k^z);
 let best=null;for(let P of perms){let [a,b,c]=P.map(i=>G[i]),prefix=[a,b,c].map(g=>pc[g.m]+':'+g.label).join('|');
 for(let shift of S){let cols=units.map(bit=>(a.m&bit?1:0)+(b.m&bit?2:0)+(c.m&bit?4:0)+(shift&bit?8:0)).sort(nm);
 let key=prefix+'#'+cols.join(',');if(best===null||key<best)best=key;}}
 return {G,key:best,q:pc[X.m|Y.m|W.m|z],N:6+groups.reduce((x,g)=>x+g.length,0)};
}
function columns(g){return [...units,...g.flatMap((a,j)=>a.map(x=> x+64*(j+1)))]}
const fixed=new Map;let raw=0;
function masks(i,tag,a,b,c){if(i<6){for(let t=tag;t<8;t++)masks(i+1,t,a+((t&1)?1<<i:0),b+((t&2)?1<<i:0),c+((t&4)?1<<i:0));return;}
 if(pc[a]>3||pc[a]<pc[b]||pc[b]<pc[c])return;
 for(let X of templates(a))for(let Y of templates(b))for(let W of templates(c)){
 let n=6+X.t.length+Y.t.length+W.t.length;if(n<12||n>16)continue;for(let z=0;z<64;z++){if((a|b|c|z)!==63)continue;
 const g=[X.t,Y.t,W.t.map(x=>x^z)];if(!g[0].every(x=>g[1].every(y=>g[2].every(w=>pc[x^y^w]<=3))))continue;
 let p=normalize(g);need(p.q===6,'q differs');raw++;if(!fixed.has(p.key))fixed.set(p.key,{g,p});}}}
masks(0,0,0,0,0);need(fixed.size===97,'fixed '+fixed.size);
function rebase(cols,B){let map=new Int16Array(256).fill(-1),span=[0];map[0]=0;let order=[...B,...cols.filter(x=>!B.includes(x))];for(let x of order){if(map[x]>=0){if(B.includes(x))die('dependent shortest basis');continue}
 let n=span.length;for(let j=0;j<n;j++){map[span[j]^x]=j+n;span.push(span[j]^x)}if(span.length===256)break;}need(span.length===256,'unspanned');
 let groups=[[],[],[]];for(let c of cols){let y=map[c];if(y<64){need(B.includes(c),'unaccounted inside column');continue}groups[(y>>6)-1].push(y&63);}
 return normalize(groups)
}
function alt(cols){let m=1<<cols.length,x=new Uint8Array(m),size=new Uint8Array(m),all=[];for(let i=1;i<m;i++){let b=i&-i,j=31-Math.clz32(b),lo=i^b;x[i]=x[lo]^cols[j];size[i]=size[lo]+1;if(x[i]===63&&size[i]<=6){need(size[i]===6,'short syndrome');all.push(cols.filter((_,j)=>i>>j&1));}}return all;}
function pair(p){let G=p.G;for(let i=0;i<3;i++)for(let j=0;j<i;j++){let a=G[i].m,b=G[j].m; if(pc[a]===3&&pc[b]===3&&[0,2].includes(pc[a&b]))return true;}return false;}
const allClasses=new Map;let direct=0,onlyD=0,onlyL=0,both=0,secondGroup=0,rem=0;
for(let [root,{g,p}] of fixed){if(pair(p)){direct++;continue;}let cand=new Set,ad=false,lg=false,tg=false;for(let B of alt(columns(g))){let u=rebase(columns(g),B);if(u.bad==='two groups'){tg=true;continue}if(u.bad==='large'){lg=true;continue}need(fixed.has(u.key)&&u.q===6,'unknown rebased system');if(pair(u))ad=true;cand.add(u.key);}
 if(tg){secondGroup++;continue}if(ad||lg){if(ad&&lg)both++;else if(ad)onlyD++;else onlyL++;continue;}
 need(cand.has(root),'root not recovered');let k=[...cand].sort().join(' ~ ');if(!allClasses.has(k))allClasses.set(k,new Set);allClasses.get(k).add(root);rem++;}
for(let [k,G] of allClasses)need([...G].sort().join(' ~ ')===k,'non-transitive class');
const byN={};for(let roots of allClasses.values()){let r=fixed.get([...roots][0]);byN[r.p.N]=(byN[r.p.N]??0)+1;}
const supplied=[{"A":3,"B":2,"C":1,"q":6,"N":13,"a":7,"b":24,"c":32,"z":0,"x":[1,2,4],"y":[8,16],"w":[0,32]},{"A":3,"B":2,"C":1,"q":6,"N":14,"a":7,"b":24,"c":32,"z":0,"x":[1,2,4],"y":[0,8,16],"w":[0,32]},{"A":3,"B":2,"C":1,"q":6,"N":14,"a":7,"b":24,"c":32,"z":0,"x":[0,1,2,4],"y":[8,16],"w":[0,32]},{"A":3,"B":2,"C":1,"q":6,"N":15,"a":7,"b":24,"c":32,"z":0,"x":[0,1,2,4],"y":[0,8,16],"w":[0,32]},{"A":3,"B":2,"C":0,"q":6,"N":12,"a":7,"b":24,"c":0,"z":32,"x":[1,2,4],"y":[8,16],"w":[0]},{"A":3,"B":2,"C":0,"q":6,"N":13,"a":7,"b":24,"c":0,"z":32,"x":[1,2,4],"y":[0,8,16],"w":[0]},{"A":3,"B":2,"C":0,"q":6,"N":13,"a":7,"b":24,"c":0,"z":32,"x":[0,1,2,4],"y":[8,16],"w":[0]},{"A":3,"B":2,"C":0,"q":6,"N":14,"a":7,"b":24,"c":0,"z":32,"x":[0,1,2,4],"y":[0,8,16],"w":[0]},{"A":2,"B":2,"C":2,"q":6,"N":12,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[4,8],"w":[16,32]},{"A":2,"B":2,"C":2,"q":6,"N":13,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[4,8],"w":[0,16,32]},{"A":2,"B":2,"C":2,"q":6,"N":14,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[0,4,8],"w":[0,16,32]},{"A":2,"B":2,"C":2,"q":6,"N":15,"a":3,"b":12,"c":48,"z":0,"x":[0,1,2],"y":[0,4,8],"w":[0,16,32]},{"A":3,"B":3,"C":2,"q":6,"N":14,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[4,8,32],"w":[16,32]},{"A":3,"B":3,"C":2,"q":6,"N":15,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[4,8,32],"w":[0,16,32]},{"A":3,"B":3,"C":2,"q":6,"N":15,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[0,4,8,32],"w":[16,32]},{"A":3,"B":3,"C":2,"q":6,"N":16,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[0,4,8,32],"w":[0,16,32]},{"A":3,"B":3,"C":2,"q":6,"N":16,"a":35,"b":44,"c":48,"z":0,"x":[0,1,2,32],"y":[0,4,8,32],"w":[16,32]},{"A":3,"B":3,"C":1,"q":6,"N":14,"a":19,"b":28,"c":32,"z":0,"x":[1,2,16],"y":[4,8,16],"w":[0,32]},{"A":3,"B":3,"C":1,"q":6,"N":15,"a":19,"b":28,"c":32,"z":0,"x":[1,2,16],"y":[0,4,8,16],"w":[0,32]},{"A":3,"B":3,"C":1,"q":6,"N":16,"a":19,"b":28,"c":32,"z":0,"x":[0,1,2,16],"y":[0,4,8,16],"w":[0,32]},{"A":3,"B":3,"C":0,"q":6,"N":13,"a":19,"b":28,"c":0,"z":32,"x":[1,2,16],"y":[4,8,16],"w":[0]},{"A":3,"B":3,"C":0,"q":6,"N":14,"a":19,"b":28,"c":0,"z":32,"x":[1,2,16],"y":[0,4,8,16],"w":[0]},{"A":3,"B":3,"C":0,"q":6,"N":15,"a":19,"b":28,"c":0,"z":32,"x":[0,1,2,16],"y":[0,4,8,16],"w":[0]}];
const seen=new Set;for(let r of supplied){let p=normalize([r.x,r.y,r.w.map(x=>x^r.z)]);let matched=[...allClasses].filter(([_,set])=>set.has(p.key));need(matched.length===1,'supplied not in unique orbit');need(!seen.has(matched[0][0]),'duplicate supplied orbit');seen.add(matched[0][0]);}
need(seen.size===allClasses.size,'missing orbit');
console.log(JSON.stringify({rawPreSym:raw,fixed:fixed.size,direct,onlyD,onlyL,both,secondGroup,rem,GL:allClasses.size,byN,suppliedCovered:seen.size}));