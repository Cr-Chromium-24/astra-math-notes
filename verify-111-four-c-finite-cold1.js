const fs=require("node:fs"); const path=require("node:path"); const DATA=JSON.parse(fs.readFileSync(path.join(__dirname,"111-four-c-independent-data.json"),"utf8"));
function auditFourCFinite(DATA){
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
return{q,degree,zero,one,A,S,M,cube,pow,iv,D:(a,b)=>M(a,iv(b)),eq,rem,K:[0,1],nth:n=>{let a=[];while(n){a.push(Number(n%3n));n/=3n}return a}}}
function quad(B,D,check=true){if(check)ck(D.length&&!B.eq(B.pow(D,(B.q-1n)/2n),B.one),'quadratic nonsquare');
let q=B.q**2n,norm=a=>{while(a.length&&!a.at(-1).length)a.pop();return a},zero=[],one=[B.one],L=a=>norm([a]),X=[B.zero,B.one],a0=a=>a[0]||B.zero,a1=a=>a[1]||B.zero,
A=(a,b)=>norm([B.A(a0(a),a0(b)),B.A(a1(a),a1(b))]),S=(a,b)=>norm([B.S(a0(a),a0(b)),B.S(a1(a),a1(b))]),M=(a,b)=>{let x=a0(a),y=a1(a),u=a0(b),v=a1(b);return norm([B.A(B.M(x,u),B.M(D,B.M(y,v))),B.A(B.M(x,v),B.M(y,u))])},
cube=a=>norm([B.cube(a0(a)),B.M(D,B.cube(a1(a)))]),eq=(a,b)=>!S(a,b).length,iv=a=>{let x=a0(a),y=a1(a),n=B.iv(B.S(B.M(x,x),B.M(D,B.M(y,y))));return norm([B.M(x,n),B.S(B.zero,B.M(y,n))])};
function pow(a,n){let r=one;while(n){if(n&1n)r=M(r,a);n>>=1n;if(n)a=M(a,a)}return r}
return{q,degree:B.degree*2,zero,one,A,S,M,cube,pow,iv,D:(a,b)=>M(a,iv(b)),eq,L,X,B,towerD:D,nth:n=>norm([B.nth(n%B.q),B.nth(n/B.q)])}}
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
let tr=G.A(G.S(G.zero,a0),G.M(tau,a1));let diff=G.S(tr,G.S(G.zero,G.one)),x=diff[0]||F.zero,y=diff[1]||F.zero,nn=F.S(F.M(x,x),F.M(K,F.M(y,y)));return {valid:true,both:!diff.length,atLeastOne:!nn.length}}

