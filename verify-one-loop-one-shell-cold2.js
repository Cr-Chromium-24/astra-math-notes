"use strict";
// Standalone exact integer replay of the two-foreign-coloop argument.
// d is the possibly rational nonzero supported coefficient. A=d*pi(a),
// x=d_a. Coordinates are in (p_1,p_2), with p_3=-p_1-p_2.
// All candidate coordinates below are integers by the shell-scale lemma.
function run(){
const P=[[1,0],[0,1],[-1,-1]], add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), m=(c,a)=>a.map(v=>c*v), eq=(a,b)=>a.every((v,i)=>v===b[i]), O=[0,0];
function frames(i,j){let L=[];for(const [f,g] of [[i,j],[j,i]])for(const s of [-1,1])for(const t of [-1,1])L.push([m(s,P[f]),m(t,P[g])]);return L}
const r={frameSigns:0,bothTagChecks:0,commonProjection:0,linearPair:0,twoNonzero:0,oneNonzero:0,zeroNonzero:0,survive:0,centralRepairs:0,pencil:0};
for(const [a1,b1] of frames(1,2))for(const [a2,b2] of frames(0,2))for(const alpha of [-1,1])for(const beta of [-1,1]){
 r.frameSigns++;
 if(!eq(add(m(alpha,a1),m(beta,b1)),P[0])||!eq(add(m(alpha,a2),m(beta,b2)),m(-1,P[1])))continue; r.bothTagChecks++;
 const da=sub(a2,a1), db=sub(b2,b1); if(da[0]!==da[1]||db[0]!==db[1])continue; r.commonProjection++;
 const x=da[0], y=db[0], A=add(a1,m(x,P[0])),B=add(b1,m(y,P[0])); 
 if(!eq(add(m(alpha,A),m(beta,B)),O)||1+alpha*x+beta*y!==0)throw Error("intersection identities");r.linearPair++;
 if(x&&y)r.twoNonzero++;else if(x||y)r.oneNonzero++;else r.zeroNonzero++;
 function feasible(Z,c){if(!c)return true; const Q=sub(m(c,P[0]),Z),R=add(m(c,P[1]),Z); return (eq(Q,m(c,P[0]))&&eq(R,m(c,P[1])))||(eq(Q,m(c,P[1]))&&eq(R,m(c,P[0])))}
 if(feasible(A,x)&&feasible(B,y))r.survive++;
}
if(r.survive||!r.linearPair)throw Error("two-coloop case");
const mod=(x,n)=>((x%n)+n)%n, cent=(x,n)=>{const y=mod(x,n);return 3*y>=n&&3*y<=2*n};
// Independently search rational phase endpoints. The synchronized pair
// y in C, a*y,b*y in C has a solution at an endpoint of the intersection's
// finite closed intervals: k/(3|a|) or k/(3|b|) or k/3.
for(let u=2;u<=14;u++)if(u%3)for(let k=1;k<=13;k++)for(const v of [-8,-5,-1,1,4,7])for(const w of [-4,-2,1,5])for(const h of [1,2,5]){
 let ok=false;
 if(k%u){const D=3*u; for(let l=u;l<=2*u&&!ok;l++)for(const f of [-1,1])for(const g of [-1,1])
 if(cent(3*k*l,D)&&mod(u*l+v*f*u+w*g*u,D)===0)ok=true;
 }else {const s=k/u,a=3*h,b=3*s*v;
 for(const c of [1,Math.abs(a),Math.abs(b)]){const E=3*c;for(let n=c;n<=2*c&&!ok;n++){if(!cent(a*n,E)||!cent(b*n,E))continue;
 for(const g of [-1,1]){const R=mod(-v*n-w*g*(E/3),E),D=u*E;
 for(let q=0;q<u;q++){const l=R+q*E;if(cent(l,D)&&cent(3*k*l,D)){ok=true;break;}}}
 }}}
 if(!ok)throw Error("central repair");r.centralRepairs++;
}
// For arbitrary representatives of four projective points, grid offsets
// on three and an arbitrary fixed allowed evaluation on the fourth,
// always achieve no zero or one prescribed allowable nonvanishing projected slot.
const tags=[[1,0],[0,1],[1,1],[1,-1]], ev=(f,t)=>mod(f[0]*t[0]+f[1]*t[1],3);
for(let omit=0;omit<4;omit++)for(let val=0;val<3;val++)for(let raw=0;raw<27;raw++)for(let forbidden=-1;forbidden<4;forbidden++){
 const rem=[0,1,2,3].filter(i=>i!==omit),fs=[];let n=raw;const off={};for(const j of rem){off[j]=n%3;n=Math.floor(n/3);}
 for(let x=0;x<3;x++)for(let y=0;y<3;y++){const f=[x,y];if(ev(f,tags[omit])!==val)continue;fs.push(rem.filter(j=>mod(ev(f,tags[j])+off[j],3)===0));}
 if(!fs.some(z=>z.length===0||z.length===1&&z[0]!==forbidden))throw Error("pencil");r.pencil++;
}
return r}
console.log(JSON.stringify(run()));
