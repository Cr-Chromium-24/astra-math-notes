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
 return [6,7,9,10,11].map(i=>F[i].filter(w=>{
   const c=F.slice();c[i]=[w];return search(c,local);
 }).map(txt));
}
for(const [i,q,r,s,w] of [[0,"a","b","c","d"],[1,"d","c","b","a"]]){
 const row=rows[i], as=s=>txt(M(s));
 for(const t of [15,30,45]){
  const [x0,x1,x3,x4,x5]=farAngular(row,t);
  const sorted=a=>a.slice().sort().join("/");
  const central=a=>a.filter(s=>!s.includes("h"));
  if(sorted(x0)!==sorted(x3)||sorted(x1)!==sorted(x4))throw Error("antipodal slot symmetry");
  if(sorted(central(x5))!==sorted([as(s+"k"),as(q+w),as(q+r+w)]))throw Error("far sender-free word");
  if(sorted(central(x0))!==sorted([as(q+s),as(q+w)])||sorted(central(x4))!==sorted([as(q+s),as(s+"k")]))throw Error("primary pairs");
  for(const d of [x0,x4]){
   const actual=d.filter(m=>subset(M(q+s),M(m)));
   if(actual.length!==1||actual[0]!==as(q+s))throw Error("qs exact");
  }
 }
}
console.log("Whole-angle primary and far central lists verified in both original mixed rows.");
