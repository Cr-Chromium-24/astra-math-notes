// Exact finite arithmetic for the rank-three triangle sieve. Run with Node.
'use strict';
const mod = (x, p) => (x % p + p) % p;
const squares = p => new Set(Array.from({length:p}, (_,i)=>i*i % p));
const rows = [[5,2,1,0,1,[1,2,3,4]], [11,2,4,4,2,[2,4,5,6,7,9]], [17,3,6,0,3,[3,4,5,6,8,9,11,12,13,14]]];
for(const [p,D,A,B,w,target] of rows){
  if(squares(p).has(D)) throw Error('not a field');
  const units=[], S=new Set();
  for(let x=0;x<p;x++) for(let y=0;y<p;y++) if(mod(x*x-D*y*y,p)===1){
    units.push([x,y]); S.add(mod(A*x+B*y,p));
  }
  if(units.length!==p+1 || [...S].sort((a,b)=>a-b).join()!==target.join()) throw Error('step mismatch');
  const color=(x,y)=>Math.floor(mod(A*x+B*y,p)/w);
  let directed=0;const colors=new Set();
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){
    colors.add(color(x,y));
    for(const [u,v] of units){
      if(color(x,y)===color(x+u,y+v)) throw Error('improper');
      directed++;
    }
  }
  if(colors.size>6)throw Error('too many colors');
  console.log({p,colors:colors.size,directed,projected:[...S].sort((a,b)=>a-b)});
}
function squarefree(n){for(let j=2;j*j<=n;++j)if(n%(j*j)===0)return false;return true;}
const keep=[];
for(let d=1;d<=717;d++)if(squarefree(d)&&d%72===69&&[5,11,17].every(p=>!squares(p).has(d%p))) keep.push(d);
if(keep.join()!=='717')throw Error('candidate list');
console.log({firstCandidate:keep[0]});
