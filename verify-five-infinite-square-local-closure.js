/* Author verifier. Two independent implementations of F9 polynomial arithmetic cover the parameter identities and the finite quotient fibers. The coefficient a+bi is encoded a+3b (a,b in 0..2). No primality or irreducibility of the five generic block polynomials is assumed. */
const fBlocks=[[2,4,1],[3,3,4,6,1,2],[4,8,8,7,2,2],[3,4,0,2,5,8,1,5,6,7,0,0,6,3,1],[7,0,1,5,8,1,1,5,7,7,5,2,8,2,1,2,0,8,8,7,1,5,4,1,3,8,6,1,2,1,5,3,3,2,0,1,6,1,3,7,3,2,7,1,6,4,8,3,2,5,7,2,6,8,5,7,7,8,7,1,7,2,2,1,3,8,5,6,4,8,8,1,4,2,6,5,7,4,7,8,0,7,6,6,1,2,4,3,6,6,2,7,7,8,8,5,3,4,2,1,4,0,4,3,2,5,2,1,0,8,3,3,1,5,1,4,5,2,3,8,1,5,1,4,1,5,2,8,0,4,5,8,6,2,1,0,0,1,1,7,8,3,2,6,0,3,0,5,6,2,8,4,6,5,4,1,7,3,2,3,6,8,7,7,8,3,5,8,3,1,1,5,3,2,6,4,1,6,7,6,0,8,4,1,2,3,1,5,7,7,7,7,7,4,0,3,8,2,1,4,6,3,3,6,0,1,2,6,8,5,8,5,8,6,8,4,0,2,4,6,1,2,8,7,4,7,5,4,0,4,3,5,4,2,8,5,4,8,7,7,1,7,5,5,2,2,5,3,1,1,8,7,3,7,3,1,0,0,7,7,1,1,5,2,2,1,8,2,4,0,1,0,2,1]];
const params=(()=>{
const M=n=>(n%3+3)%3, mk=(a,b=0)=>M(a)+3*M(b),re=z=>z%3,im=z=>Math.floor(z/3);
const ff=(a,b)=>mk(re(a)+re(b),im(a)+im(b)),nf=a=>mk(-re(a),-im(a)),sf=(a,b)=>ff(a,nf(b)),mf=(a,b)=>mk(re(a)*re(b)-im(a)*im(b),re(a)*im(b)+im(a)*re(b));
const pf=(a,n)=>{let o=1;for(;n;n=Math.floor(n/2),a=mf(a,a))if(n%2)o=mf(o,a);return o},iv=a=>pf(a,7),i=3;
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a},o=[1],X=[0,1],I=[i];
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,j)=>ff(a[j]||0,b[j]||0)))}
const sc=(a,n)=>trim(a.map(v=>mf(v,n))),sub=(a,b)=>add(a,sc(b,2));
function mul(a,b){let c=new Array(Math.max(0,a.length+b.length-1)).fill(0);for(let j=0;j<a.length;j++)if(a[j])for(let k=0;k<b.length;k++)if(b[k])c[j+k]=ff(c[j+k],mf(a[j],b[k]));return trim(c)}
function pow(a,n){let b=o;for(;n;n=Math.floor(n/2),a=n?mul(a,a):a)if(n%2)b=mul(b,a);return b}
function div(a,b){if(!b.length)throw Error("0 div");let c=[];a=a.slice();while(a.length>=b.length){let d=a.length-b.length,k=mf(a.at(-1),iv(b.at(-1)));c[d]=k;for(let j=0;j<b.length;j++)a[j+d]=sf(a[j+d],mf(k,b[j]));trim(a)}return [Array.from(c,k=>k||0),a]}
function gcd(a,b){while(b.length){let r=div(a,b)[1];a=b;b=r}return a.length?sc(a,iv(a.at(-1))):[]}
function frac(a,b=o){if(!b.length)throw Error('zero');if(!a.length)return [[],o];let g=gcd(a,b);a=div(a,g)[0];b=div(b,g)[0];let m=iv(b.at(-1));return [sc(a,m),sc(b,m)]}
const plus=([a,b],[c,d])=>frac(add(mul(a,d),mul(b,c)),mul(b,d)),times=([a,b],[c,d])=>frac(mul(a,c),mul(b,d)),minus=(a,[c,d])=>plus(a,[sc(c,2),d]),pr=([a,b],n)=>[pow(a,n),pow(b,n)],co=k=>[[k],o],rr=x=>[x,o],fscale=([a,b],k)=>[sc(a,k),b];
function R(x,ii){return plus(plus(fscale(pr(x,9),2),pr(x,6)),plus(fscale(pr(x,3),mf(2,ii)),plus(fscale(pr(x,2),2),fscale(x,ff(1,mf(2,ii))))))}
function E(x,Y,ii){let A=fscale(plus(co(1),x),nf(ii)),B=minus(x,co(ii)),r=R(x,ii);return plus(times(pr(minus(A,B),18),pr(Y,2)),plus(times(times(pr(plus(A,B),9),pr(r,2)),Y),pr(r,4)))}
const v=d=>mul(pow(d,4),pow(add(pow(d,2),o),2));
const D=sub(sc(sub(X,o),i),o), V=v(X),W=v(sub(X,I)), N=sub(W,V);
const k3=frac(N,pow(D,3)),l3=minus(frac(mul(V,pow(D,3)),N),rr(pow(add(X,o),6)));
const eGen=E(l3,pr(k3,9),nf(i));
const eThird=E(rr(X),times(pr(R(rr(add(X,I)),i),2),frac(o,pow(X,9))),i);
const derivative=p=>trim(p.slice(1).map((c,j)=>mf(c,(j+1)%3)));
function sqfree(p){
 if(p.length<=1)return o;
 let dp=derivative(p);if(!dp.length){let cube=[];for(let j=0;j<p.length;j+=3)cube.push(pf(p[j],3));return sqfree(cube);}
 let g=gcd(p,dp),w=div(p,g)[0];if(g.length<=1)return sc(w,iv(w.at(-1)));
 let tail=sqfree(g);return sc(mul(w,div(tail,gcd(tail,w))[0]),iv(w.at(-1)));
}

