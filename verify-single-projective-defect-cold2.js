(function verify(print){
 const ok=(cond,msg)=>{if(!cond)throw Error(msg)}, dv=s=>Array.from(s,Number), st=v=>v.join(""), pr=v=>{let a=v.find(x=>x)||0;return st(v.map(t=>a*t%3))};
 const dot=(x,y)=>x.reduce((a,t,i)=>a+t*y[i],0)%3, ev=(n,d)=>Array.from({length:d},(_,j)=>Math.floor(n/3**(d-j-1))%3);
 const vs=d=>Array.from({length:3**d},(_,j)=>ev(j,d)), pts=d=>vs(d).filter(v=>v.find(x=>x)===1);
 function rk(rows){
   if(!rows.length)return 0;let z=rows.map(r=>r.slice()),a=0;
   for(let j=0;j<z[0].length&&a<z.length;j++){
     let i=z.findIndex((r,h)=>h>=a&&r[j]!==0);if(i<0)continue;
     [z[i],z[a]]=[z[a],z[i]];z[a]=z[a].map(x=>x*z[a][j]%3);
     for(let k=a+1;k<z.length;k++){let c=z[k][j];z[k]=z[k].map((x,h)=>(x+6-c*z[a][h])%3)}a++
   }return a
 }
 const eq=(A,B,msg)=>ok([...A].sort().join(" ")===[...B].sort().join(" "),msg);
 const cap=(A,B)=>A.filter(x=>B.includes(x)), sp=s=>s.split(" ");
 const K=[["1"],["0111","1012"],["000111","011001","102010"],["0000111","0111000","1012012"]];
 for(let d=1;d<=3;d++){
   const P=pts(d),V=vs(d),id=new Map(P.map((p,i)=>[st(p),i]));
   const enc=x=>x.reduce((a,v)=>3*a+v,0), sums=P.map(p=>V.map(v=>[1,2].map(c=>enc(v.map((x,i)=>(x+c*p[i])%3)))));
   const reachable=[new Set([0])],hit=new Set();
   for(let m=1;m<2**P.length;m++){
     const b=m&(-m),j=31-Math.clz32(b),Z=new Set();
     for(const u of reachable[m^b])for(const t of sums[j][u])Z.add(t);
     reachable.push(Z);
     if(!Z.has(0)&&rk(P.filter((_,i)=>m>>i&1))===d&&P.every((_,i)=>!(m>>i&1)||reachable[m^(1<<i)].has(0)))hit.add(m)
   }
   const types=K.filter(k=>k.length===d).map(k=>Array.from({length:k[0].length},(_,j)=>k.map(s=>Number(s[j]))));
   const O=types.map(()=>new Set());
   function rec(basis){
     if(basis.length<d){for(const v of V)if(rk([...basis,v])===basis.length+1)rec([...basis,v]);return}
     types.forEach((ts,k)=>{let mask=0;for(const c of ts)mask|=1<<id.get(pr(basis.map(v=>dot(v,c))));O[k].add(mask)})
   }
   rec([]);const pred=new Set();for(const o of O)for(const m of o){ok(!pred.has(m),"overlap");pred.add(m)}
   eq(hit,pred,"classification s="+d);print(`s=${d}: ${2**P.length} masks; orbit sizes ${O.map(o=>o.size).join(",")}`)
 }
 function pencil(C){
   const S=[...new Set(C.map(pr))].map(dv);
   for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(let l=0;l<k;l++)if(rk([S[i],S[j],S[k],S[l]])===2)return true;
   return false
 }
 function row(S,j,expected){
   const C=S.map(dv),d=C[0].length,P=pts(d),D=C.filter((_,i)=>i!==j);
   ok(rk(D)===d,"coloop");
   const N=P.filter(f=>D.every(v=>dot(f,v)!==0));
   ok(N.length>0&&N.every(f=>dot(f,C[j])===0),"near");
   const U=P.filter(v=>N.every(f=>dot(f,v)===0));ok(U.length===4&&rk(U)===2,"U dim");
   const bad=U.filter(v=>!pencil([...D,v])).map(st);eq(bad,sp(expected),"bad at "+j);
   print(`slot ${j+1}: ${N.length} projective near forms; U=${U.map(st).join("/")}; bad=${bad.join("/")}`);
   return {U:U.map(st),bad}
 }
 const S6=sp("001 010 100 011 102 220"),S7=sp("0001 0010 0100 0220 1000 1211 1122");
 for(const [S,k] of [[S6,K[2]],[S7,K[3]]]){
   const d=S[0].length;ok(rk(S.map(dv))===d&&rk(k.map(dv))===3&&S.length===d+3,"claimed kernels");
   for(const f of k)for(let i=0;i<d;i++)ok(dot(dv(f),S.map(s=>Number(s[i])))===0,"wrong kernel equations")
 }
 const r6=["001 122","010 111","100 112","011 112","102 111","110 122"].map((s,i)=>row(S6,i,s));
 eq(cap(r6[0].bad,r6[1].bad),[],"6: repeated class");eq(cap(r6[0].U,r6[1].U),["121"],"6: meet");eq(cap(cap(r6[0].U,r6[1].U),r6[3].U),[],"6: no common line");
 const tip=row(S7,0,"0001 0121");row(S7,1,"0010 0102 0112");row(S7,4,"1000 1120 1210");
 const line=(a,b)=>pts(4).filter(x=>rk([dv(a),dv(b),x])===2).map(st);
 const M=line(...tip.bad);eq(M,tip.U,"tip plane");eq(M,sp("0001 0120 0121 0122"),"initial M");
 for(const [j,ins,i,w,meet] of [[1,"0102",3,"0110 0012","0122"],[1,"0112",2,"0100 0011","0122"],[4,"1120",5,"1211 1001","0120"],[4,"1210",6,"1122 1002","0120"]]){
   const S=S7.slice();S[j]=ins;ok(!pencil(S.map(dv)),"not a nonproductive exchange");const t=row(S,i,w);
   ok(t.bad.includes(pr(dv(S[i]))),"indexed tip missing");eq(cap(t.bad,tip.bad),[],"no common collision");
   eq(t.U,line(...t.bad),"new tip plane");eq(cap(t.U,M),[meet],"retained primitive point");print(`replacement ${ins}: intersection=${meet}`)
 }
 print("PASS")
})(console.log);
