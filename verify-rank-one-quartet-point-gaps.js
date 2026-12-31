function check(v) {
 let [f,g,h,m]=v;
 function D(a,b){while(b){let c=a%b;a=b;b=c}return a}
 const B=3*v.reduce((a,b)=>a*b/D(a,b)), P=3*B;
 const pat=[f,g,h].map(k=>Array.from({length:P},(_,u)=>(3*((k*u)%P)>=P || (k*u)%P===0)?1:0));
 let largest=0, reps=0, fail=0, eq=0;
 for(let i=0;i<B/g;i++)for(let j=0;j<B/h;j++)for(let s=1;s<=2;s++){
 ++reps;let p=3*i+s,q=3*j+3-s;
 let ar=new Uint8Array(P), n=0;
 for(let t=0;t<P;t++) if(pat[0][t] && pat[1][(P+t-p)%P] && pat[2][(P+t-q)%P]) ar[m*t%P]=1;
 let a=-1,old=-1,G=0;for(let k=0;k<P;k++)if(ar[k]){if(a===-1)a=k;else G=Math.max(G,k-old);old=k}
 if(a===-1)throw Error('empty');
 G=Math.max(G,P+a-old); largest=Math.max(largest,G);
 if(3*G>2*P)++fail; if(3*G===2*P)++eq;
 }return {reps,fail,eq,largest,P}
}
const cases=[];
for(let h=3;h<=5;h++) for(let m=h+1;(h-2)*m<4*h;m++) cases.push([1,1,h,m]);
cases.push([1,1,4,4],[1,2,2,3]);
let total=0;
for(const v of cases) {
  const r=check(v);
  if(r.fail || r.eq) throw Error("noncertifying representative: "+v);
  total+=r.reps;
  console.log(v.join(",")+" "+r.reps+" "+r.largest+"/"+r.P);
}
if(cases.length!==14 || total!==30402)throw Error("unexpected table size");

