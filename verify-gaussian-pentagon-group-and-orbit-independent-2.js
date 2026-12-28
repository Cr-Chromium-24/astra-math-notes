// Independent Cold2 exact checks. Work in rational-ordinate source model D y^2=P(x),
// not the author's Y-model recurrence. Use planar Gauss basis rounding for large-prime examples.
"use strict";
const chk=(q,s)=>{if(!q)throw Error(s)};
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const mod=(x,p)=>((x%p)+p)%p;
function inv(x,p){x=mod(x,p);chk(x!==0,"unit denominator");let a=x,b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}chk(a===1,"inverse");return mod(u,p)}
function setup(p){
 const z=x=>mod(x,p),m=(a,b)=>[z(a[0]*b[0]-a[1]*b[1]),z(a[0]*b[1]+a[1]*b[0])],key=a=>a.join(":");
 return {z,m,key};
}
function full(p,mv,d,a){
 const {z,m,key}=setup(p);chk(prime(p)&&p%4===3&&z(3*mv*mv)===4&&z(d*d)===z((15*mv*mv-4)*(mv*mv+4)),"finite hypothesis");
 const r=z(d*inv(mv*mv+4,p)),A=[z(-inv(4,p)),inv(2*mv,p)],u=m(A,[1,r]),v=m(A,[1,z(-r)]);
 chk(key(u)===(p-1)+":0"||key(v)===(p-1)+":0","collapse");
 const w=u[1]===0?v:u,iv=[0,1],powers=[[1,0]];for(let n=1;n<7;n++)powers.push(m(powers[n-1],w));
 chk(key(powers[3])===(p-1)+":0"&&key(powers[6])==="1:0","sixth roots");
 const G=[...powers.slice(0,6),...powers.slice(0,6).map(x=>m(iv,x))],S=new Set(G.map(key));
 chk(S.size===12&&G.every(x=>G.every(y=>S.has(key(m(x,y))))),"actual group closed");
 const vals=G.map(x=>z(a*(x[0]+x[1]))).sort((a,b)=>a-b),gap=Math.min(...vals.map(t=>Math.min(t,p-t)));
 chk(4*gap>p,"strict quarter band");
 return {u,v,vals,gap,S};
}
const M=Array.from({length:100},(_,i)=>i+3).filter(prime).reduce((x,p)=>x*BigInt(p),1n);
chk(M===116431182179248680450031658440253681535n&&M%251n===33n,"M0");
const ep=[76,76,86,86,89,89,162,162,165,165,175,175],rows=[];
for(let m0 of [33,218])for(let d of [13,238]){
 const p=251,{z,m,key}=setup(p);let res=full(p,m0,d,76);chk(res.vals.join()==ep.join(),"p251 phases");
 let D=z((15*m0*m0-4)*(m0*m0+4)),x=z(2*inv(m0,p)),y=inv(m0*m0,p),x0=x,y0=y;
 function P(x){let t=z(x*x);return z(15+14*t-t*t)}
 for(let j=0;j<2;j++){
  chk(z(D*y*y)===P(x)&&y!==0,"source curve");
  let t=z(x*x),a=z((28*x-4*x*t)*inv(2*D*y,p)),b=z((28-12*t-2*z(D*a*a))*inv(4*D*y,p)),den=z(1+D*b*b),h=z(-(2*z(D*a*b)+4*x)*inv(den,p));
  let r=z(d*y*inv(1+t,p)),A=[z(-inv(4,p)),z(x*inv(4,p))],u=m(A,[1,r]),v=m(A,[1,z(-r)]);
  chk(res.S.has(key(u))&&res.S.has(key(v)),"direction image");
  let X=z(x+h),yy=z(y+a*h+b*z(h*h));chk(z(D*yy*yy)===P(X)&&yy!==0,"T target");
  rows.push({m:m0,d,j,x,Y:z(d*y),a:z(d*a),b:z(d*b),H:h,u,v,next:[X,z(d*yy)]});
  x=X;y=yy;
 }
 chk(x===x0&&y===y0,"source period two");
}
// Planar Gauss reduction then exact rounded coefficients for (p/3,2p/3).
const dot=(v,w)=>v[0]*w[0]+v[1]*w[1],det=(v,w)=>v[0]*w[1]-v[1]*w[0],sub=(v,w,q)=>v.map((x,i)=>x-q*w[i]);
let examples=[];
for(let p of [2339,2351,2399]){
 let t=Array.from({length:p},(_,i)=>i).find(t=>t*t%p===3);
 let mm=mod(2*inv(t,p),p),d=mod((mm*mm+4)*3*mm*inv(2,p),p),Y=mod((1+t)*inv(2,p),p);
 let w=[1,Y],v=[0,p];for(let it=0;it<100;it++){
   if(dot(v,v)<dot(w,w))[w,v]=[v,w];let q=Math.round(dot(w,v)/dot(w,w));if(!q)break;v=sub(v,w,q);chk(it<99,"Gauss");
 }
 chk(Math.abs(det(w,v))===p&&dot(w,w)>=p/3&&dot(w,w)<=2*p&&dot(v,v)<=3.5*p,"basis bounds");
 const den=3*det(w,v),target=[p,2*p],c=Math.round(det(target,v)/den),e=Math.round(det(w,target)/den),pt=[c*w[0]+e*v[0],c*w[1]+e*v[1]];
 chk(mod(pt[1]-Y*pt[0],p)===0&&((3*pt[0]-p)**2+(3*pt[1]-2*p)**2)<36*p,"rounded lattice");
 let r=full(p,mm,d,pt[0]);examples.push({p,m:mm,d,w,v,pt,gap:r.gap});
}
console.log(JSON.stringify({M:String(M),rows,examples,phases:ep,status:"PASS"}));
