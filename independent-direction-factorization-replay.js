// Independent exact replay: use powers in the biquadratic integer ring,
// not the submitted trace recurrence. u=i sqrt(143), v=i sqrt(3).
const N=76,U=-143n,V=-3n,zero=[0n,0n,0n,0n],one=[1n,0n,0n,0n];
function add(a,b){return a.map((x,j)=>x+b[j]);}
function neg(a){return a.map(x=>-x);}
function scale(a,c){return a.map(x=>x*c);}
function mul(a,b){const c=zero.slice();for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  let x=a[i]*b[j]; if((i&j)&1)x*=U;if((i&j)&2)x*=V;c[i^j]+=x;
}return c;}
function eq(a,b){return a.every((x,j)=>x===b[j]);}
function conj(a){return [a[0],-a[1],-a[2],a[3]];}
function key(a){const p=a.join(','),q=neg(a).join(',');return p<q?p:q;}
const t=[one],hz=[1n,1n,0n,0n],hv=[1n,0n,1n,0n];
for(let k=1;k<=N;k++)t.push(mul(t[k-1],hz));
const h=[one,hv,mul(hv,hv)];
const den=4n*12n**BigInt(N),s=[null],seen=new Set();
for(let k=1;k<=N;k++){const row=[];
for(let j=0;j<3;j++){
  // all vectors represented over one common denominator
  const a=scale(mul(t[k],h[j]),den/(12n**BigInt(k)*2n**BigInt(j)));
  if(!eq(mul(a,conj(a)),scale(one,den*den)))throw Error('norm');
  const tag=key(a);if(seen.has(tag))throw Error('axis collision');seen.add(tag);row.push(a);
}
if(!eq(add(row[1],neg(row[0])),row[2]))throw Error('ladder third axis');
s.push(row);
}
let upper=0n,aps=0,identities=0,negatives=0;
const pp=[null],qq=[null];
for(let d=1;d<=37;d++){
  const q=6n**BigInt(d),fac=2n**BigInt(d-1),a=t[d][0];
  if(a%fac!==0n)throw Error('nonintegral trace');
  const p=a/fac,l=p<0n?-p:p;
  if((p%6n+6n)%6n!==1n||p===0n||l>2n*q||q%6n!==0n||l%2n!==1n||l%3n===0n)throw Error('trace sign/parity');
  if(p<0n)negatives++;
  pp.push(p);qq.push(q);
}
for(let lo=1;lo<=N;lo++)for(let hi=lo+2;hi<=N;hi+=2){
  const mid=(lo+hi)/2,d=(hi-lo)/2,p=pp[d],q=qq[d],abs=p<0n?-p:p;
  for(let j=0;j<3;j++){
    const endpoint=scale(add(s[lo][j],s[hi][j]),q);
    if(!eq(endpoint,scale(s[mid][j],p)))throw Error('AP vector identity');
    identities++;
  }
  aps++;upper+=3n*(2n*q+abs)+2n*(2n*q+abs)+6n;
}
// A triangle pair extends a column coloring (L_i,R_i) uniquely:
// enumerate six initial columns, check all ladder endpoints through length 30.
let ladderChecks=0;
for(let l0=0;l0<3;l0++)for(let r0=0;r0<3;r0++)if(l0!==r0){
  let l=l0,r=r0;
  for(let n=1;n<=30;n++){
    const next=[];
    for(let lp=0;lp<3;lp++)for(let rp=0;rp<3;rp++)
      if(new Set([l,lp,r]).size===3&&new Set([lp,r,rp]).size===3)
        next.push([lp,rp]);
    if(next.length!==1)throw Error('ladder extension');
    [l,r]=next[0];
    if((l===l0)!==(n%3===0))throw Error('ladder endpoint');
    ladderChecks++;
  }
}
if(seen.size!==228||aps!==1406||identities!==4218||upper!==2305943967880912809184092797486n||ladderChecks!==180)throw Error('totals');
const result={axes:seen.size,aps,identities,negativeTraceGaps:negatives,ladderChecks,upper:upper.toString()};
console.log(result);
