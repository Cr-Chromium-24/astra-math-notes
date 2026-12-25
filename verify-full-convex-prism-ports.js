const report = typeof text === "function" ? text : (x => console.log(JSON.stringify(x)));
// Exact integer-angle port verifier for full-site triangle and prism obstructions.
// No numerical geometry: all port indices come from sorted tangent rays in degrees.
const check=(b,m)=>{if(!b)throw Error(m)};
const mod=(x,m)=>((x%m)+m)%m;
function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]]}
const permutations=perms([0,1,2,3,4,5]);
check(permutations.length===720&&new Set(permutations.map(a=>a.join(""))).size===720,"perms");

function portTemplate(dirs){
  const cuts=dirs.flatMap(a=>[mod(a+90,360),mod(a-90,360)]).sort((a,b)=>a-b);
  check(new Set(cuts).size===6,"distinct axes");
  function sector(a){
    a=mod(a,360);
    let f=cuts.findIndex(x=>x>a); return f<=0?5:f-1;
  }
  return dirs.map(a=>{
    // +/-1-deg probes stay strictly in the adjacent sectors for all chosen reps.
    const near=Array.from({length:6},(_,i)=>i).filter(i=>{
      const b2=cuts[i]+(i===5?cuts[0]+360:cuts[i+1]); // doubled midpoint
      return Math.abs(mod(b2-2*a+360,720)-360)<180;
    });
    const u=sector(a+89),l=sector(a-89),U=sector(a+91),L=sector(a-91);
    check(near.length===3&&near.includes(u)&&near.includes(l)&&!near.includes(U)&&!near.includes(L),"ports");
    return {u,l,U,L,near};
  });
}
function states(dirs){
 const T=portTemplate(dirs);
 return permutations.map(c=>T.map(p=>({
   nu:c[p.u],nl:c[p.l],fu:c[p.U],fl:c[p.L],
   N:p.near.reduce((m,j)=>m|(1<<c[j]),0)
 })));
}
// q's directed upper is p's geometric lower; q's directed lower is geometric upper.
function ok(a,b){
 return a.N===b.N&&a.nu!==b.nu&&a.nl!==b.nl&&a.fu!==b.fl&&a.fl!==b.fu;
}
const pop=x=>x.toString(2).replace(/0/g,"").length;
let tri=[];
for(let mask=0;mask<8;mask++){
 let acute=[0,1,2].map(j=>(mask>>j)&1);
 // p0=(0,0), p1=(1,0), p2=(1/2,sqrt(3)/2).
 // Direction ordering by the two triangle neighbor IDs, then third-axis representative.
 let s0=states([0,60,acute[0]?30:120]);
 let s1=states([180,120,acute[1]?150:60]);
 let s2=states([240,300,acute[2]?90:0]);
 let count=0,nearStats={};
 // Global label normalization: first site's CCW permutation is identity (index 0).
 for(let a of s1)if(ok(s0[0][0],a[0]))
  for(let b of s2)if(ok(s0[0][1],b[0])&&ok(a[1],b[1])){
   count++;
   const A=s0[0][0].N,B=a[1].N,C=s0[0][1].N;
   const t=[pop(A&B),pop(B&C),pop(C&A)].sort().join("")+"-"+pop(A&B&C)+"-"+pop(63^(A|B|C));
   nearStats[t]=(nearStats[t]||0)+1;
  }
 let k=acute.reduce((x,y)=>x+y,0);
 check(count===(k%2===0?8:0),"triangle parity");
 if(k===0)check(nearStats["222-2-1"]===8,"triangle common near for zero acute");
 if(k===2)check(nearStats["112-1-0"]===8,"triangle common near for two acute");
 tri.push({acute:acute.join(""),count,nearStats});
}
report({triangle:tri});

