const md=x=>(x%3+3)%3;function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function pa(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)+(b[i]||0));return trim(z)}
function ps(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)-(b[i]||0));return trim(z)}
function pm(a,b){if(!a.length||!b.length)return[];let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])z[i+j]=md(z[i+j]+a[i]*b[j]);return trim(z)}
function pd(a,b,exact=false){if(!b.length)throw Error('zero');a=[...a];let q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){let k=a.length-b.length,c=md(a.at(-1)*b.at(-1));q[k]=c;for(let i=0;i<b.length;i++)a[i+k]=md(a[i+k]-c*b[i]);trim(a)}if(exact&&a.length)throw Error('nonexact division');return[trim(q),a]}
function monic(a){return a.length&&a.at(-1)===2?a.map(x=>md(2*x)):a}
function pg(a,b){while(b.length){let r=pd(a,b)[1];a=b;b=r}return monic(a)}
function mm(a,b,f){return pd(pm(a,b),f)[1]}
function ppow(a,n,f){let r=[1];n=BigInt(n);while(n){if(n&1n)r=mm(r,a,f);a=mm(a,a,f);n>>=1n;}return r}
;function ok(x,m){if(!x)throw Error(m)}function deriv(f){return trim(f.slice(1).map((n,i)=>md(n*(i+1))))}
function pth(f){let r=[];for(let i=0;i<f.length;i++){if(i%3!==0&&f[i])throw Error('not pth');if(i%3===0)r.push(f[i]);}return trim(r)}
function rad(f){if(f.length<=1)return[1];let d=deriv(f);if(!d.length)return rad(pth(f));let g=pg(f,d),h=pd(f,g,true)[0],r=rad(g);return monic(pm(h,pd(r,pg(r,h),true)[0]))}

function pfast(a,b){if(!a.length||!b.length)return[];if(Math.min(a.length,b.length)<32)return pm(a,b);
 let W=4*Math.min(a.length,b.length)<65536?4:8;ok(4*Math.min(a.length,b.length)<16**W,'packing carry bound');let hex=a=>a.slice().reverse().map(x=>x.toString(16).padStart(W,'0')).join('');let s=(BigInt('0x'+hex(a))*BigInt('0x'+hex(b))).toString(16).padStart(W*(a.length+b.length-1),'0'),r=[];for(let i=s.length;i>0;i-=W)r.push(parseInt(s.slice(i-W,i),16)%3);return trim(r)}
function reduceFast(f){
 let d=f.length-1,rf=f.slice().reverse(),g=[f.at(-1)];for(let n=2;g.length<2*d+2&&n<=4*d+8;n*=2){
  let h=pfast(rf.slice(0,n),g).slice(0,n);h=ps([2],h);g=pfast(g,h).slice(0,n);g.length=n;for(let i=0;i<n;i++)if(g[i]===undefined)g[i]=0;
 }
 function rem(a){a=trim(a);let k=a.length-f.length;if(k<0)return a;
  if(k<8)return pd(a,f)[1];
  let qrev=pfast(a.slice().reverse().slice(0,k+1),g.slice(0,k+1)).slice(0,k+1);qrev.length=k+1;for(let i=0;i<=k;i++)if(qrev[i]===undefined)qrev[i]=0;
  let q=qrev.reverse(),r=ps(a,pfast(trim(q),f));if(r.length>=f.length)throw Error('bad reduction '+[d,k,r.length]);return r;
 }
 return rem;
}
function cubeMod(a,rem){let b=Array(Math.max(0,3*a.length-2)).fill(0);for(let i=0;i<a.length;i++)b[3*i]=a[i];return rem(b)}
function ddfFast(f){let out=[],x=[0,1],v=x,rem=reduceFast(f);for(let d=1;2*d<f.length;d++){v=cubeMod(v,rem);let g=pg(f,ps(v,x));if(g.length>1){out.push([d,g]);f=pd(f,g,true)[0];if(f.length<=1)break;rem=reduceFast(f);v=rem(v)}}
 if(f.length>1)out.push([f.length-1,f]);return out}
function powFast(x,n,f){let rem=reduceFast(f),r=[1];while(n){if(n&1n)r=rem(pfast(r,x));x=rem(pfast(x,x));n>>=1n}return r}

