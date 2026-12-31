const cols=[1,1,2,2], pop=x=>(x&1)+((x>>1)&1);
let count=0, edgeMasks=new Set, mismatches=new Set, violations=[];
const mod12=x=>((x%12)+12)%12;
for(let a=0;a<12;a++) for(let b=0;b<12;b++)
for(let c=0;c<12;c++){
  let ph=[0,a,b,c],edges=[],adj=Array.from({length:4},()=>[]);
  let ok=true;
  for(let u=0;u<4;u++) for(let g=0;g<3;g++){
    let bad=[];
    for(let i=0;i<4;i++){
      let n=(ph[i]+6*(pop(cols[i]&u)%2)+4*g)%12;
      if(n<4||n>8) bad.push([i,n>8?n-12:n]);
    }
    if(bad.length<2) ok=false;
    if(bad.length===2){
      let [[i,r],[j,s]]=bad;
      edges.push([i,j]);
      adj[i].push([j,r-s]); adj[j].push([i,s-r]);
    }
  }
  if(!ok) continue;
  let pot=Array(4).fill(null);
  for(let i=0;i<4;i++) if(pot[i]===null){
    pot[i]=0; let Q=[i];
    for(let v of Q) for(let [j,d] of adj[v]){
      if(pot[j]===null){pot[j]=pot[v]+d;Q.push(j);}
      else if(pot[j]!==pot[v]+d) ok=false;
    }
  }
  if(!ok) continue;
  count++;
  let E=[...new Set(edges.map(e=>e.join(",")))].sort().join(";");
  edgeMasks.add(E);
  let m1=mod12(ph[1]-ph[0]+pot[1]-pot[0]);
  let m2=mod12(ph[3]-ph[2]+pot[3]-pot[2]);
  mismatches.add(m1+","+m2);
  if(E!=="0,2;0,3;1,2;1,3"||m1!==6||m2!==6)
    violations.push({ph,pot,E,m1,m2});
}
console.log(JSON.stringify({count,edgeMasks:[...edgeMasks],
              mismatches:[...mismatches],violations},null,2));
