// Dependency-free ES2022. Four negative-phase necessary words in the reflected P->X chart.
const hues=[..."ahbcdk"];
const B=h=>1<<hues.indexOf(h), M=w=>[...w].reduce((n,h)=>n|B(h),0);
const txt=n=>hues.filter(h=>n&B(h)).join(""), pop=n=>txt(n).length;
const sub=(a,b)=>!(a&~b), role=(m,h)=>m&B(h)?1:-1;
const words=Array.from({length:63},(_,i)=>i+1).filter(m=>pop(m)<=3);
const data=[
 {row:1,Y:"ahbck",X:"abcdk",missingY:"d",missingX:"h",
 G_Y:["ah","ac","ak","hb","bc","ck"],A_Y:[],
 G_X:["ab","bc","cd","dk","ak"],A_X:["ac","ad","ck"],isolate:"b",
 rho:"bc",base:["","ab"],allowed:["ab","hc","hk","bk","ac"],U:{L:"ahbcd",tau:"ab",cut:["bc",""]},
 T5:"ahcdk",Ttau:"cd",Tcut:["","dk"],x3minus:["h","hb"]},
 {row:2,Y:"hbcdk",X:"abcdk",missingY:"a",missingX:"h",
 G_Y:["hc","hd","bc","bd","bk","dk"],A_Y:[],
 G_X:["ab","bc","cd","dk","ak"],A_X:["ad","bd","bk"],isolate:"c",
 rho:"bc",base:["","cd"],allowed:["hb","hk","bd","cd","ck"],U:{L:"ahbcd",tau:"cd",cut:["bc",""]},
 T5:"ahbdk",Ttau:"ab",Tcut:["","ak"],x3minus:["h","hc"]},
 {row:5,Y:"ahbck",X:"abcdk",missingY:"d",missingX:"h",
 G_Y:["ah","ab","ak","hc","bc","bk"],A_Y:[],
 G_X:["ac","bc","bd","dk","ak"],A_X:["ab","ad","bk"],isolate:"c",
 rho:"bc",base:["","ac"],allowed:["ab","ac","hb","hk","ck"],U:{L:"ahbcd",tau:"ac",cut:["bc",""]},
 T5:"ahbdk",Ttau:"bd",Tcut:["","dk"],x3minus:["h","hc"]},
];
function bits(w){return {L:M(w.L),tau:M(w.tau),cut:w.cut.map(M)};}
function fit(m,G){const H=txt(m);for(let i=0;i<H.length;i++)for(const h of H.slice(i+1))
 if(!G.includes(M(H[i]+h)))return false;return true;}
function rec(d,adj){
 const q=d.map((_,i)=>i);
 for(let k=0;k<q.length;k++){
  const i=q[k]; if(!d[i].length)return false;
  for(const j of adj[i]){
   const K=d[j].filter(b=>d[i].some(a=>!(a&b))); if(!K.length)return false;
   if(K.length<d[j].length){d[j]=K;q.push(j);}
  }
 }
 let j=-1;for(let i=0;i<d.length;i++)if(d[i].length>1&&(j<0||d[i].length<d[j].length))j=i;
 if(j<0)return true;
 return d[j].some(n=>{const e=d.slice();e[j]=[n];return rec(e,adj);});
}
const adj=Array.from({length:24},()=>[]);
function edge(a,b){adj[a].push(b);adj[b].push(a);}
for(let c=0;c<4;c++)for(let j=0;j<6;j++){
 edge(6*c+j,6*c+(j+1)%6);
 for(let s=c+1;s<4;s++)if(c!==2||s!==3)edge(6*c+j,6*s+j);
}
function frame(g,Y,base,H,t){
 const SX=M(g.X),AY=g.A_Y.map(M),AX=g.A_X.map(M),GY=g.G_Y.map(M),GX=g.G_X.map(M),rho=M(g.rho),iso=B(g.isolate);
 const n=63^H.L,shared=Y&SX,keepRole=(m,R,s,W)=>[...txt(m&W)].every(h=>role(R,h)===s);
 const k=t===1?1:0;
 const a=[
 ...Array.from({length:6},()=>words.filter(m=>m&B(g.missingY)||(pop(m)===3||g.allowed.map(M).includes(m)))),
 ...Array.from({length:6},()=>words.filter(m=>m&B(g.missingX)||pop(m)===3||AX.includes(m))),
 ...Array.from({length:6},()=>words.filter(m=>m&n||pop(m)>=2))
 ];
 const f=(i,p)=>a[i]=a[i].filter(p);
 f(0,m=>sub(m,SX)&&fit(m,GX)&&(base[k]?m===base[k]:(m&B(g.missingY))||(pop(m)===3||g.allowed.map(M).includes(m))&&sub(m&base[1-k],iso)));
 f(9,m=>sub(m,Y)&&fit(m,GY));
 f(1,m=>sub(m,H.L)&&keepRole(m,H.tau,-t,H.L&SX));
 f(8,m=>sub(m,H.L)&&H.cut.every((e,j)=>keepRole(m,H.tau,-t*(j?1:-1),e)));
 f(16,m=>sub(m,Y)&&fit(m,GY)&&keepRole(m,rho,t,shared));
 f(17,m=>H.cut[k]?m===H.cut[k]:sub(m,SX)&&fit(m,GX));
 return a;
}
function trace(g,full){
 const Y=M(g.Y), U=bits(g.U),T=bits({L:full?"ahbcdk":g.T5,tau:g.Ttau,cut:full?g.Tcut:["",g.Tcut[1]]});
 const base=g.base.map(M), A=frame(g,Y,base,U,-1), B=frame(g,Y,base.slice().reverse(),T,1);
 for(let i=0;i<12;i++)A[i]=A[i].filter(m=>B[6*Math.floor(i/6)+(6-i%6)%6].includes(m));
 A.push(...Array.from({length:6},(_,i)=>B[12+(6-i)%6]));
 A[9]=A[9].filter(m=>g.x3minus.map(M).includes(m));
 const W=full?U:T,a=(full?12:18)+1,b=a+3;
 if(pop(W.L)!==5)throw Error("wrong cap center");
 const pairs=[];
 for(const q of A[a])for(const r of A[b]){
  const d=A.slice();d[a]=[q];d[b]=[r];
  if(rec(d,adj))pairs.push([txt(q),txt(r),pop((q|r)&W.L)]);
 }
 return {row:g.row,full,capCenter:full?"U":"T",pairs};
}