function sqrt(F,x){if(!x.length)return F.zero;let neg=F.S(F.zero,F.one);if(F.q%4n===3n){let a=F.pow(x,(F.q+1n)/4n);return F.eq(F.M(a,a),x)?a:null}if(!F.eq(F.pow(x,(F.q-1n)/2n),F.one))return null;let n=F.q-1n,k=0;while(!(n&1n)){n>>=1n;k++}let z=null;
let seeds=[];if(F.B)for(let i=0n;i<64n;i++)seeds.push(F.nth(F.B.q+i));for(let i=2n;i<128n&&i<F.q;i++)seeds.push(F.nth(i));for(let a of seeds)if(a.length&&F.eq(F.pow(a,(F.q-1n)/2n),neg)){z=a;break}ck(z!==null,'no nonsquare seed');let c=F.pow(z,n),r=F.pow(x,(n+1n)/2n),y=F.pow(x,n);while(!F.eq(y,F.one)){let h=y,j=0;while(!F.eq(h,F.one)){h=F.M(h,h);j++;ck(j<k,'sqrt convergence')}let d=F.pow(c,1n<<BigInt(k-j-1));r=F.M(r,d);c=F.M(d,d);y=F.M(y,c);k=j}ck(F.eq(F.M(r,r),x),'sqrt');return r}
function roots(F,g){while(g.length&&!g.at(-1).length)g.pop();ck(g.length>=1&&g.length<=3,'gcd degree '+g.length);if(g.length===1)return[];if(g.length===2){let r=F.D(F.S(F.zero,g[0]),g[1]);ck(!evalP(F,g,r).length,'linear root');return[{F,r,L:x=>x}]}
let b=F.D(g[1],g[2]),c=F.D(g[0],g[2]),D=F.S(F.M(b,b),c),s=sqrt(F,D),G=F,L=x=>x;if(s===null){G=quad(F,D);L=G.L;s=G.X}let R=[G.S(L(b),s),G.A(L(b),s)].filter((v,i,a)=>!i||!G.eq(v,a[0])).map(r=>({F:G,r,L})); // (-b±sqrt)/2 equals b∓sqrt in characteristic3
for(let e of R)ck(!evalP(G,g.map(L),e.r).length,'quadratic root');return R}
function inverseCube(F,a){for(let i=1;i<F.degree;i++)a=F.cube(a);return a}
function evalA(F,c,K,q){return evalP(F,c.map(a=>evalP(F,a.map(x=>x===0?F.zero:x===1?F.one:F.S(F.zero,F.one)),K)),q)}
function evalR(F,c,K,q,Z){return evalP(F,c.map(a=>evalA(F,a,K,q)),Z)}
let census=[];for(let mode=0;mode<2;mode++){let N=DATA.norms[mode];for(let w of DATA.Fs[mode]){let f=[...w].map(Number),d=f.length-1,B=base(f);irr(B,f);if(d===1){ck(w==='11','linear');census.push({mode,d,special:true});continue}let g1=monicGcd(B,qPoly(B,B.K),N.n1.map(B.rem)),pairs=[];
for(let x of roots(B,g1)){let F=x.F,K=x.L(B.K),q1=x.r;if(!mode){pairs.push({F,K,qs:[q1,F.S(F.zero,q1)]});continue}let s=F.M(q1,q1),quart=[F.S(F.S(F.M(s,s),s),K),F.zero,F.S(s,F.one),F.zero,F.one],P=N.normDelta.map(c=>evalP(F,c.map(a=>x.L(B.rem(a))),q1)),g=monicGcd(F,quart,P);for(let y of roots(F,g))pairs.push({F:y.F,K:y.L(K),qs:[y.L(q1),y.r]})}
let good=0;for(let {F,K,qs} of pairs){if(mode&&F.eq(F.M(qs[0],qs[0]),F.M(qs[1],qs[1])))continue;let s=state(F,K,qs);if(!s)continue;let S=inverseCube(F,s.S3),p=parity(F,K,S);ck(p.valid&&!p.both&&!p.atLeastOne,'outer even');good++}census.push({mode,d,pairs:pairs.length,good,allEven:true})}}
return{census}}
const r=auditFourCFinite(DATA);if(JSON.stringify(r)!=="{\"census\":[{\"mode\":0,\"d\":1,\"special\":true},{\"mode\":0,\"d\":2,\"pairs\":2,\"good\":0,\"allEven\":true},{\"mode\":0,\"d\":2,\"pairs\":1,\"good\":0,\"allEven\":true},{\"mode\":0,\"d\":8,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":0,\"d\":13,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":0,\"d\":16,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":1,\"d\":1,\"special\":true},{\"mode\":1,\"d\":3,\"pairs\":2,\"good\":0,\"allEven\":true},{\"mode\":1,\"d\":5,\"pairs\":2,\"good\":0,\"allEven\":true},{\"mode\":1,\"d\":6,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":1,\"d\":10,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":1,\"d\":13,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":1,\"d\":19,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":1,\"d\":32,\"pairs\":2,\"good\":2,\"allEven\":true},{\"mode\":1,\"d\":37,\"pairs\":2,\"good\":2,\"allEven\":true}]}")throw Error('independent audit mismatch');console.log(JSON.stringify(r));