const polyRing={zero:[],one:[1],add:pa,sub:ps,mul:pm,isZero:x=>!x.length,fromInt:n=>md(n)?[md(n)]:[],lim:()=>10000};
function finExt(B,relation){ // monic relation x^d + coeffs[0..d-1]
 let D=relation.length,z=B.zero,o=B.one;
 function norm(a){while(a.length&&B.isZero(a.at(-1)))a.pop();return a}
 const lift=x=>norm([x]),zero=[],one=lift(o),gen=[z,o],isZero=x=>!x.length;
 const add=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.add(a[i]||z,b[i]||z)));
 const sub=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.sub(a[i]||z,b[i]||z)));
 function mul(a,b){if(!a.length||!b.length)return[];let r=Array.from({length:a.length+b.length-1},()=>z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)if(!B.isZero(a[i])&&!B.isZero(b[j]))r[i+j]=B.add(r[i+j],B.mul(a[i],b[j]));
 for(let k=r.length-1;k>=D;k--)if(!B.isZero(r[k])){let x=r[k];for(let j=0;j<D;j++)if(!B.isZero(relation[j]))r[k-D+j]=B.sub(r[k-D+j],B.mul(x,relation[j]));}r.length=Math.min(r.length,D);return norm(r)}
 function pow(a,n){let x=one;while(n){if(n%2)x=mul(x,a);a=mul(a,a);n>>=1}return x}
 function normElt(a){if(!a.length)return z;
 if(D===2&&B.isZero(relation[1])){return B.add(B.mul(a[0]||z,a[0]||z),B.mul(relation[0],B.mul(a[1]||z,a[1]||z)))}
 let cols=[],u=a;for(let i=0;i<D;i++){cols.push(Array.from({length:D},(_,j)=>u[j]||z));u=mul(u,gen)}
 let dp=Array(1<<D).fill(z);dp[0]=o;
 for(let mask=0;mask<1<<D;mask++){if(B.isZero(dp[mask]))continue;let c=0;for(let j=0;j<D;j++)c+=(mask>>j)&1;if(c>=D)continue;for(let j=0;j<D;j++)if(!(mask>>j&1)&&!B.isZero(cols[c][j])){let v=B.mul(dp[mask],cols[c][j]),sign=0;for(let k=j+1;k<D;k++)sign^=(mask>>k)&1;let m=mask|1<<j;dp[m]=sign?B.sub(dp[m],v):B.add(dp[m],v)}}
 return dp[(1<<D)-1]
 }
 return {D,B,relation,zero,one,gen,lift,add,sub,mul,pow,isZero,normElt,fromInt:n=>lift(B.fromInt(n))}
}

function polyOver(B){
 const z=B.zero,o=B.one,isZero=B.isZero;
 const norm=a=>{while(a.length&&isZero(a.at(-1)))a.pop();return a};
 const add=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.add(a[i]||z,b[i]||z)));
 const sub=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.sub(a[i]||z,b[i]||z)));
 function mul(a,b){if(!a.length||!b.length)return[];let r=Array.from({length:a.length+b.length-1},()=>z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)if(!isZero(a[i])&&!isZero(b[j]))r[i+j]=B.add(r[i+j],B.mul(a[i],b[j]));return norm(r)}
 function pow(a,n){let r=[o];while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1}return r}
 function divMonic(a,b){a=a.slice();norm(a);let q=Array.from({length:Math.max(0,a.length-b.length+1)},()=>z);while(a.length>=b.length){let k=a.length-b.length,x=a.at(-1);q[k]=x;for(let j=0;j<b.length;j++)a[k+j]=B.sub(a[k+j],B.mul(x,b[j]));norm(a)}return [norm(q),a]}
 const lift=a=>norm([a]),zero=[],one=[o],gen=[z,o],fromInt=n=>lift(B.fromInt(n));
 function strip(a,fac){let count=0;while(a.length>=fac.length){let [q,r]=divMonic(a,fac);if(r.length)break;a=q;count++}return[a,count]}
 return {B,add,sub,mul,pow,norm,divMonic,lift,zero,one,gen,fromInt,strip,isZero:a=>!a.length}
}
function makeFour(){
 const B0={...polyRing,mul:pfast},K0=[0,1],k2=pm(K0,K0),k3=pm(k2,K0),z=B0.zero,o=B0.one;
 const A=finExt(B0,[ps(K0,pa(k2,k3)),z,ps(z,K0),z,[2],z]),Q=A.gen,K=A.lift(K0),R=finExt(A,[A.sub(A.zero,A.pow(K,3)),A.zero]),q=R.lift(Q),k=R.lift(K),Z=R.gen;
 const B=R.add(R.add(R.one,R.pow(q,3)),Z),L=R.sub(R.sub(R.mul(q,R.sub(R.one,k)),R.pow(q,3)),k),L3=R.pow(L,3),K3=R.pow(k,3);
 const P=polyOver(R),v=P.gen,v2=P.pow(v,2),g=P.sub(P.one,v2),Bc=P.lift(B),Zc=P.lift(Z),L3c=P.lift(L3),K3c=P.lift(K3);
 function carry(P,Bc,Zc,L3c,K3c,v2,g,J,N){
 let J2=P.pow(J,2),N2=P.pow(N,2),M=P.sub(P.mul(Bc,P.sub(P.mul(v2,J2),N2)),P.mul(Zc,P.mul(g,J2))),D=P.mul(g,J2),M2=P.pow(M,2),D2=P.pow(D,2);
 return P.sub(P.mul(P.mul(P.mul(K3c,M2),P.add(M2,D2)),J),P.mul(P.mul(P.mul(L3c,g),P.pow(P.add(M,D),3)),P.pow(N,3)));
 }
 let J1=P.mul(Bc,P.add(v,P.one)),N1=P.add(P.mul(Bc,v),g),P1=carry(P,Bc,Zc,L3c,K3c,v2,g,J1,N1);
 // case A: v2 angle of T^2 gives J0,N0.
 let bv2=P.mul(Bc,v2),J0=P.sub(P.sub(P.mul(Bc,v),bv2),g),N0=P.add(P.sub(P.zero,P.add(bv2,g)),P.mul(g,v)),PA=carry(P,Bc,Zc,L3c,K3c,v2,g,J0,N0);
 // case B: W=B w, W²=B(B v²−g Z), T-only.
 let E=finExt(P,[P.sub(P.zero,P.mul(Bc,P.sub(bv2,P.mul(g,Zc)))),P.zero]),W=E.gen;
 let J=E.sub(E.lift(Bc),W),N=E.sub(E.lift(g),W),V2=E.lift(v2),G=E.lift(g);
 // E is ring, carry function requires operations but no special poly features.
 let PB=E.normElt(carry(E,E.lift(Bc),E.zero,E.lift(L3c),E.lift(K3c),V2,G,J,N));
 function stripAll(f){let a,b,c;[f,a]=P.strip(f,[R.fromInt(1),R.one]);[f,b]=P.strip(f,[R.fromInt(2),R.one]);[f,c]=P.strip(f,[R.zero,R.one]);return {f,strip:[a,b,c],degree:f.length-1}}
 return {A,R,P,B,L3,K3,q,k,Z,P1:stripAll(P1),PA:stripAll(PA),PB:stripAll(PB)};
}

