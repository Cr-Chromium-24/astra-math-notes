// Independent generic-fiber check, written for the scope of this geometric certificate.
// F9 elements use b+3a for a+bi (opposite coordinate order from the supplied factors).
const blocks=[[2,4,1],[3,3,4,6,1,2],[4,8,8,7,2,2],[3,4,0,2,5,8,1,5,6,7,0,0,6,3,1],[7,0,1,5,8,1,1,5,7,7,5,2,8,2,1,2,0,8,8,7,1,5,4,1,3,8,6,1,2,1,5,3,3,2,0,1,6,1,3,7,3,2,7,1,6,4,8,3,2,5,7,2,6,8,5,7,7,8,7,1,7,2,2,1,3,8,5,6,4,8,8,1,4,2,6,5,7,4,7,8,0,7,6,6,1,2,4,3,6,6,2,7,7,8,8,5,3,4,2,1,4,0,4,3,2,5,2,1,0,8,3,3,1,5,1,4,5,2,3,8,1,5,1,4,1,5,2,8,0,4,5,8,6,2,1,0,0,1,1,7,8,3,2,6,0,3,0,5,6,2,8,4,6,5,4,1,7,3,2,3,6,8,7,7,8,3,5,8,3,1,1,5,3,2,6,4,1,6,7,6,0,8,4,1,2,3,1,5,7,7,7,7,7,4,0,3,8,2,1,4,6,3,3,6,0,1,2,6,8,5,8,5,8,6,8,4,0,2,4,6,1,2,8,7,4,7,5,4,0,4,3,5,4,2,8,5,4,8,7,7,1,7,5,5,2,2,5,3,1,1,8,7,3,7,3,1,0,0,7,7,1,1,5,2,2,1,8,2,4,0,1,0,2,1]];
const pack=(a,b)=> ((b%3+3)%3) +3*((a%3+3)%3), cv=t=>pack(t%3,Math.floor(t/3)), one=pack(1,0),i=pack(0,1),p3=t=>(t%3+3)%3;
const addF=[],mulF=[],negF=[],invF=[];
for(let u=0;u<9;u++){let a=Math.floor(u/3),b=u%3;negF[u]=pack(-a,-b);for(let v=0;v<9;v++){let c=Math.floor(v/3),d=v%3;addF[9*u+v]=pack(a+c,b+d);mulF[9*u+v]=pack(a*c-b*d,a*d+b*c);if(mulF[9*u+v]===one)invF[u]=v}}
const ztrim=x=>{let j=x.length;while(j&&!x[j-1])j--;x.length=j;return x};
const padd=(a,b)=>ztrim(Array.from({length:Math.max(a.length,b.length)},(_,j)=>addF[9*(a[j]||0)+(b[j]||0)]));
const psub=(a,b)=>padd(a,b.map(c=>negF[c]));
const pmul=(a,b)=>{let ar=Array(Math.max(0,a.length+b.length-1)).fill(0);for(let j=0;j<a.length;j++)if(a[j])for(let h=0;h<b.length;h++)if(b[h])ar[j+h]=addF[9*ar[j+h]+mulF[9*a[j]+b[h]]];return ztrim(ar)};
const scale=(a,s)=>ztrim(a.map(c=>mulF[9*c+s]));
function divrem(a,b){if(!b.length)throw Error('div0');a=a.slice();let q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){const j=a.length-b.length,c=mulF[9*a.at(-1)+invF[b.at(-1)]];q[j]=c;for(let h=0;h<b.length;h++)a[j+h]=addF[9*a[j+h]+negF[mulF[9*c+b[h]]]];ztrim(a)}return [q,a]}
const xgcd=(a,b)=>{let s=[one],t=[];while(b.length){let [q,r]=divrem(a,b);[a,b,s,t]=[b,r,t,psub(s,pmul(q,t))]}return [a,s]};
const const1=[one], X=[0,one];
function checkBlock(input){
const mod=input.map(cv),qr=a=>divrem(a,mod)[1],m=(a,b)=>qr(pmul(a,b)),inv=a=>{let [g,s]=xgcd(a,mod);if(g.length!==1)throw Error('nonunit');let q=qr(scale(s,invF[g[0]]));if(m(a,q).join()!==const1.join())throw Error('bad inverse');return q},exp=(a,n)=>{let r=const1;while(n){if(n%2)r=m(r,a);n=Math.floor(n/2);if(n)a=m(a,a)}return r};
const V=d=>m(exp(d,4),exp(padd(exp(d,2),const1),2)),D=psub(m([i],psub(X,const1)),const1),v=V(X),n=psub(V(psub(X,[i])),v),K3=m(n,inv(exp(D,3))),L3=psub(m(v,inv(K3)),exp(padd(X,const1),6));
if(!L3.length)return {degree:mod.length-1,zero:true};
const K9=exp(K3,3), H3=psub(L3,[i]);
const tr=a=>{while(a.length&&!a.at(-1).length)a.pop();return a};
const plus=(a,b)=>tr(Array.from({length:Math.max(a.length,b.length)},(_,t)=>padd(a[t]||[],b[t]||[])));
const minus=(a,b)=>tr(Array.from({length:Math.max(a.length,b.length)},(_,t)=>psub(a[t]||[],b[t]||[])));
const times=(a,b)=>{let c=Array.from({length:Math.max(0,a.length+b.length-1)},()=>[]);for(let j=0;j<a.length;j++)for(let t=0;t<b.length;t++)c[j+t]=padd(c[j+t],m(a[j],b[t]));return tr(c)};
const U=[[],const1],O=[const1],sqr=a=>times(a,a),cube=a=>{let c=Array.from({length:Math.max(0,(a.length-1)*3+1)},()=>[]);for(let j=0;j<a.length;j++)c[3*j]=exp(a[j],3);return tr(c)};
function constraints(J){
 const d=minus([J],U),v=times(sqr(sqr(d)),sqr(plus(sqr(d),O))),Z=sqr(plus(d,O));
 const A=cube(times(plus(U,O),Z)),B=plus(U,Z),B3=cube(B),KA=times([K9],A),KB=times([K9],B3);
 // Signed square elimination by expansion of the *two* possible relative signs.
 return {zero:minus(v,KA),sign:minus(sqr(minus(v,plus(KA,KB))),times(KA,KB)),degenerate:B};
}
function degG(a,b){
 while(b.length){let rec=inv(b.at(-1));let q=a.map(x=>x.slice());while(q.length>=b.length){let j=q.length-b.length,f=m(q.at(-1),rec);for(let h=0;h<b.length;h++)q[h+j]=psub(q[h+j],m(f,b[h]));tr(q)}[a,b]=[b,q];}if(!a.length)throw Error('bothzero');inv(a.at(-1));return a.length-1;
}
let low=constraints(L3).sign, high=constraints(H3);return {degree:mod.length-1,three:[degG(low,high.degenerate),degG(low,high.zero),degG(low,high.sign)]}
}
const out=blocks.map(checkBlock);if(out.slice(2).some(a=>!a.three?.every(v=>v===0))||!out[0].zero||!out[1].zero)throw Error('cover fail');console.log(JSON.stringify(out));
