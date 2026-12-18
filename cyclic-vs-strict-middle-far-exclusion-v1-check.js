// Concatenate after cyclic-vs-strict-two-source-high-reduction-v1.js.
// Exact cyclic residual row 2 only. Other middle row is a↔c,h↔b.
// V8/Node ES2022, no dependencies. All crossings listed below are generic.
const target=alive[resolved[1].i], proof=propagate(target);
const r=proof.rays;
const fixedOwn=[SY,SX,target.P.L,target.V.L];
const pActive=["ab","bc","cd","dk","ak"].map(M);
const names='yxpv';
function whole(t,input={}){
 const local=adj.map(w=>w.slice());
 for(const C of [0,1,2])for(let j=0;j<3;j++){
  const i=6*C+j,f=(m,n)=>pop((m|n)&fixedOwn[C])<=3;
  local[i].push([i+3,f]);local[i+3].push([i,f]);
 }
 const F=Array.from({length:24},(_,i)=>{
  const C=Math.floor(i/6),J=i%6,own=fixedOwn[C],ang=60*J+t;
  return items.filter(w=>{
   if(input[i]&&!input[i].includes(txt(w)))return false;
   if(subset(w,own)){
    if(C===0&&!YA.includes(w))return false;
    if(C===1&&!(target.root.H.includes(w)||pop(w)===3))return false;
    if(C===2&&!pActive.includes(w))return false;
    if(C===3)return false;
   }
   const s=hues.filter(h=>has(w,h)).map(h=>r[C][h].map(k=>{
    const dif=(30*k-ang+360)%360;
    return dif===90||dif===270?0:dif<90||dif>270?1:-1;
   }).filter(x=>x!==0));
   if(!s.every(q=>q.every(x=>x===q[0])))return false;
   if(subset(w,own)&&pop(w)===2&&s.every(q=>q.length&&q[0]===s[0][0]))return false;
   return true;
  });
 });
 return F.map((d,i)=>d.filter(w=>{
    const c=F.slice();c[i]=[w];return search(c,local);
 }).map(txt));
}
const check=(b,s)=>{if(!b)throw Error(s);};
const same=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
const owner=(s)=>items.filter(w=>subset(w,M(s))).map(txt);
const send=items.map(txt).filter(s=>s.includes("d"));
const d=proof.D;
check(reports[1].P==="abcdk"&&reports[1].rho==="ab"&&reports[1].tauP==="ac"&&
      reports[1].Pactive.join()==="ab,cd,dk"&&reports[1].xCut.join()===",ac"&&
      reports[1].xP.join()==="ab,","wrong source row");
check(same(target.root.H.map(txt),["hb","bc","ck"]),"X activation chart");
for(const [h,n] of [["b",7],["a",3],["a",7],["c",3],["h",1],["k",9]])
 check(r[1][h].includes(n),"missing actual X direction");
for(const [i,expected] of [[11,["ck"]],[35,["ck"]],[23,["a","ab"]],[47,["a","ah"]],
 [6,["hb","ahb","d","ad"]],[30,["hb","d","hd"]],[32,["d","ad"]]])
 check(same(d[i],expected),"bad original signed endpoint index "+i);
for(const i of [5,29])check(d[i].length&&d[i].every(s=>s.includes("d")),"old V d-through");
check(same(d[12].filter(s=>subset(M(s),M("cdk"))),["cd"])&&
      same(d[36].filter(s=>subset(M(s),M("cdk"))),["dk"])&&same(d[31],["ck"]),
      "old T exact arms");
for(const t of [15,30,45]){
 const a=whole(t);
 check(a.every(x=>x.length),"empty unmasked angle "+t);
 for(const [i,expect] of [[6,["hb","bc"]],[7,["bc","ck"]],[8,["hb","ahb","ck"]],
                        [9,["hb","bc"]],[10,["bc","ck"]],[11,["hb","ahb","ck"]]])
  check(same(a[i].filter(s=>!s.includes("d")),expect),"wrong X non-send domain "+i);
 for(const [x,left,right] of [["ck",["hd","bd"],["h","ab"]],["hb",["ac","k"],["cd","dk"]]]){
  const a=whole(t,{8:send,11:[x]});
  check(a.every(j=>j.length),"empty translated-arc input");
  check(same(a[5],left)&&same(a[17],right),"wrong translated endpoint domains");
 }
 for(const l of ["bcd","cdk"])for(const r of ["bcd","hbd"])for(const f of [["ck"],["hb","ahb"]]){
  const a=whole(t,{6:owner(r),10:owner(l),11:f});
  check(a.every(j=>j.length),"empty full-primary domain");
  for(const [i,p] of [[6,r],[10,l]]){
   check(a[i].every(s=>subset(M(s),M(p))),"wrong low mask");
   if(p==="bcd")check(a[i].every(s=>s.includes("d")),"bcd lost d on a full mask");
  }
 }
}
console.log("Cyclic–strict middle far rim: three unmasked angular strata and both exact overlay families verified.");
