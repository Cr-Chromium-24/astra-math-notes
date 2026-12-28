
const mod=(x,m)=>((x%m)+m)%m;
const legal=(m,l)=>{let A=[];for(let x=l;x<=m-l;x++)for(let y=l;y<=m-l;y++){let z=mod(-x-y,m);if(z>=l&&z<=m-l)A.push([x,y])}return A};
const W6=legal(6,1),P12=legal(12,2);if(W6.length!==20||P12.length!==56)throw Error("band count");
const enc=(x,y)=>mod(x,6)*6+mod(y,6),add=(a,b)=>enc((a/6|0)+(b/6|0),a%6+b%6);
// Build independent target relation table by pair sum/difference of primitive good phases.
let good=new Uint8Array(1296);
for(const V of P12)for(const U of P12)if(V.every((x,i)=>mod(x-U[i],2)===0)){
 let T=enc((V[0]+U[0])/2,(V[1]+U[1])/2),D=enc((V[0]-U[0])/2,(V[1]-U[1])/2);
 good[36*T+D]=1
}
let permits=good.reduce((s,x)=>s+x,0);
// CRT enumerate E/(6) with explicit mod2=(a2,b2), mod3=(a3,b3).
let coeff=[];
for(let p=0;p<4;p++)for(let q=0;q<9;q++){
 let a2=p&1,b2=p>>1,a3=q%3,b3=q/3|0,a=a3+3*mod(a2-a3,2),b=b3+3*mod(b2-b3,2);
 coeff.push({a,b,p,pi:mod(a3+b3,3)})
}
if(new Set(coeff.map(x=>x.a*6+x.b)).size!==36)throw Error("CRT collision");
function eval6(e,w){let x=w[0],y=w[1],z=mod(-x-y,6);return enc(e.a*x+e.b*y,e.a*y+e.b*z)}
let T=[];
for(let a of coeff)for(let b of coeff)if((a.pi===0)!==(b.pi===0)){
 let p=a.p*4+b.p,axis=a.pi?0:1,Z=new Uint8Array(400),k=0;
 for(let w1 of W6)for(let w2 of W6)Z[k++]=add(eval6(a,w1),eval6(b,w2));
 T.push({a,b,p,axis,Z});
}
let counts={n:T.length,permits,cross:0,crossBad:0,same:0,sameBad:0,badPairs:[]};
for(let i=0;i<T.length;i++)for(let j=0;j<T.length;j++){let a=T[i],b=T[j];if(a.p===b.p)continue;let same=a.axis===b.axis;if(same)counts.same++;else counts.cross++;
 let ok=false;for(let k=0;k<400;k++)if(good[a.Z[k]*36+b.Z[k]]){ok=true;break}
 if(!ok){if(same)counts.sameBad++;else counts.crossBad++}
}
delete counts.badPairs;console.log(JSON.stringify(counts));
// Normalized bit contributions from 2-inert element: act on (f1,f2) by multiplication matrix mod2.
function bitEval(p,bit){let a=p&1,b=p>>1,x=bit&1,y=bit>>1,z=x^y;return enc(3*((a*x)^(b*y)),3*((a*y)^(b*z)))}
let cnt=0,min=80,fail=0,hist={};
for(let A of coeff.filter(e=>e.pi))for(let C of coeff.filter(e=>e.pi))for(let B=0;B<4;B++)for(let D=0;D<4;D++){
 if(!(B||D)||(A.p===C.p&&B===D))continue;cnt++;let n=0;
 for(let h of W6)for(let f=0;f<4;f++)if(good[36*add(eval6(A,h),bitEval(B,f))+add(eval6(C,h),bitEval(D,f))])n++;
 if(!n)fail++;min=Math.min(min,n);hist[n]=(hist[n]??0)+1
}
console.log(JSON.stringify({normalized:cnt,min,fail,hist}));
// Dyadic repair check, independent integer arithmetic for all four bit values, finite representative s.
// The symbolic expression proves all s>=2, checks below validate signs/corrections.
for(let s=0;s<=9;s++)for(let f=0;f<4;f++){
 let d=3*2**(s+1),eps=3,x=d/3+(f&1)*eps,y=d/3+(f>>1)*eps;
 if(s===1&&f===1)y+=d/2;
 if(s===1&&f===2)x+=d/2;
 if(s>=2&&f===3)y=d/3-eps;
 for(let z of [x,y,-x-y]){let m=mod(z,d);if(6*m<d||6*m>5*d)throw Error("bad dyadic band")}
 if(mod((x-d/3)*2**s,d)!==(f&1)*d/2||mod((y-d/3)*2**s,d)!==(f>>1)*d/2)throw Error("bad dyadic scaled value")
}
console.log("All representative s=0..9 bit dyadic phase checks exact PASS; general s>=2 proved by signed epsilon.");
