"use strict";
function scan(p){
const m=x=>(x%p+p)%p, pow=(a,k)=>{let b=1;for(;k;k=Math.floor(k/2),a=m(a*a))if(k%2)b=m(b*a);return b;},inv=x=>pow(m(x),p-2),root=(x)=>{for(let a=1;a<p;a++)if(m(a*a-x)===0)return a;return 0;};
const h=inv(2);for(let s=1;s<p;s++){if(m(4*s*s+2*s-1))continue;let c=root(1-s*s);if(!c)continue;
let r=inv(2*c),tau=inv(2*s),u=m(r+tau*c),R=root(m(u*u+h*h));if(!R)continue;
const sin36=m(2*s*c),cos36=m(1-2*s*s),rot=([x,y])=>[m(s*x-c*y),m(c*x+s*y)];
let pr={P:[r,0],T:[m(u-c),m(h+s)],U:[u,h],L:[u,m(-h)],Q:[m(1+r*s),h],q:[m(1+r*s),m(-h)],S:[m(r+c),s],s:[m(r+c),m(-s)],W:[m(R*cos36),m(R*sin36)]},pts={};for(let i=0;i<5;i++)for(let n in pr){pts[n+i]=pr[n];pr[n]=rot(pr[n]);}
const name=(a,b)=>[a,b].sort().join(":");let seen=new Set(),expected=new Set(),nodes=Object.keys(pts);for(let a=0;a<nodes.length;a++)for(let b=a+1;b<nodes.length;b++){let [x,y]=pts[nodes[a]],[z,w]=pts[nodes[b]];if(m((x-z)**2+(y-w)**2)===1)seen.add(name(nodes[a],nodes[b]));}
for(let i=0;i<5;i++){let j=(i+1)%5,k=(i+2)%5,l=(i+4)%5;for(let [a,b] of [["P"+i,"P"+k],["P"+i,"T"+i],["P"+j,"T"+i],["U"+i,"T"+i],["L"+j,"T"+i],["U"+i,"L"+i],["Q"+i,"q"+i],["Q"+i,"P"+j],["q"+i,"P"+l],["S"+i,"P"+i],["S"+i,"L"+i],["s"+i,"P"+i],["s"+i,"U"+i]])expected.add(name(a,b));}
if(expected.size!==65)throw Error("expected 65");
if(seen.size===65&&[...expected].every(e=>seen.has(e)))return {p,s,c,R,seen:seen.size,checks:nodes.length*(nodes.length-1)/2};
}return null;}

let result=scan(101);
if(!result||result.s!==11||result.c!==48||result.R!==12)throw Error("101 certificate");
console.log("PASS: exactly the 65 listed residue edges among all 990 pairs; specialization s=11,c=48,R=12 in F101.");
