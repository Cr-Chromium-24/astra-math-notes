// Concatenate after p5-near-end-vs-strict-mixed-primary-menus-v1.js and run with Node.js.
// This checker only verifies finite-domain inputs and signs, not the connectedness argument.
const assertFar=(b,m)=>{if(!b)throw Error(m);};
const slotFar=(u)=>6*"yxuv".indexOf(u[0])+Number(u[1])+(u[2]==="+"?24:0);
for(const [i,q,r,s,w] of [[0,"a","b","c","d"],[1,"d","c","b","a"]]){
 const row=rows[i], {root,P,V}=row.data;
 assertFar(txt(P.L)===(i===0?"ahbck":"hbcdk")&&txt(V.L)==="ahd"&&txt(root.base[1])==="bc","row identity");
 const bearing=(name)=>{const j=slotFar(name);return (2*info[j].J+3*info[j].T+12)%12*30;};
 function compulsory(name,letters){
  const S=row.z.D[slotFar(name)];
  assertFar(S.length&&S.every(u=>subset(M(letters),M(u))),name+"/"+letters);
 }
 compulsory("v5-",r);compulsory("v5+",r);compulsory("x5+",s+"k");
 const base=row.z.D[slotFar("x0-")].filter(u=>!u.includes("h"));
 assertFar(base.length&&base.every(u=>subset(M(q+w),M(u))&&subset(M(u),M(q+r+w))),"last interval");
 const ranges=[[q,"u5-",90,150],[r,"y0+",210,270],[s,"y0+",210,270],
 [w,"u5+",270,330],["k","y0-",30,90]];
 for(const [h,pos,lo,hi] of ranges){
  compulsory(pos,h);
  assertFar(300-bearing(pos)===lo&&360-bearing(pos)===hi,"projection interval");
 }
 const shape=root.H.map(txt).sort().join("/");
 assertFar(shape===[q+w,q+s,s+"k"].map(u=>txt(M(u))).sort().join("/"),"strict graph");
 assertFar(bearing("v5-")===210&&bearing("v5+")===30,"far binary through-arm directions");
}
console.log("Far-rim finite inputs verified for both near-end mixed rows.");