function minorDet(cols,B,n){
 if(n===0)return B.one;let dp=Array(1<<n).fill(B.zero);dp[0]=B.one;
 for(let mask=0;mask<1<<n;mask++){if(B.isZero(dp[mask]))continue;let c=0;for(let j=0;j<n;j++)c+=(mask>>j)&1;if(c>=n)continue;for(let j=0;j<n;j++)if(!(mask>>j&1)&&!B.isZero(cols[c][j])){let v=B.mul(dp[mask],cols[c][j]),sign=0;for(let k=j+1;k<n;k++)sign^=(mask>>k)&1;let m=mask|1<<j;dp[m]=sign?B.sub(dp[m],v):B.add(dp[m],v)}}
 return dp[(1<<n)-1]
}
function adjInv(A,c){
 let B=A.B,n=A.D;if(!c.length)throw Error('zero denominator');
 if(c.length===1)return {adj:A.one,den:c[0]};
 let cols=[],u=c;for(let i=0;i<n;i++){cols.push(Array.from({length:n},(_,j)=>u[j]||B.zero));u=A.mul(u,A.gen)}
 let adj=[];for(let j=0;j<n;j++){let a=minorDet(cols.filter((_,i)=>i!==j).map(col=>col.slice(1)),B,n-1);adj.push(j%2?B.sub(B.zero,a):a)}
 while(adj.length&&B.isZero(adj.at(-1)))adj.pop();let den=A.mul(c,adj);ok(den.length===1&&den[0].length,'singular A denominator');return {adj,den:den[0]};
}
function exactDivider(R,c){
 let A=R.B;if(!c.length)throw Error('zero denominator');
 if(c.length<=1&&c[0].length<=1){let den=c[0][0];return a=>a.map(u=>u.map(v=>v.length?pd(v,den,true)[0]:v))}
 let conj=[c[0]||A.zero,A.sub(A.zero,c[1]||A.zero)];while(conj.length&&A.isZero(conj.at(-1)))conj.pop();
 let N=R.mul(c,conj);ok(N.length===1,'quadratic norm scalar');let {adj,den}=adjInv(A,N[0]);let H=R.mul(conj,R.lift(adj));ok(JSON.stringify(R.mul(c,H))===JSON.stringify(R.lift(A.lift(den))),'norm inverse check');
 return function(a){let n=R.mul(a,H);return n.map(u=>u.map(v=>v.length?pd(v,den,true)[0]:v))}
}
function prem(P,a,b){
 let R=P.B,delta=a.length-b.length+1,L=b.at(-1),r=a.slice();
 while(r.length>=b.length&&r.length){let k=r.length-b.length,c=r.at(-1),u=r.map(v=>R.mul(v,L));for(let j=0;j<b.length;j++)u[j+k]=R.sub(u[j+k],R.mul(c,b[j]));P.norm(u);r=u;delta--}
 if(delta>0){let z=R.pow(L,delta);r=r.map(v=>R.mul(v,z));P.norm(r)}
 return r;
}
function pdeg(a){return Math.max(-1,...a.flatMap(c=>c.flatMap(u=>u.map(v=>v.length-1))))}

