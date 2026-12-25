// Node or plain modern JavaScript. All arithmetic is exact small integers.
const word=[0,1,0,1,2, 2,0,1,2,3, 0,1,0,1,2, 2,0,1,2,3, 3,0,1,3,2];
const S=[];
for(let x=0;x<5;x++)for(let y=0;y<5;y++){
  if((x*x+2*y*y)%5===0 && (x!==0 || y!==0))throw Error('isotropy');
  if((x*x+2*y*y)%5===1)S.push([x,y]);
  if((x*x+3*y*y)%5 !== (x*x+2*((2*y)%5)**2)%5)throw Error('map');
}
if(JSON.stringify(S)!==JSON.stringify([[1,0],[2,1],[2,4],[3,1],[3,4],[4,0]]))
  throw Error('steps');
let checked=0;
for(let x=0;x<5;x++)for(let y=0;y<5;y++)for(const[a,b]of S){
  if(word[x+5*y]===word[(x+a)%5+5*((y+b)%5)])throw Error('edge');
  checked++;
}
if(checked!==150)throw Error('count');
console.log({steps:S,checked});
