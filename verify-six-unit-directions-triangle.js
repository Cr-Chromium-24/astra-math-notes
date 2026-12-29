// Exact integer replay: six actual unit directions with an equilateral triple.
// Companion proof gives the complete small b/c coefficient bounds and elliptic descent.
// All arithmetic below is integer Number arithmetic with explicit safe bounds:
// B<=5,C<=9; A coefficients med range <=10; |D|,|B_i|<=45,
// |A_i|<=95; H=h1^2+h2^2-h1*h2<=300; |N_i|<3e6, |K_i|<=8550.
// Products/squares in geom <1e13, all below 2^53. No float boundary tests.
// The only division is exact by gcd or integer coefficient for primitive-axis multiples.
"use strict";

const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a};
const norm=a=>a.reduce((s,x)=>s+Math.abs(x),0);
const sum=a=>a.reduce((s,x)=>s+x,0);
const mod3=x=>(x%3+3)%3;
function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let U=P.filter((p,i,A)=>!i||p[0]!==A[i-1][0]||p[1]!==A[i-1][1]),L=[],H=[];let cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(let p of U){while(L.length>=2&&cross(L.at(-2),L.at(-1),p)<=0)L.pop();L.push(p)}for(let i=U.length-1;i>=0;i--){let p=U[i];while(H.length>=2&&cross(H.at(-2),H.at(-1),p)<=0)H.pop();H.push(p)}return L.slice(0,-1).concat(H.slice(0,-1))}
function badPhase(b,c){let P=[];for(let mask=0;mask<8;mask++){let x=0,y=0;for(let i=0;i<3;i++){let q=1+((mask>>i)&1);x+=q*b[i];y+=q*c[i]}P.push([x,y])}let H=hull(P);if(H.length<3)return[];let mnx=Math.min(...H.map(p=>p[0])),mxx=Math.max(...H.map(p=>p[0])),mny=Math.min(...H.map(p=>p[1])),mxy=Math.max(...H.map(p=>p[1])),ok=new Set();for(let x=mnx;x<=mxx;x++)for(let y=mny;y<=mxy;y++)if(H.every((p,i)=>{let q=H[(i+1)%H.length];return(q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0])>=0}))ok.add(3*mod3(-x)+mod3(-y));let bad=[];for(let i=0;i<9;i++)if(!ok.has(i))bad.push([Math.floor(i/3),i%3]);return bad}
function triples(L){let a=[];for(let i=-L;i<=L;i++)for(let j=-(L-Math.abs(i));j<=L-Math.abs(i);j++){let K=L-Math.abs(i)-Math.abs(j);for(let k=-K;k<=K;k++)a.push([i,j,k])}return a}
function medA(B){let A=0;while(3*(A+1)*(A+1)<=4*B*B)A++;let res=[[],[],[]];for(let x=-A;x<=A;x++)for(let y=-A;y<=A;y++)for(let z=-A;z<=A;z++){let t=[x,y,z],s=[...t].sort((a,b)=>a-b);if(s[1]!==0||s[2]-s[0]>A)continue;res[mod3(x+y+z)].push({t,q:[x-z,y-z],m:mod3(x+y+z)})}return res}
function det(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function primitive(a,b,c){let g=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)g=gcd(g,det([a[i],a[j],a[k]],[b[i],b[j],b[k]],[c[i],c[j],c[k]]));return g===1}
function geom(b,c,U,V){let detUV=U[0]*V[1]-U[1]*V[0];if(detUV)return null;if(!U.some(Boolean)&&!V.some(Boolean))return null;let T=U.some(Boolean)?U:V,g=gcd(...T),h=T.map(x=>x/g),H=h[0]*h[0]+h[1]*h[1]-h[0]*h[1];let k=h[0]?0:1,m=U[k]/h[k],n=V[k]/h[k];if(!Number.isInteger(m)||!Number.isInteger(n))throw Error('nonprimitive axis');let i=-1,j=-1,k0=-1,D=0;
 for(let a=0;a<3&&i<0;a++)for(let q=a+1;q<3;q++){let d=b[a]*c[q]-b[q]*c[a];if(d){i=a;j=q;k0=3-i-j;D=d;break}}if(!D)return null;
 // b dot v= -m h, c dot v= -n h. Express v_i,v_j as (P h+Q v_k0)/D.
 let A0=-m*c[j]+b[j]*n,B0=-b[k0]*c[j]+b[j]*c[k0],A1=-b[i]*n+m*c[i],B1=-b[i]*c[k0]+b[k0]*c[i];
 if(!A0||!B0||!A1||!B1)return null;
 let N0=D*D-A0*A0*H-B0*B0,N1=D*D-A1*A1*H-B1*B1,K0=2*A0*B0,K1=2*A1*B1;if(N0*K1!==N1*K0)return null;
 if(N0*N0>=H*K0*K0)return null;
 if(A0===A1&&B0===B1||A0===-A1&&B0===-B1)return null;
 // v_i sign-equality with v_k0 excluded by nonzero A. All direction norms exactly 1.
 return {h,H,m,n,i,j,k0,D,A0,B0,A1,B1,N0,K0}
}
function run(){
 let A=Array.from({length:10},(_,i)=>medA(i)),counts={b:0,c:0,bad:0,AB:0,col:0,prim:0,geom:0},out=[];let z=triples(9);
 for(let x=1;x<=5;x++)for(let y=0;y<=x;y++)for(let w=0;w<=y;w++){let b=[x,y,w],B=sum(b);if(B<3||B>5)continue;counts.b++;
  for(let c of z){let C=norm(c);if(C<3||!c.some((v,i)=>b[(i+1)%3]*c[(i+2)%3]!==b[(i+2)%3]*c[(i+1)%3]))continue;counts.c++;
   let bad=badPhase(b,c);if(!bad.length)continue;counts.bad++;
   for(let [mb,mc] of bad){
    if(B===3&&mb===0)continue; // excluded boundary relation
    let rem=(2*mb+3*B)%6,e=Math.min(rem,6-rem);if(e>=B)throw Error('noninterior slice');if(2*C*(B-e)>=B*(B-e+6))continue;
    for(let u of A[B][mb])for(let v of A[C][mc]){counts.AB++;
     if(u.q[0]*v.q[1]!==u.q[1]*v.q[0]||!u.q.some(Boolean)&&!v.q.some(Boolean))continue;counts.col++;
     let a=[1,1,1,0,0,0],bfull=u.t.concat(b),cfull=v.t.concat(c);if(!primitive(a,bfull,cfull))continue;counts.prim++;
     let g=geom(b,c,u.q,v.q);if(!g)continue;counts.geom++;out.push({b,c,u,v,g});
    }
   }
  }
 }
 return {counts,out}
}

