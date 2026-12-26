// Positive two-ring projection templates and complete x,y selection check.
const panels=[{"a":1,"s":0,"M":[0,1,0,1,0,1,2],"A":[1,0,1,0,1,2,0]},{"a":1,"s":2,"M":[0,1,0,1,0,1,2],"A":[1,0,1,0,1,2,0]},{"a":1,"s":3,"M":[0,1,0,1,2,0,2],"A":[2,0,1,0,1,2,1]},{"a":1,"s":4,"M":[0,1,0,1,2,0,2],"A":[1,2,1,2,0,1,0]},{"a":1,"s":5,"M":[0,1,0,1,0,1,2],"A":[2,0,1,0,1,0,1]},{"a":2,"s":0,"M":[0,1,0,1,0,1,2],"A":[1,2,2,0,1,2,0]},{"a":2,"s":1,"M":[0,1,0,2,0,1,2],"A":[2,2,1,1,2,0,1]},{"a":2,"s":2,"M":[0,1,0,1,0,1,2],"A":[1,2,2,0,1,2,0]},{"a":2,"s":5,"M":[0,1,0,1,0,1,2],"A":[2,0,1,2,2,0,1]},{"a":2,"s":6,"M":[0,1,0,2,0,1,2],"A":[1,2,2,1,1,2,0]},{"a":3,"s":0,"M":[0,1,0,1,0,1,2],"A":[1,0,1,2,2,2,0]},{"a":3,"s":1,"M":[0,1,0,1,2,0,2],"A":[2,2,2,0,1,1,1]},{"a":3,"s":3,"M":[0,1,0,1,0,1,2],"A":[2,2,2,0,1,0,1]},{"a":3,"s":4,"M":[0,1,0,1,0,1,2],"A":[1,0,1,2,2,2,0]},{"a":3,"s":6,"M":[0,1,0,1,2,0,2],"A":[1,2,2,2,0,1,1]}];
function ck(x,m){if(!x)throw Error(m)}
let seen=new Set,checks=0;
for(let {a,s,M,A}of panels){
 ck([1,2,3].includes(a)&&s>=0&&s<7,"parameters");
 ck(M.length===7&&A.length===7&&[...M,...A].every(c=>Number.isInteger(c)&&0<=c&&c<3),"arrays");
 let key=a+","+s;ck(!seen.has(key),"duplicate");seen.add(key);
 for(let k=0;k<7;k++){ck(M[k]!==M[(k+1)%7],"middle");ck(A[k]!==A[(k+a)%7],"leaf");ck(A[k]!==M[k]&&A[k]!==M[(k+s)%7],"cross");checks+=4}
}
let count=0;for(let x=0;x<7;x++)for(let y=0;y<7;y++){
 ck([1,2,3,4,5,6].some(l=>seen.has(Math.min(l,7-l)+","+((x+y*l)%7))),"projection");count++;
}
ck(seen.size===15&&checks===420&&count===49,"counts");console.log(JSON.stringify({PASS:true,positivePanels:seen.size,checks,projectionPairs:count}));
