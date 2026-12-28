'use strict';
function auditOdd(p1,p2) {
 const check=(x,msg)=>{if(!x)throw Error(msg)}, mod=(x,n)=>((x%n)+n)%n;
 const tags=['1/0/0','1/1/1','1/1/2','1/2/0','2/1/0','1/5/0'];
 const maps=new Map;
 const digits='0123456789abcdefghijklmnopqrstuvwxyz';
 function unpack(w,n){check([...w].every(z=>digits.includes(z)),'syntax');let v=[...w].reduce((t,c)=>36n*t+BigInt(digits.indexOf(c)),0n).toString(3);check(v.length<=n,'length');return [...v.padStart(n,'0')].map(Number)}
 for(let f of [...p1.families,...p2.families]){let tag=f.type.join('/');check(tags.includes(tag)&&!maps.has(tag),'repeated family');let tab=new Map;maps.set(tag,tab);for(let [a,d,packet] of f.seeds){let key=`${a}/${d}`;check(!tab.has(key),'repeated packet'); const arr=packet.split('.').map(w=>unpack(w,a+d));check(arr.length===16,'packed shape');tab.set(key,arr)}}
 let tests=0,edges=0,zeroTests=0,zeroEdges=0,install=0,columnChecks=0;
 function checkFrame(fam,a,d,ga,gd,r,b) {
  let [T,j,h]=fam.split('/').map(Number), sum=(v)=>v.reduce((x,y)=>x+y,0);
  // Select a native sequence with both neutral gains available and a last twisted gain.
  let bits=null;for(let z=0;z<(1<<r);z++){let tmp=Array.from({length:r},(_,k)=>1+((z>>k)&1));if(mod(sum(tmp),3)===b){bits=tmp;break}}if(!bits){check(r===1&&b===0,'gain missing');return}
  let sign=bits[r-1]===2?-1:1;let tab=maps.get([T,j,mod(sign*h,3)].join('/')), raw=tab.get(`${a}/${d}`);check(!!raw,'missing parameter');let n=a+d, nn=n+6*(ga+gd), ss=a+6*ga, R= Math.max(T,j);
  let cuts=[...(gd?[[12,gd]]:[]),...(ga?[[d+12,ga]]:[])]; const map=[];
  for(let i=0;i<n;i++){for(let [c,k]of cuts)if(i===c)for(let l=0;l<k;l++)for(let g=c-6;g<c;g++)map.push(g);map.push(i)}check(map.length===nn,'width');
  if(fam!=='1/5/0')for(let t=10;t<n;t++)check(raw[0][t]===raw[0][t-6],'base period');
  let A=[],B=[],top,gain=0;
  for(let k=0;k<r;k++){
   let ix=k===r-1?2:mod(sign*bits[k],3)-1,side=ix===2?a:0,g=ix===1?2:1;
   let head=raw[0],end=head.map((_,t)=>mod(head[(t+side)%n]+g,3)),o=1+ix*5;
   let rows=[head,raw[o],raw[o+1],end,raw[o+2],raw[o+3],raw[o+4]];
   // Finite seam equality for every attempted insertion; no point estimates.
   if(fam!=='1/5/0')for(let c of [...(d>=13?[12]:[]),...(a>=13?[d+12]:[])])for(let rr of rows)for(let z=1;z<=R;z++){check(rr[c-z]===rr[c-6-z],'local repeated context');columnChecks++}
   let actual=rows.map(row=>map.map(v=>mod(sign*row[v]+gain,3)));for(let t=0;t<nn;t++){if(top)check(top[t]===actual[0][t],'neutral join');let delta=(ix===2?ss:0);check(actual[3][t]===mod(actual[0][(t+delta)%nn]+bits[k],3),'top/cut/shift')}
   A.push(...actual.slice(0,3));B.push(...actual.slice(4));top=actual[3];gain=mod(gain+bits[k],3)
  }
  // Real octuple: T row and its two genuine neighbors, D successor, with last seam.
  let l=A.length;for(let k=0;k<l;k++)for(let t=0;t<nn;t++){let at=(offset)=>mod(k+1<l?A[k+1][mod(t+offset,nn)]:A[0][mod(t+offset+ss,nn)]+b,3);
   check(A[k][t]!==at(0),'D');check(B[k][t]!==B[k][(t+T)%nn],'T');
   check(B[k][t]!==A[k][t]&&B[k][t]!==mod(at(j)+h,3),'actual spokes');edges+=4}
  tests++;
 }
 for(let fam of tags){let special=fam==='1/5/0';let want=0;
  for(let a=0;a<=(special?12:18);a++)for(let d=1;d<=(special?13:18);d++){let n=a+d;if(special?n!==13:(n<5||n%2!==1||n%3===0))continue;want++;
   for(let [ga,gd] of [[0,0],...(special?[]:[...(a>=13?[[3,0]]:[]),...(d>=13?[[0,2]]:[]),...(a>=13&&d>=13?[[2,5]]:[])])])for(let r of [1,2,3])for(let b=0;b<3;b++)checkFrame(fam,a,d,ga,gd,r,b);
  }check(maps.get(fam).size===want,'type completeness');install+=want
 }
 // Zero free slope: materialize genuine adjacent-column duplicates and both seam directions.
 let ztab=new Map;for(let [n,k,s,b,rows]of p2.zero){let key=[n,k,s,b].join('/');check(!ztab.has(key),'duplicate zero');ztab.set(key,rows)}
 for(let n of [5,7])for(let k of [3,4,5])for(let s=0;s<n;s++)for(let b=0;b<3;b++){if(k===3&&!b)continue;let ar=ztab.get([n,k,s,b].join('/'));check(ar&&ar.length===k+1,'zero shape');let base=ar.map(w=>[...w].map(Number));check(base.every(w=>w.length===n&&w.every(c=>[0,1,2].includes(c))),'zero words');if(n===7)check(base[0].every((v,t)=>v===(t===0?2:(t-1)%2)),'zero base');
  let d=n-s, left=d-1,right=d===n?0:s-1;
  // Site 0 and d are defects; for d=n there is one marked site.
  for(let [x,y]of [[0,0],...(n===7&&left>=2?[[3,0]]:[]),...(n===7&&right>=2?[[0,4]]:[]),...(n===7&&left>=2&&right>=2?[[2,3]]:[])])for(let rt of [0,3]){
   let map=[];for(let t=0;t<n;t++){map.push(t);if(t===2)for(let z=0;z<x;z++)map.push(1,2);if(d<n&&t===d+2)for(let z=0;z<y;z++)map.push(d+1,d+2)}
   let n2=map.length,snew=s+2*y;let A=base.map(w=>map.map(t=>w[t]));let walk=[A[0]];for(let zz=0;zz<rt;zz++)walk.push(A[1],A[0]);walk.push(...A.slice(1));
   for(let t=0;t<n2;t++)check(walk[k+rt*2][t]===mod(walk[0][(t+snew)%n2]+b,3),'zero seam');
   for(let t=0;t<n2;t++){let prev;for(let row of walk){let v=row[t],w=row[(t+1)%n2],c=3-v-w;check(v!==w&&c!==v&&c!==w&&[0,1,2].includes(c),'zero true T and cross');if(prev!==undefined){check(c!==prev,'zero true D');zeroEdges++}prev=c;zeroEdges+=3}}
   zeroTests++
  }
 }
 check(ztab.size===96,'total zero');return {install,tests,edges,zeroTests,zeroEdges,columnChecks}
}
if(typeof module==='object'&&require.main===module){const f=require('fs');console.log(auditOdd(...process.argv.slice(2).map(x=>JSON.parse(f.readFileSync(x,'utf8')))));}
