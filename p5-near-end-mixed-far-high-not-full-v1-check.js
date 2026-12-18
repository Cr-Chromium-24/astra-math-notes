// ES2022 suffix; append to p5-near-end-vs-strict-mixed-primary-menus-v1.js.
// Exact limiting masks are looked up by the global slot index: x0=6,x4=10,x5=11.
// Concatenate after p5-near-end-vs-strict-mixed-primary-menus-v1.js and run with Node.js.
// No U robust graph is used: U allows all central pairs and triples.
function farFullWord(row,t,lim){
 const {data:{root,P,V},z}=row;
 const all=[SY,SX,P.L,V.L], local=adj.map(w=>w.slice());
 for(const C of [0,1,2])for(let j=0;j<3;j++){
    const i=6*C+j,f=(m,n)=>pop((m|n)&all[C])<=3;
    local[i].push([i+3,f]);local[i+3].push([i,f]);
 }
 const F=Array.from({length:24},(_,i)=>{
  const C=Math.floor(i/6),J=i%6, own=all[C], ang=60*J+t;
  return items.filter(w=>{
   if(lim[i]&&!subset(w,lim[i]))return false;
   if(subset(w,own)){
    if(C===0&&!YA.includes(w))return false;
    if(C===1&&!(root.H.includes(w)||pop(w)===3))return false;
    if(C===2&&pop(w)<2)return false;
    if(C===3)return false;
   }
   const s=hues.filter(h=>has(w,h)).map(h=>z.rays[C][h].map(k=>{
    const df=(30*k-ang+360)%360;
    return df===90||df===270?0:df<90||df>270?1:-1;
   }).filter(x=>x!==0));
   if(!s.every(q=>q.every(x=>x===q[0])))return false;
   if(subset(w,own)&&pop(w)===2&&s.every(q=>q.length&&q[0]===s[0][0]))return false;
   return true;
  });
 });
 return [6,10,11].map(i=>F[i].filter(w=>{
   const c=F.slice();c[i]=[w];return search(c,local);
 }).map(txt));
}

for(const [i,q,r,s,w] of [[0,"a","b","c","d"],[1,"d","c","b","a"]]){
 const row=rows[i], ns={q,r,s,w,h:"h",k:"k"};
 const mask=u=>M([...u].map(c=>ns[c]).join(""));
 let n=0;
 for(const a of ["hqs","hsk"])for(const b of ["hqs","hqw"])for(const t of [15,30,45]){
  const limLo=mask("sk"), limHi=mask("qrw");
  const aMask=mask(a), bMask=mask(b);
  for(const bound of [limLo,limHi]){
    const lim={6:bMask,10:aMask,11:bound};
    const v=farFullWord(row,t,lim);
    // Positive controls: all restricted tests have actual satisfying words.
    if(v.some(w=>!w.length))throw Error("unexpected empty test");
    if(!v.every((w,j)=>w.every(x=>subset(M(x),lim[[6,10,11][j]]))))
     throw Error("mask containment failure");
    if(a==="hqs"&&v[1].some(x=>!x.includes("h")))throw Error("hqs at x4 not sender");
    if(b==="hqs"&&v[0].some(x=>!x.includes("h")))throw Error("hqs at x0 not sender");
    if(v[2].some(x=>x.includes("h")))throw Error("x5 h despite central bound");
    if(bound===limLo&&v[2].join()!==txt(mask("sk")))throw Error("left exact pair control");
    n++;
  }
 }
 if(n!==24)throw Error("case count");
 console.log(JSON.stringify({row:i+1,feasibleMaskedTests:n,hqsSlotAlwaysSender:true}));
}