function exceptions(side){let d=X,eq=sub(v(d),pow(sub(pow(d,6),o),2)),own=sc(pow(add(d,o),2),2);
let l=side==="L"?own:sub(own,I),h=add(l,I),c=add(own,d),z=side==="L"?sub(c,h):sub(c,l),other=side==="L"?h:l;
let B=add(pow(add(o,z),2),other),Ek=E(rr(l),pr(frac(v(z),pow(B,3)),3),i);
return {side,p:eq,deg:gcd(eq,Ek[0]),B:gcd(eq,B),poles:gcd(eq,Ek[1]),d0:gcd(eq,mul(X,add(pow(X,2),o)))};} 
const y=times(pr(R(rr(add(X,I)),i),2),frac(o,pow(X,9)));
const lc1=E(rr(X),y,nf(i));
const aMinus=rr(sc(add(X,o),i));
const lc0=minus(times(pr(aMinus,9),y),pr(R(rr(X),nf(i)),2));
const pass3=gcd(eThird[0],mul(lc1[0],lc0[0]));
function ecoef(x,ii){let A=sc(add(o,x),nf(ii)),B=sub(x,[ii]),r=R(rr(x),ii)[0];return [pow(sub(A,B),18),mul(pow(add(A,B),9),pow(r,2)),pow(r,4)]}
function resultant23([a,b,c],[d,e,f]){return sub(pow(sub(mul(a,f),mul(c,d)),2),mul(sub(mul(a,e),mul(b,d)),sub(mul(b,f),mul(c,e))))}
const ep=ecoef(X,i),em=ecoef(X,nf(i)),az=sc(add(X,o),i),rz=R(rr(X),nf(i))[0],lin=[[],pow(az,9),sc(pow(rz,2),2)];
const rh=R(rr(add(X,I)),i)[0],pzero=gcd(rh,mul(resultant23(ep,em),resultant23(ep,lin)));
const assert=(b,m)=>{if(!b)throw Error(m)},monic=p=>sc(p,iv(p.at(-1)));
const same=(a,b)=>a.join()===b.join();
let product=o;for(let p of fBlocks)product=mul(product,p);
assert(same(monic(product),monic(sqfree(eGen[0]))),"root-cover product");
for(let side of ["L","H"]){let b=exceptions(side);assert(same(b.deg,o)&&same(b.B,o),"degenerate pair "+side);}
assert(same(pass3,pow(add(pow(X,2),o),4)),"third affine with nonzero highest carry");
assert(same(pzero,mul(X,add(pow(X,2),o))),"third affine zero highest carry");
assert(same(div(R(rr(X),i)[0],add(pow(X,2),o))[1],[]),"R(+/-i)=0");
return [l3,k3];})();
(()=>{
const af=[],sf=[],mf=[],iv=[];
for(let a=0;a<9;a++)for(let b=0;b<9;b++){let aa=a%3,ab=a/3|0,ba=b%3,bb=b/3|0;af[a*9+b]=(aa+ba)%3+3*((ab+bb)%3);sf[a*9+b]=(aa-ba+3)%3+3*((ab-bb+3)%3);mf[a*9+b]=(aa*ba-ab*bb+6)%3+3*((aa*bb+ab*ba)%3);if(mf[a*9+b]===1)iv[a]=b;}
const trim=p=>{while(p.length&&!p.at(-1))p.pop();return p},base0=[],base1=[1],xx=[0,1],I=[3];
const add=(a,b)=>{let z=new Array(Math.max(a.length,b.length));for(let j=0;j<z.length;j++)z[j]=af[9*(a[j]||0)+(b[j]||0)];return trim(z)};
const sub=(a,b)=>{let z=new Array(Math.max(a.length,b.length));for(let j=0;j<z.length;j++)z[j]=sf[9*(a[j]||0)+(b[j]||0)];return trim(z)};
const sc=(a,k)=>trim(a.map(x=>mf[9*k+x]));function mul(a,b){if(!a.length||!b.length)return [];let c=new Array(a.length+b.length-1).fill(0);for(let j=0;j<a.length;j++){if(!a[j])continue;let k0=9*a[j];for(let k=0;k<b.length;k++)c[j+k]=af[c[j+k]*9+mf[k0+b[k]]]}return trim(c)}
function div(a,b){if(!b.length)throw Error("division by 0");let z=[];a=a.slice();let inv=iv[b.at(-1)];while(a.length>=b.length){let d=a.length-b.length,k=mf[a.at(-1)*9+inv];z[d]=k;for(let j=0;j<b.length;j++)a[d+j]=sf[9*a[d+j]+mf[9*k+b[j]]];trim(a)}return [Array.from(z,x=>x||0),a]}
function field(P){const mm=(a,b)=>div(mul(a,b),P)[1];function inverse(a){let b=P,u=[1],v=[];while(b.length){let [q,r]=div(a,b);[a,b]=[b,r];[u,v]=[v,sub(u,mul(q,v))]}if(a.length!==1)throw Error('split:'+JSON.stringify(a));return div(sc(u,iv[a[0]]),P)[1]}function pw(a,n){let b=[1];for(;n;n=Math.floor(n/2)){if(n%2)b=mm(a,b);if(n>1)a=mm(a,a)}return b}
const rational=rf=>mm(div(rf[0],P)[1],inverse(div(rf[1],P)[1]));
const tighten=a=>{while(a.length&&!a.at(-1).length)a.pop();return a};
const plus=(a,b)=>tighten(Array.from({length:Math.max(a.length,b.length)},(_,j)=>add(a[j]||[],b[j]||[])));
const minus=(a,b)=>tighten(Array.from({length:Math.max(a.length,b.length)},(_,j)=>sub(a[j]||[],b[j]||[])));
const mult=(a,b)=>{if(!a.length||!b.length)return [];let c=Array.from({length:a.length+b.length-1},()=>[]);for(let j=0;j<a.length;j++)for(let k=0;k<b.length;k++)c[j+k]=add(c[j+k],mm(a[j],b[k]));return tighten(c)};
function powerp(a,n){let b=[[1]];for(;n;n=Math.floor(n/2)){if(n%2)b=mult(a,b);if(n>1)a=mult(a,a)}return b}
function gcdP(a,b){while(b.length){let inv=inverse(b.at(-1));a=a.slice();while(a.length>=b.length){let d=a.length-b.length,w=mm(a.at(-1),inv);for(let j=0;j<b.length;j++)a[j+d]=sub(a[j+d],mm(w,b[j]));tighten(a)}[a,b]=[b,a]}let inv=inverse(a.at(-1));return a.map(c=>mm(c,inv))}
const U=[[],[1]],uno=[[1]];
function constraint(J,K9,hard){let j=[J],d=minus(j,U),B=plus(powerp(plus(uno,d),2),U),A=mult(plus(uno,U),powerp(plus(uno,d),2)),V=mult(powerp(d,4),powerp(plus(powerp(d,2),uno),2));let G1=plus(plus(mult([pw(K9,2)],powerp(minus(A,B),6)),mult(mult([K9],powerp(plus(A,B),3)),V)),powerp(V,2));
if(hard)return G1;let G0=minus(V,mult([K9],powerp(A,3)));return mult(mult(B,G0),G1)}
function filterGeneric(l3,k3){let L=rational(l3),K9=pw(rational(k3),3),H=sub(L,I),C=add(L,pw(div(xx,P)[1],3));if(!L.length)return {deg:P.length-1,reason:'illegal l=0'};let A1=constraint(L,K9,true),A2=constraint(H,K9,false),g=gcdP(A1,A2);let g0=g.length-1;if(g.length>1)g=gcdP(g,constraint(C,K9,false));return {deg:P.length-1,g0,g1:g.length-1}}
return {filterGeneric};}

const rows=fBlocks.map(p=>field(p).filterGeneric(...params));
if(rows.some((r,j)=>j<2?r.reason!=="illegal l=0":r.g0!==0))throw Error("generic fourth-point certificate: "+JSON.stringify(rows));
console.log(JSON.stringify({generic:rows,degenerateBoth:"gcd=1",affineThirdNonzero:"(l*l+1)^4",affineThirdZero:"l(l*l+1)",PASS:true}));
})();
