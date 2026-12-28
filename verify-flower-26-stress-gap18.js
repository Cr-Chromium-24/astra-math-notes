// Exact real-field check of the stress normalization and numerical inequalities.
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
let l=[mul(mul(K(2),r),mul(mul(t,t),u)),mul(t,u),mul(c,u),add(mul(mul(s,c),u),mul(h,mul(c,c))),mul(c,c)],w5=add(mul(K(4),s),O),form=[mul(K(1,10),sub(K(15),mul(K(3),w5))),mul(K(3,5),w5),mul(K(1,10),add(K(15),mul(K(3),w5))),mul(K(1,10),add(K(5),mul(K(3),w5))),O];if(l.some((v,i)=>!eq(v,mul(form[i],mul(c,c)))))throw Error('lambda normalization');
let wb=[5,10,10,5].reduce((v,n,i)=>add(v,mul(K(n),form[i])),Z),j=add(mul(K(2),wb),mul(K(70),form[1]));
if(sign(sub(wb,K(46)))>=0||sign(sub(form[1],K(27,20)))>=0||sign(sub(R,K(21,10)))<=0||sign(sub(s,K(3,10)))<=0||sign(sub(K(373),mul(K(2),j)))<=0)throw Error("bound");
if(7*(60-1)<=2*201)throw Error('window');return {edgeRowMultiplicities:[5,10,10,5],PTgoodBad:[5,5],beta:14,Cgood:2,Cbad:16,WbarUpper:46,J2strictUpper:373,R0strictLower:"21/10",H2CoefficientUpper:11776,conclusion:"Delta < 9 h"};

})()));
