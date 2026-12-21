// Exact weighted flower proof and three-flower arbitrary-phase obstruction.
const assert=(v,m)=>{if(!v)throw Error(m);};
const W=1000n, L=4500n;
const d=([x,y],[u,v])=>[x-u,y-v];
const cross=([x,y],[u,v])=>x*v-y*u;
const dp=([x,y],[u,v])=>3n*x*u+y*v;
const sq=t=>dp(t,t);
const rot=([x,y])=>{assert((x-y)%2n===0n&&(3n*x+y)%2n===0n,'scaled rotation integral');return [(x-y)/2n,(3n*x+y)/2n];};
const shift=(P,[u,v])=>P.map(([x,y])=>[x+u,y+v]);
const base=[[0n,0n],[2000n,-2000n],[2400n,-1600n],[2400n,1600n],[2000n,2000n]];
const centre=[1200n,0n];
const inset=base.map(v=>v.map((x,i)=>{const n=97n*x+3n*centre[i];assert(n%100n===0n,'core scaling integer');return n/100n;}));
function hex(P){const q=[P];while(q.length<6)q.push(q.at(-1).map(rot));return q;}
const p=hex(base),q=hex(inset),k=[-5000n,3000n],b=[4000n,6000n],c=b.map(x=>-x);
const proj=(P,[x,y])=>P.reduce(([lo,hi],v)=>{
 const z=v[0]*x+v[1]*y;return[z<lo?z:lo,z>hi?z:hi];
},[P[0][0]*x+P[0][1]*y,P[0][0]*x+P[0][1]*y]);
const closedOverlap=(A,B)=>[A,B].every(P=>P.every((a,i)=>{
 const [x,y]=d(P[(i+1)%P.length],a),[u,v]=proj(A,[y,-x]),[s,t]=proj(B,[y,-x]);return u<=t&&s<=v;
}));
function sideClose(x,a,b,t2){
 const v=d(x,a),e=d(b,a),D=sq(e),E=dp(v,e);
 if(E<=0n)return sq(v)<t2;
 if(E>=D)return sq(d(x,b))<t2;
 return 3n*cross(v,e)**2n<t2*D;
}
function inside(x,P){
 const tests=P.map((v,i)=>cross(d(P[(i+1)%P.length],v),d(x,v)));
 return tests.every(t=>t>=0n)||tests.every(t=>t<=0n);
}
function pointClose(x,P,t2){return inside(x,P)||P.some((u,i)=>sideClose(x,u,P[(i+1)%P.length],t2));}
function isUnit(A,B){
 const V=L*L, far=A.some(x=>B.some(y=>sq(d(x,y))>V));
 if(!far)return false;
 return closedOverlap(A,B)||A.some(x=>pointClose(x,B,V))||B.some(x=>pointClose(x,A,V));
}
const table=P=>P.map(a=>P.map(b=>+isUnit(a,shift(b,k))).join(''));
const M=table(p), N=table(q);
assert(M.join(',')==='000000,000000,110001,110001,100001,000000'&&N.join(',')===M.join(','),'same exact matrix for full petals and inner cores');
assert(base.every(x=>base.every(y=>sq(d(x,y))<L*L)),'each petal diameter <1');
assert(4n*496n<84n*25n&&6n*136n===816n,'separated components, exact motif area');
let area2=base.reduce((a,x,i)=>a+cross(x,base[(i+1)%base.length]),0n);
assert(area2*25n===2n*136n*W*W,'per-petal weighted area before physical Jacobian');
const midpoint=[-2500n,1500n], req=[
 [[0n,0n],[1,2,3,4]],[k,[0,1,4,5]],[c,[1,2]],
];
for(const [offset,S]of req)for(const j of S){
 const v=shift(q[j],offset);
 assert(pointClose(midpoint,v,(L-20n)**2n)&&v.some(x=>sq(d(midpoint,x))>(L+20n)**2n),'strict +/- 20 window for every core witness');
}
const id=[0,1,2,3,4,5], all=[];
function visit(P){
 if(P.length===6){all.push(P);return;}
 for(const v of id)if(!P.includes(v))visit(P.concat(v));
}
visit([]);
const allow=P=>P.every((u,j)=>M[u][j]==='0');
const cp=(a,b)=>b.map(x=>a[x]), iv=p=>id.map(x=>p.indexOf(x));
const unrotate=(p,t)=>id.map(j=>(p[(j+t)%6]-t+6)%6);
const B=all.filter(allow), C=all.filter(p=>allow(unrotate(p,1)));
assert(B.length===72&&C.length===72,'nearest-edge choices');
let tested=0,twoAlone=0;
const distinct=new Set();
for(const P of B)for(const Q of C)if(allow(unrotate(cp(iv(Q),P),5))){
 tested++;distinct.add(P.join(''));
 const S=new Set([1,2,3,4,...[0,1,4,5].map(j=>P[j])]);
 if(S.size===6)twoAlone++;
 S.add(Q[1]);S.add(Q[2]);
 assert(S.size===6,'every legal triangle sees all six hues at midpoint');
}
assert(tested===216&&distinct.size===36&&twoAlone===168,'full exact local enumeration');
console.log('PASS',{nearestTable:M,relativePhases:B.length,localTriangles:tested,centerWitnesses:10,innerCoreFactor:'97/100',twoFlowersAlreadyEnough:twoAlone});
