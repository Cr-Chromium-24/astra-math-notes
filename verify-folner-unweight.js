"use strict";
// A small integer-lattice replay of the right-Folner unweighting geometry.
// Coordinates m+n*w, w=exp(i*pi/3), so w²=w-1. j mod 6 denotes rotation.
const mod6=j=>(j%6+6)%6;
function rot(m,n,j){for(let i=0;i<mod6(j);i++)[m,n]=[-n,m+n];return[m,n]}
function mul(a,b){let [x,y]=rot(b[0],b[1],a[2]);return[a[0]+x,a[1]+y,mod6(a[2]+b[2])]}
const key=x=>x.join(",");
const kap=[1,0,3],hs=[[0,0,0],[0,0,1],[1,0,2]];
function make(M){
 let S=new Map();
 for(let m=-M;m<=M;m++)for(let n=-M;n<=M;n++)for(let j=0;j<6;j++){
   let a=[m,n,j], b=mul(a,kap);S.set(key(a),a);S.set(key(b),b);
 }
 let E=new Map(),delta=[];
 for(let a of S.values()){
   if(!S.has(key(mul(a,kap))))throw Error("not kappa-stable");
   let [x,y]=rot(1,0,a[2]),p=key([a[0],a[1]]),q=key([a[0]+x,a[1]+y]);
   let e=[p,q].sort().join("|");E.set(e,(E.get(e)||0)+1);
 }
 if(E.size*2!==S.size||[...E.values()].some(c=>c!==2))throw Error("edge fibers");
 for(let h of hs){
   let outside=0;for(let a of S.values())if(!S.has(key(mul(a,h))))outside++;
   delta.push(outside); // |S h △ S|/(2|S|)=outside/|S|
 }
 return {M,groupElements:S.size,unweightedEdges:E.size,outside:delta};
}
const results=[make(5),make(10),make(25)];

const expected=[{"M":5,"groupElements":812,"unweightedEdges":406,"outside":[0,46,46]},{"M":10,"groupElements":2812,"unweightedEdges":1406,"outside":[0,86,86]},{"M":25,"groupElements":16012,"unweightedEdges":8006,"outside":[0,206,206]}]; if(JSON.stringify(results)!==JSON.stringify(expected))throw Error("exact fixture");console.log("PASS",results);