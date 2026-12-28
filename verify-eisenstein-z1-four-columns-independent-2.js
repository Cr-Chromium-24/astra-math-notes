
const add=(x,y)=>x^y;function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7}return r}
const tr=a=>a^mul(a,a),sc=(v,c)=>[mul(v[0],c),mul(v[1],c)],sum=(v,w)=>[v[0]^w[0],v[1]^w[1]],key=v=>v[0]*4+v[1],T=v=>tr(v[0])*2+tr(v[1]);
let lines=[[1,0],[0,1],[1,1],[1,2],[1,3]],census={};function rep(i,A){
 if(i===4){let cnt=Array(5).fill(0);A.forEach(j=>cnt[j]++);if(cnt.some(x=>x>2))return;let pat=cnt.filter(x=>x).sort((a,b)=>b-a).join("+"),R=census[pat]??(census[pat]={menus:0,targets:0,bad:0});R.menus++;let found=Array(16).fill(false);
 for(let a=1;a<4;a++)for(let b=1;b<4;b++)for(let c=1;c<4;c++)for(let d=1;d<4;d++){
  let U=[a,b,c,d].map((x,j)=>sc(lines[A[j]],x)),NZ=new Set(U.map(T).filter(x=>x));if(NZ.size>=2)found[key(U.reduce(sum,[0,0]))]=true
 }
 R.targets+=16;R.bad+=found.filter(x=>!x).length;return
 }
 for(let j=i?A[i-1]:0;j<5;j++)rep(i+1,[...A,j])
}
rep(0,[]);console.log(JSON.stringify(census));
// Explicitly check third-target two-pair probability bound at h≤4. For h≥5 ceil(h/3)<h/2.
let E=[];for(let h=1;h<=4;h++)for(let j=0;j<3;j++){let bad=0;for(let k=0;k<h;k++){let z=j+3*k;if(z>h&&z<2*h)bad++}if(2*bad>=h)E.push([h,j,bad]);}
console.log(JSON.stringify(E));
