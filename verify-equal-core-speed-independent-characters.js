function checkActualGrid(M,Nstep,Pphase,rho,k){
 const mod=(a,n)=>((a%n)+n)%n,q=6*M;
 for(let w=0;w<M;w++){
  let T=mod(6*Nstep*w,q); if(3*T<q||3*T>2*q) continue;
  for(let y of [q/3,2*q/3]){
   let D0=(6*w+y)/2;
   for(let site of [D0,D0+q/2]){let D=mod(site,q);if(3*D<q||3*D>2*q)continue;let cross=mod(Pphase*D+k*y+rho*6*w,q);if(3*cross<=q||3*cross>=2*q)return false;}
  }
 }
 return true;}
function full(){let gcd=(x,y)=>y?gcd(y,x%y):x,valid=n=>n>1&&n%3!==0&&![2,4,5,7].includes(n),cnt={even:0,odd:0,oddzero:0,gen:0,extra:[]};for(let M=2;M<=192;M++)for(let t=1;t<M;t++){let n=M/gcd(M,t);if(!valid(n))continue;for(let r=0;r<M;r++){
 if(M<=40){cnt.even+=checkActualGrid(M,t,0,r,1);cnt.odd+=checkActualGrid(M,t,1,r,1);}
 if(t>M/2||!r||n>=48||M>4*n)continue;cnt.oddzero++;
 if(!checkActualGrid(M,t,1,r,0))continue;
 let doubled=[1,-1].some(s=>((3*s*t+1)%M+M)%M===0&&((2*s*t-r)%M+M)%M===0);
 if(doubled)cnt.gen++;else cnt.extra.push([M,t,r]);}}
 if(cnt.even!==64||cnt.odd!==28||cnt.oddzero!==83928||cnt.gen!==27||JSON.stringify(cnt.extra)!=='[[13,5,3]]')throw Error(JSON.stringify(cnt));return cnt;}

console.log(full());
