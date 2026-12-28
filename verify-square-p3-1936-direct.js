'use strict';
// Independent exact residue table. Work directly in F3[G]/resultant_u(u^5-u-1,G^4+G^2 u^2-u^4),
// not the author's two-storey field. Each residue has two bit planes of 20 ternary digits.
const ok=(b,m)=>{if(!b)throw Error(m)},mod=(x,n)=>(x%n+n)%n, gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const R=Array.from({length:5},()=>Array.from({length:5},()=>Array(5).fill(0)));
for(let j=0;j<5;j++)for(let [s,k,c] of [[0,4,1],[2,2,1],[4,0,-1]]){let v=Array(9).fill(0);v[s+j]=c;for(let z=8;z>=5;z--){v[z-5]+=v[z];v[z-4]+=v[z]}for(let i=0;i<5;i++)R[i][j][k]+=v[i]}
let resultant=Array(21).fill(0);function det(p,m,sgn,w){if(p===5){for(let k=0;k<w.length;k++)resultant[k]=mod(resultant[k]+sgn*w[k],3);return}
for(let j=0;j<5;j++)if(!(m>>j&1)){let z=Array(w.length+4).fill(0);for(let a=0;a<w.length;a++)for(let b=0;b<5;b++)z[a+b]+=w[a]*R[p][j][b];let t=sgn;for(let i=j+1;i<5;i++)if(m>>i&1)t=-t;det(p+1,m|(1<<j),t,z)}}det(0,0,1,[1]);ok(resultant[20]===1,'monicity');
const width=1048576,mask=width-1,one=1,Z=2;
const vec=(a)=>a.reduce((v,c,i)=>v+(c===1?1<<i:c===2?width*(1<<i):0),0);
const digits=(a)=>Array.from({length:20},(_,j)=>(a%width)>>j&1?1:((a/width|0)>>j&1?2:0));
const neg=a=>(a%width)*width+(a/width|0);
function add(a,b){let L=a%width,H=a/width|0,L2=b%width,H2=b/width|0,az=mask^(L|H),bz=mask^(L2|H2);return ((L&bz)|(L2&az)|(H&H2))+width*((H&bz)|(H2&az)|(L&L2))}
const tail=neg(vec(resultant.slice(0,20)));
function shift(a){let L=a%width,H=a/width|0;let x=((L<<1)&mask)+width*((H<<1)&mask);return L>>19?add(x,tail):H>>19?add(x,neg(tail)):x}
function mul(a,b){let lo=b%width,hi=b/width|0,v=0;while(lo||hi){if(lo&1)v=add(v,a);if(hi&1)v=add(v,neg(a));lo>>>=1;hi>>>=1;a=shift(a)}return v}
function power(a,e){let out=1;for(;e;e=Math.floor(e/2),a=mul(a,a))if(e%2)out=mul(out,a);return out}
function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function rem(a,b){a=trim(a.slice());b=trim(b.slice());while(a.length>=b.length&&b.length){let n=a.length-b.length,c=a.at(-1)*b.at(-1)%3;for(let j=0;j<b.length;j++)a[n+j]=mod(a[n+j]-c*b[j],3);trim(a)}return a}
function polyGcd(a,b){while(b.length){[a,b]=[b,rem(a,b)]}return a.length-1}
ok(power(Z,3**20)===Z,'full Frobenius');for(let d of [4,10])ok(polyGcd(resultant,trim(digits(add(power(Z,3**d),neg(Z)))))===0,'irreducibility');
const M=1936,J=M/2,V=M/4,W=V+1,pows=[1];for(let i=1;i<=M;i++)pows.push(shift(pows.at(-1)));ok(pows[M]===1&&new Set(pows.slice(0,-1)).size===M,'order');
const tr=[],invTrace=new Map;for(let i=0;i<=J;++i){tr[i]=add(pows[i],pows[M-i]);ok(!invTrace.has(tr[i]),'duplicate trace');invTrace.set(tr[i],i)}
let amp=[0],invAmp=[0];for(let i=1;i<=V;i++){amp[i]=add(pows[i],neg(pows[M-i]));invAmp[i]=power(amp[i],3**20-2);ok(mul(amp[i],invAmp[i])===1,'inverse')}
let E=new Int16Array(W*W).fill(-1),neigh=Array.from({length:W},()=>[]),pairCount=0;for(let a=1;a<=V;a++)for(let b=a;b<=V;b++){
 let prod=add(tr[a+b],neg(tr[Math.abs(a-b)]));let z=invTrace.get(add(prod,add(mul(amp[a],invAmp[b]),mul(amp[b],invAmp[a]))));
 if(z!==undefined){E[a*W+b]=E[b*W+a]=z;neigh[a].push(b);if(b!==a)neigh[b].push(a);pairCount++}}
