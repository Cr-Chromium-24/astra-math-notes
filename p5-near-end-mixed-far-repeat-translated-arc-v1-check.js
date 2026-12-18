// Unmasked-angle suffix: concatenate after p5-near-end-vs-strict-mixed-primary-menus-v1.js.
function farAngular(row,t,lim){
 const {data:{root,P,V},z}=row;
 const all=[SY,SX,P.L,V.L], local=adj.map(w=>w.slice());
 for(const C of [0,1,2])for(let j=0;j<3;j++){
    const i=6*C+j,f=(m,n)=>pop((m|n)&all[C])<=3;
    local[i].push([i+3,f]);local[i+3].push([i,f]);
 }
 const F=Array.from({length:24},(_,i)=>{
  const C=Math.floor(i/6),J=i%6, own=all[C], ang=60*J+t;
  return items.filter(w=>{
   if(i===8&&!has(w,"h")||lim[i]&&!subset(w,lim[i]))return false;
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
 return [5,17].map(i=>F[i].filter(w=>{
   const c=F.slice();c[i]=[w];return search(c,local);
 }).map(txt));
}
const targets=[
 [["hq","hw"],["qr","w","rw"]],
 [["rs","k"],["hr","hs","hrs","hk"]]
];
for(const [i,q,r,s,w] of [[0,"a","b","c","d"],[1,"d","c","b","a"]]){
 const row=rows[i], n={q,r,s,w,h:"h",k:"k"};
 const old=m=>M([...m].map(c=>n[c]).join(""));
 const eq=(d,j)=>d.slice().sort().join("/")===j.map(x=>txt(old(x))).sort().join("/");
 for(const t of [15,30,45])for(const [j,pair] of ["sk","qw"].entries()){
  const target=old(pair), test=farAngular(row,t,{11:target});
  for(let c=0;c<2;c++)if(!test[c].length||!eq(test[c],targets[j][c]))throw Error(JSON.stringify({i,t,pair,test}));
 }
}
console.log("Both translated endpoint domain tables verified in all angle strata, with nonempty supports.");