// Column type representatives. Previous edge axis is 0, next axis 270
// (so the order of projective boundaries is 0,90,180,270).
// Cross direction for top and bottom differs by 180.
const gamma={A:315,B:225,C:45,D:135};
let top={},bottom={},cache=new Map();
for(let t of Object.keys(gamma)){
 top[t]=states([0,270,gamma[t]]);
 bottom[t]=states([0,270,mod(gamma[t]+180,360)]);
}
function get(side,t){return side==="t"?top[t]:bottom[t]}
function compat(side1,t1,i,side2,t2,j){
 const key=[side1,t1,i,side2,t2,j].join(":");
 if(cache.has(key))return cache.get(key);
 const S=get(side1,t1),T=get(side2,t2),bins={};
 for(let k=0;k<720;k++){let N=T[k][j].N;(bins[N]??=[]).push(k)}
 let out=S.map(a=>bins[a[i].N].filter(k=>ok(a[i],T[k][j])));
 check(out.every(a=>a.length===9),"nine choices per edge");
 cache.set(key,out);return out;
}
function stepSet(cur,a,b){
 const U=compat("t",a,1,"t",b,0),V=compat("b",a,1,"b",b,0),W=compat("t",b,2,"b",b,2);
 const next=new Set();
 for(const key of cur)
  for(const i of U[Math.floor(key/720)])
   for(const j of V[key%720])
    if(W[i].includes(j))next.add(i*720+j);
 return next;
}
let word="ABDDD",cur=new Set(compat("t",word[0],2,"b",word[0],2)[0]),sizes=[cur.size];
for(let j=1;j<word.length;j++){cur=stepSet(cur,word[j-1],word[j]);sizes.push(cur.size)}
check(sizes.join(",")==="9,12,27,22,0","open five-column impossibility");
report({openWord:word,reachablePairCounts:sizes});

function closedCount(word){
 let total=0n,last=word.length-1,
 closeTop=compat("t",word[last],1,"t",word[0],0),
 closeBottom=compat("b",word[last],1,"b",word[0],0);
 for(let firstBottom of compat("t",word[0],2,"b",word[0],2)[0]){
   let cur=new Map([[firstBottom,1n]]);
   for(let j=1;j<word.length;j++){
    let U=compat("t",word[j-1],1,"t",word[j],0),
        V=compat("b",word[j-1],1,"b",word[j],0),
        W=compat("t",word[j],2,"b",word[j],2),next=new Map();
    for(let [key,c] of cur)for(let i of U[Math.floor(key/720)])for(let k of V[key%720])if(W[i].includes(k)){
      let newkey=i*720+k;next.set(newkey,(next.get(newkey)||0n)+c);
    }
    cur=next;
   }
   for(let [key,c] of cur)if(closeTop[Math.floor(key/720)].includes(0)&&closeBottom[key%720].includes(firstBottom))total+=c;
 }
 return total;
}
let prisms=[];
for(let n=3;n<=7;n++){
 let word="AB"+"D".repeat(Math.floor(n/2)-1)+"C"+"A".repeat(Math.ceil(n/2)-2),count=closedCount(word);
 check(count===(n===4?2n:n===6?1n:0n),"small closed prism");
 prisms.push({n,word,count:count.toString()});
}
report({prisms});

// Convex-prism companion: any run of three D or three A columns fails.
let convexOpen=[];
for(let w of ["DDD","AAA"]){
 let cur=new Set(compat("t",w[0],2,"b",w[0],2)[0]),sizes=[cur.size];
 for(let j=1;j<w.length;j++){cur=stepSet(cur,w[j-1],w[j]);sizes.push(cur.size)}
 check(sizes.join(",")==="9,4,0","uniform three-column impossibility");
 convexOpen.push({word:w,reachablePairCounts:sizes});
}
report({convexOpen});
// Only words B D^k C A^l with k,l<=2 can pass the open test.
let convexClosed=[];
for(let k=0;k<=2;k++)for(let l=0;l<=2;l++){
 if(k+l===0)continue; // not a polygon n>=3
 let w="B"+"D".repeat(k)+"C"+"A".repeat(l),count=closedCount(w);
 const expected=k===1&&l===1?2n:k===2&&l===2?1n:0n;
 check(count===expected,"convex closed word");
 convexClosed.push({k,l,n:k+l+2,word:w,count:count.toString()});
}
report({convexClosed});
