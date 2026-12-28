// Node. Independent exact flower contacts and tangent estimates for the five radius-16Δ holes.
console.log(JSON.stringify((function(){
"use strict";
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a};
function normal(a,d){if(d<0){d=-d;a=a.map(x=>-x)}let g=d;for(let x of a)g=G(g,x);return {a:a.map(x=>x/g),d:d/g}}
const mk=(k,n=1n,d=1n)=>normal(Array.from({length:8},(_,i)=>i===k?BigInt(n):0n),BigInt(d)),rat=(n,d=1)=>mk(0,n,d),Z=rat(0),O=rat(1),s=mk(1),c=mk(2),R=mk(4),add=(v,w)=>normal(v.a.map((x,i)=>x*w.d+w.a[i]*v.d),v.d*w.d),neg=v=>({a:v.a.map(x=>-x),d:v.d}),sub=(v,w)=>add(v,neg(w)),K=(n,d=1)=>rat(n,d);
function mul(a,b){let x=Array(8).fill(0n),den=1638400n*a.d*b.d;for(let i=0;i<8;i++)if(a.a[i])for(let j=0;j<8;j++)if(b.a[j]){let sp=(i&1)+(j&1),cp=((i>>1)&1)+((j>>1)&1),rp=(i>>2)+(j>>2),v=a.a[i]*b.a[j];function red(p,q,r,k,d){if(p>=2){red(p-2,q,r,k,4n*d);red(p-1,q,r,-2n*k,4n*d)}else if(q>=2){red(p,q-2,r,3n*k,4n*d);red(p+1,q-2,r,2n*k,4n*d)}else if(r>=2){red(p,q,r-2,17n*k,5n*d);red(p+1,q,r-2,18n*k,5n*d)}else{if(1638400n%d!==0n)throw Error("den");x[p+2*q+4*r]+=k*(1638400n/d)}}red(sp,cp,rp,v,1n)}return normal(x,den)}
const eq=(x,y)=>sub(x,y).a.every(v=>v===0n),Psub=(v,w)=>v.map((x,i)=>sub(x,w[i])),dot=(v,w)=>add(mul(v[0],w[0]),mul(v[1],w[1])),len=(v,w)=>{let d=Psub(v,w);return dot(d,d)},h=K(1,2),r=mul(mul(K(4,5),sub(O,s)),c),u=add(r,mul(add(mul(K(2),s),O),c)),t=mul(K(2),mul(s,c)),k=sub(O,mul(K(2),mul(s,s)));
if(!eq(mul(mul(K(2),c),r),O)||!eq(add(mul(u,u),mul(h,h)),mul(R,R)))throw Error("definitions");
const box=10n**12n,ish=z=>{if(z<2n)return z;let h=1n << BigInt(Math.ceil(z.toString(2).length/2));for(;;){let u=(h+z/h)>>1n;if(u>=h)return h;h=u}};
let sr=ish(5n*box*box),SL=(sr-box)/4n,SH=(sr+1n-box+3n)/4n,CL=ish((3n*box+2n*SL)*box/4n),CH=ish((3n*box+2n*SH)*box/4n)+1n,RL=ish((17n*box+18n*SL)*box/5n),RH=ish((17n*box+18n*SH)*box/5n)+1n;
function sign(q){let base=[[SL,SH],[CL,CH],[RL,RH]],lo=0n,hi=0n;for(let i=0;i<8;i++){let a=box,b=box;for(let j=0;j<3;j++)if(i>>j&1){a=a*base[j][0]/box;b=(b*base[j][1]+box-1n)/box}let x=q.a[i];lo+=x*(x<0n?b:a);hi+=x*(x<0n?a:b)}if(lo>0n)return 1;if(hi<0n)return -1;if(q.a.every(v=>v===0n))return 0;throw Error("uncertified sign")}
const rot=v=>[sub(mul(s,v[0]),mul(c,v[1])),add(mul(c,v[0]),mul(s,v[1]))];let f={P:[r,Z],T:[sub(u,c),add(h,s)],U:[u,h],L:[u,neg(h)],Q:[add(O,mul(r,s)),h],q:[add(O,mul(r,s)),neg(h)],S:[add(r,c),s],s:[add(r,c),neg(s)],W:[mul(R,k),mul(R,t)]},vs={};for(let label in f){let p=f[label];for(let i=0;i<5;i++){vs[label+i]=p;p=rot(p)}}

const cross=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b)=>sign(cross(a,b)),sq=x=>mul(x,x),n2=x=>dot(x,x),vn=x=>x.map(neg),same=(p,q)=>eq(len(p,q),Z),m5=i=>(i%5+5)%5;
vs.O=[Z,Z];let tile=[];
for(let i=0;i<5;i++){let S=['s','q','T','W','L'],idx=(p,j=0)=>p+m5(i+j);
tile.push({name:idx('V'),col:1+m5(2*i),edges:[[idx('P'),idx('q')],[idx('q'),idx('s')],[idx('s'),idx('S'),idx('P')],[idx('S'),idx('Q')],[idx('Q'),idx('P')]]});
tile.push({name:idx('E'),col:1+m5(2*i+1),edges:[[idx('P'),idx('P',1),idx('P',3)],[idx('P',1),idx('q',1)],[idx('q',1),idx('T'),idx('P')],[idx('T'),idx('Q'),idx('P',1)],[idx('Q'),idx('P')]]});
tile.push({name:idx('F'),col:1+m5(2*i+3),edges:[[idx('S'),idx('Q')],[idx('Q'),idx('T'),idx('P',1)],[idx('T'),idx('W')],[idx('W'),idx('U'),'O'],[idx('U'),idx('S')]]});
tile.push({name:idx('G'),col:1+m5(2*i+4),edges:[[idx('s',1),idx('q',1)],[idx('q',1),idx('T'),idx('P')],[idx('T'),idx('W')],[idx('W'),idx('L',1),'O'],[idx('L',1),idx('s',1)]]});}
let cent=[];for(let i=0;i<5;i++){cent.push(["P"+i,"P"+m5(i+1),"P"+m5(i+3)]);tile.push({name:"O"+i,col:0,edges:[["s"+i,"S"+i,"P"+i],["S"+i,"U"+i],["U"+i,"L"+i,"O"],["L"+i,"s"+i]]})}tile.push({name:"C",col:0,edges:cent});
let signs={end:0,foot:0,arc:0,tiles:0},equalities={};
function circlePredicate(A,B,outer){let gap=sub(add(A,B),O),v=sign(gap),K4=mul(K(4),mul(A,B));return outer?(v>0?1:sign(sub(K4,sq(gap)))):(v<0?-1:sign(sub(sq(gap),K4)))}
for(let i=0;i<5;i++)for(let [lo,col,target,exc] of [
 ["U",0,"O"+i,["L"+i,"s"+i]],["L",0,"O"+i,["U"+i,"S"+i]],["T",1+m5(2*i+1),"E"+i,["P"+i,"P"+m5(i+1)]],["U",1+m5(2*i+3),"F"+i,["T"+i]],["L",1+m5(2*i+2),"G"+m5(i-1),["T"+m5(i-1)]]]){
let label=lo+i,p=vs[label],eqs=new Set;
for(let w of tile.filter(t=>t.col===col)){let near=w.name===target;signs.tiles++;
function check(v,k,allowed=""){signs[k]++;if(v===(near?-1:1))return;if(v===0&&near&&exc.includes(allowed)){eqs.add(allowed);return}throw Error([label,w.name,k,v,allowed]);}
for(let [ai,bi,ci] of w.edges){let a=vs[ai],b=vs[bi];check(sign(sub(len(p,a),O)),"end",ai);check(sign(sub(len(p,b),O)),"end",bi);
if(ci===undefined){if(near)continue;let e=Psub(b,a),d=Psub(p,a),T=dot(d,e),V=n2(e);if(sign(T)>0&&sign(sub(T,V))<0)check(sign(sub(sq(cross(e,d)),V)),"foot");continue}
let c=vs[ci],A=Psub(a,c),B=Psub(b,c),V=Psub(p,c),W=near?vn(V):V,alpha=ori(A,B);if(!alpha||!eq(n2(A),n2(B)))throw Error("minor arc definition");
if(eq(n2(V),Z)){check(sign(sub(n2(A),O)),"arc");continue}
if(ori(A,W)*alpha<0||ori(W,B)*alpha<0)continue;let v=circlePredicate(n2(V),n2(A),near),ep=ori(A,W)===0&&sign(dot(A,W))>0?ai:ori(B,W)===0&&sign(dot(B,W))>0?bi:"";check(v,"arc",ep)
}}if([...eqs].sort().join()!==exc.sort().join())throw Error("missing "+label);equalities[label+':'+col]=[...eqs].sort()}
let centers={};for(let i=0;i<5;i++){centers['T'+i]=1+m5(2*i+1);centers['U'+i]=1+m5(2*i+3);centers['L'+i]=1+m5(2*i+2)}
let centerPairs=0;for(let [a,ha] of Object.entries(centers))for(let [b,hb] of Object.entries(centers))if(a<b&&ha===hb){if(eq(len(vs[a],vs[b]),O))throw Error("same hue center contact "+a+b);centerPairs++}

const cw=x=>[x[1],neg(x[0])],ccw=x=>[neg(x[1]),x[0]],diff=(p,q)=>Psub(vs[p],vs[q]),s36sq=mul(K(4),mul(mul(s,s),mul(c,c)));
function viable(towards,d){if(sign(dot(towards,d))!==1)throw Error("wrong outgoing arc")}
let tP=ccw(diff('P0','P3')),tQ=diff('Q0','P0'),tQF=cw(diff('T0','P1')),tWF=diff('W0','T0');
viable(diff('P1','P0'),tP);viable(diff('Q0','T0'),tQF);
for(let [point,v1,v2,D] of [[0,tP,tQ,diff('T0','P0')],[1,tQF,tWF,diff('U0','T0')]]){
 if(!ori(v1,v2))throw Error('axes tangent');for(let v of [v1,v2]){let p=dot(v,D);if(sign(p)!==1||sign(sub(sq(p),mul(s36sq,n2(v))))<0)throw Error('corner dot')}}
if(sign(sub(s36sq,K(16,49)))!==1)throw Error('corner gamma');
let fwd=ccw(vs.U0),red=cw(vs.U0);viable(diff('W0','U0'),fwd);viable(diff('L0','U0'),red);
for(let [v,y] of [[fwd,'T0'],[red,'L0'],[red,'s0']]){let d=dot(v,diff('U0',y));if(sign(d)!==-1||sign(sub(mul(K(4),sq(d)),n2(v)))!==1)throw Error('noncap slope')}
if(sign(sub(K(256-49,98),K(2)))!==1)throw Error('radial clearance constants');
return {signs,centerPairs,cornerDots:4,outwardSlopes:3,equalities}
})()));
