"use strict";
// Integer axial coordinates; a bit at position j names site j.
const P=[[0,0],[1,0],[0,1],[-1,1],[-1,0],[0,-1]], ALL=63;
const sub=(p,z)=>[p[0]-z[0],p[1]-z[1]];
const norm=([u,v])=>u*u+u*v+v*v;
const twiceDot=([a,b],[u,v])=>(2*a+b)*u+(a+2*b)*v;
const clique=Array(64).fill(true), partitions=[[[]]];
for(let S=1;S<=63;++S) {
  for(let i=0;i<6;++i)for(let j=0;j<i;++j)
    if((S&(1<<i))&&(S&(1<<j))&&norm(sub(P[i],P[j]))>1)clique[S]=false;
  partitions[S]=[];
  for(let I=S;I;I=(I-1)&S)if((I&(S&-S))&&clique[I])
    for(const r of partitions[S^I])partitions[S].push([I,...r]);
}
const rows=[];
for(let i=0;i<6;++i){
  const tests=new Set();
  for(let a=-3;a<=3;++a)for(let b=-3;b<=3;++b)if(a||b){
    let mask=1<<i;
    for(let j=0;j<6;++j){
      const v=sub(P[j],P[i]);
      if(norm(v)===1&&twiceDot(v,[a,b])>0)mask|=1<<j;
    }
    tests.add(mask);
  }
  for(const T of tests)rows.push([i,T]);
}
const full=(1n<<BigInt(rows.length))-1n;
const menu=partitions.map((ps,S)=>ps.map(p=>{
  let cov=0n;
  rows.forEach(([i,T],j)=>{if((S&(1<<i))&&p.includes(S&T))cov|=1n<<BigInt(j);});
  return {S,p,cov};
}));
let total=0, initial=0, plus=0, minus=0, unresolved=0;
function check(rim,center){
  ++total;
  const opts=Array.from({length:6},(_,c)=>{
    let S=(center&(1<<c))?ALL:62;
    rim.forEach((x,i)=>{if(x===c)S^=1<<(i+1);});
    return {c,L:menu[S]};
  }).sort((u,v)=>u.L.length-v.L.length);
  const upper=Array(7).fill(0n),picked=[];
  for(let t=5;t>=0;t--)upper[t]=upper[t+1]|opts[t].L.reduce((v,x)=>v|x.cov,0n);

  function visit(t,done){
    if((done|upper[t])!==full)return;
    if(t===6){
      ++initial;
      const labels=(mask,center)=>picked.flatMap(({S,p},c)=>{
        const overlap=mask&S;
        return (!center||(S&1))&&(!overlap||p.includes(overlap))?[c]:[];
      });
      const A=labels(7,true),B=labels(49,true),D=labels(35,false);
      const one=(x,y)=>x.length===1&&y.length===1&&x[0]===y[0];
      if(one(A,D))++plus; if(one(B,D))++minus;
      if(!one(A,D)&&!one(B,D))++unresolved;
      return;
    }
    const {L,c}=opts[t];
    for(const r of L){picked[c]=r;visit(t+1,done|r.cov);}
  }
  visit(0,0n);
}
const words=[];
function gen(w,t){
  if(w.length===5){words.push(w);return;}
  for(let x=0;x<=t;++x)gen([...w,x],Math.max(t,x+1));
}
gen([0],1);
const table=[];
for(let k=1;k<=5;k++){
  total=initial=plus=minus=unresolved=0;
  for(const word of words)for(let center=1;center<=63;++center)
    if(center.toString(2).replace(/0/g,'').length===k)check(word,center);
  table.push([k,total,initial,plus,minus,unresolved]);
}
console.log(JSON.stringify({tests:rows.length,rimWords:words.length,table}));
const expected=[[1,312,0,0,0,0],[2,780,0,0,0,0],[3,1040,0,0,0,0],
 [4,780,0,0,0,0],[5,312,264,132,132,0]];
if(rows.length!==36||words.length!==52||JSON.stringify(table)!==JSON.stringify(expected))
  process.exitCode=1;
