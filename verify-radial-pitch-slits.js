const table=[[10,869500,90000,86800,500100,720000,25],[20,907000,86500,45300,500500,631500,80],[30,910000,74500,30300,500500,592900,170],[40,912000,68500,22770,500200,571200,290],[50,913500,64500,18250,500200,556500,460],[75,916500,59000,12200,500400,534100,1150],[100,918500,56000,9170,500400,521200,2500],[125,920000,54000,7350,500100,512100,5400],[150,921000,52500,6130,500100,506180,12500],[175,921500,51500,5260,501000,502100,80000],[180,921910,51330,5121,500040,500960,100000],[182,921960,51260,5065,500050,500660,160000],[184,922020,51190,5010,500025,500340,300000],[185,922050,51150,4984,500010,500180,600000],[186,922060,51130,4957,500055,500085,3500000]];
const U=2000000n,U2=U*U; // input length units 10^-6, double to integer half coordinates
function assert(z,m){if(!z)throw Error(m)}
function sq(x){return x*x}
function d2(a,b){return sq(a[0]-b[0])+sq(a[1]-b[1])}
function pointEdgeOutside(p,a,b){let ux=b[0]-a[0],uy=b[1]-a[1],vx=p[0]-a[0],vy=p[1]-a[1],den=sq(ux)+sq(uy),dot=ux*vx+uy*vy;assert(den>0n,"nondegenerate edge");return dot<=0n?d2(p,a)>U2:dot>=den?d2(p,b)>U2:sq(ux*vy-uy*vx)>U2*den;}
function polygon(X,Y,Z,R){return [[R,0n],[X-Z,0n],[X+Z,Y/2n],[X-Z,Y],[R,Y]];}
function row(raw){
 let [M,xi,zi,ri,lo,hi,A]=raw.map(BigInt),X=2n*xi,Z=2n*zi,R=2n*ri,L=2n*lo,H=2n*hi;
 assert(M>=1n&&A>=2n&&X>0n&&Z>0n&&R>0n&&X-Z>R&&R*M<X,"shape/slit coverage");
 assert(L<H&&2n*L>U&&3n*X-Z>U&&7n*L>2n*U,"row heights/gaps");
 let PH=polygon(X,H,Z,R),PL=polygon(X,L,Z,R);
 for(let a of PH)for(let b of PH)assert(d2(a,b)<U2,"high-pitch diameter");
 for(let s of [-1n,1n]){
  let QL=PL.map(([x,y])=>[x+2n*X,y+s*3n*L/2n]);
  assert(X+Z<2n*X+R,"disjoint slab x");
  for(let [P,Q] of [[PL,QL],[QL,PL]])for(let p of P)for(let j=0;j<Q.length;j++)
   assert(pointEdgeOutside(p,Q[j],Q[(j+1)%Q.length]),"low-pitch same-hue separation");
 }
 // At a=A verify (2*pi/3) * [ a(1-1/(6a^2))/Ylo - (a+M-1)/Yhi ] >1.
 // Use pi>333/106. Positive bracket and increasing function a for all a>=A.
 let numerator=U*((6n*A*A-1n)*H - 6n*A*(A+M-1n)*L);
 let denominator=6n*A*L*H;
 assert(numerator>0n&&666n*numerator>318n*denominator,"integer pitch interval");
 return {M:Number(M),A:Number(A),gapLower:Number(666n*numerator)/Number(318n*denominator)};
}
function run(){return table.map(row);}

const result=run();
console.log(JSON.stringify(result,null,2));
