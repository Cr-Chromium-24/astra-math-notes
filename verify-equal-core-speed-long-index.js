'use strict';const gcd=(a,b)=>b?gcd(b,a%b):a,ok=(x,s)=>{if(!x)throw Error(s)};
function menu(N){let ds=Array.from({length:N},(_,i)=>i+1).filter(a=>N%a===0),list=[];
 for(let a of ds)for(let b of ds)for(let c of ds){if(a>b||b>c||gcd(gcd(a,b),c)!==1)continue;if([[a,b],[a,c],[b,c]].every(([x,y])=>y/gcd(x,y)<=8))list.push([a,b,c]);}
 return {candidates:list.length,distinct:list.filter(([a,b,c])=>a<b&&b<c).length,maximum:Math.max(...list.flat()),list};}
let comparisons=0,positive=0;
// Enlarge open bad arc to ANY cyclic interval of ceil(q/3) successive positions of q-grid, independent of D offset.
// Require all k consecutive good inputs land in it. This is a necessary combinatorial inclusion for any real translates.
for(let L=9;L<=192;L++)for(let a=0;a<L;a++){let g=gcd(a,L),q=L/g,k=Math.floor(L/3),m=Math.ceil(q/3);for(let p=0;p<q;p++){comparisons++;let b=true;for(let t=0;t<k;t++)if(((a/g*t+p)%q)>=m){b=false;break;}if(b){ok(a===0||a===1||a===L-1,'unexpected slope '+[L,a,q,p]);positive++;}}}
let x=menu(840),y=menu(280);ok(x.candidates===136&&x.distinct===93&&y.candidates===60&&y.distinct===35&&x.maximum===56&&y.maximum===56,'movement menu');console.log(JSON.stringify({checkedGrids:comparisons,possibleIntervalInclusions:positive,rawMenu:x,equalThreeValMenu:y}));
