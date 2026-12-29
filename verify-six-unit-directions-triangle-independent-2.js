// Independent triangle verifier, using support inequalities rather than convex hull.
(() => {
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), abs=a=>a.map(Math.abs), sum=a=>a.reduce((s,x)=>s+x,0), norm=a=>sum(abs(a)), gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), m3=x=>(x%3+3)%3;
 const range=(l,h)=>Array.from({length:h-l+1},(_,i)=>l+i);
 const triples=(C)=>{let out=[];for(let x=-C;x<=C;x++)for(let y=-C+Math.abs(x);y<=C-Math.abs(x);y++){let S=C-Math.abs(x)-Math.abs(y);for(let z=-S;z<=S;z++)out.push([x,y,z])}return out;}
 const det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
 const det3=(A)=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
 const interval=a=>[sum(a)+sum(a.map(x=>Math.min(x,0))),sum(a)+sum(a.map(x=>Math.max(x,0)))];
 const residueMiss=(b,c)=>{
  let normal=[]; for(let i=0;i<3;i++){if(b[i]||c[i]){let v=[-c[i],b[i]],r=b.map((x,j)=>v[0]*x+v[1]*c[j]);normal.push([v,...interval(r)])}}
  const [x0,x1]=interval(b),[y0,y1]=interval(c);let seen=0;
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){let ok=true;for(let [v,l,h] of normal){const q=v[0]*x+v[1]*y;if(q<l||q>h){ok=false;break}}
  if(ok)seen|=1<<(3*m3(-x)+m3(-y));}
  return range(0,8).filter(i=>!(seen>>i&1)).map(i=>[(i/3)|0,i%3]);
 };
 const medianRows=(B)=>{let A=0;while(3*(A+1)**2<=4*B*B)A++;let ret=[[],[],[]];for(let x=-A;x<=A;x++)for(let y=-A;y<=A;y++)for(let z=-A;z<=A;z++){let lo=Math.min(x,y,z),hi=Math.max(x,y,z);if(x+y+z-lo-hi!==0||3*(hi-lo)**2>4*B*B)continue;ret[m3(x+y+z)].push([x,y,z]);}return ret;};
 const prim=(B,C)=>{const A=[1,1,1,0,0,0];let g=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){const q=[i,j,k];g=gcd(g,det3([q.map(l=>A[l]),q.map(l=>B[l]),q.map(l=>C[l])]));}return g===1};
 const cc=Array.from({length:10},(_,i)=>medianRows(i)),bb=triples(9), counts=[0,0,0,0,0,0,0];
 // Check with direct elimination of two free coordinates, but use integer cross multiplication via BigInt.
 function actual(b,c,U,V){
  let h=U.some(x=>x)?U:V; let g=gcd(h[0],h[1]);h=h.map(x=>x/g);let h2= h[0]**2+h[1]**2-h[0]*h[1];let i0=h[0]?0:1;
  let m=U[i0]/h[i0],n=V[i0]/h[i0];if(!Number.isInteger(m)||!Number.isInteger(n))throw Error("axis divisibility");
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let D=det2([b[i],b[j]],[c[i],c[j]]);if(D===0)continue;let k=3-i-j;
    let p=[-m*c[j]+n*b[j],-n*b[i]+m*c[i]],q=[-b[k]*c[j]+c[k]*b[j],-c[k]*b[i]+b[k]*c[i]];
    if(p.includes(0)||q.includes(0))return false; // cannot be an old axis
    let L=p.map((x,l)=>BigInt(D*D-x*x*h2-q[l]*q[l])), R=p.map((x,l)=>BigInt(2*x*q[l]));
    if(L[0]*R[1]!==L[1]*R[0]||L[0]**2n>=BigInt(h2)*R[0]**2n)return false;
    return !((p[0]===p[1]&&q[0]===q[1])||(p[0]===-p[1]&&q[0]===-q[1]));
  }return false;
 }
 for(let B=3;B<=5;B++)for(let x=B;x>=1;x--)for(let y=Math.min(x,B-x);y>=0;y--){let z=B-x-y;if(z<0||z>y)continue;let b=[x,y,z];counts[0]++;
   for(let c of bb){let C=norm(c);if(C<3||[0,1,2].every(i=>b[(i+1)%3]*c[(i+2)%3]===b[(i+2)%3]*c[(i+1)%3]))continue;counts[1]++;
     let bad=residueMiss(b,c);if(bad.length)counts[2]++;
     for(let [m,n] of bad){if(B===3&&m===0)continue;let r=(2*m+3*B)%6,e=Math.min(r,6-r);if(2*C*(B-e)>=B*(B-e+6))continue;
       for(let T of cc[B][m])for(let S of cc[C][n]){counts[3]++;let U=[T[0]-T[2],T[1]-T[2]],V=[S[0]-S[2],S[1]-S[2]];
         if(det2(U,V)!==0||![...U,...V].some(Boolean))continue;counts[4]++;
         if(!prim(T.concat(b),S.concat(c)))continue;counts[5]++;
         if(actual(b,c,U,V)){counts[6]++;throw Error(JSON.stringify({b,c,T,S}));}
       }
     }
   }
 }
 const local=[];for(let [a,B,d,p] of [[6,-3,-1,9],[6,-3,3,9],[-12,48,2,16],[-12,48,6,16]]){
   const square=new Set(range(0,p-1).map(x=>x*x%p));let n=0;for(let M=0;M<p;M++)for(let e=0;e<p;e++)if(!(M%(p===9?3:2)===0&&e%(p===9?3:2)===0)){
     let x=d*M**4+a*M*M*e*e+(B/d)*e**4;x=(x%p+p)%p;if(square.has(x))n++;
   }local.push(n);
 }
 const elliptic=[];for(let p of [5,7]){let n=1; for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y-x*x*x-6*x*x+3*x)%p===0)n++;elliptic.push(n)}
 if(local.some(Boolean)||elliptic.join()!=="6,12"||counts.join()!=="12,13532,2340,1121462,105768,84876,0")throw Error(JSON.stringify({counts,local,elliptic}));
 return {result:"PASS",counts,local,elliptic};
})();
