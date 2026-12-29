// Cold2 independent exact constants for robust wave safe rectangle, no floating point.
// Machin pi bound / alternating arctan and integrated binomial arcsin.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const plus=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const times=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const scale=(a,b)=>times(a,q(b));
const minus=(a,b)=>plus(a,scale(b,-1));
const power=(a,n)=>q(a[0]**BigInt(n),a[1]**BigInt(n));
const less=(a,b)=>a[0]*b[1]<b[0]*a[1];
const show=a=>a.map(String).join("/");
function check(test,label){if(!test) throw Error(label);console.log("PASS "+label)}
function atanPartial(k,n){let a=q(0);for(let j=0;j<=n;j++)a=plus(a,q(j%2?-1:1,(2n*BigInt(j)+1n)*BigInt(k)**BigInt(2*j+1)));return a}
const pU=minus(scale(atanPartial(5,8),16),scale(atanPartial(239,1),4));
check(less(pU,q(355,113)),"Machin upper below 355/113");
const t=q(3,8),eta=q(7,6250);
const al=plus(plus(t,times(q(1,6),power(t,3))),times(q(3,40),power(t,5)));
check(show(al)==="503769/1310720","arcsin integrated Taylor coefficients");
const ex=minus(plus(times(q(16,3),pU),scale(eta,88)),scale(al,44));
const margin=minus(minus(scale(al,138),times(q(50,3),pU)),scale(eta,598));
const delta=minus(scale(al,7),times(q(5,6),pU));
check(less(ex,q(0)),"Eprime<2wprime");
check(less(q(0),margin),"odd7 strict margin");
check(less(q(0),delta),"delta>0");
check(less(eta,al),"alpha-prime>0");
check(less(pU,q(22,7)),"pi<22/7");
check(less(times(q(5,66),pU),q(1,4)),"constant-width 11-window");
const u=q(49904,100000),v=minus(q(3,4),u),rho=q(433,500);
check(less(power(rho,2),q(3,4)),"sqrt(3)/2 lower");
const sinEta=minus(eta,times(q(1,6),power(eta,3)));
check(less(minus(q(1,2),times(rho,sinEta)),u),"upper angle leaves u<u0");
check(less(q(3,8),u)&&less(u,q(1,2)),"u0 range");
function isqrt(n){let lo=0n,hi=1n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){const m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m}return lo}
const den=10n**12n;
function sqrtLower(a){return q(isqrt(a[0]*den*den/a[1]),den)}
const g=x=>minus(q(1),power(x,2));
const gl=sqrtLower(g(u)),hl=sqrtLower(g(v)),au=plus(sqrtLower(q(15,16)),q(1,den));
check(less(power(gl,2),g(u))&&less(power(hl,2),g(v))&&less(q(15,16),power(au,2)),"independently rounded square-root brackets");
const wmargin=minus(scale(plus(gl,hl),19),scale(au,36));
check(less(q(0),wmargin),"19W_lower>36G_upper");
const a=q(17,36),ep=times(q(1,3),minus(q(2),scale(a,4))),f=times(q(1,3),minus(scale(a,2),q(1,2)));
check(show(ep)==="1/27"&&show(f)==="4/27","boundary Haar eps,f");
check(show(minus(f,scale(ep,4)))==="0/1"&&less(scale(ep,2),q(1,4)),"union thresholds");
console.log("strict rational margins [negative excess, positive odd-shift, positive delta, positive width]:", [ex,margin,delta,wmargin].map(show).join(" ; "));
console.log("independent 1e-12 square root brackets", [gl,hl,au].map(show).join(" ; "));

// Exhaust the small arithmetic dispatch bounds as a supplementary cross-check.
let cases=0,max=0,byS=[];
for(let S=7;S<=11;S++){let n=0;for(let F=7;F<=S;F++){let d=S-F;for(let k=0;k<=d;k++)for(let r=0;r+k<=S-3;r++){let cost=r+F+d+2*k;if(cost>23||d>4||cost>3*S-10)throw Error("dispatch");cases++;n++;max=Math.max(max,cost)}}byS.push([S,n]);}
console.log("dispatch arithmetic cases="+cases+" max="+max+" by s="+JSON.stringify(byS));
