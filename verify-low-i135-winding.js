// Exact positive certificate verifier for sorted bin (1,3,5).
// Run with this JS and two text chunks in same directory. Discovery/search is not part of proof.
const fs=require("node:fs"),path=require("node:path");
const PACKED=[0,1].map(i=>fs.readFileSync(path.join(__dirname,"plane6_low_i135_winding_hard_tree_"+i+"_v1.txt"),"utf8").trim()).join("");
if(PACKED.length!==67367)throw Error("packed length");
const DICT=[[1,[0,20,10,2,0,3,0,1,0,3,1,0,1]],[1,[0,68,22,11,0,7,0,5,0,8,1,5,0]],[1,[1,5,9,0,0,0,0,0,0,0,0,0,0,0,0]],[1,[0,33,22,5,0,3,0,2,0,4,1,2,0]],[1,[0,69,22,11,0,7,0,5,0,8,1,5,0]],[1,[0,32,22,5,0,3,0,2,0,3,0,2,0]],[1,[0,56,10,7,0,9,0,4,0,8,1,0,0]],[1,[1,43,9,5,0,4,0,3,0,5,1,3,0,3,1]],[1,[0,92,22,15,0,9,0,7,0,10,1,7,0]],[1,[0,44,22,7,0,4,0,3,0,4,0,3,0]],[1,[0,93,22,15,0,9,0,7,0,10,1,7,0]],[1,[0,93,10,12,0,15,0,7,0,13,0,1,1]],[1,[0,80,10,10,0,13,0,6,0,11,0,1,1]],[1,[0,93,10,12,0,15,0,7,0,13,0,1,0]],[1,[0,56,10,7,0,9,0,4,0,8,1,1,1]],[1,[1,93,7,15,0,12,0,7,0,13,0,6,1,1,1]],[1,[1,93,8,15,0,9,0,7,0,10,1,7,0,1,1]],[1,[1,141,8,23,0,14,0,11,0,15,1,11,0,2,1]],[1,[1,44,8,7,0,4,0,3,0,4,0,3,0,0,0]],[1,[1,92,8,15,0,9,0,7,0,10,1,7,0,1,1]],[1,[0,81,17,8,0,10,0,6,0,9,1,5,0]]];

const ABC="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function decode(s){let pos=0;function get(){if(pos>=s.length)throw Error("EOF");let x=ABC.indexOf(s[pos++]);if(x<0)throw Error("bad digit");return x}function vi(){let n=0,f=1;for(let j=0;j<10;j++){let x=get();n+=(x%32)*f;if(!Number.isSafeInteger(n))throw Error("varint");if(x<32)return n;f*=32}throw Error("long varint")}function rec(){let k=get();if(k<5)return[-1,k,rec(),rec()];if(k===5)return 0;if(k===6){let i=vi();if(!DICT[i])throw Error("bad witness index");return DICT[i]}throw Error("bad token")}let t=rec();if(pos!==s.length)throw Error("trailing data");return t}

const TREE=decode(PACKED);
"use strict";
const D=10n**30n, SCALE=1000000000, R=BigInt(SCALE), R2=R*R;
const divFloor=(a,b)=>{if(a<0n)return -divCeil(-a,b);return a/b};
const divCeil=(a,b)=>{if(a<0n)return -divFloor(-a,b);return (a+b-1n)/b};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
function atan(d){let lo=0n,hi=0n;d=BigInt(d);for(let k=0;k<40;k++){let q=d**BigInt(2*k+1)*BigInt(2*k+1),l=divFloor(D,q),h=divCeil(D,q);if(k%2){lo-=h;hi-=l}else{lo+=l;hi+=h}}hi+=divCeil(D,81n*d**81n);return [lo,hi]}
const a5=atan(5),a239=atan(239),pi=[16n*a5[0]-4n*a239[1],16n*a5[1]-4n*a239[0]];
function isqrt(x){if(x<0n)throw Error("negative sqrt");let lo=0n,hi=1n;while(hi*hi<=x)hi*=2n;while(hi-lo>1n){let m=(hi+lo)>>1n;if(m*m<=x)lo=m;else hi=m}return lo}
function sincosFixed(x,sin,lower){let tl=sin?x:D,tu=tl,suml=tl,sumu=tu;let K=lower?9:10;for(let k=1;k<=K;k++){let f=BigInt(sin?2*k*(2*k+1):(2*k-1)*2*k)*D*D;tl=divFloor(tl*x*x,f);tu=divCeil(tu*x*x,f);if(k%2){suml-=tu;sumu-=tl}else{suml+=tl;sumu+=tu}}return lower?suml:sumu}
function trig(a,b,sin){a=BigInt(a);b=BigInt(b);let xl=divFloor(pi[0]*a,b),xu=divCeil(pi[1]*a,b);if(xl<0n||2n*xu>=pi[0])throw Error("monotonic angle");return sin?[sincosFixed(xl,true,true),sincosFixed(xu,true,false)]:[sincosFixed(xu,false,true),sincosFixed(xl,false,false)]}
const SQRT3=isqrt(3n*D*D);
function LU(n){let [sl,su]=trig(2,3*n,true),[cl,cu]=trig(2,3*n,false);return [[divFloor(D*D,2n*su),divCeil(D*D,2n*sl)],[divFloor(D*cl,2n*su)+divFloor(SQRT3,2n),divCeil(D*cu,2n*sl)+divCeil(SQRT3+1n,2n)]]}

