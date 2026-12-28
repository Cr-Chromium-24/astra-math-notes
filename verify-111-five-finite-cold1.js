const fs=require("node:fs"); const path=require("node:path"); const NORMS=JSON.parse(fs.readFileSync(path.join(__dirname,"111-five-norm-data.json"),"utf8")); const CERT=JSON.parse(fs.readFileSync(path.join(__dirname,"111-five-field-certificates.json"),"utf8"));
function auditFiveFinite(NORMS,CERT){
const md=x=>(x%3+3)%3,trim=a=>{while(a.length&&!a.at(-1))a.pop();return a},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ck=(a,b)=>{if(!a)throw Error(b)};
function plus(a,b,s=1){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>md((a[i]||0)+s*(b[i]||0))))}
function times(a,b){if(!a.length||!b.length)return[];if(Math.min(a.length,b.length)<24){let z=new Int32Array(a.length+b.length-1);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return trim(Array.from(z,md))}
ck(4*Math.min(a.length,b.length)<1048576,'packing');let enc=a=>'0x'+a.slice().reverse().map(v=>v.toString(16).padStart(5,'0')).join(''),r=(BigInt(enc(a))*BigInt(enc(b))).toString(16).padStart(5*(a.length+b.length-1),'0'),z=[];for(let i=r.length;i>0;i-=5)z.push(parseInt(r.slice(i-5,i),16)%3);return trim(z)}
function divrem(a,b){ck(b.length,'divzero');let q=Array(Math.max(0,a.length-b.length+1)).fill(0),r=a.slice();for(let i=r.length-b.length;i>=0;i--){let c=md((r[i+b.length-1]||0)*b.at(-1));q[i]=c;if(c)for(let j=0;j<b.length;j++)r[i+j]=md(r[i+j]-c*b[j])}return[trim(q),trim(r)]}
function gcd(a,b){while(b.length)[a,b]=[b,divrem(a,b)[1]];return a.length?a.map(x=>md(x*a.at(-1))):[]}
function base(f){let degree=f.length-1,q=3n**BigInt(degree),rev=f.slice().reverse(),g=[1];for(let n=1;n<=2*degree+4;n++){let x=0;for(let j=1;j<=Math.min(n,degree);j++)x+=rev[j]*g[n-j];g.push(md(-x))}
function rem(a){let k=a.length-f.length;if(k<0)return a.slice();if(k<10)return divrem(a,f)[1];if(k>=g.length)return divrem(a,f)[1];let u=times(a.slice().reverse().slice(0,k+1),g.slice(0,k+1));let t=Array.from({length:k+1},(_,i)=>u[i]||0).reverse(),v=plus(a,times(trim(t),f),-1);ck(v.length<f.length,'fast remainder');return v}
let zero=[],one=[1],A=plus,S=(a,b)=>plus(a,b,-1),M=(a,b)=>rem(times(a,b)),eq=(a,b)=>!S(a,b).length;
function cube(a){let z=Array(Math.max(0,3*(a.length-1)+1)).fill(0);for(let i=0;i<a.length;i++)z[3*i]=a[i];return rem(z)}
function pow(a,n){let o=one;while(n){if(n&1n)o=M(o,a);n>>=1n;if(n)a=M(a,a)}return o}
function iv(x){ck(x.length,'inverse zero');if(x.length===1)return x.slice();let a=f,b=x,u=[],v=[1];while(b.length){let [q,r]=divrem(a,b);[a,b]=[b,r];[u,v]=[v,plus(u,times(q,v),-1)]}ck(a.length===1,'nonunit');return rem(u.map(x=>md(x*a[0])))}
return{q,degree,zero,one,A,S,M,cube,pow,iv,D:(a,b)=>M(a,iv(b)),eq,rem,K:[0,1]}}
function quad(B,D,check=true){if(check)ck(D.length&&!B.eq(B.pow(D,(B.q-1n)/2n),B.one),'quadratic nonsquare');
let q=B.q**2n,norm=a=>{while(a.length&&!a.at(-1).length)a.pop();return a},zero=[],one=[B.one],L=a=>norm([a]),X=[B.zero,B.one],a0=a=>a[0]||B.zero,a1=a=>a[1]||B.zero,
A=(a,b)=>norm([B.A(a0(a),a0(b)),B.A(a1(a),a1(b))]),S=(a,b)=>norm([B.S(a0(a),a0(b)),B.S(a1(a),a1(b))]),M=(a,b)=>{let x=a0(a),y=a1(a),u=a0(b),v=a1(b);return norm([B.A(B.M(x,u),B.M(D,B.M(y,v))),B.A(B.M(x,v),B.M(y,u))])},
cube=a=>norm([B.cube(a0(a)),B.M(D,B.cube(a1(a)))]),eq=(a,b)=>!S(a,b).length,iv=a=>{let x=a0(a),y=a1(a),n=B.iv(B.S(B.M(x,x),B.M(D,B.M(y,y))));return norm([B.M(x,n),B.S(B.zero,B.M(y,n))])};
function pow(a,n){let r=one;while(n){if(n&1n)r=M(r,a);n>>=1n;if(n)a=M(a,a)}return r}
return{q,degree:B.degree*2,zero,one,A,S,M,cube,pow,iv,D:(a,b)=>M(a,iv(b)),eq,L,X,B,towerD:D}}
function build(f,tower){let B=base(f),F=B,lift=x=>x;for(let D of tower){let G=quad(F,D),old=lift;lift=x=>G.L(old(x));F=G}return{B,F,lift}}
function extend(F,oldTower,newTower){ck(same(oldTower,newTower.slice(0,oldTower.length)),'tower prefix');let L=x=>x;for(let D of newTower.slice(oldTower.length)){let G=quad(F,D),old=L;L=x=>G.L(old(x));F=G}return{F,L}}
function irr(F,f){let d=f.length-1,x=F.rem([0,1]),a=x,ks=[];for(let p=2;p<=d;p++)if(d%p===0&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,j)=>j+2).every(j=>p%j!==0))ks.push(d/p);
for(let k=1;k<=d;k++){a=F.cube(a);if(ks.includes(k))ck(gcd(f,plus(a,x,-1)).length===1,'Rabin')};ck(F.eq(a,x),'Frobenius')}
function monicGcd(F,a,b){let norm=x=>{while(x.length&&!x.at(-1).length)x.pop();return x},r=(a,b)=>{let x=a.slice(),bi=F.iv(b.at(-1));for(let i=x.length-b.length;i>=0;i--){let t=F.M(x[i+b.length-1]||F.zero,bi);if(t.length)for(let j=0;j<b.length;j++)x[i+j]=F.S(x[i+j],F.M(t,b[j]))}return norm(x)};a=norm(a.slice());b=norm(b.slice());while(b.length)[a,b]=[b,r(a,b)];let bi=F.iv(a.at(-1));return a.map(x=>F.M(x,bi))}
function evalP(F,coeff,x){let v=F.zero;for(let i=coeff.length-1;i>=0;i--)v=F.A(F.M(v,x),coeff[i]);return v}
function qPoly(F,K){let a=F.M(K,K),b=F.M(a,K),z=F.zero,o=F.one;return[F.S(K,F.A(a,b)),z,F.S(z,K),z,F.S(z,o),z,o]}
function rootCount(F,g){if(g.length===1)return 0;if(g.length===2)return 1;ck(g.length===3,'degree');return F.S(F.M(g[1],g[1]),F.M(g[0],g[2])).length?2:1}
function verifyRoots(F,g,roots,w){ck(roots.length===rootCount(F,g),'root count '+w);if(roots.length===2)ck(same(roots[0].tower,roots[1].tower)&&!same(roots[0].x,roots[1].x),'distinct roots');for(let r of roots){let G=extend(F,r.oldTower||[],r.tower);ck(!evalP(G.F,g.map(G.L),r.x).length,'gcd root '+w)}}
function state(F,K,qs){if(!K.length||F.eq(qs[0],qs[1]))return null;let Z=x=>F.D(F.M(x,F.S(F.S(F.one,K),F.M(x,x))),K),l=qs.map(x=>F.S(Z(x),F.one));if(l.some(x=>!x.length))return null;let x=qs.map(F.cube),y=l.map(z=>F.M(z,z)),E=F.D(F.S(y[0],y[1]),F.S(x[0],x[1]));if(!E.length)return null;return {E,S3:F.A(F.one,F.S(x[0],F.D(y[0],E)))}}
function parity(F,K,S){let G=quad(F,K,false),t=G.S(G.zero,G.A(G.L(S),G.X)),tm=G.S(t,G.one),a=tm[0]||F.zero,b=tm[1]||F.zero,n=F.S(F.M(a,a),F.M(K,F.M(b,b)));if(!n.length)return {valid:false,both:false};
let tau=G.S(G.zero,G.D(G.A(t,G.one),tm)),tau2m=G.S(G.M(tau,tau),G.one),N=F.q**4n-1n;while(!(N&1n))N>>=1n;
// Work in G[w]/(w^2 - tau*w + 1), independent ternary powering.
let a0=G.one,a1=G.zero;for(let ch of N.toString(3)){let x=G.cube(a0),y=G.cube(a1);a0=G.S(x,G.M(tau,y));a1=G.M(tau2m,y);for(let k=0;k<Number(ch);k++)[a0,a1]=[G.S(G.zero,a1),G.A(a0,G.M(tau,a1))]}
let tr=G.A(G.S(G.zero,a0),G.M(tau,a1));return {valid:true,both:G.eq(tr,G.S(G.zero,G.one))}}
let census=[],starGood=[];
for(let c of CERT.cases){let f=[...c.w].map(Number),B=base(f);irr(B,f);if(c.special){ck(c.w==='11'&&c.m===1,'special');continue}
let nd=NORMS.norms[c.m],g1=monicGcd(B,qPoly(B,B.K),nd.n1.map(B.rem));ck(same(g1,c.g1),'g1 mismatch '+c.d);
verifyRoots(B,g1,c.q1.map(x=>({x:x.x,tower:x.tower})),c.w);
let all=[];for(let e of c.q1){let {F,lift}=build(f,e.tower),K=lift(B.K),x=e.x;if(c.m===0){all.push({tower:e.tower,K,qs:[x,F.S(F.zero,x)]});continue}
let x2=F.M(x,x),quart=[F.S(F.S(F.M(x2,x2),x2),K),F.zero,F.S(x2,F.one),F.zero,F.one],N=nd.normDelta.map(z=>evalP(F,z.map(a=>lift(B.rem(a))),x)),g2=monicGcd(F,quart,N);ck(same(g2,e.g),'g2 mismatch '+c.d);
verifyRoots(F,g2,e.roots.map(y=>({x:y.y,tower:y.tower,oldTower:e.tower})),c.w);
for(let y of e.roots){let {F:G,L}=extend(F,e.tower,y.tower);all.push({tower:y.tower,K:L(K),qs:[L(x),y.y]})}}
ck(same(all,c.all),'pair enumeration mismatch '+c.d);let good=[];
for(let e of all){let {F}=build(f,e.tower),[a,b]=e.qs;if(c.m&&F.eq(F.M(a,a),F.M(b,b)))continue;let st=state(F,e.K,e.qs);if(!st)continue;let z=c.good[good.length];ck(z&&same(z.qs,e.qs)&&same(st.E,z.E)&&F.eq(F.cube(z.S),st.S3),'state mismatch '+c.d);let p=parity(F,e.K,z.S);ck(p.valid===z.parity.valid&&(!p.valid||p.both===z.parity.both),'parity mismatch '+c.d);good.push(p);if(p.valid&&p.both)starGood.push({f,d:c.d,m:c.m,...z})}
ck(good.length===c.good.length,'good count');census.push({m:c.m,d:c.d,pairs:all.length,good:good.length,both:good.filter(p=>p.valid&&p.both).length});
}
const stars=[];for(let i=0;i<starGood.length;i++){let a=starGood[i],z=CERT.stars[i];ck(a.d===z.d&&a.m===z.m,'star case');let {F}=build(a.f,a.tower),Q=a.qs[0],Z=F.D(F.M(Q,F.S(F.S(F.one,a.K),F.M(Q,Q))),a.K),r2c=F.D(F.M(F.S(Z,F.one),F.S(Z,F.one)),a.E);
if(z.invalid){ck(z.reason==='r1_squared_equals_1'&&F.eq(r2c,F.one),'invalid core');stars.push({d:a.d,invalid:true});continue}
let {F:G,L}=extend(F,a.tower,z.tower),st=z.st;F=G;ck(F.eq(F.cube(st.r2),L(r2c))&&F.eq(st.K,L(a.K))&&F.eq(st.S,L(a.S))&&F.eq(F.M(st.delta,st.delta),st.K),'star state');
let two=F.S(F.zero,F.one),t=F.M(two,F.A(st.S,st.delta)),u=F.M(two,F.S(st.S,st.delta));ck(F.eq(t,st.t)&&F.eq(u,st.u),'t/u');
let Tr=x=>F.M(two,F.D(F.A(x,F.one),F.S(x,F.one))),tr=[Tr(st.r2),Tr(t),Tr(u)],amp=tr.map(x=>F.S(x,two));for(let i=1;i<3;i++){let ab=F.M(amp[0],amp[i]),n=F.A(ab,F.A(amp[0],amp[i]));tr.push(F.S(F.D(F.M(n,n),ab),two))}
for(let i=0;i<5;i++)ck(F.eq(F.A(st.ws[i],F.iv(st.ws[i])),tr[i]),'trace certificate');
let powers=st.ws.map((w,i)=>{let M=i<3?9:4,r={[0]:F.one},u=F.iv(w);for(let k=1;k<=M;k++){r[k]=F.M(r[k-1],w);r[-k]=F.M(r[1-k],u)}return r}),map=new Map,checks=0;
for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++)for(let k=-9;k<=9;k++){let n=i*i+j*j+k*k;if(n>86)continue;checks++;let x=F.M(F.M(powers[0][i],powers[1][j]),powers[2][k]),key=JSON.stringify(x),z=map.get(key)||[];z.push(n);map.set(key,z)}
let rel=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){let n=4*(i*i+j*j);if(n>86)continue;let x=F.M(powers[3][-i],powers[4][-j]);for(let m of map.get(JSON.stringify(x))||[])if(n+m&&n+m<=86)rel++}
ck(checks===3407&&rel===0,'short relation exclusion');stars.push({d:a.d,fieldDegree:F.degree,checks,rel})}
return{census,stars}
}
const r=auditFiveFinite(NORMS,CERT);if(JSON.stringify(r)!=="{\"census\":[{\"m\":0,\"d\":2,\"pairs\":2,\"good\":0,\"both\":0},{\"m\":0,\"d\":2,\"pairs\":1,\"good\":0,\"both\":0},{\"m\":0,\"d\":6,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":0,\"d\":6,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":0,\"d\":6,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":0,\"d\":8,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":0,\"d\":17,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":0,\"d\":28,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":0,\"d\":136,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":0,\"d\":223,\"pairs\":1,\"good\":1,\"both\":1},{\"m\":1,\"d\":3,\"pairs\":2,\"good\":0,\"both\":0},{\"m\":1,\"d\":5,\"pairs\":2,\"good\":0,\"both\":0},{\"m\":1,\"d\":7,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":1,\"d\":9,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":1,\"d\":10,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":1,\"d\":13,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":1,\"d\":14,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":1,\"d\":22,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":1,\"d\":24,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":1,\"d\":26,\"pairs\":2,\"good\":2,\"both\":0},{\"m\":1,\"d\":36,\"pairs\":1,\"good\":1,\"both\":1},{\"m\":1,\"d\":57,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":1,\"d\":81,\"pairs\":1,\"good\":1,\"both\":1},{\"m\":1,\"d\":107,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":1,\"d\":116,\"pairs\":1,\"good\":1,\"both\":0},{\"m\":1,\"d\":119,\"pairs\":1,\"good\":1,\"both\":1},{\"m\":1,\"d\":435,\"pairs\":1,\"good\":1,\"both\":1},{\"m\":1,\"d\":571,\"pairs\":1,\"good\":1,\"both\":0}],\"stars\":[{\"d\":223,\"fieldDegree\":446,\"checks\":3407,\"rel\":0},{\"d\":36,\"invalid\":true},{\"d\":81,\"fieldDegree\":162,\"checks\":3407,\"rel\":0},{\"d\":119,\"fieldDegree\":238,\"checks\":3407,\"rel\":0},{\"d\":435,\"fieldDegree\":435,\"checks\":3407,\"rel\":0}]}")throw Error('cold finite mismatch');console.log(JSON.stringify(r));
