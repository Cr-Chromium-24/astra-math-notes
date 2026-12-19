"use strict";
// Axial units as in the geometric companion.
const P=[[0,0],[-3,2],[-2,-1],[-1,3],[3,-1],[-4,5],[-1,-4],[-4,-2],[-7,0],[-3,-5]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],norm=([x,y])=>x*x+x*y+y*y,rot=([x,y])=>[-y,x+y];
const D=[];let u=[3,-1],v=[2,1];for(let k=0;k<6;k++){D.push(u,v);u=rot(u);v=rot(v);}

function build(P,opts={}){let sz=0,C=[];const newV=()=>++sz;
const row=(...c)=>C.push(c),and=ls=>{let a=newV();for(let l of ls)row(-a,l);row(a,...ls.map(l=>-l));return a};
const x=P.map(()=>Array.from({length:6},newV)),jmat=P.map(()=>[]),Join=P.map(()=>[]),NB=P.map(()=>[]);
for(let i=0;i<P.length;i++){row(...x[i].map(q=>-q));for(let c=0;c<6;c++)for(let h=0;h<c;h++)row(x[i][c],x[i][h]);}
for(let h=0;h<6;h++)for(let i=0;i<P.length;i++)if(h>0)row(x[i][h],...P.slice(0,i).map((_,j)=>-x[j][h-1]));
for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){
 if(norm(sub(P[i],P[j]))!==7)continue;
 let J=Array.from({length:6},newV);Join[i][j]=Join[j][i]=J;NB[i].push(j);NB[j].push(i);
 for(let h=0;h<6;h++){row(-J[h],x[i][h]);row(-J[h],x[j][h]);}}
for(let i=0;i<P.length;i++)for(let j of NB[i])for(let k of NB[i])if(j<k)
 for(let h=0;h<6;h++)row(-Join[i][j][h],-Join[i][k][h],...(Join[j][k]?[Join[j][k][h]]:[]));
const normal=([x,y])=>[-x-2*y,2*x+y],axes=D.map(normal),test=axes.concat(axes.map((d,i)=>add(d,axes[(i+1)%12])));
function dot(a,b){return 2*a[0]*b[0]+a[0]*b[1]+a[1]*b[0]+2*a[1]*b[1];}
for(let i=0;i<P.length;i++){
 let U=NB[i],M=[...new Set(test.map(v=>U.reduce((n,j,k)=>n+(dot(v,sub(P[j],P[i]))>0?2**k:0),0)))];
 let ready=Array.from({length:M.length},()=>[]);for(let h=0;h<6;h++){const nj=U.map(j=>-and([x[j][h],-Join[i][j][h]]));
 let all=M.map((m,r)=>{let ok=and([x[i][h],...U.map((j,k)=>(m>>k&1)?nj[k]:-Join[i][j][h])]);ready[r].push(ok);return ok;});
 row(-x[i][h],...all);}
 for(let hs of ready)row(...hs);
}
return [C,sz];}

function Solve(clauses,N,maxconfl=50000){
 const assign=new Int8Array(N+1),lev=new Int32Array(N+1),why=new Int32Array(N+1).fill(-1),seen=new Int8Array(N+1);
 const watches=Array.from({length:2*N+2},()=>[]), trail=[],lims=[],act=new Float64Array(N+1),phase=new Int8Array(N+1).fill(-1);let read=0,inc=1,conf=0,dec=0;
 const wid=l=>Math.abs(l)*2+(l<0),value=l=>l>0?assign[l]:-assign[-l];
 const put=(l,reason)=>{let a=Math.abs(l),v=Math.sign(l);if(assign[a])return assign[a]===v;trail.push(l);assign[a]=v;lev[a]=lims.length;why[a]=reason;phase[a]=v;return true};
 function watch(c,id){if(c.length>=2){watches[wid(c[0])].push(id);watches[wid(c[1])].push(id)}}
 for(let i=0;i<clauses.length;i++){let c=clauses[i];if(!c.length||c.length===1&&!put(c[0],i))return ['unsat',conf,dec];watch(c,i);}
 function propagate(){while(read<trail.length){let l=-trail[read++],w=watches[wid(l)];
 for(let t=0;t<w.length;){let id=w[t],c=clauses[id];if(c[0]===l)[c[0],c[1]]=[c[1],c[0]];
 if(c[1]!==l)throw Error('stale');let h=c[0];if(value(h)===1){t++;continue;}let j=2;
 for(;j<c.length;j++)if(value(c[j])>=0)break;
 if(j<c.length){let q=c[j];c[j]=c[1];c[1]=q;w[t]=w[w.length-1];w.pop();watches[wid(q)].push(id);continue;}
 if(!put(h,id))return id;t++;
 }}return -1;}
 for(;;){let bad=propagate();
 if(bad>=0){
 if(!lims.length)return ['unsat',conf,dec];if(++conf>maxconfl)return ['timeout',conf,dec];
 let learn=[0],cnt=0,idx=trail.length-1,p=0,touched=[];
 do{let c=clauses[bad];for(let l of c){let v=Math.abs(l);if(v===Math.abs(p)||seen[v]||!lev[v])continue;seen[v]=1;touched.push(v);act[v]+=inc;if(lev[v]===lims.length)cnt++;else learn.push(l);}
 do{p=trail[idx--]}while(!seen[Math.abs(p)]);cnt--;bad=why[Math.abs(p)];}while(cnt>0);
 learn[0]=-p;
 for(let v of touched)seen[v]=0;
 let back=0,ix=1;for(let k=1;k<learn.length;k++)if(lev[Math.abs(learn[k])]>back){back=lev[Math.abs(learn[k])];ix=k;}
 if(learn.length>1)[learn[1],learn[ix]]=[learn[ix],learn[1]];
 for(let k=trail.length-1;k>=lims[back];k--){let v=Math.abs(trail[k]);assign[v]=0;why[v]=-1;}
 trail.length=lims[back];lims.length=back;read=trail.length;
 let id=clauses.length;clauses.push(learn);watch(learn,id);if(!put(learn[0],id))throw Error('back');
 inc*=1.05;if(inc>1e50){inc*=1e-50;for(let v=1;v<=N;v++)act[v]*=1e-50;}
 }else{let v=0,score=-Infinity;for(let a=1;a<=N;a++)if(!assign[a]&&act[a]>score){v=a;score=act[a];}
 if(!v)return ['sat',conf,dec];lims.push(trail.length);dec++;put(phase[v]*v,-1);}
 }
}

function rup(F,N,proof){for(let k=0;k<proof.length;k++){
 let A=new Int8Array(N+1),conflict=false;for(let l of proof[k]){let v=Math.abs(l),x=-Math.sign(l);if(A[v]&&A[v]!==x){conflict=true;break;}A[v]=x;}
 while(!conflict){let ch=false;for(let row of F){let n=0,u=0,ok=false;for(let l of row){let a=A[Math.abs(l)]*Math.sign(l);if(a===1){ok=true;break;}if(!a){n++;u=l;}}
 if(ok)continue;if(!n){conflict=true;break;}if(n===1){A[Math.abs(u)]=Math.sign(u);ch=true;}}
 if(!ch)break;}
 if(!conflict)throw Error("non-RUP "+k);F.push(proof[k]);}
 if(proof.at(-1).length)throw Error('missing contradiction');return true;}

const [cnf,num]=build(P),sz=cnf.length,base=cnf.map(row=>row.slice()),stats=Solve(cnf,num);
if(stats[0]!=="unsat"||!rup(base,num,[...cnf.slice(sz),[]]))throw Error("no verified proof");
console.log("RUP-verified motif:",num,sz,stats);
