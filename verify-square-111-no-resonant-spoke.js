// Standalone JS; all decisions are integer comparisons (native numbers only below 2^53; BigInt intervals and determinants below).
// Verifies necessary torsion menus and the terminal two-core obstruction, not completeness of the analytic reductions in the manuscript.
function go(){
const D=[4,8,12,16,20,24,32],ms=D.map(d=>210*d), gcd=(a,b)=>b?gcd(b,a%b):a,divs=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>!(n%d)),mod=(x,m)=>(x%m+m)%m;
const pow=(x,n,p)=>{let u=1;while(n){if(n%2)u=u*x%p;x=x*x%p;n=Math.floor(n/2)}return u};
const prim=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(!(n%i))return false;return true};
const fac=n=>divs(n).filter(prim);
function ev(m,p){const ps=fac(m);let h=1;for(let a=2;h===1;a++){let g=pow(a,(p-1)/m,p);if(ps.every(q=>pow(g,m/q,p)!==1))h=g;}let hpow=[1];for(let q=1;q<m;q++)hpow.push(hpow[q-1]*h%p);let z=q=>hpow[mod(q,m)],sn=q=>mod(z(q)-z(-q),p),cs=q=>mod(z(q)+z(-q),p);let tbl=new Map;for(let j=0;j<=m/2;j++)tbl.set(cs(j),j);return {sn,cs,p,tbl}}
let tests=0, raw=0, second=0, eligible=0, trueByOrder=new Map, summary=[], records=new Map;
for(let m of ms.filter(m=>!ms.some(v=>v!==m&&!(v%m)))){
let ps=[];for(let t=Math.ceil(700000/m);ps.length<3;t++){let v=t*m+1;if(prim(v))ps.push(v)}
const es=ps.map(p=>ev(m,p));
for(let n of divs(m)){// genuine y half-self, full order > 2, prime to three; prior pure p2,5,7 exclusions.
let N=n/gcd(n,2);if(N<3||N%3===0||[2,5,7].some(q=>{let x=N;while(!(x%q))x/=q;return x===1})||N===10)continue;
let a=m/n; const sm=es.map(e=>{let b=e.sn(a);return mod(b+pow(b,e.p-2,e.p),e.p)});
for(let j=0;j<m;j++){tests++;let e=es[0],v=e.tbl.get((sm[0]*e.sn(j))%e.p);if(v===undefined)continue;raw++;
if(es[1].cs(v)!==(sm[1]*es[1].sn(j))%es[1].p)continue;second++;
if(es[2].cs(v)!==(sm[2]*es[2].sn(j))%es[2].p)continue;
for(let b of [v,mod(-v,m)]){if(b!==v&& b===m-v&&v===0)continue;let eta=mod(b-j,m);
let generic=((2*j)%m===0&&(4*b)%m===0&&(2*b)%m!==0)||([1,-1].some(s=>mod(2*j-s*4*a,m)===0)&&[1,-1].some(s=>mod(2*b-s*6*a,m)===0)&&[1,-1,5,-5].some(s=>mod(2*eta-s*2*a,m)===0));
if(!generic){eligible++;const gg=gcd(gcd(gcd(m,j),b),a);const row=[m/gg,a/gg,j/gg,b/gg];records.set(row.join(','),row);trueByOrder.set(N,(trueByOrder.get(N)||0)+1);}
}
}}
summary.push([m,ps]);}
return{tests,raw,second,eligible,records:[...records.values()],trueByOrder:[...trueByOrder.entries()],summary}
}
function norms(n,yidx,e,s){
const trim=a=>{while(a.length>1&&!a.at(-1))a.pop();return a},div=(a,b)=>{let q=Array(a.length-b.length+1).fill(0n);a=[...a];for(let j=q.length-1;j>=0;j--){q[j]=a[j+b.length-1]/b.at(-1);for(let i=0;i<b.length;i++)a[j+i]-=q[j]*b[i]}if(a.some(v=>v))throw Error('div');return trim(q)};
let ph=[[],[-1n,1n]];for(let k=2;k<=n;k++){let f=Array(k+1).fill(0n);f[k]=1n;f[0]=-1n;for(let d=1;d<k;d++)if(k%d==0)f=div(f,ph[d]);ph[k]=f}const f=ph[n],d=f.length-1;
const red=a=>{a=a.slice();for(let k=a.length-1;k>=d;k--){let c=a[k];for(let j=0;j<=d;j++)a[k-d+j]-=c*f[j]}return Array.from({length:d},(_,j)=>a[j]||0n)};
const mon=k=>{let a=Array((k%n+n)%n+1).fill(0n);a[a.length-1]=1n;return red(a)};
const add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,b)=>a.map(x=>BigInt(b)*x),mul=(a,b)=>{let C=Array(2*d-1).fill(0n);for(let i=0;i<d;i++)for(let j=0;j<d;j++) C[i+j]+=a[i]*b[j];return red(C)};
const X=mon(yidx),one=mon(0),b=add(X,scale(mon(-yidx),-1)),eta=scale(mon(e),s),ib=scale(mon(-e),s),bb=mul(b,b),A=add(add(one,bb),scale(mul(b,eta),-1)),B=add(add(scale(one,-2),scale(bb,-1)),mul(b,add(eta,scale(ib,-1))));
const norm=v=>{let M=Array.from({length:d},()=>Array(d).fill(0n));for(let j=0;j<d;j++){let c=mul(v,mon(j));for(let i=0;i<d;i++)M[i][j]=c[i]}let last=1n,sg=1n;for(let j=0;j<d-1;j++){let k=j;while(k<d&&M[k][j]===0n)k++;if(k===d)return 0n;if(k>j){[M[j],M[k]]=[M[k],M[j]];sg=-sg;}for(let i=j+1;i<d;i++)for(let k=j+1;k<d;k++)M[i][k]=(M[i][k]*M[j][j]-M[i][j]*M[j][k])/last;last=M[j][j];}return sg*M[d-1][d-1]};
return [norm(A),norm(B)].map(String)
}
const scale=1000000000n;
const g=(a,b)=>b?g(b,a%b):a;
const ok=(yes,msg)=>{if(!yes)throw Error(msg)};
const sig=x=>x>=0n?1n:-1n,abs=x=>sig(x)*x;
const floor=(a,b)=>b<0n?floor(-a,-b):a<0n?-((-a+b-1n)/b):a/b;
const ceil=(a,b)=>-floor(-a,b),ext=(vs)=>[vs.reduce((a,b)=>a<b?a:b),vs.reduce((a,b)=>a>b?a:b)];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>plus(a,neg(b));
const ii=x=>[BigInt(x)*scale,BigInt(x)*scale],half=[scale/2n,scale/2n];
const times=(a,b)=>{let [l,u]=ext(a.flatMap(i=>b.map(j=>i*j)));return [floor(l,scale),ceil(u,scale)]};
const invert=a=>{ok(a[0]*a[1]>0n,'interval reciprocal');return [floor(scale*scale,a[1]),ceil(scale*scale,a[0])]};
const sq=a=>{let [l,u]=ext([a[0]*a[0],a[1]*a[1]]);return [a[0]*a[1]<=0n?0n:floor(l,scale),ceil(u,scale)]};
const mag=a=>[a[0]*a[1]<=0n?0n:(abs(a[0])<abs(a[1])?abs(a[0]):abs(a[1])),abs(a[0])>abs(a[1])?abs(a[0]):abs(a[1])];
const isqrt=n=>{if(n<2n)return n;let z=n,w=(z+1n)/2n;while(w<z){z=w;w=(z+n/z)/2n;}return z};
const sqrtI=a=>{ok(a[0]>=0n,'sqrt domain');let u=isqrt(a[1]*scale);return [isqrt(a[0]*scale),u*u===a[1]*scale?u:u+1n]};
const cache=new Map;
function sinPi(j,n){j=((j%(2*n))+2*n)%(2*n);if(j>n)return neg(sinPi(j-n,n));if(2*j>n)return sinPi(n-j,n);let h=g(j,n);j/=h;n/=h;let key=j+'/'+n;if(cache.has(key))return cache.get(key);
let lo=0n,hi=0n,fac=1n,al=BigInt(j)*314159n,au=BigInt(j)*314160n,den=BigInt(n)*100000n;
for(let k=0;k<=7;k++){let d=2*k+1;if(k)fac*=BigInt(d-1)*BigInt(d);
let q=fac*den**BigInt(d),L=floor(scale*al**BigInt(d),q),U=ceil(scale*au**BigInt(d),q);
if(!(k%2)){lo+=L;hi+=U;}else{lo-=U;if(k!==7)hi-=L;}}
let z=[lo,hi];cache.set(key,z);return z;}
const cosPi=(j,n)=>sinPi(n+2*j,2*n);
function quad(zy,ny,je,ne){const R=times(half,invert(sinPi(2*zy,ny))),a=times(R,cosPi(2*je,ne)),b=times(R,sinPi(2*je,ne)),disc=sub(ii(1),sq(plus(b,half)));
if(disc[0]<=0n)return {R,disc};let d=sqrtI(disc),t=plus(a,d),u=sub(a,d),r=sqrtI(plus(sq(t),sq(half))),s=sqrtI(plus(sq(u),sq(half)));return {R,disc,ma:plus(mag(a),d),r,s,t,u};}
const unsafe=q=>q.ma&&(mag(q.R)[0]>2n*scale||2n*q.ma[0]>3n*scale);
function finiteSpoke(){let loose=[],left=[[],[]];for(let N=3;N<=3850;N++){if(N%3===0||[2,5,7].some(p=>{let n=N;while(n%p===0)n/=p;return n===1}))continue;
let covered=false;for(let k=Math.ceil(29*N/150);150*k<=31*N;k++)if(g(k,N)===1){covered=true;break;}if(covered)continue;loose.push(N);
for(let s of [1,-1]){let hit=false;for(let k=1;2*k<=N&&!hit;k++)if(g(k,N)==1){let q=quad(k,2*N,s*5*k,2*N);if(unsafe(q))hit=true;}if(!hit)left[s===1?0:1].push(N);}}
ok(loose.length===38&&Math.max(...loose)===145,'quintic sieve');ok(JSON.stringify(left)==='[[10,20,28],[10]]','quintic survivors');
let pref=[],gold=[];for(let n=1;n<=7392;n++){let d=g(n,20);for(let a=0;a<d;a++){if(g(a,d)!==1)continue;let hit=false;for(let k=1;k*24<=n;k++)if(g(k,n)===1&&(k%d===a||(-k%d+d)%d===a)){hit=true;break;}if(hit)continue;pref.push([n,a]);for(let z=1;z<20&&!hit;z++)if(g(z,20)===1){for(let k=0;k<n&&!hit;k++)if(g(k,n)===1&&(k-a*z)%d===0){if(unsafe(quad(z,20,k,n)))hit=true;}}if(!hit)gold.push([n,a]);}}
ok(pref.length===113&&Math.max(...pref.map(x=>x[0]))===660,'gold pref');ok(JSON.stringify(gold)==='[[3,0],[4,1],[4,3],[5,1],[5,4],[6,1],[10,3],[10,7],[20,1],[20,3],[20,7],[20,9],[60,3],[60,7]]','gold low');return{loose:loose.length,quintic:left,golden:gold};}

