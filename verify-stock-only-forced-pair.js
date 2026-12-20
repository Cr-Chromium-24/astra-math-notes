// Stock-only frozen-palette obstruction; all coordinates in scale-64 physical units.
const a=[-46,168],b=[10,138];
const A=[[-112,-108,180,184],[-108,-104,144,148],[-112,-108,168,172],[-56,-52,104,108],[-24,-20,108,112]];
const B=[[-24,-20,80,84],[72,76,124,128],[-4,0,72,76],[-40,-36,92,96],[64,68,104,108]];
const dd=([x,y],[l,r,d,u])=>[
 Math.max(0,l-x,x-r)**2+Math.max(0,d-y,y-u)**2,
 Math.max(Math.abs(x-l),Math.abs(x-r))**2+Math.max(Math.abs(y-d),Math.abs(y-u))**2
];
const assert=(v,s)=>{if(!v)throw Error(s);};
const G='uqvspr',labels='pqrsuv';
const test=[
 [[16,20,8,12],'below','near','q','q'], [[20,24,44,48],'above','far','v','r'],
 [[16,20,20,24],'above','near','s','s'], [[52,56,40,44],'below','far','u',null],
 [[20,24,44,48],'above','far','v',null],
 [[20,24,16,20],'below','near','q',null], [[8,12,60,64],'above','far','r',null],
 [[0,4,8,12],'above','near','s',null], [[36,40,28,32],'below','far','u',null],
 [[0,4,40,44],'above','near','v',null]
];
for(const [B,h,d,src,dst]of test){
 const [x,X,y,Y]=B;
 assert((h==='above'?X<=y:Y<=x)&&(d==='far'?x+y>=64:X+Y<=64),'entire prescribed ordinary triangle');
 for(const [i,j,r]of[[0,0,6],[0,64,1],[64,0,1],[64,64,1]])assert(dd([i,j],B)[0]>r*r,'definite clearance from old stock chart');
 if(dst!==null) assert(G[labels.indexOf(src)]===dst,'left rung neighbor phase');
}
assert(64+24<91&&64+12<91,'two near-above s witnesses below all trims');
const M=A.map(Z=>dd(a,Z)),N=B.map(Z=>dd(b,Z));
assert(JSON.stringify(M)==='[[3988,4612],[3764,4420],[3844,4372],[3636,4196],[3620,4276]]','first brackets');
assert(JSON.stringify(N)==='[[3816,4520],[3944,4552],[3944,4552],[3880,4616],[3816,4520]]','second brackets');
assert([...M,...N].every(([l,h])=>4*l<127**2&&4*h>129**2),'both open radius-half scaled disks force p');
assert(960**2+512**2===(64*17)**2&&17*56+8===960&&17*(-30)-2===-512,'exact rational unit translation');
assert(16*(4**2+1**2)<17**2,'per-center shift below 1/4 scaled');
console.log('PASS',{A:M,B:N,forcedRadius:'1/128',matchedRadius:'1/256'});