function pexactCache(b){
 if(b.length===1)return a=>a.map(x=>md(x*b[0]));let rf=b.slice().reverse(),g=[b.at(-1)];
 return function(a){if(!a.length)return[];let k=a.length-b.length;if(k<0)throw Error('nonexact short division');if(k<8)return pd(a,b,true)[0];let need=k+1;
 while(g.length<need){let n=2*g.length,u=pfast(rf.slice(0,n),g).slice(0,n);u=ps([2],u);g=pfast(g,u).slice(0,n);while(g.length<n)g.push(0)}
 let z=pfast(a.slice().reverse().slice(0,need),g.slice(0,need)).slice(0,need);while(z.length<need)z.push(0);let q=trim(z.reverse());ok(!ps(a,pfast(q,b)).length,'fast exact division check');return q}
}
function fastDivider(R,c){
 let A=R.B;if(!c.length)throw Error('zero denominator');
 if(c.length<=1&&c[0].length<=1){let div=pexactCache(c[0][0]);return a=>a.map(u=>u.map(div))}
 let conj=[c[0]||A.zero,A.sub(A.zero,c[1]||A.zero)];while(conj.length&&A.isZero(conj.at(-1)))conj.pop();
 let N=R.mul(c,conj);ok(N.length===1,'quadratic norm scalar');let {adj,den}=adjInv(A,N[0]);let H=R.mul(conj,R.lift(adj));ok(JSON.stringify(R.mul(c,H))===JSON.stringify(R.lift(A.lift(den))),'inverse check');let div=pexactCache(den);
 return a=>R.mul(a,H).map(u=>u.map(div));
}
function prepFour(which){
 let a=makeFour(),{R,P}=a,fac=[R.sub(a.B,R.one),R.zero,R.one];
 let [p,n]=P.strip(a.P1.f,fac),[q,m]=P.strip(which?a.PB.f:a.PA.f,fac);
 ok(n===1&&m===(which?2:1),'invalid core square factor multiplicity');
 if(which){ // PB even, norm P1 in variable v²
 let conj=p.map((c,i)=>i%2?R.sub(R.zero,c):c),p2=P.mul(p,conj);ok([...p2,...q].length>0,'nonzero');
 ok(p2.every((c,i)=>i%2===0||R.isZero(c))&&q.every((c,i)=>i%2===0||R.isZero(c)),'even polynomials');
 p=p2.filter((_,i)=>i%2===0);q=q.filter((_,i)=>i%2===0);
 }
 return {...a,f:q,g:p};
}
function fastSubFour(which){
 let {A,R,P,f,g}=prepFour(which),n=f.length-1,m=g.length-1,dd=n-m,neg=x=>R.sub(R.zero,x),stats=[];
 ok(n>=m&&A.normElt(R.normElt(f.at(-1))).length>0,'initial f generic degree');
 let h=prem(P,f,g);if((dd+1)%2)h=h.map(neg);let oldLC=g.at(-1),exp=dd+1;
 while(h.length){let k=h.length-1;stats.push({k,Kdeg:pdeg(h)});console.log(JSON.stringify({which,...stats.at(-1)}));
 ok(k===g.length-2,'unit degree drop');
 if(k===0){ok(A.normElt(R.normElt(g.at(-1))).length>0,'last degree-one generic');let Rnorm=R.normElt(h[0]),norm=A.normElt(Rnorm);return {stats,norm,Rnorm,Rlast:h[0]}};
 [f,g]=[g,h];
 let p=prem(P,f,g),div=fastDivider(R,oldLC);h=p.map(c=>{for(let i=0;i<exp;i++)c=div(c);return c});P.norm(h);oldLC=g.at(-1);exp=2;
 }
 return {stats,last:g};
}

function generalSubFour(which){
 let {A,R,P,f,g}=prepFour(which),n=f.length-1,m=g.length-1,d=n-m,neg=x=>R.sub(R.zero,x),stats=[];
 ok(n>=m&&A.normElt(R.normElt(f.at(-1))).length>0,'initial degree');
 let elems=[f.at(-1),g.at(-1)],exps=new Map;
 const plus=(map,i,e)=>{if(e)map.set(i,(map.get(i)||0)+e);if(!map.get(i))map.delete(i)};
 const addmap=(a,b,k)=>{for(let[i,e]of b)plus(a,i,e*k);return a}
 let h=prem(P,f,g);if((d+1)%2)h=h.map(neg);
 let lc=g.at(-1),lcIndex=1,c=neg(R.pow(lc,d)),cmap=new Map([[lcIndex,d]]),bmap=new Map(),step=0;
 while(h.length){let k=h.length-1,ni=elems.length;elems.push(h.at(-1));
  plus(exps,lcIndex,n-k-(n-m+1)*m);addmap(exps,bmap,m);
  stats.push({n,m,k,Kdeg:pdeg(h)});console.log(JSON.stringify({which,...stats.at(-1)}));
  if(k===0){ok(A.normElt(R.normElt(g.at(-1))).length>0,'last degree-one generic');plus(exps,ni,m);let nonzero=[...exps];
    let norms=nonzero.map(([i,e])=>({i,e,norm:A.normElt(R.normElt(elems[i]))}));
    ok(norms.every(a=>a.norm.length),'zero norm in resultant identity');
    return {stats,exps:nonzero,norms,Rlast:h[0],Rnorm:R.normElt(h[0])}
  }
  [f,g,n,m,d]=[g,h,m,k,m-k];
  let b=neg(R.mul(lc,R.pow(c,d))),p=prem(P,f,g),div=fastDivider(R,b);h=p.map(div);P.norm(h);
  bmap=addmap(new Map([[lcIndex,1]]),cmap,d);
  lc=g.at(-1);lcIndex=ni;
  if(d>1){let den=R.pow(c,d-1);c=fastDivider(R,den)(R.pow(neg(lc),d));cmap=addmap(new Map([[lcIndex,d]]),cmap,-(d-1));}else{c=neg(lc);cmap=new Map([[lcIndex,1]])}
 }
 return {stats,last:g};
}