function lastPairs(){
const m=240,p=1000081,h=108979,mod=(x,n)=>(x%n+n)%n;
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
ok(prime(p)&&(p-1)%240===0,'p');let root=[1];for(let i=1;i<=m;i++)root[i]=root[i-1]*h%p;ok(root[m]===1&&[2,3,5].every(q=>root[m/q]!==1),'h');
const Z=j=>root[mod(j,m)],inv=v=>{let x=v,n=p-2,r=1;while(n){if(n%2)r=r*x%p;x=x*x%p;n=Math.floor(n/2)}return r};
function data(y,e){let b=mod(Z(y)-Z(-y),p),A=mod(1+b*b-b*Z(e),p),C=mod(1+b*b+b*Z(-e),p),B=mod(-2-b*b+b*Z(e)-b*Z(-e),p);ok(A&&C,'skip invalid denominator');let ni=root.indexOf(C*inv(A)%p);ok(ni>=0,'norm angle');return {y,e,ni,J:B*B%p*inv(A*C%p)%p};}
let outcomes=[];for(let U of [20,40]){let assumed=0,invariant=0,span=0,ruled=0,whole=0;let y=12,base=[];const S=[[3,0],[5,1],[5,4],[6,1],[10,3],[10,7],[60,3],[60,7]];
for(let [n,a] of S)for(let j=0;j<n;j++)if(g(j,n)===1&&j%g(n,20)===a)base.push(data(y,j*m/n));
for(let yu=1;yu<m;yu++)if(m/g(yu,m)===2*U){let subs=[data(yu,60),data(yu,180)];for(let i=0;i<base.length;i++)for(let v of [...base.slice(i+1),...subs]){let u=base[i];assumed++;if(u.J!==v.J)continue;invariant++;let M=m/g(m,mod(u.ni-v.ni,m));if(2*M%U!==0)continue;span++;
let hit=false;for(let k=1;k<m&&!hit;k++)if(g(k,m)===1){let a=quad(k*u.y,m,k*u.e,m),b=quad(k*v.y,m,k*v.e,m);
if(!a.ma||!b.ma)continue;let rt=mag(a.R),ru=mag(times(half,invert(sinPi(2*k*yu,m))));
if(ru[0]>2n*scale||[a.r,a.s,b.r,b.s].some(q=>mag(sub(q,ru))[0]>scale)){hit=true;break;}
// If all four radii exceed L2 for either choice of conjugate pairs, only the third core can attain the true minimum.
if(![rt,ru,a.r,a.s,b.r,b.s].every(q=>3n*q[0]*q[0]>scale*scale))continue;
// X(t)/X(u)=(P+i Q)/(P-i Q), P=t*u+1/4, Q=(u-t)/2.
// Arg in the OPEN middle third iff Re(X(t)/X(u)) < -1/2, i.e. 3P²<Q².
let PP=plus(times(a.t,a.u),times(half,half)),QQ=times(sub(a.u,a.t),half);
if(3n*sq(PP)[1]<sq(QQ)[0]){whole++;hit=true;break;}
}if(hit)ruled++;else throw Error('unexcluded pair '+JSON.stringify([U,yu,u.e,v.e]));}}
outcomes.push({U,assumed,invariant,span,ruled,whole});}return outcomes}

