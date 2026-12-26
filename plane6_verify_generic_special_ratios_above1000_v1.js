"use strict";
function ck(x,m){if(!x)throw Error(m)}
function fac(n){let f=[];n=Math.abs(n);for(let d=2;d*d<=n;d++)if(n%d===0){f.push(d);while(n%d===0)n/=d}if(n>1)f.push(n);return f}
function order(c,p){let k=1,x=c%p;while(x!==1){x=x*c%p;k++;ck(k<p,"order")}return k}
function mod(a,p){let r=a%p;return r<0?r+p:r}
// All possible short dual relations for the four special squared ratios.
let P=new Set,short=0;
for(let a=0;a<20;a++)for(let b=0;b<20;b++)if(a*a+b*b>0&&a*a+b*b<400)
 for(let n of[a*a+8*b*b,4*a*a-13*b*b,8*a*a+b*b,13*a*a-4*b*b]){
  ck(n!==0&&Math.abs(n)<5200,"nonzero norm");short++;
  for(let q of fac(n))if(q>1000)P.add(q);
 }
ck(P.size===36,"short factors");
let smallOrder=new Set;
for(let j=1;j<=5;j++)for(let n of[(-8)**j-1,13**j-4**j])for(let q of fac(n))if(q>1000)smallOrder.add(q);
ck(JSON.stringify([...smallOrder])==="[41141]","small order factors");
P.add(41141);
let tested=0,orders=[],witnesses=[];
for(let p of [...P].sort((a,b)=>a-b)){
 for(let c=1;2*c<p;c++){
  let d=c*c%p;
  if((d+8)%p!==0&&(4*d-13)%p!==0&&(8*d+1)%p!==0&&(13*d-4)%p!==0)continue;
  let L=order(d,p),yes=false;
  for(let k=Math.floor(p/3)+1;3*k<2*p;k++){
   let x=k*c%p,a=Math.min(x,p-x);
   if(3*a<p&&6*L*a>(L+3)*p){yes=true;witnesses.push([p,c,L,k]);break}
  }
  ck(yes,"special ratio "+[p,c,L]);tested++;if(L<6)orders.push([p,c,L]);
 }
}
// Sporadic triangle factors. Integer pair quadruple tests also checked.
for(let [S,w] of [[[-3,21,5],421],[[-75,-99,-91],-22811]]){
 ck((S[2]-S[0]-S[1])**2-4*S[0]*S[1]===w,"sporadic value");
 for(let a of S)for(let b of S)ck(a!==4*b&&Math.abs(a-4*b)<1000,"pair quadruple");
}
ck(JSON.stringify(fac(22811))==="[22811]"&&JSON.stringify(fac(421))==="[421]","sporadic factorization");
let p=22811,c=18249,L=order(c*c%p,p),k=7604;
ck(5*c%p===1&&L===11405&&3*k>p&&3*k<2*p,"sporadic inverse");
let s=k*c%p,a=Math.min(s,p-s);
ck(3*a<p&&6*L*a>(L+3)*p,"sporadic forced-leaf phase");
for(let D of[c,3*c%p]){let t=k*D%p;ck(3*Math.min(t,p-t)<p,"sporadic same shift")}
ck(short===1320&&P.size===37&&tested===112&&JSON.stringify(orders)==="[[41141,12846,5],[41141,19962,5]]","counts");
console.log(JSON.stringify({PASS:true,short,primeCount:P.size,tested,smallOrders:orders,sporadic:[p,c,L,k]}));
