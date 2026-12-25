// Exact checks of the universal constants and symbolic 19-cycle.
const seq=[0];let p=0;for(let i=0;i<9;i++){p+=9;seq.push(p);p-=10;seq.push(p);}
const before=seq.slice();p+=9;
if(p!==0||before.length!==19||new Set(before).size!==19)throw Error('odd cycle');
for(let i=0;i<19;i++){
  const d=Math.abs(before[(i+1)%19]-before[i]);if(d!==9&&d!==10)throw Error('edge');
}
if(Math.max(...before)-Math.min(...before)!==18)throw Error('span');
let best=0;for(let mask=0;mask<(1<<19);mask++){
  if(mask&(mask<<1)||((mask&1)&&(mask&(1<<18))))continue;
  let n=0,c=mask;while(c){n++;c&=c-1;}if(n>best)best=n;
}
if(best!==9)throw Error('independence number');
if(!(5*81>100*4))throw Error('sqrt5/2>10/9');
if(!(3*49>4*36&&294>266&&38*21===798&&798/3===266))throw Error('eta');
console.log({vertices:before,closed:p,independence:best,spanInUnitsUOver9:18,etaBound:'1/294 < 1/266'});
