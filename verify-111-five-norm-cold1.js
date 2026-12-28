const fs=require("node:fs"); const path=require("node:path"); const NORMS=JSON.parse(fs.readFileSync(path.join(__dirname,"111-five-norm-data.json"),"utf8"));
function auditNorms(DATA){
const mod=x=>(x%3+3)%3,trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a};
function plus(a,b,s=1){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+s*(b[i]||0))))}
function times(a,b){if(!a.length||!b.length)return[];if(Math.min(a.length,b.length)<24){let z=new Int32Array(a.length+b.length-1);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return trim(Array.from(z,mod))}
if(4*Math.min(a.length,b.length)>=1048576)throw Error('carry');let enc=a=>'0x'+a.slice().reverse().map(v=>v.toString(16).padStart(5,'0')).join(''),v=(BigInt(enc(a))*BigInt(enc(b))).toString(16).padStart(5*(a.length+b.length-1),'0'),z=[];for(let i=v.length;i>0;i-=5)z.push(parseInt(v.slice(i-5,i),16)%3);return trim(z)}
const Poly={zero:[],one:[1],A:plus,S:(a,b)=>plus(a,b,-1),M:times,is0:a=>!a.length,from:n=>mod(n)?[mod(n)]:[]};
function pow(F,a,n){let z=F.one;while(n--)z=F.M(z,a);return z}
function ext(B,pol){let d=pol.length,norm=a=>{while(a.length&&B.is0(a.at(-1)))a.pop();return a},L=a=>norm([a]),zero=[],one=L(B.one),X=[B.zero,B.one],A=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.A(a[i]||B.zero,b[i]||B.zero))),S=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.S(a[i]||B.zero,b[i]||B.zero)));
function M(a,b){if(!a.length||!b.length)return[];let r=Array.from({length:a.length+b.length-1},()=>B.zero);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=B.A(r[i+j],B.M(a[i],b[j]));for(let i=r.length-1;i>=d;i--){let t=r[i];if(B.is0(t))continue;for(let j=0;j<d;j++)r[i-d+j]=B.S(r[i-d+j],B.M(t,pol[j]))}return norm(r.slice(0,d))}
function detNorm(a){let cols=[],r=a;for(let i=0;i<d;i++){cols.push(Array.from({length:d},(_,j)=>r[j]||B.zero));r=M(r,X)}
// Expand row r according to sorted remaining columns, recursively memoize remaining-column mask.
let cache=new Map;function dt(mask){if(!mask)return B.one;if(cache.has(mask))return cache.get(mask);let ids=[];for(let i=0;i<d;i++)if(mask>>i&1)ids.push(i);let row=d-ids.length,s=B.zero;for(let j=0;j<ids.length;j++){let col=ids[j],e=cols[col][row];if(B.is0(e))continue;let t=B.M(e,dt(mask^(1<<col)));s=j%2?B.S(s,t):B.A(s,t)}cache.set(mask,s);return s}return dt((1<<d)-1)}
return{B,L,X,zero,one,A,S,M,is0:a=>!a.length,from:n=>L(B.from(n)),norm:detNorm}}
function run(mode){let K=[0,1],k2=Poly.M(K,K),k3=Poly.M(k2,K),A=ext(Poly,[Poly.S(K,Poly.A(k2,k3)),[],Poly.S([],K),[],[2],[]]),R=A,K0=A.L(K),q1=A.X,q2=A.S(A.zero,q1);
if(mode){let q1s=A.M(q1,q1);R=ext(A,[A.S(A.S(A.M(q1s,q1s),q1s),K0),A.zero,A.S(q1s,A.one),A.zero]);K0=R.L(K0);q1=R.L(q1);q2=R.X}
const p=(x,n)=>pow(R,x,n),sub=R.S,add=R.A,mul=R.M,o=R.one,k=sub(o,K0),L1=sub(mul(q1,sub(k,p(q1,2))),K0),L2=sub(mul(q2,sub(k,p(q2,2))),K0),H=p(sub(q1,q2),2),En=mul(sub(k,H),add(L1,L2)),G=mul(p(K0,2),H),SN=sub(mul(En,add(o,p(q1,3))),mul(p(L1,2),H));
let Z=ext(R,[sub(R.zero,p(K0,3)),R.zero]),En0=Z.L(En),G0=Z.L(G),SN0=Z.L(SN),L0=Z.L(L1),Kz=Z.L(K0),Q=Z.M(Z.from(2),Z.M(Z.X,En0)),TN=Z.A(Z.M(Z.from(2),SN0),Q),UN=Z.S(Z.M(Z.from(2),SN0),Q);
let V=ext(Z,[Z.S(Z.zero,Z.M(TN,G0)),Z.zero]),E=V.L(En0),g=V.L(G0),u=V.L(UN),l=V.L(L0),k0=V.L(Kz);
let JJ=V.A(V.M(k0,V.X),V.M(l,g)),NN=V.A(V.M(V.X,l),V.M(k0,E)),jj=pow(V,JJ,2),nn=pow(V,NN,2),M=V.S(V.M(u,jj),V.M(g,nn)),D=V.M(E,jj),m2=pow(V,M,2),d2=pow(V,D,2),P=V.S(V.M(V.M(m2,V.A(m2,d2)),JJ),V.M(V.M(E,pow(V,V.A(M,D),3)),pow(V,NN,3)));
let normDelta=Z.norm(V.norm(P)),n1=mode?R.norm(normDelta):normDelta,out=A.norm(n1);return{out,n1,normDelta}}
let result=[];for(let m=0;m<2;m++){let d=run(m),e=DATA.norms[m];for(let k of ['out','n1','normDelta'])if(JSON.stringify(d[k])!==JSON.stringify(e[k]))throw Error('norm mismatch '+[m,k]);let f=d.out.slice(d.out.findIndex(x=>x));let multiplicities=[];function divrem(a,b){let r=a.slice(),q=Array(Math.max(0,a.length-b.length+1)).fill(0);for(let k=r.length-b.length;k>=0;k--){let t=mod((r[k+b.length-1]||0)*b.at(-1));q[k]=t;if(t)for(let j=0;j<b.length;j++)r[k+j]=mod(r[k+j]-t*b[j])}return[trim(q),trim(r)]}
for(let w of DATA.Fs[m]){let p=[...w].map(Number),v=0;while(f.length>=p.length){let[q,r]=divrem(f,p);if(r.length)break;f=q;v++}if(!v)throw Error('missing factor');multiplicities.push(v)}if(f.length!==1)throw Error('unfactored');result.push({m,degree:d.out.length-1,matchAllIntermediate:true,multiplicities})}return result
}
const r=auditNorms(NORMS);if(JSON.stringify(r)!=="[{\"m\":0,\"degree\":1317,\"matchAllIntermediate\":true,\"multiplicities\":[20,24,2,2,4,4,2,1,1,1]},{\"m\":1,\"degree\":4662,\"matchAllIntermediate\":true,\"multiplicities\":[704,20,20,2,2,1,4,2,1,2,2,4,1,1,1,1,1,1,1]}]")throw Error('cold norm mismatch');console.log(JSON.stringify(r));
