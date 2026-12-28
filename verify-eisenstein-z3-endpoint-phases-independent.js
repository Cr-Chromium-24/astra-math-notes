"use strict";
// Independent phase-coordinate matrix implementation: P is composition by (1-ω), R by ω.
const assert=(v,m)=>{if(!v)throw Error(m)},mod=(x,m)=>((x%m)+m)%m;
const P=([x,y],m)=>[mod(x-y,m),mod(x+2*y,m)],R=([x,y],m)=>[mod(y,m),mod(-x-y,m)];
const tri=([x,y],m)=>[x,y,mod(-x-y,m)];
function iter(h,d,m){while(d--)h=P(h,m);return h}
function cond(h,d,m){return iter(h,d,m).every(x=>x===0)&&iter(h,d-1,m).some(x=>x!==0)}
const F=[[0,0],[0,1],[1,0],[1,1]];
function ok(h,f,m,sg=1){let v=tri(h,m),b=tri(f,2);return v.every((x,i)=>{let k=mod(2*sg*x+m*b[i],2*m);return 3*k>=m&&3*k<=5*m})}
let all=[];
for(let s=0;s<=2;s++){
 let m=3**Math.ceil((s+1)/2),pool=[];
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(cond([i,j],s+1,m))pool.push([i,j]);
 let counts=F.map(f=>pool.filter(h=>ok(h,f,m)&&ok(h,f,m,-1)).length);
 assert(counts.every((c,i)=>!!c===(s!==1||i!==0)),"endpoint count");all.push({s,count:pool.length,good:counts})
}
let good3=[];for(let i=0;i<9;i++)for(let j=0;j<9;j++)if(cond([i,j],3,9)&&ok([i,j],[0,0],9))good3.push([i,j]);
let tested=0,allRot=0;
for(let a=0;a<9;a++)for(let b=0;b<9;b++)if((a+b)%3===0&&(a%3||b%3)){
 tested++;for(let initial of good3){
 let h=initial,zeroPos=new Set();
 for(let k=0;k<3;k++){
  let r=R(h,9),y=h.map((v,i)=>mod(a*v+b*r[i],9)),ph=tri(y,9);
  assert(cond(y,2,9)&&ph.slice().sort((x,y)=>x-y).join()==="0,3,6","valuation1 composition");
  zeroPos.add(ph.indexOf(0));h=R(h,9);allRot++
 }
 assert(zeroPos.size===3,"rotation zero position");
 }
}
// Symbolic inverse-matrix numerator construction for delta, additional finite check up to s=14.
// δ phases start at constant third; each inverse P multiplies denominators by 3.
let D=[1,1],den=3,tail=[];
for(let s=1;s<=14;s++){
 let [x,y]=D;D=[2*x+y,-x+y];den*=3;
 if(s<2)continue;
 let m=den,t0=m/3,count=[];
 for(let f of F){let good=0,h=D;
  for(let j=0;j<3;j++){
   for(let sign of [1,-1]){let v=h.map(x=>mod(t0+sign*x,m));
    if(cond(v,s+1,m)&&ok(v,f,m)&&ok(v,f,m,-1))good++;
   }
   h=R(h,m);
  }assert(good>0,"rotated dual construction");count.push(good)
 }
 tail.push({s,count})
}
console.log(JSON.stringify({all,good3:good3.length,tested,allRot,tail}));