ok(pairCount===5446,'chord pair count');
const norm=t=>Math.min(mod(t,J),mod(-t,J));
const slopeMask=(s,near)=>{let v=0n;for(let t=1;t<=V;t++){let n=3*norm(s*t);if(near?n<=J:n>=J)v|=1n<<BigInt(t-1)}return v};
let Sm=Array.from({length:W},(_,i)=>slopeMask(i,false)),Zm=Array.from({length:J+1},(_,i)=>slopeMask(i,true)),allow=new Array(W*W);
for(let i=1;i<=V;i++)for(let j of neigh[i])allow[i*W+j]=Sm[i]&Sm[j]&Zm[E[i*W+j]];
const works=(m,i,j)=>(allow[m*W+i]&allow[m*W+j])!==0n;
const id=(a,b,c,d,e)=>((((a*W+b)*W+c)*W+d)*W+e);
function audit(controls){let seen=new Set,tuples=0,tri=0,ident=0,oneleft=0,rawEdges=0,rawVertices=0,words=0;
for(let a=1;a<=V;a++)for(let b of neigh[a])if(b>=a)for(let c of neigh[a])if(c>=b&&E[b*W+c]>=0){
 tri++;let out=neigh[a].filter(e=>E[b*W+e]>=0&&E[c*W+e]>=0);
 tuples+=out.length*out.length;if(c===a){ident+=out.length*out.length;continue}
 let O=out.filter(t=>!works(a,b,t)&&!works(b,c,t)&&!works(c,a,t)),P=out.filter(t=>!works(a,c,t)&&!works(b,a,t)&&!works(c,b,t));
 oneleft+=O.length*P.length;for(let d of O)for(let e of P)if(!works(a,d,e)&&!works(b,d,e)&&!works(c,d,e))seen.add(id(a,b,c,d,e));
}
ok(tri===47508&&tuples===19661022&&ident===536176&&oneleft===15667&&seen.size===1045,'census');
for(let [T,m,l1,l2,g,n,slope]of controls){ok(seen.delete(id(...T)),'missing/repeated');ok(m>=0&&m<3&&((l1===(m+1)%3&&l2===3)||(l1===(m+2)%3&&l2===4)||(l1===3&&l2===4)),'path');
 let a=[T[m],T[l1],T[l2]],z=[E[a[0]*W+a[1]],E[a[0]*W+a[2]]];ok(g>0&&Number.isInteger(J/g/n)&&[...a,...z].every(t=>t>=0&&t%g===0),'quotient');
 let F=Array.from({length:n},(_,t)=>Math.floor(3*mod(t*slope,n)/n)),U=[F];
 for(let h=0;h<2;h++){let step=a[h+1]/g,offs=z[h]/g,G=new Array(n).fill(-1);ok(step%n!==0,'zero step');
 for(let k=0;k<gcd(n,step);k++){let seq=[],v=k;do{seq.push(v);v=(v+step)%n}while(v!==k);
 let L=seq.map(j=>7^((1<<F[j])|(1<<F[mod(j-offs,n)]))),assigned=false;
 for(let first=0;first<3&&!assigned;first++)if(L[0]&(1<<first)){
 let reach=[1<<first];for(let i=1;i<L.length;i++){let last=reach.at(-1),hasDifferent=(last&(last-1))?7:(last?7^last:0);reach.push(L[i]&hasDifferent)}
 let end=reach.at(-1)&~(1<<first);if(!end)continue;let b=end&(-end);for(let i=seq.length-1;i>=0;i--){G[seq[i]]=b===1?0:b===2?1:2;if(i){end=reach[i-1]&~b;ok(end,'witness');b=end&(-end)}}assigned=true}
 ok(assigned,'no closed word');}U.push(G)}
 // Undo all gauges explicitly, including the two parity classes:
 // actual center X has color F(floor(X/(2g))), each leaf Y uses U(floor((Y+z)/(2g))).
 let color=(i,X)=>U[i][mod(Math.floor((X+(i?z[i-1]:0))/(2*g)),n)];
 for(let t=0;t<M;t++){for(let i=0;i<3;i++){ok(color(i,t)!==color(i,t+2*a[i]),'original self');rawEdges++}
 for(let j=1;j<=2;j++)for(let sign of [-1,1]){ok(color(0,t)!==color(j,t+sign*z[j-1]),'original signed cross');rawEdges++}}
 rawVertices+=3*M;words++}
ok(!seen.size&&words===1045,'coverage');return {irreducible_degree20_modulus:resultant,labelPairs:pairCount,triples:tri,tuples,identical:ident,oneleft,checkedWords:words,rawVertices,rawEdges}}
if(typeof require==='function'&&require.main===module){let data=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'square-p3-1936-positive.json'),'utf8'));console.log(JSON.stringify(audit(data)))}