function FF(f){
 const q=3n**BigInt(f.length-1),zero=[],one=[1],eq=(x,y)=>!ps(x,y).length,add=pa,sub=ps,mul=(x,y)=>mm(x,y,f),pow=(x,n)=>ppow(x,n,f),inv=x=>{ok(x.length,'zero inverse');return pow(x,q-2n)},div=(x,y)=>mul(x,inv(y)),isZero=x=>!x.length,fromInt=n=>md(n)?[md(n)]:[],key=x=>x.join(''),nth=n=>{n=BigInt(n);let r=[];while(n){r.push(Number(n%3n));n/=3n}return trim(r)};
 return {q,zero,one,eq,add,sub,mul,pow,inv,div,isZero,fromInt,key,nth};
}
function polylib(F){
 const {q,zero,one,eq,add,sub,mul,pow,inv,div,isZero,fromInt,key,nth}=F;
 const norm=x=>{while(x.length&&isZero(x.at(-1)))x.pop();return x};
 const pAdd=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||zero,b[i]||zero)));
 const pSub=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>sub(a[i]||zero,b[i]||zero)));
 function pMul(a,b){if(!a.length||!b.length)return[];let c=Array.from({length:a.length+b.length-1},()=>zero);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)if(!isZero(a[i])&&!isZero(b[j]))c[i+j]=add(c[i+j],mul(a[i],b[j]));return norm(c)}
 function pDiv(a,b){a=a.slice();norm(a);ok(b.length,'poly division by zero');let c=Array.from({length:Math.max(0,a.length-b.length+1)},()=>zero),l=inv(b.at(-1));while(a.length>=b.length){let k=a.length-b.length,v=mul(a.at(-1),l);c[k]=v;for(let j=0;j<b.length;j++)a[k+j]=sub(a[k+j],mul(v,b[j]));norm(a)}return[norm(c),a]}
 function pMonic(a){if(!a.length)return a;let l=inv(a.at(-1));return a.map(x=>mul(x,l))}
 function pGcd(a,b){while(b.length){let r=pDiv(a,b)[1];a=b;b=r}return pMonic(a)}
 function pMod(a,f){return pDiv(a,f)[1]}
 function pPow(a,n,f){let r=[one];n=BigInt(n);while(n){if(n&1n)r=pMod(pMul(r,a),f);a=pMod(pMul(a,a),f);n>>=1n}return r}
 const pDer=a=>norm(a.slice(1).map((v,i)=>mul(v,fromInt(i+1))));
 function ddf(f){let out=[],x=[zero,one],v=x;let i=1;while(2*i<f.length){v=pPow(v,q,f);let g=pGcd(f,pSub(v,x));if(g.length>1){out.push([i,g]);f=pDiv(f,g)[0];if(f.length<=1)break;v=pMod(v,f);}i++}if(f.length>1)out.push([f.length-1,f]);return out}
 function edf(f,d){if(f.length===d+1)return[f];for(let n=1;n<1000;n++){let x=[nth(BigInt(n)),one],h=pGcd(f,pSub(pPow(x,(q**BigInt(d)-1n)/2n,f),[one]));if(h.length>1&&h.length<f.length)return[...edf(h,d),...edf(pDiv(f,h)[0],d)]}throw Error('EDF failure')}
 function factor(f){let g=pGcd(f,pDer(f));if(g.length>1){let h=pDiv(f,g)[0];return factor(h); }return ddf(f).flatMap(([d,g])=>edf(g,d))}
 return {pAdd,pSub,pMul,pDiv,pMonic,pGcd,pMod,pPow,pDer,ddf,edf,factor};
}
function qPoly(F,K){let {add,sub,mul,zero,one}=F,k2=mul(K,K),k3=mul(k2,K);return [sub(K,add(k2,k3)),zero,sub(zero,K),zero,sub(zero,one),zero,one]}

function FFfast(f){
 const q=3n**BigInt(f.length-1),zero=[],one=[1],eq=(x,y)=>!ps(x,y).length,add=pa,sub=ps,reduce=reduceFast(f),mul=(x,y)=>reduce(pfast(x,y)),isZero=x=>!x.length,fromInt=n=>md(n)?[md(n)]:[],key=x=>x.join(''),nth=n=>{n=BigInt(n);let r=[];while(n){r.push(Number(n%3n));n/=3n}return trim(r)};
 function pow(x,n){let r=one;while(n){if(n&1n)r=mul(r,x);x=mul(x,x);n>>=1n}return r}
 function inv(x){if(x.length===1)return x.slice();ok(x.length,'zero inverse');let a=f,b=x,s=[],t=[1];while(b.length){let [u,v]=pd(a,b);let w=ps(s,pfast(u,t));a=b;b=v;s=t;t=w;}ok(a.length===1,'nonunit');return reduce(a[0]===1?s:s.map(x=>md(2*x)))}
 return {q,zero,one,eq,add,sub,mul,pow,inv,div:(x,y)=>mul(x,inv(y)),isZero,fromInt,key,nth};
}

function sqrtOps(F){
 const {q,zero,one,eq,add,sub,mul,pow,inv,div,isZero,nth,fromInt}=F;
 let Q=q-1n,s=0;while(!(Q&1n)){Q>>=1n;s++}
 let minus=fromInt(2),nr=null;
 function nonsquare(){
  if(nr!==null)return nr;
  let seeds=F.seeds||[];for(let i=1;i<100;i++)seeds.push(nth(BigInt(i)));
  for(let v of seeds)if(!isZero(v)&&eq(pow(v,(q-1n)/2n),minus)){nr=v;return nr}
  throw Error('no nonsquare seed')
 }
 function sqrt(a){if(isZero(a))return zero;if(!eq(pow(a,(q-1n)/2n),one))return null;let c=pow(nonsquare(),Q),x=pow(a,(Q+1n)/2n),t=pow(a,Q),m=s;
 while(!eq(t,one)){let i=0,u=t;while(!eq(u,one)){u=mul(u,u);i++;ok(i<m,'TS loop')}let b=pow(c,1n<<BigInt(m-i-1));x=mul(x,b);c=mul(b,b);t=mul(t,c);m=i}
 ok(eq(mul(x,x),a),'TS result');return x}
 return {sqrt,nonsquare}
}
function Quad(B,D){
 const {q:addq,zero:z,one:o,eq,isZero,mul,add,sub,inv,key,nth}=B;
 const q=addq**2n, norm=x=>{while(x.length&&isZero(x.at(-1)))x.pop();return x};
 const lift=x=>norm([x]), one=lift(o),zero=[],a0=x=>x[0]||z,a1=x=>x[1]||z;
 function plus(x,y){return norm([add(a0(x),a0(y)),add(a1(x),a1(y))])}
 function minus(x,y){return norm([sub(a0(x),a0(y)),sub(a1(x),a1(y))])}
 function times(x,y){let a=a0(x),b=a1(x),c=a0(y),d=a1(y);return norm([add(mul(a,c),mul(D,mul(b,d))),add(mul(a,d),mul(b,c))])}
 function inverse(x){let a=a0(x),b=a1(x),N=inv(sub(mul(a,a),mul(D,mul(b,b))));return norm([mul(a,N),sub(z,mul(b,N))])}
 function power(x,n){let y=one;n=BigInt(n);while(n){if(n&1n)y=times(y,x);x=times(x,x);n>>=1n}return y}
 let seeds=Array.from({length:60},(_,i)=>norm([nth(BigInt(i)),o]));
 return {q,one,zero,eq:(x,y)=>!minus(x,y).length,isZero:x=>!x.length,add:plus,sub:minus,mul:times,pow:power,inv:inverse,div:(x,y)=>times(x,inverse(y)),lift,fromInt:n=>lift(B.fromInt(n)),nth:n=>norm([nth(n%addq),nth(n/addq)]),key:x=>x.map(key).join('|'),seeds,base:B,D};
}