const LO=[500000000,989043790,1229296667,1461902200,1989043790],HI=[577350270,1000000000,1250000000,1577350270,2000000000];
function assert(b,s){if(!b)throw Error(s)}
const [L2,U2]=LU(2),[L3,U3]=LU(3),[L5,U5]=LU(5),[L6,U6]=LU(6);
function gt(a,x){return a*R>=BigInt(x)*D}function lt(a,x){return a*R<=BigInt(x)*D}
assert(LO[0]===500000000&&lt(L2[1],HI[0])&&gt(U5[0]-D,LO[1])&&gt(L5[0],LO[2])&&gt(L6[0],LO[3])&&lt(L2[1]+D,HI[3])&&gt(U5[0],LO[4])&&U5[0]-L2[1]>D,"initial rounding");
function clip(l,h){l=l.slice();h=h.slice();h[3]=Math.min(h[3],h[0]+SCALE);h[4]=Math.min(h[4],h[1]+SCALE);l[0]=Math.max(l[0],l[3]-SCALE);l[1]=Math.max(l[1],l[4]-SCALE);for(let i=0;i<4;i++)l[i+1]=Math.max(l[i+1],l[i]);for(let i=4;i>0;i--)h[i-1]=Math.min(h[i-1],h[i]);return l.some((v,i)=>v>h[i])?null:[l,h]}
const P=[],Tr=[],assignments=[],indices=[0,1,2,3,4];
for(let middle of indices)for(let a of indices)for(let c of indices)if(a<c&&a!==middle&&c!==middle)P.push([a,middle,c]);
for(let a of indices)for(let b of indices)for(let c of indices)if(a<b&&b<c)Tr.push([a,b,c]);
assert(P.length===30&&Tr.length===10,"menu size");
const pk=(p)=>[Math.min(p[0],p[2]),p[1],Math.max(p[0],p[2])].join();
for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let rev=0;rev<2;rev++){
 let core=indices.filter(x=>x!==a&&x!==b),outs=rev?[b,a]:[a,b],keys=[];
 for(let i=0;i<3;i++)for(let [l,r]of [[outs[0],outs[1]],[core[(i+1)%3],outs[0]],[core[(i+2)%3],outs[1]]])keys.push(pk([l,core[i],r]));
 assert(new Set(keys).size===9&&keys.every(key=>P.some(p=>pk(p)===key)),"selector census");
 assignments.push({core,abs:[a,b],keys:new Set(keys)})
}
assert(assignments.length===20&&new Set(assignments.map(r=>[...r.keys].sort().join(";"))).size===20,"20 distinct arrangements");
const hardLabel=assignments[7],easyLabel=assignments[6];assert(hardLabel.abs.join()==="0,4"&&hardLabel.keys.has(pk([3,2,4]))&&easyLabel.keys.has(pk([2,3,4])),"orientations");function allowed(l,h){return [hardLabel]}
function bounds(l,h,i,j){if(j===undefined)return [[R2,4n*BigInt(h[i])**2n],[R2,4n*BigInt(l[i])**2n]];if(Math.max(l[i]-h[j],l[j]-h[i])>SCALE)return null;let vals=[];for(let a of [l[i],h[i]])for(let b of [l[j],h[j]]){a=BigInt(a);b=BigInt(b);vals.push([R2-(a-b)**2n,4n*a*b])}
 let low=vals.reduce((x,y)=>cmp(x,y)<0?x:y),high=vals.reduce((x,y)=>cmp(x,y)>0?x:y);
 if(low[0]<0n)low=[0n,1n];
 for(let [i0,j0] of [[i,j],[j,i]])for(let v of [l[i0],h[i0]]){let a=BigInt(v),b2=a*a-R2;if(b2>0n&&BigInt(l[j0])**2n<=b2&&BigInt(h[j0])**2n>=b2){let v=[D-isqrt(b2*D*D/(a*a)),2n*D];if(cmp(v,high)>0)high=v}}
 if(cmp(high,[1n,1n])>0)high=[1n,1n];assert(high[0]>=0n,"negative range");return [low,high]
}
const cp=(a,b)=>cmp(a,b);
const selfP=[[[1n,3n],[1n,2n]],[[1n,6n],[2n,9n]],[[1n,9n],[2n,15n]],[[0n,1n],[1n,9n]],null];
const cache=new Map();
function sqsin(a,b){if(6n*a===b)return[[1n,4n],[1n,4n]];if(4n*a===b)return[[1n,2n],[1n,2n]];if(3n*a===b)return[[3n,4n],[3n,4n]];let key=a+"/"+b;if(cache.has(key))return cache.get(key);let [l,h]=trig(a,b,true);l=l<0n?0n:l;let v=[[l*l,D*D],[h*h,D*D]];cache.set(key,v);return v}
function check(r,n,k,t,p){assert(n>=1&&n<=2048&&Number.isInteger(n)&&Number.isInteger(k)&&[0,1].includes(t),"band params");let a=BigInt(6*k+(t?-1:2)),b=BigInt(6*k+(t?1:4)),den=BigInt(6*n);
 assert(2n*a<=den&&b>=0n,"physical band range");
 if(a>0n&&!(p&&cp(p[0],[a,den])>=0))assert(cp(r[0],sqsin(a,den)[1])>=0,"lower band");
 if(2n*b<den&&!(p&&cp(p[1],[b,den])<=0))assert(cp(r[1],sqsin(b,den)[0])<=0,"upper band")
}

