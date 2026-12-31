function enumGram(s, reps){
const q=3**s;
const un=v=>Array.from({length:s},(_,i)=>Math.floor(v/3**(s-i-1))%3);
const pk=v=>v.reduce((t,z)=>3*t+z,0);
const vec=Array.from({length:q},(_,i)=>un(i)),pl=vec.filter(v=>v.find(t=>t!==0)===1);
const norm=v=>{let a=v.find(t=>t!==0);return pk(v.map(x=>x*a%3))};
const idx=new Map(pl.map((v,i)=>[pk(v),i]));
const shift=pl.map(v=>vec.map(w=>[1,2].map(k=>pk(w.map((x,i)=>(x+k*v[i])%3)))));
const z=new Uint8Array(2**pl.length);
function walk(p,mask,sum){if(p===pl.length){if(sum===0)z[mask]=1;return}walk(p+1,mask,sum);walk(p+1,mask|(1<<p),shift[p][sum][0]);walk(p+1,mask|(1<<p),shift[p][sum][1]);}walk(0,0,0);
function dim(vs){let rows=vs.map(v=>v.slice()),rank=0;for(let j=0;j<s;j++){let piv=rows.findIndex((v,i)=>i>=rank&&v[j]!==0);if(piv<0)continue;[rows[rank],rows[piv]]=[rows[piv],rows[rank]];let p=rows[rank];for(let r=rank+1;r<rows.length;r++){let v=rows[r],c=v[j]*p[j]%3;for(let k=j;k<s;k++)v[k]=(v[k]+6-c*p[k])%3}rank++;}return rank;}
const bad=new Set();
for(let m=1;m<z.length;m++){if(z[m])continue;let J=pl.map((v,i)=>(m>>i)&1?[v,i]:null).filter(Boolean);if(dim(J.map(([v])=>v))===s&&J.every(([,i])=>z[m^(1<<i)]))bad.add(m);}
const orb=reps.map(()=>new Set());let mats=0;
function matrices(bs){if(bs.length===s){mats++;const perm=pl.map(v=>idx.get(norm(v.map((x,j)=>bs.reduce((a,b,i)=>a+b[j]*v[i],0)%3))));for(let i=0;i<reps.length;i++){let n=0;for(let j=0;j<pl.length;j++)if(reps[i]>>j&1)n|=1<<perm[j];orb[i].add(n)}return}for(const v of vec.slice(1))if(dim([...bs,v])>bs.length)matrices([...bs,v]);}matrices([]);
let u=new Set(orb.flatMap(o=>[...o]));if(u.size!==bad.size||[...bad].some(m=>!u.has(m))||orb.reduce((a,o)=>a+o.size,0)!==u.size)throw Error('orbit mismatch');
return {masks:z.length,mats,bad:bad.size,types:orb.map((o,i)=>({rep:reps[i],length:pl.filter((v,j)=>reps[i]>>j&1).length,orbit:o.size}))};}
for(let s=1;s<=3;s++) console.log(enumGram(s,[[],[1],[15],[187,127]][s]));

