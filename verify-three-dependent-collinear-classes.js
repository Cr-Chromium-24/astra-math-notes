'use strict';
function check(x){if(!x)throw Error('verification failed')}
const tags=['110','120','001','101','102','121','111','011','012'];
const Ds=[[0,4,5,7],[1,4,6,8],[2,4,5,6],[3,4,7,8]];
const bit=(n,i)=>Boolean(n&(1<<i)), ms=I=>I.reduce((n,i)=>n|(1<<i),0);
const masks=Array.from({length:512},(_,i)=>i), answers=[];
for(const rep of masks.filter(m=>m.toString(2).replace(/0/g,'').length<=2)){
  const choices=Ds.map((allowed,i)=>masks.filter(m=>{
    if(m&~ms(allowed))return false;
    const sel=allowed.filter(j=>bit(m,j));
    if(sel.some(j=>j<4&&!bit(rep,j)))return false;
    const cap=j=>(j<4?0:1)+Number(bit(rep,j));
    if(sel.length===1&&sel[0]===i)return false;
    return sel.reduce((u,j)=>u+cap(j),0)>=2;
  }));
  let n=0;
  for(const a of choices[0])for(const b of choices[1])for(const c of choices[2])for(const d of choices[3]){
    const T=[a,b,c,d];let good=true;
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
      const Z=T[i]&~(1<<i),Y=T[2+j]&~ms([2+j,5+2*j+1-i]);
      if(!Z||(Y&&Y!==Z)||(Y&&Z===T[i]&&Y===T[2+j]))good=false;
    }
    n+=+good;
  }
  answers.push(n);
}
check(answers.every(x=>x===0));
const add=(a,b)=>[(a[0]+b[0])%3,(a[1]+b[1])%3], pp=[[1,0],[0,1],[1,1],[1,2]];
function miss(cols){
 let sum=[[0,0]];
 for(const c of cols){const d=c.map(x=>(3-x)%3);
  const w=sum.flatMap(s=>[add(s,c),add(s,d)]);sum=w.filter((s,i)=>w.findIndex(t=>String(t)===String(s))===i);}
 const m=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(!sum.some(s=>s[0]===i&&s[1]===j))m.push(''+i+j);return m;
}
const s3=miss(pp.slice(0,3)),s4=miss(pp);check(s3.join(',')==='12,21'&&s4.join(',')==='00');
console.log(JSON.stringify([answers.length,answers.reduce((a,b)=>a+b,0),s3,s4]));
