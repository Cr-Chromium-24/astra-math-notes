// F3 sparse bivariate polynomial and rational operations.
const md=x=>(x%3+3)%3,zero=new Map(),C=n=>md(n)?new Map([['0,0',md(n)]]):new Map(),V=i=>new Map([[i===0?'1,0':'0,1',1]]);
function add(a,b){let z=new Map(a);for(let[k,x]of b){let v=md((z.get(k)||0)+x);if(v)z.set(k,v);else z.delete(k)}return z}
function neg(a){return new Map([...a].map(([k,n])=>[k,md(-n)]))}
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){let z=new Map;for(let[k,x]of a)for(let[j,y]of b){let ks=k.split(',').map(Number),js=j.split(',').map(Number),key=[ks[0]+js[0],ks[1]+js[1]].join(','),v=md((z.get(key)||0)+x*y);if(v)z.set(key,v);else z.delete(key)}return z}
function pow(a,n){let b=C(1);while(n){if(n%2)b=mul(b,a);a=mul(a,a);n>>=1;}return b}
function deg(f,i){return Math.max(-1,...[...f.keys()].map(k=>+k.split(',')[i]))}
let a=V(0),c=V(1),one=C(1),t2=pow(a,2),c2=pow(c,2),bn=neg(add(t2,one)),bd=a;
let d=sub(t2,c2);
let Dn=sub(pow(bn,2),mul(t2,pow(bd,2))),Dd=pow(bd,2);
let x=add(d,one),y=add(mul(x,Dd),Dn),Pn=mul(x,y),Pd=Dd;
let F1=sub(mul(pow(Pn,2),sub(Pd,Pn)),mul(pow(Dn,2),Pd)); // p^2(1-p)-D^2=0
// G(r,b): d_b=b²-r²; r numerator rn,den rd. For z=d, F=d²(d²+1)/(d+1)^3.
function G(rn,rd){let D0=mul(pow(bd,2),pow(rd,2)),Dn=sub(mul(pow(bn,2),pow(rd,2)),mul(pow(rn,2),pow(bd,2)));
let num=mul(pow(Dn,2),add(pow(Dn,2),pow(D0,2))),den=mul(D0,pow(add(Dn,D0),3));
// divide by r³
return[mul(num,pow(rd,3)),mul(den,pow(rn,3))]}
let r1n=add(mul(a,c),one),r1d=add(a,c),[u,v]=G(c,one),[w,z]=G(r1n,r1d),F2=sub(mul(u,z),mul(w,v));
function extractF(f){let d=deg(f,1),r=Array.from({length:d+1},()=>[]);for(let[k,x]of f){let[a,c]=k.split(',').map(Number);r[c][a]=x}return r.map(s=>Array.from({length:s.length},(_,i)=>s[i]||0))}

function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function pa(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)+(b[i]||0));return trim(z)}
function ps(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)-(b[i]||0));return trim(z)}
function pm(a,b){if(!a.length||!b.length)return[];let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])z[i+j]=md(z[i+j]+a[i]*b[j]);return trim(z)}
function pd(a,b,exact=false){if(!b.length)throw Error('zero');a=[...a];let q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){let k=a.length-b.length,c=md(a.at(-1)*b.at(-1));q[k]=c;for(let i=0;i<b.length;i++)a[i+k]=md(a[i+k]-c*b[i]);trim(a)}if(exact&&a.length)throw Error('nonexact division');return[trim(q),a]}
function monic(a){return a.length&&a.at(-1)===2?a.map(x=>md(2*x)):a}
function pg(a,b){while(b.length){let r=pd(a,b)[1];a=b;b=r}return monic(a)}
function res(f,g){let n=f.length-1,m=g.length-1,N=n+m,M=Array.from({length:N},()=>Array.from({length:N},()=>[]));for(let j=0;j<m;j++)for(let i=0;i<=n;i++)M[j][i+j]=f[n-i].slice();for(let j=0;j<n;j++)for(let i=0;i<=m;i++)M[m+j][i+j]=g[m-i].slice();let den=[1],sign=1;
for(let k=0;k<N-1;k++){let t=k;while(t<N&&!M[t][k].length)t++;if(t===N)return[];if(t!==k){[M[t],M[k]]=[M[k],M[t]];sign=md(-sign)}let v=M[k][k];for(let i=k+1;i<N;i++)for(let j=k+1;j<N;j++)M[i][j]=pd(ps(pm(M[i][j],v),pm(M[i][k],M[k][j])),den,true)[0];den=v;for(let i=k+1;i<N;i++)M[i][k]=[];}
return monic(M[N-1][N-1]);}
let raw=res(extractF(F1),extractF(F2));

