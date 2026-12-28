'use strict';
// Integer Laurent polynomial check on the three-prime twist of the square chord.
const add=(...args)=>{let z=new Map;for(const a of args)for(const[k,v]of a)z.set(k,(z.get(k)||0)+v);return new Map([...z].filter(([k,v])=>v));};
const M=(a,b=0,c=0,v=1)=>new Map([[a+','+b+','+c,v]]);
const mul=(...xs)=>xs.reduce((a,b)=>{let z=[];for(const[k,v]of a)for(const[l,w]of b){let i=k.split(',').map(Number),j=l.split(',').map(Number);z.push(M(i[0]+j[0],i[1]+j[1],i[2]+j[2],v*w));}return add(...z);},M(0));
const num=n=>M(0,0,0,n), neg=a=>mul(num(-1),a);
const x=M(1),xi=M(-1),y=M(0,1),yi=M(0,-1),z=M(0,0,1),zi=M(0,0,-1),P=mul(x,y),Pi=mul(xi,yi),R=mul(x,yi),Ri=mul(xi,y),S=add(R,Ri),Z=mul(P,z),Zi=mul(Pi,zi),T=add(z,zi),A=add(x,neg(xi)),B=add(y,neg(yi)),C=add(num(1),mul(B,B));
const F=add(mul(A,A),mul(B,B),mul(A,A,B,B),neg(mul(A,B,T)));
function groups(n,j){let a=[[],[],[]];for(const[k,v]of F){let h=k.split(',').map(Number),d=((h[0]+n*h[1]+j*h[2])%3+3)%3;a[d].push(M(...h,v));}return a.map(a=>add(...a));}
function eq(a,b,s){if(add(a,neg(b)).size)throw Error(s);}
const G=groups(0,0);eq(G[0],add(mul(num(-2),C),mul(B,B)),'00-0');eq(G[1],add(mul(C,xi,xi),neg(mul(B,T,x))),'00-1');eq(G[2],add(mul(C,x,x),mul(B,T,xi)),'00-2');
const H=groups(1,0);eq(H[0],add(mul(S,S),num(-2),mul(S,T)),'10-0');eq(mul(H[1],P),add(mul(P,P,P),neg(S),neg(T)),'10-1');eq(mul(H[2],Pi),add(mul(Pi,Pi,Pi),neg(S),neg(T)),'10-2');
const J=groups(1,1);eq(J[0],add(mul(S,S),num(-2),neg(Z),neg(Zi)),'11-0');eq(mul(J[1],P),mul(add(Z,num(-1)),add(S,mul(P,P,P,Zi))),'11-1');eq(neg(J[2]),mul(add(Z,num(-1)),add(mul(S,P,Zi),mul(Pi,Pi))),'11-2');
const E=(i,j)=>i!==j&&!(i>=3&&j>=3);const graph=[0,1,2,3,4];let counts=[];
for(let mask=1;mask<31;mask++){let I=graph.filter(i=>mask>>i&1),O=graph.filter(i=>!(mask>>i&1));if(I.length<=2){let hit=O.filter(i=>I.some(j=>E(i,j)));if(hit.length<3)throw Error('not three zero labels');}
 else{const seen=new Set([I[0]]);for(let s=0;s<5;s++)for(let i of I)if(I.some(j=>seen.has(j)&&E(i,j)))seen.add(i);if(seen.size!==I.length||!I.some(i=>O.some(j=>E(i,j))))throw Error('disconnected');}counts[I.length]=(counts[I.length]||0)+1;}
console.log(JSON.stringify({signedIdentities:9,properNonemptySubsets:counts.slice(1),total:30}));
