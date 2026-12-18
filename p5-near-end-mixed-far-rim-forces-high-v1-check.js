// Concatenate after p5-near-end-vs-strict-mixed-primary-menus-v1.js and run with Node.js.
// No U robust graph is used: U allows all central pairs and triples.
function farAngular(row,t){
 const {data:{root,P,V},z}=row;
 const all=[SY,SX,P.L,V.L], local=adj.map(w=>w.slice());
 for(const C of [0,1,2])for(let j=0;j<3;j++){
    const i=6*C+j,f=(m,n)=>pop((m|n)&all[C])<=3;
    local[i].push([i+3,f]);local[i+3].push([i,f]);
 }
 const F=Array.from({length:24},(_,i)=>{
  const C=Math.floor(i/6),J=i%6, own=all[C], ang=60*J+t;
  return items.filter(w=>{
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
 return [6,10].map(i=>F[i].filter(w=>{
   const c=F.slice();c[i]=[w];return search(c,local);
 }).map(txt));
}
for(const [i,q,r,s,w] of [[0,"a","b","c","d"],[1,"d","c","b","a"]]){
 const row=rows[i], {root,P}=row.data;
 const mask=letters=>txt(M(letters));
 if(txt(P.L)!==(i===0?"ahbck":"hbcdk")||txt(root.base[1])!=="bc")throw Error("wrong row");
 const rays=row.z.rays[1];
 for(const [h,j] of [[r,3],[r,7],[s,3],[q,7],[w,1],["k",9]])
  if(!rays[h].includes(j))throw Error("missing X ray "+h+"/"+j);
 if(!root.G.includes(M(w+"k")))throw Error("missing strict true kw contact");
 for(const t of [15,30,45]){
  const d=farAngular(row,t);
  for(const [j,candidates] of [[0,[mask(q+s),mask(q+w)]],[1,[mask(q+s),mask(s+"k")]]]){
   const non=d[j].filter(v=>!v.includes("h")).sort().join("/");
   if(non!==candidates.sort().join("/"))throw Error(JSON.stringify({i,t,d}));
  }
 }
}
console.log("Whole-angle x0 and x4 central pair menus verified for both mixed rows.");
