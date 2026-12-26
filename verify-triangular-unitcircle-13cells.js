// 13-cell explicit proof for triangular unit-circle arrangement.
// Exact arithmetic only; no graph search or numerical unit distances.
'use strict';
const centers=[[[0,0],[1,-1],[1,0],[2,-1]],[[0,0],[0,1],[1,0],[1,1]],[[0,0],[0,1],[1,-1],[1,0]],[[0,0],[0,1],[1,0]],[[0,0],[1,-1],[1,0]]];
const refs=[["2","-1","2"],["1","1","2"],["1","0","2"],["1","1","3"],["2","-1","3"]].map(P=>P.map(BigInt));
const coords=[[0,2,3],[0,2,4],[0,3,4],[1,1,3],[1,2,0],[1,2,3],[1,2,4],[2,0,1],[2,1,3],[2,2,4],[3,0,3],[3,1,3],[3,1,4]];
const required=[[0,1],[0,2],[0,3],[0,5],[1,2],[1,3],[1,5],[2,3],[2,5],[3,5],[0,4],[0,6],[1,4],[1,6],[2,4],[2,6],[3,4],[3,6],[4,5],[5,6],[7,8],[7,9],[7,10],[7,11],[7,12],[8,9],[8,10],[8,11],[8,12],[9,10],[9,11],[9,12],[10,11],[10,12],[11,12],[4,7],[4,9],[4,10],[4,11],[4,12],[6,8]];
const W=[{"a":3,"b":4,"dx":0,"dy":0,"p":["1","11","13"],"q":["8","-4","13"]},{"a":3,"b":4,"dx":0,"dy":1,"p":["1","1","13"],"q":["8","-4","13"]},{"a":3,"b":3,"dx":1,"dy":-1,"p":["1","1","3"],"q":["1","1","3"]},{"a":3,"b":3,"dx":1,"dy":0,"p":["1","1","3"],"q":["1","1","3"]},{"a":4,"b":4,"dx":0,"dy":1,"p":["2","-1","3"],"q":["2","-1","3"]},{"a":3,"b":4,"dx":-1,"dy":1,"p":["4","4","13"],"q":["2","-1","13"]},{"a":3,"b":4,"dx":-1,"dy":0,"p":["2","3","13"],"q":["8","-5","13"]},{"a":3,"b":4,"dx":-1,"dy":2,"p":["2","7","13"],"q":["7","-4","13"]},{"a":3,"b":3,"dx":0,"dy":1,"p":["1","1","3"],"q":["1","1","3"]},{"a":0,"b":3,"dx":-1,"dy":0,"p":["13","-7","13"],"q":["11","1","13"]},{"a":3,"b":4,"dx":1,"dy":0,"p":["3","4","13"],"q":["5","-3","13"]},{"a":0,"b":4,"dx":-1,"dy":0,"p":["7","-6","7"],"q":["6","-1","7"]},{"a":4,"b":4,"dx":1,"dy":0,"p":["2","-1","3"],"q":["2","-1","3"]},{"a":0,"b":4,"dx":-1,"dy":1,"p":["7","-3","7"],"q":["6","-5","7"]},{"a":4,"b":4,"dx":1,"dy":-1,"p":["2","-1","3"],"q":["2","-1","3"]},{"a":0,"b":3,"dx":0,"dy":-1,"p":["6","-3","7"],"q":["1","1","7"]},{"a":0,"b":3,"dx":0,"dy":0,"p":["6","-3","7"],"q":["1","5","7"]},{"a":1,"b":3,"dx":0,"dy":1,"p":["4","4","7"],"q":["1","5","7"]},{"a":1,"b":4,"dx":0,"dy":2,"p":["1","6","7"],"q":["6","-5","7"]},{"a":1,"b":3,"dx":1,"dy":0,"p":["1","6","7"],"q":["2","3","7"]},{"a":1,"b":3,"dx":1,"dy":1,"p":["7","6","13"],"q":["1","1","13"]},{"a":1,"b":4,"dx":1,"dy":1,"p":["4","3","7"],"q":["2","-1","7"]},{"a":0,"b":1,"dx":1,"dy":-2,"p":["7","-3","7"],"q":["3","3","7"]},{"a":0,"b":4,"dx":1,"dy":0,"p":["7","-6","7"],"q":["5","-3","7"]},{"a":0,"b":3,"dx":2,"dy":-2,"p":["7","-6","7"],"q":["1","5","7"]},{"a":0,"b":3,"dx":2,"dy":-1,"p":["7","-3","7"],"q":["1","1","7"]},{"a":0,"b":4,"dx":2,"dy":-1,"p":["13","-6","13"],"q":["2","-1","13"]}];
const norm=(x,y)=>x*x+x*y+y*y;
const floor=(a,b)=>a>=0n?a/b:(a-b+1n)/b;
function segment(P,id){
 const R=refs[id],M=new Set(centers[id].map(p=>p.join(',')));
 const[u,v,d]=P,[x,y,e]=R;if(d<=0n||e<=0n)throw Error('denominator');
 const X=u*e,Y=v*e,V=x*d,T=y*d,H=d*e;
 let seen=0;
 for(let a=floor(X<V?X:V,H)-2n;a<=floor(X>V?X:V,H)+2n;a++)
 for(let b=floor(Y<T?Y:T,H)-2n;b<=floor(Y>T?Y:T,H)+2n;b++){
  const I=a*H,J=b*H,A=V-I,B=T-J,C=X-I,D=Y-J,f0=norm(A,B)-H*H,f1=norm(C,D)-H*H;
  if(M.has(a+','+b)){if(f0>=0n||f1>=0n)throw Error('inside test');seen++;}
  else {if(f0<=0n||f1<=0n)throw Error('outside endpoints');
   const dx=C-A,dy=D-B,qa=norm(dx,dy),qb=2n*A*dx+A*dy+B*dx+2n*B*dy;
   if(qa>0n&&qb<0n&&-qb<2n*qa&&4n*qa*f0-qb*qb<=0n)throw Error('outside segment');
  }
 }
 if(seen!==M.size)throw Error('missing disk');
}
const witnessed=new Set;
for(const w of W){
 const p=w.p.map(BigInt),q=w.q.map(BigInt);segment(p,w.a);segment(q,w.b);
 const H=p[2]*q[2],x=(q[0]+BigInt(w.dx)*q[2])*p[2]-p[0]*q[2],y=(q[1]+BigInt(w.dy)*q[2])*p[2]-p[1]*q[2];
 if(norm(x,y)!==H*H)throw Error('nonunit witness');
 witnessed.add([w.a,w.b,w.dx,w.dy].join(','));
}
const edgeSet=new Set;
function canonical(i,j){
 const[x,y,a]=coords[i],[X,Y,b]=coords[j],u=X-x,v=Y-y;
 return (a>b||a===b&&(u<0||u===0&&v<0)?[b,a,-u,-v]:[a,b,u,v]).join(',');
}
for(const[i,j]of required){
 if(i===j||!witnessed.has(canonical(i,j)))throw Error('missing geometric edge');
 edgeSet.add([Math.min(i,j),Math.max(i,j)].join(','));
}
for(let i=0;i<coords.length;i++)for(let j=i+1;j<coords.length;j++){
 const[x,y,a]=coords[i],[X,Y,b]=coords[j];
 const A=centers[a].map(([u,v])=>[x+u,y+v].join(',')).sort().join(';');
 const B=centers[b].map(([u,v])=>[X+u,Y+v].join(',')).sort().join(';');
 if(A===B)throw Error('duplicate cell memberships');
}
function edge(i,j){if(!edgeSet.has([Math.min(i,j),Math.max(i,j)].join(',')))throw Error('missing logical edge');}
function clique(V){for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)edge(V[i],V[j]);}
clique([0,1,2,3,5]);for(const i of [0,1,2,3,5]){edge(i,4);edge(i,6);}
clique([7,8,9,10,11,12]);for(const i of [7,9,10,11,12])edge(4,i);
edge(6,8);
// Thus in six colors 4 and 6 share the only unused hue of the first K5;
// 4 equals 8 by the second K6; the edge 6--8 is impossible.
if(W.length!==27||coords.length!==13||edgeSet.size!==41)throw Error('counts');
console.log({cellVertices:coords.length,humanProofEdges:edgeSet.size,unitWitnessTypes:W.length,maxDenominator:Math.max(...W.flatMap(w=>[+w.p[2],+w.q[2]])),sixColorable:false});