function testAll(){
const support=[[2,1,0],[-2,1,0],[0,1,0],[2,-1,0],[-2,-1,0],[0,-1,0],[1,0,1],[1,0,-1],[-1,0,1],[-1,0,-1]];
const D=support.flatMap((a,i)=>support.slice(i+1).map(b=>a.map((x,j)=>x-b[j]))),ds=new Set;
for(let a of D)for(let b of D)for(let c of D){let t=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);ds.add(Math.abs(t))}
ok([...ds].sort((a,b)=>a-b).join(',')==='0,4,8,12,16,20,24,32','determinants');
let r=go();ok(r.tests===212520&&r.raw===1060&&r.second===246,'modular counts');
let list=r.records.map(row=>row.join(':')).sort();ok(list.length===8&&r.records.every(([m,a,j,b])=>m===84&&a===3&&[1,13].some(k=>[1,41].includes(((k*(b-j)%42)+42)%42))),'fourteen exceptions');
let stages=finiteSpoke();let cert=[];for(let n of [40,56])for(let [e,s] of [[5,1],[-5,-1]]){let [a,b]=norms(n,1,e,s).map(BigInt);ok(a!==0n&&b%a!==0n,'nonintegral quintic');cert.push([n,e,s,a.toString(),b.toString()]);}
for(let [n,a] of stages.golden){if([3,5,6,10,60].includes(n))continue;let d=g(n,20),l=20*n/d,k=Array.from({length:n},(_,i)=>i).find(j=>g(j,n)===1&&j%d===a);
if(n===20&&(a===1||a===9)){// eta= y or -y^{-1}; mirror with primitive coordinates as in text.
ok(k===1||k===9,'align');continue;}
let [A,B]=norms(l,l/20,k*l/n,1).map(BigInt);ok(A===0n||B%A!==0n,'gold integral');}
return {determinants:[...ds].sort((a,b)=>a-b),grid:[r.tests,r.raw,r.second,r.records.length],stages,cert,last:lastPairs()};}



