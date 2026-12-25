// Independent checker. Run directly with Node; exact integer angles and unrestricted starts.
function independent(start=0,end=2016){
const mod=(x,n)=>(x%n+n)%n;
const base=new Set(),marked=new Set();let reps=0;
const zone=(b,t)=>{const C=Array.from({length:6},(_,s)=>{let a=mod(t+32*s,192);return Number(a>=b[1])+Number(a>=b[2])+Number(a>=b[3]);});return C.map((c,i)=>((c+2)%4===C[(i+3)%6]? (c%2?2:3):0)).join('');};
for(let i=1;i<22;i++)for(let j=i+1;j<23;j++)for(let k=j+1;k<24;k++){
const b=[0,8*i,8*j,8*k,192];if(b.slice(1).some((v,i)=>v-b[i]>=96))continue;reps++;
const phases=(u)=>Array.from(new Set([0,32,...b.slice(0,4).map(x=>mod(x-u,32))])).sort((a,b)=>a-b);
const trace=(u)=>{let e=phases(u);return e.slice(1).map((v,i)=>zone(b,u+(v+e[i])/2)).join('/');};
base.add(trace(0));const e=phases(0);for(let z=0;z<e.length-1;z++){for(const h of [e[z],(e[z]+e[z+1])/2])for(let r=0;r<6;r++)marked.add(trace(h+32*r-32));}}
const canonical=new Set([...marked].map(s=>{const t=s.replace(/[23]/g,x=>x==='2'?'3':'2');return t<s?t:s;}));
const V=Array.from({length:4096},(_,n)=>Array.from({length:6},(_,i)=>(n>>(2*i))&3)).filter(v=>v.every((x,i)=>x!==v[(i+1)%6]));
const ix=new Map(V.map((v,j)=>[v.join(''),j])),W=V.map(v=>ix.get([...v.slice(1),v[0]].join('')));
const A=new Map();
for(const P of marked)for(const s of P.split('/'))if(!A.has(s))A.set(s,V.flatMap((v,i)=>v.every((x,j)=>x<2||x===+s[j])?[i]:[]));
const N=V.length,reg=new Uint8Array(N*N),wrap=new Uint8Array(N*N);reg.fill(255);wrap.fill(255);
const lowPair=(v,w,high)=>{
 const t=v.map((a,i)=>a===w[i]||(high&&i===0)?0:1<<a|1<<w[i]);if(t.includes(12))return 255;
 for(let i=0;i<6;i++)if(t[i]&&t[i]===t[(i+1)%6])return 255;
 const fam=t.map(x=>x===5?1:x===10?2:x===6?4:x===9?8:0); // XE/YF and XF/YE
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((fam[i]|fam[j])===3||(fam[i]|fam[j])===12){
    if(j-i!==3&&!(high&&i===1&&j===5))return 255;}
 return fam.reduce((a,b)=>a|b,0);
};
for(let i=0;i<N;i++)for(let j=0;j<N;j++){reg[i*N+j]=lowPair(V[i],V[j],false);wrap[i*N+j]=lowPair(V[i],V[j],true);}
const flip=m=>((m&5)<<1)|((m&10)>>1);
const zs=new Map();
for(const [s,C] of A){const memo=new Map();const links=(key)=>{if(memo.has(key))return memo.get(key);const v=key>>4,m=key&15,ban=flip(m),edges=[];for(const w of C){const x=reg[v*N+w];if(x!==255&&!(x&ban))edges.push((w<<4)|(m|x));}memo.set(key,edges);return edges;};zs.set(s,{C,links});}
const seen=new Int32Array(16*N);let stamp=0;
function run(P){const Z=P.split('/').map(s=>zs.get(s));
for(let u of Z[0].C){let front=[u<<4],qi=0,st=++stamp;seen[front[0]]=st;
for(let j=0;j<Z.length;j++){const L=Z[j].links;
 if(j){const prior=front;front=[];qi=0;st=++stamp;for(let i=0;i<prior.length;i++){const J=L(prior[i]);for(let a=0;a<J.length;a++){const w=J[a];if(seen[w]!==st){seen[w]=st;front.push(w);}}}}
 for(;qi<front.length;qi++){const J=L(front[qi]);for(let a=0;a<J.length;a++){let w=J[a];if(seen[w]!==st){seen[w]=st;front.push(w);}}}
 if(!front.length)break;}
 for(let i=0;i<front.length;i++){const z=front[i],t=wrap[(z>>4)*N+W[u]],m=z&15;if(t!==255&&!(t&flip(m))&&((m|t)&5)&&((m|t)&10))return [u,z];}}
return null;}
const arr=[...marked];let n=0,initial=0,examples=[];for(let i=start;i<end;i++){const w=run(arr[i]);initial+=A.get(arr[i].split('/')[0]).length;if(w)examples.push([i,w]);n++;}
return {V:V.length,reps,base:base.size,marked:marked.size,canonical:canonical.size,start,end,n,initial,examples};}

console.log(independent());
