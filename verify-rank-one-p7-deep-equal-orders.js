// Direct positive order-49 template and rational coverage verification.
// Run node beside the two packed JSON files; no search status enters the proof.
const fs=require("fs"),path=require("path");
const read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));
function unpack(A){return A.map(([q,e,s])=>{if(typeof s!=="string"||s.length!==147||!/^[012]+$/.test(s))throw Error("packed array");return {q,e,M:Array.from({length:21},(_,i)=>Array.from(s.slice(7*i,7*i+7),Number))}})}
const d2=read("p7-equal-orders-d2.json"),d3=read("p7-equal-orders-d3.json"),data={d2:unpack(d2),d3:unpack(d3.robust),extra:unpack(d3.extra)};
function ck(x,m){if(!x)throw Error(m)}
const p=7,ell=3,inv=[0,1,4,5];
let listChecks=0,middleChecks=0,listNodes=0;
function leaf(B,C,d,s){
 const order=Array.from({length:p},(_,i)=>i*d%p),L=B.map((b,k)=>[0,1,2].filter(c=>c!==b&&c!==C[(k+s+p)%p]));
 function f(i,prev,first){listNodes++;if(i===p)return prev!==first;return L[order[i]].some(c=>c!==prev&&f(i+1,c,i?first:c))}
 listChecks++;return f(0,-1,-1);
}
const sets={};
for(const [kind,d,robust] of [["d2",2,true],["d3",3,true],["extra",3,false]]){
 let seen=new Set;sets[kind]=seen;
 for(const {q,e,M} of data[kind]){
  ck(q>=1&&q<=3&&Number.isInteger(q),"q");
  ck(Number.isInteger(e)&&e>=0&&e<49&&(robust||e%7!==0),"e");
  let key=q+","+e;ck(!seen.has(key),"duplicate");seen.add(key);
  ck(M.length===21,"M length");
  for(let j=0;j<ell;j++)for(let k=0;k<p;k++){
   let i=j*p+k,B=M[i];middleChecks++;
   ck(B.length===p&&B.every(c=>Number.isInteger(c)&&0<=c&&c<3),"array");
   for(let h=0;h<p;h++)ck(B[h]!==B[(h+1)%p],"middle conflict");
   for(let D of robust?[0,1]:[1]){
    let u=j*p+(k+D)%p,s=inv[q]*Math.floor((k+D)/p)%p;
    ck(leaf(B,M[u],1,s),"D leaf "+kind+" "+key+" "+i+" "+D);
   }
   for(let E of robust?[e,e+1]:[e]){
    let u=((j+1)%ell)*p+(k+E)%p,s=inv[q]*Math.floor((k+E)/p)%p;
    ck(leaf(B,M[u],d,s),"E leaf "+kind+" "+key+" "+i+" "+E);
   }
  }
 }
}
ck(sets.d2.size===147&&sets.d3.size===97&&sets.extra.size===41,"census");
for(let q=1;q<=3;q++)for(let e=0;e<49;e++){
 ck(sets.d2.has(q+","+e),"d2 missing");
 if(e%7)ck(sets.d3.has(q+","+e)||sets.extra.has(q+","+e),"d3 order49 missing");
}
function qnorm(q){q=(q%7+7)%7;return Math.min(q,7-q)}
function covered(q,n,d,cmax){for(let c=1;c<=cmax;c++)if(c%7){let e=Math.floor(49*((c*n)%d)/d);if(sets.d3.has(qnorm(q*c)+","+e))return true;}return false}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
// For a>=3, exact rational breakpoints of floor(49*{c*y}) for 1<=c<=10, 7∤c.
const map=new Map;for(let c=1;c<=10;c++)if(c%7)for(let k=0;k<=49*c;k++){let d=49*c,g=gcd(k,d);map.set((k/g)+"/"+(d/g),[k/g,d/g]);}
const V=[...map.values()].sort((x,y)=>x[0]*y[1]-y[0]*x[1]);ck(V.length===1275,"breakpoint count");
let coverageChecks=0;
for(let q=1;q<=3;q++)for(let i=0;i<V.length-1;i++){
 let [a,b]=V[i],[c,d]=V[i+1];
 ck(covered(q,a,b,10),"boundary gap");coverageChecks++;
 ck(covered(q,a*d+c*b,2*b*d,10),"open interval gap");coverageChecks++;
}
let missing=[];
for(let q=1;q<=3;q++)for(let t=1;t<343;t++)if(t%7&&!covered(q,t,343,6))missing.push([q,t]);
ck(JSON.stringify(missing)==="[[2,164],[2,179]]","order343 residual");
for(let [q,t] of missing){
 const c=296,y=c*t%343;
 ck(q*c%7===4,"special χ(B)");
 ck(7*Math.min(c,343-c)<=343,"special D near zero");
 ck(7*y>=3*343&&7*y<=4*343,"special E central");
}
const B=[0,1,0,1,2,0,2];
for(let s of[0,2,-2])ck(leaf(B,B,1,s),"special A");
for(let s of[1,-1])ck(leaf(B,B,3,s),"special C");
ck(middleChecks===5985&&listChecks===22223&&coverageChecks===7644,"total census");
console.log(JSON.stringify({PASS:true,robustD2:sets.d2.size,robustD3:sets.d3.size,extraD3:sets.extra.size,middleChecks,listChecks,listNodes,coverageChecks,exceptions343:missing}));
