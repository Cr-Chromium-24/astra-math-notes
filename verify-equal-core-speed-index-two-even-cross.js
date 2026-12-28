'use strict';
function check2(){const need=(b,m)=>{if(!b)throw Error(m)},md=(i,n)=>(i%n+n)%n,gcd=(a,b)=>b?gcd(b,a%b):a;
function fg(F,G,t,r){let n=F.length;for(let j=0;j<n;j++){let f=i=>+F[md(i,n)],g=i=>+G[md(i,n)];need(md(f(j+1)-f(j),3)!==2,"middle");need(g(j)!==g(j+2*t)&&g(j)!==f(j)&&g(j)!==md(f(j+2*r)-1,3),"spoke");}}
const loops1=[["120000","002211"],["00120000","11002211"]];
for(let x of loops1)for(let y of loops1){need(x[0].endsWith("0000")&&x[1].endsWith("2211"),"four suffix");fg(x[0]+y[0],x[1]+y[1],2,-1);}
const loops2=[["1201","0112","1120"],["1102","1221","0112","1120"]];
function tw(w){let n=w.length;for(let x=0;x<n;x++)for(let c of [0,1]){let f=(i,k)=>+w[md(i,n)][k],g=(i,k)=>+w[md(i,n)][2+k];
need(md(f(x+1,1-c)-f(x,c),3)!==2&&g(x+1,c)!==g(x,c)&&g(x,c)!==f(x,c)&&g(x,c)!==md(f(x-2,c)-1,3),"2-row");}}
for(let x of loops2)for(let y of loops2){need(x.slice(-2).join()==="0112,1120","two suffix");tw([...x,...y]);}
const thirteen={"2,3":["01111200112011220111111222","10222111000222111002022110"],"5,9":["00112012201200011201220122","12021120012121220110001210"],"5,12":["00012012220122222220122012","12101221102001000002011221"]};
let seasonal=0;for(let M=2;M<=40;M++){if(!(M%3))continue;for(let t=1;t<M;t++){let N=M/gcd(M,t);if([1,2,4,5,7].includes(N))continue;
for(let r=0;r<M;r++){let fail=true;for(let u=0;u<M&&fail;u++){let T=u*t%M;if(3*T<M||3*T>2*M)continue;for(let sigma of [-1,1]){let good=[0,1].some(j=>{let x=md(3*u+sigma*M+3*M*j,6*M);return x>=2*M&&x<=4*M;});let z=md(3*r*u+sigma*M,3*M);if(good&&(z<=M||z>=2*M))fail=false;}}if(!fail)continue;seasonal++;if(r===M-1&&(t===2||t===M-2||md(2*t,M)===1||md(2*t,M)===M-1))continue;let a=thirteen[[Math.min(t,M-t),r]];need(M===13&&a,"uncovered finite case");fg(a[0],a[1],t,r);}}}
function zero(B,C,d,s){let n=B.length;for(let i=0;i<n;i++){let x=k=>+B[md(k,n)],y=k=>+C[md(k,n)],a=k=>3-x(k)-x(k+d),b=k=>3-y(k)-y(k+d);need(x(i)!==x(i+d)&&y(i)!==y(i+d)&&a(i)!==b(i)&&b(i)!==md(a(i+s)+1,3),"true two-layer rectangle");}}
const thin=[null,[["102","021"],["0202","2121"]],[["012","120"],["0012","0120"]]];
for(let d of [1,2])for(let x of thin[d])for(let y of thin[d]){need(x[0].slice(-d-1)===y[0].slice(-d-1)&&x[1].slice(-d-1)===y[1].slice(-d-1),"thin suffix");zero(x[0]+y[0],x[1]+y[1],d,1);}
let tests=0;for(let n=9;n<=201;n+=2)for(let s=2;s<=n-3;s+=2){if(Math.abs(n-2*s)<=1)continue;let B=[],C=[];for(let t=0;t<n;t++){B.push(t===0||t===s?2:t%2);C.push([0,s,n-s].includes(t)?1:t%2?0:2);}zero(B,C,1,s);tests++;}
return {seasonal,extra13:Object.keys(thirteen),twoLayerParityTests:tests};}
if(typeof module==="object"&&require.main===module)console.log(check2());
