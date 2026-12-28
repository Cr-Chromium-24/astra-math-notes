// Independent Cold1 check: all four local orbit sign choices.
function verifyPentagonTOrbitCold1(){
const p=251,mod=x=>(x%p+p)%p,check=(v,s)=>{if(!v)throw Error(s)},inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error('nonunit')};
const en=(x,y)=>mod(x)+p*mod(y),mul=(a,b)=>en(a%p*(b%p)-Math.floor(a/p)*Math.floor(b/p),a%p*Math.floor(b/p)+Math.floor(a/p)*(b%p));
let F=x=>mod(15+14*x*x-(x*x%p)**2),W=en(126,213),J=en(0,1),powers=[1];for(let n=1;n<=6;n++)powers.push(mul(powers[n-1],W));
check(powers[3]===250&&powers[6]===1&&new Set(powers.slice(0,6)).size===6,'order6');
let U=new Set([...powers.slice(0,6),...powers.slice(0,6).map(w=>mul(J,w))]);check(U.size===12,'group12');
for(let a of U)for(let b of U)check(U.has(mul(a,b)),'closed');let phases=[...U].map(a=>mod(76*(a%p+Math.floor(a/p)))).sort((a,b)=>a-b),E=[76,76,86,86,89,89,162,162,165,165,175,175];
check(phases.every((a,j)=>a===E[j]&&4*Math.min(a,p-a)>p),'phase');
let rows=[];for(let m of [33,-33])for(let d of [13,-13]){
 check(mod(d*d)===mod((15*m*m-4)*(m*m+4)),'D root');
 let x=mod(2*inv(m)),Y=mod(d*inv(m*m)),start=[x,Y];
 for(let n=0;n<2;n++){
  let z=mod(x*x);check(Y!==0&&F(x)===mod(Y*Y),'curve');
  let a=mod(2*x*(7-z)*inv(Y)),b=mod((14-6*z-a*a)*inv(2*Y));
  check(mod(1+b*b)!==0&&mod(1+z)!==0,'all denominator units');
  let H=mod(-(2*a*b+4*x)*inv(1+b*b)),X=mod(x+H),YY=mod(Y+a*H+b*H*H);
  let A=en(-inv(4),x*inv(4)),r=mod(Y*inv(1+z)),u=mul(A,en(1,r)),v=mul(A,en(1,-r));
  check(U.has(u)&&U.has(v)&&u!==0&&v!==0,'generators group');
  check(mod((u%p)**2+Math.floor(u/p)**2)===1&&mod((v%p)**2+Math.floor(v/p)**2)===1,'norm');
  check(YY!==0&&F(X)===mod(YY**2),'next curve');
  rows.push({m:mod(m),d:mod(d),n,x,Y,a,b,H,u:[u%p,Math.floor(u/p)],v:[v%p,Math.floor(v/p)],next:[X,YY]});x=X;Y=YY;
 }check(x===start[0]&&Y===start[1],'two cycle')
}
return {rows,phases}
}
if(typeof module!=='undefined'&&module.exports)module.exports=verifyPentagonTOrbitCold1;
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(verifyPentagonTOrbitCold1()));
