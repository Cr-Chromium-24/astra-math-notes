// Tiny self-contained JS replay. Lowercase positive and uppercase negative; literal order a,A,b,B,c,C.
const h="aAbBcC", n=6, V=[0,1,2,3,4,5], Pair=V.flatMap(i=>V.filter(j=>j>i).map(j=>[i,j])), axes=[3,12,48];
const lbl=m=>V.filter(i=>m>>i&1).map(i=>h[i]).join("");
const tags=V.map(i=>[[1,1,-1],[1,-1,1],[1,-1,-1]].map(p=>(i%2?-1:1)*p[i>>1]));
const st=[...V.map(i=>[i]),...Pair.filter(([i,j])=>(i^1)!==j)].map(L=>({L,m:L.reduce((s,i)=>s|(1<<i),0),t:tags[L[0]].map((v,k)=>v===tags[L.at(-1)][k]?v:0)}));
const comp=st.map(a=>st.map(b=>!(a.m&b.m)&&a.t.every((v,k)=>v!==b.t[k])));
const edges=e=>Pair.filter((_,i)=>e>>i&1).map(([x,y])=>h[x]+h[y]).join(" ");
function connected(S,e){let a=S&-S;for(let k=0;k<6;k++)Pair.forEach(([x,y],i)=>{let m=(1<<x)|(1<<y);if((e>>i&1)&&(m&a))a|=m;});return a===S;}
function scan(mode,S){
 let H=Array(64).fill(false);
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){let m=(1<<i)|(1<<j)|(1<<k);H[m]=axes.some(x=>(x&m)===x)||m===21||mode===2&&m===42;}
 const W=[], rows=new Map();
 function rr(){
  if(W.length<6){for(let x=0;x<st.length;x++){if(st[x].m&S&&st[x].L.length===1)continue;
    if(W.length&&(x<W[0]||!comp[x][W.at(-1)]))continue;
    if(W.length===5&&!comp[x][W[0]])continue;W.push(x);rr();W.pop();}return;
  }
  let c=W.map(j=>st[j]), A=[];
  for(let j=0;j<6;j++){
    let q=c[j],u=c[(j+5)%6].t,v=c[(j+1)%6].t;
    if(q.t.some((s,k)=>s===0&&u[k]!==v[k]))return;
    A.push(V.filter(i=>(S>>i&1)&&q.t.every((s,k)=>s!==0||tags[i][k]===-u[k])).reduce((m,i)=>m|(1<<i),0));
  }
  for(let j=0;j<3;j++){let m=A[j]&A[j+3];if(!m||[4,8,16,32].includes(m))return;}
  // Each available shared exact wheel is a necessary robust-pair witness.
  let E=0, hit=0, X=[];
  function foo(){
    if(X.length<6){for(let i of c[X.length].L){X.push(i);foo();X.pop();}return;}
    let a=0;
    for(let i=0;i<6;i++)if((S>>i&1)&&X.every((x,j)=>H[(1<<i)|(1<<x)|(1<<X[(j+1)%6])]))a|=1<<i;
    hit|=a;
    Pair.forEach(([x,y],j)=>{if((x^1)!==y&&(a>>x&1)&&(a>>y&1))E|=1<<j;});
  } foo();
  if(hit!==S||!connected(S,E))return;
  let a=(c.every(q=>q.m&12)?"B":"")+(c.every(q=>q.m&48)?"C":""), goodW=c.some(q=>!(q.m&3));
  let k=JSON.stringify([a,E,goodW]);if(!rows.has(k))rows.set(k,{a,E,goodW,word:c.map(q=>lbl(q.m)).join(" "),tangents:[0,1,2].map(j=>lbl(A[j]&A[j+3])).join(" ")});
 } rr();return [...rows.values()].map(o=>({...o,edge:edges(o.E)}));
}

function require(ok,msg){if(!ok)throw Error(msg);}
for(let mode of [1,2]){
 let count=0, mixed=[], lost=[];
 for(let S=3;S<64;S+=4){
  const R=scan(mode,S), W=R.filter(o=>o.goodW);count+=W.length;
  require(W.every(o=>o.a==="B"||o.a==="C"),"no outside carrier");
  for(const x of W)for(const y of W)if(x.a!==y.a&&connected(S,x.E&y.E))mixed.push(lbl(S));
  if(lbl(S).length===5){const want=(S&12)===12?"C":"B";for(const x of R)if(x.a===want)for(const y of R)if(y.a!==want&&connected(S,x.E&y.E))lost.push(lbl(S));}
 }
 if(mode===1){require(!mixed.length,"single coface, mixed local carriers");require(!lost.length,"single coface, favorable five can lose carrier");}
 const six=scan(mode,63);
 require(six.length===6,"six-support number of word types");
 if(mode===1)for(let i=0;i<six.length;i++)for(let j=0;j<i;j++)require(!connected(63,six[i].E&six[j].E),"six-support type ambiguity");
 console.log({mode,localRowCount:count,mixedSupports:[...new Set(mixed)],fiveSwitchSupports:[...new Set(lost)],six:six.map(r=>[r.word,r.edge])});
}