function deriv(f){return trim(f.slice(1).map((n,i)=>md(n*(i+1))))}
function pth(f){let r=[];for(let i=0;i<f.length;i++){if(i%3!==0&&f[i])throw Error('not pth');if(i%3===0)r.push(f[i]);}return trim(r)}
function rad(f){if(f.length<=1)return[1];let d=deriv(f);if(!d.length)return rad(pth(f));let g=pg(f,d),h=pd(f,g,true)[0],r=rad(g);return monic(pm(h,pd(r,pg(r,h),true)[0]))}
function mm(a,b,f){return pd(pm(a,b),f)[1]}
function ppow(a,n,f){let r=[1];n=BigInt(n);while(n){if(n&1n)r=mm(r,a,f);a=mm(a,a,f);n>>=1n;}return r}
function dd(f){let res=[],x=[0,1],v=x;for(let d=1;2*d<f.length;d++){v=ppow(v,3n,f);let h=pg(f,ps(v,x));if(h.length>1){res.push([d,h]);f=pd(f,h,true)[0];if(f.length===1)break;v=pd(v,f)[1];}}if(f.length>1)res.push([f.length-1,f]);return res;}

function isOddT(f){let d=f.length-1;if(pg(f,[2,1]).length>1||pg(f,[1,1]).length>1)return'bad';let N=3n**BigInt(d)-1n;while(N%2n===0n)N/=2n;return ps(ppow([1,1],N,f),ppow([2,1],N,f)).length===0}
const words=["21","11","01","20201","10100000201","222100200220001211121","212200200120001112111","10102010202010200020101","2001210111000000210211120001011001112121","1001110121000000110221220001012001211111","201020002000001000001010000000100000100000101","11002012100211221021020120122011120220100102202021","21001022200221122011020110221021220210200102101011"],fs=words.map(w=>Array.from(w,Number));function ok(b,m){if(!b)throw Error(m)}
ok(raw.length===493&&rad(raw).length===300,'resultant degree');ok(fs.reduce((a,b)=>pm(a,b),[1]).join('')===rad(raw).join(''),'complete squarefree certificate');
let orders=[];for(let f of fs){let d=f.length-1,x=[0,1]; // exact Rabin irreducibility test
ok(ps(ppow(x,3n**BigInt(d),f),pd(x,f)[1]).length===0,'Frobenius');
for(let q=2;q<=d;q++){if(d%q)continue;let prime=true;for(let j=2;j*j<=q;j++)if(q%j===0)prime=false;if(prime)ok(pg(f,ps(ppow(x,3n**BigInt(d/q),f),x)).length===1,'irreducibility');}
let odd=isOddT(f);if(odd===true){let N=d===4?5n:d===22?44287n:d===44?15690529805n:0n;ok(N>0n,'unexpected odd factor');let num=[1,1],den=[2,1],same=n=>ps(ppow(num,n,f),ppow(den,n,f)).length===0;ok(same(N),'order upper');let P=d===4?[5]:d===22?[67,661]:[5,5501,570461];ok(P.reduce((a,b)=>a*BigInt(b),1n)===N,'factorization');for(let p of P){for(let j=2;j*j<=p;j++)ok(p%j!==0,'prime');ok(!same(N/BigInt(p)),'exact order');}orders.push(String(N));}}
ok(orders.join(',')==='5,44287,15690529805','order menu');
console.log(JSON.stringify({F1:[deg(F1,0),deg(F1,1)],F2:[deg(F2,0),deg(F2,1)],resultantDegree:raw.length-1,squarefreeDegree:rad(raw).length-1,factorDegrees:fs.map(f=>f.length-1),oddOrders:orders}));


