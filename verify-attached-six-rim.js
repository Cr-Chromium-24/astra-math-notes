'use strict';
// Exact endpoint check for attached-six-rim-exclusion.md. No inputs or dependencies.
function check(condition,what){ if(!condition) throw Error(what); }
const I=[0,1,2,3,4,5], n=i=>(i+60)%6, at=(a,i)=>a[n(i)];
const bit=i=>1<<n(i), set=(...xs)=>xs.reduce((m,i)=>m|bit(i),0);
const singleton=m=>m && !(m&(m-1)) ? m : 0;
const code=x=>'AMB'.indexOf(x);

const words=[];
function visit(s){
  if(s.length<6){ for(const a of 'AMB') visit(s+a); return; }
  for(const i of I){
    if(code(s[i])===1+code(at(s,i+1)))return;
    if(Math.abs(code(s[i])-code(at(s,i+3)))===2)return;
  }
  words.push(s);
}
visit('');
check(words.length===42,'word count');

// A bit mask of 1,2,4 represents zero, interior, sixty respectively.
function thresholds(w,z){
  const T=I.map(()=>7);
  for(const i of I){
    if(w[i]==='B')T[n(i-1)]&=1;
    if(w[i]==='A')T[n(i+2)]&=6;
    if(z[i]==='A')T[n(i+2)]&=4;
    if(z[i]==='B')T[n(i-1)]&=3;
  }
  return T;
}

function rows(w,z,E,banW,banZ,banX,early){
  const x=early?w:z, R=[];
  for(const i of I){
    const right=bit(i+2+code(w[i])), left=bit(i+1+code(at(z,i-1)));
    const masks=[
      set(i+1,i+2,i+3)    & ~(right|bit(i+code(at(x,i-2)))  |banZ[i]),
      set(i+1,i+2,i+3,i+4)& ~(right|bit(i+1+code(at(x,i-1)))),
      set(i+1,i+2,i+3,i+4)& ~(left |bit(i+2+code(x[i]))),
      set(i+2,i+3,i+4)    & ~(left |bit(i+3+code(at(x,i+1)))|banW[i])
    ];
    if(early){
      masks[0]&=at(E,i-1); masks[1]&=~at(banX,i-1); masks[3]&=~banX[i];
    }else{
      masks[0]&=~at(banX,i-1); masks[2]&=~banX[i]; masks[3]&=at(E,i+1);
    }
    const possible=[];
    function extend(a){
      const k=a.length;
      if(k===4){ possible.push(a); return; }
      for(let m=masks[k];m;m&=m-1){
        const symbol=m&-m;
        if(k && a[k-1]===symbol)continue;
        extend(a.concat(symbol));
      }
    }
    extend([]);
    if(!possible.length)return false;
    R.push(possible);
  }
  // Equal unit summands in two consecutive rows.
  function edge(a,b){return a[1]!==b[0] && a[2]!==b[1] && a[3]!==b[2];}
  const start=I.reduce((a,i)=>R[i].length<R[a].length?i:a,0);
  for(const first of R[start]){
    let reachable=[first];
    for(let k=1;k<6 && reachable.length;k++){
      reachable=at(R,start+k).filter(b=>reachable.some(a=>edge(a,b)));
    }
    if(reachable.some(last=>edge(last,first)))return true;
  }
  return false;
}

const counts=[0,0,0,0,0,0], S=[];
function screen(w,z){
  counts[0]++;
  const T=thresholds(w,z);
  if(T.includes(0)||T.every(t=>t===1)||T.every(t=>t===4))return;
  counts[1]++;
  for(const i of I){
    if(w[i]==='M' && at(w,i-1)==='M' && at(w,i+1)==='M' &&
       at(z,i-2)==='B' && at(z,i-1)==='B')return;
    if(z[i]==='M' && at(z,i-1)==='M' && at(z,i+1)==='M' &&
       at(w,i+1)==='A' && at(w,i+2)==='A')return;
  }
  counts[2]++;
  const E=I.map(i=>set(i+2,i+3) |
      ((at(T,i-1)&1)?bit(i+4):0) | ((at(T,i+1)&4)?bit(i+1):0));
  const banW=[],banZ=[];
  for(const i of I){
    const a=bit(i+1+code(at(w,i-1))), c=bit(i+2+code(z[i]));
    if(!(E[i]&~(a|c)))return;
    banW.push(singleton(E[i]&~a));
    banZ.push(singleton(E[i]&~c));
  }
  counts[3]++;
  const banX=I.map(i=>banW[i]|at(banZ,i+1));
  if(!rows(w,z,E,banW,banZ,banX,true))return;
  counts[4]++;
  if(!rows(w,z,E,banW,banZ,banX,false))return;
  counts[5]++;
  S.push([w,z]);
}
for(const w of words)for(const z of words)screen(w,z);
check(String(counts)==='1764,916,782,326,107,95','stage counts');