const locks=[
 {P:"ahbck",tau:"bc",sigma:"bh",E:["ab","hk"],nearX:[["h","ac","hc","ck"],["h","hb"]],nearY:[["bc"],["ah"]],G:"ahbck",chord:"ac"},
 {P:"hbcdk",tau:"bc",sigma:"ch",E:["cd","hk"],nearX:[["h","hb","bd","bk"],["h","hc"]],nearY:[["bc"],["hd"]],G:"hcbkd",chord:"bd"},
 {P:"ahbck",tau:"bc",sigma:"ch",E:["ac","hk"],nearX:[["h","ab","hb","bk"],["h","hc"]],nearY:[["bc"],["ah"]],G:"ahcbk",chord:"ab"},
];
function* perms(s){if(!s.length)yield "";else for(const h of s)for(const u of perms(s.replace(h,"")))yield h+u;}
for(const [j,z] of locks.entries()){
 const P=[...z.P], pairs=P.flatMap((a,i)=>P.slice(i+1).map(b=>a+b));
 const allowed=pairs.filter(w=>{
  const [a,b]=w;
  if(z.E.map(M).includes(M(w)))return false;
  if(!w.includes("h")&&z.tau.includes(a)!==z.tau.includes(b)&&!z.nearX.flat().some(v=>sub(M(w),M(v))))return false;
  if(!w.includes("k")&&z.sigma.includes(a)!==z.sigma.includes(b)&&!z.nearY.flat().some(v=>sub(M(w),M(v))))return false;
  return true;
 });
 const eligible=[];
 for(const w of perms(z.P.slice(1))){
  if(w[0]>w[3])continue;
  const a=z.P[0]+w,cycle=[...a].map((h,i)=>M(h+a[(i+1)%5]));
  if(cycle.every(q=>allowed.map(M).includes(q)))eligible.push({a,cycle});
 }
 if(eligible.length!==1||eligible[0].a!==z.G||
  JSON.stringify(allowed.filter(w=>!eligible[0].cycle.includes(M(w))))!==JSON.stringify([z.chord]))
  throw Error("unexpected U robust upper graph "+j);
 if(!allowed.every(w=>data[j].G_Y.map(M).includes(M(w)))||
    !pairs.filter(w=>!eligible[0].cycle.includes(M(w))).every(w=>data[j].allowed.map(M).includes(M(w))))
  throw Error("reflected graph transfer "+j);
}
const out=data.map(g=>trace(g,false));
const expected=[
 {row:1,full:false,capCenter:"T",pairs:[["dk","ah",4]]},
 {row:2,full:false,capCenter:"T",pairs:[["ak","hd",4]]},
 {row:5,full:false,capCenter:"T",pairs:[["dk","ah",4]]}
];
console.log(JSON.stringify(out));
if(JSON.stringify(expected)!==JSON.stringify(out))throw Error("unexpected mixed three-row outer replay");
