function independentOddIndex2(){
 const M0=(x,n)=>((x%n)+n)%n, assert=(a,s)=>{if(!a)throw Error(s)},gcd=(a,b)=>b?gcd(b,a%b):a;
 let stats={phaseA:0,phaseB:0,rawEdges:0,rectEdges:0,lists:0,mechanical:0};
 // Use exact integer units 6M to generate D phases by direct solving 2D=Y+W, no author search decisions.
 function necessary(M,t,r,k){for(let a=0;a<M;a++){let v=M0(t*a,M);if(3*v<M||3*v>2*M)continue;
  for(let y of [2*M,-2*M]){let rhs=M0(y+6*a,6*M);assert(!(rhs%2),"parity");for(let d of [rhs/2,rhs/2+3*M]){if(d<2*M||d>4*M)continue;let p=M0(d+k*y+6*r*a,6*M);if(p<=2*M||p>=4*M)return false}}}return true}
 const sA=[[13,2,1],[13,2,11],[13,5,4],[13,5,8]];
 for(let m=2;m<=40;m++)for(let t=1;t<m;t++){let n=m/gcd(t,m);if(n%3===0||[2,4,5,7].includes(n))continue;for(let r=0;r<m;r++)if(necessary(m,t,r,1)){stats.phaseA++;assert(m%2===1&&r===(m-1)/2&&(M0(2*t,m)===1||M0(2*t,m)===m-1)||sA.some(([a,b,c])=>a===m&&b===Math.min(t,m-t)&&c===r),"unexpected A")}}
 let survivorsB=[];
 for(let m=2;m<=192;m++)for(let t=1;t<m;t++){let n=m/gcd(t,m);if(n%3===0||[2,4,5,7].includes(n)||n>=48||m>4*n)continue;for(let r=1;r<m;r++)if(necessary(m,t,r,0)){stats.phaseB++;assert((M0(3*t,m)===1&&r===M0(-2*t,m))||(M0(3*t,m)===m-1&&r===M0(2*t,m))||m===13&&[5,8].includes(t)&&r===3,"unexpected B "+[m,t,r])}}
 function actualFG(F,G,t,r){let n=F.length,f=j=>2*j-Number(F[M0(j,n)]),g=j=>2*j-Number(G[M0(j,n)]);for(let j=0;j<n;j++){assert(M0(f(j)-f(j+1),3)!==0,"actual D");assert(M0(g(j)-g(j+2*t)+t,3)!==0,"actual T");assert(M0(g(j)-f(j),3)!==0&&M0(g(j)-f(j+2*r+1)-(1-r),3)!==0,"actual spoke");stats.rawEdges+=4}}
 let certs=[["01122012012200112200120120","10200101121021021011212202",2,1],["00001222011120111111200000","12222110100202202002022111",2,11],["01122201201222012201222012","12010120022110100120100121",5,4],["01201201201201222201111222","12022010022010010110022110",5,8]];
 for(let [f,g,t,r]of certs)actualFG(f,g,t,r);
 // Build the cyclic two-list coloring rather than assuming existence in its implementation.
 for(let m=5;m<=101;m+=2){if(m%3===0)continue;let t=(m+1)/2,r=(m-1)/2,N=2*m,F=Array.from({length:N},(_,x)=>x%m===1?1:x%m===2?2:0),G=Array(N).fill(-1);
  let seen=new Set;for(let i=0;i<N;i++)if(!seen.has(i)){let path=[],j=i;while(!seen.has(j)){seen.add(j);path.push(j);j=(j+2*t)%N}
   let n=path.length,start=path.findIndex((x,i)=>F[x]!==F[path[(i+n-1)%n]]);assert(start>=0,"lists vary");
   let p=path[start],q=path[(start+n-1)%n];G[p]=F[q];assert(G[p]!==F[p],"initial");for(let k=1;k<n;k++){let x=path[(start+k)%n],y=path[(start+k-1)%n];G[x]=[0,1,2].find(v=>v!==F[x]&&v!==G[y])}stats.lists++}
  actualFG(F,G,t,r)}
 function rect(rows,d,s,r){let N=rows[0].length,a=(l,t)=>Number(rows[l][M0(t,N)]);function A(l,t){let q=Math.floor(l/2),z=M0(l,2);return M0(a(z,t+q*s)+q,3)}function B(l,t){let q=Math.floor(l/2),z=M0(l,2);return M0(a(z+2,t+q*s)+q,3)}
 for(let l=-1;l<=2;l++)for(let t=0;t<N;t++){assert(A(l,t)!==A(l+1,t),"physical D");assert(B(l,t)!==B(l,t+d),"physical T");assert(B(l,t)!==A(l,t)&&B(l,t)!==A(l+1,t+r),"physical cross");stats.rectEdges+=4}}
 let w5=["00010","21202","12102","02021"],w6=["010010","202202","102102","021021"],w3=["021","102","210","210"],w4=["0211","2102","1020","1010"];
 for(let i=0;i<=7;i++)for(let j=0;j<=7;j++)if(i||j){rect(w5.map((z,k)=>z.repeat(i)+w6[k].repeat(j)),1,-3,2);rect(w3.map((z,k)=>z.repeat(i)+w4[k].repeat(j)),1,1,0)}
 [["02002000","20221221","10210212","02102102"],["0001111220","2120020101","1210202012","0202101012"],["02010012222","21222200001","10102121010","12101021212"],["0122120222200","2000011110121","1210202101012","0212102021212"],["02211021002010","20002110211222","21020210210101","02121021020101"],["0010110110122220","1202002002000012","2121021021210101","2021210210212121"],["00011012222022022","21202200001211211","12102121010210210","12020121212102102"],["0200201111221202010","2122122220110111222","1021010202102010102","0210210101021020101"]].forEach(w=>rect(w,1,-3,2));let special=["0110120102221","1001201221100","2022012011012","0120012112012"];rect(special,5,1,3);
 // Use exact modular integer floor, choose K independently through multiplication.
 for(let n=8;n<=151;n++)if(n%3)for(let s=2;s<n-1;s++)if(gcd(n,s)===1){let a=1;while(a*s%n!==1)a++;let k=1;while(k*3<n){let v=(k*a)%n;if(3*v>=n&&3*v<=2*n)break;k++}assert(3*k<n,"permutation");let U=Array.from({length:n},(_,t)=>Math.floor(3*k*(a*t%n)/n)%3),V=U.map((_,t)=>M0(U[(t+s)%n]+1,3)),A1=U.map((u,t)=>3-u-V[t]);rect([U,A1,V,U],1,s,0);stats.mechanical++}
 return stats
}
if(typeof module==='object'&&require.main===module)console.log(independentOddIndex2());