function polynorm(a,F){while(a.length&&F.isZero(a.at(-1)))a.pop();return a}
function roots12Raw(F,g){polynorm(g,F);let d=g.length-1;if(d===0)return [];if(d===1)return [{F,root:F.sub(F.zero,F.div(g[0],g[1])),lift:x=>x}];
 ok(d===2,'gcd degree '+d);let b=F.div(g[1],g[2]),c=F.div(g[0],g[2]),disc=F.sub(F.mul(b,b),c),s=sqrtOps(F).sqrt(disc);
 if(s===null){let G=Quad(F,disc),w=[F.zero,F.one],n=G.sub(G.zero,G.lift(b)),two=G.fromInt(2);return [G.mul(two,G.add(n,w)),G.mul(two,G.sub(n,w))].map(root=>({F:G,root,lift:G.lift}))}
 let m=F.sub(F.zero,b),two=F.fromInt(2);return [F.mul(two,F.add(m,s)),F.mul(two,F.sub(m,s))].filter((x,i,a)=>!i||!F.eq(x,a[0])).map(root=>({F,root,lift:x=>x}));
}

function roots12(F,g){let out=roots12Raw(F,g);for(let s of out){let v=s.F.zero;for(let c of g.slice().reverse())v=s.F.add(s.F.mul(v,s.root),s.lift(c));ok(s.F.isZero(v),'extracted gcd root check')}return out}

function evalR(F,c,K,q,Z){let r=F.zero;for(let i=c.length-1;i>=0;i--){let a=F.zero;for(let j=c[i].length-1;j>=0;j--){let b=F.zero;for(let k=c[i][j].length-1;k>=0;k--)b=F.add(F.mul(b,K),F.fromInt(c[i][j][k]));a=F.add(F.mul(a,q),b)}r=F.add(F.mul(r,Z),a)}return r}
function evalA(F,c,K,q){let r=F.zero;for(let j=c.length-1;j>=0;j--){let b=F.zero;for(let k=c[j].length-1;k>=0;k--)b=F.add(F.mul(b,K),F.fromInt(c[j][k]));r=F.add(F.mul(r,q),b)}return r}
function evalBase(F,c,K){let b=F.zero;for(let k=c.length-1;k>=0;k--)b=F.add(F.mul(b,K),F.fromInt(c[k]));return b}
function qZ(f,ns){
 let F=FFfast(f),K=pd([0,1],f)[1],qstates=[];
 if(f.length===2){ok(f.join('')==='11','K=-1 only');ok([0,1,2].every(x=>md(x*x+x+2)!==0),'F9 quadratic irreducible');F=FFfast([2,1,1]);K=[2];let Q=qPoly(F,K);for(let n=0n;n<F.q;n++){let q=F.nth(n),x=F.zero;for(let c of Q.slice().reverse())x=F.add(F.mul(x,q),c);if(!F.isZero(x))continue;let z=F.div(F.mul(q,F.sub(F.sub(F.one,K),F.mul(q,q))),K);if(!F.eq(z,F.one))qstates.push({F,K,q})}}
 else{let P=polylib(F),g=P.pGcd(qPoly(F,K),polynorm(ns.Rnorm.map(c=>pd(c,f)[1]),F));for(let {F:G,root:q,lift}of roots12(F,g))qstates.push({F:G,K:lift(K),q})}
 let out=[];
 for(let s of qstates){let {F,K,q}=s,P=polylib(F),g=P.pGcd([F.sub(F.zero,F.pow(K,3n)),F.zero,F.one],polynorm(ns.Rlast.map(c=>evalA(F,c,K,q)),F));
 for(let {F:G,root:Z,lift}of roots12(F,g)){let k=lift(K),r=lift(q),B=G.add(G.add(G.one,G.pow(r,3n)),Z),L=G.sub(G.div(G.mul(r,G.sub(G.sub(G.one,k),G.mul(r,r))),k),G.one);if(G.isZero(B)||G.isZero(L))continue;out.push({F:G,K:k,q:r,Z,B,L})}}
 return out;
}
function candidateGCDs(f,m,ns,FG){let out=[];for(let st of qZ(f,ns)){
 let {F,K,q,Z}=st,P=polylib(F),a=polynorm(FG.f.map(c=>evalR(F,c,K,q,Z)),F),b=polynorm(FG.g.map(c=>evalR(F,c,K,q,Z)),F),g=P.pGcd(a,b);
 out.push({...st,g,deg:g.length-1});}
 return out;
}

