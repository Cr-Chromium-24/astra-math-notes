// Exact independent replay of the 31-site pinwheel; no search.
const add=(a,b)=>a.map((x,i)=>x+b[i]), mul=(c,a)=>a.map(x=>c*x), zero=[0,0];
const u=[[1,0]];
while(u.length<6){const [x,y]=u.at(-1);u.push([-y,x+y]);}
const idx=j=>(j+6)%6, a=u.map((v,j)=>add(v,u[idx(j+1)]));
const P=[];
const place=(x,y=zero)=>{P.push([...x,...y]);return P.length-1;};
const O=place(zero), U=u.map(x=>place(x)), A=a.map(x=>place(x)), S=u.map(y=>place(zero,y));
const L=[],R=[];
for(let j=0;j<6;j++){
 L.push(place(a[j],add(u[j],mul(-1,a[j]))));
 R.push(place(a[j],add(u[idx(j+1)],mul(-1,a[j]))));
}
const assert=(p,msg)=>{if(!p)throw Error(msg);};
function unit(i,j){
 const [x,y,p,q]=add(P[i],mul(-1,P[j]));
 const A=12*x+6*y+10*p+5*q,B=-q,C=6*y+5*q,D=2*p+q;
 return A*B+C*D===0&&A*A+33*B*B+3*C*C+11*D*D===144;
}
assert(P.length===31&&new Set(P.map(v=>v.join())).size===31,"distinct positions");
const E=[],T=[];
for(let i=0;i<31;i++)for(let j=0;j<i;j++)if(unit(i,j)){
 E.push([j,i]);for(let k=0;k<j;k++)if(unit(i,k)&&unit(j,k))T.push([k,j,i]);
}
assert(E.length===72&&T.length===30,"all genuine edges and triangles");
function tri(i,j,k){return unit(i,j)&&unit(i,k)&&unit(j,k);}
for(let j=0;j<6;j++){
 const k=idx(j+1),m=idx(j-1);
 assert(tri(O,U[j],U[k])&&tri(A[j],U[j],U[k]),"base reflected wheel");
 assert(tri(O,S[j],S[k])&&tri(A[j],L[j],R[j]),"pivot rim triangles");
 assert(tri(S[j],R[m],L[j]),"shifted mixed face");
}
const M=["126","134","135","136","145","146","156","234","235","236","245","246","256","345"];
function link(i,j){return M.filter(m=>m.includes(i)&&m.includes(j)).map(m=>[...m].find(k=>k!=i&&k!=j)).sort().join("");}
assert(link(1,2)==="6","12 singleton");
for(const b of [3,4,5]){
 assert(link(6,b)==="12","6B only guards");
 for(const g of [1,2])assert(link(g,b)===[3,4,5,6].filter(c=>c!==b).join(""),"guard-B only other Bs/6");
 for(const c of [3,4,5])if(c!==b)assert(!link(b,c).includes(6),"no 6BB");
}
console.log("PASS: 31 sites, 72 true edges, 30 true triangles; all pinwheel incidences and palette rows.");
