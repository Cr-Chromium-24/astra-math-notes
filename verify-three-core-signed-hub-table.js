const B=[[1,0],[0,1],[-1,1],[-1,0],[0,-1]];
const U=[...B,[1,-1]];
const H={A:[1,1],M:[1,-1],C:[-1,-1],F:[-1,2],J:[-2,1]};
const key=x=>x.join(",");
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const sub=(x,y)=>[x[0]-y[0],x[1]-y[1]];
const norm=x=>x[0]*x[0]+x[0]*x[1]+x[1]*x[1];
const unit=(x,y)=>norm(sub(x,y))===1;
const names=["A","M","C","F","J"];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  if(i===3&&j===4)continue;
  const X=[B[1],B[3],H[names[i]],H[names[j]]];
  const Y=[...B,H[names[i]],H[names[j]]], cand=new Map(), out=[];
  for(const x of X)for(const u of U){
    const z=add(x,u);cand.set(key(z),z);
  }
  for(const z of cand.values()){
    if(key(z)==="0,0"||Y.some(y=>key(y)===key(z)))continue;
    const Z=X.filter(x=>unit(x,z));
    if(Z.length<2)continue;
    if(Z.length===2&&norm(sub(Z[0],Z[1]))!==3)continue;
    out.push([z,Z]);
  }
  console.log(names[i]+","+names[j],JSON.stringify(out));
}