function recoverFour(f,m,ns,FG){
 let out=[];
 for(let st of candidateGCDs(f,m,ns,FG)){
  let {F,K,q,Z,B,L,g}=st;
  for(let {F:G,root:v,lift}of roots12(F,g)){
    let w=m?v:G.mul(v,v),b=lift(B),l=lift(L),r=lift(q),k=lift(K);
    if(G.isZero(w)||G.eq(w,G.one)||G.eq(w,G.sub(G.one,b)))continue;
    let E=G.div(G.mul(G.mul(l,l),G.sub(G.one,w)),b);if(G.isZero(E))continue;
    let S=G.add(G.one,G.pow(G.sub(G.pow(r,3n),G.div(G.mul(l,l),E)),G.q/3n));
    let deg=0,x=G.q;while(x>1n){x/=3n;deg++}
    out.push({F:G,K:k,qs:[r],E,S,deg})
  }
 }
 return out;
}

function tracePower(F,t,n){
 const {mul,sub,one,fromInt}=F,two=fromInt(2);let a=two,b=t;
 for(let bit of n.toString(2)){
  let c=sub(mul(a,b),t);
  if(bit==='0'){a=sub(mul(a,a),two);b=c}else{a=c;b=sub(mul(b,b),two)}
 }
 return a;
}
function parity(st){
 let F=st.F,G=Quad(F,st.K),d=[F.zero,F.one],S=G.lift(st.S),one=G.one,two=G.fromInt(2),t=G.mul(two,G.add(S,d)),t1=G.sub(t,one);
 let t0=t1[0]||F.zero,tv=t1[1]||F.zero,norm=F.sub(F.mul(t0,t0),F.mul(st.K,F.mul(tv,tv)));if(F.isZero(norm))return {valid:false,reason:'t or u=1'};
 let Tr=G.mul(two,G.div(G.add(t,one),t1)),N=F.q**4n-1n;while(!(N&1n))N>>=1n;
 let TrN=tracePower(G,Tr,N),diff=G.sub(TrN,two),both=G.isZero(diff);
 // iff one/both check using quadratic norm of diff. If split, roots correspond to the two outer choices.
 let d0=diff[0]||F.zero,d1=diff[1]||F.zero,nd=F.sub(F.mul(d0,d0),F.mul(st.K,F.mul(d1,d1)));
 return {valid:true,both,atLeastOne:F.isZero(nd)};
}

function fastSqrt(F,a){
 if(F.isZero(a))return F.zero;
 if(F.q%4n===3n){let x=F.pow(a,(F.q+1n)/4n);return F.eq(F.mul(x,x),a)?x:null}
 return sqrtOps(F).sqrt(a)
}
function rootAdjoin(st,key,target){
 let F=st.F,a=st[target],s=fastSqrt(F,a);
 if(s===null){let G=Quad(F,a);for(let k of ["K","S","E","delta","r2","t","u","A","B","C","trX","trT","trU","trP","trQ","tmp","sqrt0","sqrt1","sqrt2","sqrt3","sqrt4"])if(k in st)st[k]=G.lift(st[k]);
 if(st.qs)st.qs=st.qs.map(G.lift);if(st.ws)st.ws=st.ws.map(G.lift);
 st.F=G;st.deg*=2;s=[F.zero,F.one];
 }
 st[key]=s;return s;
}
function starWords(st,idx=0){
 // We may orient each resulting element independently, because membership in I and J is inversion invariant.
 let F=st.F;
 st.r2=F.pow(F.div(F.pow(F.sub(F.div(F.mul(st.qs[idx],F.sub(F.sub(F.one,st.K),F.mul(st.qs[idx],st.qs[idx]))),st.K),F.one),2n),st.E),F.q/3n);
 rootAdjoin(st,"delta","K");F=st.F;
 st.t=F.mul(F.fromInt(2),F.add(st.S,st.delta));st.u=F.mul(F.fromInt(2),F.sub(st.S,st.delta));
 let Tr=v=>F.mul(F.fromInt(2),F.div(F.add(v,F.one),F.sub(v,F.one)));
 if([st.r2,st.t,st.u].some(v=>F.eq(v,F.one)))return {invalid:true};
 st.trX=Tr(st.r2);st.trT=Tr(st.t);st.trU=Tr(st.u);
 st.A=F.sub(st.trX,F.fromInt(2));st.B=F.sub(st.trT,F.fromInt(2));st.C=F.sub(st.trU,F.fromInt(2));
 if([st.A,st.B,st.C].some(F.isZero))return {invalid:true};
 const ctr=(a,b)=>{let ab=F.mul(a,b),n=F.add(F.add(ab,a),b);return F.sub(F.div(F.mul(n,n),ab),F.fromInt(2))}
 st.trP=ctr(st.A,st.B);st.trQ=ctr(st.A,st.C);st.ws=[];
 for(let j=0;j<5;j++){let k=["trX","trT","trU","trP","trQ"][j];F=st.F;st.tmp=F.sub(F.mul(st[k],st[k]),F.one);let s=rootAdjoin(st,"sqrt"+j,"tmp");F=st.F;let w=F.mul(F.fromInt(2),F.add(st[k],s));ok(F.eq(F.add(w,F.inv(w)),st[k]),'trace reconstruction');st.ws.push(w)}
 return st;
}
function noShortRelation(F,ws){
 const key=x=>JSON.stringify(x),one=F.one;
 let powers=ws.map((w,i)=>{let M=i<3?9:4,arr=new Map([[0,one]]),v=one,iv=F.inv(w),u=one;
 for(let k=1;k<=M;k++){v=F.mul(v,w);u=F.mul(u,iv);arr.set(k,v);arr.set(-k,u)}return arr});
 let map=new Map,rel=[];
 for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){let norm=4*(a*a+b*b);if(norm>86)continue;let v=F.mul(powers[3].get(-a),powers[4].get(-b)),k=key(v),list=map.get(k)||[];list.push([a,b,norm]);map.set(k,list)}
 let checks=0;
 for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){let n=a*a+b*b;if(n>86)continue;let v=F.mul(powers[0].get(a),powers[1].get(b)),M=Math.floor(Math.sqrt(86-n));for(let c=-M;c<=M;c++){let x=F.mul(v,powers[2].get(c)),ls=map.get(key(x));checks++;if(ls)for(let [d,e,z]of ls){let N=n+c*c+z;if(N<=86&&N>0)rel.push({v:[a,b,c,d,e],N})}}}
 return {checks,rel}
}

