// Independent finite checks for a four-row ternary pencil; run with node or in a JS console.
const mod = (x,n) => ((x%n)+n)%n;
function gcd(a,b) { return b ? gcd(b,a%b) : a; }
function check(ok,msg) { if(!ok) throw Error(msg); }
const C = (j,n) => { const q=mod(j,n); return 3*q>=n && 3*q<=2*n; };
const tags=[[1,0],[0,1],[1,1],[1,-1]], D=[0,1,2];
const shifts=D.flatMap(a=>D.map(b=>[a,b]));
const ev=([a,b],[x,y])=>mod(a*x+b*y,3);
let fibers=0, normalized=0, rootcosets=0, candidates=0, pass120=0, pass180=0, intervalChecks=0;
for(let m=0; m<4; ++m) {
 const R=[0,1,2,3].filter(i=>i!==m);
 for(const a of D) for(const b of D) for(const c of D) {
  const h=[a,b,c], hits=shifts.map(k=>R.reduce((z,i,j)=>z+(mod(h[j]+ev(k,tags[i]),3)===0),0));
  const q=hits.indexOf(3);
  for(const d of D) {
   const nfree=shifts.filter((k,j)=>ev(k,tags[m])===d && hits[j]===0).length;
   check(nfree === (q<0?1:ev(shifts[q],tags[m])===d?2:0),'fiber');
   ++fibers;
  }
 }
}
for(let n=2;n<=40;n++) if(n%3) for(let x=0;x<n;++x) for(let y=0;y<n;++y) {
 let all=false, omitAndOne=false;
 for(const [a,b] of shifts) {
  const good=C(3*x+n*(a+b),3*n) && C(3*y+n*(a-b),3*n);
  all ||= good && a!==0 && b!==0;
  omitAndOne ||= good && (a!==0 || b!==0);
 }
 check(all === (C(x,n)!==C(y,n)),'all-four ready');
 check(omitAndOne === !(C(x,n)&&C(y,n)),'at least one held ready');
 ++normalized;
}
for(let t=2;t<=180;t++) for(const a of D) {
 // All roots of the source-grid value a/3 have the form (a+3h)/(3t).
 check(Array.from({length:t},(_,j)=>C(a+3*j,3*t)).some(Boolean),'root coset');
 ++rootcosets;
}
for(let n=2;n<=180;n++) if(n%3){
 const mask=Array.from({length:n},(_,k)=>C(k,n));
 const b=mask.filter(Boolean).length;
 check(b===Math.round(n/3),'block length');
 for(let h=0;h<n;h++) {
  const overlap=mask.reduce((z,m,k)=>z+(m&&mask[mod(k-h,n)]),0);
  check(overlap===Math.max(0,b-Math.min(h,n-h)),'block overlap');
  ++intervalChecks;
 }
 for(let s=0;s<n;s++) if(gcd(s,n)===1) for(let t=0;t<n;t++){
  ++candidates;
  let ok=true;
  for(let k=0;k<n;k++){
   const h=t*k%n, l=s*k%n;
   if((h===0 && mask[k]!==mask[l]) || (mask[h] && !(mask[k]&&mask[l]))) { ok=false; break; }
  }
  const sign=x=>x===1||x===n-1;
  check(ok===(sign(s)&&(t===0||sign(t))),'iff');
  if(ok){++pass180; if(n<=120)++pass120;}
 }
}
const counts={fibers,normalized,rootcosets,intervalChecks,candidates,pass120,pass180};
console.log(counts);
