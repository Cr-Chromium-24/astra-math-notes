"use strict";
const C=[[1,1,1,"211002100211000021102110021100211021100211"],[1,1,3,"201200120012011201120112012001201120120110"],[1,1,5,"211002100211000021102110021100211002110011"],[1,1,7,"201200120012011201120112012001201100120110"],[1,3,3,"221100120012000120112011201201201120112012"],[1,3,7,"221100120012000120112011201201201120120112"],[1,5,5,"211002110011000021100211001100211002110011"],[1,5,7,"221002110012000021100211001101221120122112"],[1,7,7,"221100110012000120112012011201201120120112"],[2,1,1,"221100220011000022110122221100221101222211"],[2,3,3,"201100120110010222110022211002221100222110"],[2,3,7,"201100120110010222110022211002221100222110"],[2,5,5,"211002110011000221100221201202211002212012"],[2,5,7,"201100220110021102221110222102221100222110"],[2,7,7,"201201100110011100222110022211002221100222"],[3,1,1,"201100120110011202120120212012021201202120"],[3,1,7,"201100120110011202120120212002222221100110"],[3,3,3,"201201100110010120222212011001202222120110"],[3,5,5,"200120120012011212120121212012121201212120"],[3,5,7,"200120120012011212120121212012120101212010"],[3,7,7,"221100110011000120212012021201202120120212"]];
let checks=0,seen=new Set(),N=14;function ck(x,m){if(!x)throw Error(m)}
for(let [d,e,f,col]of C){let key=[d,e,f].join();ck(!seen.has(key)&&[1,2,3].includes(d)&&[1,3,5,7].includes(e)&&[1,3,5,7].includes(f)&&e<=f,"panel");seen.add(key);ck(col.length===42&&/^[012]+$/.test(col),"array");let get=(j,k)=>col[j*N+(k%N+N)%N];for(let k=0;k<N;k++){for(let j=0;j<3;j++){ck(get(j,k)!==get(j,k+(j?2*d:2)),"self");checks++}for(let t of [k,k+e]){ck(get(1,k)!==get(0,t),"left");checks++}for(let t of [k,k+f]){ck(get(2,k)!==get(0,t),"right");checks++}}}
ck(seen.size===21&&checks===2058,"census");
const mod=x=>(x%7+7)%7,rep=x=>Math.min(mod(x),mod(-x)),er=x=>{let z=mod(x)*2+7;z%=14;return Math.min(z,14-z)};
let residual=0,projected=0;
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++){
 let ok=false;for(let s=1;s<7;s++){let x=er(a+s*b),y=er(c+s*d);if(seen.has([rep(s),Math.min(x,y),Math.max(x,y)].join())){ok=true;break}}
 if(ok){projected++;continue}residual++;
 ck((!a&&!c&&rep(b)*rep(d)===2&&rep(b)+rep(d)===3)||(!b&&!d&&rep(a)*rep(c)===2&&rep(a)+rep(c)===3),"unexpected residual");
}
ck(projected===2385&&residual===16,"projection census");
const F=[[0,2,1,0,0,0,0],[2,0,0,1,0,0,0]],D=[[2,1,0,2,1,2,1],[0,2,1,2,1,2,1]],E=[[1,0,2,1,2,1,2],[0,2,1,2,1,2,1]];let explicit=0;
for(let j=0;j<2;j++)for(let a=0;a<7;a++){for(let [s,L]of [[1,D],[2,E]]){let x=L[j][a];ck(x!==L[j][(a+1)%7]&&x!==F[j][a]&&x!==F[1-j][(a+s)%7],"full H special");explicit+=3}}
ck(explicit===84,"explicit census");
let grid2=0,grid4=0;
function good(a,s,j,L){let n=7*L,x=(a*L+s*j*7)%n;x=(x+n)%n;return 3*Math.min(x,n-x)<=n}
for(let a=0;a<7;a++){let G=[0,1].filter(j=>good(a,1,j,2));ck(G.length>=1,"order2");grid2++}
for(let a=0;a<7;a++)for(let s of [1,-1]){let G=[0,1,2,3].filter(j=>good(a,s,j,4));ck(G.length>=2&&G.some(j=>j%2===0)&&G.some(j=>j%2===1)&& (G.length>2||G.includes(0)),"order4");grid4++}
console.log(JSON.stringify({PASS:true,positivePanels:seen.size,checks,projected,residual,explicit,grid2,grid4}));
