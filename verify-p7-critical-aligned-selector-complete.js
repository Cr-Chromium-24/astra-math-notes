// Independent aligned critical p7 selector census, including all actual core
// and outsider orderings of the no-proper-path, no-actual-repeat cases.
const rep=[[0,1],[0,2],[0,3]];for(let a=1;a<=3;a++)for(let b=0;b<7;b++)rep.push([a,b]);
const mask=rep.map(v=>rep.reduce((m,f,k)=>[3,4].includes((v[0]*f[0]+v[1]*f[1])%7)?m|(1<<k):m,0));
const line=rep.map(([a,b])=>a===0?7:(b*[0,1,4,5][a])%7),trips=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(k>=3)trips.push([i,j,k]);
const paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
let panel=0,repeated=0,proper=0,remaining=0,categories={},orderings=0;
function perms(a){let out=[];function f(t,r){if(!r.length){out.push(t);return}for(let i=0;i<r.length;i++)f([...t,r[i]],[...r.slice(0,i),...r.slice(i+1)])}f([],a);return [...new Map(out.map(v=>[v.join(","),v])).values()]}
for(let a=0;a<24;a++)for(let b=a;b<24;b++)for(let c=b;c<24;c++)for(let d=0;d<24;d++)for(let e=d;e<24;e++){
 panel++;let M=[a,b,c,d,e],R=false;for(let i=0;i<3;i++)for(let j=i+1;j<5;j++)if(M[i]===M[j])R=true;
 if(R){repeated++;continue}
 if(trips.some(P=>mask[M[P[0]]]&mask[M[P[1]]]&mask[M[P[2]]])){proper++;continue}
 remaining++;
 let key=[new Set(M.map(x=>line[x])).size,new Set(M).size,!!(mask[a]&mask[b]&mask[c])].join(",");
 categories[key]=(categories[key]||0)+1;
 for(let core of perms([a,b,c]))for(let out of perms([d,e])){
  let V=[...core,...out];orderings++;
  if(!paths.some(([i,j,k])=>(line[V[i]]===line[V[j]]&&V[i]!==V[j]&&line[V[i]]!==line[V[k]])||(line[V[i]]===line[V[k]]&&V[i]!==V[k]&&line[V[i]]!==line[V[j]])))throw Error("uncovered ordering "+V);
 }
}
if(panel!==780000||repeated!==312456||proper!==464856||remaining!==2688||categories["2,5,false"]!==1680||categories["3,5,true"]!==1008||orderings!==32256)throw Error("census");
console.log(JSON.stringify({PASS:true,panel,repeated,proper,remaining,categories,orderings}));