const a=fastSubFour(0),b=generalSubFour(1);
ok(a.stats.map(s=>s.k).join(',')==='12,11,10,9,8,7,6,5,4,3,2,1,0','A unit drops');
ok(b.stats.map(s=>s.k).join(',')==='11,10,9,8,7,6,5,4,3,2,1,0'&&JSON.stringify(b.exps)==='[[13,1]]','B exact resultant scaling');
ok(b.norms.length===1&&b.norms[0].e===1,'final resultant norm only');
const ns=[a,{...b,norm:b.norms[0].norm}],FG=[prepFour(0),prepFour(1)].map(s=>({f:s.f,g:s.g}));
const Fs=[["11","21102200212001","100211000121211","212020210020011011","100211202201012120102000012122012021122101221","122210000011020002021211202020022210012221212201022021020101022002010211101121112200202101222110201","221110102121120222122012000121201210112022221220202020020021222200212220001212222211001022121221011001002222202221","1111121201010220221022101011102111012100102011100221121222200222101010100100002011102100002222000121212012211110210100202000101111211200221101011010212210022011110220210210201112200222211010111121011002101002112101212012211201011220211010222222020100222212021210220112212102000012120012202012120201121211100220211210020211222200110112202210020020021021200100200202201"],["11","1211121001","200100202121","21111220112200211012221","1210001221021212120220010112010101201212100220211121002112120222010022221210100201","111010221211100121210100110202121112121222212102122120110002220102111012121002021021211111","102120201110212112202211121002020210220120101201102100212121211120012102020122201001012210222220012211101200202221011002201002121","111022201101122121121011021002122220111021002001221110202102200112110010000000122201001202120002211212212122022202221012211012201211"]];
function irreducible(f){let d=f.length-1,R=reduceFast(f),x=R([0,1]),v=x;let ds=[];for(let p=2;p<=d;p++)if(d%p===0){let prime=true;for(let j=2;j*j<=p;j++)if(p%j===0)prime=false;if(prime)ds.push(d/p)}
 for(let i=1;i<=d;i++){v=cubeMod(v,R);if(ds.includes(i))ok(pg(f,ps(v,x)).length===1,'Rabin gcd')}ok(!ps(v,x).length,'Frobenius')}
let certificates=[],census=[],survivors=[];
for(let m=0;m<2;m++){
 let raw=ns[m].norm,v=raw.findIndex(n=>n),R=rad(monic(raw.slice(v))),factors=Fs[m].map(w=>Array.from(w,Number));
 ok(raw.length-1===(m?8331:5538)&&v===(m?2853:1785)&&R.length-1===(m?472:666),'norm degrees');
 ok(factors.reduce((a,b)=>pfast(a,b),[1]).join('')===R.join(''),'complete radical product');
 ok(new Set(Fs[m]).size===Fs[m].length,'distinct factors');for(let f of factors)irreducible(f);
 certificates.push({mode:m,degree:raw.length-1,Kvaluation:v,radical:R.length-1,factorDegrees:factors.map(f=>f.length-1)});
}
console.log(JSON.stringify({certificates}));
for(let m=0;m<2;m++)for(let w of Fs[m]){
 let f=Array.from(w,Number),d=f.length-1,arr=recoverFour(f,m,ns[m],FG[m]),odd=0,invalid=0;
 for(let s of arr){let p=parity(s);if(!p.valid){invalid++;continue}if(!p.both)continue;odd++;let a=starWords({...s,qs:s.qs.slice()},0);ok(!a.invalid,'valid star Cayley');let R=noShortRelation(a.F,a.ws);ok(R.checks===3407&&R.rel.length===0,'short relation exclusion');survivors.push({m,d,fieldDegree:a.deg,checks:R.checks,relations:R.rel.length})}
 census.push({m,d,nondegenerate:arr.length,invalid,bothOdd:odd});
}
ok(survivors.map(s=>s.d).join(',')==='98,113,366,131,131','both-odd candidate menu');
console.log(JSON.stringify({census,survivors}));
