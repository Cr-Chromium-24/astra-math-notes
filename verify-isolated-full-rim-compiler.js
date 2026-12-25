// Standalone exact JS. No floating geometry, no search or dependencies.
// Run with node; all displayed assertions must pass.
const assert=require('assert/strict');
const D=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const mod=(x,n)=>((x%n)+n)%n, bits=x=>Array.from({length:6},(_,i)=>i).filter(i=>x>>i&1), mask=a=>a.reduce((m,i)=>m|(1<<i),0);
const T=[];
for(let j=0;j<6;j++)for(let t of [0,1])T.push({j,t,angle:mod(j*60+(t?-90:90),360)});
T.sort((a,b)=>a.angle-b.angle||a.t-b.t);
const C=[];let n=mask([0,1,5]);for(let x of T){if(x.t)n|=1<<x.j;else n&=~(1<<x.j);C.push(n)}
const LC=[[0,0,0],[0,1,0],[1,1,0],[1,1,1],[1,0,1],[0,0,1]];
function stateOf(m){
 const ret=T.map(t=>((m>>t.j)&1)!==t.t),start=ret.indexOf(true),label=Array(12),missing=Array(6),near=Array(6).fill(0);let col=-1;
 for(let k=0;k<12;k++){let l=(start+k)%12;if(ret[l])col++;label[l]=col}
 for(let j=0;j<6;j++){let idx=T.findIndex(t=>t.j===j&&((m>>j)&1)===t.t);missing[j]=label[idx];for(let i=0;i<6;i++)if(i!==missing[j]){
 const signs=new Set(C.map((c,k)=>[c>>j&1,label[k]]).filter(c=>c[1]===i).map(c=>c[0]));if(signs.size!==1)return null;if([...signs][0])near[j]|=1<<i}}
 for(let i=0;i<6;i++)if(new Set(missing.map((x,j)=>x!==i?j%3:-1).filter(x=>x>=0)).size<2)return null;
 return{label,missing,near}
}
function edges(st,j){let k=(j+1)%6,c=63^((1<<st.missing[j])|(1<<st.missing[k])),out=[];for(let n=c;;n=(n-1)&c){for(let a of bits(n&st.near[j]&st.near[k]))for(let b of bits(n&~st.near[j]&~st.near[k]&63))out.push({n,a,b});if(!n)break}return out}
function allowed(st,j,L,R){return LC.map(c=>bits(63^(1<<st.missing[j])).filter(i=>((st.near[j]>>i)&1)===c[0]&&(i===st.missing[(j+1)%6]||((R.n>>i)&1)===c[1])&&(i===st.missing[(j+5)%6]||((L.n>>i)&1)===c[2])))}
function legal(st,j,L,R){let a=allowed(st,j,L,R);return a.every(x=>x.length)&&bits(63^(1<<st.missing[j])).every(i=>a.some(x=>x.includes(i)))&&a[2].includes(R.a)&&a[1].includes(R.b)&&a[4].includes(L.a)&&a[5].includes(L.b)}
let examples=[];
for(let m=0;m<64;m++){let st=stateOf(m);if(!st)continue;let es=Array.from({length:6},(_,j)=>edges(st,j));if(es.some(x=>!x.length))continue;function rec(path){let j=path.length;if(j===6){if(legal(st,0,path[5],path[0]))examples.push({m,st,edge:path});return}for(let s of es[j])if(!j||legal(st,j,path[j-1],s))rec(path.concat(s))}rec([])}
assert.deepEqual(examples.map(e=>e.m),[0,0,21,42,63,63]);
for(let e of examples){let A=e.edge.map((x,j)=>allowed(e.st,j,e.edge[(j+5)%6],x));e.A=A;e.X=[];for(let j=0;j<6;j++){let k=(j+1)%6,sets=[];for(let s of [-1,1])for(let t of [-1,1]){
 let ls=s<0?[0,2,3,4,5]:[0,1,2],rs=t<0?[0,4,1,2,3]:[0,4,5],le=e.edge[s<0?(j+5)%6:j],re=e.edge[t<0?k:j];
 let u=mask([...ls.flatMap(t=>A[j][t].length===1?A[j][t]:[]),...rs.flatMap(t=>A[k][t].length===1?A[k][t]:[]),le.a,le.b,re.a,re.b]);
 sets.push(bits(63^u))
 }e.X.push(sets)}e.bad=e.X.some(q=>q.some(s=>!s.length))}
assert.deepEqual(examples.filter(e=>!e.bad).map(e=>e.m),[0,21,42,63]);

const good=examples.filter(e=>!e.bad);
for(let e of good){
 let shift=e.m===0||e.m===21?1:0;
 let norm=h=>mod(h+shift,6);
 for(let j=0;j<6;j++){
  assert.equal(norm(e.st.label[2*j]),j);
  assert.equal(norm(e.edge[j].a),j);
  assert.equal(norm(e.edge[j].b),mod(j+3,6));
 }
 let M=e.st.missing.map(norm);
 const expected={0:[1,2,3,4,5,0],21:[4,2,0,4,2,0],42:[1,5,3,1,5,3],63:[4,5,0,1,2,3]};
 assert.deepEqual(M,expected[e.m]);
 if(e.m!==63)assert(Array.from({length:6},(_,j)=>j).some(j=>M[(j+2)%6]!==j));
 else for(let k=0;k<6;k++)assert.equal(mod(-M[mod(-k,6)]-1,6),mod(k+1,6));
 console.log('PASS normalized survivor',e.m,JSON.stringify(M))
}
console.log('PASS exact isolated-rim compiler, two bad constants and four normalized survivors');
