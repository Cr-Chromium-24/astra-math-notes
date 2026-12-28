// Independent interval audit for the quadratic 111 theorem. Only the numeric starting fractions and analytic chord identity are shared with the first implementation.
// Enclose every IEEE-754 operation by one representable value in each direction. All inputs and every intermediate are finite; bit steps implement the directed rounding enclosure.
const b=new ArrayBuffer(8),f=new Float64Array(b),u=new BigUint64Array(b);
function next(x,dir){if(!Number.isFinite(x))throw Error('nonfinite');if(x===0)return dir*Number.MIN_VALUE;f[0]=x;u[0]+=BigInt(Math.sign(x)*dir);return f[0]}
const dn=x=>next(x,-1),up=x=>next(x,1),add=(x,y)=>[dn(x[0]+y[0]),up(x[1]+y[1])],neg=x=>[-x[1],-x[0]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>{let a=x[0]*y[0],b=x[0]*y[1],c=x[1]*y[0],d=x[1]*y[1];return [dn(Math.min(a,b,c,d)),up(Math.max(a,b,c,d))]},sq=x=>[x[0]*x[1]<=0?0:dn(Math.min(x[0]*x[0],x[1]*x[1])),up(Math.max(x[0]*x[0],x[1]*x[1]))],inv=x=>{if(x[0]<=0)throw Error('divide');return[dn(1/x[1]),up(1/x[0])]},one=[1,1],two=[2,2],four=[4,4],point=x=>[x,x],scale=(x,k)=>mul(x,point(k)),sum=(x,y,z)=>add(add(x,y),z),prod=(x,y,z)=>mul(mul(x,y),z),outside=x=>x[0]>0||x[1]<0,box=(l,h)=>[dn(l),up(h)];
const As=[box(27912878/10000000,27912879/10000000),[3,3],box(3048917/1000000,3048918/1000000),box(3236067/1000000,3236069/1000000)];
function axes(A,n){const V=n===1?add(A,two):n===2?sq(A):mul(add(A,two),sq(sub(A,one)));return [V,sub(V,four)]}
// Direct half-phase rational charts modulo sign. Each eta has a representative on the right semicircle, including its imaginary-axis ends. The cross trace can flip signs but its ellipse is centrally symmetric.
function trig(t){
let U=sq(t);let C=mul(sub(one,U),inv(add(one,U)));C=[Math.max(0,C[0]),Math.min(1,C[1])];
// 2t/(1+t²) is monotone on [-1,1]; direct endpoint evaluation.
function sn(x){let k=point(x);return mul(scale(k,2),inv(add(one,sq(k))))}
let S=[Math.max(-1,sn(t[0])[0]),Math.min(1,sn(t[1])[1])],P=sub(one,scale(sq(S),2));return [C,S,P];}
function chord(A,i,j,n){const [ci,si,pi]=i,[cj,sj,pj]=j,cc=mul(ci,cj),ss=mul(si,sj);
let csum=sub(cc,ss),ssum=add(mul(ci,sj),mul(cj,si)),s=scale(add(cc,ss),2),D=mul(sub(A,scale(pi,2)),sub(A,scale(pj,2))),K=sub(four,sq(s));K[0]=Math.max(0,K[0]);
let X=add(prod(A,csum,sub(D,K)),mul(s,K)),Y=mul(ssum,add(D,K)),[v,w]=axes(A,n);
return sub(add(mul(w,sq(X)),prod(v,sub(sq(A),four),sq(Y))),prod(sq(D),v,w))}
function tricover(A){let visited=0,leaves=[0,0,0],depth=0;
let stack=[[[[-1,1],[-1,1],[-1,1]],0]];while(stack.length){const [v,d]=stack.pop();visited++;depth=Math.max(depth,d);let p=v.map(trig),rej=false;
for(let k of [2,0,1])if(outside(chord(A,p[k],p[(k+1)%3],k+1))){leaves[k]++;rej=true;break;}if(rej)continue;if(d>66)throw Error('triple unresolved '+JSON.stringify(v));
let which=0;for(let k=1;k<3;k++)if(v[k][1]-v[k][0]>v[which][1]-v[which][0])which=k;let [l,h]=v[which],mid=(l+h)/2;for(let pair of [[l,mid],[mid,h]]){let w=v.slice();w[which]=pair;stack.push([w,d+1])}}return {visited,leaves,depth}}
// Compute the even / odd two-edge constraints in the actual quotient algebra I[q]/(q²-Y), using only the single-edge trace formula instead of the author's explicit coefficient arrays.
function splitF(A,p,r,n){
 const Y=mul(sub(one,sq(p)),sub(one,sq(r))),C=x=>[x,[0,0]],Q=[[0,0],one],plus=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],minus=(x,y)=>[sub(x[0],y[0]),sub(x[1],y[1])],tm=(x,y)=>[add(mul(x[0],y[0]),prod(x[1],y[1],Y)),add(mul(x[0],y[1]),mul(x[1],y[0]))],dm=(x,y)=>[mul(x[0],y),mul(x[1],y)],sm=(x,k)=>dm(x,point(k)),qs=x=>[add(sq(x[0]),mul(sq(x[1]),Y)),scale(mul(x[0],x[1]),2)];
 const pr=mul(p,r),D=mul(sub(A,scale(p,2)),sub(A,scale(r,2))),K=sm(minus(C(sub(one,pr)),Q),2),L=minus(C(D),K),M=plus(C(D),K);
 const Re=plus(plus(dm(tm(qs(L),sm(minus(C(add(one,pr)),Q),.5)),sq(A)),dm(tm(K,L),scale(mul(A,add(p,r)),2))),tm(qs(K),sm(plus(C(add(one,pr)),Q),2)));
 const Im=dm(tm(qs(M),sm(plus(C(sub(one,pr)),Q),.5)),sub(sq(A),four));
 let [v,w]=axes(A,n);
 return minus(plus(dm(Re,w),dm(Im,v)),C(prod(sq(D),v,w)))}
function zerocover(A,n,odd){let seen=0,leaf=[0,0,0],depth=0,root=[A,[-1,1],[-1,1]];
 let st=[[root,0]];while(st.length){let [[A,p,r],d]=st.pop();seen++;depth=Math.max(depth,d);
 const Z=sub(scale(sub(one,sq(p)),4),mul(sub(A,two),sub(A,scale(p,2))));if(Z[1]<0){leaf[0]++;continue}
 let [E,O]=splitF(A,p,r,n);if(outside(E)){leaf[1]++;continue}if(odd&&outside(O)){leaf[2]++;continue}if(d>=66)throw Error('zero unresolved');
 let v=[A,p,r],k=0;for(let j=1;j<3;j++)if(v[j][1]-v[j][0]>=v[k][1]-v[k][0])k=j;
 let [l,h]=v[k],m=(l+h)/2;for(let q of [[l,m],[m,h]]){let w=v.slice();w[k]=q;st.push([w,d+1])}}
 return {seen,leaf,depth}}
function audit(){return {tri:As.map(tricover),zero:[zerocover(box(2768/1000,10/3),1,false),zerocover(box(3,10/3),3,false),zerocover(As[0],3,true)]}}

console.log(JSON.stringify(audit()));
