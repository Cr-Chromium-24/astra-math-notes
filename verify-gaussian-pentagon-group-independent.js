// Independent arithmetic Cold1 verifier for Gaussian full-group four-band theorem.
function verifyGaussianFourBandCold1(){
const check=(x,s)=>{if(!x)throw Error(s)};
const prime=n=>{if(n<2)return false;if(n===2)return true;if(n%2===0)return false;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true};
const M0=Array.from({length:100},(_,i)=>i+3).filter(prime).reduce((a,b)=>a*BigInt(b),1n);
check(M0===116431182179248680450031658440253681535n&&M0%251n===33n,"M0");
function finite(p,m,dr,a,expected){
 const mod=x=>(x%p+p)%p,en=(x,y)=>mod(x)+p*mod(y),mul=(x,y)=>{let A=x%p,B=Math.floor(x/p),C=y%p,D=Math.floor(y/p);return en(A*C-B*D,A*D+B*C)},inv=z=>{let x=mod(z);for(let t=1;t<p;t++)if(mod(x*t)===1)return t;throw Error("zero inverse")};
 check(prime(p)&&p%4===3&&p!==3&&mod(3*m*m)===4,"field hypotheses");
 check(mod(dr*dr)===mod((15*m*m-4)*(m*m+4)),"sqrt");
 let A=en(-inv(4),inv(2*m)),r=mod(dr*inv(m*m+4)),u=mul(A,en(1,r)),v=mul(A,en(1,-r)),j=en(0,1),w=u===p-1?v:u;
 check(u===p-1||v===p-1,"collapse");check(w===en(inv(2),inv(m))||w===en(inv(2),-inv(m)),"sixth root");
 let powers=[1];for(let t=1;t<=6;t++)powers.push(mul(powers[t-1],w));
 check(powers[3]===p-1&&powers[6]===1&&new Set(powers.slice(0,6)).size===6,"order");
 let HT=new Set([...powers.slice(0,6),...powers.slice(0,6).map(z=>mul(j,z))]);
 check(HT.size===12,"order twelve");
 for(let x of HT)for(let y of HT)check(HT.has(mul(x,y)),"closed");
 check(HT.has(u)&&HT.has(v)&&HT.has(j),"contains generators");
 let actual=[...HT].map(x=>mod(a*(x%p+Math.floor(x/p)))).sort((x,y)=>x-y),Y=mod((1+2*inv(m))*inv(2)),
     theoretical=[a,a*Y,a*(1-Y)].flatMap(x=>[mod(x),mod(x),mod(-x),mod(-x)]).sort((x,y)=>x-y);
 check(actual.every((v,i)=>v===theoretical[i]),"phases exact");
 if(expected)check(actual.every((v,i)=>v===expected[i]),"251 table");
 let gap=Math.min(...actual.map(t=>Math.min(t,p-t)));check(4*gap>p,"strict band");
 return {p,m,dr,a,group:[...HT].sort((x,y)=>x-y),gap,actual};
}
let e=[76,76,86,86,89,89,162,162,165,165,175,175],four=[];
for(let m of [33,218])for(let d of [13,238])four.push(finite(251,m,d,76,e));
let examples=[];
for(let p=2305;examples.length<3;p++){
 if(!prime(p)||p%4!==3)continue;
 let t=Array.from({length:p},(_,j)=>j).find(j=>j*j%p===3);if(t===undefined)continue;
 let mod=x=>(x%p+p)%p,inv=x=>{for(let j=1;j<p;j++)if(mod(j*x)===1)return j;throw Error("bad inv")},m=mod(2*inv(t)),dr=mod((m*m+4)*3*m*inv(2)),Y=mod((1+t)*inv(2)),chosen=null;
 // Choose a,b in Lambda by actual rounded-target lattice search, not scan arbitrary phases.
 for(let a=Math.max(1,Math.floor(p/3-2*Math.sqrt(p)));a<=Math.ceil(p/3+2*Math.sqrt(p));a++){
   let b0=mod(Y*a),b=b0+p*Math.round((2*p/3-b0)/p);
   if((3*a-p)**2+(3*b-2*p)**2<36*p){chosen=[a,b];break;}
 }
 check(chosen!==null,"lattice point");check(mod(chosen[1]-Y*chosen[0])===0,"lattice condition");
 examples.push({lattice:chosen,...finite(p,m,dr,chosen[0])});
}
return {M0:M0.toString(),signs:four.map(x=>({p:x.p,m:x.m,dr:x.dr,gap:x.gap,actual:x.actual})),examples:examples.map(x=>({p:x.p,m:x.m,dr:x.dr,lattice:x.lattice,gap:x.gap,actual:x.actual}))};
}
if(typeof module!=="undefined"&&module.exports)module.exports=verifyGaussianFourBandCold1;
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyGaussianFourBandCold1()));
