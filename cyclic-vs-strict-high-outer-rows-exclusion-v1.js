// Dependency-free ES2022. Four negative-phase necessary words in the reflected P->X chart.
const hues=[..."ahbcdk"];
const B=h=>1<<hues.indexOf(h), M=w=>[...w].reduce((n,h)=>n|B(h),0);
const txt=n=>hues.filter(h=>n&B(h)).join(""), pop=n=>txt(n).length;
const sub=(a,b)=>!(a&~b), role=(m,h)=>m&B(h)?1:-1;
const words=Array.from({length:63},(_,i)=>i+1).filter(m=>pop(m)<=3);
const data=[
 {row:1,Y:"abcdk",missingY:"h",G_Y:["ad","bd","bc","ck","ak"],A_Y:["ab","cd","dk","ac","bk"],
  G_X:["ab","bc","hc","hk","ak"],A_X:["hb","bk","ck"],isolate:"a",
  rho:"ak",base:["","ab"],U:{L:"ahbcd",tau:"ab",cut:["","bc"]},
  T5:"hbcdk",Ttau:"hk",Tcut:["ak","hc"],x3minus:["d","ad"]},
 {row:4,Y:"ahcdk",missingY:"b",G_Y:["ah","hd","cd","ck","ak"],A_Y:["hc","ad","dk","ac","hk"],
  G_X:["ab","bk","ck","hc","ah"],A_X:["hb","ak","hk"],isolate:"c",
  rho:"ck",base:["","hc"],U:{L:"ahbcd",tau:"hc",cut:["","ah"]},
  T5:"ahbdk",Ttau:"bk",Tcut:["ck","ab"],x3minus:["d","cd"]},
];
const SX=M("ahbck");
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
 const AY=g.A_Y.map(M),AX=g.A_X.map(M),GY=g.G_Y.map(M),GX=g.G_X.map(M),rho=M(g.rho),iso=B(g.isolate);
 const n=63^H.L,shared=Y&SX,keepRole=(m,R,s,W)=>[...txt(m&W)].every(h=>role(R,h)===s);
 const k=t===1?1:0;
 const a=[
 ...Array.from({length:6},()=>words.filter(m=>m&B(g.missingY)||AY.includes(m))),
 ...Array.from({length:6},()=>words.filter(m=>m&B("d")||pop(m)===3||AX.includes(m))),
 ...Array.from({length:6},()=>words.filter(m=>m&n||pop(m)>=2))
 ];
 const f=(i,p)=>a[i]=a[i].filter(p);
 f(0,m=>sub(m,SX)&&fit(m,GX)&&(base[k]?m===base[k]:(m&B(g.missingY))||AY.includes(m)&&sub(m&base[1-k],iso)));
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
const out=data.flatMap(g=>[false,true].map(b=>trace(g,b)));
const exp=[
 {row:1,full:false,capCenter:"T",pairs:[["hc","bd",4]]},
 {row:1,full:true,capCenter:"U",pairs:[["hc","bd",4]]},
 {row:4,full:false,capCenter:"T",pairs:[["ab","hd",4]]},
 {row:4,full:true,capCenter:"U",pairs:[["ab","hd",4]]},
];
console.log(JSON.stringify(out));
if(JSON.stringify(out)!==JSON.stringify(exp))throw Error("unexpected negative-phase four-ring witness");
