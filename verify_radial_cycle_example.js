// node radial-syndrome-fixture.js; no dependencies.
'use strict';
const S=10n**18n;
const min=a=>a.reduce((x,y)=>x<y?x:y), max=a=>a.reduce((x,y)=>x>y?x:y);
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b), ce=(a,b)=>-fl(-a,b);
const is=n=>{if(n<0n)throw Error('negative sqrt');if(n<2n)return n;
 let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}};
const z=n=>[BigInt(n)*S,BigInt(n)*S], N=(a,b)=>[-a[1],-a[0]],
 P=(a,b)=>[a[0]+b[0],a[1]+b[1]], M=(a,b)=>{let q=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return[fl(min(q),S),ce(max(q),S)]},
 Q=(a,b)=>{if(b[0]<=0n)throw Error('nonpositive divisor');let ov=[ce(a[0]*S,b[0]),ce(a[0]*S,b[1]),ce(a[1]*S,b[0]),ce(a[1]*S,b[1])],un=[fl(a[0]*S,b[0]),fl(a[0]*S,b[1]),fl(a[1]*S,b[0]),fl(a[1]*S,b[1])];return[min(un),max(ov)]},
 R=a=>{let l=is(a[0]*S),u=is(a[1]*S);if(u*u<a[1]*S)u++;return[l,u]},D=(a,b)=>P(a,N(b)),T=(a,b)=>Q(z(a),z(b)),sq=x=>M(x,x);
const r3=R(z(3)),r5=R(z(5)),a=Q(z(1),r3), b2=Q(P(z(5),r5),z(10)),b=R(b2), x=Q(D(P(sq(a),b2),z(1)),M(z(2),a)), y=R(D(b2,sq(x)));
const pts=[[a,z(0)],[x,y],[Q(P(P(a,x),M(r3,y)),z(2)),Q(D(y,M(r3,D(x,a))),z(2))]];
if(pts[2][0][0]<=S)throw Error('third radius');
function polygon(n,r,c,s,u,v){let p=M(r,c),q=M(r,s);for(let i=0;i<n;i++){pts.push([p,q]);[p,q]=[D(M(p,u),M(q,v)),P(M(p,v),M(q,u))];}}
polygon(3,a,T(3,5),T(4,5),T(-1,2),Q(r3,z(2)));
polygon(5,b,T(5,13),T(12,13),Q(D(r5,z(1)),z(4)),R(Q(P(z(5),r5),z(8))));
const type=[0,1,2,0,0,0,1,1,1,1,1];
const want=new Set(['0:1','0:2','1:2','3:4','3:5','4:5','6:7','6:10','7:8','8:9','9:10']);
let n0=0,n1=0,worst=null;for(let i=0;i<11;i++)for(let j=i+1;j<11;j++){let e=P(sq(D(pts[i][0],pts[j][0])),sq(D(pts[i][1],pts[j][1])));if(want.has(i+':'+j)){if(e[0]>S||e[1]<S)throw Error('expected edge '+[i,j]);n1++;}else{let gap=e[0]>S?e[0]-S:S-e[1];if(gap<=3n*S/1000n)throw Error('extra near-edge '+[i,j]);if(e[0]<=0n)throw Error('coincidence');if(worst===null||gap<worst)worst=gap;n0++;}}
if(n0!==44||n1!==11)throw Error('counts');
console.log('11 unit edges by construction; 44 nonedges at squared-distance gap > 0.003; min certified gap in 1e-18 units: '+worst);
