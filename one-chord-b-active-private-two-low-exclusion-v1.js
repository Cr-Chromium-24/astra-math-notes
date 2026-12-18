// ES2022, no dependencies. Residual two-low model, one isolate chord and private b.
const C=[0,1,2,3,4,5], bit=x=>1<<x, pop=x=>x.toString(2).replaceAll("0","").length;
const pairs=C.flatMap(a=>C.filter(b=>a<b).map(b=>[a,b]));
const mask=pairs.map(([a,b])=>bit(a)|bit(b));
const find=(a,b)=>pairs.findIndex(([x,y])=>a===x&&b===y||a===y&&b===x);
const all=Array.from({length:63},(_,i)=>i+1).filter(x=>pop(x)<=3);
function* perm(a){
  if(!a.length){yield [];return;}
  for(const x of a)for(const q of perm(a.filter(y=>y!==x)))yield [x,...q];
}
function profiles(m){
  const v=C.filter(x=>x!==m),a=v[0],p=[];
  for(const q of perm(v.slice(1))){
    if(q[0]>q.at(-1))continue;
    const c=[a,...q],g=c.map((x,i)=>find(x,c[(i+1)%5]));
    for(const z of v){
      const h=pairs.map((_,i)=>i).filter(i=>!g.includes(i)&&pairs[i].every(x=>x!==m&&x!==z));
      p.push({m,g,h,z});
    }
  }
  return p;
}


const a=0,h=1,b=2,c=3,d=4,k=5, Y={m:k,z:d,h:[[a,h],[h,b],[b,c]].map(x=>find(...x)),g:[[d,h],[h,c],[c,a],[a,b],[b,d],[d,a]].map(x=>find(...x))};
const tri=bit(a)|bit(b)|bit(d);

function search(d,adj){
 const queue=Array.from({length:d.length},(_,i)=>i);
 for(let k=0;k<queue.length;k++){
  const i=queue[k];if(!d[i].length)return false;
  for(const [j,f] of adj[i]){
   const a=d[j].filter(v=>d[i].some(u=>f(u,v)));if(!a.length)return false;
   if(a.length<d[j].length){d[j]=a;queue.push(j);}
  }
 }
 let i=-1;
 for(let j=0;j<d.length;j++)if(d[j].length>1&&(i<0||d[j].length<d[i].length))i=j;
 if(i<0)return true;
 return d[i].some(v=>{const u=d.slice();u[i]=[v];return search(u,adj);});
}
function dot(a,b){const d=Math.min((a-b+12)%12,(b-a+12)%12);return d<3?1:d===3?0:-1;}
const sign=(v,n,ph)=>dot((v+3)%12,n)*(ph?-1:1);
function lowLists(y,x,p){
 const core=C.filter(h=>h!==k&&h!==p),hasa=(w,i,j)=>w.h.includes(find(i,j));
 const out=[];
 for(const i of core){
  if(hasa(y,p,i)&&hasa(x,k,i))out.push(bit(i)|bit(p)|bit(k));
  for(const j of core)if(i<j){
   if(hasa(y,p,i)&&hasa(y,p,j)&&hasa(x,i,j))out.push(bit(i)|bit(j)|bit(p));
   if(hasa(x,k,i)&&hasa(x,k,j)&&hasa(y,i,j))out.push(bit(i)|bit(j)|bit(k));
  }
 }
 return out;
}
function kinds(p,U,V){
 const p1=U&(bit(p)|bit(k)),p2=V&(bit(p)|bit(k));
 if(p1===p2&&pop(p1)===1)return false;
 if(pop(p1)===1&&pop(p2)===2||pop(p2)===1&&pop(p1)===2){
  const S=pop(p1)===1?U:V,D=pop(p1)===2?U:V;
  const shared=D&~(bit(k)|bit(p));if(!(S&shared))return false;
 }
 return true;
}
function* lowRoles(c,L,tip,ss){
 const ph=1-2*ss, vC=(c.v&bit(3))?1:-1; // c (3) genuine tangent sign -ph*vC
 const R=C.map(j=>!(L&bit(j))||j===5?-1: j===3? (1-(tip?-1:1)*ph*vC)/2:
   j===2&&!!(c.v&bit(3))===!!(c.v&bit(4))? (1+(tip?-1:1)*ph*vC)/2:-1);
 const A=C.filter(h=>h!==c.p&&(L&bit(h))), ans=[];
 for(let q=0;q<(1<<A.length);q++){
  const S=C.map(i=>A.includes(i)?q>>A.indexOf(i)&1:-1);
  if(pairs[c.s[0]].some(h=>S[h]>=0&&2*S[h]-1!==ph*(tip?-1:1)))continue;
  if([0,1,2,3].some(k=>!C.some(h=>(L&bit(h))&&(R[h]<0||R[h]===k%2)&&(S[h]<0||S[h]===(k>>1)))))continue;
  yield {R,S,L,tip};
 }
}
function test(c,A,B,ss,ph){
 const {p,X,v,s,t}=c;
 const d=[Y,X].flatMap(w=>Array.from({length:6},()=>all.filter(m=>(m&bit(w.m))||pop(m)===3||w.h.some(e=>mask[e]===m))));
 d[0]=ph===ss?[mask[s[0]]]:d[0].filter(m=>!(m&bit(p))&&(m&bit(k))&&pop(m)<=2&&(pop(m)===1||X.g.some(e=>mask[e]===m)));
 d[9]=d[9].filter(m=>!(m&bit(k))&&((m&bit(p))?mask.every((x,e)=>(m&x)!==x||Y.g.includes(e)):t.some(e=>mask[e]===m)));
 const adj=Array.from({length:24},()=>[]),dis=(a,b)=>!(a&b);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,f]);};
 for(let j=0;j<6;j++)for(let i=0;i<2;i++){
  link(6*i+j,6*i+(j+1)%6,dis);
  if(i===0)link(j,6+j,dis);
  if(j<3)link(6*i+j,6*i+j+3,(m,n)=>{
    const S=63^bit(i===0?k:p),z=(m|n)&S;
    return pop(z)<=3||i===1&&X.z===k&&pop(z)===4&&(z|bit(k))===S;
  });
 }
 for(const r of [A,B]){
  const i=r.tip===0?1:5,j=r.tip===0?2:4,ni=2*i,nj=2*j, first=r.tip===0?12:18;
  const full=(m,Q,R,s)=>(m&Q)===m&&C.every(h=>!(m&bit(h))||R[h]<0||2*R[h]-1===s);
  d[i]=d[i].filter(m=>full(m,r.L,r.S,sign(ni,(nj+6)%12,ph)));
  d[6+j]=d[6+j].filter(m=>full(m,r.L,r.R,sign(nj,(ni+6)%12,ph)));
  for(let l=0;l<6;l++){
   d.push(all.filter(m=>m&~r.L));link(first+l,first+(l+1)%6,dis);link(first+l,l,dis);link(first+l,6+l,dis);
  }
  const common=C.map(h=>h===p||h===k?-1:(v>>h)&1);
  // Third-site full roles at Y from strict X. Reverse near X only for c, attached at Y.
  const rev=common.map((z,h)=>h===3?z:-1);
  d[first+(i+3)%6]=d[first+(i+3)%6].filter(m=>full(m,63^bit(k),common,sign((ni+6)%12,0,ph)));
  d[first+(j+3)%6]=d[first+(j+3)%6].filter(m=>full(m,63^bit(p),rev,sign((nj+6)%12,6,ph)));
 }
 return search(d,adj);
}

