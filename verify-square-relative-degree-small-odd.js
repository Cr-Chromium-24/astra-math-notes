'use strict';
// Integer Laurent polynomial check on the three-prime twist of the square chord.
const add=(...args)=>{let z=new Map;for(const a of args)for(const[k,v]of a)z.set(k,(z.get(k)||0)+v);return new Map([...z].filter(([k,v])=>v));};
const M=(a,b=0,c=0,v=1)=>new Map([[a+','+b+','+c,v]]);
const mul=(...xs)=>xs.reduce((a,b)=>{let z=[];for(const[k,v]of a)for(const[l,w]of b){let i=k.split(',').map(Number),j=l.split(',').map(Number);z.push(M(i[0]+j[0],i[1]+j[1],i[2]+j[2],v*w));}return add(...z);},M(0));
const num=n=>M(0,0,0,n), neg=a=>mul(num(-1),a);
const x=M(1),xi=M(-1),y=M(0,1),yi=M(0,-1),z=M(0,0,1),zi=M(0,0,-1),P=mul(x,y),Pi=mul(xi,yi),R=mul(x,yi),Ri=mul(xi,y),S=add(R,Ri),Z=mul(P,z),Zi=mul(Pi,zi),T=add(z,zi),A=add(x,neg(xi)),B=add(y,neg(yi)),C=add(num(1),mul(B,B));
const F=add(mul(A,A),mul(B,B),mul(A,A,B,B),neg(mul(A,B,T)));

function groups(l,n,j){let a=Array.from({length:l},()=>[]);for(const[k,v]of F){let h=k.split(',').map(Number),d=((h[0]+n*h[1]+j*h[2])%l+l)%l;a[d].push(M(...h,v));}return a.map(a=>add(...a));}
let checks=0;function eq(a,b,s){checks++;if(add(a,neg(b)).size)throw Error(s);}
const targets={5:"1,1;1,2;2,0;2,1;2,2",7:"1,1;1,2;2,0;2,2;2,3;3,0;3,1;3,2",11:"1,2;2,3;5,4"},panels={};
for(const l of [5,7,11]){let v=[];for(let n=1;n<=l/2;n++)for(let j=0;j<=l/2;j++)if(groups(l,n,j).every(q=>q.size!==1))v.push([n,j]);if(v.map(a=>a.join()).join(';')!==targets[l])throw Error('coverage '+l);panels[l]=v.length;}
const T0=add(z,zi),get=(l,n,j,k)=>groups(l,n,j)[k];
function sub(q,a,b,sgn){let out=[];for(const [k,v]of q){let [i,j,t]=k.split(',').map(Number);out.push(M(i+a*t,j+b*t,0,(t%2===0?1:sgn)*v));}return add(...out);}
const s5=groups(5,1,1);
eq(s5[0],add(mul(S,S),num(-2)),'5,1,1/0');eq(s5[2],neg(add(mul(P,S),mul(Pi,zi))),'5,1,1/2');eq(s5[3],neg(add(mul(Pi,S),mul(P,z))),'5,1,1/3');
for(let [l,k]of [[5,1],[7,4],[11,4]]){const q=get(l,1,2,k);const terms=q.size;eq(sub(q,1,1,1),num(0),'exact product');if(terms!==2)throw Error('not binary');}
const h=mul(x,yi,z),hi=mul(xi,y,zi),k=mul(x,x,y,y,y,y),s51=groups(5,2,1);
eq(s51[0],add(h,hi),'5,2,1/0');eq(mul(s51[1],y,y),add(k,num(-1),neg(hi)),'5,2,1/1');eq(mul(s51[4],x,x,y,y),add(num(1),neg(k),neg(mul(k,h))),'5,2,1/4');
const s50=groups(5,2,0);const w=[null,add(mul(x,yi,yi,yi),neg(mul(x,x,x,y))),add(mul(xi,y,y,y),neg(mul(x,x,x,y))),add(mul(x,yi,yi,yi),neg(mul(xi,xi,xi,yi))),add(mul(xi,y,y,y),neg(mul(xi,xi,xi,yi)))];
for(const [q,a] of [[1,mul(x,yi)],[2,neg(mul(x,y))],[3,neg(mul(xi,yi))],[4,mul(xi,y)]])eq(mul(s50[q],a),add(T0,neg(w[q])),'5,2,0/'+q);
const s71=groups(7,1,1);eq(s71[0],add(mul(R,R),mul(Ri,Ri)),'7,1,1/0');eq(s71[2],neg(add(mul(x,x),mul(y,y))),'7,1,1/2');
for(const [l,n,j,basis,a,b,sgn,g,rem] of [[7,2,2,3,1,-3,1,2,neg(mul(x,x))],[7,3,1,2,-3,-1,-1,1,neg(mul(yi,yi))],[7,2,3,1,1,1,1,0,num(-2)],[7,3,2,2,-1,1,-1,0,num(-2)],[11,2,3,5,1,1,1,0,num(-2)],[11,5,4,2,-1,1,-1,0,num(-2)]]){
 const q=get(l,n,j,basis);if(q.size!==2)throw Error('not pair');let v=[...q.keys()].map(k=>+k.split(',')[2]);if(Math.abs(v[0]-v[1])!==1)throw Error('not exact solve');
 eq(sub(q,a,b,sgn),num(0),'pair solve');eq(sub(get(l,n,j,g),a,b,sgn),rem,'symbolic residual');
}
const s70=groups(7,2,0);eq(s70[2],add(mul(xi,xi,y,y),neg(mul(x,x))),'7,2,0/2');eq(s70[3],neg(add(mul(yi,yi),mul(x,y,T0))),'7,2,0/3');eq(s70[4],neg(add(mul(y,y),mul(xi,yi,T0))),'7,2,0/4');
console.log(JSON.stringify({singletonFreeNonzeroPanels:panels,exactSignedIdentities:checks}));
