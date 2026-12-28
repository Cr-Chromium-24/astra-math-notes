// Exact supplementary finite check for endpoint phase lemma.
// Full proof for arbitrary s is geometric; these checks cover s=0,1,2 only.
"use strict";
const fail=x=>{throw Error(x)}, mod=(x,m)=>(x%m+m)%m;
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
const pow=n=>{let a=[1,0];while(n--)a=mul(a,[1,-1]);return a};
function image(c,h,m){return [mod(c[0]*h[0]+c[1]*h[1],m),mod(-c[1]*h[0]+(c[0]-c[1])*h[1],m)]}
const tri=(h,m)=>[h[0],h[1],mod(-h[0]-h[1],m)];
const killed=(h,n,m)=>image(pow(n),h,m).every(x=>x===0);
const exact=(h,d,m)=>killed(h,d,m)&&!killed(h,d-1,m);
function bandWith(h,f,m,sign=1){const T=tri(h,m),F=tri(f,2);return T.every((x,i)=>{const y=mod(2*sign*x+m*F[i],2*m);return 6*y>=2*m&&6*y<=10*m})}
const fset=[[0,0],[1,0],[0,1],[1,1]], out=[];
for(let s=0;s<=2;s++){
 const d=s+1,m=3**Math.ceil(d/2), pool=[];
 for(let x=0;x<m;x++)for(let y=0;y<m;y++)if(exact([x,y],d,m))pool.push([x,y]);
 const counts=fset.map(f=>pool.filter(h=>bandWith(h,f,m)&&bandWith(h,f,m,-1)).length);
 if(counts.some((c,i)=>Boolean(c)!==(s!==1||i!==0)))fail("endpoint lemma");
 out.push({s,exactCharacters:pool.length,goodByHalf:counts});
}
// Rotation freedom: every coefficient of valuation exactly one, reduced
// modulo π³ (inside E/9), composed with a conductor π³ band choice, yields
// exact π² character; all three zero positions appear by ω rotations.
let choices=[],tested=0;
for(let x=0;x<9;x++)for(let y=0;y<9;y++)if(exact([x,y],3,9)&&bandWith([x,y],[0,0],9))choices.push([x,y]);
if(!choices.length)fail("no θ3 band");
let h=choices[0];
for(let a=0;a<9;a++)for(let b=0;b<9;b++){
 if((a+b)%3!==0)continue;
 // (a+bω)/π=((2a-b)+(a+b)ω)/3
 const u=[(2*a-b)/3,(a+b)/3];
 if((u[0]+u[1])%3===0)continue;
 let position=new Set(), k=h;
 for(let j=0;j<3;j++){
   if(!exact(k,3,9)||!bandWith(k,[0,0],9))fail("rotated θ");
   const y=image([a,b],k,9), t=tri(y,9);
   if(!exact(y,2,9)||[...t].sort((x,y)=>x-y).join(",")!=="0,3,6")fail("π² output");
   position.add(t.indexOf(0));k=image([0,1],k,9);
 }
 if(position.size!==3)fail("rotation misses zero");
 tested++;
}
console.log(JSON.stringify({out,theta3Band:choices.length,valuationOneResiduePairs:tested,status:"PASS"}));
