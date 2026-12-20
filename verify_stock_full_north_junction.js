
const H=["200c0c0c0c2008080808080808080808","20040404040c0c200808080808080808","200404040404040c0c10081008080808","2004040404040404040c101010080808","20040404040404040410101010100808","20040404040404010110101010101010","04040404040401010101101010101010","04040401010101010101010101101010","04040401010101010101010101101010","04040101010101010101010101011010","04040101010101010101010101011010","04010101010101010101010101010110","04010101010101010101010101010110","04010101010101010101010101010110","04010101010101010101010101010110","40010101010101010101010101010140"];
const U=64,U2=U*U,A=H.flatMap(s=>s.match(/../g).map(t=>parseInt(t,16)));
const assert=(yes,why)=>{if(!yes)throw Error(why);};
const rr=(B,C)=>[Math.max(0,B[0]-C[1],C[0]-B[1])**2+Math.max(0,B[2]-C[3],C[2]-B[3])**2,
    Math.max(Math.abs(B[1]-C[0]),Math.abs(B[0]-C[1]))**2+Math.max(Math.abs(B[3]-C[2]),Math.abs(B[2]-C[3]))**2];
const risk=(B,C)=>{const [l,h]=rr(B,C);return l<U2&&h>U2;};
const box=(i,j,b=4)=>[b*i,b*(i+1),b*j,b*(j+1)],pt=(x,y)=>[x,x,y,y];
const S=[1,1,89,89],X=[[0,0,52],[64,0,28],[0,64,15],[64,64,51]];
const stock=(i,j,N,h)=>((i>=j&&i+j<N)?1<<h[0]:0)|((j>=i&&i+j<N)?1<<h[1]:0)|
                       ((i>=j&&i+j>=N-1)?1<<h[2]:0)|((j>=i&&i+j>=N-1)?1<<h[3]:0);
const C=A.map((m,k)=>[m,box(k%16,k>>4)]).filter(c=>c[0]!==64);
assert(C.length===254,'central ordinary menus');
const nw=[1,3,4,5],ne=[1,5,3,2],sw=[4,5,0,1];
const thirdPath='YY'+'XY'.repeat(20)+'X'.repeat(43)+'Y'.repeat(41);
let si=0,sj=0; const third=new Set([0]);
for(const t of thirdPath){t==='X'?si++:sj++;third.add(si+64*sj);}
assert(si===63&&sj===63&&third.size===127,'old southwest path');

const H0=["200c0c0c0c2008080808080808080808","20040404040c0c200808080808080808","200404020404040c0c10081002020208","2004020404040404040c101010020202","20040404040404040410101010100202","20020204040404010110101010020202","04020403040401010101101003100202","04020301010101010101010101030202","04040301010101010101010101031002","04040101010101010101010101010302","04040101010101010101010101010310","04010101010101010101010101010110","04010101010101010101010101010110","04010101010101010101010101010110","04010101010101010101010101010110","40010101010101010101010101010140"];
const changes=[];for(let j=0;j<16;j++)for(let i=0;i<16;i++){
 const u=H0[j].slice(2*i,2*i+2),v=H[j].slice(2*i,2*i+2);if(u!==v)changes.push([i,j,u,v]);
}
assert(changes.length===31,'31 changed central menus');
const charts=[
 [0,64,15,89,[[0,1,0],[1,-1,0],[2,0,-1],[3,0,1]]],
 [64,64,51,89,[[0,-1,0],[1,1,0],[4,0,-1],[5,0,1]]],
 [128,64,11,8,[]],[64,128,52,8,[]],[128,128,29,8,[]],
 [-64,64,19,8,[]],[0,128,44,8,[]],[-64,128,53,8,[]]];
let signs=0,mutual=0,fixedBody=0,maxS=0;
for(let k=0;k<C.length;k++){
 const [mask,B]=C[k];
 let L=[63];
 for(const [x,y,p,rho,cones]of charts){
  const [l,h]=rr(B,pt(x,y));
  if(l*10**6>=(1000+rho)**2*U2||h*10**6<=(1000-rho)**2*U2)continue;
  let inside=63^p,outside=inside;
  for(const [v,dx,dy]of cones){
   const d=dx?[(B[0]-x)*dx,(B[1]-x)*dx]:[(B[2]-y)*dy,(B[3]-y)*dy];
   const c=dx?Math.max(Math.abs(B[2]-y),Math.abs(B[3]-y)):Math.max(Math.abs(B[0]-x),Math.abs(B[1]-x));
   if(1000*(Math.min(...d)-c)>rho*U)inside|=1<<v;
   if(1000*(-Math.max(...d)-c)>rho*U)outside|=1<<v;
  }
  L=L.flatMap(m=>[...(l<U2?[m&inside]:[]),...(h>U2?[m&outside]:[])]);
 }
 assert(L.every(m=>m&mask)&&L.length>0,'ordinary Q sign chamber');signs+=L.length;
 if(mask&8)maxS=Math.max(maxS,rr(B,pt(64,0))[1]);
 for(let j=0;j<k;j++)if(mask&C[j][0]){
  assert(!risk(B,C[j][1]),'Q mutual');mutual++;
 }
}
assert(maxS===3616&&maxS<61**2,'monochromatic U vs every central s box');
const maxV=Math.max(...C.filter(([m])=>m&32).map(([m,B])=>rr(B,pt(0,0))[1]));assert(maxV===1088&&maxV<61**2&&A[0]===32,'monochromatic S vs every central v box');
assert(A[15]===8,'new U disk touches only same-hue corner body inside Q');
assert(2*1000**2> (1000+89+47)**2,'U physical radius less than 47/1000, non-Q chart distance');
function canUse(B,m,a,check){
 for(const [mc,BC]of C){
  const h=mc&m;if(!h)continue;check();
  if(!risk(B,BC))continue;
  if(a<2&&!(h&~(a===0?34:10))){
   const [l,r]=rr(BC,a===0?pt(64,64):pt(0,64));
   if(l>=U2||(l*10**6<(1089*U)**2&&r*10**6>(911*U)**2))continue;
  }
  return false;
 }
 return true;
}
for(let a=0;a<3;a++)if(a<2){
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){
  if(i===0&&j===0)continue;
  assert(canUse(a?box(-i-1,16+j):box(16+i,16+j),stock(i,j,16,a?nw:ne),a,()=>fixedBody++),'mandatory northern body clash');
 }
}else {for(const id of third){
 const i=id%64,j=id>>6;const m=id?stock(i,j,64,sw):32;
 const d=rr(box(-i-1,-j-1,1),pt(0,0));
 assert((!(m&32)||d[1]<61**2)&&(!(m&~32)||d[0]>=9),'old SW against S');
 assert(canUse(box(-i-1,-j-1,1),id?stock(i,j,64,sw):32,a,()=>fixedBody++),'old southwest path clash');
}}
console.log({changes,signs,mutual,fixedBody,maxS});

