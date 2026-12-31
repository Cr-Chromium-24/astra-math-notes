'use strict';
const ok=b=>{if(!b)throw Error('failed')};
const tags=['110','120','001','101','102','121','111','011','012'];
const D=[[0,4,5,7],[1,4,6,8],[2,4,5,6],[3,4,7,8]];
const all=Array.from({length:512},(_,i)=>i), bit=(m,i)=>Boolean(m&(1<<i));
const pc=m=>m.toString(2).replace(/0/g,'').length, ms=I=>I.reduce((s,i)=>s|(1<<i),0);
const chars=Array.from({length:26},(_,i)=>(i+1).toString(3).padStart(3,'0'));
const dot=(v,t)=>[...v].reduce((s,x,j)=>s+(+x)*(+t[j]),0)%3;
let masks=0,candidates=0,gram=0,repair=0;
for(const m of all.filter(m=>pc(m)<=2))for(const h of all.filter(h=>!(h&~m)&&pc(h)<=1&&!(h&3))){
  ++masks;
  const cap=tags.map((_,i)=>Math.min(2,+(i>=4)+Number(bit(m,i))+Number(bit(h,i))));
  const choices=D.map(I=>all.filter(s=>!(s&~ms(I))&&I.every(i=>!bit(s,i)||cap[i]>0)
     &&I.reduce((n,i)=>n+(bit(s,i)?cap[i]:0),0)>=2));
  for(const a of choices[0])for(const b of choices[1])for(const c of choices[2])for(const d of choices[3]){
    const T=[a,b,c,d];let possible=true;
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
      const Z=T[i]&~(1<<i), Y=T[2+j]&~ms([2+j,5+2*j+1-i]);
      if(!Z||(Y&&Y!==Z)||(Y&&Z===T[i]&&Y===T[2+j]))possible=false;
    }
    if(!possible)continue;
    candidates++;
    if([0,1].some(j=>{const cols=ms([4,5+2*j,6+2*j]);return !(m&cols)&&(T[0]|T[1]|T[2+j])===cols;})){
      gram++;continue;
    }
    ok(h===(1<<2)||h===(1<<3));
    const t=h===(1<<2)?2:3, o=5-t;
    ok(T[t]===h);
    const K=ms([0,1,o])|T[0]|T[1]|T[o];
    ok(!(K&h)&&pc(K)===6);
    ok(chars.some(v=>{
      const zeros=ms(tags.map((tag,i)=>bit(K,i)&&!dot(v,tag)?i:-1).filter(i=>i>=0));
      return !(zeros&m)&&pc(zeros)<=1;
    }));
    repair++;
  }
}
ok(masks===109&&candidates===24&&gram===12&&repair===12);
console.log(JSON.stringify([masks,candidates,gram,repair]));
