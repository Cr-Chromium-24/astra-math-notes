// Tiny exact support collision and cancellation checker for p2 actual coefficients.
function run(){
 const V=[];for(let a of[-2,2])for(let b of[-2,2])V.push([a,b,0]);for(let a of[-2,2])V.push([a,0,0],[0,a,0]);for(let a of[-1,1])for(let b of[-1,1])for(let c of[-1,1])V.push([a,b,c]);
 const mod=(x,L)=>(x%L+L)%L,table={};
 function groups(L,n,j){let C=Array.from({length:L},()=>[]);for(let v of V)C[mod(v[0]+n*v[1]+j*v[2],L)].push(v);return C}
 const targets={3:'0,0;0,1;1,0;1,1',5:'0,0;0,1;0,2;1,1;1,2;2,0;2,1;2,2',7:'0,0;0,1;0,2;0,3;1,1;1,2;2,0;2,2;2,3;3,0;3,1;3,2',11:'0,0;0,1;0,2;0,3;0,4;0,5;1,2;2,3;5,4'};
 function hasrow(L,n,j,row){return groups(L,n,j).some(v=>v.length===2&&[1,-1].some(s=>v[0].every((x,k)=>x-v[1][k]===s*row[k])))}
 for(let L of [3,5,7,11]){
  let P=[];for(let n=0;n<=L/2;n++)for(let j=0;j<=L/2;j++)if(!groups(L,n,j).some(g=>g.length===1))P.push([n,j]);
  if(P.map(x=>x.join()).join(';')!==targets[L])throw Error('panel '+L);table[L]=P;
  for(let [n,j]of P)if(n===0&&j!==1&&!hasrow(L,n,j,[0,-4,0])&&!hasrow(L,n,j,[0,-2,0]))throw Error('constant pair');
 }
 for(let [L,n,j,row]of [[5,1,1,[-4,4,0]],[5,1,2,[-1,-1,1]],[5,2,1,[-2,2,-2]],[5,2,2,[-2,-2,-2]],[7,1,1,[-4,4,0]],[7,1,2,[-1,-1,1]],[7,2,0,[-4,2,0]],[7,3,0,[2,4,0]],[7,2,2,[1,-3,-1]],[7,3,1,[3,1,1]],[7,2,3,[-1,-1,1]],[7,3,2,[1,-1,1]],[11,1,2,[1,1,-1]],[11,2,3,[-2,-2,2]],[11,5,4,[1,-1,1]]]){
  if(!hasrow(L,n,j,row))throw Error('row '+[L,n,j,row]);
 }
 for(let [n,j,zx,zy,k,t]of [[2,2,1,-3,2,'2,0'],[3,1,-3,-1,1,'0,-2']]){
  let C=groups(7,n,j)[k],S=new Set;for(let [a,b,c]of C){let x=[a+c*zx,b+c*zy].join();if(S.has(x))S.delete(x);else S.add(x)}
  if(S.size!==1||!S.has(t))throw Error('singleton after substitution');
 }
 return {PASS:true,panels:Object.fromEntries(Object.entries(table).map(([L,P])=>[L,P.length])),pairRows:15,symbolicSingletons:2}
}
function nine(){
 const paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
 const vals=[1,4,7],inside=(d,k)=>{let r=d*k%9;return 3*r>=9&&3*r<=18},near=(d,k)=>{let r=d*k%9;return 6*r<=9||6*r>=45};
 const cross=(a,b)=>a===b?2*a:2*(a+b);
 let panels=0;
 for(let a of vals)for(let b of vals)for(let c of vals)for(let d of vals)for(let e of vals){
  let V=[a,b,c,d,e],ok=paths.some(([i,j,l])=>{
   for(let k=1;k<9;k++)if([i,j,l].every(x=>inside(2*V[x],k))&&[cross(V[i],V[j]),cross(V[i],V[l])].every(x=>inside(x,k)||near(x,k)))return true;
   return false;
  });if(!ok)throw Error('order9 panel '+V);panels++
 }
 return panels;
}
console.log(JSON.stringify({...run(),order9Positive:nine()}));
