'use strict';
function verify(p1,p2){
const need=(v,m)=>{if(!v)throw Error(m)},md=(x,n)=>((x%n)+n)%n,typs=[[1,0,0],[1,1,1],[1,1,2],[1,2,0],[2,1,0],[1,5,0]],seen=new Set;
let counts={families:0,compressed:0,order13:0,cylinders:0,coreEdges:0,extraPumpedEdges:0,pumpedChecks:0,seamEqualities:0,zeroRectangles:0,zeroEdges:0};
function decode(z,n){need(/^[0-9a-z]+$/.test(z),'invalid packed word');let x=0n;for(let ch of z)x=x*36n+BigInt(parseInt(ch,36));let row=new Array(n);for(let i=n-1;i>=0;i--){row[i]=Number(x%3n);x/=3n;}need(x===0n,'row too long');return row;}
function point(A,B,tau,j,h,s,g,pumped){let n=A[0].length;need(A.length===4&&B.length===3&&[...A,...B].every(x=>x.length===n),'bad panel');for(let t=0;t<n;t++){need(A[3][t]===md(A[0][md(t+s,n)]+g,3),'wrong end profile');for(let k=0;k<3;k++){need(A[k][t]!==A[k+1][t],'vertical self');need(B[k][t]!==B[k][md(t+tau,n)],'cyclic self');need(B[k][t]!==A[k][t]&&B[k][t]!==md(A[k+1][md(t+j,n)]+h,3),'cross');}}counts[pumped?'extraPumpedEdges':'coreEdges']+=12*n;}
function insert(row,c){return [...row.slice(0,c),...row.slice(c-6,c),...row.slice(c)];}
for(let f of [...p1.families,...p2.families]){let [tau,j,h]=f.type,idx=typs.findIndex(v=>v.join(',')===f.type.join(','));need(idx>=0&&!seen.has(idx),'bad family');seen.add(idx);counts.families++;let keys=new Set;
for(let [a,d,sig]of f.seeds){let key=a+','+d,n=a+d;need(!keys.has(key),'duplicate');keys.add(key);if(idx===5){need(n===13&&a>=0&&a<13,'special');counts.order13++;}else{need(a>=0&&a<=18&&d>=1&&d<=18&&n>=5&&n%2===1&&n%3!==0,'length');counts.compressed++;}
let flats=sig.split('.').map(w=>decode(w,n));need(flats.length===16,'packet width');let U=flats[0],cuts=idx===5?[]:[...(d>=13?[12]:[]),...(a>=13?[d+12]:[])];if(idx!==5)for(let t=4;t+6<n;t++)need(U[t]===U[t+6],'base period six away from defect');
for(let i=0;i<3;i++){let off=1+5*i,g=i===1?2:1,s=i===2?a:0,E=U.map((_,t)=>(U[(t+s)%n]+g)%3),A=[U,flats[off],flats[off+1],E],B=flats.slice(off+2,off+5);point(A,B,tau,j,h,s,g,false);counts.cylinders++;
for(let c of cuts)for(let k=1;k<=Math.max(tau,j);k++)for(let row of [...A,...B]){need(row[c-k]===row[c-k-6],'directed cutoff mismatch');counts.seamEqualities++;}
if(idx!==5){for(let [pa,pd]of [[1,0],[0,1],[1,1],[2,2]]){if(pa&&a<13||pd&&d<13)continue;let all=[...A,...B];for(let z=0;z<pa;z++)all=all.map(r=>insert(r,d+12));for(let z=0;z<pd;z++)all=all.map(r=>insert(r,12));point(all.slice(0,4),all.slice(4),tau,j,h,i===2?s+6*pa:0,g,true);counts.pumpedChecks++;}}}}
if(idx===5){need(keys.size===13,'missing order13');for(let a=0;a<13;a++)need(keys.has(a+','+(13-a)),'special keys');}else{for(let a=0;a<=18;a++)for(let d=1;d<=18;d++){let n=a+d;if(n>=5&&n%2===1&&n%3!==0)need(keys.has(a+','+d),'missing arbitrary-order seed');}need(keys.size===113,'base size');}}
need(seen.size===6,'families missing');
let got=new Set;for(let [N,K,s,b,R]of p2.zero){let key=[N,K,s,b].join(',');need(!got.has(key),'zero repeat');got.add(key);need([5,7].includes(N)&&[3,4,5].includes(K)&&s>=0&&s<N&&b>=0&&b<3&&(K!==3||b!==0),'zero type');let A=R.map(w=>[...w].map(Number));need(A.length===K+1&&R.every(w=>w.length===N&&/^[012]+$/.test(w)),'zero rows');if(N===7)for(let t=0;t<N;t++)need(A[0][t]===(t===0?2:(t-1)%2),'zero flag');let last;
for(let l=0;l<=K;l++){let B=[];for(let t=0;t<N;t++){let v=A[l][t],w=A[l][(t+1)%N];need(v!==w,'zero T');B[t]=3-v-w;need(B[t]!==v&&B[t]!==w,'zero cross');counts.zeroEdges+=3;if(last){need(B[t]!==last[t],'zero D');counts.zeroEdges++;}}last=B;}for(let t=0;t<N;t++)need(A[K][t]===(A[0][(t+s)%N]+b)%3,'zero seam');counts.zeroRectangles++;}
need(got.size===96,'zero coverage');return counts;
}
if(typeof module==='object'&&require.main===module){const fs=require('fs');console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2]||"four-infinite-odd-cylinders-1.json","utf8")),JSON.parse(fs.readFileSync(process.argv[3]||"four-infinite-odd-cylinders-2.json","utf8")))));}
