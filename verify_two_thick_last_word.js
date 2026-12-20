
// One exact modular certificate covering the residual both-middle 01010 branch.
function certify01010(p) {
const mod=x=>((x%p)+p)%p;
function inv(x){if(!mod(x))throw Error("zero inverse");let a=mod(x),r=1,n=p-2;while(n){if(n%2)r=mod(r*a);a=mod(a*a);n>>=1;}return r;}
const sqrt=a=>{for(let x=1;x<p;x++)if(mod(x*x)===mod(a))return x;throw Error("not split")};
const I=sqrt(-1),s2=sqrt(2),s3=sqrt(3),I3=mod(I*s3), half=inv(2), third=inv(3);
const C=(a,b=a)=>[mod(a),mod(b)], addc=(z,t)=>C(z[0]+t[0],z[1]+t[1]);
const negc=z=>C(-z[0],-z[1]), subc=(z,t)=>addc(z,negc(t));
const mulc=(z,t)=>C(z[0]*t[0],z[1]*t[1]), scalec=(z,t)=>mulc(z,C(t));
const Z=C(0),O=C(1), om=[C((1+I3)*half,(1-I3)*half),C((1-I3)*half,(1+I3)*half)];
const k=[C(I3*third,-I3*third),C(-I3*third,I3*third)];
const norm=z=>mod(z[0]*z[1]);
const az=()=>new Map(), term=(j,c)=>mod(c)?new Map([[j,mod(c)]]):az();
function add(a,b){let r=new Map(a);for(let [j,x] of b){let z=mod((r.get(j)||0)+x);if(z)r.set(j,z);else r.delete(j);}return r;}
const neg=a=>new Map([...a].map(([j,x])=>[j,mod(-x)]));
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){const r=az();for(let [j,x] of a)for(let [l,y] of b){let z=mod((r.get(j+l)||0)+x*y);if(z)r.set(j+l,z);else r.delete(j);}return r;}
const bounds=a=>a.size?[Math.min(...a.keys()),Math.max(...a.keys())]:null;
function dense(a){if(!a.size)return [];let [lo,hi]=bounds(a);return Array.from({length:hi-lo+1},(_,i)=>a.get(i+lo)||0);}
function remainder(a,b){a=a.slice();const f=inv(b[b.length-1]);while(a.length>=b.length){const j=a.length-b.length,u=mod(a[a.length-1]*f);for(let i=0;i<b.length;i++)a[j+i]=mod(a[j+i]-u*b[i]);while(a.length&&a[a.length-1]===0)a.pop();}return a;}
function gcd(a,b){while(b.length)[a,b]=[b,remainder(a,b)];if(!a.length)return [];const f=inv(a[a.length-1]);return a.map(x=>mod(x*f));}
const choices=[0,1],v=[Z,O,Z],w=[Z,Z,O],one=[O,Z,Z], CS=[one,v,w];
const add3=(a,b)=>a.map((x,i)=>addc(x,b[i])), sub3=(a,b)=>a.map((x,i)=>subc(x,b[i])), mul3=(a,b)=>a.map(x=>mulc(x,b));
function row(triple,m){
const [f0,fv,g]=triple, H=add(term(0,f0[0]),term(1,fv[0])), Hb=add(term(0,f0[1]),term(-1,fv[1]));
return [mul(term(0,g[0]),Hb),mul(term(0,g[1]),H),sub(term(0,m-norm(g)),mul(H,Hb))];
}
const base=row([C(-1),O,O],3);
function anchor(base,second) {
const [A,B,a]=base,[L,R,b]=second;
const d=sub(mul(A,R),mul(B,L)), N=sub(mul(a,R),mul(B,b)), M=sub(mul(A,b),mul(a,L));
const F=sub(mul(N,M),mul(d,d));
const condition=([x,y,z])=>sub(add(mul(x,N),mul(y,M)),mul(z,d));
return [F,condition];
}
let equal=0,unequal=0, failures=[],extremeCount=0;
for(let k0 of choices)for(let f of choices)for(let slot of [0,1,2])for(let j of choices)for(let jr of choices){
const T=add3(mul3([C(-1),O,O],k[k0]),CS[slot]);
const V=f?w:v, W=f?v:w;
const rows=[
 row(sub3(sub3(sub3(T,W),v),[om[j],Z,Z]),1),
 row(sub3(sub3(sub3(T,V),w),[om[jr],Z,Z]),1),
 row(sub3(sub3(T,W),w),1)
];
let branchOk=false, last=[];
for(let j0=0;j0<3;j0++){
const [F,cond]=anchor(base,rows[j0]); const rms=bounds(F);
if(JSON.stringify(rms)!=="[-3,3]"){last.push(["bounds",rms]);continue;}
const g=rows.reduce((g,R,i)=>i===j0?g:gcd(g,dense(cond(R))),dense(F));
if(g.length===1){extremeCount++;branchOk=true;break;}last.push(g);
}
equal++;
if(!branchOk)failures.push({type:"equal",k0,f,slot,j,jr,last});
}
const scalar=(r,s)=>C(r,s);
for(let sr of [-1,1])for(let si of [-1,1]){
const u=C((sr+si*I)*s2*half,(sr-si*I)*s2*half), U=[u[1],u[0]],T=addc(addc(u,U),O);
for(let f of choices)for(let fr of choices){
const [v,w]=f?[O,U]:[U,O], [V,W]=fr?[O,u]:[u,O];
for(let i of choices)for(let ir of choices)for(let s of [0,1,2])for(let j of choices)for(let jr of choices){
const a=scalec(addc(T,mulc(k[i],subc(T,scalec(u,2)))),half);
const b=scalec(addc(T,mulc(k[ir],subc(T,scalec(U,2)))),half);
const d=[u,v,w][s], S=addc(subc(addc(a,b),T),d);
const tests=[
 norm(subc(S,a)),
 norm(subc(S,b)),
 norm(subc(subc(subc(S,W),v),mulc(om[j],u))),
 norm(subc(subc(subc(S,V),w),mulc(om[jr],U))),
 norm(subc(subc(S,W),w))
];
unequal++;
if(tests.every(x=>x===1))failures.push({type:"unequal",sr,si,f,fr,i,ir,s,j,jr});
}
}
}
return {p,I,s2,s3,equal,unequal,extremeCount,failures};
}

const p=1009;
for (let d=2;d*d<=p;d++) if(p%d===0) throw Error("not prime");
const r=certify01010(p);
if(r.equal!==48||r.unequal!==768||r.extremeCount!==40||r.failures.length!==8)
 throw Error(JSON.stringify(r));
for (const x of r.failures) {
 if(x.type!=="equal"||x.f!==0||x.slot!==2||JSON.stringify(x.last[2])!=="[1008,1]")
  throw Error(JSON.stringify(x));
}
console.log(JSON.stringify({p, I:r.I, s2:r.s2, s3:r.s3, equal:r.equal,unequal:r.unequal,
                              gcdOne:r.extremeCount, centralGcdVMinus1:r.failures.length}));
