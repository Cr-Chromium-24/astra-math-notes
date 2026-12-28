const fs=require("node:fs"); const path=require("node:path"); const DATA=JSON.parse(fs.readFileSync(path.join(__dirname,"111-four-ab-independent-data.json"),"utf8"));
function auditABResultant(DATA){
const q=2187,D=7;
function plus(a,b){let z=0,w=1;for(let i=0;i<D;i++){z+=((a%3+b%3)%3)*w;a=(a-a%3)/3;b=(b-b%3)/3;w*=3}return z}
function minus(a){let z=0,w=1;for(let i=0;i<D;i++){z+=((3-a%3)%3)*w;a=(a-a%3)/3;w*=3}return z}
let prim=null,L,E;for(let f=1;f<q;f++){if(f%3===0)continue;let n=minus(f),n2=plus(n,n),l=new Int16Array(q).fill(-1),e=[],x=1;while(x&&l[x]<0){l[x]=e.length;e.push(x);let t=Math.floor(x/729);x=x*3%q;if(t)x=plus(x,t===1?n:n2)}if(x===1&&e.length===q-1){prim=f;L=l;E=e;break}}
if(prim===null)throw Error('field');let table=new Uint16Array(q*q),N=Uint16Array.from({length:q},(_,i)=>minus(i));for(let i=0;i<q;i++)for(let j=0;j<=i;j++)table[i*q+j]=table[j*q+i]=plus(i,j);
const A=(a,b)=>table[a*q+b],S=(a,b)=>A(a,N[b]),M=(a,b)=>a&&b?E[(L[a]+L[b])%(q-1)]:0,I=a=>{if(!a)throw 'nonunit';return E[(q-1-L[a])%(q-1)]},trim=a=>{while(a.length&&!a.at(-1))a.pop();return a};
function pa(a,b,s=0){let z=Array(Math.max(a.length,b.length));for(let i=0;i<z.length;i++)z[i]=(s?S:A)(a[i]||0,b[i]||0);return trim(z)}
function pm(a,b){if(!a.length||!b.length)return[];let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=A(z[i+j],M(a[i],b[j]));return trim(z)}
function pd(a,b){if(!b.length)throw 'nonunit';let r=a.slice(),z=Array(Math.max(0,a.length-b.length+1)).fill(0),iv=I(b.at(-1));for(let k=r.length-b.length;k>=0;k--){let c=M(r[k+b.length-1]||0,iv);z[k]=c;if(c)for(let j=0;j<b.length;j++)r[k+j]=S(r[k+j],M(c,b[j]))}return[trim(z),trim(r)]}
function ring(K){let K2=M(K,K),K3=M(K2,K),C=S(K,A(K2,K3)),mod=[C,0,N[K],0,2,0,1],constant=N[C],Rone=[1,0,0,0,0,0,0,0,0,0,0,0],Rzero=Array(12).fill(0);
function m6(a,b){let z=Array(11).fill(0);for(let i=0;i<6;i++)if(a[i])for(let j=0;j<6;j++)if(b[j])z[i+j]=A(z[i+j],M(a[i],b[j]));for(let k=10;k>=6;k--){let x=z[k];if(!x)continue;z[k-2]=A(z[k-2],x);z[k-4]=A(z[k-4],M(K,x));z[k-6]=A(z[k-6],M(constant,x))}return z.slice(0,6)}
const a6=(a,b,s=0)=>a.map((x,i)=>(s?S:A)(x,b[i])),s6=(a,c)=>a.map(x=>M(x,c));
function inv6(a){let f=mod.slice(),g=trim(a.slice()),u=[],v=[1];while(g.length){let [q,r]=pd(f,g);[f,g]=[g,r];[u,v]=[v,pa(u,pm(q,v),1)]}if(f.length!==1)throw 'nonunit';let x=pd(u,mod)[1].map(x=>M(x,I(f[0])));while(x.length<6)x.push(0);return x}
function ra(a,b){return a.map((x,i)=>A(x,b[i]))}function rs(a,b){return a.map((x,i)=>S(x,b[i]))}function rn(a){return a.map(x=>N[x])}
function rm(a,b){let x=a.slice(0,6),y=a.slice(6),u=b.slice(0,6),v=b.slice(6),ac=m6(x,u),bd=m6(y,v),cross=a6(a6(m6(a6(x,y),a6(u,v)),ac,1),bd,1);return a6(ac,s6(bd,K3)).concat(cross)}
function ri(a){let x=a.slice(0,6),y=a.slice(6),norm=a6(m6(x,x),s6(m6(y,y),K3),1),iv=inv6(norm);return m6(x,iv).concat(m6(y.map(x=>N[x]),iv))}
function rp(a,k){let z=Rone;while(k--){z=rm(z,a)}return z}
const rz=a=>a.every(x=>!x);
function rpolyRem(f,g){let a=f.slice(),inv=ri(g.at(-1));for(let i=a.length-g.length;i>=0;i--){let c=rm(a[i+g.length-1],inv);if(!rz(c))for(let j=0;j<g.length;j++)a[i+j]=rs(a[i+j],rm(c,g[j]))}while(a.length&&rz(a.at(-1)))a.pop();return a}
function res(f,g){let z=Rone;while(g.length>1){let n=f.length-1,m=g.length-1,h=rpolyRem(f,g);if(!h.length)return Rzero;z=rm(z,rp(g.at(-1),n-h.length+1));if(n*m%2)z=rn(z);[f,g]=[g,h]}return g.length?rm(z,rp(g[0],f.length-1)):Rzero}
return{res,rn,rz}}
function weight(x){let n=-1;for(let z=0;z<x.length;z++)for(let j=0;j<x[z].length;j++)if(x[z][j].length)n=Math.max(n,2*(x[z][j].length-1)+3*z+j);return n}
function ev(x,p){let r=0;for(let i=0;i<x.length;i++)if(x[i])r=A(r,x[i]===1?p[i]:N[p[i]]);return r}
function evR(x,p){let r=Array(12).fill(0);for(let z=0;z<x.length;z++)for(let j=0;j<x[z].length;j++)r[6*z+j]=ev(x[z][j],p);return r}
let out=[];for(let mode=0;mode<2;mode++){let {f,g}=DATA.FG[mode],h=DATA.ns[mode].Rlast,n=f.length-1,m=g.length-1,wf=Math.max(...f.map(weight)),wg=Math.max(...g.map(weight)),bound=Math.max(Math.floor((m*wf+n*wg)/2),Math.floor(weight(h)/2)),need=bound+1,success=0,skipped=0,sgn=0;
let max=Math.max(wf,wg,weight(h))/2+2,maxP=Math.ceil(max);for(let k=0;k<q&&success<need;k++){let p=[1];for(let i=1;i<=maxP;i++)p[i]=M(p[i-1],k);let F=f.map(x=>evR(x,p)),G=g.map(x=>evR(x,p)),expected=evR(h,p),R=ring(k);if(R.rz(F.at(-1))||R.rz(G.at(-1))){skipped++;continue}
let H;try{H=R.res(F,G)}catch(e){if(e==='nonunit'){skipped++;continue}throw e}let same=(a,b)=>a.every((v,i)=>v===b[i]);if(!sgn&&!R.rz(expected)){if(same(H,expected))sgn=1;else if(same(H,R.rn(expected)))sgn=2;else throw Error('first mismatch '+[mode,k])}
if(sgn===2?!same(H,R.rn(expected)):!same(H,expected))throw Error('resultant mismatch '+[mode,k]);success++}
if(success<need||!sgn)throw Error('coverage '+[mode,success,need]);out.push({mode,degreeBound:bound,successful:success,skipped,sign:sgn})}
return{primitive:prim,out}
}
const r=auditABResultant(DATA);if(JSON.stringify(r)!=="{\"primitive\":16,\"out\":[{\"mode\":0,\"degreeBound\":714,\"successful\":715,\"skipped\":8,\"sign\":1},{\"mode\":1,\"degreeBound\":1092,\"successful\":1093,\"skipped\":8,\"sign\":1}]}")throw Error('independent audit mismatch');console.log(JSON.stringify(r));
