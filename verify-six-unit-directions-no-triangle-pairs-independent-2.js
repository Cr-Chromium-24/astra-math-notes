// Independent pair enumeration: dual breakpoint inequalities rather than greedy fill.
(()=>{
 const g=(a,b)=>b?g(b,a%b):Math.abs(a),sum=a=>a.reduce((s,x)=>s+x,0),L1=a=>a.reduce((s,x)=>s+Math.abs(x),0);
 function rows(L){let out=[];for(let c3=0;c3<=Math.floor(L/3);c3++)for(let c2=0;c2<=Math.floor((L-3*c3)/2);c2++){let c1=L-3*c3-2*c2, m=c1+c2+c3;if(m>6||m===0)continue;let row=[...Array(c3).fill(3),...Array(c2).fill(2),...Array(c1).fill(1),...Array(6-m).fill(0)];if(2*row[0]>=L||row.reduce(g)!==1)continue;out.push(row)}return out}
 const polygon=row=>L1(row)===0||2*Math.max(...row.map(Math.abs))<L1(row);
 function marginData(a,b,K){let low=Number.NEGATIVE_INFINITY,high=Infinity, D=[];
  for(let j=0;j<6;j++){let d=a[j];if(!d)continue;let l=b[j]*K,h=l,w=0;for(let k=0;k<6;k++){let p=d*b[k]-b[j]*a[k];l+=Math.min(0,p);h+=Math.max(0,p);w+=Math.abs(p)}
  D.push([d,l,h,w]);low=Math.max(low,6*l/d);high=Math.min(high,6*h/d);
  }return {low,high,D};
 }
 function margin(a,b,K,D,low,high){let M=sum(b),best=[0,1],target=null;for(let j=Math.ceil((6*M+low)/18);18*j<=6*M+high;j++){let t=3*j-M,n=K,d=sum(a);for(let [aj,l,h,w] of D){let p=Math.min(aj*t-l,h-aj*t);
    if(p*d<n*w){n=p;d=w;}}
  if(n*best[1]>best[0]*d){let c=g(n,d);best=[n/c,d/c];target=t;}
  }return {num:best[0],den:best[1],target};}
 const expected={5:[3,61288,2994,2530,630,590,589,1],6:[3,117012,876,779,207,29,29,0],7:[7,638256,9301,8161,2246,1112,1112,0],8:[7,1293072,4923,4443,1372,21,21,0]};
 let byL={}, stats={maxD:0,maxB:0,maxCut:[0,1]};
 for(let L of [5,6,7,8]){let count=[0,0,0,0,0,0,0,0],K=3*Math.floor(L/2)-L, strict=[],boundary=[];
 for(let a of rows(L)){count[0]++;let b=new Array(6).fill(0);
  const examine=()=>{
   count[1]++;if(!a.some((x,i)=>x>b[i]))return;
   let {low,high,D}=marginData(a,b,K);if((L%2===0?high-low>=36:high-low>38))return;count[2]++;
   let gcd=0,pivot=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let d=a[i]*b[j]-a[j]*b[i];gcd=g(gcd,d);pivot=Math.max(pivot,Math.abs(d));}if(gcd!==1)return;count[3]++;
   if(!polygon(b))return;for(let j=0;j<6;j++)if(!polygon(a.map((x,i)=>a[j]*b[i]-b[j]*x)))return;count[4]++;
   for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if((x||y)&&L1(a.map((q,i)=>x*q+y*b[i]))<L)return;count[5]++;
   const q=margin(a,b,K,D,low,high);
   if(q.num<=0){boundary.push({a,b:[...b]});count[7]++;return;}count[6]++;strict.push({a,b:[...b],K,margin:q});
   stats.maxD=Math.max(stats.maxD,pivot);stats.maxB=Math.max(stats.maxB,...b);let c=[3*q.den,2*q.num];if(c[0]*stats.maxCut[1]>c[1]*stats.maxCut[0])stats.maxCut=c;
  };
  function walk(i,out){if(i===6){examine();return;}let max=a[i]?8*a[i]-1:6-out;if(i&&a[i]===a[i-1])max=Math.min(max,b[i-1]);for(let k=0;k<=max;k++){b[i]=k;walk(i+1,out+(a[i]===0?k:0));}}
  walk(0,0);
 }if(count.join()!=expected[L].join())throw Error("pair counts "+L+" "+count);
 byL[L]={count,strict,boundary};
 }
 return {byL,stats};
})();
