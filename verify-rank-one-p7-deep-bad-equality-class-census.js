// Exact class-selector census and positive d=3 bad-pair two-between template.
function ck(x,m){if(!x)throw Error(m)}
const paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
const counts={triangle:0,d2:0,d3:0,both:0,unlinked:0,unlinked41:0,unlinked221:0};
const inv=[0,1,4,5];
for(let n=0;n<3**5;n++){
 let C=Array.from({length:5},(_,i)=>Math.floor(n/3**i)%3+1);
 if(new Set(C).size===1)continue;
 let F=Array.from({length:5},()=>new Set);
 for(let [m,a,b]of paths){let aa=C[m]===C[a],bb=C[m]===C[b];if(aa!==bb){let z=aa?a:b;F[m].add(z);F[z].add(m)}}
 let tri=false;for(let i=0;i<5;i++)for(let j of F[i])for(let k of F[j])if(F[k].has(i))tri=true;
 if(tri){counts.triangle++;continue}
 let ds=new Set;for(let[m,a,b]of paths)if(C[a]===C[b]&&C[m]!==C[a]&&F[a].has(b)){let d=C[a]*inv[C[m]]%7;ds.add(Math.min(d,7-d));}
 if(ds.size===2)counts.both++;
 else if(ds.has(2))counts.d2++;
 else if(ds.has(3))counts.d3++;
 else{
  counts.unlinked++;
  ck(C[3]===C[4]&&new Set(C.slice(0,3)).size===2,"unlinked shape");
  let a=C[3],core=C.slice(0,3),rep=core.find(x=>core.filter(y=>y===x).length===2),one=core.find(x=>x!==rep);
  if(rep===a)counts.unlinked41++;
  else{ck(one!==a,"unlinked class mismatch");counts.unlinked221++;}
 }
}
ck(JSON.stringify(counts)===JSON.stringify({triangle:96,d2:27,d3:27,both:54,unlinked:36,unlinked41:18,unlinked221:18}),"census");
const M=[0,1,0,1,2,0,2];for(let k=0;k<7;k++)ck(M[k]!==M[(k+1)%7],"middle");
for(let s of[-1,0,1]){
 const L=M.map((m,k)=>[0,1,2].filter(c=>c!==m&&c!==M[(k+s+7)%7]));
 function f(i,prev,first){if(i===7)return prev!==first;return L[3*i%7].some(c=>c!==prev&&f(i+1,c,i?first:c))}
 ck(f(0,-1,-1),"leaf offset "+s);
}
console.log(JSON.stringify({PASS:true,counts,positiveOffsets:[-1,0,1]}));
