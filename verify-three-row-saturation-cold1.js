"use strict";
// Independent finite regression for the three-row/signed two-row theorem.
// Run: node verify-three-row-saturation-cold1.js
// Integers only. All loops are exhaustive within the displayed ranges.
function test() {
  const mod=(a,n)=>((a%n)+n)%n, gcd=(a,b)=>b?gcd(b,a%b):a;
  const check=(v,msg)=>{if(!v) throw Error(msg);};
  const central=(a,n)=>{a=mod(a,n);return 3*a>=n && 3*a<=2*n;};
  const verts=[[1,0],[0,1],[1,1],[1,-1]];
  const dual=[]; for(let x=0;x<3;x++)for(let y=0;y<3;y++)dual.push([x,y]);
  const ev=(d,v)=>mod(d[0]*v[0]+d[1]*v[1],3);
  let triangle=0, pencil=0, concurrency=0, rootCases=0, shiftCases=0, intervalCases=0;
  for(let omit=0;omit<4;omit++) {
    let R=verts.filter((v,j)=>j!==omit);
    for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
      const h=[a,b,c];
      const bad=d=>R.reduce((u,v,j)=>u+(mod(h[j]+ev(d,v),3)===0?1:0),0);
      const q=dual.find(d=>bad(d)===3);
      for(let g=0;g<3;g++){
        const f=dual.filter(d=>ev(d,verts[omit])===g);
        const n=f.filter(d=>bad(d)===0).length;
        if(q){check(n===(ev(q,verts[omit])===g?2:0),"concurrent fourth fiber");pencil++;}
        else{check(n===1,"nonconcurrent fourth fiber");triangle++;}
        if(!omit)concurrency++;
      }
    }
  }
  for(let t=2;t<=160;t++)for(let h=0;h<3;h++){
    // Roots are (h+3j)/(3t) in the circle.
    let hit=false;for(let j=0;j<t;j++) if(central(h+3*j,3*t)) hit=true;
    check(hit,"coset of roots");rootCases++;
  }
  for(let n=2;n<=60;n++) if(n%3) for(let a=0;a<n;a++)for(let b=0;b<n;b++){
    let canFour=false,canThree=false;
    for(const d of dual) {
      if(!central(3*a+n*ev(d,verts[2]),3*n) || !central(3*b+n*ev(d,verts[3]),3*n))continue;
      if(d[0] && d[1])canFour=true;
      if(d[0] || d[1])canThree=true;
    }
    check(canFour===(central(a,n)!==central(b,n)),"all four live");
    check(canThree===!(central(a,n)&&central(b,n)),"omitted both live and at least one held live");
    shiftCases++;
  }
  let tested=0,accepted=0,accepted120=0;
  for(let n=2;n<=180;n++)if(n%3){
    const C=Array.from({length:n},(_,j)=>central(j,n)), b=C.filter(Boolean).length;
    for(let h=0;h<n;h++){
      let overlap=0;for(let k=0;k<n;k++) if(C[k]&&C[mod(k-h,n)])overlap++;
      check(overlap===Math.max(0,b-Math.min(h,n-h)),"interval overlap");intervalCases++;
    }
    for(let s=1;s<n;s++)if(gcd(n,s)===1)for(let t=0;t<n;t++){
      let ok=true;
      for(let k=0;k<n;k++){
        const sk=(s*k)%n, tk=(t*k)%n;
        if((!tk && C[k]!==C[sk]) || (C[tk] && (!C[k] || !C[sk]))){ok=false;break;}
      }
      tested++; if(ok){accepted++;if(n<=120)accepted120++;}
      check(ok===((s===1 || s===n-1) && (t===0 || t===1 || t===n-1)),"residue classification");
    }
  }
  return {triangle,pencil,oneOmittedRowFiberTests:concurrency,rootCases,shiftCases,intervalCases,tested,accepted,accepted120};
}
console.log(JSON.stringify(test()));
