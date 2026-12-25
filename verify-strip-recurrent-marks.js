// Dependency-free Node.js or modern JavaScript. Tiny, exhaustive labeled transfer fixtures.
// This enumerates combinatorial windows; it does not certify the geometry of arbitrary input.
function strip({k,w,R,templates,t}){
 if(!Number.isInteger(k)||k<2||!Number.isInteger(w)||w<1||!Number.isInteger(R)||R<1||!Number.isInteger(t)||t<0||t>=w)throw Error("input");
 for(const [a,j,b] of templates)if(![a,j,b].every(Number.isInteger)||a<0||a>=w||b<0||b>=w||Math.abs(j)>R||(a===b&&j===0))throw Error("template");
 function geometry(n){
  let keys=new Set(); for(let c=0;c<n;c++)for(const [a,j,b] of templates){
   if(c+j<0||c+j>=n)continue;
   let u=w*c+a,v=w*(c+j)+b;if(u>v)[u,v]=[v,u];keys.add(u+":"+v);
  }
  return [...keys].map(key=>key.split(":").map(Number));
 }
 function words(n,visit){
  const N=n*w, edges=geometry(n), prior=Array.from({length:N},()=>[]),x=new Array(N);
  for(const [u,v] of edges)prior[v].push(u);
  function run(i){if(i===N){visit(x);return;} outer:for(let a=0;a<k;a++){
   for(const u of prior[i])if(x[u]===a)continue outer; x[i]=a;run(i+1);
  }}
  run(0);
 }
 let ids=new Map(),out=[],inc=[],edges=[];
 words(2*R,x=>{ids.set(x.join("."),out.length);out.push([]);inc.push([]);});
 const near=geometry(2*R+1), root=R*w+t,
 ns=near.flatMap(([a,b])=>a===root?[b]:b===root?[a]:[]),key=x=>x.join(".");
 words(2*R+1,x=>{
  const a=ids.get(key(x.slice(0,2*R*w))),b=ids.get(key(x.slice(w)));
  if(a===undefined||b===undefined)throw Error("state");
  const I=Number(new Set([x[root],...ns.map(j=>x[j])]).size<k),i=edges.length;
  edges.push({a,b,I});out[a].push(i);inc[b].push(i);
 });
 const n=out.length,seen=new Set(),order=[];
 // Iterative Kosaraju; keep all states, including those with no transitions.
 for(let r=0;r<n;r++)if(!seen.has(r)){let st=[[r,0]];seen.add(r);
  while(st.length){let top=st[st.length-1],u=top[0];
   if(top[1]===out[u].length){order.push(u);st.pop();continue;}
   const v=edges[out[u][top[1]++]].b;if(!seen.has(v)){seen.add(v);st.push([v,0]);}
  }
 }
 let C=new Int32Array(n).fill(-1),q=0;
 for(const r of order.reverse())if(C[r]===-1){C[r]=q;let st=[r];while(st.length){let v=st.pop();
  for(const e of inc[v]){let u=edges[e].a;if(C[u]===-1){C[u]=q;st.push(u);}}
 }q++;}
 const internal=edges.filter(e=>e.I&&C[e.a]===C[e.b]),marks=edges.filter(e=>e.I).length;
 let ret={states:n,windows:edges.length,edgesInWindow:near.length,degree:ns.length,marked:marks,recurrentMarked:internal.length,SCCs:q};
 if(internal.length){
  let e=internal[0],dist=new Int32Array(n).fill(-1),todo=[e.b];dist[e.b]=0;
  for(let i=0;i<todo.length&&dist[e.a]<0;i++)for(const f of out[todo[i]]){let v=edges[f].b;if(dist[v]===-1){dist[v]=1+dist[todo[i]];todo.push(v);}}
  if(dist[e.a]<0)throw Error("return");ret.witnessPeriod=1+dist[e.a];return ret;
 }
 // Integral longest-mark potential; crossing at most n-1 SCCs suffices.
 let H=new Int32Array(n);
 for(let p=0;p<n;p++){let changed=false;
  for(const {a,b,I} of edges)if(H[b]<H[a]+I){H[b]=H[a]+I;changed=true;}
  if(!changed)break;if(p===n-1)throw Error("positive cycle");
 }
 for(const {a,b,I} of edges)if(H[b]-H[a]<I)throw Error("bad potential");
 ret.M=Array.from(H).reduce((a,b)=>Math.max(a,b),0);return ret;
}
function triangular(k){return {k,w:2,R:1,t:0,templates:[[0,1,0],[1,1,1],[0,0,1],[1,1,0]]};}
function domainwall(){
 let k=3,w=12,templates=[];
 for(let j=0;j<3;j++){
  let cur=x=>j*4+x, next=x=>((j+1)%3)*4+x, h=(j===2?1:0);
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)templates.push([cur(a),0,cur(b)]);
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b)templates.push([cur(a),h,next(b)]);
  for(let a=0;a<3;a++)if(a!==j&&a!==(j+1)%3)templates.push([cur(3),0,cur(a)]);
  templates.push([cur(3),h,next(3)]);
 }
 return {k,w,R:1,t:3,templates};
}
function run(){let ex={};for(const [s,arg] of [["tri3",triangular(3)],["tri4",triangular(4)],["abstract_wall3",domainwall()]])ex[s]=strip(arg);return ex;}
const result=run();
const expected={tri3:{states:6,windows:6,edgesInWindow:9,degree:4,marked:0,recurrentMarked:0,SCCs:2,M:0},tri4:{states:48,windows:192,edgesInWindow:9,degree:4,marked:48,recurrentMarked:48,SCCs:1,witnessPeriod:3},abstract_wall3:{states:42,windows:60,edgesInWindow:92,degree:3,marked:12,recurrentMarked:0,SCCs:42,M:1}};
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error("fixtures");console.log(JSON.stringify(result,null,2));
