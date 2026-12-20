// Exact six rigid translated boxes, using only the two left-rung bodies.
const I='pqrsuv', cp=(a,b)=>[...I].map(x=>a[I.indexOf(b[I.indexOf(x)])]).join(''), P=(...p)=>p.reduce(cp,I);
const H='rvpusq', X='pvrsuq', T='pqsruv', f='pquvrs';
const assert=(ok,why)=>{if(!ok)throw Error(why);};
const fixed=[
  [-195,-28,197,1,2],[-63,16,65,1,0],[-231,-160,281,1,3],
  [60,-221,229,0,1],[-104,-153,185,0,2],[-32,-255,257,0,3],
];
for(let k=0;k<fixed.length;k++){
 const [a,b,d,j,q]=fixed[k];
 assert(a*a+b*b===d*d,'rational unit direction');
 const x=-24*d+64*a,y=169*d+64*b;
 const [A,B]=j?[128*d+x,192*d-y]:[-x,y-64*d];
 assert(Math.min(A,B,64*d-A,64*d-B)>3*d,'within literal stock square');
 assert((q===0||q===2?A-B:B-A)>6*d,'correct first diagonal side');
 assert((q<2?64*d-A-B:A+B-64*d)>6*d,'correct second diagonal side');
 for(const [u,v,r] of [[0,0,6],[64,0,1],[0,64,1],[64,64,1]])assert(Math.max(Math.abs(A-u*d),Math.abs(B-v*d))>(r+3)*d,'all potential corner canvases avoided');
}
for(let a=0;a<2;a++)for(let b=0;b<2;b++){
 const B=P(f,a?T:I,H,X,b?T:I,f), raw=b?'qsvu':'qsuv';
 const src=a?'qsvu':'qsuv', dst=[...raw].map(h=>B[I.indexOf(h)]).join('');
 assert(dst==='qspr','near/far sequence after invisible switch');
 assert(new Set(fixed.map(([A,B,C,j,k])=>(j?dst:src)[k])).size===6,'each shifted square has a different hue');
}
console.log('PASS',{fraction:'9/1024',shiftedSquares:6,phases:4});
