"use strict";
const P=5,N=10,ell=2,mod=x=>(x%5+5)%5;
function assert(b,m){if(!b)throw Error(m)}function inv(x){for(let y=1;y<P;y++)if(mod(x*y)===1)return y;throw Error("inverse")}
function pow(a,k,m){let r=1;while(k){if(k&1)r=r*a%m;a=a*a%m;k>>=1}return r}
function crt(x,y){for(let z=0;z<N;z++)if(z%P===mod(x)&&z%ell===(y%ell+ell)%ell)return z;throw Error("crt")}
let cls=[];for(let u=1;u<=2;u++)for(let v=0;v<P;v++){let M=u+P*v,Q=mod((pow(M,P-1,P*P)-1)/P*inv(P-1));assert(Number.isInteger(Q),"quotient");cls.push({u,v,M,Q,S:crt(2*u,0)})}
const paths=[[0,3,4],[1,3,4],[2,3,4],[0,1,3],[1,2,3],[2,0,3],[0,2,4],[2,1,4],[1,0,4]];
let sm=Array(N).fill(0),gm=Array(N).fill(0);for(let s=0;s<N;s++)for(let n=0;n<N;n++){let x=n*s%N,bit=1<<n;if(3*x>=N&&3*x<=2*N)sm[s]|=bit;if(3*x<=N||3*x>=2*N)gm[s]|=bit}
const certs=[[[2,4,4,1,1],"021001122010222201111022220111"],[[2,2,4,4,1],"021001122010011220011022220111"],[[2,2,4,4,5],"021100112011001120021020210202"],[[2,4,4,5,5],"021100112010202102021020210202"],[[2,2,4,4,3],"001201102112011021001100202212"],[[2,4,4,3,3],"001201102111002022121100202212"],[[2,2,4,0,1],"021001122010011021021022220111"],[[2,2,4,0,5],"021100112010021120011020210202"],[[2,2,4,0,3],"001201102111001221001100202212"]];
let certMap=new Map(),checks=0;
for(let [z,col] of certs){let [a,b,c,d,e]=z;assert(!certMap.has(z.join())&&col.length===3*N&&/^[012]+$/.test(col),"certificate shape");let get=(i,j)=>col[i*N+(j%N+N)%N];for(let k=0;k<N;k++){for(let j=0;j<3;j++){assert(get(j,k)!==get(j,k+[a,b,c][j]),"self");checks++}for(let t of [k,k+d]){assert(get(1,k)!==get(0,t),"cross left");checks++}for(let t of [k,k+e]){assert(get(2,k)!==get(0,t),"cross right");checks++}}certMap.set(z.join(),col)}
assert(checks===630,"array count");
function known(A,B,C,d,e){let k=1;while(A*k%N!==ell)k++;let norm=x=>{let y=x*k%N;return Math.min(y,N-y)};B=norm(B);C=norm(C);d=norm(d);e=norm(e);if(B>C||B===C&&d>e)[B,C,d,e]=[C,B,e,d];return certMap.has([ell,B,C,d,e].join())}
const cases=[...Array.from({length:4},(_,i)=>({kind:"in",G:i+1,G2:(i+1)**2%P})),{kind:"out",G:0,G2:2},{kind:"out",G:0,G2:3},{kind:"other",G:0,G2:0}];
let rows=[];
for(let G of cases){let C=cls.length,E=Array.from({length:C},()=>[]);
 for(let i=0;i<C;i++)for(let j=i;j<C;j++){let a=cls[i],b=cls[j],D=-1;
   if(a.u===b.u){if(a.v===b.v)D=crt(4*a.u,0);else if(G.G2){let d=mod(a.v-b.v),den=mod(4*G.G2*pow(a.u,4,P)),w=mod(1+d*d*inv(den)),rho=-1;for(let x=0;x<=ell;x++)if(x*x%P===w){rho=x;break}if(rho>=0)D=crt(4*a.u*rho,0)}}
   else{let q=mod(a.u*inv(b.u)),shift=q*q%P===1?0:1,Qdiff=mod(a.Q-b.Q);if(G.kind==="in")D=crt(2*Qdiff*inv(G.G),shift);else if(Qdiff===0)D=crt(0,shift)}
   E[i][j]=E[j][i]=D;
 }
 let complete=0,mask=0,cyclic=0,tri=0;
 for(let a=0;a<C;a++)for(let b=a;b<C;b++)if(E[a][b]>=0)for(let c=b;c<C;c++)if(E[a][c]>=0&&E[b][c]>=0){let outs=[];for(let d=0;d<C;d++)if(E[a][d]>=0&&E[b][d]>=0&&E[c][d]>=0)outs.push(d);
  for(let d of outs)for(let e of outs){complete++;let r=[a,b,c,d,e];
    if(paths.some(([m,i,j])=>!!(sm[cls[r[m]].S]&sm[cls[r[i]].S]&sm[cls[r[j]].S]&gm[E[r[m]][r[i]]]&gm[E[r[m]][r[j]]]))){mask++;continue}
    if(paths.some(([m,i,j])=>known(cls[r[m]].S,cls[r[i]].S,cls[r[j]].S,E[r[m]][r[i]],E[r[m]][r[j]]))){cyclic++;continue}
    let S=[a,b,c].map(i=>cls[i].S%P),Z=[E[a][b],E[a][c],E[b][c]].map(v=>mod(v*inv(2))),good=false;
    for(let k=1;k<P;k++){let I=x=>{let z=k*x%P;return 3*z>=P&&3*z<=2*P},J=x=>{let z=k*x%P;return 6*z<=P||6*z>=5*P};if(S.every(I)&&Z.every(z=>I(z)||J(z))&&(Z.filter(J).length%2===0||Z.every(z=>z===0))){good=true;break}}
    assert(good,"uncovered residue pattern "+JSON.stringify({G,r}));tri++;
  }
 }rows.push({G,complete,mask,cyclic,tri});
}
let expected=[[4670,3920,750,0],[4670,3920,750,0],[4670,3920,750,0],[4670,3920,750,0],[280,190,50,40],[280,190,50,40],[80,70,10,0]];
assert(rows.every((x,i)=>[x.complete,x.mask,x.cyclic,x.tri].join()===expected[i].join()),"census");
console.log(JSON.stringify({PASS:true,rows,checks}));
