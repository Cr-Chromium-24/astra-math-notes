'use strict';
// Independent field, primitive-nine, and full character-mask checks.
function field60(){
 const f=0x11045114db1351adn,T=1n<<60n,g=0x63aa2d49eee1aafn,N=17325;
 const deg=p=>p===0n?-1:p.toString(2).length-1;
 function rem(p,q){let d=deg(q);while(deg(p)>=d)p^=q<<BigInt(deg(p)-d);return p}
 function gcd(p,q){while(q){[p,q]=[q,rem(p,q)]}return p}
 function mult(a,b){let z=0n;for(let k=0n;k<60n;k++)if((b>>k)&1n)z^=a<<k;return rem(z,f)}
 function pow(a,b){let z=1n;while(b){if(b&1n)z=mult(z,a);b>>=1n;a=mult(a,a)}return z}
 let x=2n,checks=[];for(let k=1;k<=60;k++){x=mult(x,x);if([12,20,30].includes(k))checks.push([k,String(gcd(x^2n,f))]);}
 if(x!==2n||checks.some(a=>a[1]!=='1')||pow(g,BigInt(N))!==1n||[3,5,7,11].some(l=>pow(g,BigInt(N/l))===1n))throw Error("field/order");
 return {rabin:checks,power60:x.toString(),primitive:g.toString(16)}
}
function actualNine(){
 let N=9,mod=(a,m)=>(a%m+m)%m,vals=[1,4,7],paths=[];
 for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
 function cross(a,b){return a===b?2*a:2*(a+b)}
 function C(k,t,h){return Math.floor(3*mod(2*k*t+9*h,18)/18)}
 let panels=0,pathsUsed=Array(9).fill(0);
 for(let a of vals)for(let b of vals)for(let c of vals)for(let d of vals)for(let e of vals){
  let V=[a,b,c,d,e],ok=false;
  for(let p=0;p<paths.length&&!ok;p++){let [i,j,l]=paths[p],st=[2*V[i],2*V[j],2*V[l]],cs=[cross(V[i],V[j]),cross(V[i],V[l])];
   for(let k=1;k<N&&!ok;k++)for(let h=0;h<2&&!ok;h++)for(let m=0;m<2&&!ok;m++){
    let hs=[0,h,m],good=true;
    for(let t=0;t<N&&good;t++){for(let q=0;q<3;q++)if(C(k,t,hs[q])===C(k,t+st[q],hs[q]))good=false;
     for(let q=1;q<3;q++)for(let sign of [-1,1])if(C(k,t,0)===C(k,t+sign*cs[q-1],hs[q]))good=false;}
    if(good){ok=true;pathsUsed[p]++}
   }
  }if(!ok)throw Error("actual N9 path "+V);panels++;
 }
 return {panels,pathsUsed}
}
function independentFinish(S){
 const N=17325,n=(N-1)/2,words=Math.ceil(n/32),D=Array.from({length:n+1},()=>new Map),edges=S.flatMap(s=>s.pairs);
 for(let [i,j,d] of edges){if(D[i].has(j)||D[j].has(i))throw Error("duplicate");D[i].set(j,d);D[j].set(i,d)}
 let masks=new Map;
 const norm=d=>{d=(d%N+N)%N;return Math.min(d,N-d)};
 function get(d){d=norm(d);if(masks.has(d))return masks.get(d);
  let G=new Uint32Array(words),Z=new Uint32Array(words);
  for(let k=1;k<=n;k++){let q=d*k%N,w=(k-1)>>>5,b=1<<((k-1)&31);if(3*q>=N&&3*q<=2*N)G[w]|=b;if(6*q<=N||6*q>=5*N)Z[w]|=b}
  let A={G,Z};masks.set(d,A);return A
 }
 let memo=new Map;
 function good(i,j,l,tri=false){let key=tri?"t"+[i,j,l].sort((a,b)=>a-b).join():i+":"+Math.min(j,l)+","+Math.max(j,l);if(memo.has(key))return memo.get(key);
  let A=get(2*i).G,B=get(2*j).G,C=get(2*l).G,X=get(D[i].get(j)),Y=get(D[i].get(l)),Z=tri?get(D[j].get(l)):null,yes=false;
  for(let k=0;k<words&&!yes;k++){let v=A[k]&B[k]&C[k];if(!v)continue;if(!tri)yes=!!(v&(X.G[k]|X.Z[k])&(Y.G[k]|Y.Z[k]));else yes=!!(v&((X.G[k]&Y.G[k]&Z.G[k])|(X.G[k]&Y.Z[k]&Z.Z[k])|(X.Z[k]&Y.G[k]&Z.Z[k])|(X.Z[k]&Y.Z[k]&Z.G[k])))}
  memo.set(key,yes);return yes
 }
 let core=0,complete=0,triangle=0,badOne=0,repeat=0,second=0,projected=0,remaining=[],projectedTuples=[],singlePath=0;
 for(let a=1;a<=n;a++)for(let b of D[a].keys()){if(b<a)continue;for(let c of D[b].keys()){if(c<b||!D[a].has(c))continue;core++;
   let OUT=[...D[a].keys()].filter(i=>D[b].has(i)&&D[c].has(i)),tri=a===c||good(a,b,c,true);
   for(let x of OUT)for(let y of OUT){complete++;if(tri){triangle++;continue}let V=[a,b,c,x,y],yes=false;
    for(let i=0;i<3&&!yes;i++)if(good(V[i],V[(i+1)%3],x)||good(V[i],V[(i+2)%3],y))yes=true;
    if(yes){singlePath++;continue}badOne++;
    if(V.some(i=>V.filter(j=>i===j).length>=3)){repeat++;continue}
    if([a,b,c].some(i=>good(i,x,y))){second++;continue}
    let proj=V.every(i=>i%(N/7)===0);for(let i=0;i<3;i++)for(let j=i+1;j<5;j++)if(V[i]!==V[j]?D[V[i]].get(V[j])!==N/3:D[V[i]].get(V[j])!==norm(2*V[i]))proj=false;
    if(proj){projected++;projectedTuples.push(V);continue}remaining.push(V);
   }
 }}
 return {core,complete,triangle,singlePath,badOne,repeat,second,projected,remaining:remaining.length,projectedTuples,maskCount:masks.size,memoCount:memo.size}
}
if (require.main===module) {
  const fs=require('fs'), path=require('path');
  const M=JSON.parse(fs.readFileSync(path.join(__dirname,'square-char2-17325-manifest.json'),'utf8'));
  const S=M.parts.map(p=>{
    const s=fs.readFileSync(path.join(__dirname,p.path),'utf8'), t=JSON.parse(s);
    // JSON final LF is optional when transferring certificates.
    if(s.trimEnd().length!==p.chars||t.first!==p.first||t.last!==p.last||t.tests!==p.tests||t.checks!==p.checks||t.pairs.length!==p.pairs)throw Error('shard metadata: '+p.path);
    return t;
  });
  const f=field60(), nine=actualNine(), cover=independentFinish(S);
  for(const k of ['core','complete','triangle','badOne','repeat','second','projected','remaining'])if(cover[k]!==M.exact[k])throw Error('independent cover: '+k);
  if(nine.panels!==243||cover.singlePath!==20688||cover.remaining!==0)throw Error('unexpected coverage');
  console.log(JSON.stringify({field:f,nine:nine.panels,cover},null,2));
}