function noResonance(){
const phi=n=>Array.from({length:n},(_,k)=>k).filter(k=>g(k,n)===1);
let basic=[],rc=[];for(let n=3;n<=140;n++){let N=n/g(n,2);if(N%3===0||N===10||[2,5,7].some(p=>{let t=N;while(t%p===0)t/=p;return t===1}))continue;
let d=g(n,4);for(let a of phi(d)){let js=phi(n).filter(j=>(j-a)%d===0);if(js.some(j=>3*j>=2*n&&6*j<=5*n))continue;basic.push([n,a]);
let hit=false;for(let k of js){let R=times(half,invert(sinPi(2*k,n))),v=sub(plus(ii(1),R),sq(R));if(v[0]>0n&&4n*v[1]<scale){hit=true;break;}}if(!hit)rc.push([n,a]);}}
ok(JSON.stringify(basic)==='[[28,1],[44,1]]'&&JSON.stringify(rc)==='[[28,1]]','perp sign sieve');
const seeds=[[60,20],[60,40],[60,12],[60,48],[60,10],[60,50],[60,18],[60,42],[60,23],[60,43],[60,7],[60,47],[28,-1]];
function geometry(m,e,k){if(m===60){let q=quad(k,20,k*e,60);if(!q.ma)return null;return {R:mag(q.R),t:[q.t,q.u],r:[q.r,q.s]};}
let q=times(half,invert(sinPi(2*k,28)));let R=k%4===1?q:neg(q);let rr=sub(plus(ii(1),R),sq(R)),tt=sub(rr,times(half,half));if(tt[0]<=0n)return null;
let r=sqrtI(rr),t=sqrtI(tt);return {R:mag(R),t:[t,neg(t)],r:[r,r]};}
function outsider(n){if(n<=2||n%3===0)return false;for(let p of [2,5,7]){let z=n;while(z%p===0)z/=p;if(z===1)return false;}return true;}
function shifted(j,n,t,r){let den=mag(plus(cosPi(j,n),times(ii(2),times(t,sinPi(j,n)))));
if(100n*r[0]>159n*den[1])return null;ok(den[0]>0n,'ambiguous denominator');return times(r,invert(den));}
function gcdset(n){return Array.from({length:n},(_,k)=>k+1).filter(i=>n%i===0&&outsider(i))}
const finals=[];for(let [m,e] of seeds){
let N0=m===60?10:14,cap=m===60?700:2310,F=phi(m).map(k=>[k,geometry(m,e,k)]).filter(o=>o[1]),cs=[];
for(let n=N0;n<=cap;n+=N0){if(!gcdset(n).some(z=>m!==60||z!==10))continue;let d=g(n,m),J=phi(n);for(let a of phi(d)){let fail=false;outer:for(let [k,S] of F)for(let j of J){if((j-a*k)%d)continue;for(let t=0;t<2;t++){let v=shifted(j,n,S.t[t],S.r[t]);if(!v||mag(sub(v,S.R))[0]>scale||mag(sub(v,S.r[t]))[0]>scale){fail=true;break outer;}}}if(!fail)cs.push([n,a]);}}
let L=m===60?240:168,Z=[];for(let [n,a] of cs){ok(!(L%n),'candidate phase outside final grid');for(let j of phi(n))if((j-a)%g(n,m)===0)Z.push(j*L/n);}
let pairs=0,span=0,choices=0,why={};
const lo2=invert(sqrtI(ii(3))),lo3=times(half,invert(sinPi(2,9))),hi3=times(half,invert(sinPi(1,9))),lo4=ii(1),hi4=sqrtI(ii(3)),halfband=[half,lo2],bands=[[half,lo2],[lo2,ii(1)],[lo3,hi3],[lo4,hi4]];
for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){pairs++;
let del=[Z[i],Z[j],Z[i]-Z[j]].map(z=>L/g(L,Math.abs(z)));
if(del.some(z=>z%N0!==0))continue;let os=gcdset(del.reduce((a,b)=>g(a,b))).filter(z=>m!==60||z!==10);for(let N of os){ok(!(L%(2*N)),'outside half-angle grid');span++;
for(let yu of phi(2*N)){// exact half-order may also equal N for ODD full order; none of the final possible N is odd.
ok(N%2===0,'odd order requires two half charts');if(N===N0&&(yu%N===1||yu%N===N-1))continue;choices++;let err='';
outer:for(let k of phi(L)){let S=geometry(m,e,k);if(!S)continue;let ru=mag(times(half,invert(sinPi(k*yu,N))));for(let t=0;t<2;t++){let cores=[S.r[t],shifted(k*Z[i],L,S.t[t],S.r[t]),shifted(k*Z[j],L,S.t[t],S.r[t])];if(cores.some(x=>x===null)){err='core';break outer;}
let all=[...cores,S.R,ru];if(all.every(x=>3n*x[0]*x[0]>scale*scale)){err='min';break outer;}
if(all.filter(x=>x[0]>scale).length>=4){err='2nd';break outer;}
if(all.some(x=>x[0]>2n*scale)){err='max';break outer;}
if(cores.some(x=>x[0]>scale+lo2[1])){err='core';break outer;}
if(cores.some(x=>all.some(y=>mag(sub(x,y))[0]>scale))){err='adj';break outer;}
for(let b=0;b<bands.length;b++){let [a,h]=bands[b];if(all.filter(x=>x[0]>a[1]&&x[1]<h[0]).length>=3){err='band'+(b+1);break outer;}}}}
ok(err,'surviving true geometry '+JSON.stringify([m,e,Z[i],Z[j],N,yu]));why[err]=(why[err]||0)+1;}}}
finals.push({m,e,cs,pairs,span,choices,why});}return {basic,rc,finals};}

const previousStages=testAll(),completion=noResonance();
const goldenLeft=completion.finals.filter(o=>o.m===60).reduce((a,b)=>a+b.choices,0),perpLeft=completion.finals.filter(o=>o.m===28).reduce((a,b)=>a+b.choices,0);
ok(goldenLeft===128 && perpLeft===336,'final exact terminal menu');
console.log(JSON.stringify({previousStages,completion,goldenLeft,perpLeft}));
