// Exhaustive rank-two quotient check for the two-residue unit-direction graph.
const result = (()=>{
const p=11,A=Array.from({length:p},(_,i)=>i), m=x=>(x%p+p)%p, U=[];
for(const a of A)for(const b of A)if(m(a*a+b*b)===1)U.push([a,b]);
const T=[];for(let n=0,u=1,v=1;n<5;n++,u=m(u*5),v=m(v*9))for(const [a,b] of U)T.push([m(u*a),m(u*b),m(v*a),m(v*b)]);
const parts=x=>x.join(','),Tkeys=new Set(T.map(parts)), mods=[];
for(const [a,b,c,d] of T)for(const csg of [1,-1])for(const swap of [false,true]){
 const z=([x,y,v,w])=>{const q=[m(a*x-b*y*csg),m(b*x+a*y*csg),m(c*v-d*w*csg),m(d*v+c*w*csg)];return swap?[q[2],q[3],q[0],q[1]]:q;};
 if(T.some(x=>!Tkeys.has(parts(z(x)))))throw Error('not symmetry');
 mods.push([[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]].map(z));
}
const inv=A.map(x=>A.find(y=>m(x*y)===1)), key=(r,s)=>parts([...r,...s]);
const rref=(r,s)=>{let j=0;while(!r[j]&&!s[j])j++;if(!r[j])[r,s]=[s,r];r=r.map(x=>m(x*inv[r[j]]));s=s.map((x,i)=>m(x-s[j]*r[i]));let k=s.findIndex(x=>x);s=s.map(x=>m(x*inv[s[k]]));r=r.map((x,i)=>m(x-r[k]*s[i]));return key(r,s);};
const classes=new Map();
function enumR(r,s,K,j){
 if(j<K.length){let [i,k]=K[j];for(const x of A){(i===0?r:s)[k]=x;enumR(r,s,K,j+1);}return;}
 classes.set(key(r,s),[[...r],[...s]]);
}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const r=[0,0,0,0],s=[0,0,0,0],K=[];r[i]=s[j]=1;for(let k=i+1;k<4;k++)if(k!==j)K.push([0,k]);for(let k=j+1;k<4;k++)K.push([1,k]);enumR(r,s,K,0);}
if(classes.size!==16226)throw Error('RREF count');
const bits=Array.from({length:121},(_,a)=>1n<<BigInt(a)),bitidx=new Map(bits.map((b,i)=>[b,i])),seen=new Set(), hist={}, reps=[], fails=[];
let nloop=0, nodesAll=0, maxind=0, noLoopReps=0;
for(const [k,[r,s]] of classes){
 if(seen.has(k))continue;
 const orb=new Set(mods.map(cols=>rref(cols.map(col=>m(col.reduce((z,x,i)=>z+x*r[i],0))),cols.map(col=>m(col.reduce((z,x,i)=>z+x*s[i],0))))));
 for(const q of orb){if(!classes.has(q)||seen.has(q))throw Error('bad orbit');seen.add(q);}
 const vcode=(x,y)=>11*x+y;
 const S=new Set(T.map(t=>vcode(m(t.reduce((z,x,i)=>z+x*r[i],0)),m(t.reduce((z,x,i)=>z+x*s[i],0)))));
 if(S.has(0)){nloop+=orb.size;continue;}
 noLoopReps++;
 const adj=bits.map((_,i)=>{let b=0n;const x=Math.floor(i/11),y=i%11;for(let j=0;j<121;j++)if(j!==i&&!S.has(vcode(m(Math.floor(j/11)-x),m(j%11-y))))b|=bits[j];return b;});
 let mx=0,nodes=0,wit=[];
 function dfs(P,seq){
   nodes++;
   if(!P){if(seq.length>mx){mx=seq.length;wit=seq;}return;}
   let c=0,L=P,ord=[],col=[];
   while(L){let avail=L;c++;while(avail){const b=avail&-avail,i=bitidx.get(b);ord.push(i);col.push(c);L^=b;avail&=~(b|adj[i]);}}
   for(let j=ord.length-1;j>=0;j--){if(seq.length+col[j]<=mx)return;const v=ord[j];dfs(P&adj[v],[...seq,v]);P^=bits[v];}
 }
 dfs(adj[0],[0]);
 nodesAll+=nodes;maxind=Math.max(mx,maxind);hist[mx]=(hist[mx]??0)+orb.size;
 reps.push({r,s,size:orb.size,d:S.size,ind:mx,nodes,wit});
 if(mx>=21)fails.push(reps.at(-1));
}
if(seen.size!==16226)throw Error('coverage');
return {total:seen.size,nloop,noLoopReps,nodesAll,maxind,hist,fails,reps};

})();
const {reps,...summary} = result;
if(result.total!==16226 || result.nloop!==3641 || result.noLoopReps!==159 || result.maxind!==16) throw Error("unexpected result");
console.log(JSON.stringify(summary));