function replay(t){let nodes=0,leaves=0,witnesses=0,depth=0,maxN=0,wind=new Set,proofTri=0,proofPath=0,missingTri=0,eligible=Array(21).fill(0),totalChecks=0;
 function walk(t,l,h,d){nodes++;depth=Math.max(depth,d);let c=clip(l,h);assert(c,"unexpected empty box");[l,h]=c;let a=allowed(l,h);assert(a.length,"unexpected infeasible labels");
 assert(Array.isArray(t),"uncovered leaf");
 if(t[0]===-1){let i=t[1];assert(t.length===4&&Number.isInteger(i)&&i>=0&&i<5&&h[i]-l[i]>1,"split shape");let m=Math.floor((l[i]+h[i])/2),u=h.slice(),v=l.slice();u[i]=v[i]=m;walk(t[2],l,u,d+1);walk(t[3],v,h,d+1);return}
 assert(t[0]===1,"leaf marker");let proved=new Set();eligible[a.length]++;
 for(let w of t.slice(1)){witnesses++;let [typ,n,ip]=w;assert((typ===0||typ===1)&&Number.isInteger(ip),"witness type");let p=typ?Tr[ip]:P[ip];assert(p&&!p.includes(0)&&w.length===(typ?15:13),"witness shape");maxN=Math.max(maxN,n);wind.add(n);let [i,j,k]=p,ed=typ?[[i,j],[j,k],[k,i]]:[[i,j],[k,j]],rr=[...p.map(i=>bounds(l,h,i)),...ed.map(([i,j])=>bounds(l,h,i,j))],flips=0,abs=0;
 for(let q=0;q<rr.length;q++){let band=w[3+2*q],type=w[4+2*q];if(q<3)assert(type===0,"self");
 if(type===2){assert(typ===1&&q>=3&&rr[q]===null,"missing only forced absent");abs++;continue}
 assert(rr[q]!==null,"missing unapproved");try{check(rr[q],n,band,type,q<3?selfP[p[q]]:null)}catch(e){throw Error(e.message+" "+JSON.stringify({l,h,w,q,p}))}totalChecks++;if(q>=3&&type===1)flips++;
 }
 if(typ){assert(abs||flips%2===0,"half-turn parity");proofTri++;if(abs)missingTri++;for(let x of a)proved.add(x)}else{proofPath++;let key=pk(p);for(let x of a)if(x.keys.has(key))proved.add(x)}
 }
 assert(proved.size===a.length,"uncovered label");leaves++;
 }
 walk(t,LO,HI,0);assert(nodes===44911&&leaves===22456&&depth===30,"census");
 return{nodes,leaves,witnesses,depth,maxN,distinctWinds:wind.size,proofTri,proofPath,missingTri,eligible,totalChecks,thresholds:cache.size}
}
function easyN5(){
 let l=LO.slice(),h=HI.slice();h[2]=1461902201;
 assert(lt(L6[1],h[2]),"easy r3 upper");
 function simple(p){let [a,b,c]=p;for(let i of p)check(bounds(l,h,i),5,0,0,selfP[i]);for(let [i,j]of [[a,b],[c,b]])check(bounds(l,h,i,j),5,0,0,null)}
 simple([2,3,4]); // entire easy orientation
 l[2]=1250000000;simple([3,2,4]); // hard orientation when r3 >= 1.25
 return true;
}
console.log(JSON.stringify({easy:easyN5(),hard:replay(TREE)}));