const counts=[],paths=[],checks=[0,0,0],safeOutside=[0,0,0],diskChecks=Array(4).fill(0);
for(let a=0;a<3;a++){
  const G=new Set();
  for(let j=0;j<64;j++)for(let i=0;i<64;i++){
    // KEEP every already proved cell. Only the first southwest entry is a half triangle.
    const id=i+64*j;
    if(a<2||(a===2&&third.has(id))){G.add(id);continue;}
    
    const B=a===0?box(64+i,64+j,1):a===1?box(-1-i,64+j,1):box(-1-i,-1-j,1);
    const m=stock(i,j,64,[ne,nw,sw][a]);
    if(a===2){
      let pass=true;
      for(let s=2;s<4;s++)if(X[s][2]&m){
        diskChecks[s]++;
        const [l,h]=rr(B,pt(...X[s]));
        if(l*10**6<(1000+S[s])**2*U2&&h*10**6>(1000-S[s])**2*U2)pass=false;
      }
      if(!pass)continue;
      const [low0,high0]=rr(B,pt(0,0));
      if((m&32)&&high0>61**2&&low0<67**2)continue;
      if((m&~32)&&low0<9)continue;
      if([[-64,0],[0,-64],[0,0]].some(q=>4*rr(B,pt(...q))[0]<=1))continue;
    }
    let pass=true;
    for(const [mc,BC]of C){
      let h=mc&m;if(!h)continue;checks[a]++;
      if(!risk(B,BC))continue;
      // A near hue with a box comparison survives only by a proved exterior-cone direction.
      if(a<2&&!(h&~(a===0?34:10))){
        const [l,r]=rr(BC,a===0?pt(64,64):pt(0,64));
        if(l>=U2||(l*10**6<(1089*U)**2&&r*10**6>(911*U)**2)){
          safeOutside[a]++;continue;
        }
      }
      pass=false;break;
    }
    if(pass)G.add(id);
  }
  const start=[0],K=new Set(start);
  for(let k=0;k<start.length;k++){
    const v=start[k],i=v%64,j=v>>6;
    for(const [x,y]of [[i-1,j],[i+1,j],[i,j-1],[i,j+1]])if(x>=0&&x<64&&y>=0&&y<64){
      const u=x+64*y;
      if(!K.has(u)&&G.has(u)){K.add(u);start.push(u);}
    }
  }
  // Cell (0,0) is a half-triangle on the third arm, with only its top
  // edge available; (1,0) is excluded there analytically and by the scan.
  if(a===2)assert(!K.has(1),'false initial triangle adjacency');
  counts.push([G.size,K.size,K.size-(a===2?127:2176)]);
if(a!==0){let N=0,M=0;for(let jj=(a===1?20:28);jj<(a===1?24:32);jj++)for(let ii=(a===1?24:8);ii<(a===1?28:12);ii++){
 if(K.has(ii+64*jj))N++;if(G.has(ii+64*jj))M++;
}assert(N===16&&M===16,'complete former pin rectangle is connected');}
  assert(K.has(4095),'P is reached');
  const D=Array(4096).fill(false);D[0]=true;const P=Array(4096).fill('');
  for(let j=0;j<64;j++)for(let i=0;i<64;i++){
    const id=i+64*j;
    if(!id||!K.has(id)||Math.abs(i-j)>2)continue;
    if(j&&D[id-64]){D[id]=true;P[id]='Y';}
    else if(i&&D[id-1]){D[id]=true;P[id]='X';}
  }
  assert(D[4095],'near-diagonal monotone connector');
  let out='';for(let id=4095;id;){const t=P[id];assert(t==='X'||t==='Y','path parent');out=t+out;id-=t==='X'?1:64;}
  assert(out.length===126&&(a<2||out[0]==='Y'),'path shape');paths.push(out);
}
const [r,l,s]=counts.map(x=>x[2]), sum=r+l+s;



assert(r===1920&&l===1920&&s===3140&&sum===6980,'new occupied cells');
assert(192**2+97**2===46273,'diameter square arithmetic');
console.log('PASS',{counts,checks,safeOutside,diskChecks,paths});