const counts=[0,0,0,0,0,0], seen=new Set();
for(const X of profiles(b))for(let v=1;v<31;v++){
  const shared=C.filter(j=>j!==b&&j!==k);
  if(v&bit(b)||shared.every(h=>v&bit(h)))continue;
  const cut=w=>w.g.filter(e=>pairs[e].every(h=>shared.includes(h))&&pop(v&mask[e])===1);
  const s=cut(X),t=cut(Y);
  if(s.length!==1||s[0]!==find(a,h)||!t.length)continue;
  const safe=t.filter(e=>(mask[e]&tri)!==mask[e]);
  if(safe.some(e=>!X.h.includes(e))||!t.some(e=>X.h.includes(e)))continue;
  counts[0]++;
  if(!!(v&bit(c))===!!(v&bit(h))&&!!(v&bit(d))===!!(v&bit(h))&&!X.h.includes(find(a,d)))continue;
  counts[1]++;
  const q={p:b,X,v,s,t}, L=lowLists(Y,X,b);
  for(const U of L)for(const V of L){
    if(!kinds(b,U,V))continue;
    const db=bit(b)|bit(k), dbC=db|bit(c);
    if((U&db)===db&&(V&db)===db&&(U!==V||U===dbC))continue;
    const singleX=bit(k)|bit(a)|bit(h), singleY=bit(b)|bit(h)|bit(c);
    if(U===singleX&&V===singleY||V===singleX&&U===singleY)continue;
    seen.add(JSON.stringify([X.g,X.z,v]));
    for(let ss=0;ss<2;ss++)for(const A of lowRoles(q,U,0,ss))for(const B of lowRoles(q,V,1,ss)){
      counts[2]++;
      if(!test(q,A,B,ss,0))continue;counts[3]++;
      if(test(q,A,B,ss,1))counts[4]++;
    }
  }
}
counts[5]=seen.size;
console.log(JSON.stringify(counts));