function checkE(){
 const sq=(x,p)=>{x=(x%p+p)%p;for(let y=0;y<p;y++)if(y*y%p===x)return true;return false};
 const gcd2=(a,b)=>gcd(a,b);
 for(let d of [-1,3])for(let M=0;M<9;M++)for(let e=0;e<9;e++)if(!(M%3===0&&e%3===0)){
  let z=d*M**4+6*M*M*e*e+(-3/d)*e**4;if(sq(z,9))throw Error("E descent local survivor "+d+" "+M+" "+e)
 }
 for(let d of [2,6])for(let M=0;M<16;M++)for(let e=0;e<16;e++)if(!(M%2===0&&e%2===0)){
  let z=d*M**4-12*M*M*e*e+(48/d)*e**4;if(sq(z,16))throw Error("Eprime descent local survivor "+d+" "+M+" "+e)
 }
 let counts=[];for(let p of [5,7]){let n=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y-x*x*x-6*x*x+3*x)%p===0)n++;counts.push(n)}
 if(counts[0]!==6||counts[1]!==12)throw Error("point count mismatch");
 return counts;
}
let result=run();
if(result.out.length!==0)throw Error("actual geometry survivor");
let Ecounts=checkE();
console.log(JSON.stringify({counts:result.counts,Ecounts,result:"PASS"}));