// Display the canonical representatives; reflection also interchanges the ends.
const reverse=s=>[...s].reverse().map(x=>x==='A'?'B':x==='B'?'A':'M').join('');
const rot=(s,i)=>s.slice(i)+s.slice(0,i);
function images([w,z]){
  const result=[];
  for(const [a,b] of [[w,z],[reverse(z),reverse(w)]]){
    for(const i of I)result.push(rot(a,i)+'/'+rot(b,i));
  }
  return result;
}
const canonical=new Map();
for(const pair of S){
  const r=images(pair).sort()[0];
  canonical.set(r,(canonical.get(r)||0)+1);
}
const allS=new Set(S.map(p=>p.join('/')));
for(const p of S)for(const q of images(p))check(allS.has(q),'symmetry closure');

// A fixed full primary gap forces M at this slot either everywhere or nowhere.
const M='MMMMMM', A='AAAAAA', B='BBBBBB';
function gaps(w,z){
  const T=thresholds(w,z);
  return I.filter(i=>T[i]===4 && at(T,i+1)===1);
}
function sameM(x,y,i){return (x[i]==='M')===(y[i]==='M');}
const P=S.filter(([w,z])=>gaps(w,z).every(i=>sameM(w,z,i)));

// Verify that all remaining cases are covered by the hand rules. For a fixed
// recurring pair, a word at one end must be compatible with the chosen other
// word and agree at every M flag frozen by that fixed pair.
function covered(w,z,current){
  const G=gaps(w,z);
  const early=current.filter(([x,y])=>y===z && G.every(i=>sameM(w,x,i))).map(p=>p[0]);
  const late=current.filter(([x,y])=>x===w && G.every(i=>sameM(z,y,i))).map(p=>p[1]);
  check(early.includes(w)&&late.includes(z),'missing pair');
  if(w===A && z===B){
    check(early.length===1 && late.length===1,'uniform-forcing');
    return true;
  }
  if(w===M && z===M)return true;
  const T=thresholds(w,z);
  for(const j of I){
    const x=w[j], y=z[j];
    const right=(i,a)=>early.every(s=>at(s,i)===a);
    const before=(i,a)=>late.every(s=>at(s,i)===a);
    // Through exterior at q_(j-1), no B_j, actual A/M variation.
    if(T[n(j-1)]===4 && x!==y && x!=='B' && y!=='B' &&
       right(j-1,'A') && before(j-2,'M'))return true;
    // Through exterior at q_(j+2), no A_j, actual M/B variation.
    if(T[n(j+2)]===1 && x!==y && x!=='A' && y!=='A' &&
       right(j+2,'M') && before(j+1,'B'))return true;
    // The two-summand Z veto forces tau_(j-1)=0. Combine with the
    // resulting full gap at j-2.
    if(x==='M' && y==='M' && at(z,j-2)==='M' && right(j-1,'A') &&
       T[n(j-2)]===4 && !sameM(w,z,n(j-2)))return true;
  }
  return false;
}
function paired(w,z){
  return z===M && I.some(i=>/^BA[MB]BA[MB]$/.test(rot(w,i)));
}
// Synchronous deletion. Never obtain an arc from a deletion in the same round.
let residual=P;
const rounds=[residual.length], removed=[];
for(;;){
  const current=residual;
  const next=current.filter(([w,z])=>!covered(w,z,current));
  if(next.length===current.length)break;
  const keep=new Set(next.map(p=>p.join('/')));
  removed.push(current.map(p=>p.join('/')).filter(k=>!keep.has(k)));
  residual=next;
  rounds.push(residual.length);
}
check(String(rounds)==='71,30,24','round sizes '+rounds.join(' '));
const round2=I.map(i=>rot('BAAMMM',i)+'/'+rot('MMMBBA',i));
check(removed[1].length===6 && round2.every(k=>removed[1].includes(k)),
      'second-round classes');
for(const [w,z] of residual){
  check(paired(w,z)||paired(reverse(z),reverse(w)),'uncovered '+w+'/'+z);
}
console.log('Endpoint stage counts:',counts.join(' '));
console.log('Symmetry orbits (word pair, size):');
for(const [r,size] of [...canonical].sort())console.log(r,size);
console.log('After full-gap consistency:',P.length);
for(let i=0;i<removed.length;i++){
  console.log('Synchronous round',i+1,'removed',removed[i].length,'leaving',rounds[i+1]);
}
console.log('Round 2 is exactly BAAMMM/MMMBBA and its cyclic shifts.');
console.log('Fixed after the pre-final hand cuts:',residual.length);
console.log('Every residual has the paired BA / all M form: PASS');
