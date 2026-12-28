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
const assert=(v,m)=>{if(!v)throw Error(m)};
assert(div(N,D)[1].length===1 && div(N,D)[1][0]===i,"no simultaneous exceptional D=N=0");
assert(eGen[0].length===307 && eGen[1].length===91,"generic degrees");
assert(eThird[0].length===42 && eThird[1].length===6,"affine degrees");
for(const p of [eGen[0],eThird[0]])assert(p.length>1,"nonzero");
console.log(JSON.stringify({genericNumeratorDegree:eGen[0].length-1,genericDenominatorDegree:eGen[1].length-1, affineNumeratorDegree:eThird[0].length-1, affineDenominatorDegree:eThird[1].length-1, exceptionalRemainder:div(N,D)[1], genericSquarefreeDegree:sqfree(eGen[0]).length-1,affineSquarefreeDegree:sqfree(eThird[0]).length-1}));
