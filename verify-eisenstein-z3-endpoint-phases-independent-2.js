
function mod(a,m){return ((a%m)+m)%m}
// Acting on a character by multiplying its E argument by pi=1-omega.
function piAct(h,m){return[mod(h[0]-h[1],m),mod(h[0]+2*h[1],m)]}
function killed(h,d,m){while(d--)h=piAct(h,m);return h[0]===0&&h[1]===0}
function exact(h,d,m){return killed(h,d,m)&&!killed(h,d-1,m)}
function triple(h,m){return[h[0],h[1],mod(-h[0]-h[1],m)]}
function band(h,f,m,neg=false){let x=triple(h,m),b=triple(f,2);for(let i=0;i<3;i++){let t=mod((neg?-2:2)*x[i]+m*b[i],2*m);if(6*t<2*m||6*t>10*m)return false}return true}
let out=[];
for(let s=0;s<=7;s++){let d=s+1,m=3**Math.ceil(d/2),count=0,good=[0,0,0,0],F=[[0,0],[1,0],[0,1],[1,1]];
 for(let x=0;x<m;x++)for(let y=0;y<m;y++)if(exact([x,y],d,m)){count++;for(let i=0;i<4;i++)if(band([x,y],F[i],m)&&band([x,y],F[i],m,true))good[i]++}
 if(good.some((g,i)=>Boolean(g)!==(s!==1||i!==0)))throw Error("endpoint count");
 out.push({s,m,count,good})}
console.log(JSON.stringify(out));
// For s=2 check each band conductor-three character and all valuation-one coefficient residues modulo 9.
function evalMul(h,a,b,m){let [x,y,z]=triple(h,m);return[mod(a*x+b*y,m),mod(a*y+b*z,m)]}
let total=0,base=0;
for(let x=0;x<9;x++)for(let y=0;y<9;y++)if(exact([x,y],3,9)&&band([x,y],[0,0],9)){
 base++;
 for(let a=0;a<9;a++)for(let b=0;b<9;b++)if(mod(a+b,3)===0){
   let A=(2*a-b)/3,B=(a+b)/3;if(!Number.isInteger(A)||!Number.isInteger(B)||mod(A+B,3)===0)continue;
   let H=[x,y],positions=new Set;
   for(let k=0;k<3;k++){if(!exact(H,3,9)||!band(H,[0,0],9))throw Error("rotation");let z=evalMul(H,a,b,9),T=triple(z,9);if(!exact(z,2,9)||T.slice().sort((a,b)=>a-b).join(",")!=="0,3,6")throw Error("output");positions.add(T.indexOf(0));H=[H[1],mod(-H[0]-H[1],9)]}
   if(positions.size!==3)throw Error("rotation zero");total++
 }}
console.log(JSON.stringify({allTheta3BandChoices:base,valuationOneChecks:total,perChoice:total/base}));
// Independently enumerate third-sign criterion for relation vector a mod pi,
// all nonzero signs per orbit. Failure iff exactly one coefficient nonzero.
let counts=Array(4).fill(0),fail=Array(4).fill(0);
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let n=Number(a!==0)+Number(b!==0)+Number(c!==0);counts[n]++;let ok=false;for(let e of [-1,1])for(let f of [-1,1])for(let g of [-1,1])if(mod(a*e+b*f+c*g,3)===0)ok=true;if(!ok)fail[n]++;if(ok===(n===1))throw Error("criterion")}
console.log(JSON.stringify({counts,fail}));