// Specialize both necessary equations at each remaining irreducible factor.
// Coefficients of all polynomials are ascending.
const certs=[{"f":"10102010202010200020101","c":"0201010101010001000201","l":67,"g":"1011022122122002102102","b":7,"full":[42,44,4],"P":["0020102010200020202","000000202020202000002"],"Plog":[0,0]},{"f":"201020002000001000001010000000100000100000101","c":"020102020202000200000100020002000202000001","l":5501,"g":"2012101211200000001201010001200020102011212","b":459,"full":[4043,4045,4],"P":["12122102110002211021001112201002112020010122","1010102000101020200010100010101020200020202"],"Plog":[2420,0]}];
function fromWord(w){return trim(Array.from(w,Number))}
function fieldCheck(cert){
  let f=fromWord(cert.f),d=f.length-1,q=3n**BigInt(d),a=[0,1],c=fromWord(cert.c);
  const m=(x,y)=>mm(x,y,f), ex=(x,n)=>ppow(x,n,f), eq=(x,y)=>ps(x,y).length===0, iv=x=>{ok(x.length,'nonzero denominator');return ex(x,q-2n)},div=(x,y)=>m(x,iv(y));
  let norm = arr => {while(arr.length&&!arr.at(-1).length)arr.pop();return arr};
  function fpRem(x,y){x=x.map(t=>t.slice());norm(x);ok(y.length,'zero polynomial divisor');let yi=iv(y.at(-1));while(x.length>=y.length){let k=x.length-y.length,z=m(x.at(-1),yi);for(let j=0;j<y.length;j++)x[j+k]=ps(x[j+k],m(y[j],z));norm(x)}return x}
  function fpGcd(x,y){norm(x);norm(y);while(y.length){let t=fpRem(x,y);x=y;y=t}let xi=iv(x.at(-1));return x.map(t=>m(t,xi))}
  let F=extractF(F1).map(x=>pd(trim(x),f)[1]),G=extractF(F2).map(x=>pd(trim(x),f)[1]);
  let gcd=fpGcd(F,G);
  ok(gcd.length===2&&eq(gcd[1],[1])&&eq(gcd[0],ps([],c)),'unique root in algebraic closure');
  let T=div(pa(a,[1]),ps(a,[1])),U=m(T,T),X2=div(pa(c,[1]),ps(c,[1])),X1=m(T,X2),X0=m(T,X1);
  let full=[X2,X1,U],l=cert.l,base=fromWord(cert.g),b=cert.b;
  for(let j=2;j*j<=l;j++)ok(l%j!==0,'prime modulus');
  ok((q-1n)%BigInt(l)===0n&&!eq(base,[1])&&eq(ex(base,BigInt(l)),[1]),'character basis exact order');
  function proj(w){return ex(w,(q-1n)/BigInt(l))}
  for(let i=0;i<3;i++)ok(eq(proj(full[i]),ex(base,BigInt(cert.full[i]))),'self log certificate');
  let amps=full.map(w=>ps(pa(w,iv(w)),[2]));
  for(let j=1;j<=2;j++){
    let A=amps[0],B=amps[j],AB=m(A,B),C=pa(pa(A,B),AB),trace=ps(div(m(C,C),AB),[2]),P=fromWord(cert.P[j-1]);
    ok(eq(pa(P,iv(P)),trace),'genuine doubled-cross trace root');
    ok(eq(proj(P),ex(base,BigInt(cert.Plog[j-1]))),'doubled-cross log certificate');
  }
  let s=cert.full.map(k=>(k*b)%l),p=cert.Plog.map(k=>(k*b)%l);
  ok(s.every(x=>l<3*x&&3*x<2*l),'strict self phases');
  ok(p.every(x=>3*x<l||3*x>2*l),'strict double cross phases');
  return{degree:d,uniqueCore2:c.join(''),l,b,selfPhases:s,doubleCrossPhases:p};
}
ok(certs.length===2&&certs[0].f===words[7]&&certs[1].f===words[10],'all odd multi-prime factors');
console.log(JSON.stringify({selectorChecks:certs.map(fieldCheck)}));
