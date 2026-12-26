
const D=9*2**24,th=D/3;
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
function qI(x){return Q(x[0],x[1])}
function loQ(a){let z=a[0]*BigInt(D),b=a[1];return Number(z>=0n?z/b:-((-z+b-1n)/b))}
function hiQ(a){return -loQ(neg(a))}
function mink(a,b){return a<b?a:b}
function mod(x){let r=x%D;return r<0?r+D:r}
function norm(x){let r=mod(x);return Math.min(r,D-r)}
function normRange(a,b){if(b-a>=D)return[0,D/2];let u=mod(a),v=u+b-a;let l=(u===0||v>=D)?0:Math.min(norm(a),norm(b)),h=(u<=D/2&&v>=D/2||v>=D+D/2)?D/2:Math.max(norm(a),norm(b));return[l,h]}
function candidates(R,K){const b=R[1],c=R[2],f=R[3],g=[mul(Q(2),add(mul(Q(-21696,100000),c[1]),mul(Q(237886,100000),f[0]))),mul(Q(2),add(mul(Q(-21680,100000),c[0]),mul(Q(237974,100000),f[1])))],S=[c,f,g],out=[];
 if(S.some(x=>cmp(x[0],zero)<=0))throw Error("slope sign");
 for(let j=0;j<K;j++)for(let r=0;r<9;r++){
 let u=Q(9*j+(9-(4*r)%9)%9,9),Ph=[Q(2*r,9),Q(r,9),Q(2*r,9)],o=[];
 // tau=n*s differs from t0+u by at most 9*s≤9/40000.
 for(let i=0;i<3;i++){let e=mul(S[i][1],Q(9,40000));o.push([loQ(sub(sub(Ph[i],mul(S[i][1],u)),e)),hiQ(add(sub(Ph[i],mul(S[i][0],u)),e))])}
 out.push({j,r,o})
 }return out
}
function hit(o,L,H){let [y,z,d]=o.map((x,i)=>normRange(L[i]+x[0],H[i]+x[1]));if(y[0]<th)return false;if(z[0]>=th&&d[1]<=th)return true;if(z[1]<=th&&z[0]+d[0]>=2*th)return true;return false}
function cover(R,K,maxDepth=36){let candidates0=candidates(R,K),cs=candidates0.map(x=>x.o),stats={nodes:0,leaves:0,front:0,deep:0,maxJ:0},rem=[],hist={};function walk(L,H,d,pref){stats.nodes++;stats.deep=Math.max(stats.deep,d);let order=pref===-1?cs.keys():[pref,...cs.keys()];for(let i of order)if(hit(cs[i],L,H)){stats.leaves++;stats.maxJ=Math.max(stats.maxJ,candidates0[i].j);hist[i]=(hist[i]||0)+1;return}
 if(d===maxDepth){stats.front++;if(rem.length<5)rem.push([L,H]);return}
 let i=0;for(let z=1;z<3;z++)if(H[z]-L[z]>H[i]-L[i])i=z;
 let m=Math.floor((L[i]+H[i])/2),a=H.slice(),b=L.slice();a[i]=m;b[i]=m;
 // find promising witness at center for children's initial hint
 let mid=L.map((x,k)=>Math.floor((x+H[k])/2)),p=cs.findIndex(o=>hit(o,mid,mid));walk(L,a,d+1,p);walk(b,H,d+1,p)
 }walk([0,0,0],[D,D,D],0,-1);return{stats,rem}
}

function cover1(R,K){let b=R[1],out=[];for(let j=0;j<K;j++)for(let r=0;r<9;r++){let u=Q(9*j+(9-(4*r)%9)%9,9),e=mul(b[1],Q(9,40000)),a=loQ(sub(sub(Q(2*r,9),mul(b[1],u)),e)),h=hiQ(add(sub(Q(2*r,9),mul(b[0],u)),e));for(let z=-K;z<=2;z++){let L=hiQ(add(Q(z),Q(48,100)))-a,H=loQ(add(Q(z),Q(64,100)))-h;L=Math.max(0,L);H=Math.min(D,H);if(L<=H)out.push([L,H,j,r]);}}
 out.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let end=0,used=[];for(let [a,b,j,r] of out){if(a>end)break;if(b>end){end=b;used.push([a,b,j,r])}if(end>=D)break}return{covered:end===D,end,D,used,maxJ:Math.max(...used.map(x=>x[2]))}}

function verifyResonance(rem){
 if(rem.length!==3||rem.some(x=>x.face!==1))throw Error("resonance census");
 let E=[Q(7,5000),Q(27,5000)],K=[10,40],err=Q(9,40000),k0=Q(7,100),q1=Q(39,100);
 for(let i=0;i<2;i++){let lo=sub(k0,mul(E[i],err)),hi=add(k0,mul(E[i],add(Q(1+K[i]),err)));if(cmp(lo,Q(69,1000))<0||cmp(hi,Q(3,10))>0)throw Error("eta winding interval");
 if(i===0&&cmp(div(hi,Q(103197,100000)),Q(9,100))>=0)throw Error("delta winding bound")}
 if(cmp(sub(add(q1,err),Q(69,1000)),Q(1,3))>=0||cmp(sub(Q(3,10),sub(q1,err)),Q(1,3))>=0)throw Error("cross0 safe");
 if(cmp(sub(q1,err),Q(1,3))<=0||cmp(add(q1,err),Q(2,3))>=0)throw Error("self0 safe");
 let ed=mul(Q(22,100000),Q(9,100));
 if(cmp(sub(Q(87,100),ed),Q(2,3))<=0||cmp(add(Q(128,100),ed),Q(4,3))>=0)throw Error("cross12 safe");
 let rows=[];
 for(let rr of rem){
  let R=rr.R.map(y=>y.map(qI));if(R.length!==4||R[0].some(x=>cmp(x,Q(-1))!==0))throw Error("A=-1");
  for(let i=0;i<2;i++){let b=R[i+1],lo=sub(add(one,Q(2*7394,100000)),mul(Q(2*103227,100000),b[1])),hi=sub(add(one,Q(2*7402,100000)),mul(Q(2*103197,100000),b[0]));if(cmp(lo,neg(E[i]))<0||cmp(hi,E[i])>0)throw Error("eta slope");}
  let a=cover1(R,K[0]),b=cover(R,K[1],33);
  if(!a.covered||b.stats.front)throw Error("resonance cover failed");
  rows.push({eta1:{covered:a.covered,intervals:a.used.length,maxJ:a.maxJ},eta2:b.stats});
 }
 let expected=[4431,4075,3957];if(rows.some((r,i)=>r.eta2.nodes!==expected[i]))throw Error("deterministic exact census");
 return rows;
}
